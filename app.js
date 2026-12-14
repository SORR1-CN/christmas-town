(()=>{var us={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ds={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nd=0,xh=1,id=2;var Ds=1,sd=2,wr=3,fs=0,vn=1,fn=2,si=0,Tr=1,Bt=2,yh=3,vh=4,rd=5;var Ns=100,od=101,ad=102,ld=103,cd=104,hd=200,ud=201,dd=202,fd=203,Mh=204,Eh=205,pd=206,md=207,gd=208,_d=209,xd=210,yd=211,vd=212,Md=213,Ed=214,Ba=0,Ha=1,Oa=2,hr=3,Ga=4,za=5,ka=6,Va=7,vl=0,Sd=1,bd=2,Mi=0,No=1,Uo=2,Fo=3,Us=4,Bo=5,Ho=6,Oo=7;var Sh=300,ps=301,Fs=302,Ml=303,El=304,Go=306,Zn=1e3,Ci=1001,Wa=1002,Tn=1003,wd=1004;var zo=1005;var yn=1006,Sl=1007;var ri=1008;var zn=1009,bh=1010,wh=1011,Ar=1012,bl=1013,Ei=1014,oi=1015,Pn=1016,wl=1017,Tl=1018,Rr=1020,Th=35902,Ah=35899,Rh=1021,Ch=1022,ai=1023,Ii=1026,ms=1027,Cr=1028,Al=1029,gs=1030,Rl=1031;var Cl=1033,ko=33776,Vo=33777,Wo=33778,Xo=33779,Pl=35840,Il=35841,Ll=35842,Dl=35843,Nl=36196,Ul=37492,Fl=37496,Bl=37488,Hl=37489,qo=37490,Ol=37491,Gl=37808,zl=37809,kl=37810,Vl=37811,Wl=37812,Xl=37813,ql=37814,Yl=37815,Zl=37816,Jl=37817,$l=37818,Kl=37819,jl=37820,Ql=37821,ec=36492,tc=36494,nc=36495,ic=36283,sc=36284,Yo=36285,rc=36286;var io=2300,Xa=2301,Ua=2302,rh=2303,oh=2400,ah=2401,lh=2402;var Td=3200;var Zo=0,Ad=1,Ki="",An="srgb",so="srgb-linear",ro="linear",kt="srgb";var Fa=7680;var Rd=519,Cd=512,Pd=513,Id=514,oc=515,Ld=516,Dd=517,ac=518,Nd=519,Ph=35044,Ih=35048;var Lh="300 es",gi=2e3,ur=2001;function hp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function up(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ud(){let i=oo("canvas");return i.style.display="block",i}var gu={},dr=null;function ao(...i){let e="THREE."+i.shift();dr?dr("log",e,...i):console.log(e,...i)}function Fd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function gt(...i){i=Fd(i);let e="THREE."+i.shift();if(dr)dr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function xt(...i){i=Fd(i);let e="THREE."+i.shift();if(dr)dr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function As(...i){let e=i.join(" ");e in gu||(gu[e]=!0,gt(...i))}function Bd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Hd={[Ba]:Ha,[Oa]:ka,[Ga]:Va,[hr]:za,[Ha]:Ba,[ka]:Oa,[Va]:Ga,[za]:hr},_i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_u=1234567,Qr=Math.PI/180,fr=180/Math.PI;function Pi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function Rt(i,e,t){return Math.max(e,Math.min(t,i))}function Dh(i,e){return(i%e+e)%e}function dp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function fp(i,e,t){return i!==e?(t-i)/(e-i):0}function eo(i,e,t){return(1-t)*i+t*e}function pp(i,e,t,n){return eo(i,e,1-Math.exp(-t*n))}function mp(i,e=1){return e-Math.abs(Dh(i,e*2)-e)}function gp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function _p(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yp(i,e){return i+Math.random()*(e-i)}function vp(i){return i*(.5-Math.random())}function Mp(i){i!==void 0&&(_u=i);let e=_u+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ep(i){return i*Qr}function Sp(i){return i*fr}function bp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function wp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ap(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),m=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*m,a*h,a*c);break;default:gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var jt={DEG2RAD:Qr,RAD2DEG:fr,generateUUID:Pi,clamp:Rt,euclideanModulo:Dh,mapLinear:dp,inverseLerp:fp,lerp:eo,damp:pp,pingpong:mp,smoothstep:gp,smootherstep:_p,randInt:xp,randFloat:yp,randFloatSpread:vp,seededRandom:Mp,degToRad:Ep,radToDeg:Sp,isPowerOfTwo:bp,ceilPowerOfTwo:wp,floorPowerOfTwo:Tp,setQuaternionFromProperEuler:Ap,normalize:Yt,denormalize:mi},Oh=class Oh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Oh.prototype.isVector2=!0;var we=Oh,sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],m=r[o+1],g=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==m||h!==g){let d=l*u+c*m+h*g+f*v;d<0&&(u=-u,m=-m,g=-g,v=-v,d=-d);let p=1-a;if(d<.9995){let E=Math.acos(d),T=Math.sin(E);p=Math.sin(p*E)/T,a=Math.sin(a*E)/T,l=l*p+u*a,c=c*p+m*a,h=h*p+g*a,f=f*p+v*a}else{l=l*p+u*a,c=c*p+m*a,h=h*p+g*a,f=f*p+v*a;let E=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=E,c*=E,h*=E,f*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+h*f+l*m-c*u,e[t+1]=l*g+h*u+c*f-a*m,e[t+2]=c*g+h*m+a*u-l*f,e[t+3]=h*g-a*f-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*m*g,this._y=c*m*f-u*h*g,this._z=c*h*g+u*m*f,this._w=c*h*f-u*m*g;break;case"YXZ":this._x=u*h*f+c*m*g,this._y=c*m*f-u*h*g,this._z=c*h*g-u*m*f,this._w=c*h*f+u*m*g;break;case"ZXY":this._x=u*h*f-c*m*g,this._y=c*m*f+u*h*g,this._z=c*h*g+u*m*f,this._w=c*h*f-u*m*g;break;case"ZYX":this._x=u*h*f-c*m*g,this._y=c*m*f+u*h*g,this._z=c*h*g-u*m*f,this._w=c*h*f+u*m*g;break;case"YZX":this._x=u*h*f+c*m*g,this._y=c*m*f+u*h*g,this._z=c*h*g-u*m*f,this._w=c*h*f-u*m*g;break;case"XZY":this._x=u*h*f-c*m*g,this._y=c*m*f-u*h*g,this._z=c*h*g+u*m*f,this._w=c*h*f+u*m*g;break;default:gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gh=class Gh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dc.copy(this).projectOnVector(e),this.sub(Dc)}reflect(e){return this.sub(Dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gh.prototype.isVector3=!0;var R=Gh,Dc=new R,xu=new sn,zh=class zh{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],m=n[5],g=n[8],v=s[0],d=s[3],p=s[6],E=s[1],T=s[4],y=s[7],S=s[2],M=s[5],w=s[8];return r[0]=o*v+a*E+l*S,r[3]=o*d+a*T+l*M,r[6]=o*p+a*y+l*w,r[1]=c*v+h*E+f*S,r[4]=c*d+h*T+f*M,r[7]=c*p+h*y+f*w,r[2]=u*v+m*E+g*S,r[5]=u*d+m*T+g*M,r[8]=u*p+m*y+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,m=c*r-o*l,g=t*f+n*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=m*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return As("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nc.makeScale(e,t)),this}rotate(e){return As("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nc.makeRotation(-e)),this}translate(e,t){return As("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};zh.prototype.isMatrix3=!0;var wt=zh,Nc=new wt,yu=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vu=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rp(){let i={enabled:!0,workingColorSpace:so,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===kt&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===kt&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return As("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return As("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[so]:{primaries:e,whitePoint:n,transfer:ro,toXYZ:yu,fromXYZ:vu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:yu,fromXYZ:vu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),i}var Lt=Rp();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xs,qa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xs===void 0&&(Xs=oo("canvas")),Xs.width=e.width,Xs.height=e.height;let s=Xs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cp=0,pr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uc(s[o].image)):r.push(Uc(s[o]))}else r=Uc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(gt("Texture: Unable to serialize Texture."),{})}var Pp=0,Fc=new R,Fn=class i extends _i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=yn,o=ri,a=ai,l=zn,c=i.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Pi(),this.name="",this.source=new pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){gt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zn:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case Wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zn:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case Wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Sh;Fn.DEFAULT_ANISOTROPY=1;var kh=class kh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],g=l[9],v=l[2],d=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+d)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,y=(m+1)/2,S=(p+1)/2,M=(h+u)/4,w=(f+v)/4,x=(g+d)/4;return T>y&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=M/n,r=w/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=x/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=w/r,s=x/r),this.set(n,s,r,t),this}let E=Math.sqrt((d-g)*(d-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(d-g)/E,this.y=(f-v)/E,this.z=(u-h)/E,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kh.prototype.isVector4=!0;var rn=kh,Ya=class extends _i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rn(0,0,e,t),this.scissorTest=!1,this.viewport=new rn(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Fn(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new pr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Ya{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lo=class extends Fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends Fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var yl=class yl{constructor(e,t,n,s,r,o,a,l,c,h,f,u,m,g,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,u,m,g,v,d)}set(e,t,n,s,r,o,a,l,c,h,f,u,m,g,v,d){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=m,p[7]=g,p[11]=v,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/qs.setFromMatrixColumn(e,0).length(),r=1/qs.setFromMatrixColumn(e,1).length(),o=1/qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,m=o*f,g=a*h,v=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=m+g*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,m=l*f,g=c*h,v=c*f;t[0]=u+v*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=m*a-g,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,m=l*f,g=c*h,v=c*f;t[0]=u-v*a,t[4]=-o*f,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,m=o*f,g=a*h,v=a*f;t[0]=l*h,t[4]=g*c-m,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,m=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-u*f,t[8]=g*f+m,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*f+g,t[10]=u-v*f}else if(e.order==="XZY"){let u=o*l,m=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=o*h,t[9]=m*f-g,t[2]=g*f-m,t[6]=a*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ip,e,Lp)}lookAt(e,t,n){let s=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),ns.crossVectors(n,Xn),ns.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),ns.crossVectors(n,Xn)),ns.normalize(),oa.crossVectors(Xn,ns),s[0]=ns.x,s[4]=oa.x,s[8]=Xn.x,s[1]=ns.y,s[5]=oa.y,s[9]=Xn.y,s[2]=ns.z,s[6]=oa.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],m=n[13],g=n[2],v=n[6],d=n[10],p=n[14],E=n[3],T=n[7],y=n[11],S=n[15],M=s[0],w=s[4],x=s[8],b=s[12],P=s[1],N=s[5],F=s[9],k=s[13],D=s[2],O=s[6],Z=s[10],J=s[14],te=s[3],j=s[7],ie=s[11],se=s[15];return r[0]=o*M+a*P+l*D+c*te,r[4]=o*w+a*N+l*O+c*j,r[8]=o*x+a*F+l*Z+c*ie,r[12]=o*b+a*k+l*J+c*se,r[1]=h*M+f*P+u*D+m*te,r[5]=h*w+f*N+u*O+m*j,r[9]=h*x+f*F+u*Z+m*ie,r[13]=h*b+f*k+u*J+m*se,r[2]=g*M+v*P+d*D+p*te,r[6]=g*w+v*N+d*O+p*j,r[10]=g*x+v*F+d*Z+p*ie,r[14]=g*b+v*k+d*J+p*se,r[3]=E*M+T*P+y*D+S*te,r[7]=E*w+T*N+y*O+S*j,r[11]=E*x+T*F+y*Z+S*ie,r[15]=E*b+T*k+y*J+S*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],m=e[14],g=e[3],v=e[7],d=e[11],p=e[15],E=l*m-c*u,T=a*m-c*f,y=a*u-l*f,S=o*m-c*h,M=o*u-l*h,w=o*f-a*h;return t*(v*E-d*T+p*y)-n*(g*E-d*S+p*M)+s*(g*T-v*S+p*w)-r*(g*y-v*M+d*w)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],m=e[11],g=e[12],v=e[13],d=e[14],p=e[15],E=t*a-n*o,T=t*l-s*o,y=t*c-r*o,S=n*l-s*a,M=n*c-r*a,w=s*c-r*l,x=h*v-f*g,b=h*d-u*g,P=h*p-m*g,N=f*d-u*v,F=f*p-m*v,k=u*p-m*d,D=E*k-T*F+y*N+S*P-M*b+w*x;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/D;return e[0]=(a*k-l*F+c*N)*O,e[1]=(s*F-n*k-r*N)*O,e[2]=(v*w-d*M+p*S)*O,e[3]=(u*M-f*w-m*S)*O,e[4]=(l*P-o*k-c*b)*O,e[5]=(t*k-s*P+r*b)*O,e[6]=(d*y-g*w-p*T)*O,e[7]=(h*w-u*y+m*T)*O,e[8]=(o*F-a*P+c*x)*O,e[9]=(n*P-t*F-r*x)*O,e[10]=(g*M-v*y+p*E)*O,e[11]=(f*y-h*M-m*E)*O,e[12]=(a*b-o*N-l*x)*O,e[13]=(t*N-n*b+s*x)*O,e[14]=(v*T-g*S-d*E)*O,e[15]=(h*S-f*T+u*E)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,m=r*h,g=r*f,v=o*h,d=o*f,p=a*f,E=l*c,T=l*h,y=l*f,S=n.x,M=n.y,w=n.z;return s[0]=(1-(v+p))*S,s[1]=(m+y)*S,s[2]=(g-T)*S,s[3]=0,s[4]=(m-y)*M,s[5]=(1-(u+p))*M,s[6]=(d+E)*M,s[7]=0,s[8]=(g+T)*w,s[9]=(d-E)*w,s[10]=(1-(u+v))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=qs.set(s[0],s[1],s[2]).length(),a=qs.set(s[4],s[5],s[6]).length(),l=qs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),di.copy(this);let c=1/o,h=1/a,f=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=f,di.elements[9]*=f,di.elements[10]*=f,t.setFromRotationMatrix(di),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=gi,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),m=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===gi)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ur)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=gi,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),m=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===gi)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===ur)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};yl.prototype.isMatrix4=!0;var vt=yl,qs=new R,di=new vt,Ip=new R(0,0,0),Lp=new R(1,1,1),ns=new R,oa=new R,Xn=new R,Mu=new vt,Eu=new sn,On=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Rt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dp=0,Su=new R,Ys=new sn,ki=new vt,aa=new R,kr=new R,Np=new R,Up=new sn,bu=new R(1,0,0),wu=new R(0,1,0),Tu=new R(0,0,1),Au={type:"added"},Fp={type:"removed"},Zs={type:"childadded",child:null},Bc={type:"childremoved",child:null},tn=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new On,n=new sn,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new wt}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(bu,e)}rotateY(e){return this.rotateOnAxis(wu,e)}rotateZ(e){return this.rotateOnAxis(Tu,e)}translateOnAxis(e,t){return Su.copy(e).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bu,e)}translateY(e){return this.translateOnAxis(wu,e)}translateZ(e){return this.translateOnAxis(Tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?aa.copy(e):aa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(kr,aa,this.up):ki.lookAt(aa,kr,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(ki),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Au),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fp),Bc.child=e,this.dispatchEvent(Bc),Bc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Au),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e,Np),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,Up,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};tn.DEFAULT_UP=new R(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var je=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bp={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let d=t.getJointPose(v,n),p=this._getHandJoint(c,v);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&u>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new je;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},la={h:0,s:0,l:0};function Hc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Lt.workingColorSpace){if(e=Dh(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Hc(o,r,e+1/3),this.g=Hc(o,r,e),this.b=Hc(o,r,e-1/3)}return Lt.colorSpaceToWorking(this,s),this}setStyle(e,t=An){function n(r){r!==void 0&&parseFloat(r)<1&&gt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:gt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);gt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){let n=Od[e.toLowerCase()];return n!==void 0?this.setHex(n,t):gt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return Lt.workingToColorSpace(Ln.copy(this),e),Math.round(Rt(Ln.r*255,0,255))*65536+Math.round(Rt(Ln.g*255,0,255))*256+Math.round(Rt(Ln.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(Ln.copy(this),t);let n=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=An){Lt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,s=Ln.b;return e!==An?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(la);let n=eo(is.h,la.h,t),s=eo(is.s,la.s,t),r=eo(is.l,la.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new oe;oe.NAMES=Od;var co=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new oe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var xi=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fi=new R,Vi=new R,Oc=new R,Wi=new R,Js=new R,$s=new R,Ru=new R,Gc=new R,zc=new R,kc=new R,Vc=new rn,Wc=new rn,Xc=new rn,Yi=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fi.subVectors(e,t),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fi.subVectors(s,t),Vi.subVectors(n,t),Oc.subVectors(e,t);let o=fi.dot(fi),a=fi.dot(Vi),l=fi.dot(Oc),c=Vi.dot(Vi),h=Vi.dot(Oc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(o,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Vc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Vc.fromBufferAttribute(e,t),Wc.fromBufferAttribute(e,n),Xc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Vc,r.x),o.addScaledVector(Wc,r.y),o.addScaledVector(Xc,r.z),o}static isFrontFacing(e,t,n,s){return fi.subVectors(n,t),Vi.subVectors(e,t),fi.cross(Vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),fi.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Js.subVectors(s,n),$s.subVectors(r,n),Gc.subVectors(e,n);let l=Js.dot(Gc),c=$s.dot(Gc);if(l<=0&&c<=0)return t.copy(n);zc.subVectors(e,s);let h=Js.dot(zc),f=$s.dot(zc);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Js,o);kc.subVectors(e,r);let m=Js.dot(kc),g=$s.dot(kc);if(g>=0&&m<=g)return t.copy(r);let v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector($s,a);let d=h*g-m*f;if(d<=0&&f-h>=0&&m-g>=0)return Ru.subVectors(r,s),a=(f-h)/(f-h+(m-g)),t.copy(s).addScaledVector(Ru,a);let p=1/(d+v+u);return o=v*p,a=u*p,t.copy(n).addScaledVector(Js,o).addScaledVector($s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Li=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vr),ha.subVectors(this.max,Vr),Ks.subVectors(e.a,Vr),js.subVectors(e.b,Vr),Qs.subVectors(e.c,Vr),ss.subVectors(js,Ks),rs.subVectors(Qs,js),Es.subVectors(Ks,Qs);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Es.z,Es.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Es.z,0,-Es.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Es.y,Es.x,0];return!qc(t,Ks,js,Qs,ha)||(t=[1,0,0,0,1,0,0,0,1],!qc(t,Ks,js,Qs,ha))?!1:(ua.crossVectors(ss,rs),t=[ua.x,ua.y,ua.z],qc(t,Ks,js,Qs,ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new R,new R,new R,new R,new R,new R,new R,new R],pi=new R,ca=new Li,Ks=new R,js=new R,Qs=new R,ss=new R,rs=new R,Es=new R,Vr=new R,ha=new R,ua=new R,Ss=new R;function qc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ss.fromArray(i,r);let a=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),l=e.dot(Ss),c=t.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var mn=new R,da=new we,Hp=0,Mt=class extends _i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ph,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var ho=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var uo=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var bt=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Op=new Li,Wr=new R,Yc=new R,Di=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Op.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wr.subVectors(e,this.center);let t=Wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wr.copy(e.center).add(Yc)),this.expandByPoint(Wr.copy(e.center).sub(Yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gp=0,ni=new vt,Zc=new tn,er=new R,qn=new Li,Xr=new Li,wn=new R,Tt=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hp(e)?uo:ho)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new wt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return Zc.lookAt(e),Zc.updateMatrix(),this.applyMatrix4(Zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(qn.min,Xr.min),qn.expandByPoint(wn),wn.addVectors(qn.max,Xr.max),qn.expandByPoint(wn)):(qn.expandByPoint(Xr.min),qn.expandByPoint(Xr.max))}qn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)wn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(wn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wn.fromBufferAttribute(a,c),l&&(er.fromBufferAttribute(e,c),wn.add(er)),s=Math.max(s,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let x=0;x<n.count;x++)a[x]=new R,l[x]=new R;let c=new R,h=new R,f=new R,u=new we,m=new we,g=new we,v=new R,d=new R;function p(x,b,P){c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,P),u.fromBufferAttribute(r,x),m.fromBufferAttribute(r,b),g.fromBufferAttribute(r,P),h.sub(c),f.sub(c),m.sub(u),g.sub(u);let N=1/(m.x*g.y-g.x*m.y);isFinite(N)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(N),d.copy(f).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(N),a[x].add(v),a[b].add(v),a[P].add(v),l[x].add(d),l[b].add(d),l[P].add(d))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let x=0,b=E.length;x<b;++x){let P=E[x],N=P.start,F=P.count;for(let k=N,D=N+F;k<D;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let T=new R,y=new R,S=new R,M=new R;function w(x){S.fromBufferAttribute(s,x),M.copy(S);let b=a[x];T.copy(b),T.sub(S.multiplyScalar(S.dot(b))).normalize(),y.crossVectors(M,b);let N=y.dot(l[x])<0?-1:1;o.setXYZW(x,T.x,T.y,T.z,N)}for(let x=0,b=E.length;x<b;++x){let P=E[x],N=P.start,F=P.count;for(let k=N,D=N+F;k<D;k+=3)w(e.getX(k+0)),w(e.getX(k+1)),w(e.getX(k+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,f=new R;if(e)for(let u=0,m=e.count;u<m;u+=3){let g=e.getX(u+0),v=e.getX(u+1),d=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,d),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,m=t.count;u<m;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),m=0,g=0;for(let v=0,d=l.length;v<d;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*h;for(let p=0;p<h;p++)u[g++]=c[m++]}return new Mt(u,h,f)}if(this.index===null)return gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=e(u,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ph,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},Un=new R,_r=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array),r=Yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ao("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ao("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jc=new R,zp=new R,kp=new wt,Yn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Jc.subVectors(n,t).cross(zp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kp.getNormalMatrix(e),s=this.coplanarPoint(Jc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vp=0,ii=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Tr,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mh,this.blendDst=Eh,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fa,this.stencilZFail=Fa,this.stencilZPass=Fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){gt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new we().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Kt=class extends ii{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tr,qr=new R,nr=new R,ir=new R,sr=new we,Yr=new we,Gd=new vt,fa=new R,Zr=new R,pa=new R,Cu=new we,$c=new we,Pu=new we,nn=class extends tn{constructor(e=new Kt){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new Tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fo(t,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new _r(n,3,0,!1)),tr.setAttribute("uv",new _r(n,2,3,!1))}this.geometry=tr,this.material=e,this.center=new we(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&xt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),Gd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-ir.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ma(fa.set(-.5,-.5,0),ir,o,nr,s,r),ma(Zr.set(.5,-.5,0),ir,o,nr,s,r),ma(pa.set(.5,.5,0),ir,o,nr,s,r),Cu.set(0,0),$c.set(1,0),Pu.set(1,1);let a=e.ray.intersectTriangle(fa,Zr,pa,!1,qr);if(a===null&&(ma(Zr.set(-.5,.5,0),ir,o,nr,s,r),$c.set(0,1),a=e.ray.intersectTriangle(fa,pa,Zr,!1,qr),a===null))return;let l=e.ray.origin.distanceTo(qr);l<e.near||l>e.far||t.push({distance:l,point:qr.clone(),uv:Yi.getInterpolation(qr,fa,Zr,pa,Cu,$c,Pu,new we),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ma(i,e,t,n,s,r){sr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Yr.x=r*sr.x-s*sr.y,Yr.y=s*sr.x+r*sr.y):Yr.copy(sr),i.copy(e),i.x+=Yr.x,i.y+=Yr.y,i.applyMatrix4(Gd)}var qi=new R,Kc=new R,ga=new R,_a=new R,Ji=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Kc.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),_a.copy(this.origin).sub(Kc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ga),a=_a.dot(this.direction),l=-_a.dot(ga),c=_a.lengthSq(),h=Math.abs(1-o*o),f,u,m,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let v=1/h;f*=v,u*=v,m=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Kc).addScaledVector(ga,u),m}intersectSphere(e,t){if(e.radius<0)return null;qi.subVectors(e.center,this.origin);let n=qi.dot(this.direction),s=qi.dot(qi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,m=e.z-o.z,g=t.x-o.x,v=t.y-o.y,d=t.z-o.z,p=n.x-o.x,E=n.y-o.y,T=n.z-o.z,y=Math.abs(l),S=Math.abs(c),M=Math.abs(h),w,x,b,P,N,F,k,D,O,Z,J,te;if(y>=S&&y>=M?(b=l,F=f,O=g,te=p,l>=0?(w=c,x=h,P=u,N=m,k=v,D=d,Z=E,J=T):(w=h,x=c,P=m,N=u,k=d,D=v,Z=T,J=E)):S>=M?(b=c,F=u,O=v,te=E,c>=0?(w=h,x=l,P=m,N=f,k=d,D=g,Z=T,J=p):(w=l,x=h,P=f,N=m,k=g,D=d,Z=p,J=T)):(b=h,F=m,O=d,te=T,h>=0?(w=l,x=c,P=f,N=u,k=g,D=v,Z=p,J=E):(w=c,x=l,P=u,N=f,k=v,D=g,Z=E,J=p)),b===0)return null;let j=w/b,ie=x/b,se=1/b,Le=P-j*F,Fe=N-ie*F,De=k-j*O,Ye=D-ie*O,ot=Z-j*te,ue=J-ie*te,me=ot*Ye-ue*De,ze=Le*ue-Fe*ot,Oe=De*Fe-Ye*Le;if(s){if(me<0||ze<0||Oe<0)return null}else if((me<0||ze<0||Oe<0)&&(me>0||ze>0||Oe>0))return null;let Ae=me+ze+Oe;if(Ae===0)return null;let Ke=se*(me*F+ze*O+Oe*te);return(Ae>0?Ke<0:Ke>0)?null:this.at(Ke/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},It=class extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Iu=new vt,bs=new Ji,xa=new Di,Lu=new R,ya=new R,va=new R,Ma=new R,jc=new R,Ea=new R,Du=new R,Sa=new R,Y=class extends tn{constructor(e=new Tt,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ea.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(jc.fromBufferAttribute(f,e),o?Ea.addScaledVector(jc,h):Ea.addScaledVector(jc.sub(t),h))}t.add(Ea)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),bs.copy(e.ray).recast(e.near),!(xa.containsPoint(bs.origin)===!1&&(bs.intersectSphere(xa,Lu)===null||bs.origin.distanceToSquared(Lu)>(e.far-e.near)**2))&&(Iu.copy(r).invert(),bs.copy(e.ray).applyMatrix4(Iu),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let d=u[g],p=o[d.materialIndex],E=Math.max(d.start,m.start),T=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let y=E,S=T;y<S;y+=3){let M=a.getX(y),w=a.getX(y+1),x=a.getX(y+2);s=ba(this,p,e,n,c,h,f,M,w,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let d=g,p=v;d<p;d+=3){let E=a.getX(d),T=a.getX(d+1),y=a.getX(d+2);s=ba(this,o,e,n,c,h,f,E,T,y),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let d=u[g],p=o[d.materialIndex],E=Math.max(d.start,m.start),T=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let y=E,S=T;y<S;y+=3){let M=y,w=y+1,x=y+2;s=ba(this,p,e,n,c,h,f,M,w,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let d=g,p=v;d<p;d+=3){let E=d,T=d+1,y=d+2;s=ba(this,o,e,n,c,h,f,E,T,y),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function Wp(i,e,t,n,s,r,o,a){let l;if(e.side===vn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===fs,a),l===null)return null;Sa.copy(a),Sa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Sa);return c<t.near||c>t.far?null:{distance:c,point:Sa.clone(),object:i}}function ba(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ya),i.getVertexPosition(l,va),i.getVertexPosition(c,Ma);let h=Wp(i,e,t,n,ya,va,Ma,Du);if(h){let f=new R;Yi.getBarycoord(Du,ya,va,Ma,f),s&&(h.uv=Yi.getInterpolatedAttribute(s,a,l,c,f,new we)),r&&(h.uv1=Yi.getInterpolatedAttribute(r,a,l,c,f,new we)),o&&(h.normal=Yi.getInterpolatedAttribute(o,a,l,c,f,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new R,materialIndex:0};Yi.getNormal(ya,va,Ma,u.normal),h.face=u,h.barycoord=f}return h}var Rs=class extends Fn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Tn,h=Tn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xr=class extends Mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rr=new vt,Nu=new vt,wa=[],Uu=new Li,Xp=new vt,Jr=new Y,$r=new Di,dn=class extends Y{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),Uu.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(Uu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),$r.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union($r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),e.ray.intersectsSphere($r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),Nu.multiplyMatrices(n,rr),Jr.matrixWorld=Nu,Jr.raycast(e,wa);for(let o=0,a=wa.length;o<a;o++){let l=wa[o];l.instanceId=r,l.object=this,t.push(l)}wa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rs(new Float32Array(s*this.count),s,this.count,Cr,oi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ws=new Di,qp=new we(.5,.5),Ta=new R,yr=class{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],g=r[8],v=r[9],d=r[10],p=r[11],E=r[12],T=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,m-h,p-g,S-E).normalize(),s[1].setComponents(c+o,m+h,p+g,S+E).normalize(),s[2].setComponents(c+a,m+f,p+v,S+T).normalize(),s[3].setComponents(c-a,m-f,p-v,S-T).normalize(),n)s[4].setComponents(l,u,d,y).normalize(),s[5].setComponents(c-l,m-u,p-d,S-y).normalize();else if(s[4].setComponents(c-l,m-u,p-d,S-y).normalize(),t===gi)s[5].setComponents(c+l,m+u,p+d,S+y).normalize();else if(t===ur)s[5].setComponents(l,u,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=qp.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ta.x=s.normal.x>0?e.max.x:e.min.x,Ta.y=s.normal.y>0?e.max.y:e.min.y,Ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var yi=class extends ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ja=new R,$a=new R,Fu=new vt,Kr=new Ji,Aa=new Di,Qc=new R,Bu=new R,$i=class extends tn{constructor(e=new Tt,t=new yi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ja.fromBufferAttribute(t,s-1),$a.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ja.distanceTo($a);e.setAttribute("lineDistance",new bt(n,1))}else gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,e.ray.intersectsSphere(Aa)===!1)return;Fu.copy(s).invert(),Kr.copy(e.ray).applyMatrix4(Fu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=m,d=g-1;v<d;v+=c){let p=h.getX(v),E=h.getX(v+1),T=Ra(this,e,Kr,l,p,E,v);T&&t.push(T)}if(this.isLineLoop){let v=h.getX(g-1),d=h.getX(m),p=Ra(this,e,Kr,l,v,d,g-1);p&&t.push(p)}}else{let m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=m,d=g-1;v<d;v+=c){let p=Ra(this,e,Kr,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=Ra(this,e,Kr,l,g-1,m,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ra(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ja.fromBufferAttribute(a,s),$a.fromBufferAttribute(a,r),t.distanceSqToSegment(Ja,$a,Qc,Bu)>n)return;Qc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Qc);if(!(c<e.near||c>e.far))return{distance:c,point:Bu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Hu=new R,Ou=new R,Cs=class extends $i{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Hu.fromBufferAttribute(t,s),Ou.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Hu.distanceTo(Ou);e.setAttribute("lineDistance",new bt(n,1))}else gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ka=class extends ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gu=new vt,ch=new Ji,Ca=new Di,Pa=new R,Bn=class extends tn{constructor(e=new Tt,t=new Ka){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,e.ray.intersectsSphere(Ca)===!1)return;Gu.copy(s).invert(),ch.copy(e.ray).applyMatrix4(Gu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=u,v=m;g<v;g++){let d=c.getX(g);Pa.fromBufferAttribute(f,d),zu(Pa,d,l,s,e,t,this)}}else{let u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=u,v=m;g<v;g++)Pa.fromBufferAttribute(f,g),zu(Pa,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zu(i,e,t,n,s,r,o){let a=ch.distanceSqToPoint(i);if(a<t){let l=new R;ch.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var po=class extends Fn{constructor(e=[],t=ps,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ni=class extends Fn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var as=class extends Fn{constructor(e,t,n=Ei,s,r,o,a=Tn,l=Tn,c,h=Ii,f=1){if(h!==Ii&&h!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ja=class extends as{constructor(e,t=Ei,n=ps,s,r,o=Tn,a=Tn,l,c=Ii){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mo=class extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},lt=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(f,2));function g(v,d,p,E,T,y,S,M,w,x,b){let P=y/w,N=S/x,F=y/2,k=S/2,D=M/2,O=w+1,Z=x+1,J=0,te=0,j=new R;for(let ie=0;ie<Z;ie++){let se=ie*N-k;for(let Le=0;Le<O;Le++){let Fe=Le*P-F;j[v]=Fe*E,j[d]=se*T,j[p]=D,c.push(j.x,j.y,j.z),j[v]=0,j[d]=0,j[p]=M>0?1:-1,h.push(j.x,j.y,j.z),f.push(Le/w),f.push(1-ie/x),J+=1}}for(let ie=0;ie<x;ie++)for(let se=0;se<w;se++){let Le=u+se+O*ie,Fe=u+se+O*(ie+1),De=u+(se+1)+O*(ie+1),Ye=u+(se+1)+O*ie;l.push(Le,Fe,Ye),l.push(Fe,De,Ye),te+=6}a.addGroup(m,te,b),m+=te,u+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Gn=class i extends Tt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,m=2*f+u,g=n*2+r,v=s+1,d=new R,p=new R;for(let E=0;E<=g;E++){let T=0,y=0,S=0,M=0;if(E<=n){let b=E/n,P=b*Math.PI/2;y=-h-e*Math.cos(P),S=e*Math.sin(P),M=-e*Math.cos(P),T=b*f}else if(E<=n+r){let b=(E-n)/r;y=-h+b*t,S=e,M=0,T=f+b*u}else{let b=(E-n-r)/n,P=b*Math.PI/2;y=h+e*Math.sin(P),S=e*Math.cos(P),M=e*Math.sin(P),T=f+u+b*f}let w=Math.max(0,Math.min(1,T/m)),x=0;E===0?x=.5/s:E===g&&(x=-.5/s);for(let b=0;b<=s;b++){let P=b/s,N=P*Math.PI*2,F=Math.sin(N),k=Math.cos(N);p.x=-S*k,p.y=y,p.z=S*F,a.push(p.x,p.y,p.z),d.set(-S*k,M,S*F),d.normalize(),l.push(d.x,d.y,d.z),c.push(P+x,w)}if(E>0){let b=(E-1)*v;for(let P=0;P<s;P++){let N=b+P,F=b+P+1,k=E*v+P,D=E*v+P+1;o.push(N,F,k),o.push(F,D,k)}}}this.setIndex(o),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ps=class i extends Tt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new R,h=new we;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let m=n+f/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(a,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},_t=class i extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],g=0,v=[],d=n/2,p=0;E(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(m,2));function E(){let y=new R,S=new R,M=0,w=(t-e)/n;for(let x=0;x<=r;x++){let b=[],P=x/r,N=P*(t-e)+e;for(let F=0;F<=s;F++){let k=F/s,D=k*l+a,O=Math.sin(D),Z=Math.cos(D);S.x=N*O,S.y=-P*n+d,S.z=N*Z,f.push(S.x,S.y,S.z),y.set(O,w,Z).normalize(),u.push(y.x,y.y,y.z),m.push(k,1-P),b.push(g++)}v.push(b)}for(let x=0;x<s;x++)for(let b=0;b<r;b++){let P=v[b][x],N=v[b+1][x],F=v[b+1][x+1],k=v[b][x+1];(e>0||b!==0)&&(h.push(P,N,k),M+=3),(t>0||b!==r-1)&&(h.push(N,F,k),M+=3)}c.addGroup(p,M,0),p+=M}function T(y){let S=g,M=new we,w=new R,x=0,b=y===!0?e:t,P=y===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,d*P,0),u.push(0,P,0),m.push(.5,.5),g++;let N=g;for(let F=0;F<=s;F++){let D=F/s*l+a,O=Math.cos(D),Z=Math.sin(D);w.x=b*Z,w.y=d*P,w.z=b*O,f.push(w.x,w.y,w.z),u.push(0,P,0),M.x=O*.5+.5,M.y=Z*.5*P+.5,m.push(M.x,M.y),g++}for(let F=0;F<s;F++){let k=S+F,D=N+F;y===!0?h.push(D,D+1,k):h.push(D+1,D,k),x+=3}c.addGroup(p,x,y===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ot=class i extends _t{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qa=class i extends Tt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new bt(r,3)),this.setAttribute("normal",new bt(r.slice(),3)),this.setAttribute("uv",new bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let T=new R,y=new R,S=new R;for(let M=0;M<t.length;M+=3)m(t[M+0],T),m(t[M+1],y),m(t[M+2],S),l(T,y,S,E)}function l(E,T,y,S){let M=S+1,w=[];for(let x=0;x<=M;x++){w[x]=[];let b=E.clone().lerp(y,x/M),P=T.clone().lerp(y,x/M),N=M-x;for(let F=0;F<=N;F++)F===0&&x===M?w[x][F]=b:w[x][F]=b.clone().lerp(P,F/N)}for(let x=0;x<M;x++)for(let b=0;b<2*(M-x)-1;b++){let P=Math.floor(b/2);b%2===0?(u(w[x][P+1]),u(w[x+1][P]),u(w[x][P])):(u(w[x][P+1]),u(w[x+1][P+1]),u(w[x+1][P]))}}function c(E){let T=new R;for(let y=0;y<r.length;y+=3)T.x=r[y+0],T.y=r[y+1],T.z=r[y+2],T.normalize().multiplyScalar(E),r[y+0]=T.x,r[y+1]=T.y,r[y+2]=T.z}function h(){let E=new R;for(let T=0;T<r.length;T+=3){E.x=r[T+0],E.y=r[T+1],E.z=r[T+2];let y=d(E)/2/Math.PI+.5,S=p(E)/Math.PI+.5;o.push(y,1-S)}g(),f()}function f(){for(let E=0;E<o.length;E+=6){let T=o[E+0],y=o[E+2],S=o[E+4],M=Math.max(T,y,S),w=Math.min(T,y,S);M>.9&&w<.1&&(T<.2&&(o[E+0]+=1),y<.2&&(o[E+2]+=1),S<.2&&(o[E+4]+=1))}}function u(E){r.push(E.x,E.y,E.z)}function m(E,T){let y=E*3;T.x=e[y+0],T.y=e[y+1],T.z=e[y+2]}function g(){let E=new R,T=new R,y=new R,S=new R,M=new we,w=new we,x=new we;for(let b=0,P=0;b<r.length;b+=9,P+=6){E.set(r[b+0],r[b+1],r[b+2]),T.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),M.set(o[P+0],o[P+1]),w.set(o[P+2],o[P+3]),x.set(o[P+4],o[P+5]),S.copy(E).add(T).add(y).divideScalar(3);let N=d(S);v(M,P+0,E,N),v(w,P+2,T,N),v(x,P+4,y,N)}}function v(E,T,y,S){S<0&&E.x===1&&(o[T]=E.x-1),y.x===0&&y.z===0&&(o[T]=S/2/Math.PI+.5)}function d(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){gt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(o-h)/u;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new we:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,s=[],r=[],o=[],a=new R,l=new vt;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Rt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Rt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},vr=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new we){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*h-m*f+this.aX,c=u*f+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},el=class extends vr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,m*=h,s(o,a,u,m)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ku=new R,Vu=new R,eh=new Nh,th=new Nh,nh=new Nh,Cn=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Vu.subVectors(s[0],s[1]).add(s[0]),c=Vu);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ku.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ku),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),m),v=Math.pow(f.distanceToSquared(u),m),d=Math.pow(u.distanceToSquared(h),m);v<1e-4&&(v=1),g<1e-4&&(g=v),d<1e-4&&(d=v),eh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,v,d),th.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,v,d),nh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,v,d)}else this.curveType==="catmullrom"&&(eh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),th.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),nh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(eh.calc(l),th.calc(l),nh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Yp(i,e){let t=1-i;return t*t*e}function Zp(i,e){return 2*(1-i)*i*e}function Jp(i,e){return i*i*e}function to(i,e,t,n){return Yp(i,e)+Zp(i,t)+Jp(i,n)}function $p(i,e){let t=1-i;return t*t*t*e}function Kp(i,e){let t=1-i;return 3*t*t*i*e}function jp(i,e){return 3*(1-i)*i*i*e}function Qp(i,e){return i*i*i*e}function no(i,e,t,n,s){return $p(i,e)+Kp(i,t)+jp(i,n)+Qp(i,s)}var go=class extends Jn{constructor(e=new we,t=new we,n=new we,s=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(e,s.x,r.x,o.x,a.x),no(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tl=class extends Jn{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(e,s.x,r.x,o.x,a.x),no(e,s.y,r.y,o.y,a.y),no(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_o=class extends Jn{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nl=class extends Jn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends Jn{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(to(e,s.x,r.x,o.x),to(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends Jn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(to(e,s.x,r.x,o.x),to(e,s.y,r.y,o.y),to(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Wu(a,l.x,c.x,h.x,f.x),Wu(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new we().fromArray(s))}return this}},il=Object.freeze({__proto__:null,ArcCurve:el,CatmullRomCurve3:Cn,CubicBezierCurve:go,CubicBezierCurve3:tl,EllipseCurve:vr,LineCurve:_o,LineCurve3:nl,QuadraticBezierCurve:xo,QuadraticBezierCurve3:yo,SplineCurve:vo}),sl=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new il[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new il[s.type]().fromJSON(s))}return this}},Mo=class extends sl{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _o(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new xo(this.currentPoint.clone(),new we(e,t),new we(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new go(this.currentPoint.clone(),new we(e,t),new we(n,s),new we(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new vo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new vr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$n=class extends Mo{constructor(e){super(e),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Mo().fromJSON(s))}return this}};function em(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=zd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=rm(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,f=l;for(let u=t;u<s;u+=t){let m=i[u],g=i[u+1];m<a&&(a=m),g<l&&(l=g),m>h&&(h=m),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Eo(r,o,t,a,l,c,0),o}function zd(i,e,t,n,s){let r;if(s===gm(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Xu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Xu(o/n|0,i[o],i[o+1],r);return r&&Mr(r,r.next)&&(bo(r),r=r.next),r}function Is(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Mr(t,t.next)||cn(t.prev,t,t.next)===0)){if(bo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Eo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&hm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?nm(i,n,s,r):tm(i)){e.push(l.i,i.i,c.i),bo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=im(Is(i),e),Eo(i,e,t,n,s,r,2)):o===2&&sm(i,e,t,n,s,r):Eo(Is(i),e,t,n,s,r,1);break}}}function tm(i){let e=i.prev,t=i,n=i.next;if(cn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),m=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=m&&jr(s,a,r,l,o,c,g.x,g.y)&&cn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function nm(i,e,t,n){let s=i.prev,r=i,o=i.next;if(cn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,m=Math.min(a,l,c),g=Math.min(h,f,u),v=Math.max(a,l,c),d=Math.max(h,f,u),p=hh(m,g,e,t,n),E=hh(v,d,e,t,n),T=i.prevZ,y=i.nextZ;for(;T&&T.z>=p&&y&&y.z<=E;){if(T.x>=m&&T.x<=v&&T.y>=g&&T.y<=d&&T!==s&&T!==o&&jr(a,h,l,f,c,u,T.x,T.y)&&cn(T.prev,T,T.next)>=0||(T=T.prevZ,y.x>=m&&y.x<=v&&y.y>=g&&y.y<=d&&y!==s&&y!==o&&jr(a,h,l,f,c,u,y.x,y.y)&&cn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;T&&T.z>=p;){if(T.x>=m&&T.x<=v&&T.y>=g&&T.y<=d&&T!==s&&T!==o&&jr(a,h,l,f,c,u,T.x,T.y)&&cn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;y&&y.z<=E;){if(y.x>=m&&y.x<=v&&y.y>=g&&y.y<=d&&y!==s&&y!==o&&jr(a,h,l,f,c,u,y.x,y.y)&&cn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function im(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Mr(n,s)&&Vd(n,t,t.next,s)&&So(n,s)&&So(s,n)&&(e.push(n.i,t.i,s.i),bo(t),bo(t.next),t=i=s),t=t.next}while(t!==i);return Is(t)}function sm(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fm(o,a)){let l=Wd(o,a);o=Is(o,o.next),l=Is(l,l.next),Eo(o,e,t,n,s,r,0),Eo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function rm(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=zd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(dm(c))}s.sort(om);for(let r=0;r<s.length;r++)t=am(s[r],t);return t}function om(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function am(i,e){let t=lm(i,e);if(!t)return e;let n=Wd(t,i);return Is(n,n.next),Is(t,t.next)}function lm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Mr(i,t))return t;do{if(Mr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&kd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);So(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&cm(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function cm(i,e){return cn(i.prev,i,e.prev)<0&&cn(e.next,i,i.next)<0}function hm(i,e,t,n){let s=i;do s.z===0&&(s.z=hh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,um(s)}function um(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function hh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function dm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function kd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function jr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&kd(i,e,t,n,s,r,o,a)}function fm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!pm(i,e)&&(So(i,e)&&So(e,i)&&mm(i,e)&&(cn(i.prev,i,e.prev)||cn(i,e.prev,e))||Mr(i,e)&&cn(i.prev,i,i.next)>0&&cn(e.prev,e,e.next)>0)}function cn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Mr(i,e){return i.x===e.x&&i.y===e.y}function Vd(i,e,t,n){let s=La(cn(i,e,t)),r=La(cn(i,e,n)),o=La(cn(t,n,i)),a=La(cn(t,n,e));return!!(s!==r&&o!==a||s===0&&Ia(i,t,e)||r===0&&Ia(i,n,e)||o===0&&Ia(t,i,n)||a===0&&Ia(t,e,n))}function Ia(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function La(i){return i>0?1:i<0?-1:0}function pm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Vd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function So(i,e){return cn(i.prev,i,i.next)<0?cn(i,e,i.next)>=0&&cn(i,i.prev,e)>=0:cn(i,e,i.prev)<0||cn(i,i.next,e)<0}function mm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Wd(i,e){let t=uh(i.i,i.x,i.y),n=uh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Xu(i,e,t,n){let s=uh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gm(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var dh=class{static triangulate(e,t,n=2){return em(e,t,n)}},Ts=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];qu(e),Yu(n,e);let o=e.length;t.forEach(qu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Yu(n,t[l]);let a=dh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function qu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Yu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Kn=class i extends Tt{constructor(e=new $n([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new bt(s,3)),this.setAttribute("uv",new bt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:_m,T,y=!1,S,M,w,x;if(p){T=p.getSpacedPoints(h),y=!0,u=!1;let ge=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(h,ge),M=new R,w=new R,x=new R}u||(d=0,m=0,g=0,v=0);let b=a.extractPoints(c),P=b.shape,N=b.holes;if(!Ts.isClockWise(P)){P=P.reverse();for(let ge=0,fe=N.length;ge<fe;ge++){let _e=N[ge];Ts.isClockWise(_e)&&(N[ge]=_e.reverse())}}function k(ge){let _e=10000000000000001e-36,be=ge[0];for(let Pe=1;Pe<=ge.length;Pe++){let tt=Pe%ge.length,Je=ge[tt],Ge=Je.x-be.x,he=Je.y-be.y,U=Ge*Ge+he*he,Re=Math.max(Math.abs(Je.x),Math.abs(Je.y),Math.abs(be.x),Math.abs(be.y)),Ce=_e*Re*Re;if(U<=Ce){ge.splice(tt,1),Pe--;continue}be=Je}}k(P),N.forEach(k);let D=N.length,O=P;for(let ge=0;ge<D;ge++){let fe=N[ge];P=P.concat(fe)}function Z(ge,fe,_e){return fe||xt("ExtrudeGeometry: vec does not exist"),ge.clone().addScaledVector(fe,_e)}let J=P.length;function te(ge,fe,_e){let be,Pe,tt,Je=ge.x-fe.x,Ge=ge.y-fe.y,he=_e.x-ge.x,U=_e.y-ge.y,Re=Je*Je+Ge*Ge,Ce=Je*U-Ge*he;if(Math.abs(Ce)>Number.EPSILON){let C=Math.sqrt(Re),_=Math.sqrt(he*he+U*U),G=fe.x-Ge/C,z=fe.y+Je/C,L=_e.x-U/_,V=_e.y+he/_,Q=((L-G)*U-(V-z)*he)/(Je*U-Ge*he);be=G+Je*Q-ge.x,Pe=z+Ge*Q-ge.y;let H=be*be+Pe*Pe;if(H<=2)return new we(be,Pe);tt=Math.sqrt(H/2)}else{let C=!1;Je>Number.EPSILON?he>Number.EPSILON&&(C=!0):Je<-Number.EPSILON?he<-Number.EPSILON&&(C=!0):Math.sign(Ge)===Math.sign(U)&&(C=!0),C?(be=-Ge,Pe=Je,tt=Math.sqrt(Re)):(be=Je,Pe=Ge,tt=Math.sqrt(Re/2))}return new we(be/tt,Pe/tt)}let j=[];for(let ge=0,fe=O.length,_e=fe-1,be=ge+1;ge<fe;ge++,_e++,be++)_e===fe&&(_e=0),be===fe&&(be=0),j[ge]=te(O[ge],O[_e],O[be]);let ie=[],se,Le=j.concat();for(let ge=0,fe=D;ge<fe;ge++){let _e=N[ge];se=[];for(let be=0,Pe=_e.length,tt=Pe-1,Je=be+1;be<Pe;be++,tt++,Je++)tt===Pe&&(tt=0),Je===Pe&&(Je=0),se[be]=te(_e[be],_e[tt],_e[Je]);ie.push(se),Le=Le.concat(se)}let Fe;if(d===0)Fe=Ts.triangulateShape(O,N);else{let ge=[],fe=[];for(let _e=0;_e<d;_e++){let be=_e/d,Pe=m*Math.cos(be*Math.PI/2),tt=g*Math.sin(be*Math.PI/2)+v;for(let Je=0,Ge=O.length;Je<Ge;Je++){let he=Z(O[Je],j[Je],tt);ze(he.x,he.y,-Pe),be===0&&ge.push(he)}for(let Je=0,Ge=D;Je<Ge;Je++){let he=N[Je];se=ie[Je];let U=[];for(let Re=0,Ce=he.length;Re<Ce;Re++){let C=Z(he[Re],se[Re],tt);ze(C.x,C.y,-Pe),be===0&&U.push(C)}be===0&&fe.push(U)}}Fe=Ts.triangulateShape(ge,fe)}let De=Fe.length,Ye=g+v;for(let ge=0;ge<J;ge++){let fe=u?Z(P[ge],Le[ge],Ye):P[ge];y?(w.copy(S.normals[0]).multiplyScalar(fe.x),M.copy(S.binormals[0]).multiplyScalar(fe.y),x.copy(T[0]).add(w).add(M),ze(x.x,x.y,x.z)):ze(fe.x,fe.y,0)}for(let ge=1;ge<=h;ge++)for(let fe=0;fe<J;fe++){let _e=u?Z(P[fe],Le[fe],Ye):P[fe];y?(w.copy(S.normals[ge]).multiplyScalar(_e.x),M.copy(S.binormals[ge]).multiplyScalar(_e.y),x.copy(T[ge]).add(w).add(M),ze(x.x,x.y,x.z)):ze(_e.x,_e.y,f/h*ge)}for(let ge=d-1;ge>=0;ge--){let fe=ge/d,_e=m*Math.cos(fe*Math.PI/2),be=g*Math.sin(fe*Math.PI/2)+v;for(let Pe=0,tt=O.length;Pe<tt;Pe++){let Je=Z(O[Pe],j[Pe],be);ze(Je.x,Je.y,f+_e)}for(let Pe=0,tt=N.length;Pe<tt;Pe++){let Je=N[Pe];se=ie[Pe];for(let Ge=0,he=Je.length;Ge<he;Ge++){let U=Z(Je[Ge],se[Ge],be);y?ze(U.x,U.y+T[h-1].y,T[h-1].x+_e):ze(U.x,U.y,f+_e)}}}ot(),ue();function ot(){let ge=s.length/3;if(u){let fe=0,_e=J*fe;for(let be=0;be<De;be++){let Pe=Fe[be];Oe(Pe[2]+_e,Pe[1]+_e,Pe[0]+_e)}fe=h+d*2,_e=J*fe;for(let be=0;be<De;be++){let Pe=Fe[be];Oe(Pe[0]+_e,Pe[1]+_e,Pe[2]+_e)}}else{for(let fe=0;fe<De;fe++){let _e=Fe[fe];Oe(_e[2],_e[1],_e[0])}for(let fe=0;fe<De;fe++){let _e=Fe[fe];Oe(_e[0]+J*h,_e[1]+J*h,_e[2]+J*h)}}n.addGroup(ge,s.length/3-ge,0)}function ue(){let ge=s.length/3,fe=0;me(O,fe),fe+=O.length;for(let _e=0,be=N.length;_e<be;_e++){let Pe=N[_e];me(Pe,fe),fe+=Pe.length}n.addGroup(ge,s.length/3-ge,1)}function me(ge,fe){let _e=ge.length;for(;--_e>=0;){let be=_e,Pe=_e-1;Pe<0&&(Pe=ge.length-1);for(let tt=0,Je=h+d*2;tt<Je;tt++){let Ge=J*tt,he=J*(tt+1),U=fe+be+Ge,Re=fe+Pe+Ge,Ce=fe+Pe+he,C=fe+be+he;Ae(U,Re,Ce,C)}}}function ze(ge,fe,_e){l.push(ge),l.push(fe),l.push(_e)}function Oe(ge,fe,_e){Ke(ge),Ke(fe),Ke(_e);let be=s.length/3,Pe=E.generateTopUV(n,s,be-3,be-2,be-1);dt(Pe[0]),dt(Pe[1]),dt(Pe[2])}function Ae(ge,fe,_e,be){Ke(ge),Ke(fe),Ke(be),Ke(fe),Ke(_e),Ke(be);let Pe=s.length/3,tt=E.generateSideWallUV(n,s,Pe-6,Pe-3,Pe-2,Pe-1);dt(tt[0]),dt(tt[1]),dt(tt[3]),dt(tt[1]),dt(tt[2]),dt(tt[3])}function Ke(ge){s.push(l[ge*3+0]),s.push(l[ge*3+1]),s.push(l[ge*3+2])}function dt(ge){r.push(ge.x),r.push(ge.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new il[s.type]().fromJSON(s)),new i(n,e.options)}},_m={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new we(r,o),new we(a,l),new we(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],m=e[s*3+1],g=e[s*3+2],v=e[r*3],d=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new we(o,1-l),new we(c,1-f),new we(u,1-g),new we(v,1-p)]:[new we(a,1-l),new we(h,1-f),new we(m,1-g),new we(d,1-p)]}};function xm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var wo=class i extends Qa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},To=class i extends Tt{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Rt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,f=new R,u=new we,m=new R,g=new R,v=new R,d=0,p=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:d=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,m.x=p*1,m.y=-d,m.z=p*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:d=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,m.x=p*1,m.y=-d,m.z=p*0,g.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(g)}for(let E=0;E<=t;E++){let T=n+E*h*s,y=Math.sin(T),S=Math.cos(T);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*y,f.y=e[M].y,f.z=e[M].x*S,o.push(f.x,f.y,f.z),u.x=E/t,u.y=M/(e.length-1),a.push(u.x,u.y);let w=l[3*M+0]*y,x=l[3*M+1],b=l[3*M+0]*S;c.push(w,x,b)}}for(let E=0;E<t;E++)for(let T=0;T<e.length-1;T++){let y=T+E*e.length,S=y,M=y+e.length,w=y+e.length+1,x=y+1;r.push(S,M,x),r.push(w,x,M)}this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("uv",new bt(a,2)),this.setAttribute("normal",new bt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ui=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,m=[],g=[],v=[],d=[];for(let p=0;p<h;p++){let E=p*u-o;for(let T=0;T<c;T++){let y=T*f-r;g.push(y,-E,0),v.push(0,0,1),d.push(T/a),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){let T=E+c*p,y=E+c*(p+1),S=E+1+c*(p+1),M=E+1+c*p;m.push(T,y,M),m.push(y,S,M)}this.setIndex(m),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var pt=class i extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new R,u=new R,m=[],g=[],v=[],d=[];for(let p=0;p<=n;p++){let E=[],T=p/n,y=o+T*a,S=e*Math.cos(y),M=Math.sqrt(e*e-S*S),w=0;p===0&&o===0?w=.5/t:p===n&&l===Math.PI&&(w=-.5/t);for(let x=0;x<=t;x++){let b=x/t,P=s+b*r;f.x=-M*Math.cos(P),f.y=S,f.z=M*Math.sin(P),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),d.push(b+w,1-T),E.push(c++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let T=h[p][E+1],y=h[p][E],S=h[p+1][E],M=h[p+1][E+1];(p!==0||o>0)&&m.push(T,y,M),(p!==n-1||l<Math.PI)&&m.push(y,S,M)}this.setIndex(m),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ct=class i extends Tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new R,m=new R,g=new R;for(let v=0;v<=n;v++){let d=o+v/n*a;for(let p=0;p<=s;p++){let E=p/s*r;m.x=(e+t*Math.cos(d))*Math.cos(E),m.y=(e+t*Math.cos(d))*Math.sin(E),m.z=t*Math.sin(d),c.push(m.x,m.y,m.z),u.x=e*Math.cos(E),u.y=e*Math.sin(E),g.subVectors(m,u).normalize(),h.push(g.x,g.y,g.z),f.push(p/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let d=1;d<=s;d++){let p=(s+1)*v+d-1,E=(s+1)*(v-1)+d-1,T=(s+1)*(v-1)+d,y=(s+1)*v+d;l.push(p,E,y),l.push(E,T,y)}this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Hn=class i extends Tt{constructor(e=new yo(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,l=new R,c=new we,h=new R,f=[],u=[],m=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(m,2));function v(){for(let T=0;T<t;T++)d(T);d(r===!1?t:0),E(),p()}function d(T){h=e.getPointAt(T/t,h);let y=o.normals[T],S=o.binormals[T];for(let M=0;M<=s;M++){let w=M/s*Math.PI*2,x=Math.sin(w),b=-Math.cos(w);l.x=b*y.x+x*S.x,l.y=b*y.y+x*S.y,l.z=b*y.z+x*S.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let T=1;T<=t;T++)for(let y=1;y<=s;y++){let S=(s+1)*(T-1)+(y-1),M=(s+1)*T+(y-1),w=(s+1)*T+y,x=(s+1)*(T-1)+y;g.push(S,M,x),g.push(M,w,x)}}function E(){for(let T=0;T<=t;T++)for(let y=0;y<=s;y++)c.x=T/t,c.y=y/s,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new il[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Zu(s))s.isRenderTargetTexture?(gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Zu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Dn(i){let e={};for(let t=0;t<i.length;t++){let n=Bs(i[t]);for(let s in n)e[s]=n[s]}return e}function Zu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ym(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Uh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}var ji={clone:Bs,merge:Dn},vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new we().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new rn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Er=class extends Ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},et=class extends ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vi=class extends et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ao=class extends ii{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=vl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rl=class extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ol=class extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function or(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ih(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ls=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends ls{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oh,endingEnd:oh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ah:r=e,a=2*t-n;break;case lh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ah:o=e,l=2*n-t;break;case lh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),v=g*g,d=v*g,p=-u*d+2*u*v-u*g,E=(1+u)*d+(-1.5-2*u)*v+(-.5+u)*g+1,T=(-1-m)*d+(1.5+m)*v+.5*g,y=m*d-m*v;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+E*o[c+S]+T*o[l+S]+y*o[f+S];return r}},ll=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},cl=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hl=class extends ls{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),v=1-g;for(let d=0;d!==a;++d)r[d]=o[c+d]*v+o[l+d]*g;return r}let u=a*2,m=e-1;for(let g=0;g!==a;++g){let v=o[c+g],d=o[l+g],p=m*u+g*2,E=f[p],T=f[p+1],y=e*u+g*2,S=h[y],M=h[y+1],w=Sm(n,t,E,S,s);r[g]=Xd(w,v,T,M,d)}return r}};function Xd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Em(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Sm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Xd(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Em(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=or(t,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:or(e.times,Array),values:or(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ih(e.settings)&&(n.settings={inTangents:or(e.settings.inTangents,Array),outTangents:or(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case io:t=this.InterpolantFactoryMethodDiscrete;break;case Xa:t=this.InterpolantFactoryMethodLinear;break;case Ua:t=this.InterpolantFactoryMethodSmooth;break;case rh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return gt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return Ua;case this.InterpolantFactoryMethodBezier:return rh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ih(this.settings)&&(Ju(this.settings.inTangents,e),Ju(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(xt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(xt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){xt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){xt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&up(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){xt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ua,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,u=f-n,m=f+n;for(let g=0;g!==n;++g){let v=t[f+g];if(v!==t[u+g]||v!==t[m+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let m=0;m!==n;++m)t[u+m]=t[f+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ih(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ju(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Xa;var cs=class extends jn{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=io;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};ul.prototype.ValueTypeName="color";var dl=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};dl.prototype.ValueTypeName="number";var fl=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ro=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends jn{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=io;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};pl.prototype.ValueTypeName="vector";var ml=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],g=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qd=new ml,gl=class{constructor(e){this.manager=e!==void 0?e:qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sr=class extends tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ls=class extends Sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sh=new vt,$u=new R,Ku=new R,Co=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yr,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$u.setFromMatrixPosition(e.matrixWorld),t.position.copy($u),Ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ku),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ur||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Da=new R,Na=new sn,Ri=new R,Po=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Da,Na,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Da,Na,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,Ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},os=new R,ju=new we,Qu=new we,Rn=class extends Po{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,ju,Qu),t.subVectors(Qu,ju)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var fh=class extends Co{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},gn=class extends Sr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Fi=class extends Po{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ph=class extends Co{constructor(){super(new Fi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},br=class extends Sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new ph}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ar=-90,lr=1,_l=class extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(ar,lr,e,t);s.layers=this.layers,this.add(s);let r=new Rn(ar,lr,e,t);r.layers=this.layers,this.add(r);let o=new Rn(ar,lr,e,t);o.layers=this.layers,this.add(o);let a=new Rn(ar,lr,e,t);a.layers=this.layers,this.add(a);let l=new Rn(ar,lr,e,t);l.layers=this.layers,this.add(l);let c=new Rn(ar,lr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xl=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Io=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=bm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function bm(){this._document.hidden===!1&&this.reset()}var Fh="\\[\\]\\.:\\/",wm=new RegExp("["+Fh+"]","g"),Bh="[^"+Fh+"]",Tm="[^"+Fh.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",Bh),Rm=/(WCOD+)?/.source.replace("WCOD",Tm),Cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),Im=new RegExp("^"+Am+Rm+Cm+Pm+"$"),Lm=["material","materials","bones","map"],mh=class{constructor(e,t,n){let s=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},en=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wm,"")}static parseTrackName(e){let t=Im.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=mh;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i1=new Float32Array(1);var ed=new vt,Lo=class{constructor(e,t,n=0,s=1/0){this.ray=new Ji(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):xt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ed.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ed),this}intersectObject(e,t=!0,n=[]){return gh(e,this,n,t),n.sort(td),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)gh(e[s],this,n,t);return n.sort(td),n}};function td(i,e){return i.distance-e.distance}function gh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)gh(r[o],e,t,!0)}}var Bi=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Rt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Rt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Vh=class Vh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Vh.prototype.isMatrix2=!0;var _h=Vh;var Do=class extends _i{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Hh(i,e,t,n){let s=Dm(n);switch(t){case Rh:return i*e;case Cr:return i*e/s.components*s.byteLength;case Al:return i*e/s.components*s.byteLength;case gs:return i*e*2/s.components*s.byteLength;case Rl:return i*e*2/s.components*s.byteLength;case Ch:return i*e*3/s.components*s.byteLength;case ai:return i*e*4/s.components*s.byteLength;case Cl:return i*e*4/s.components*s.byteLength;case ko:case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:case Dl:return Math.max(i,16)*Math.max(e,8)/4;case Pl:case Ll:return Math.max(i,8)*Math.max(e,8)/2;case Nl:case Ul:case Bl:case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fl:case qo:case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ec:case tc:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ic:case sc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yo:case rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dm(i){switch(i){case zn:case bh:return{byteLength:1,components:1};case Ar:case wh:case Pn:return{byteLength:2,components:1};case wl:case Tl:return{byteLength:2,components:4};case Ei:case bl:case oi:return{byteLength:4,components:1};case Th:case Ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function mf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Hm(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<f.length;m++){let g=f[u],v=f[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let m=0,g=f.length;m<g;m++){let v=f[m];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Om=`#ifdef USE_ALPHAHASH
if(diffuseColor.a<getAlphaHashThreshold(vPosition))discard;
#endif`,Gm=`#ifdef USE_ALPHAHASH
const float ALPHA_HASH_SCALE=0.05;
float hash2D(vec2 value){
return fract(1.0e4*sin(17.0*value.x + 0.1*value.y)*(0.1 + abs(sin(13.0*value.y + value.x))));
}
float hash3D(vec3 value){
return hash2D(vec2(hash2D(value.xy),value.z));
}
float getAlphaHashThreshold(vec3 position){
float maxDeriv=max(
length(dFdx(position.xyz)),
length(dFdy(position.xyz))
);
float pixScale=1.0/(ALPHA_HASH_SCALE*maxDeriv);
vec2 pixScales=vec2(
exp2(floor(log2(pixScale))),
exp2(ceil(log2(pixScale)))
);
vec2 alpha=vec2(
hash3D(floor(pixScales.x*position.xyz)),
hash3D(floor(pixScales.y*position.xyz))
);
float lerpFactor=fract(log2(pixScale));
float x=(1.0 - lerpFactor)*alpha.x + lerpFactor*alpha.y;
float a=min(lerpFactor,1.0 - lerpFactor);
vec3 cases=vec3(
x*x/(2.0*a*(1.0 - a)),
(x - 0.5*a)/(1.0 - a),
1.0 -((1.0 - x)*(1.0 - x)/(2.0*a*(1.0 - a)))
);
float threshold=(x<(1.0 - a))
?((x<a)? cases.x : cases.y)
: cases.z;
return clamp(threshold,1.0e-6,1.0);
}
#endif`,zm=`#ifdef USE_ALPHAMAP
diffuseColor.a*=texture2D(alphaMap,vAlphaMapUv).g;
#endif`,km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vm=`#ifdef USE_ALPHATEST
#ifdef ALPHA_TO_COVERAGE
diffuseColor.a=smoothstep(alphaTest,alphaTest + fwidth(diffuseColor.a),diffuseColor.a);
if(diffuseColor.a==0.0)discard;
#else
if(diffuseColor.a<alphaTest)discard;
#endif
#endif`,Wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xm=`#ifdef USE_AOMAP
float ambientOcclusion=(texture2D(aoMap,vAoMapUv).r - 1.0)*aoMapIntensity + 1.0;
reflectedLight.indirectDiffuse*=ambientOcclusion;
#if defined( USE_CLEARCOAT )
clearcoatSpecularIndirect*=ambientOcclusion;
#endif
#if defined( USE_SHEEN )
sheenSpecularIndirect*=ambientOcclusion;
#endif
#if defined( USE_ENVMAP ) && defined( STANDARD )
float dotNV=saturate(dot(geometryNormal,geometryViewDir));
reflectedLight.indirectSpecular*=computeSpecularOcclusion(dotNV,ambientOcclusion,material.roughness);
#endif
#endif`,qm=`#ifdef USE_AOMAP
uniform sampler2D aoMap;
uniform float aoMapIntensity;
#endif`,Ym=`#ifdef USE_BATCHING
#if ! defined( GL_ANGLE_multi_draw )
#define gl_DrawID _gl_DrawID
uniform int _gl_DrawID;
#endif
uniform highp sampler2D batchingTexture;
uniform highp usampler2D batchingIdTexture;
mat4 getBatchingMatrix(const in float i){
int size=textureSize(batchingTexture,0).x;
int j=int(i)*4;
int x=j % size;
int y=j/size;
vec4 v1=texelFetch(batchingTexture,ivec2(x,y),0);
vec4 v2=texelFetch(batchingTexture,ivec2(x + 1,y),0);
vec4 v3=texelFetch(batchingTexture,ivec2(x + 2,y),0);
vec4 v4=texelFetch(batchingTexture,ivec2(x + 3,y),0);
return mat4(v1,v2,v3,v4);
}
float getIndirectIndex(const in int i){
int size=textureSize(batchingIdTexture,0).x;
int x=i % size;
int y=i/size;
return float(texelFetch(batchingIdTexture,ivec2(x,y),0).r);
}
#endif
#ifdef USE_BATCHING_COLOR
uniform sampler2D batchingColorTexture;
vec4 getBatchingColor(const in float i){
int size=textureSize(batchingColorTexture,0).x;
int j=int(i);
int x=j % size;
int y=j/size;
return texelFetch(batchingColorTexture,ivec2(x,y),0);
}
#endif`,Zm=`#ifdef USE_BATCHING
mat4 batchingMatrix=getBatchingMatrix(getIndirectIndex(gl_DrawID));
#endif`,Jm=`vec3 transformed=vec3(position);
#ifdef USE_ALPHAHASH
vPosition=vec3(position);
#endif`,$m=`vec3 objectNormal=vec3(normal);
#ifdef USE_TANGENT
vec3 objectTangent=vec3(tangent.xyz);
#endif`,Km=`float G_BlinnPhong_Implicit(){
return 0.25;
}
float D_BlinnPhong(const in float shininess,const in float dotNH){
return RECIPROCAL_PI*(shininess*0.5 + 1.0)*pow(dotNH,shininess);
}
vec3 BRDF_BlinnPhong(const in vec3 lightDir,const in vec3 viewDir,const in vec3 normal,const in vec3 specularColor,const in float shininess){
vec3 halfDir=normalize(lightDir + viewDir);
float dotNH=saturate(dot(normal,halfDir));
float dotVH=saturate(dot(viewDir,halfDir));
vec3 F=F_Schlick(specularColor,1.0,dotVH);
float G=G_BlinnPhong_Implicit();
float D=D_BlinnPhong(shininess,dotNH);
return F*(G*D);
}//validated`,jm=`#ifdef USE_IRIDESCENCE
const mat3 XYZ_TO_REC709=mat3(
3.2404542,-0.9692660,0.0556434,
-1.5371385,1.8760108,-0.2040259,
-0.4985314,0.0415560,1.0572252
);
vec3 Fresnel0ToIor(vec3 fresnel0){
vec3 sqrtF0=sqrt(fresnel0);
return(vec3(1.0)+ sqrtF0)/(vec3(1.0)- sqrtF0);
}
vec3 IorToFresnel0(vec3 transmittedIor,float incidentIor){
return pow2((transmittedIor - vec3(incidentIor))/(transmittedIor + vec3(incidentIor)));
}
float IorToFresnel0(float transmittedIor,float incidentIor){
return pow2((transmittedIor - incidentIor)/(transmittedIor + incidentIor));
}
vec3 evalSensitivity(float OPD,vec3 shift){
float phase=2.0*PI*OPD*1.0e-9;
vec3 val=vec3(5.4856e-13,4.4201e-13,5.2481e-13);
vec3 pos=vec3(1.6810e+06,1.7953e+06,2.2084e+06);
vec3 var=vec3(4.3278e+09,9.3046e+09,6.6121e+09);
vec3 xyz=val*sqrt(2.0*PI*var)*cos(pos*phase + shift)*exp(- pow2(phase)*var);
xyz.x +=9.7470e-14*sqrt(2.0*PI*4.5282e+09)*cos(2.2399e+06*phase + shift[ 0 ])*exp(- 4.5282e+09*pow2(phase));
xyz/=1.0685e-7;
vec3 rgb=XYZ_TO_REC709*xyz;
return rgb;
}
vec3 evalIridescence(float outsideIOR,float eta2,float cosTheta1,float thinFilmThickness,vec3 baseF0){
vec3 I;
float iridescenceIOR=mix(outsideIOR,eta2,smoothstep(0.0,0.03,thinFilmThickness));
float sinTheta2Sq=pow2(outsideIOR/iridescenceIOR)*(1.0 - pow2(cosTheta1));
float cosTheta2Sq=1.0 - sinTheta2Sq;
if(cosTheta2Sq<0.0){
return vec3(1.0);
}
float cosTheta2=sqrt(cosTheta2Sq);
float R0=IorToFresnel0(iridescenceIOR,outsideIOR);
float R12=F_Schlick(R0,1.0,cosTheta1);
float T121=1.0 - R12;
float phi12=0.0;
if(iridescenceIOR<outsideIOR)phi12=PI;
float phi21=PI - phi12;
vec3 baseIOR=Fresnel0ToIor(clamp(baseF0,0.0,0.9999));vec3 R1=IorToFresnel0(baseIOR,iridescenceIOR);
vec3 R23=F_Schlick(R1,1.0,cosTheta2);
vec3 phi23=vec3(0.0);
if(baseIOR[ 0 ]<iridescenceIOR)phi23[ 0 ]=PI;
if(baseIOR[ 1 ]<iridescenceIOR)phi23[ 1 ]=PI;
if(baseIOR[ 2 ]<iridescenceIOR)phi23[ 2 ]=PI;
float OPD=2.0*iridescenceIOR*thinFilmThickness*cosTheta2;
vec3 phi=vec3(phi21)+ phi23;
vec3 R123=clamp(R12*R23,1e-5,0.9999);
vec3 r123=sqrt(R123);
vec3 Rs=pow2(T121)*R23/(vec3(1.0)- R123);
vec3 C0=R12 + Rs;
I=C0;
vec3 Cm=Rs - T121;
for(int m=1;m<=2;++ m){
Cm*=r123;
vec3 Sm=2.0*evalSensitivity(float(m)*OPD,float(m)*phi);
I +=Cm*Sm;
}
return max(I,vec3(0.0));
}
#endif`,Qm=`#ifdef USE_BUMPMAP
uniform sampler2D bumpMap;
uniform float bumpScale;
vec2 dHdxy_fwd(){
vec2 dSTdx=dFdx(vBumpMapUv);
vec2 dSTdy=dFdy(vBumpMapUv);
float Hll=bumpScale*texture2D(bumpMap,vBumpMapUv).x;
float dBx=bumpScale*texture2D(bumpMap,vBumpMapUv + dSTdx).x - Hll;
float dBy=bumpScale*texture2D(bumpMap,vBumpMapUv + dSTdy).x - Hll;
return vec2(dBx,dBy);
}
vec3 perturbNormalArb(vec3 surf_pos,vec3 surf_norm,vec2 dHdxy,float faceDirection){
vec3 vSigmaX=normalize(dFdx(surf_pos.xyz));
vec3 vSigmaY=normalize(dFdy(surf_pos.xyz));
vec3 vN=surf_norm;
vec3 R1=cross(vSigmaY,vN);
vec3 R2=cross(vN,vSigmaX);
float fDet=dot(vSigmaX,R1)*faceDirection;
vec3 vGrad=sign(fDet)*(dHdxy.x*R1 + dHdxy.y*R2);
return normalize(abs(fDet)*surf_norm - vGrad);
}
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
vec4 plane;
#ifdef ALPHA_TO_COVERAGE
float distanceToPlane,distanceGradient;
float clipOpacity=1.0;
#pragma unroll_loop_start
for(int i=0;i<UNION_CLIPPING_PLANES;i ++){
plane=clippingPlanes[ i ];
distanceToPlane=- dot(vClipPosition,plane.xyz)+ plane.w;
distanceGradient=fwidth(distanceToPlane)/2.0;
clipOpacity*=smoothstep(- distanceGradient,distanceGradient,distanceToPlane);
if(clipOpacity==0.0)discard;
}
#pragma unroll_loop_end
#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
float unionClipOpacity=1.0;
#pragma unroll_loop_start
for(int i=UNION_CLIPPING_PLANES;i<NUM_CLIPPING_PLANES;i ++){
plane=clippingPlanes[ i ];
distanceToPlane=- dot(vClipPosition,plane.xyz)+ plane.w;
distanceGradient=fwidth(distanceToPlane)/2.0;
unionClipOpacity*=1.0 - smoothstep(- distanceGradient,distanceGradient,distanceToPlane);
}
#pragma unroll_loop_end
clipOpacity*=1.0 - unionClipOpacity;
#endif
diffuseColor.a*=clipOpacity;
if(diffuseColor.a==0.0)discard;
#else
#pragma unroll_loop_start
for(int i=0;i<UNION_CLIPPING_PLANES;i ++){
plane=clippingPlanes[ i ];
if(dot(vClipPosition,plane.xyz)>plane.w)discard;
}
#pragma unroll_loop_end
#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
bool clipped=true;
#pragma unroll_loop_start
for(int i=UNION_CLIPPING_PLANES;i<NUM_CLIPPING_PLANES;i ++){
plane=clippingPlanes[ i ];
clipped=(dot(vClipPosition,plane.xyz)>plane.w)&& clipped;
}
#pragma unroll_loop_end
if(clipped)discard;
#endif
#endif
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
varying vec3 vClipPosition;
uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
diffuseColor*=vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
varying vec4 vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
varying vec4 vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
vColor=vec4(1.0);
#endif
#ifdef USE_COLOR_ALPHA
vColor*=color;
#elif defined( USE_COLOR )
vColor.rgb*=color;
#endif
#ifdef USE_INSTANCING_COLOR
vColor.rgb*=instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
vColor*=getBatchingColor(getIndirectIndex(gl_DrawID));
#endif`,l0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2(const in float x){return x*x;}
vec3 pow2(const in vec3 x){return x*x;}
float pow3(const in float x){return x*x*x;}
float pow4(const in float x){float x2=x*x;return x2*x2;}
float max3(const in vec3 v){return max(max(v.x,v.y),v.z);}
float average(const in vec3 v){return dot(v,vec3(0.3333333));}
highp float rand(const in vec2 uv){
const highp float a=12.9898,b=78.233,c=43758.5453;
highp float dt=dot(uv.xy,vec2(a,b)),sn=mod(dt,PI);
return fract(sin(sn)*c);
}
#ifdef HIGH_PRECISION
float precisionSafeLength(vec3 v){return length(v);}
#else
float precisionSafeLength(vec3 v){
float maxComponent=max3(abs(v));
return length(v/maxComponent)*maxComponent;
}
#endif
struct IncidentLight{
vec3 color;
vec3 direction;
bool visible;
};
struct ReflectedLight{
vec3 directDiffuse;
vec3 directSpecular;
vec3 indirectDiffuse;
vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
varying vec3 vPosition;
#endif
vec3 transformDirection(in vec3 dir,in mat4 matrix){
return normalize((matrix*vec4(dir,0.0)).xyz);
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix(in vec3 normal,in mat4 viewMatrix){
return normalize((vec4(normal,0.0)*viewMatrix).xyz);
}
vec3 transformDirectionByInverseViewMatrix(in vec3 dir,in mat4 viewMatrix){
return normalize((vec4(dir,0.0)*viewMatrix).xyz);
}
bool isPerspectiveMatrix(mat4 m){
return m[ 2 ][ 3 ]==- 1.0;
}
vec2 equirectUv(in vec3 dir){
float u=atan(dir.z,dir.x)*RECIPROCAL_PI2 + 0.5;
float v=asin(clamp(dir.y,- 1.0,1.0))*RECIPROCAL_PI + 0.5;
return vec2(u,v);
}
vec3 BRDF_Lambert(const in vec3 diffuseColor){
return RECIPROCAL_PI*diffuseColor;
}
vec3 F_Schlick(const in vec3 f0,const in float f90,const in float dotVH){
float fresnel=exp2((- 5.55473*dotVH - 6.98316)*dotVH);
return f0*(1.0 - fresnel)+(f90*fresnel);
}
float F_Schlick(const in float f0,const in float f90,const in float dotVH){
float fresnel=exp2((- 5.55473*dotVH - 6.98316)*dotVH);
return f0*(1.0 - fresnel)+(f90*fresnel);
}//validated`,c0=`#ifdef ENVMAP_TYPE_CUBE_UV
#define cubeUV_minMipLevel 4.0
#define cubeUV_minTileSize 16.0
float getFace(vec3 direction){
vec3 absDirection=abs(direction);
float face=- 1.0;
if(absDirection.x>absDirection.z){
if(absDirection.x>absDirection.y)
face=direction.x>0.0 ? 0.0 : 3.0;
else
face=direction.y>0.0 ? 1.0 : 4.0;
}else{
if(absDirection.z>absDirection.y)
face=direction.z>0.0 ? 2.0 : 5.0;
else
face=direction.y>0.0 ? 1.0 : 4.0;
}
return face;
}
vec2 getUV(vec3 direction,float face){
vec2 uv;
if(face==0.0){
uv=vec2(direction.z,direction.y)/abs(direction.x);
}else if(face==1.0){
uv=vec2(- direction.x,- direction.z)/abs(direction.y);
}else if(face==2.0){
uv=vec2(- direction.x,direction.y)/abs(direction.z);
}else if(face==3.0){
uv=vec2(- direction.z,direction.y)/abs(direction.x);
}else if(face==4.0){
uv=vec2(- direction.x,direction.z)/abs(direction.y);
}else{
uv=vec2(direction.x,direction.y)/abs(direction.z);
}
return 0.5*(uv + 1.0);
}
vec3 bilinearCubeUV(sampler2D envMap,vec3 direction,float mipInt){
float face=getFace(direction);
float filterInt=max(cubeUV_minMipLevel - mipInt,0.0);
mipInt=max(mipInt,cubeUV_minMipLevel);
float faceSize=exp2(mipInt);
highp vec2 uv=getUV(direction,face)*(faceSize - 2.0)+ 1.0;
if(face>2.0){
uv.y +=faceSize;
face -=3.0;
}
uv.x +=face*faceSize;
uv.x +=filterInt*3.0*cubeUV_minTileSize;
uv.y +=4.0*(exp2(CUBEUV_MAX_MIP)- faceSize);
uv.x*=CUBEUV_TEXEL_WIDTH;
uv.y*=CUBEUV_TEXEL_HEIGHT;
#ifdef texture2DGradEXT
return texture2DGradEXT(envMap,uv,vec2(0.0),vec2(0.0)).rgb;
#else
return texture2D(envMap,uv).rgb;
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
float roughnessToMip(float roughness){
float mip=0.0;
if(roughness>=cubeUV_r1){
mip=(cubeUV_r0 - roughness)*(cubeUV_m1 - cubeUV_m0)/(cubeUV_r0 - cubeUV_r1)+ cubeUV_m0;
}else if(roughness>=cubeUV_r4){
mip=(cubeUV_r1 - roughness)*(cubeUV_m4 - cubeUV_m1)/(cubeUV_r1 - cubeUV_r4)+ cubeUV_m1;
}else if(roughness>=cubeUV_r5){
mip=(cubeUV_r4 - roughness)*(cubeUV_m5 - cubeUV_m4)/(cubeUV_r4 - cubeUV_r5)+ cubeUV_m4;
}else if(roughness>=cubeUV_r6){
mip=(cubeUV_r5 - roughness)*(cubeUV_m6 - cubeUV_m5)/(cubeUV_r5 - cubeUV_r6)+ cubeUV_m5;
}else{
mip=- 2.0*log2(1.16*roughness);}
return mip;
}
vec4 textureCubeUV(sampler2D envMap,vec3 sampleDir,float roughness){
float mip=clamp(roughnessToMip(roughness),cubeUV_m0,CUBEUV_MAX_MIP);
float mipF=fract(mip);
float mipInt=floor(mip);
vec3 color0=bilinearCubeUV(envMap,sampleDir,mipInt);
if(mipF==0.0){
return vec4(color0,1.0);
}else{
vec3 color1=bilinearCubeUV(envMap,sampleDir,mipInt + 1.0);
return vec4(mix(color0,color1,mipF),1.0);
}
}
#endif`,h0=`vec3 transformedNormal=objectNormal;
#ifdef USE_TANGENT
vec3 transformedTangent=objectTangent;
#endif
#ifdef USE_BATCHING
mat3 bm=mat3(batchingMatrix);
transformedNormal/=vec3(dot(bm[ 0 ],bm[ 0 ]),dot(bm[ 1 ],bm[ 1 ]),dot(bm[ 2 ],bm[ 2 ]));
transformedNormal=bm*transformedNormal;
#ifdef USE_TANGENT
transformedTangent=bm*transformedTangent;
#endif
#endif
#ifdef USE_INSTANCING
mat3 im=mat3(instanceMatrix);
transformedNormal/=vec3(dot(im[ 0 ],im[ 0 ]),dot(im[ 1 ],im[ 1 ]),dot(im[ 2 ],im[ 2 ]));
transformedNormal=im*transformedNormal;
#ifdef USE_TANGENT
transformedTangent=im*transformedTangent;
#endif
#endif
transformedNormal=normalMatrix*transformedNormal;
#ifdef FLIP_SIDED
transformedNormal=- transformedNormal;
#endif
#ifdef USE_TANGENT
transformedTangent=(modelViewMatrix*vec4(transformedTangent,0.0)).xyz;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
uniform sampler2D displacementMap;
uniform float displacementScale;
uniform float displacementBias;
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
transformed +=normalize(objectNormal)*(texture2D(displacementMap,vDisplacementMapUv).x*displacementScale + displacementBias);
#endif`,f0=`#ifdef USE_EMISSIVEMAP
vec4 emissiveColor=texture2D(emissiveMap,vEmissiveMapUv);
#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
emissiveColor=sRGBTransferEOTF(emissiveColor);
#endif
totalEmissiveRadiance*=emissiveColor.rgb;
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m0="gl_FragColor = linearToOutputTexel( gl_FragColor );",g0=`vec4 LinearTransferOETF(in vec4 value){
return value;
}
vec4 sRGBTransferEOTF(in vec4 value){
return vec4(mix(pow(value.rgb*0.9478672986 + vec3(0.0521327014),vec3(2.4)),value.rgb*0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);
}
vec4 sRGBTransferOETF(in vec4 value){
return vec4(mix(pow(value.rgb,vec3(0.41666))*1.055 - vec3(0.055),value.rgb*12.92,vec3(lessThanEqual(value.rgb,vec3(0.0031308)))),value.a);
}`,_0=`#ifdef USE_ENVMAP
#ifdef ENV_WORLDPOS
vec3 cameraToFrag;
if(isOrthographic){
cameraToFrag=normalize(vec3(- viewMatrix[ 0 ][ 2 ],- viewMatrix[ 1 ][ 2 ],- viewMatrix[ 2 ][ 2 ]));
}else{
cameraToFrag=normalize(vWorldPosition - cameraPosition);
}
vec3 worldNormal=transformNormalByInverseViewMatrix(normal,viewMatrix);
#ifdef ENVMAP_MODE_REFLECTION
vec3 reflectVec=reflect(cameraToFrag,worldNormal);
#else
vec3 reflectVec=refract(cameraToFrag,worldNormal,refractionRatio);
#endif
#else
vec3 reflectVec=vReflect;
#endif
#ifdef ENVMAP_TYPE_CUBE
vec4 envColor=textureCube(envMap,envMapRotation*reflectVec);
#ifdef ENVMAP_BLENDING_MULTIPLY
outgoingLight=mix(outgoingLight,outgoingLight*envColor.xyz,specularStrength*reflectivity);
#elif defined( ENVMAP_BLENDING_MIX )
outgoingLight=mix(outgoingLight,envColor.xyz,specularStrength*reflectivity);
#elif defined( ENVMAP_BLENDING_ADD )
outgoingLight +=envColor.xyz*specularStrength*reflectivity;
#endif
#endif
#endif`,x0=`#ifdef USE_ENVMAP
uniform float envMapIntensity;
uniform mat3 envMapRotation;
#ifdef ENVMAP_TYPE_CUBE
uniform samplerCube envMap;
#else
uniform sampler2D envMap;
#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
#define ENV_WORLDPOS
#endif
#ifdef ENV_WORLDPOS

varying vec3 vWorldPosition;
#else
varying vec3 vReflect;
uniform float refractionRatio;
#endif
#endif`,M0=`#ifdef USE_ENVMAP
#ifdef ENV_WORLDPOS
vWorldPosition=worldPosition.xyz;
#else
vec3 cameraToVertex;
if(isOrthographic){
cameraToVertex=normalize(vec3(- viewMatrix[ 0 ][ 2 ],- viewMatrix[ 1 ][ 2 ],- viewMatrix[ 2 ][ 2 ]));
}else{
cameraToVertex=normalize(worldPosition.xyz - cameraPosition);
}
vec3 worldNormal=transformNormalByInverseViewMatrix(transformedNormal,viewMatrix);
#ifdef ENVMAP_MODE_REFLECTION
vReflect=reflect(cameraToVertex,worldNormal);
#else
vReflect=refract(cameraToVertex,worldNormal,refractionRatio);
#endif
#endif
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b0=`#ifdef USE_FOG
#ifdef FOG_EXP2
float fogFactor=1.0 - exp(- fogDensity*fogDensity*vFogDepth*vFogDepth);
#else
float fogFactor=smoothstep(fogNear,fogFar,vFogDepth);
#endif
gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,fogFactor);
#endif`,w0=`#ifdef USE_FOG
uniform vec3 fogColor;
varying float vFogDepth;
#ifdef FOG_EXP2
uniform float fogDensity;
#else
uniform float fogNear;
uniform float fogFar;
#endif
#endif`,T0=`#ifdef USE_GRADIENTMAP
uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance(vec3 normal,vec3 lightDirection){
float dotNL=dot(normal,lightDirection);
vec2 coord=vec2(dotNL*0.5 + 0.5,0.0);
#ifdef USE_GRADIENTMAP
return vec3(texture2D(gradientMap,coord).r);
#else
vec2 fw=fwidth(coord)*0.5;
return mix(vec3(0.7),vec3(1.0),smoothstep(0.7 - fw.x,0.7 + fw.x,coord.x));
#endif
}`,A0=`#ifdef USE_LIGHTMAP
uniform sampler2D lightMap;
uniform float lightMapIntensity;
#endif`,R0=`LambertMaterial material;
material.diffuseColor=diffuseColor.rgb;
material.specularStrength=specularStrength;`,C0=`varying vec3 vViewPosition;
struct LambertMaterial{
vec3 diffuseColor;
float specularStrength;
};
void RE_Direct_Lambert(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in LambertMaterial material,inout ReflectedLight reflectedLight){
float dotNL=saturate(dot(geometryNormal,directLight.direction));
vec3 irradiance=dotNL*directLight.color;
reflectedLight.directDiffuse +=irradiance*BRDF_Lambert(material.diffuseColor);
}
void RE_IndirectDiffuse_Lambert(const in vec3 irradiance,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in LambertMaterial material,inout ReflectedLight reflectedLight){
reflectedLight.indirectDiffuse +=irradiance*BRDF_Lambert(material.diffuseColor);
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt(in vec3 normal,in vec3 shCoefficients[ 9 ]){
float x=normal.x,y=normal.y,z=normal.z;
vec3 result=shCoefficients[ 0 ]*0.886227;
result +=shCoefficients[ 1 ]*2.0*0.511664*y;
result +=shCoefficients[ 2 ]*2.0*0.511664*z;
result +=shCoefficients[ 3 ]*2.0*0.511664*x;
result +=shCoefficients[ 4 ]*2.0*0.429043*x*y;
result +=shCoefficients[ 5 ]*2.0*0.429043*y*z;
result +=shCoefficients[ 6 ]*(0.743125*z*z - 0.247708);
result +=shCoefficients[ 7 ]*2.0*0.429043*x*z;
result +=shCoefficients[ 8 ]*0.429043*(x*x - y*y);
return result;
}
vec3 getLightProbeIrradiance(const in vec3 lightProbe[ 9 ],const in vec3 normal){
vec3 worldNormal=transformNormalByInverseViewMatrix(normal,viewMatrix);
vec3 irradiance=shGetIrradianceAt(worldNormal,lightProbe);
return irradiance;
}
vec3 getAmbientLightIrradiance(const in vec3 ambientLightColor){
vec3 irradiance=ambientLightColor;
return irradiance;
}
float getDistanceAttenuation(const in float lightDistance,const in float cutoffDistance,const in float decayExponent){
float distanceFalloff=1.0/max(pow(lightDistance,decayExponent),0.01);
if(cutoffDistance>0.0){
distanceFalloff*=pow2(saturate(1.0 - pow4(lightDistance/cutoffDistance)));
}
return distanceFalloff;
}
float getSpotAttenuation(const in float coneCosine,const in float penumbraCosine,const in float angleCosine){
return smoothstep(coneCosine,penumbraCosine,angleCosine);
}
#if NUM_SUN_LIGHTS > 0
struct SunLight{
vec3 direction;
vec3 color;
};
uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
void getSunLightInfo(const in SunLight sunLight,out IncidentLight light){
light.color=sunLight.color;
light.direction=sunLight.direction;
light.visible=true;
}
#endif
#if NUM_DIR_LIGHTS > 0
struct DirectionalLight{
vec3 direction;
vec3 color;
};
uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
void getDirectionalLightInfo(const in DirectionalLight directionalLight,out IncidentLight light){
light.color=directionalLight.color;
light.direction=directionalLight.direction;
light.visible=true;
}
#endif
#if NUM_POINT_LIGHTS > 0
struct PointLight{
vec3 position;
vec3 color;
float distance;
float decay;
};
uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
void getPointLightInfo(const in PointLight pointLight,const in vec3 geometryPosition,out IncidentLight light){
vec3 lVector=pointLight.position - geometryPosition;
light.direction=normalize(lVector);
float lightDistance=length(lVector);
light.color=pointLight.color;
light.color*=getDistanceAttenuation(lightDistance,pointLight.distance,pointLight.decay);
light.visible=(light.color !=vec3(0.0));
}
#endif
#if NUM_SPOT_LIGHTS > 0
struct SpotLight{
vec3 position;
vec3 direction;
vec3 color;
float distance;
float decay;
float coneCos;
float penumbraCos;
};
uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
void getSpotLightInfo(const in SpotLight spotLight,const in vec3 geometryPosition,out IncidentLight light){
vec3 lVector=spotLight.position - geometryPosition;
light.direction=normalize(lVector);
float angleCos=dot(light.direction,spotLight.direction);
float spotAttenuation=getSpotAttenuation(spotLight.coneCos,spotLight.penumbraCos,angleCos);
if(spotAttenuation>0.0){
float lightDistance=length(lVector);
light.color=spotLight.color*spotAttenuation;
light.color*=getDistanceAttenuation(lightDistance,spotLight.distance,spotLight.decay);
light.visible=(light.color !=vec3(0.0));
}else{
light.color=vec3(0.0);
light.visible=false;
}
}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
struct RectAreaLight{
vec3 color;
vec3 position;
vec3 halfWidth;
vec3 halfHeight;
};
uniform sampler2D ltc_1;uniform sampler2D ltc_2;
uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
struct HemisphereLight{
vec3 direction;
vec3 skyColor;
vec3 groundColor;
};
uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
vec3 getHemisphereLightIrradiance(const in HemisphereLight hemiLight,const in vec3 normal){
float dotNL=dot(normal,hemiLight.direction);
float hemiDiffuseWeight=0.5*dotNL + 0.5;
vec3 irradiance=mix(hemiLight.groundColor,hemiLight.skyColor,hemiDiffuseWeight);
return irradiance;
}
#endif
#include <lightprobes_pars_fragment>`,I0=`#ifdef USE_ENVMAP
vec3 getIBLIrradiance(const in vec3 normal){
#ifdef ENVMAP_TYPE_CUBE_UV
vec3 worldNormal=transformNormalByInverseViewMatrix(normal,viewMatrix);
vec4 envMapColor=textureCubeUV(envMap,envMapRotation*worldNormal,1.0);
return PI*envMapColor.rgb*envMapIntensity;
#else
return vec3(0.0);
#endif
}
vec3 getIBLRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness){
#ifdef ENVMAP_TYPE_CUBE_UV
vec3 reflectVec=reflect(- viewDir,normal);
reflectVec=normalize(mix(reflectVec,normal,pow4(roughness)));
reflectVec=transformDirectionByInverseViewMatrix(reflectVec,viewMatrix);
vec4 envMapColor=textureCubeUV(envMap,envMapRotation*reflectVec,roughness);
return envMapColor.rgb*envMapIntensity;
#else
return vec3(0.0);
#endif
}
#ifdef USE_RETROREFLECTION
vec3 getIBLRetroRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness){
#ifdef ENVMAP_TYPE_CUBE_UV
vec3 retroVec=normalize(mix(viewDir,normal,pow4(roughness)));
retroVec=transformDirectionByInverseViewMatrix(retroVec,viewMatrix);
vec4 envMapColor=textureCubeUV(envMap,envMapRotation*retroVec,roughness);
return envMapColor.rgb*envMapIntensity;
#else
return vec3(0.0);
#endif
}
#endif
#ifdef USE_ANISOTROPY
vec3 getIBLAnisotropyRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness,const in vec3 bitangent,const in float anisotropy){
#ifdef ENVMAP_TYPE_CUBE_UV
vec3 bentNormal=cross(bitangent,viewDir);
bentNormal=normalize(cross(bentNormal,bitangent));
bentNormal=normalize(mix(bentNormal,normal,pow2(pow2(1.0 - anisotropy*(1.0 - roughness)))));
return getIBLRadiance(viewDir,bentNormal,roughness);
#else
return vec3(0.0);
#endif
}
#ifdef USE_RETROREFLECTION
vec3 getIBLAnisotropyRetroRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness,const in vec3 bitangent,const in float anisotropy){
#ifdef ENVMAP_TYPE_CUBE_UV
vec3 bentNormal=cross(bitangent,viewDir);
bentNormal=normalize(cross(bentNormal,bitangent));
bentNormal=normalize(mix(bentNormal,normal,pow2(pow2(1.0 - anisotropy*(1.0 - roughness)))));
return getIBLRetroRadiance(viewDir,bentNormal,roughness);
#else
return vec3(0.0);
#endif
}
#endif
#endif
#endif`,L0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D0=`varying vec3 vViewPosition;
struct ToonMaterial{
vec3 diffuseColor;
};
void RE_Direct_Toon(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in ToonMaterial material,inout ReflectedLight reflectedLight){
vec3 irradiance=getGradientIrradiance(geometryNormal,directLight.direction)*directLight.color;
reflectedLight.directDiffuse +=irradiance*BRDF_Lambert(material.diffuseColor);
}
void RE_IndirectDiffuse_Toon(const in vec3 irradiance,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in ToonMaterial material,inout ReflectedLight reflectedLight){
reflectedLight.indirectDiffuse +=irradiance*BRDF_Lambert(material.diffuseColor);
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N0=`BlinnPhongMaterial material;
material.diffuseColor=diffuseColor.rgb;
material.specularColor=specular;
material.specularShininess=shininess;
material.specularStrength=specularStrength;`,U0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial{
vec3 diffuseColor;
vec3 specularColor;
float specularShininess;
float specularStrength;
};
void RE_Direct_BlinnPhong(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in BlinnPhongMaterial material,inout ReflectedLight reflectedLight){
float dotNL=saturate(dot(geometryNormal,directLight.direction));
vec3 irradiance=dotNL*directLight.color;
reflectedLight.directDiffuse +=irradiance*BRDF_Lambert(material.diffuseColor);
reflectedLight.directSpecular +=irradiance*BRDF_BlinnPhong(directLight.direction,geometryViewDir,geometryNormal,material.specularColor,material.specularShininess)*material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong(const in vec3 irradiance,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in BlinnPhongMaterial material,inout ReflectedLight reflectedLight){
reflectedLight.indirectDiffuse +=irradiance*BRDF_Lambert(material.diffuseColor);
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F0=`PhysicalMaterial material;
material.diffuseColor=diffuseColor.rgb;
material.diffuseContribution=diffuseColor.rgb*(1.0 - metalnessFactor);
material.metalness=metalnessFactor;
vec3 dxy=max(abs(dFdx(nonPerturbedNormal)),abs(dFdy(nonPerturbedNormal)));
float geometryRoughness=max(max(dxy.x,dxy.y),dxy.z);
material.roughness=max(roughnessFactor,0.0525);material.roughness +=geometryRoughness;
material.roughness=min(material.roughness,1.0);
#ifdef IOR
material.ior=ior;
#ifdef USE_SPECULAR
float specularIntensityFactor=specularIntensity;
vec3 specularColorFactor=specularColor;
#ifdef USE_SPECULAR_COLORMAP
specularColorFactor*=texture2D(specularColorMap,vSpecularColorMapUv).rgb;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
specularIntensityFactor*=texture2D(specularIntensityMap,vSpecularIntensityMapUv).a;
#endif
material.specularF90=mix(specularIntensityFactor,1.0,metalnessFactor);
#else
float specularIntensityFactor=1.0;
vec3 specularColorFactor=vec3(1.0);
material.specularF90=1.0;
#endif
material.specularColor=min(pow2((material.ior - 1.0)/(material.ior + 1.0))*specularColorFactor,vec3(1.0))*specularIntensityFactor;
material.specularColorBlended=mix(material.specularColor,diffuseColor.rgb,metalnessFactor);
#else
material.specularColor=vec3(0.04);
material.specularColorBlended=mix(material.specularColor,diffuseColor.rgb,metalnessFactor);
material.specularF90=1.0;
#endif
#ifdef USE_CLEARCOAT
material.clearcoat=clearcoat;
material.clearcoatRoughness=clearcoatRoughness;
material.clearcoatF0=vec3(0.04);
material.clearcoatF90=1.0;
#ifdef USE_CLEARCOATMAP
material.clearcoat*=texture2D(clearcoatMap,vClearcoatMapUv).x;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
material.clearcoatRoughness*=texture2D(clearcoatRoughnessMap,vClearcoatRoughnessMapUv).y;
#endif
material.clearcoat=saturate(material.clearcoat);material.clearcoatRoughness=max(material.clearcoatRoughness,0.0525);
material.clearcoatRoughness +=geometryRoughness;
material.clearcoatRoughness=min(material.clearcoatRoughness,1.0);
#endif
#ifdef USE_DISPERSION
material.dispersion=dispersion;
#endif
#ifdef USE_RETROREFLECTION
material.retroreflectivity=retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
material.iridescence=iridescence;
material.iridescenceIOR=iridescenceIOR;
#ifdef USE_IRIDESCENCEMAP
material.iridescence*=texture2D(iridescenceMap,vIridescenceMapUv).r;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
material.iridescenceThickness=(iridescenceThicknessMaximum - iridescenceThicknessMinimum)*texture2D(iridescenceThicknessMap,vIridescenceThicknessMapUv).g + iridescenceThicknessMinimum;
#else
material.iridescenceThickness=iridescenceThicknessMaximum;
#endif
#endif
#ifdef USE_SHEEN
material.sheenColor=sheenColor;
#ifdef USE_SHEEN_COLORMAP
material.sheenColor*=texture2D(sheenColorMap,vSheenColorMapUv).rgb;
#endif
material.sheenRoughness=clamp(sheenRoughness,0.0001,1.0);
#ifdef USE_SHEEN_ROUGHNESSMAP
material.sheenRoughness*=texture2D(sheenRoughnessMap,vSheenRoughnessMapUv).a;
#endif
#endif
#ifdef USE_ANISOTROPY
#ifdef USE_ANISOTROPYMAP
mat2 anisotropyMat=mat2(anisotropyVector.x,anisotropyVector.y,- anisotropyVector.y,anisotropyVector.x);
vec3 anisotropyPolar=texture2D(anisotropyMap,vAnisotropyMapUv).rgb;
vec2 anisotropyV=anisotropyMat*normalize(2.0*anisotropyPolar.rg - vec2(1.0))*anisotropyPolar.b;
#else
vec2 anisotropyV=anisotropyVector;
#endif
material.anisotropy=length(anisotropyV);
if(material.anisotropy==0.0){
anisotropyV=vec2(1.0,0.0);
}else{
anisotropyV/=material.anisotropy;
material.anisotropy=saturate(material.anisotropy);
}
material.alphaT=mix(pow2(material.roughness),1.0,pow2(material.anisotropy));
material.anisotropyT=tbn[ 0 ]*anisotropyV.x + tbn[ 1 ]*anisotropyV.y;
material.anisotropyB=tbn[ 1 ]*anisotropyV.x - tbn[ 0 ]*anisotropyV.y;
#endif`,B0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial{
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
vec3 clearcoatSpecularDirect=vec3(0.0);
vec3 clearcoatSpecularIndirect=vec3(0.0);
vec3 sheenSpecularDirect=vec3(0.0);
vec3 sheenSpecularIndirect=vec3(0.0);
vec3 Schlick_to_F0(const in vec3 f,const in float f90,const in float dotVH){
float x=clamp(1.0 - dotVH,0.0,1.0);
float x2=x*x;
float x5=clamp(x*x2*x2,0.0,0.9999);
return(f - vec3(f90)*x5)/(1.0 - x5);
}
float V_GGX_SmithCorrelated(const in float alpha,const in float dotNL,const in float dotNV){
float a2=pow2(alpha);
float gv=dotNL*sqrt(a2 +(1.0 - a2)*pow2(dotNV));
float gl=dotNV*sqrt(a2 +(1.0 - a2)*pow2(dotNL));
return 0.5/max(gv + gl,EPSILON);
}
float D_GGX(const in float alpha,const in float dotNH){
float a2=pow2(alpha);
float denom=pow2(dotNH)*(a2 - 1.0)+ 1.0;
return RECIPROCAL_PI*a2/pow2(denom);
}
#ifdef USE_ANISOTROPY
float V_GGX_SmithCorrelated_Anisotropic(const in float alphaT,const in float alphaB,const in float dotTV,const in float dotBV,const in float dotTL,const in float dotBL,const in float dotNV,const in float dotNL){
float gv=dotNL*length(vec3(alphaT*dotTV,alphaB*dotBV,dotNV));
float gl=dotNV*length(vec3(alphaT*dotTL,alphaB*dotBL,dotNL));
return 0.5/max(gv + gl,EPSILON);
}
float D_GGX_Anisotropic(const in float alphaT,const in float alphaB,const in float dotNH,const in float dotTH,const in float dotBH){
float a2=alphaT*alphaB;
highp vec3 v=vec3(alphaB*dotTH,alphaT*dotBH,a2*dotNH);
highp float v2=dot(v,v);
float w2=a2/v2;
return RECIPROCAL_PI*a2*pow2(w2);
}
#endif
#ifdef USE_CLEARCOAT
vec3 BRDF_GGX_Clearcoat(const in vec3 lightDir,const in vec3 viewDir,const in vec3 normal,const in PhysicalMaterial material){
vec3 f0=material.clearcoatF0;
float f90=material.clearcoatF90;
float roughness=material.clearcoatRoughness;
float alpha=pow2(roughness);
vec3 halfDir=normalize(lightDir + viewDir);
float dotNL=saturate(dot(normal,lightDir));
float dotNV=saturate(dot(normal,viewDir));
float dotNH=saturate(dot(normal,halfDir));
float dotVH=saturate(dot(viewDir,halfDir));
vec3 F=F_Schlick(f0,f90,dotVH);
float V=V_GGX_SmithCorrelated(alpha,dotNL,dotNV);
float D=D_GGX(alpha,dotNH);
return F*(V*D);
}
#endif
vec3 BRDF_GGX(const in vec3 lightDir,const in vec3 viewDir,const in vec3 normal,const in PhysicalMaterial material){
vec3 f0=material.specularColorBlended;
float f90=material.specularF90;
float roughness=material.roughness;
float alpha=pow2(roughness);
vec3 halfDir=normalize(lightDir + viewDir);
float dotNL=saturate(dot(normal,lightDir));
float dotNV=saturate(dot(normal,viewDir));
float dotNH=saturate(dot(normal,halfDir));
float dotVH=saturate(dot(viewDir,halfDir));
vec3 F=F_Schlick(f0,f90,dotVH);
#ifdef USE_IRIDESCENCE
F=mix(F,material.iridescenceFresnel,material.iridescence);
#endif
#ifdef USE_ANISOTROPY
float dotTL=dot(material.anisotropyT,lightDir);
float dotTV=dot(material.anisotropyT,viewDir);
float dotTH=dot(material.anisotropyT,halfDir);
float dotBL=dot(material.anisotropyB,lightDir);
float dotBV=dot(material.anisotropyB,viewDir);
float dotBH=dot(material.anisotropyB,halfDir);
float V=V_GGX_SmithCorrelated_Anisotropic(material.alphaT,alpha,dotTV,dotBV,dotTL,dotBL,dotNV,dotNL);
float D=D_GGX_Anisotropic(material.alphaT,alpha,dotNH,dotTH,dotBH);
#else
float V=V_GGX_SmithCorrelated(alpha,dotNL,dotNV);
float D=D_GGX(alpha,dotNH);
#endif
return F*(V*D);
}
vec2 LTC_Uv(const in vec3 N,const in vec3 V,const in float roughness){
const float LUT_SIZE=64.0;
const float LUT_SCALE=(LUT_SIZE - 1.0)/LUT_SIZE;
const float LUT_BIAS=0.5/LUT_SIZE;
float dotNV=saturate(dot(N,V));
vec2 uv=vec2(roughness,sqrt(1.0 - dotNV));
uv=uv*LUT_SCALE + LUT_BIAS;
return uv;
}
float LTC_ClippedSphereFormFactor(const in vec3 f){
float l=length(f);
return max((l*l + f.z)/(l + 1.0),0.0);
}
vec3 LTC_EdgeVectorFormFactor(const in vec3 v1,const in vec3 v2){
float x=dot(v1,v2);
float y=abs(x);
float a=0.8543985 +(0.4965155 + 0.0145206*y)*y;
float b=3.4175940 +(4.1616724 + y)*y;
float v=a/b;
float theta_sintheta=(x>0.0)? v : 0.5*inversesqrt(max(1.0 - x*x,1e-7))- v;
return cross(v1,v2)*theta_sintheta;
}
vec3 LTC_Evaluate(const in vec3 N,const in vec3 V,const in vec3 P,const in mat3 mInv,const in vec3 rectCoords[ 4 ]){
vec3 v1=rectCoords[ 1 ] - rectCoords[ 0 ];
vec3 v2=rectCoords[ 3 ] - rectCoords[ 0 ];
vec3 lightNormal=cross(v1,v2);
if(dot(lightNormal,P - rectCoords[ 0 ])<0.0)return vec3(0.0);
vec3 T1,T2;
T1=normalize(V - N*dot(V,N));
T2=- cross(N,T1);
mat3 mat=mInv*transpose(mat3(T1,T2,N));
vec3 coords[ 4 ];
coords[ 0 ]=mat*(rectCoords[ 0 ] - P);
coords[ 1 ]=mat*(rectCoords[ 1 ] - P);
coords[ 2 ]=mat*(rectCoords[ 2 ] - P);
coords[ 3 ]=mat*(rectCoords[ 3 ] - P);
coords[ 0 ]=normalize(coords[ 0 ]);
coords[ 1 ]=normalize(coords[ 1 ]);
coords[ 2 ]=normalize(coords[ 2 ]);
coords[ 3 ]=normalize(coords[ 3 ]);
vec3 vectorFormFactor=vec3(0.0);
vectorFormFactor +=LTC_EdgeVectorFormFactor(coords[ 0 ],coords[ 1 ]);
vectorFormFactor +=LTC_EdgeVectorFormFactor(coords[ 1 ],coords[ 2 ]);
vectorFormFactor +=LTC_EdgeVectorFormFactor(coords[ 2 ],coords[ 3 ]);
vectorFormFactor +=LTC_EdgeVectorFormFactor(coords[ 3 ],coords[ 0 ]);
float result=LTC_ClippedSphereFormFactor(vectorFormFactor);
return vec3(result);
}
#if defined( USE_SHEEN )
float D_Charlie(float roughness,float dotNH){
float alpha=pow2(roughness);
float invAlpha=1.0/alpha;
float cos2h=dotNH*dotNH;
float sin2h=max(1.0 - cos2h,0.0078125);
return(2.0 + invAlpha)*pow(sin2h,invAlpha*0.5)/(2.0*PI);
}
float V_Neubelt(float dotNV,float dotNL){
return saturate(1.0/(4.0*(dotNL + dotNV - dotNL*dotNV)));
}
vec3 BRDF_Sheen(const in vec3 lightDir,const in vec3 viewDir,const in vec3 normal,vec3 sheenColor,const in float sheenRoughness){
vec3 halfDir=normalize(lightDir + viewDir);
float dotNL=saturate(dot(normal,lightDir));
float dotNV=saturate(dot(normal,viewDir));
float dotNH=saturate(dot(normal,halfDir));
float D=D_Charlie(sheenRoughness,dotNH);
float V=V_Neubelt(dotNV,dotNL);
return sheenColor*(D*V);
}
#endif
float IBLSheenBRDF(const in vec3 normal,const in vec3 viewDir,const in float roughness){
float dotNV=saturate(dot(normal,viewDir));
float r2=roughness*roughness;
float rInv=1.0/(roughness + 0.1);
float a=-1.9362 + 1.0678*roughness + 0.4573*r2 - 0.8469*rInv;
float b=-0.6014 + 0.5538*roughness - 0.4670*r2 - 0.1255*rInv;
float DG=exp(a*dotNV + b);
return saturate(DG);
}
vec3 EnvironmentBRDF(const in vec3 normal,const in vec3 viewDir,const in vec3 specularColor,const in float specularF90,const in float roughness){
float dotNV=saturate(dot(normal,viewDir));
vec2 fab=texture2D(dfgLUT,vec2(roughness,dotNV)).rg;
return specularColor*fab.x + specularF90*fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence(const in vec2 fab,const in vec3 specularColor,const in float specularF90,const in float iridescence,const in vec3 iridescenceF0,inout vec3 singleScatter,inout vec3 multiScatter){
#else
void computeMultiscattering(const in vec2 fab,const in vec3 specularColor,const in float specularF90,inout vec3 singleScatter,inout vec3 multiScatter){
#endif
#ifdef USE_IRIDESCENCE
vec3 Fr=mix(specularColor,iridescenceF0,iridescence);
#else
vec3 Fr=specularColor;
#endif
vec3 FssEss=Fr*fab.x + specularF90*fab.y;
float Ess=fab.x + fab.y;
float Ems=1.0 - Ess;
vec3 Favg=Fr +(1.0 - Fr)*0.047619;vec3 Fms=FssEss*Favg/(1.0 - Ems*Favg);
singleScatter +=FssEss;
multiScatter +=Fms*Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
void RE_Direct_RectArea_Physical(const in RectAreaLight rectAreaLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){
vec3 normal=geometryNormal;
vec3 viewDir=geometryViewDir;
vec3 position=geometryPosition;
vec3 lightPos=rectAreaLight.position;
vec3 halfWidth=rectAreaLight.halfWidth;
vec3 halfHeight=rectAreaLight.halfHeight;
vec3 lightColor=rectAreaLight.color;
float roughness=material.roughness;
vec3 rectCoords[ 4 ];
rectCoords[ 0 ]=lightPos + halfWidth - halfHeight;rectCoords[ 1 ]=lightPos - halfWidth - halfHeight;
rectCoords[ 2 ]=lightPos - halfWidth + halfHeight;
rectCoords[ 3 ]=lightPos + halfWidth + halfHeight;
vec2 uv=LTC_Uv(normal,viewDir,roughness);
vec4 t1=texture2D(ltc_1,uv);
vec4 t2=texture2D(ltc_2,uv);
mat3 mInv=mat3(
vec3(t1.x,0,t1.y),
vec3(0,1,0),
vec3(t1.z,0,t1.w)
);
vec3 fresnel=(material.specularColorBlended*t2.x +(material.specularF90 - material.specularColorBlended)*t2.y);
reflectedLight.directSpecular +=lightColor*fresnel*LTC_Evaluate(normal,viewDir,position,mInv,rectCoords);
reflectedLight.directDiffuse +=lightColor*material.diffuseContribution*LTC_Evaluate(normal,viewDir,position,mat3(1.0),rectCoords);
#ifdef USE_CLEARCOAT
vec3 Ncc=geometryClearcoatNormal;
vec2 uvClearcoat=LTC_Uv(Ncc,viewDir,material.clearcoatRoughness);
vec4 t1Clearcoat=texture2D(ltc_1,uvClearcoat);
vec4 t2Clearcoat=texture2D(ltc_2,uvClearcoat);
mat3 mInvClearcoat=mat3(
vec3(t1Clearcoat.x,0,t1Clearcoat.y),
vec3(0,1,0),
vec3(t1Clearcoat.z,0,t1Clearcoat.w)
);
vec3 fresnelClearcoat=material.clearcoatF0*t2Clearcoat.x +(material.clearcoatF90 - material.clearcoatF0)*t2Clearcoat.y;
clearcoatSpecularDirect +=lightColor*fresnelClearcoat*LTC_Evaluate(Ncc,viewDir,position,mInvClearcoat,rectCoords);
#endif
}
#endif
void RE_Direct_Physical(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){
float dotNL=saturate(dot(geometryNormal,directLight.direction));
vec3 irradiance=dotNL*directLight.color;
#ifdef USE_CLEARCOAT
float dotNLcc=saturate(dot(geometryClearcoatNormal,directLight.direction));
vec3 ccIrradiance=dotNLcc*directLight.color;
clearcoatSpecularDirect +=ccIrradiance*BRDF_GGX_Clearcoat(directLight.direction,geometryViewDir,geometryClearcoatNormal,material);
#endif
#ifdef USE_SHEEN

sheenSpecularDirect +=irradiance*BRDF_Sheen(directLight.direction,geometryViewDir,geometryNormal,material.sheenColor,material.sheenRoughness);

float sheenAlbedoV=IBLSheenBRDF(geometryNormal,geometryViewDir,material.sheenRoughness);
float sheenAlbedoL=IBLSheenBRDF(geometryNormal,directLight.direction,material.sheenRoughness);

float sheenEnergyComp=1.0 - max3(material.sheenColor)*max(sheenAlbedoV,sheenAlbedoL);

irradiance*=sheenEnergyComp;

#endif
vec3 specularBRDF=BRDF_GGX(directLight.direction,geometryViewDir,geometryNormal,material);
#ifdef USE_RETROREFLECTION
vec3 retroViewDir=reflect(- geometryViewDir,geometryNormal);
vec3 retroSpecularBRDF=BRDF_GGX(directLight.direction,retroViewDir,geometryNormal,material);
specularBRDF=mix(specularBRDF,retroSpecularBRDF,saturate(material.retroreflectivity));
#endif
reflectedLight.directSpecular +=irradiance*specularBRDF*material.multiScatteringCompensation;
vec3 halfDir=normalize(directLight.direction + geometryViewDir);
float dotVH=saturate(dot(geometryViewDir,halfDir));
vec3 F=F_Schlick(material.specularColor,material.specularF90,dotVH);
#ifdef USE_RETROREFLECTION
vec3 retroHalfDir=normalize(directLight.direction + retroViewDir);
float dotRetroVH=saturate(dot(retroViewDir,retroHalfDir));
vec3 retroF=F_Schlick(material.specularColor,material.specularF90,dotRetroVH);
F=mix(F,retroF,saturate(material.retroreflectivity));
#endif
reflectedLight.directDiffuse +=irradiance*BRDF_Lambert(material.diffuseContribution)*(1.0 - F);
}
void RE_IndirectDiffuse_Physical(const in vec3 irradiance,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){
vec3 singleScattering=vec3(0.0);
vec3 multiScattering=vec3(0.0);
#ifdef USE_IRIDESCENCE
computeMultiscatteringIridescence(material.dfg,material.specularColor,material.specularF90,material.iridescence,material.iridescenceF0Dielectric,singleScattering,multiScattering);
#else
computeMultiscattering(material.dfg,material.specularColor,material.specularF90,singleScattering,multiScattering);
#endif
vec3 diffuse=irradiance*BRDF_Lambert(material.diffuseContribution)*(1.0 - singleScattering - multiScattering);
#ifdef USE_SHEEN
float sheenAlbedo=IBLSheenBRDF(geometryNormal,geometryViewDir,material.sheenRoughness);
sheenSpecularIndirect +=irradiance*material.sheenColor*sheenAlbedo*RECIPROCAL_PI;
float sheenEnergyComp=1.0 - max3(material.sheenColor)*sheenAlbedo;
diffuse*=sheenEnergyComp;
#endif
reflectedLight.indirectDiffuse +=diffuse;
}
void RE_IndirectSpecular_Physical(const in vec3 radiance,const in vec3 irradiance,const in vec3 clearcoatRadiance,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect +=clearcoatRadiance*EnvironmentBRDF(geometryClearcoatNormal,geometryViewDir,material.clearcoatF0,material.clearcoatF90,material.clearcoatRoughness);
#endif
#ifdef USE_SHEEN
sheenSpecularIndirect +=irradiance*material.sheenColor*IBLSheenBRDF(geometryNormal,geometryViewDir,material.sheenRoughness)*RECIPROCAL_PI;
#endif
vec3 singleScatteringDielectric=vec3(0.0);
vec3 multiScatteringDielectric=vec3(0.0);
vec3 singleScatteringMetallic=vec3(0.0);
vec3 multiScatteringMetallic=vec3(0.0);
#ifdef USE_IRIDESCENCE
computeMultiscatteringIridescence(material.dfg,material.specularColor,material.specularF90,material.iridescence,material.iridescenceF0Dielectric,singleScatteringDielectric,multiScatteringDielectric);
computeMultiscatteringIridescence(material.dfg,material.diffuseColor,material.specularF90,material.iridescence,material.iridescenceF0Metallic,singleScatteringMetallic,multiScatteringMetallic);
#else
computeMultiscattering(material.dfg,material.specularColor,material.specularF90,singleScatteringDielectric,multiScatteringDielectric);
computeMultiscattering(material.dfg,material.diffuseColor,material.specularF90,singleScatteringMetallic,multiScatteringMetallic);
#endif
vec3 singleScattering=mix(singleScatteringDielectric,singleScatteringMetallic,material.metalness);
vec3 multiScattering=mix(multiScatteringDielectric,multiScatteringMetallic,material.metalness);
vec3 totalScatteringDielectric=singleScatteringDielectric + multiScatteringDielectric;
vec3 diffuse=material.diffuseContribution*(1.0 - totalScatteringDielectric);
vec3 cosineWeightedIrradiance=irradiance*RECIPROCAL_PI;
vec3 indirectSpecular=radiance*singleScattering;
indirectSpecular +=multiScattering*cosineWeightedIrradiance;
vec3 indirectDiffuse=diffuse*cosineWeightedIrradiance;
#ifdef USE_SHEEN
float sheenAlbedo=IBLSheenBRDF(geometryNormal,geometryViewDir,material.sheenRoughness);
float sheenEnergyComp=1.0 - max3(material.sheenColor)*sheenAlbedo;
indirectSpecular*=sheenEnergyComp;
indirectDiffuse*=sheenEnergyComp;
#endif
reflectedLight.indirectSpecular +=indirectSpecular;
reflectedLight.indirectDiffuse +=indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion(const in float dotNV,const in float ambientOcclusion,const in float roughness){
return saturate(pow(dotNV + ambientOcclusion,exp2(- 16.0*roughness - 1.0))- 1.0 + ambientOcclusion);
}`,H0=`
vec3 geometryPosition=- vViewPosition;
vec3 geometryNormal=normal;
vec3 geometryViewDir=(isOrthographic)? vec3(0,0,1): normalize(vViewPosition);
vec3 geometryClearcoatNormal=vec3(0.0);
#ifdef USE_CLEARCOAT
geometryClearcoatNormal=clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
float dotNVi=saturate(dot(normal,geometryViewDir));
if(material.iridescenceThickness==0.0){
material.iridescence=0.0;
}else{
material.iridescence=saturate(material.iridescence);
}
if(material.iridescence>0.0){
vec3 iridescenceFresnelDielectric=evalIridescence(1.0,material.iridescenceIOR,dotNVi,material.iridescenceThickness,material.specularColor);
vec3 iridescenceFresnelMetallic=evalIridescence(1.0,material.iridescenceIOR,dotNVi,material.iridescenceThickness,material.diffuseColor);
material.iridescenceFresnel=mix(iridescenceFresnelDielectric,iridescenceFresnelMetallic,material.metalness);
material.iridescenceF0Dielectric=Schlick_to_F0(iridescenceFresnelDielectric,1.0,dotNVi);
material.iridescenceF0Metallic=Schlick_to_F0(iridescenceFresnelMetallic,1.0,dotNVi);
}
#endif
#ifdef STANDARD
float dotNVms=saturate(dot(geometryNormal,geometryViewDir));
material.dfg=texture2D(dfgLUT,vec2(material.roughness,dotNVms)).rg;
#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
float EssMs=material.dfg.x + material.dfg.y;
material.multiScatteringCompensation=1.0 + material.specularColorBlended*(1.0/EssMs - 1.0);
#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
PointLight pointLight;
#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
PointLightShadow pointLightShadow;
#endif
#pragma unroll_loop_start
for(int i=0;i<NUM_POINT_LIGHTS;i ++){
pointLight=pointLights[ i ];
getPointLightInfo(pointLight,geometryPosition,directLight);
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
pointLightShadow=pointLightShadows[ i ];
directLight.color*=(directLight.visible && receiveShadow)? getPointShadow(pointShadowMap[ i ],pointLightShadow.shadowMapSize,pointLightShadow.shadowIntensity,pointLightShadow.shadowBias,pointLightShadow.shadowRadius,vPointShadowCoord[ i ],pointLightShadow.shadowCameraNear,pointLightShadow.shadowCameraFar): 1.0;
#endif
RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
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
for(int i=0;i<NUM_SPOT_LIGHTS;i ++){
spotLight=spotLights[ i ];
getSpotLightInfo(spotLight,geometryPosition,directLight);
#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
#else
#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
#endif
#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
spotLightCoord=vSpotLightCoord[ i ].xyz/vSpotLightCoord[ i ].w;
inSpotLightMap=all(lessThan(abs(spotLightCoord*2. - 1.),vec3(1.0)));
spotColor=texture2D(spotLightMap[ SPOT_LIGHT_MAP_INDEX ],spotLightCoord.xy);
directLight.color=inSpotLightMap ? directLight.color*spotColor.rgb : directLight.color;
#endif
#undef SPOT_LIGHT_MAP_INDEX
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
spotLightShadow=spotLightShadows[ i ];
directLight.color*=(directLight.visible && receiveShadow)? getShadow(spotShadowMap[ i ],spotLightShadow.shadowMapSize,spotLightShadow.shadowIntensity,spotLightShadow.shadowBias,spotLightShadow.shadowRadius,vSpotLightCoord[ i ]): 1.0;
#endif
RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
}
#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
SunLight sunLight;
#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
SunLightShadow sunLightShadow;
#endif
#pragma unroll_loop_start
for(int i=0;i<NUM_SUN_LIGHTS;i ++){
sunLight=sunLights[ i ];
getSunLightInfo(sunLight,directLight);
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
sunLightShadow=sunLightShadows[ i ];
directLight.color*=(directLight.visible && receiveShadow)? getSunShadow(sunShadowMap[ i ],sunLightShadow,UNROLLED_LOOP_INDEX): 1.0;
#endif
RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
}
#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
DirectionalLight directionalLight;
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
DirectionalLightShadow directionalLightShadow;
#endif
#pragma unroll_loop_start
for(int i=0;i<NUM_DIR_LIGHTS;i ++){
directionalLight=directionalLights[ i ];
getDirectionalLightInfo(directionalLight,directLight);
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
directionalLightShadow=directionalLightShadows[ i ];
directLight.color*=(directLight.visible && receiveShadow)? getShadow(directionalShadowMap[ i ],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowIntensity,directionalLightShadow.shadowBias,directionalLightShadow.shadowRadius,vDirectionalShadowCoord[ i ]): 1.0;
#endif
RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
}
#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
RectAreaLight rectAreaLight;
#pragma unroll_loop_start
for(int i=0;i<NUM_RECT_AREA_LIGHTS;i ++){
rectAreaLight=rectAreaLights[ i ];
RE_Direct_RectArea(rectAreaLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
}
#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
vec3 iblIrradiance=vec3(0.0);
vec3 irradiance=getAmbientLightIrradiance(ambientLightColor);
#if defined( USE_LIGHT_PROBES )
irradiance +=getLightProbeIrradiance(lightProbe,geometryNormal);
#endif
#if ( NUM_HEMI_LIGHTS > 0 )
#pragma unroll_loop_start
for(int i=0;i<NUM_HEMI_LIGHTS;i ++){
irradiance +=getHemisphereLightIrradiance(hemisphereLights[ i ],geometryNormal);
}
#pragma unroll_loop_end
#endif
#ifdef USE_LIGHT_PROBES_GRID
vec3 probeWorldPos=((vec4(geometryPosition,1.0)- viewMatrix[ 3 ])*viewMatrix).xyz;
vec3 probeWorldNormal=transformNormalByInverseViewMatrix(geometryNormal,viewMatrix);
irradiance +=getLightProbeGridIrradiance(probeWorldPos,probeWorldNormal);
#endif
#endif
#if defined( RE_IndirectSpecular )
vec3 radiance=vec3(0.0);
vec3 clearcoatRadiance=vec3(0.0);
#endif`,O0=`#if defined( RE_IndirectDiffuse )
#ifdef USE_LIGHTMAP
vec4 lightMapTexel=texture2D(lightMap,vLightMapUv);
vec3 lightMapIrradiance=lightMapTexel.rgb*lightMapIntensity;
irradiance +=lightMapIrradiance;
#endif
#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
iblIrradiance +=getIBLIrradiance(geometryNormal);
#endif
#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
#ifdef USE_ANISOTROPY
vec3 iblRadiance=getIBLAnisotropyRadiance(geometryViewDir,geometryNormal,material.roughness,material.anisotropyB,material.anisotropy);
#else
vec3 iblRadiance=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);
#endif
#ifdef USE_RETROREFLECTION
#ifdef USE_ANISOTROPY
vec3 retroIBLRadiance=getIBLAnisotropyRetroRadiance(geometryViewDir,geometryNormal,material.roughness,material.anisotropyB,material.anisotropy);
#else
vec3 retroIBLRadiance=getIBLRetroRadiance(geometryViewDir,geometryNormal,material.roughness);
#endif
iblRadiance=mix(iblRadiance,retroIBLRadiance,saturate(material.retroreflectivity));
#endif
radiance +=iblRadiance;
#ifdef USE_CLEARCOAT
clearcoatRadiance +=getIBLRadiance(geometryViewDir,geometryClearcoatNormal,material.clearcoatRoughness);
#endif
#endif`,G0=`#if defined( RE_IndirectDiffuse )
#if defined( LAMBERT ) || defined( PHONG )
irradiance +=iblIrradiance;
#endif
RE_IndirectDiffuse(irradiance,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
#endif
#if defined( RE_IndirectSpecular )
RE_IndirectSpecular(radiance,iblIrradiance,clearcoatRadiance,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
#endif`,z0=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance(vec3 worldPos,vec3 worldNormal){
vec3 res=probesResolution;
vec3 gridRange=probesMax - probesMin;
vec3 resMinusOne=res - 1.0;
vec3 probeSpacing=gridRange/resMinusOne;
vec3 samplePos=worldPos + worldNormal*probeSpacing*0.5;
vec3 uvw=clamp((samplePos - probesMin)/gridRange,0.0,1.0);
uvw=uvw*resMinusOne/res + 0.5/res;
float nz=res.z;
float paddedSlices=nz + 2.0;
float atlasDepth=7.0*paddedSlices;
float uvZBase=uvw.z*nz + 1.0;
vec4 s0=texture(probesSH,vec3(uvw.xy,(uvZBase)/atlasDepth));
vec4 s1=texture(probesSH,vec3(uvw.xy,(uvZBase +       paddedSlices)/atlasDepth));
vec4 s2=texture(probesSH,vec3(uvw.xy,(uvZBase + 2.0*paddedSlices)/atlasDepth));
vec4 s3=texture(probesSH,vec3(uvw.xy,(uvZBase + 3.0*paddedSlices)/atlasDepth));
vec4 s4=texture(probesSH,vec3(uvw.xy,(uvZBase + 4.0*paddedSlices)/atlasDepth));
vec4 s5=texture(probesSH,vec3(uvw.xy,(uvZBase + 5.0*paddedSlices)/atlasDepth));
vec4 s6=texture(probesSH,vec3(uvw.xy,(uvZBase + 6.0*paddedSlices)/atlasDepth));
vec3 c0=s0.xyz;
vec3 c1=vec3(s0.w,s1.xy);
vec3 c2=vec3(s1.zw,s2.x);
vec3 c3=s2.yzw;
vec3 c4=s3.xyz;
vec3 c5=vec3(s3.w,s4.xy);
vec3 c6=vec3(s4.zw,s5.x);
vec3 c7=s5.yzw;
vec3 c8=s6.xyz;
float x=worldNormal.x,y=worldNormal.y,z=worldNormal.z;
vec3 result=c0*0.886227;
result +=c1*2.0*0.511664*y;
result +=c2*2.0*0.511664*z;
result +=c3*2.0*0.511664*x;
result +=c4*2.0*0.429043*x*y;
result +=c5*2.0*0.429043*y*z;
result +=c6*(0.743125*z*z - 0.247708);
result +=c7*2.0*0.429043*x*z;
result +=c8*0.429043*(x*x - y*y);
return max(result,vec3(0.0));
}
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
gl_FragDepth=vIsPerspective==0.0 ? gl_FragCoord.z : log2(vFragDepth)*logDepthBufFC*0.5;
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
uniform float logDepthBufFC;
varying float vFragDepth;
varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
varying float vFragDepth;
varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
vFragDepth=1.0 + gl_Position.w;
vIsPerspective=float(isPerspectiveMatrix(projectionMatrix));
#endif`,q0=`#ifdef USE_MAP
vec4 sampledDiffuseColor=texture2D(map,vMapUv);
#ifdef DECODE_VIDEO_TEXTURE
sampledDiffuseColor=sRGBTransferEOTF(sampledDiffuseColor);
#endif
diffuseColor*=sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
#if defined( USE_POINTS_UV )
vec2 uv=vUv;
#else
vec2 uv=(uvTransform*vec3(gl_PointCoord.x,1.0 - gl_PointCoord.y,1)).xy;
#endif
#endif
#ifdef USE_MAP
diffuseColor*=texture2D(map,uv);
#endif
#ifdef USE_ALPHAMAP
diffuseColor.a*=texture2D(alphaMap,uv).g;
#endif`,J0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor=metalness;
#ifdef USE_METALNESSMAP
vec4 texelMetalness=texture2D(metalnessMap,vMetalnessMapUv);
metalnessFactor*=texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
float morphTargetInfluences[ MORPHTARGETS_COUNT ];
float morphTargetBaseInfluence=texelFetch(morphTexture,ivec2(0,gl_InstanceID),0).r;
for(int i=0;i<MORPHTARGETS_COUNT;i ++){
morphTargetInfluences[i]=texelFetch(morphTexture,ivec2(i + 1,gl_InstanceID),0).r;
}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
vColor*=morphTargetBaseInfluence;
for(int i=0;i<MORPHTARGETS_COUNT;i ++){
#if defined( USE_COLOR_ALPHA )
if(morphTargetInfluences[ i ] !=0.0)vColor +=getMorph(gl_VertexID,i,2)*morphTargetInfluences[ i ];
#elif defined( USE_COLOR )
if(morphTargetInfluences[ i ] !=0.0)vColor +=getMorph(gl_VertexID,i,2).rgb*morphTargetInfluences[ i ];
#endif
}
#endif`,eg=`#ifdef USE_MORPHNORMALS
objectNormal*=morphTargetBaseInfluence;
for(int i=0;i<MORPHTARGETS_COUNT;i ++){
if(morphTargetInfluences[ i ] !=0.0)objectNormal +=getMorph(gl_VertexID,i,1).xyz*morphTargetInfluences[ i ];
}
#endif`,tg=`#ifdef USE_MORPHTARGETS
#ifndef USE_INSTANCING_MORPH
uniform float morphTargetBaseInfluence;
uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
#endif
uniform sampler2DArray morphTargetsTexture;
uniform ivec2 morphTargetsTextureSize;
vec4 getMorph(const in int vertexIndex,const in int morphTargetIndex,const in int offset){
int texelIndex=vertexIndex*MORPHTARGETS_TEXTURE_STRIDE + offset;
int y=texelIndex/morphTargetsTextureSize.x;
int x=texelIndex - y*morphTargetsTextureSize.x;
ivec3 morphUV=ivec3(x,y,morphTargetIndex);
return texelFetch(morphTargetsTexture,morphUV,0);
}
#endif`,ng=`#ifdef USE_MORPHTARGETS
transformed*=morphTargetBaseInfluence;
for(int i=0;i<MORPHTARGETS_COUNT;i ++){
if(morphTargetInfluences[ i ] !=0.0)transformed +=getMorph(gl_VertexID,i,0).xyz*morphTargetInfluences[ i ];
}
#endif`,ig=`float faceDirection=gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
vec3 fdx=dFdx(vViewPosition);
vec3 fdy=dFdy(vViewPosition);
vec3 normal=normalize(cross(fdx,fdy));
#else
vec3 normal=normalize(vNormal);
#ifdef DOUBLE_SIDED
normal*=faceDirection;
#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
#ifdef USE_TANGENT
mat3 tbn=mat3(normalize(vTangent),normalize(vBitangent),normal);
#else
mat3 tbn=getTangentFrame(- vViewPosition,normal,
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
tbn[0]*=faceDirection;
tbn[1]*=faceDirection;
#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
#ifdef USE_TANGENT
mat3 tbn2=mat3(normalize(vTangent),normalize(vBitangent),normal);
#else
mat3 tbn2=getTangentFrame(- vViewPosition,normal,vClearcoatNormalMapUv);
#endif
#ifdef DOUBLE_SIDED
tbn2[0]*=faceDirection;
tbn2[1]*=faceDirection;
#endif
#endif
vec3 nonPerturbedNormal=normal;`,sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
normal=texture2D(normalMap,vNormalMapUv).xyz*2.0 - 1.0;
#ifdef FLIP_SIDED
normal=- normal;
#endif
#ifdef DOUBLE_SIDED
normal=normal*faceDirection;
#endif
normal=normalize(normalMatrix*normal);
#elif defined( USE_NORMALMAP_TANGENTSPACE )
vec3 mapN=texture2D(normalMap,vNormalMapUv).xyz*2.0 - 1.0;
#if defined( USE_PACKED_NORMALMAP )
mapN=vec3(mapN.xy,sqrt(saturate(1.0 - dot(mapN.xy,mapN.xy))));
#endif
mapN.xy*=normalScale;
normal=normalize(tbn*mapN);
#elif defined( USE_BUMPMAP )
normal=perturbNormalArb(- vViewPosition,normal,dHdxy_fwd(),faceDirection);
#endif`,rg=`#ifndef FLAT_SHADED
varying vec3 vNormal;
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif`,og=`#ifndef FLAT_SHADED
varying vec3 vNormal;
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif`,ag=`#ifndef FLAT_SHADED
vNormal=normalize(transformedNormal);
#ifdef USE_TANGENT
vTangent=normalize(transformedTangent);
vBitangent=normalize(cross(vNormal,vTangent)*tangent.w);
#ifdef FLIP_SIDED
vBitangent=- vBitangent;
#endif
#endif
#endif`,lg=`#ifdef USE_NORMALMAP
uniform sampler2D normalMap;
uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
mat3 getTangentFrame(vec3 eye_pos,vec3 surf_norm,vec2 uv){
vec3 q0=dFdx(eye_pos.xyz);
vec3 q1=dFdy(eye_pos.xyz);
vec2 st0=dFdx(uv.st);
vec2 st1=dFdy(uv.st);
vec3 N=surf_norm;
vec3 q1perp=cross(q1,N);
vec3 q0perp=cross(N,q0);
vec3 T=q1perp*st0.x + q0perp*st1.x;
vec3 B=q1perp*st0.y + q0perp*st1.y;
float det=max(dot(T,T),dot(B,B));
float scale=(det==0.0)? 0.0 : inversesqrt(det);
return mat3(T*scale,B*scale,N);
}
#endif`,cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hg=`#ifdef USE_CLEARCOAT_NORMALMAP
vec3 clearcoatMapN=texture2D(clearcoatNormalMap,vClearcoatNormalMapUv).xyz*2.0 - 1.0;
clearcoatMapN.xy*=clearcoatNormalScale;
clearcoatNormal=normalize(tbn2*clearcoatMapN);
#endif`,ug=`#ifdef USE_CLEARCOATMAP
uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
uniform sampler2D clearcoatNormalMap;
uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
uniform sampler2D clearcoatRoughnessMap;
#endif`,dg=`#ifdef USE_IRIDESCENCEMAP
uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
uniform sampler2D iridescenceThicknessMap;
#endif`,fg=`#ifdef OPAQUE
diffuseColor.a=1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a*=material.transmissionAlpha;
#endif
gl_FragColor=vec4(outgoingLight,diffuseColor.a);`,pg=`vec3 packNormalToRGB(const in vec3 normal){
return normalize(normal)*0.5 + 0.5;
}
vec3 unpackRGBToNormal(const in vec3 rgb){
return 2.0*rgb.xyz - 1.0;
}
const float PackUpscale=256./255.;const float UnpackDownscale=255./256.;const float ShiftRight8=1./256.;
const float Inv255=1./255.;
const vec4 PackFactors=vec4(1.0,256.0,256.0*256.0,256.0*256.0*256.0);
const vec2 UnpackFactors2=vec2(UnpackDownscale,1.0/PackFactors.g);
const vec3 UnpackFactors3=vec3(UnpackDownscale/PackFactors.rg,1.0/PackFactors.b);
const vec4 UnpackFactors4=vec4(UnpackDownscale/PackFactors.rgb,1.0/PackFactors.a);
vec4 packDepthToRGBA(const in float v){
if(v<=0.0)
return vec4(0.,0.,0.,0.);
if(v>=1.0)
return vec4(1.,1.,1.,1.);
float vuf;
float af=modf(v*PackFactors.a,vuf);
float bf=modf(vuf*ShiftRight8,vuf);
float gf=modf(vuf*ShiftRight8,vuf);
return vec4(vuf*Inv255,gf*PackUpscale,bf*PackUpscale,af);
}
vec3 packDepthToRGB(const in float v){
if(v<=0.0)
return vec3(0.,0.,0.);
if(v>=1.0)
return vec3(1.,1.,1.);
float vuf;
float bf=modf(v*PackFactors.b,vuf);
float gf=modf(vuf*ShiftRight8,vuf);
return vec3(vuf*Inv255,gf*PackUpscale,bf);
}
vec2 packDepthToRG(const in float v){
if(v<=0.0)
return vec2(0.,0.);
if(v>=1.0)
return vec2(1.,1.);
float vuf;
float gf=modf(v*256.,vuf);
return vec2(vuf*Inv255,gf);
}
float unpackRGBAToDepth(const in vec4 v){
return dot(v,UnpackFactors4);
}
float unpackRGBToDepth(const in vec3 v){
return dot(v,UnpackFactors3);
}
float unpackRGToDepth(const in vec2 v){
return v.r*UnpackFactors2.r + v.g*UnpackFactors2.g;
}
vec4 pack2HalfToRGBA(const in vec2 v){
vec4 r=vec4(v.x,fract(v.x*255.0),v.y,fract(v.y*255.0));
return vec4(r.x - r.y/255.0,r.y,r.z - r.w/255.0,r.w);
}
vec2 unpackRGBATo2Half(const in vec4 v){
return vec2(v.x +(v.y/255.0),v.z +(v.w/255.0));
}
float viewZToOrthographicDepth(const in float viewZ,const in float near,const in float far){
return(viewZ + near)/(near - far);
}
float orthographicDepthToViewZ(const in float depth,const in float near,const in float far){
#ifdef USE_REVERSED_DEPTH_BUFFER

return depth*(far - near)- far;
#else
return depth*(near - far)- near;
#endif
}
float viewZToPerspectiveDepth(const in float viewZ,const in float near,const in float far){
return((near + viewZ)*far)/((far - near)*viewZ);
}
float perspectiveDepthToViewZ(const in float depth,const in float near,const in float far){

#ifdef USE_REVERSED_DEPTH_BUFFER
return(near*far)/((near - far)*depth - near);
#else
return(near*far)/((far - near)*depth - far);
#endif
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gg=`vec4 mvPosition=vec4(transformed,1.0);
#ifdef USE_BATCHING
mvPosition=batchingMatrix*mvPosition;
#endif
#ifdef USE_INSTANCING
mvPosition=instanceMatrix*mvPosition;
#endif
mvPosition=modelViewMatrix*mvPosition;
gl_Position=projectionMatrix*mvPosition;`,_g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xg=`#ifdef DITHERING
vec3 dithering(vec3 color){
float grid_position=rand(gl_FragCoord.xy);
vec3 dither_shift_RGB=vec3(0.25/255.0,-0.25/255.0,0.25/255.0);
dither_shift_RGB=mix(2.0*dither_shift_RGB,-2.0*dither_shift_RGB,grid_position);
return color + dither_shift_RGB;
}
#endif`,yg=`float roughnessFactor=roughness;
#ifdef USE_ROUGHNESSMAP
vec4 texelRoughness=texture2D(roughnessMap,vRoughnessMapUv);
roughnessFactor*=texelRoughness.g;
#endif`,vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS*SUN_LIGHT_CASCADES ];
uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS*SUN_LIGHT_CASCADES ];
varying vec4 vSunShadowWorldPosition;
varying vec3 vSunShadowWorldNormal;
struct SunLightShadow{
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
struct DirectionalLightShadow{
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
struct SpotLightShadow{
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
struct PointLightShadow{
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
float interleavedGradientNoise(vec2 position){
return fract(52.9829189*fract(dot(position,vec2(0.06711056,0.00583715))));
}
vec2 vogelDiskSample(int sampleIndex,int samplesCount,float phi){
const float goldenAngle=2.399963229728653;
float r=sqrt((float(sampleIndex)+ 0.5)/float(samplesCount));
float theta=float(sampleIndex)*goldenAngle + phi;
return vec2(cos(theta),sin(theta))*r;
}
#endif
#if defined( SHADOWMAP_TYPE_PCF )
float getShadow(sampler2DShadow shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord){
float shadow=1.0;
shadowCoord.xyz/=shadowCoord.w;
shadowCoord.z +=shadowBias;
bool inFrustum=shadowCoord.x>=0.0 && shadowCoord.x<=1.0 && shadowCoord.y>=0.0 && shadowCoord.y<=1.0;
bool frustumTest=inFrustum && shadowCoord.z<=1.0;
if(frustumTest){
vec2 texelSize=vec2(1.0)/shadowMapSize;
float radius=shadowRadius*texelSize.x;
float phi=interleavedGradientNoise(gl_FragCoord.xy)*PI2;
shadow=(
texture(shadowMap,vec3(shadowCoord.xy + vogelDiskSample(0,5,phi)*radius,shadowCoord.z))+
texture(shadowMap,vec3(shadowCoord.xy + vogelDiskSample(1,5,phi)*radius,shadowCoord.z))+
texture(shadowMap,vec3(shadowCoord.xy + vogelDiskSample(2,5,phi)*radius,shadowCoord.z))+
texture(shadowMap,vec3(shadowCoord.xy + vogelDiskSample(3,5,phi)*radius,shadowCoord.z))+
texture(shadowMap,vec3(shadowCoord.xy + vogelDiskSample(4,5,phi)*radius,shadowCoord.z))
)*0.2;
}
return mix(1.0,shadow,shadowIntensity);
}
#elif defined( SHADOWMAP_TYPE_VSM )
float getShadow(sampler2D shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord){
float shadow=1.0;
shadowCoord.xyz/=shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadowCoord.z -=shadowBias;
#else
shadowCoord.z +=shadowBias;
#endif
bool inFrustum=shadowCoord.x>=0.0 && shadowCoord.x<=1.0 && shadowCoord.y>=0.0 && shadowCoord.y<=1.0;
bool frustumTest=inFrustum && shadowCoord.z<=1.0;
if(frustumTest){
vec2 distribution=texture2D(shadowMap,shadowCoord.xy).rg;
float mean=distribution.x;
float variance=distribution.y*distribution.y;
#ifdef USE_REVERSED_DEPTH_BUFFER
float hard_shadow=step(mean,shadowCoord.z);
#else
float hard_shadow=step(shadowCoord.z,mean);
#endif

if(hard_shadow==1.0){
shadow=1.0;
}else{
variance=max(variance,0.0000001);
float d=shadowCoord.z - mean;
float p_max=variance/(variance + d*d);
p_max=clamp((p_max - 0.3)/0.65,0.0,1.0);
shadow=max(hard_shadow,p_max);
}
}
return mix(1.0,shadow,shadowIntensity);
}
#else
float getShadow(sampler2D shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord){
float shadow=1.0;
shadowCoord.xyz/=shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadowCoord.z -=shadowBias;
#else
shadowCoord.z +=shadowBias;
#endif
bool inFrustum=shadowCoord.x>=0.0 && shadowCoord.x<=1.0 && shadowCoord.y>=0.0 && shadowCoord.y<=1.0;
bool frustumTest=inFrustum && shadowCoord.z<=1.0;
if(frustumTest){
float depth=texture2D(shadowMap,shadowCoord.xy).r;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadow=step(depth,shadowCoord.z);
#else
shadow=step(shadowCoord.z,depth);
#endif
}
return mix(1.0,shadow,shadowIntensity);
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
){
vec4 shadowWorldPosition=vec4(vSunShadowWorldPosition.xyz + vSunShadowWorldNormal*sunLightShadow.shadowNormalBias,1.0);
float viewDepth=vSunShadowWorldPosition.w;
int cascadeOffset=shadowIndex*SUN_LIGHT_CASCADES;
float shadow=1.0;
for(int i=SUN_LIGHT_CASCADES - 1;i>=0;i --){
vec4 cascade=sunShadowCascade[ cascadeOffset + i ];
if(viewDepth>=cascade.x && viewDepth<cascade.y){
float cascadeShadow=getShadow(
shadowMap,
sunLightShadow.shadowMapSize,
sunLightShadow.shadowIntensity,
sunLightShadow.shadowBias,
sunLightShadow.shadowRadius,
sunShadowMatrix[ cascadeOffset + i ]*shadowWorldPosition
);
shadow=mix(cascadeShadow,shadow,smoothstep(cascade.z,cascade.y,viewDepth));
}
}
return shadow;
}
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0
#if defined( SHADOWMAP_TYPE_PCF )
float getPointShadow(samplerCubeShadow shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord,float shadowCameraNear,float shadowCameraFar){
float shadow=1.0;
vec3 lightToPosition=shadowCoord.xyz;
vec3 bd3D=normalize(lightToPosition);
vec3 absVec=abs(lightToPosition);
float viewSpaceZ=max(max(absVec.x,absVec.y),absVec.z);
if(viewSpaceZ - shadowCameraFar<=0.0 && viewSpaceZ - shadowCameraNear>=0.0){
#ifdef USE_REVERSED_DEPTH_BUFFER
float dp=(shadowCameraNear*(shadowCameraFar - viewSpaceZ))/(viewSpaceZ*(shadowCameraFar - shadowCameraNear));
dp -=shadowBias;
#else
float dp=(shadowCameraFar*(viewSpaceZ - shadowCameraNear))/(viewSpaceZ*(shadowCameraFar - shadowCameraNear));
dp +=shadowBias;
#endif
float texelSize=shadowRadius/shadowMapSize.x;
vec3 absDir=abs(bd3D);
vec3 tangent=absDir.x>absDir.z ? vec3(0.0,1.0,0.0): vec3(1.0,0.0,0.0);
tangent=normalize(cross(bd3D,tangent));
vec3 bitangent=cross(bd3D,tangent);
float phi=interleavedGradientNoise(gl_FragCoord.xy)*PI2;
vec2 sample0=vogelDiskSample(0,5,phi);
vec2 sample1=vogelDiskSample(1,5,phi);
vec2 sample2=vogelDiskSample(2,5,phi);
vec2 sample3=vogelDiskSample(3,5,phi);
vec2 sample4=vogelDiskSample(4,5,phi);
shadow=(
texture(shadowMap,vec4(bd3D +(tangent*sample0.x + bitangent*sample0.y)*texelSize,dp))+
texture(shadowMap,vec4(bd3D +(tangent*sample1.x + bitangent*sample1.y)*texelSize,dp))+
texture(shadowMap,vec4(bd3D +(tangent*sample2.x + bitangent*sample2.y)*texelSize,dp))+
texture(shadowMap,vec4(bd3D +(tangent*sample3.x + bitangent*sample3.y)*texelSize,dp))+
texture(shadowMap,vec4(bd3D +(tangent*sample4.x + bitangent*sample4.y)*texelSize,dp))
)*0.2;
}
return mix(1.0,shadow,shadowIntensity);
}
#elif defined( SHADOWMAP_TYPE_BASIC )
float getPointShadow(samplerCube shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord,float shadowCameraNear,float shadowCameraFar){
float shadow=1.0;
vec3 lightToPosition=shadowCoord.xyz;
vec3 absVec=abs(lightToPosition);
float viewSpaceZ=max(max(absVec.x,absVec.y),absVec.z);
if(viewSpaceZ - shadowCameraFar<=0.0 && viewSpaceZ - shadowCameraNear>=0.0){
float dp=(shadowCameraFar*(viewSpaceZ - shadowCameraNear))/(viewSpaceZ*(shadowCameraFar - shadowCameraNear));
dp +=shadowBias;
vec3 bd3D=normalize(lightToPosition);
float depth=textureCube(shadowMap,bd3D).r;
#ifdef USE_REVERSED_DEPTH_BUFFER
depth=1.0 - depth;
#endif
shadow=step(dp,depth);
}
return mix(1.0,shadow,shadowIntensity);
}
#endif
#endif
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
struct DirectionalLightShadow{
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
};
uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
#endif
#if NUM_SPOT_LIGHT_SHADOWS > 0
struct SpotLightShadow{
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
struct PointLightShadow{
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
#endif`,Sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
#ifdef HAS_NORMAL
vec3 shadowWorldNormal=transformNormalByInverseViewMatrix(transformedNormal,viewMatrix);
#else
vec3 shadowWorldNormal=vec3(0.0);
#endif
vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
#if NUM_SUN_LIGHT_SHADOWS > 0
vSunShadowWorldPosition=vec4(worldPosition.xyz,- mvPosition.z);
vSunShadowWorldNormal=shadowWorldNormal;
#endif
#if NUM_DIR_LIGHT_SHADOWS > 0
#pragma unroll_loop_start
for(int i=0;i<NUM_DIR_LIGHT_SHADOWS;i ++){
shadowWorldPosition=worldPosition + vec4(shadowWorldNormal*directionalLightShadows[ i ].shadowNormalBias,0);
vDirectionalShadowCoord[ i ]=directionalShadowMatrix[ i ]*shadowWorldPosition;
}
#pragma unroll_loop_end
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0
#pragma unroll_loop_start
for(int i=0;i<NUM_POINT_LIGHT_SHADOWS;i ++){
shadowWorldPosition=worldPosition + vec4(shadowWorldNormal*pointLightShadows[ i ].shadowNormalBias,0);
vPointShadowCoord[ i ]=pointShadowMatrix[ i ]*shadowWorldPosition;
}
#pragma unroll_loop_end
#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
#pragma unroll_loop_start
for(int i=0;i<NUM_SPOT_LIGHT_COORDS;i ++){
shadowWorldPosition=worldPosition;
#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
shadowWorldPosition.xyz +=shadowWorldNormal*spotLightShadows[ i ].shadowNormalBias;
#endif
vSpotLightCoord[ i ]=spotLightMatrix[ i ]*shadowWorldPosition;
}
#pragma unroll_loop_end
#endif`,bg=`float getShadowMask(){
float shadow=1.0;
#ifdef USE_SHADOWMAP
#if NUM_SUN_LIGHT_SHADOWS > 0
SunLightShadow sunLight;
#pragma unroll_loop_start
for(int i=0;i<NUM_SUN_LIGHT_SHADOWS;i ++){
sunLight=sunLightShadows[ i ];
shadow*=receiveShadow ? getSunShadow(sunShadowMap[ i ],sunLight,UNROLLED_LOOP_INDEX): 1.0;
}
#pragma unroll_loop_end
#endif
#if NUM_DIR_LIGHT_SHADOWS > 0
DirectionalLightShadow directionalLight;
#pragma unroll_loop_start
for(int i=0;i<NUM_DIR_LIGHT_SHADOWS;i ++){
directionalLight=directionalLightShadows[ i ];
shadow*=receiveShadow ? getShadow(directionalShadowMap[ i ],directionalLight.shadowMapSize,directionalLight.shadowIntensity,directionalLight.shadowBias,directionalLight.shadowRadius,vDirectionalShadowCoord[ i ]): 1.0;
}
#pragma unroll_loop_end
#endif
#if NUM_SPOT_LIGHT_SHADOWS > 0
SpotLightShadow spotLight;
#pragma unroll_loop_start
for(int i=0;i<NUM_SPOT_LIGHT_SHADOWS;i ++){
spotLight=spotLightShadows[ i ];
shadow*=receiveShadow ? getShadow(spotShadowMap[ i ],spotLight.shadowMapSize,spotLight.shadowIntensity,spotLight.shadowBias,spotLight.shadowRadius,vSpotLightCoord[ i ]): 1.0;
}
#pragma unroll_loop_end
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
PointLightShadow pointLight;
#pragma unroll_loop_start
for(int i=0;i<NUM_POINT_LIGHT_SHADOWS;i ++){
pointLight=pointLightShadows[ i ];
shadow*=receiveShadow ? getPointShadow(pointShadowMap[ i ],pointLight.shadowMapSize,pointLight.shadowIntensity,pointLight.shadowBias,pointLight.shadowRadius,vPointShadowCoord[ i ],pointLight.shadowCameraNear,pointLight.shadowCameraFar): 1.0;
}
#pragma unroll_loop_end
#endif
#endif
return shadow;
}`,wg=`#ifdef USE_SKINNING
mat4 boneMatX=getBoneMatrix(skinIndex.x);
mat4 boneMatY=getBoneMatrix(skinIndex.y);
mat4 boneMatZ=getBoneMatrix(skinIndex.z);
mat4 boneMatW=getBoneMatrix(skinIndex.w);
#endif`,Tg=`#ifdef USE_SKINNING
uniform mat4 bindMatrix;
uniform mat4 bindMatrixInverse;
uniform highp sampler2D boneTexture;
mat4 getBoneMatrix(const in float i){
int size=textureSize(boneTexture,0).x;
int j=int(i)*4;
int x=j % size;
int y=j/size;
vec4 v1=texelFetch(boneTexture,ivec2(x,y),0);
vec4 v2=texelFetch(boneTexture,ivec2(x + 1,y),0);
vec4 v3=texelFetch(boneTexture,ivec2(x + 2,y),0);
vec4 v4=texelFetch(boneTexture,ivec2(x + 3,y),0);
return mat4(v1,v2,v3,v4);
}
#endif`,Ag=`#ifdef USE_SKINNING
vec4 skinVertex=bindMatrix*vec4(transformed,1.0);
vec4 skinned=vec4(0.0);
skinned +=boneMatX*skinVertex*skinWeight.x;
skinned +=boneMatY*skinVertex*skinWeight.y;
skinned +=boneMatZ*skinVertex*skinWeight.z;
skinned +=boneMatW*skinVertex*skinWeight.w;
transformed=(bindMatrixInverse*skinned).xyz;
#endif`,Rg=`#ifdef USE_SKINNING
mat4 skinMatrix=mat4(0.0);
skinMatrix +=skinWeight.x*boneMatX;
skinMatrix +=skinWeight.y*boneMatY;
skinMatrix +=skinWeight.z*boneMatZ;
skinMatrix +=skinWeight.w*boneMatW;
skinMatrix=bindMatrixInverse*skinMatrix*bindMatrix;
objectNormal=vec4(skinMatrix*vec4(objectNormal,0.0)).xyz;
#ifdef USE_TANGENT
objectTangent=vec4(skinMatrix*vec4(objectTangent,0.0)).xyz;
#endif
#endif`,Cg=`float specularStrength;
#ifdef USE_SPECULARMAP
vec4 texelSpecular=texture2D(specularMap,vSpecularMapUv);
specularStrength=texelSpecular.r;
#else
specularStrength=1.0;
#endif`,Pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ig=`#if defined( TONE_MAPPING )
gl_FragColor.rgb=toneMapping(gl_FragColor.rgb);
#endif`,Lg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping(vec3 color){
return saturate(toneMappingExposure*color);
}
vec3 ReinhardToneMapping(vec3 color){
color*=toneMappingExposure;
return saturate(color/(vec3(1.0)+ color));
}
vec3 CineonToneMapping(vec3 color){
color*=toneMappingExposure;
color=max(vec3(0.0),color - 0.004);
return pow((color*(6.2*color + 0.5))/(color*(6.2*color + 1.7)+ 0.06),vec3(2.2));
}
vec3 RRTAndODTFit(vec3 v){
vec3 a=v*(v + 0.0245786)- 0.000090537;
vec3 b=v*(0.983729*v + 0.4329510)+ 0.238081;
return a/b;
}
vec3 ACESFilmicToneMapping(vec3 color){
const mat3 ACESInputMat=mat3(
vec3(0.59719,0.07600,0.02840),vec3(0.35458,0.90834,0.13383),
vec3(0.04823,0.01566,0.83777)
);
const mat3 ACESOutputMat=mat3(
vec3(1.60475,-0.10208,-0.00327),vec3(-0.53108,1.10813,-0.07276),
vec3(-0.07367,-0.00605,1.07602)
);
color*=toneMappingExposure/0.6;
color=ACESInputMat*color;
color=RRTAndODTFit(color);
color=ACESOutputMat*color;
return saturate(color);
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB=mat3(
vec3(1.6605,- 0.1246,- 0.0182),
vec3(- 0.5876,1.1329,- 0.1006),
vec3(- 0.0728,- 0.0083,1.1187)
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020=mat3(
vec3(0.6274,0.0691,0.0164),
vec3(0.3293,0.9195,0.0880),
vec3(0.0433,0.0113,0.8956)
);
vec3 agxDefaultContrastApprox(vec3 x){
vec3 x2=x*x;
vec3 x4=x2*x2;
return + 15.5*x4*x2
- 40.14*x4*x
+ 31.96*x4
- 6.868*x2*x
+ 0.4298*x2
+ 0.1191*x
- 0.00232;
}
vec3 AgXToneMapping(vec3 color){
const mat3 AgXInsetMatrix=mat3(
vec3(0.856627153315983,0.137318972929847,0.11189821299995),
vec3(0.0951212405381588,0.761241990602591,0.0767994186031903),
vec3(0.0482516061458583,0.101439036467562,0.811302368396859)
);
const mat3 AgXOutsetMatrix=mat3(
vec3(1.1271005818144368,- 0.1413297634984383,- 0.14132976349843826),
vec3(- 0.11060664309660323,1.157823702216272,- 0.11060664309660294),
vec3(- 0.016493938717834573,- 0.016493938717834257,1.2519364065950405)
);
const float AgxMinEv=- 12.47393;const float AgxMaxEv=4.026069;
color*=toneMappingExposure;
color=LINEAR_SRGB_TO_LINEAR_REC2020*color;
color=AgXInsetMatrix*color;
color=max(color,1e-10);color=log2(color);
color=(color - AgxMinEv)/(AgxMaxEv - AgxMinEv);
color=clamp(color,0.0,1.0);
color=agxDefaultContrastApprox(color);
color=AgXOutsetMatrix*color;
color=pow(max(vec3(0.0),color),vec3(2.2));
color=LINEAR_REC2020_TO_LINEAR_SRGB*color;
color=clamp(color,0.0,1.0);
return color;
}
vec3 NeutralToneMapping(vec3 color){
const float StartCompression=0.8 - 0.04;
const float Desaturation=0.15;
color*=toneMappingExposure;
float x=min(color.r,min(color.g,color.b));
float offset=x<0.08 ? x - 6.25*x*x : 0.04;
color -=offset;
float peak=max(color.r,max(color.g,color.b));
if(peak<StartCompression)return color;
float d=1. - StartCompression;
float newPeak=1. - d*d/(peak + d - StartCompression);
color*=newPeak/peak;
float g=1. - 1./(Desaturation*(peak - newPeak)+ 1.);
return mix(color,vec3(newPeak),g);
}
vec3 CustomToneMapping(vec3 color){return color;}`,Dg=`#ifdef USE_TRANSMISSION
material.transmission=transmission;
material.transmissionAlpha=1.0;
material.thickness=thickness;
material.attenuationDistance=attenuationDistance;
material.attenuationColor=attenuationColor;
#ifdef USE_TRANSMISSIONMAP
material.transmission*=texture2D(transmissionMap,vTransmissionMapUv).r;
#endif
#ifdef USE_THICKNESSMAP
material.thickness*=texture2D(thicknessMap,vThicknessMapUv).g;
#endif
vec3 pos=vWorldPosition;
vec3 v=normalize(cameraPosition - pos);
vec3 n=transformNormalByInverseViewMatrix(normal,viewMatrix);
vec4 transmitted=getIBLVolumeRefraction(
n,v,material.roughness,material.diffuseContribution,material.specularColorBlended,material.specularF90,
pos,modelMatrix,viewMatrix,projectionMatrix,material.dispersion,material.ior,material.thickness,
material.attenuationColor,material.attenuationDistance);
material.transmissionAlpha=mix(material.transmissionAlpha,transmitted.a,material.transmission);
totalDiffuse=mix(totalDiffuse,transmitted.rgb,material.transmission);
#endif`,Ng=`#ifdef USE_TRANSMISSION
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
float w0(float a){
return(1.0/6.0)*(a*(a*(- a + 3.0)- 3.0)+ 1.0);
}
float w1(float a){
return(1.0/6.0)*(a*a*(3.0*a - 6.0)+ 4.0);
}
float w2(float a){
return(1.0/6.0)*(a*(a*(- 3.0*a + 3.0)+ 3.0)+ 1.0);
}
float w3(float a){
return(1.0/6.0)*(a*a*a);
}
float g0(float a){
return w0(a)+ w1(a);
}
float g1(float a){
return w2(a)+ w3(a);
}
float h0(float a){
return - 1.0 + w1(a)/(w0(a)+ w1(a));
}
float h1(float a){
return 1.0 + w3(a)/(w2(a)+ w3(a));
}
vec4 bicubic(sampler2D tex,vec2 uv,vec4 texelSize,float lod){
uv=uv*texelSize.zw + 0.5;
vec2 iuv=floor(uv);
vec2 fuv=fract(uv);
float g0x=g0(fuv.x);
float g1x=g1(fuv.x);
float h0x=h0(fuv.x);
float h1x=h1(fuv.x);
float h0y=h0(fuv.y);
float h1y=h1(fuv.y);
vec2 p0=(vec2(iuv.x + h0x,iuv.y + h0y)- 0.5)*texelSize.xy;
vec2 p1=(vec2(iuv.x + h1x,iuv.y + h0y)- 0.5)*texelSize.xy;
vec2 p2=(vec2(iuv.x + h0x,iuv.y + h1y)- 0.5)*texelSize.xy;
vec2 p3=(vec2(iuv.x + h1x,iuv.y + h1y)- 0.5)*texelSize.xy;
return g0(fuv.y)*(g0x*textureLod(tex,p0,lod)+ g1x*textureLod(tex,p1,lod))+
g1(fuv.y)*(g0x*textureLod(tex,p2,lod)+ g1x*textureLod(tex,p3,lod));
}
vec4 textureBicubic(sampler2D sampler,vec2 uv,float lod){
vec2 fLodSize=vec2(textureSize(sampler,int(lod)));
vec2 cLodSize=vec2(textureSize(sampler,int(lod + 1.0)));
vec2 fLodSizeInv=1.0/fLodSize;
vec2 cLodSizeInv=1.0/cLodSize;
vec4 fSample=bicubic(sampler,uv,vec4(fLodSizeInv,fLodSize),floor(lod));
vec4 cSample=bicubic(sampler,uv,vec4(cLodSizeInv,cLodSize),ceil(lod));
return mix(fSample,cSample,fract(lod));
}
vec3 getVolumeTransmissionRay(const in vec3 n,const in vec3 v,const in float thickness,const in float ior,const in mat4 modelMatrix){
vec3 refractionVector=refract(- v,normalize(n),1.0/ior);
vec3 modelScale;
modelScale.x=length(vec3(modelMatrix[ 0 ].xyz));
modelScale.y=length(vec3(modelMatrix[ 1 ].xyz));
modelScale.z=length(vec3(modelMatrix[ 2 ].xyz));
return normalize(refractionVector)*thickness*modelScale;
}
float applyIorToRoughness(const in float roughness,const in float ior){
return roughness*clamp(ior*2.0 - 2.0,0.0,1.0);
}
vec4 getTransmissionSample(const in vec2 fragCoord,const in float roughness,const in float ior){
float lod=log2(transmissionSamplerSize.x)*applyIorToRoughness(roughness,ior);
return textureBicubic(transmissionSamplerMap,fragCoord.xy,lod);
}
vec3 volumeAttenuation(const in float transmissionDistance,const in vec3 attenuationColor,const in float attenuationDistance){
if(isinf(attenuationDistance)){
return vec3(1.0);
}else{
vec3 attenuationCoefficient=-log(attenuationColor)/attenuationDistance;
vec3 transmittance=exp(- attenuationCoefficient*transmissionDistance);return transmittance;
}
}
vec4 getIBLVolumeRefraction(const in vec3 n,const in vec3 v,const in float roughness,const in vec3 diffuseColor,
const in vec3 specularColor,const in float specularF90,const in vec3 position,const in mat4 modelMatrix,
const in mat4 viewMatrix,const in mat4 projMatrix,const in float dispersion,const in float ior,const in float thickness,
const in vec3 attenuationColor,const in float attenuationDistance){
vec4 transmittedLight;
vec3 transmittance;
#ifdef USE_DISPERSION
float halfSpread=(ior - 1.0)*0.025*dispersion;
vec3 iors=vec3(ior - halfSpread,ior,ior + halfSpread);
for(int i=0;i<3;i ++){
vec3 transmissionRay=getVolumeTransmissionRay(n,v,thickness,iors[ i ],modelMatrix);
vec3 refractedRayExit=position + transmissionRay;
vec4 ndcPos=projMatrix*viewMatrix*vec4(refractedRayExit,1.0);
vec2 refractionCoords=ndcPos.xy/ndcPos.w;
refractionCoords +=1.0;
refractionCoords/=2.0;
vec4 transmissionSample=getTransmissionSample(refractionCoords,roughness,iors[ i ]);
transmittedLight[ i ]=transmissionSample[ i ];
transmittedLight.a +=transmissionSample.a;
transmittance[ i ]=diffuseColor[ i ]*volumeAttenuation(length(transmissionRay),attenuationColor,attenuationDistance)[ i ];
}
transmittedLight.a/=3.0;
#else
vec3 transmissionRay=getVolumeTransmissionRay(n,v,thickness,ior,modelMatrix);
vec3 refractedRayExit=position + transmissionRay;
vec4 ndcPos=projMatrix*viewMatrix*vec4(refractedRayExit,1.0);
vec2 refractionCoords=ndcPos.xy/ndcPos.w;
refractionCoords +=1.0;
refractionCoords/=2.0;
transmittedLight=getTransmissionSample(refractionCoords,roughness,ior);
transmittance=diffuseColor*volumeAttenuation(length(transmissionRay),attenuationColor,attenuationDistance);
#endif
vec3 attenuatedColor=transmittance*transmittedLight.rgb;
vec3 F=EnvironmentBRDF(n,v,specularColor,specularF90,roughness);
float transmittanceFactor=(transmittance.r + transmittance.g + transmittance.b)/3.0;
return vec4((1.0 - F)*attenuatedColor,1.0 -(1.0 - transmittedLight.a)*transmittanceFactor);
}
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
vUv=vec3(uv,1).xy;
#endif
#ifdef USE_MAP
vMapUv=(mapTransform*vec3(MAP_UV,1)).xy;
#endif
#ifdef USE_ALPHAMAP
vAlphaMapUv=(alphaMapTransform*vec3(ALPHAMAP_UV,1)).xy;
#endif
#ifdef USE_LIGHTMAP
vLightMapUv=(lightMapTransform*vec3(LIGHTMAP_UV,1)).xy;
#endif
#ifdef USE_AOMAP
vAoMapUv=(aoMapTransform*vec3(AOMAP_UV,1)).xy;
#endif
#ifdef USE_BUMPMAP
vBumpMapUv=(bumpMapTransform*vec3(BUMPMAP_UV,1)).xy;
#endif
#ifdef USE_NORMALMAP
vNormalMapUv=(normalMapTransform*vec3(NORMALMAP_UV,1)).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
vDisplacementMapUv=(displacementMapTransform*vec3(DISPLACEMENTMAP_UV,1)).xy;
#endif
#ifdef USE_EMISSIVEMAP
vEmissiveMapUv=(emissiveMapTransform*vec3(EMISSIVEMAP_UV,1)).xy;
#endif
#ifdef USE_METALNESSMAP
vMetalnessMapUv=(metalnessMapTransform*vec3(METALNESSMAP_UV,1)).xy;
#endif
#ifdef USE_ROUGHNESSMAP
vRoughnessMapUv=(roughnessMapTransform*vec3(ROUGHNESSMAP_UV,1)).xy;
#endif
#ifdef USE_ANISOTROPYMAP
vAnisotropyMapUv=(anisotropyMapTransform*vec3(ANISOTROPYMAP_UV,1)).xy;
#endif
#ifdef USE_CLEARCOATMAP
vClearcoatMapUv=(clearcoatMapTransform*vec3(CLEARCOATMAP_UV,1)).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
vClearcoatNormalMapUv=(clearcoatNormalMapTransform*vec3(CLEARCOAT_NORMALMAP_UV,1)).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
vClearcoatRoughnessMapUv=(clearcoatRoughnessMapTransform*vec3(CLEARCOAT_ROUGHNESSMAP_UV,1)).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
vIridescenceMapUv=(iridescenceMapTransform*vec3(IRIDESCENCEMAP_UV,1)).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
vIridescenceThicknessMapUv=(iridescenceThicknessMapTransform*vec3(IRIDESCENCE_THICKNESSMAP_UV,1)).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
vSheenColorMapUv=(sheenColorMapTransform*vec3(SHEEN_COLORMAP_UV,1)).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
vSheenRoughnessMapUv=(sheenRoughnessMapTransform*vec3(SHEEN_ROUGHNESSMAP_UV,1)).xy;
#endif
#ifdef USE_SPECULARMAP
vSpecularMapUv=(specularMapTransform*vec3(SPECULARMAP_UV,1)).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
vSpecularColorMapUv=(specularColorMapTransform*vec3(SPECULAR_COLORMAP_UV,1)).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
vSpecularIntensityMapUv=(specularIntensityMapTransform*vec3(SPECULAR_INTENSITYMAP_UV,1)).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
vTransmissionMapUv=(transmissionMapTransform*vec3(TRANSMISSIONMAP_UV,1)).xy;
#endif
#ifdef USE_THICKNESSMAP
vThicknessMapUv=(thicknessMapTransform*vec3(THICKNESSMAP_UV,1)).xy;
#endif`,Hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
vec4 worldPosition=vec4(transformed,1.0);
#ifdef USE_BATCHING
worldPosition=batchingMatrix*worldPosition;
#endif
#ifdef USE_INSTANCING
worldPosition=instanceMatrix*worldPosition;
#endif
worldPosition=modelMatrix*worldPosition;
#endif`,Og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gg=`uniform sampler2D t2D;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`#include <common>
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
}`,qg=`#if DEPTH_PACKING == 3200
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
}`,Yg=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qg=`#include <common>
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
}`,e_=`uniform vec3 diffuse;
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
}`,t_=`#define LAMBERT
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
}`,n_=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,i_=`#define MATCAP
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
}`,s_=`#define MATCAP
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
}`,r_=`#define NORMAL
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
}`,o_=`#define NORMAL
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
}`,a_=`#define PHONG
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
}`,l_=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,c_=`#define STANDARD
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
}`,h_=`#define STANDARD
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
}`,u_=`#define TOON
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
}`,d_=`#define TOON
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
}`,f_=`uniform float size;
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#include <common>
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
}`,g_=`uniform vec3 color;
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
}`,__=`uniform float rotation;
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
}`,x_=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:Om,alphahash_pars_fragment:Gm,alphamap_fragment:zm,alphamap_pars_fragment:km,alphatest_fragment:Vm,alphatest_pars_fragment:Wm,aomap_fragment:Xm,aomap_pars_fragment:qm,batching_pars_vertex:Ym,batching_vertex:Zm,begin_vertex:Jm,beginnormal_vertex:$m,bsdfs:Km,iridescence_fragment:jm,bumpmap_pars_fragment:Qm,clipping_planes_fragment:e0,clipping_planes_pars_fragment:t0,clipping_planes_pars_vertex:n0,clipping_planes_vertex:i0,color_fragment:s0,color_pars_fragment:r0,color_pars_vertex:o0,color_vertex:a0,common:l0,cube_uv_reflection_fragment:c0,defaultnormal_vertex:h0,displacementmap_pars_vertex:u0,displacementmap_vertex:d0,emissivemap_fragment:f0,emissivemap_pars_fragment:p0,colorspace_fragment:m0,colorspace_pars_fragment:g0,envmap_fragment:_0,envmap_common_pars_fragment:x0,envmap_pars_fragment:y0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:I0,envmap_vertex:M0,fog_vertex:E0,fog_pars_vertex:S0,fog_fragment:b0,fog_pars_fragment:w0,gradientmap_pars_fragment:T0,lightmap_pars_fragment:A0,lights_lambert_fragment:R0,lights_lambert_pars_fragment:C0,lights_pars_begin:P0,lights_toon_fragment:L0,lights_toon_pars_fragment:D0,lights_phong_fragment:N0,lights_phong_pars_fragment:U0,lights_physical_fragment:F0,lights_physical_pars_fragment:B0,lights_fragment_begin:H0,lights_fragment_maps:O0,lights_fragment_end:G0,lightprobes_pars_fragment:z0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:V0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:Z0,map_particle_pars_fragment:J0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:K0,morphinstance_vertex:j0,morphcolor_vertex:Q0,morphnormal_vertex:eg,morphtarget_pars_vertex:tg,morphtarget_vertex:ng,normal_fragment_begin:ig,normal_fragment_maps:sg,normal_pars_fragment:rg,normal_pars_vertex:og,normal_vertex:ag,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:cg,clearcoat_normal_fragment_maps:hg,clearcoat_pars_fragment:ug,iridescence_pars_fragment:dg,opaque_fragment:fg,packing:pg,premultiplied_alpha_fragment:mg,project_vertex:gg,dithering_fragment:_g,dithering_pars_fragment:xg,roughnessmap_fragment:yg,roughnessmap_pars_fragment:vg,shadowmap_pars_fragment:Mg,shadowmap_pars_vertex:Eg,shadowmap_vertex:Sg,shadowmask_pars_fragment:bg,skinbase_vertex:wg,skinning_pars_vertex:Tg,skinning_vertex:Ag,skinnormal_vertex:Rg,specularmap_fragment:Cg,specularmap_pars_fragment:Pg,tonemapping_fragment:Ig,tonemapping_pars_fragment:Lg,transmission_fragment:Dg,transmission_pars_fragment:Ng,uv_pars_fragment:Ug,uv_pars_vertex:Fg,uv_vertex:Bg,worldpos_vertex:Hg,background_vert:Og,background_frag:Gg,backgroundCube_vert:zg,backgroundCube_frag:kg,cube_vert:Vg,cube_frag:Wg,depth_vert:Xg,depth_frag:qg,distance_vert:Yg,distance_frag:Zg,equirect_vert:Jg,equirect_frag:$g,linedashed_vert:Kg,linedashed_frag:jg,meshbasic_vert:Qg,meshbasic_frag:e_,meshlambert_vert:t_,meshlambert_frag:n_,meshmatcap_vert:i_,meshmatcap_frag:s_,meshnormal_vert:r_,meshnormal_frag:o_,meshphong_vert:a_,meshphong_frag:l_,meshphysical_vert:c_,meshphysical_frag:h_,meshtoon_vert:u_,meshtoon_frag:d_,points_vert:f_,points_frag:p_,shadow_vert:m_,shadow_frag:g_,sprite_vert:__,sprite_frag:x_},it={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new R},probesMax:{value:new R},probesResolution:{value:new R}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},Oi={basic:{uniforms:Dn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:Dn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:Dn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:Dn([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:Dn([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new oe(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:Dn([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:Dn([it.points,it.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:Dn([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:Dn([it.common,it.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:Dn([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:Dn([it.sprite,it.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distance:{uniforms:Dn([it.common,it.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distance_vert,fragmentShader:Pt.distance_frag},shadow:{uniforms:Dn([it.lights,it.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};Oi.physical={uniforms:Dn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var lc={r:0,b:0,g:0},y_=new vt,gf=new wt;gf.set(-1,0,0,0,1,0,0,0,1);function v_(i,e,t,n,s,r){let o=new oe(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function m(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let y=E.backgroundBlurriness>0;T=e.get(T,y)}return T}function g(E){let T=!1,y=m(E);y===null?d(o,a):y&&y.isColor&&(d(y,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,T){let y=m(T);y&&(y.isCubeTexture||y.mapping===Go)?(c===void 0&&(c=new Y(new lt(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:Bs(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(y_.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gf),c.material.toneMapped=Lt.getTransfer(y.colorSpace)!==kt,(h!==y||f!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Y(new Ui(2,2),new Ft({name:"BackgroundMaterial",uniforms:Bs(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Lt.getTransfer(y.colorSpace)!==kt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function d(E,T){E.getRGB(lc,Uh(i)),t.buffers.color.setClear(lc.r,lc.g,lc.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,T=1){o.set(E),a=T,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,d(o,a)},render:g,addToRenderList:v,dispose:p}}function M_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(N,F,k,D,O){let Z=!1,J=f(N,D,k,F);r!==J&&(r=J,c(r.object)),Z=m(N,D,k,O),Z&&g(N,D,k,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(N,F,k,D),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,F,k,D){let O=D.wireframe===!0,Z=n[F.id];Z===void 0&&(Z={},n[F.id]=Z);let J=N.isInstancedMesh===!0?N.id:0,te=Z[J];te===void 0&&(te={},Z[J]=te);let j=te[k.id];j===void 0&&(j={},te[k.id]=j);let ie=j[O];return ie===void 0&&(ie=u(l()),j[O]=ie),ie}function u(N){let F=[],k=[],D=[];for(let O=0;O<t;O++)F[O]=0,k[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:D,object:N,attributes:{},index:null}}function m(N,F,k,D){let O=r.attributes,Z=F.attributes,J=0,te=k.getAttributes();for(let j in te)if(te[j].location>=0){let se=O[j],Le=Z[j];if(Le===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(Le=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(Le=N.instanceColor)),se===void 0||se.attribute!==Le||Le&&se.data!==Le.data)return!0;J++}return r.attributesNum!==J||r.index!==D}function g(N,F,k,D){let O={},Z=F.attributes,J=0,te=k.getAttributes();for(let j in te)if(te[j].location>=0){let se=Z[j];se===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(se=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(se=N.instanceColor));let Le={};Le.attribute=se,se&&se.data&&(Le.data=se.data),O[j]=Le,J++}r.attributes=O,r.attributesNum=J,r.index=D}function v(){let N=r.newAttributes;for(let F=0,k=N.length;F<k;F++)N[F]=0}function d(N){p(N,0)}function p(N,F){let k=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;k[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),O[N]!==F&&(i.vertexAttribDivisor(N,F),O[N]=F)}function E(){let N=r.newAttributes,F=r.enabledAttributes;for(let k=0,D=F.length;k<D;k++)F[k]!==N[k]&&(i.disableVertexAttribArray(k),F[k]=0)}function T(N,F,k,D,O,Z,J){J===!0?i.vertexAttribIPointer(N,F,k,O,Z):i.vertexAttribPointer(N,F,k,D,O,Z)}function y(N,F,k,D){v();let O=D.attributes,Z=k.getAttributes(),J=F.defaultAttributeValues;for(let te in Z){let j=Z[te];if(j.location>=0){let ie=O[te];if(ie===void 0&&(te==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),te==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor)),ie!==void 0){let se=ie.normalized,Le=ie.itemSize,Fe=e.get(ie);if(Fe===void 0)continue;let De=Fe.buffer,Ye=Fe.type,ot=Fe.bytesPerElement,ue=Ye===i.INT||Ye===i.UNSIGNED_INT||ie.gpuType===bl;if(ie.isInterleavedBufferAttribute){let me=ie.data,ze=me.stride,Oe=ie.offset;if(me.isInstancedInterleavedBuffer){for(let Ae=0;Ae<j.locationSize;Ae++)p(j.location+Ae,me.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ae=0;Ae<j.locationSize;Ae++)d(j.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,De);for(let Ae=0;Ae<j.locationSize;Ae++)T(j.location+Ae,Le/j.locationSize,Ye,se,ze*ot,(Oe+Le/j.locationSize*Ae)*ot,ue)}else{if(ie.isInstancedBufferAttribute){for(let me=0;me<j.locationSize;me++)p(j.location+me,ie.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let me=0;me<j.locationSize;me++)d(j.location+me);i.bindBuffer(i.ARRAY_BUFFER,De);for(let me=0;me<j.locationSize;me++)T(j.location+me,Le/j.locationSize,Ye,se,Le*ot,Le/j.locationSize*me*ot,ue)}}else if(J!==void 0){let se=J[te];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(j.location,se);break;case 3:i.vertexAttrib3fv(j.location,se);break;case 4:i.vertexAttrib4fv(j.location,se);break;default:i.vertexAttrib1fv(j.location,se)}}}}E()}function S(){b();for(let N in n){let F=n[N];for(let k in F){let D=F[k];for(let O in D){let Z=D[O];for(let J in Z)h(Z[J].object),delete Z[J];delete D[O]}}delete n[N]}}function M(N){if(n[N.id]===void 0)return;let F=n[N.id];for(let k in F){let D=F[k];for(let O in D){let Z=D[O];for(let J in Z)h(Z[J].object),delete Z[J];delete D[O]}}delete n[N.id]}function w(N){for(let F in n){let k=n[F];for(let D in k){let O=k[D];if(O[N.id]===void 0)continue;let Z=O[N.id];for(let J in Z)h(Z[J].object),delete Z[J];delete O[N.id]}}}function x(N){for(let F in n){let k=n[F],D=N.isInstancedMesh===!0?N.id:0,O=k[D];if(O!==void 0){for(let Z in O){let J=O[Z];for(let te in J)h(J[te].object),delete J[te];delete O[Z]}delete k[D],Object.keys(k).length===0&&delete n[F]}}}function b(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:x,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:d,disableUnusedAttributes:E}}function E_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function S_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==ai&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let x=w===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==zn&&w!==oi&&!x&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(gt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:y,maxSamples:S,samples:M}}function b_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Yn,a=new wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,m){let g=f.clippingPlanes,v=f.clipIntersection,d=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let E=r?0:n,T=E*4,y=p.clippingState||null;l.value=y,y=h(g,u,T,m);for(let S=0;S!==T;++S)y[S]=t[S];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,m,g){let v=f!==null?f.length:0,d=null;if(v!==0){if(d=l.value,g!==!0||d===null){let p=m+v*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(d===null||d.length<p)&&(d=new Float32Array(p));for(let T=0,y=m;T!==v;++T,y+=4)o.copy(f[T]).applyMatrix4(E,a),o.normal.toArray(d,y),d[y+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,d}}var Ir=4,w_=6,T_=20,A_=256,Jo=new Fi,Yd=new oe,Wh=null,Xh=0,qh=0,Yh=!1,R_=new R,Hs=new R,Dr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=R_}=r;Wh=this._renderer.getRenderTarget(),Xh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Wh,Xh,qh),this._renderer.xr.enabled=Yh,e.scissorTest=!1,Pr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ps||e.mapping===Fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wh=this._renderer.getRenderTarget(),Xh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Pn,format:ai,colorSpace:so,depthBuffer:!1},s=Zd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zd(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=C_(r)),this._blurMaterial=I_(r,e,t),this._ggxMaterial=P_(r,e,t)}return s}_compileMaterial(e){let t=new Y(new Tt,e);this._renderer.compile(t,Jo)}_sceneToCubeUV(e,t,n,s,r){let l=new Rn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,m=f.toneMapping;f.getClearColor(Yd),f.toneMapping=Mi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Y(new lt,new It({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,d=v.material,p=!1,E=e.background;E?E.isColor&&(d.color.copy(E),e.background=null,p=!0):(d.color.copy(Yd),p=!0);for(let T=0;T<6;T++){let y=T%3;y===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):y===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let S=this._cubeSize;Pr(s,y*S,T>2?S:0,S,S),f.setRenderTarget(s),p&&f.render(v,l),f.render(e,l)}f.toneMapping=m,f.autoClear=u,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ps||e.mapping===Fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Pr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Jo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=c*1.25,m=f*u,{_lodMax:g}=this,v=this._sizeLods[n],d=3*v*(n>g-Ir?n-g+Ir:0),p=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=m,l.mipInt.value=g-t,Pr(r,d,p,3*v,2*v),s.setRenderTarget(r),s.render(a,Jo),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,Pr(e,d,p,3*v,2*v),s.setRenderTarget(e),s.render(a,Jo)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,o),this._blurPass(r,e,n,n,o)}_blurPass(e,t,n,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],f=3*h*(s>this._lodMax-Ir?s-this._lodMax+Ir:0),u=4*(this._cubeSize-h);Pr(t,f,u,3*h,2*h),o.setRenderTarget(t),o.render(l,Jo)}};function C_(i){let e=[],t=[],n=i,s=i-Ir+1+w_;for(let r=0;r<s;r++){let o=Math.pow(2,n);e.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,u=6,m=3,g=new Float32Array(m*u*f),v=new Float32Array(m*u*f);for(let p=0;p<f;p++){let E=p%3*2/3-1,T=p>2?0:-1,y=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];g.set(y,m*u*p);for(let S=0;S<u;S++){let M=h[S*2]*2-1,w=h[S*2+1]*2-1;p===0?Hs.set(1,w,M):p===1?Hs.set(-M,1,-w):p===2?Hs.set(-M,w,1):p===3?Hs.set(-1,w,-M):p===4?Hs.set(-M,-1,w):Hs.set(M,w,-1),Hs.toArray(v,(p*u+S)*m)}}let d=new Tt;d.setAttribute("position",new Mt(g,m)),d.setAttribute("outputDirection",new Mt(v,m)),t.push(new Y(d,null)),n>Ir&&n--}return{lodMeshes:t,sizeLods:e}}function Zd(i,e,t){let n=new un(i,e,t);return n.texture.mapping=Go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function P_(i,e,t){return new Ft({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:A_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:dc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function I_(i,e,t){return new Ft({name:"SphericalGaussianBlur",defines:{SAMPLES:T_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:dc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Jd(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dc(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function $d(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function dc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var hc=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new po(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new lt(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:si});r.uniforms.tEquirect.value=t;let o=new Y(s,r),a=t.minFilter;return t.minFilter===ri&&(t.minFilter=yn),new _l(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};function L_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?o(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Ml||m===El)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new hc(g.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let m=u.mapping,g=m===Ml||m===El,v=m===ps||m===Fs;if(g||v){let d=t.get(u),p=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Dr(i)),d=g?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),d.texture;if(d!==void 0)return d.texture;{let E=u.image;return g&&E&&E.height>0||v&&E&&l(E)?(n===null&&(n=new Dr(i)),d=g?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function a(u,m){return m===Ml?u.mapping=ps:m===El&&(u.mapping=Fs),u}function l(u){let m=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&m++;return m===g}function c(u){let m=u.target;m.removeEventListener("dispose",c);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function D_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&As("WebGLRenderer: "+n+" extension not supported."),s}}}function N_(i,e,t,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let m=r.get(u);m&&(e.remove(m),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let m in u)e.update(u[m],i.ARRAY_BUFFER)}function c(f){let u=[],m=f.index,g=f.attributes.position,v=0;if(g===void 0)return;if(m!==null){let E=m.array;v=m.version;for(let T=0,y=E.length;T<y;T+=3){let S=E[T+0],M=E[T+1],w=E[T+2];u.push(S,M,M,w,w,S)}}else{let E=g.array;v=g.version;for(let T=0,y=E.length/3-1;T<y;T+=3){let S=T+0,M=T+1,w=T+2;u.push(S,M,M,w,w,S)}}let d=new(g.count>=65535?uo:ho)(u,1);d.version=v;let p=r.get(f);p&&e.remove(p),r.set(f,d)}function h(f){let u=r.get(f);if(u){let m=f.index;m!==null&&u.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function U_(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function c(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*o,m),t.update(u,n,m))}function h(f,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let v=0;for(let d=0;d<m;d++)v+=u[d];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function F_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:xt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function B_(i,e,t){let n=new WeakMap,s=new rn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let b=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],T=0;m===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let y=a.attributes.position.count*T,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*S*4*f),w=new lo(M,y,S,f);w.type=oi,w.needsUpdate=!0;let x=T*4;for(let P=0;P<f;P++){let N=d[P],F=p[P],k=E[P],D=y*S*4*P;for(let O=0;O<N.count;O++){let Z=O*x;m===!0&&(s.fromBufferAttribute(N,O),M[D+Z+0]=s.x,M[D+Z+1]=s.y,M[D+Z+2]=s.z,M[D+Z+3]=0),g===!0&&(s.fromBufferAttribute(F,O),M[D+Z+4]=s.x,M[D+Z+5]=s.y,M[D+Z+6]=s.z,M[D+Z+7]=0),v===!0&&(s.fromBufferAttribute(k,O),M[D+Z+8]=s.x,M[D+Z+9]=s.y,M[D+Z+10]=s.z,M[D+Z+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:w,size:new we(y,S)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function H_(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var O_={[No]:"LINEAR_TONE_MAPPING",[Uo]:"REINHARD_TONE_MAPPING",[Fo]:"CINEON_TONE_MAPPING",[Us]:"ACES_FILMIC_TONE_MAPPING",[Ho]:"AGX_TONE_MAPPING",[Oo]:"NEUTRAL_TONE_MAPPING",[Bo]:"CUSTOM_TONE_MAPPING"};function G_(i,e,t,n,s,r){let o=new un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new Tt;c.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new bt([0,2,0,0,2,0],2));let h=new Er({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Y(c,h),u=new Fi(-1,1,1,-1,0,1),m=null,g=null,v=!1,d,p=null,E=[],T=!1;this.setSize=function(y,S){o.setSize(y,S),a!==null&&a.setSize(y,S),l!==null&&l.setSize(y,S);for(let M=0;M<E.length;M++){let w=E[M];w.setSize&&w.setSize(y,S)}},this.setEffects=function(y){E=y,T=E.length>0&&E[0].isRenderPass===!0;let S=o.width,M=o.height;E.length>0&&a===null&&(a=new un(S,M,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new un(S,M,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<E.length;w++){let x=E[w];x.setSize&&x.setSize(S,M)}},this.begin=function(y,S){if(v||y.toneMapping===Mi&&E.length===0)return!1;if(p=S,S!==null){let M=S.width,w=S.height;(o.width!==M||o.height!==w)&&this.setSize(M,w)}return T===!1&&y.setRenderTarget(o),d=y.toneMapping,y.toneMapping=Mi,!0},this.hasRenderPass=function(){return T},this.end=function(y,S){y.toneMapping=d,v=!0;let M=o,w=a;for(let x=0;x<E.length;x++){let b=E[x];b.enabled!==!1&&(b.render(y,w,M,S),b.needsSwap!==!1&&(M=w,w=w===a?l:a))}if(m!==y.outputColorSpace||g!==y.toneMapping){m=y.outputColorSpace,g=y.toneMapping,h.defines={},Lt.getTransfer(m)===kt&&(h.defines.SRGB_TRANSFER="");let x=O_[g];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,y.setRenderTarget(p),y.render(f,u),p=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var _f=new Fn,$h=new as(1,1),xf=new lo,yf=new Za,vf=new po,Kd=[],jd=[],Qd=new Float32Array(16),ef=new Float32Array(9),tf=new Float32Array(4);function Nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kd[s];if(r===void 0&&(r=new Float32Array(s),Kd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function En(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fc(i,e){let t=jd[e];t===void 0&&(t=new Int32Array(e),jd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2fv(this.addr,e),En(t,e)}}function V_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;i.uniform3fv(this.addr,e),En(t,e)}}function W_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4fv(this.addr,e),En(t,e)}}function X_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,n))return;tf.set(n),i.uniformMatrix2fv(this.addr,!1,tf),En(t,n)}}function q_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,n))return;ef.set(n),i.uniformMatrix3fv(this.addr,!1,ef),En(t,n)}}function Y_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,n))return;Qd.set(n),i.uniformMatrix4fv(this.addr,!1,Qd),En(t,n)}}function Z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2iv(this.addr,e),En(t,e)}}function $_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3iv(this.addr,e),En(t,e)}}function K_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4iv(this.addr,e),En(t,e)}}function j_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2uiv(this.addr,e),En(t,e)}}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3uiv(this.addr,e),En(t,e)}}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4uiv(this.addr,e),En(t,e)}}function nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($h.compareFunction=t.isReversedDepthBuffer()?ac:oc,r=$h):r=_f,t.setTexture2D(e||r,s)}function ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||yf,s)}function sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||vf,s)}function rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xf,s)}function ox(i){switch(i){case 5126:return z_;case 35664:return k_;case 35665:return V_;case 35666:return W_;case 35674:return X_;case 35675:return q_;case 35676:return Y_;case 5124:case 35670:return Z_;case 35667:case 35671:return J_;case 35668:case 35672:return $_;case 35669:case 35673:return K_;case 5125:return j_;case 36294:return Q_;case 36295:return ex;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}function ax(i,e){i.uniform1fv(this.addr,e)}function lx(i,e){let t=Nr(e,this.size,2);i.uniform2fv(this.addr,t)}function cx(i,e){let t=Nr(e,this.size,3);i.uniform3fv(this.addr,t)}function hx(i,e){let t=Nr(e,this.size,4);i.uniform4fv(this.addr,t)}function ux(i,e){let t=Nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function dx(i,e){let t=Nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function fx(i,e){let t=Nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function px(i,e){i.uniform1iv(this.addr,e)}function mx(i,e){i.uniform2iv(this.addr,e)}function gx(i,e){i.uniform3iv(this.addr,e)}function _x(i,e){i.uniform4iv(this.addr,e)}function xx(i,e){i.uniform1uiv(this.addr,e)}function yx(i,e){i.uniform2uiv(this.addr,e)}function vx(i,e){i.uniform3uiv(this.addr,e)}function Mx(i,e){i.uniform4uiv(this.addr,e)}function Ex(i,e,t){let n=this.cache,s=e.length,r=fc(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=$h:o=_f;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Sx(i,e,t){let n=this.cache,s=e.length,r=fc(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||yf,r[o])}function bx(i,e,t){let n=this.cache,s=e.length,r=fc(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||vf,r[o])}function wx(i,e,t){let n=this.cache,s=e.length,r=fc(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||xf,r[o])}function Tx(i){switch(i){case 5126:return ax;case 35664:return lx;case 35665:return cx;case 35666:return hx;case 35674:return ux;case 35675:return dx;case 35676:return fx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return _x;case 5125:return xx;case 36294:return yx;case 36295:return vx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return wx}}var Kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ox(t.type)}},jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tx(t.type)}},Qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Zh=/(\w+)(\])?(\[|\.)?/g;function nf(i,e){i.seq.push(e),i.map[e.id]=e}function Ax(i,e,t){let n=i.name,s=n.length;for(Zh.lastIndex=0;;){let r=Zh.exec(n),o=Zh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){nf(t,c===void 0?new Kh(a,i,e):new jh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Qh(a),nf(t,f)),t=f}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Ax(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function sf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Rx=37297,Cx=0;function Px(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var rf=new wt;function Ix(i){Lt._getMatrix(rf,Lt.workingColorSpace,i);let e=`mat3( ${rf.elements.map(t=>t.toFixed(4))} )`;switch(Lt.getTransfer(i)){case ro:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return gt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function of(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Px(i.getShaderSource(e),a)}else return r}function Lx(i,e){let t=Ix(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Dx={[No]:"Linear",[Uo]:"Reinhard",[Fo]:"Cineon",[Us]:"ACESFilmic",[Ho]:"AgX",[Oo]:"Neutral",[Bo]:"Custom"};function Nx(i,e){let t=Dx[e];return t===void 0?(gt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cc=new R;function Ux(){Lt.getLuminanceCoefficients(cc);let i=cc.x.toFixed(4),e=cc.y.toFixed(4),t=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function Bx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ko(i){return i!==""}function af(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(i){return i.replace(Ox,zx)}var Gx=new Map;function zx(i,e){let t=Pt[e];if(t===void 0){let n=Gx.get(e);if(n!==void 0)t=Pt[n],gt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return eu(t)}var kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cf(i){return i.replace(kx,Vx)}function Vx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Wx={[Ds]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function Xx(i){return Wx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qx={[ps]:"ENVMAP_TYPE_CUBE",[Fs]:"ENVMAP_TYPE_CUBE",[Go]:"ENVMAP_TYPE_CUBE_UV"};function Yx(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":qx[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Zx={[Fs]:"ENVMAP_MODE_REFRACTION"};function Jx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $x={[vl]:"ENVMAP_BLENDING_MULTIPLY",[Sd]:"ENVMAP_BLENDING_MIX",[bd]:"ENVMAP_BLENDING_ADD"};function Kx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$x[i.combine]||"ENVMAP_BLENDING_NONE"}function jx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Qx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Xx(t),c=Yx(t),h=Jx(t),f=Kx(t),u=jx(t),m=Fx(t),g=Bx(r),v=s.createProgram(),d,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ko).join(`
`),d.length>0&&(d+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ko).join(`
`),p.length>0&&(p+=`
`)):(d=[hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),p=[hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?Pt.tonemapping_pars_fragment:"",t.toneMapping!==Mi?Nx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,Lx("linearToOutputTexel",t.outputColorSpace),Ux(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ko).join(`
`)),o=eu(o),o=af(o,t),o=lf(o,t),a=eu(a),a=af(a,t),a=lf(a,t),o=cf(o),a=cf(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["#define varying in",t.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=E+d+o,y=E+p+a,S=sf(s,s.VERTEX_SHADER,T),M=sf(s,s.FRAGMENT_SHADER,y);s.attachShader(v,S),s.attachShader(v,M),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(N){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(v)||"",k=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(M)||"",O=F.trim(),Z=k.trim(),J=D.trim(),te=!0,j=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,S,M);else{let ie=of(s,S,"vertex"),se=of(s,M,"fragment");xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+O+`
`+ie+`
`+se)}else O!==""?gt("WebGLProgram: Program Info Log:",O):(Z===""||J==="")&&(j=!1);j&&(N.diagnostics={runnable:te,programLog:O,vertexShader:{log:Z,prefix:d},fragmentShader:{log:J,prefix:p}})}s.deleteShader(S),s.deleteShader(M),x=new Lr(s,v),b=Hx(s,v)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(v,Rx)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=M,this}var ey=0,tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nu(e),t.set(e,n)),n}},nu=class{constructor(e){this.id=ey++,this.code=e,this.usedTimes=0}};function ty(i){return i===gs||i===qo||i===Yo}function ny(i,e,t,n,s,r){let o=new mr,a=new tu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,b,P,N,F,k){let D=N.fog,O=F.geometry,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?N.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,te=e.get(x.envMap||Z,J),j=te&&te.mapping===Go?te.image.height:null,ie=m[x.type];x.precision!==null&&(u=n.getMaxPrecision(x.precision),u!==x.precision&&gt("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let se=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Le=se!==void 0?se.length:0,Fe=0;O.morphAttributes.position!==void 0&&(Fe=1),O.morphAttributes.normal!==void 0&&(Fe=2),O.morphAttributes.color!==void 0&&(Fe=3);let De,Ye,ot,ue;if(ie){let K=Oi[ie];De=K.vertexShader,Ye=K.fragmentShader}else{De=x.vertexShader,Ye=x.fragmentShader;let K=a.getVertexShaderStage(x),ce=a.getFragmentShaderStage(x);a.update(x,K,ce),ot=K.id,ue=ce.id}let me=i.getRenderTarget(),ze=i.state.buffers.depth.getReversed(),Oe=F.isInstancedMesh===!0,Ae=F.isBatchedMesh===!0,Ke=!!x.map,dt=!!x.matcap,ge=!!te,fe=!!x.aoMap,_e=!!x.lightMap,be=!!x.bumpMap&&x.wireframe===!1,Pe=!!x.normalMap,tt=!!x.displacementMap,Je=!!x.emissiveMap,Ge=!!x.metalnessMap,he=!!x.roughnessMap,U=x.anisotropy>0,Re=x.clearcoat>0,Ce=x.dispersion>0,C=x.retroreflectivity>0,_=x.iridescence>0,G=x.sheen>0,z=x.transmission>0,L=U&&!!x.anisotropyMap,V=Re&&!!x.clearcoatMap,Q=Re&&!!x.clearcoatNormalMap,H=Re&&!!x.clearcoatRoughnessMap,ee=_&&!!x.iridescenceMap,ve=_&&!!x.iridescenceThicknessMap,Be=G&&!!x.sheenColorMap,xe=G&&!!x.sheenRoughnessMap,Ee=!!x.specularMap,Ve=!!x.specularColorMap,Ue=!!x.specularIntensityMap,$e=z&&!!x.transmissionMap,q=z&&!!x.thicknessMap,Ie=!!x.gradientMap,pe=!!x.alphaMap,We=x.alphaTest>0,I=!!x.alphaHash,B=!!x.extensions,re=Mi;x.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(re=i.toneMapping);let de={shaderID:ie,shaderType:x.type,shaderName:x.name,vertexShader:De,fragmentShader:Ye,defines:x.defines,customVertexShaderID:ot,customFragmentShaderID:ue,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:Ae,batchingColor:Ae&&F._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&F.instanceColor!==null,instancingMorph:Oe&&F.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Lt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ke,matcap:dt,envMap:ge,envMapMode:ge&&te.mapping,envMapCubeUVHeight:j,aoMap:fe,lightMap:_e,bumpMap:be,normalMap:Pe,displacementMap:tt,emissiveMap:Je,normalMapObjectSpace:Pe&&x.normalMapType===Ad,normalMapTangentSpace:Pe&&x.normalMapType===Zo,packedNormalMap:Pe&&x.normalMapType===Zo&&ty(x.normalMap.format),metalnessMap:Ge,roughnessMap:he,anisotropy:U,anisotropyMap:L,clearcoat:Re,clearcoatMap:V,clearcoatNormalMap:Q,clearcoatRoughnessMap:H,dispersion:Ce,retroreflection:C,iridescence:_,iridescenceMap:ee,iridescenceThicknessMap:ve,sheen:G,sheenColorMap:Be,sheenRoughnessMap:xe,specularMap:Ee,specularColorMap:Ve,specularIntensityMap:Ue,transmission:z,transmissionMap:$e,thicknessMap:q,gradientMap:Ie,opaque:x.transparent===!1&&x.blending===Tr&&x.alphaToCoverage===!1,alphaMap:pe,alphaTest:We,alphaHash:I,combine:x.combine,mapUv:Ke&&g(x.map.channel),aoMapUv:fe&&g(x.aoMap.channel),lightMapUv:_e&&g(x.lightMap.channel),bumpMapUv:be&&g(x.bumpMap.channel),normalMapUv:Pe&&g(x.normalMap.channel),displacementMapUv:tt&&g(x.displacementMap.channel),emissiveMapUv:Je&&g(x.emissiveMap.channel),metalnessMapUv:Ge&&g(x.metalnessMap.channel),roughnessMapUv:he&&g(x.roughnessMap.channel),anisotropyMapUv:L&&g(x.anisotropyMap.channel),clearcoatMapUv:V&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:Q&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:xe&&g(x.sheenRoughnessMap.channel),specularMapUv:Ee&&g(x.specularMap.channel),specularColorMapUv:Ve&&g(x.specularColorMap.channel),specularIntensityMapUv:Ue&&g(x.specularIntensityMap.channel),transmissionMapUv:$e&&g(x.transmissionMap.channel),thicknessMapUv:q&&g(x.thicknessMap.channel),alphaMapUv:pe&&g(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Pe||U),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(Ke||pe),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&Pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ze,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:Fe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:k.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Ke&&x.map.isVideoTexture===!0&&Lt.getTransfer(x.map.colorSpace)===kt,decodeVideoTextureEmissive:Je&&x.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(x.emissiveMap.colorSpace)===kt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===fn,flipSided:x.side===vn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:B&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(B&&x.extensions.multiDraw===!0||Ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return de.vertexUv1s=l.has(1),de.vertexUv2s=l.has(2),de.vertexUv3s=l.has(3),l.clear(),de}function d(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)b.push(P),b.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(p(b,x),E(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function E(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function T(x){let b=m[x.type],P;if(b){let N=Oi[b];P=ji.clone(N.uniforms)}else P=x.uniforms;return P}function y(x,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new Qx(i,b,x,s),c.push(P),h.set(b,P)),P}function S(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function M(x){a.remove(x)}function w(){a.dispose()}return{getParameters:v,getProgramCacheKey:d,getUniforms:T,acquireProgram:y,releaseProgram:S,releaseShaderCache:M,programs:c,dispose:w}}function iy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function sy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function uf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function df(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function a(u,m,g,v,d,p){let E=i[e];return E===void 0?(E={id:u.id,object:u,geometry:m,material:g,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:d,group:p},i[e]=E):(E.id=u.id,E.object=u,E.geometry=m,E.material=g,E.materialVariant=o(u),E.groupOrder=v,E.renderOrder=u.renderOrder,E.z=d,E.group=p),e++,E}function l(u,m,g,v,d,p,E){E.reversedDepth===!0&&(d=-d);let T=a(u,m,g,v,d,p);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(u,m,g,v,d,p){let E=a(u,m,g,v,d,p);g.transmission>0?n.unshift(E):g.transparent===!0?s.unshift(E):t.unshift(E)}function h(u,m){t.length>1&&t.sort(u||sy),n.length>1&&n.sort(m||uf),s.length>1&&s.sort(m||uf)}function f(){for(let u=e,m=i.length;u<m;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function ry(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new df,i.set(n,[o])):s>=r.length?(o=new df,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function oy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new oe};break;case"SpotLight":t={position:new R,direction:new R,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":t={color:new oe,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function ay(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ly=0;function cy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hy(i){let e=new oy,t=ay(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let s=new R,r=new vt,o=new vt;function a(c){let h=0,f=0,u=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let m=0,g=0,v=0,d=0,p=0,E=0,T=0,y=0,S=0,M=0,w=0,x=0,b=0,P=0;c.sort(cy);for(let F=0,k=c.length;F<k;F++){let D=c[F],O=D.color,Z=D.intensity,J=D.distance,te=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===gs?te=D.shadow.map.texture:te=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=O.r*Z,f+=O.g*Z,u+=O.b*Z;else if(D.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(D.sh.coefficients[j],Z);P++}else if(D.isSunLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ie=D.shadow,se=t.get(D);se.shadowIntensity=ie.intensity,se.shadowBias=ie.bias,se.shadowNormalBias=ie.normalBias,se.shadowRadius=ie.radius,se.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),n.sunShadow[g]=se,n.sunShadowMap[g]=te;let Le=ie.getViewportCount();for(let Fe=0;Fe<Le;Fe++)n.sunShadowMatrix[v+Fe]=ie.getMatrix(Fe),n.sunShadowCascade[v+Fe]=ie._cascadeData[Fe];v+=Le,g++}n.sun[m]=j,m++}else if(D.isDirectionalLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ie=D.shadow,se=t.get(D);se.shadowIntensity=ie.intensity,se.shadowBias=ie.bias,se.shadowNormalBias=ie.normalBias,se.shadowRadius=ie.radius,se.shadowMapSize=ie.mapSize,n.directionalShadow[d]=se,n.directionalShadowMap[d]=te,n.directionalShadowMatrix[d]=D.shadow.matrix,S++}n.directional[d]=j,d++}else if(D.isSpotLight){let j=e.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(O).multiplyScalar(Z),j.distance=J,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[E]=j;let ie=D.shadow;if(D.map&&(n.spotLightMap[x]=D.map,x++,ie.updateMatrices(D),D.castShadow&&b++),n.spotLightMatrix[E]=ie.matrix,D.castShadow){let se=t.get(D);se.shadowIntensity=ie.intensity,se.shadowBias=ie.bias,se.shadowNormalBias=ie.normalBias,se.shadowRadius=ie.radius,se.shadowMapSize=ie.mapSize,n.spotShadow[E]=se,n.spotShadowMap[E]=te,w++}E++}else if(D.isRectAreaLight){let j=e.get(D);j.color.copy(O).multiplyScalar(Z),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=j,T++}else if(D.isPointLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let ie=D.shadow,se=t.get(D);se.shadowIntensity=ie.intensity,se.shadowBias=ie.bias,se.shadowNormalBias=ie.normalBias,se.shadowRadius=ie.radius,se.shadowMapSize=ie.mapSize,se.shadowCameraNear=ie.camera.near,se.shadowCameraFar=ie.camera.far,n.pointShadow[p]=se,n.pointShadowMap[p]=te,n.pointShadowMatrix[p]=D.shadow.matrix,M++}n.point[p]=j,p++}else if(D.isHemisphereLight){let j=e.get(D);j.skyColor.copy(D.color).multiplyScalar(Z),j.groundColor.copy(D.groundColor).multiplyScalar(Z),n.hemi[y]=j,y++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=it.LTC_FLOAT_1,n.rectAreaLTC2=it.LTC_FLOAT_2):(n.rectAreaLTC1=it.LTC_HALF_1,n.rectAreaLTC2=it.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let N=n.hash;(N.sunLength!==m||N.directionalLength!==d||N.pointLength!==p||N.spotLength!==E||N.rectAreaLength!==T||N.hemiLength!==y||N.numSunShadows!==g||N.numDirectionalShadows!==S||N.numPointShadows!==M||N.numSpotShadows!==w||N.numSpotMaps!==x||N.numLightProbes!==P)&&(n.sun.length=m,n.directional.length=d,n.spot.length=E,n.rectArea.length=T,n.point.length=p,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+x-b,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=P,N.sunLength=m,N.directionalLength=d,N.pointLength=p,N.spotLength=E,N.rectAreaLength=T,N.hemiLength=y,N.numSunShadows=g,N.numDirectionalShadows=S,N.numPointShadows=M,N.numSpotShadows=w,N.numSpotMaps=x,N.numLightProbes=P,n.version=ly++)}function l(c,h){let f=0,u=0,m=0,g=0,v=0,d=0,p=h.matrixWorldInverse;for(let E=0,T=c.length;E<T;E++){let y=c[E];if(y.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),f++}else if(y.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),u++}else if(y.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let S=n.point[m];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),m++}else if(y.isHemisphereLight){let S=n.hemi[d];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),d++}}}return{setup:a,setupView:l,state:n}}function ff(i){let e=new hy(i),t=[],n=[],s=[];function r(u){f.camera=u,t.length=0,n.length=0,s.length=0}function o(u){t.push(u)}function a(u){n.push(u)}function l(u){s.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function uy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ff(i),e.set(s,[a])):r>=o.length?(a=new ff(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fy=`uniform sampler2D shadow_pass;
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
}`,py=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],my=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],pf=new vt,$o=new R,Jh=new R;function gy(i,e,t){let n=new yr,s=new we,r=new we,o=new rn,a=new rl,l=new ol,c={},h=t.maxTextureSize,f={[fs]:vn,[vn]:fs,[fn]:fn},u=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:dy,fragmentShader:fy}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new Tt;g.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Y(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let p=this.type;this.render=function(M,w,x){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||M.length===0)return;this.type===sd&&(gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ds);let b=i.getRenderTarget(),P=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),F=i.state;F.setBlending(si),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=p!==this.type;k&&w.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(O=>O.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,O=M.length;D<O;D++){let Z=M[D],J=Z.shadow;if(J===void 0){gt("WebGLShadowMap:",Z,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let te=J.getFrameExtents();s.multiply(te),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,J.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=j,J.map===null||k===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===wr){if(Z.isPointLight){gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new un(s.x,s.y,{format:gs,type:Pn,minFilter:yn,magFilter:yn,generateMipmaps:!1}),J.map.texture.name=Z.name+".shadowMap",J.map.depthTexture=new as(s.x,s.y,oi),J.map.depthTexture.name=Z.name+".shadowMapDepth",J.map.depthTexture.format=Ii,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Tn,J.map.depthTexture.magFilter=Tn}else Z.isPointLight?(J.map=new hc(s.x),J.map.depthTexture=new ja(s.x,Ei)):(J.map=new un(s.x,s.y),J.map.depthTexture=new as(s.x,s.y,Ei)),J.map.depthTexture.name=Z.name+".shadowMap",J.map.depthTexture.format=Ii,this.type===Ds?(J.map.depthTexture.compareFunction=j?ac:oc,J.map.depthTexture.minFilter=yn,J.map.depthTexture.magFilter=yn):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Tn,J.map.depthTexture.magFilter=Tn);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let ie=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();Z.isPointLight!==!0&&J.updateMatrices(Z,x);for(let se=0;se<ie;se++){let Le=J.getCamera(se);if(Z.isPointLight){let Fe=J.camera,De=J.matrix,Ye=Z.distance||Fe.far;Ye!==Fe.far&&(Fe.far=Ye,Fe.updateProjectionMatrix()),$o.setFromMatrixPosition(Z.matrixWorld),Fe.position.copy($o),Jh.copy(Fe.position),Jh.add(py[se]),Fe.up.copy(my[se]),Fe.lookAt(Jh),Fe.updateMatrixWorld(),De.makeTranslation(-$o.x,-$o.y,-$o.z),pf.multiplyMatrices(Fe.projectionMatrix,Fe.matrixWorldInverse),J._frustum.setFromProjectionMatrix(pf,Fe.coordinateSystem,Fe.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,se),i.clear();else{se===0&&(i.setRenderTarget(J.map),i.clear());let Fe=J.getViewport(se);o.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),F.viewport(o)}n=J.getFrustum(se),y(w,x,Le,Z,this.type)}J.isPointLightShadow!==!0&&this.type===wr&&E(J,x),J.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(b,P,N)};function E(M,w){let x=e.update(v);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new un(s.x,s.y,{format:gs,type:Pn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(w,null,x,u,v,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(w,null,x,m,v,null)}function T(M,w,x,b){let P=null,N=x.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)P=N;else if(P=x.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let F=P.uuid,k=w.uuid,D=c[F];D===void 0&&(D={},c[F]=D);let O=D[k];O===void 0&&(O=P.clone(),D[k]=O,w.addEventListener("dispose",S)),P=O}if(P.visible=w.visible,P.wireframe=w.wireframe,b===wr?P.side=w.shadowSide!==null?w.shadowSide:w.side:P.side=w.shadowSide!==null?w.shadowSide:f[w.side],P.alphaMap=w.alphaMap,P.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,P.map=w.map,P.clipShadows=w.clipShadows,P.clippingPlanes=w.clippingPlanes,P.clipIntersection=w.clipIntersection,P.displacementMap=w.displacementMap,P.displacementScale=w.displacementScale,P.displacementBias=w.displacementBias,P.wireframeLinewidth=w.wireframeLinewidth,P.linewidth=w.linewidth,x.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let F=i.properties.get(P);F.light=x}return P}function y(M,w,x,b,P){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===wr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,M.matrixWorld);let k=e.update(M),D=M.material;if(Array.isArray(D)){let O=k.groups;for(let Z=0,J=O.length;Z<J;Z++){let te=O[Z],j=D[te.materialIndex];if(j&&j.visible){let ie=T(M,j,b,P);M.onBeforeShadow(i,M,w,x,k,ie,te),i.renderBufferDirect(x,null,k,ie,M,te),M.onAfterShadow(i,M,w,x,k,ie,te)}}}else if(D.visible){let O=T(M,D,b,P);M.onBeforeShadow(i,M,w,x,k,O,null),i.renderBufferDirect(x,null,k,O,M,null),M.onAfterShadow(i,M,w,x,k,O,null)}}let F=M.children;for(let k=0,D=F.length;k<D;k++)y(F[k],w,x,b,P)}function S(M){M.target.removeEventListener("dispose",S);for(let x in c){let b=c[x],P=M.target.uuid;P in b&&(b[P].dispose(),delete b[P])}}}function _y(i,e){function t(){let q=!1,Ie=new rn,pe=null,We=new rn(0,0,0,0);return{setMask:function(I){pe!==I&&!q&&(i.colorMask(I,I,I,I),pe=I)},setLocked:function(I){q=I},setClear:function(I,B,re,de,K){K===!0&&(I*=de,B*=de,re*=de),Ie.set(I,B,re,de),We.equals(Ie)===!1&&(i.clearColor(I,B,re,de),We.copy(Ie))},reset:function(){q=!1,pe=null,We.set(-1,0,0,0)}}}function n(){let q=!1,Ie=!1,pe=null,We=null,I=null;return{setReversed:function(B){if(Ie!==B){let re=e.get("EXT_clip_control");B?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),Ie=B;let de=I;I=null,this.setClear(de)}},getReversed:function(){return Ie},setTest:function(B){B?me(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(B){pe!==B&&!q&&(i.depthMask(B),pe=B)},setFunc:function(B){if(Ie&&(B=Hd[B]),We!==B){switch(B){case Ba:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case Oa:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case Ga:i.depthFunc(i.EQUAL);break;case za:i.depthFunc(i.GEQUAL);break;case ka:i.depthFunc(i.GREATER);break;case Va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}We=B}},setLocked:function(B){q=B},setClear:function(B){I!==B&&(I=B,Ie&&(B=1-B),i.clearDepth(B))},reset:function(){q=!1,pe=null,We=null,I=null,Ie=!1}}}function s(){let q=!1,Ie=null,pe=null,We=null,I=null,B=null,re=null,de=null,K=null;return{setTest:function(ce){q||(ce?me(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(ce){Ie!==ce&&!q&&(i.stencilMask(ce),Ie=ce)},setFunc:function(ce,Me,Xe){(pe!==ce||We!==Me||I!==Xe)&&(i.stencilFunc(ce,Me,Xe),pe=ce,We=Me,I=Xe)},setOp:function(ce,Me,Xe){(B!==ce||re!==Me||de!==Xe)&&(i.stencilOp(ce,Me,Xe),B=ce,re=Me,de=Xe)},setLocked:function(ce){q=ce},setClear:function(ce){K!==ce&&(i.clearStencil(ce),K=ce)},reset:function(){q=!1,Ie=null,pe=null,We=null,I=null,B=null,re=null,de=null,K=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u={},m=new WeakMap,g=[],v=null,d=!1,p=null,E=null,T=null,y=null,S=null,M=null,w=null,x=new oe(0,0,0),b=0,P=!1,N=null,F=null,k=null,D=null,O=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,te=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(j)[1]),J=te>=1):j.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),J=te>=2);let ie=null,se={},Le=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),De=new rn().fromArray(Le),Ye=new rn().fromArray(Fe);function ot(q,Ie,pe,We){let I=new Uint8Array(4),B=i.createTexture();i.bindTexture(q,B),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let re=0;re<pe;re++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Ie,0,i.RGBA,1,1,We,0,i.RGBA,i.UNSIGNED_BYTE,I):i.texImage2D(Ie+re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,I);return B}let ue={};ue[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(i.DEPTH_TEST),o.setFunc(hr),be(!1),Pe(xh),me(i.CULL_FACE),fe(si);function me(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function ze(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function Oe(q,Ie){return u[q]!==Ie?(i.bindFramebuffer(q,Ie),u[q]=Ie,q===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ie),q===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ie),!0):!1}function Ae(q,Ie){let pe=g,We=!1;if(q){pe=m.get(Ie),pe===void 0&&(pe=[],m.set(Ie,pe));let I=q.textures;if(pe.length!==I.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let B=0,re=I.length;B<re;B++)pe[B]=i.COLOR_ATTACHMENT0+B;pe.length=I.length,We=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,We=!0);We&&i.drawBuffers(pe)}function Ke(q){return v!==q?(i.useProgram(q),v=q,!0):!1}let dt={[Ns]:i.FUNC_ADD,[od]:i.FUNC_SUBTRACT,[ad]:i.FUNC_REVERSE_SUBTRACT};dt[ld]=i.MIN,dt[cd]=i.MAX;let ge={[hd]:i.ZERO,[ud]:i.ONE,[dd]:i.SRC_COLOR,[Mh]:i.SRC_ALPHA,[xd]:i.SRC_ALPHA_SATURATE,[gd]:i.DST_COLOR,[pd]:i.DST_ALPHA,[fd]:i.ONE_MINUS_SRC_COLOR,[Eh]:i.ONE_MINUS_SRC_ALPHA,[_d]:i.ONE_MINUS_DST_COLOR,[md]:i.ONE_MINUS_DST_ALPHA,[yd]:i.CONSTANT_COLOR,[vd]:i.ONE_MINUS_CONSTANT_COLOR,[Md]:i.CONSTANT_ALPHA,[Ed]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(q,Ie,pe,We,I,B,re,de,K,ce){if(q===si){d===!0&&(ze(i.BLEND),d=!1);return}if(d===!1&&(me(i.BLEND),d=!0),q!==rd){if(q!==p||ce!==P){if((E!==Ns||S!==Ns)&&(i.blendEquation(i.FUNC_ADD),E=Ns,S=Ns),ce)switch(q){case Tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bt:i.blendFunc(i.ONE,i.ONE);break;case yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:xt("WebGLState: Invalid blending: ",q);break}else switch(q){case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yh:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vh:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",q);break}T=null,y=null,M=null,w=null,x.set(0,0,0),b=0,p=q,P=ce}return}I=I||Ie,B=B||pe,re=re||We,(Ie!==E||I!==S)&&(i.blendEquationSeparate(dt[Ie],dt[I]),E=Ie,S=I),(pe!==T||We!==y||B!==M||re!==w)&&(i.blendFuncSeparate(ge[pe],ge[We],ge[B],ge[re]),T=pe,y=We,M=B,w=re),(de.equals(x)===!1||K!==b)&&(i.blendColor(de.r,de.g,de.b,K),x.copy(de),b=K),p=q,P=!1}function _e(q,Ie){q.side===fn?ze(i.CULL_FACE):me(i.CULL_FACE);let pe=q.side===vn;Ie&&(pe=!pe),be(pe),q.blending===Tr&&q.transparent===!1?fe(si):fe(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let We=q.stencilWrite;a.setTest(We),We&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Je(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(q){N!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),N=q)}function Pe(q){q!==nd?(me(i.CULL_FACE),q!==F&&(q===xh?i.cullFace(i.BACK):q===id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),F=q}function tt(q){q!==k&&(J&&i.lineWidth(q),k=q)}function Je(q,Ie,pe){q?(me(i.POLYGON_OFFSET_FILL),(D!==Ie||O!==pe)&&(D=Ie,O=pe,o.getReversed()&&(Ie=-Ie),i.polygonOffset(Ie,pe))):ze(i.POLYGON_OFFSET_FILL)}function Ge(q){q?me(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function he(q){q===void 0&&(q=i.TEXTURE0+Z-1),ie!==q&&(i.activeTexture(q),ie=q)}function U(q,Ie,pe){pe===void 0&&(ie===null?pe=i.TEXTURE0+Z-1:pe=ie);let We=se[pe];We===void 0&&(We={type:void 0,texture:void 0},se[pe]=We),(We.type!==q||We.texture!==Ie)&&(ie!==pe&&(i.activeTexture(pe),ie=pe),i.bindTexture(q,Ie||ue[q]),We.type=q,We.texture=Ie)}function Re(){let q=se[ie];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Ce(){try{i.compressedTexImage2D(...arguments)}catch(q){xt("WebGLState:",q)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(q){xt("WebGLState:",q)}}function _(){try{i.texSubImage2D(...arguments)}catch(q){xt("WebGLState:",q)}}function G(){try{i.texSubImage3D(...arguments)}catch(q){xt("WebGLState:",q)}}function z(){try{i.compressedTexSubImage2D(...arguments)}catch(q){xt("WebGLState:",q)}}function L(){try{i.compressedTexSubImage3D(...arguments)}catch(q){xt("WebGLState:",q)}}function V(){try{i.texStorage2D(...arguments)}catch(q){xt("WebGLState:",q)}}function Q(){try{i.texStorage3D(...arguments)}catch(q){xt("WebGLState:",q)}}function H(){try{i.texImage2D(...arguments)}catch(q){xt("WebGLState:",q)}}function ee(){try{i.texImage3D(...arguments)}catch(q){xt("WebGLState:",q)}}function ve(q){return f[q]!==void 0?f[q]:i.getParameter(q)}function Be(q,Ie){f[q]!==Ie&&(i.pixelStorei(q,Ie),f[q]=Ie)}function xe(q){De.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),De.copy(q))}function Ee(q){Ye.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),Ye.copy(q))}function Ve(q,Ie){let pe=c.get(Ie);pe===void 0&&(pe=new WeakMap,c.set(Ie,pe));let We=pe.get(q);We===void 0&&(We=i.getUniformBlockIndex(Ie,q.name),pe.set(q,We))}function Ue(q,Ie){let We=c.get(Ie).get(q);l.get(Ie)!==We&&(i.uniformBlockBinding(Ie,We,q.__bindingPointIndex),l.set(Ie,We))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ie=null,se={},u={},m=new WeakMap,g=[],v=null,d=!1,p=null,E=null,T=null,y=null,S=null,M=null,w=null,x=new oe(0,0,0),b=0,P=!1,N=null,F=null,k=null,D=null,O=null,De.set(0,0,i.canvas.width,i.canvas.height),Ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:me,disable:ze,bindFramebuffer:Oe,drawBuffers:Ae,useProgram:Ke,setBlending:fe,setMaterial:_e,setFlipSided:be,setCullFace:Pe,setLineWidth:tt,setPolygonOffset:Je,setScissorTest:Ge,activeTexture:he,bindTexture:U,unbindTexture:Re,compressedTexImage2D:Ce,compressedTexImage3D:C,texImage2D:H,texImage3D:ee,pixelStorei:Be,getParameter:ve,updateUBOMapping:Ve,uniformBlockBinding:Ue,texStorage2D:V,texStorage3D:Q,texSubImage2D:_,texSubImage3D:G,compressedTexSubImage2D:z,compressedTexSubImage3D:L,scissor:xe,viewport:Ee,reset:$e}}function xy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,h=new WeakMap,f=new Set,u,m=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,_){return g?new OffscreenCanvas(C,_):oo("canvas")}function d(C,_,G){let z=1,L=Ce(C);if((L.width>G||L.height>G)&&(z=G/Math.max(L.width,L.height)),z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let V=Math.floor(z*L.width),Q=Math.floor(z*L.height);u===void 0&&(u=v(V,Q));let H=_?v(V,Q):u;return H.width=V,H.height=Q,H.getContext("2d").drawImage(C,0,0,V,Q),gt("WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+V+"x"+Q+")."),H}else return"data"in C&&gt("WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),C;return C}function p(C){return C.generateMipmaps}function E(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,_,G,z,L,V=!1){if(C!==null){if(i[C]!==void 0)return i[C];gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Q;z&&(Q=e.get("EXT_texture_norm16"),Q||gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=_;if(_===i.RED&&(G===i.FLOAT&&(H=i.R32F),G===i.HALF_FLOAT&&(H=i.R16F),G===i.UNSIGNED_BYTE&&(H=i.R8),G===i.UNSIGNED_SHORT&&Q&&(H=Q.R16_EXT),G===i.SHORT&&Q&&(H=Q.R16_SNORM_EXT)),_===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(H=i.R8UI),G===i.UNSIGNED_SHORT&&(H=i.R16UI),G===i.UNSIGNED_INT&&(H=i.R32UI),G===i.BYTE&&(H=i.R8I),G===i.SHORT&&(H=i.R16I),G===i.INT&&(H=i.R32I)),_===i.RG&&(G===i.FLOAT&&(H=i.RG32F),G===i.HALF_FLOAT&&(H=i.RG16F),G===i.UNSIGNED_BYTE&&(H=i.RG8),G===i.UNSIGNED_SHORT&&Q&&(H=Q.RG16_EXT),G===i.SHORT&&Q&&(H=Q.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(H=i.RG8UI),G===i.UNSIGNED_SHORT&&(H=i.RG16UI),G===i.UNSIGNED_INT&&(H=i.RG32UI),G===i.BYTE&&(H=i.RG8I),G===i.SHORT&&(H=i.RG16I),G===i.INT&&(H=i.RG32I)),_===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(H=i.RGB8UI),G===i.UNSIGNED_SHORT&&(H=i.RGB16UI),G===i.UNSIGNED_INT&&(H=i.RGB32UI),G===i.BYTE&&(H=i.RGB8I),G===i.SHORT&&(H=i.RGB16I),G===i.INT&&(H=i.RGB32I)),_===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),G===i.UNSIGNED_INT&&(H=i.RGBA32UI),G===i.BYTE&&(H=i.RGBA8I),G===i.SHORT&&(H=i.RGBA16I),G===i.INT&&(H=i.RGBA32I)),_===i.RGB&&(G===i.UNSIGNED_SHORT&&Q&&(H=Q.RGB16_EXT),G===i.SHORT&&Q&&(H=Q.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),_===i.RGBA){let ee=V?ro:Lt.getTransfer(L);G===i.FLOAT&&(H=i.RGBA32F),G===i.HALF_FLOAT&&(H=i.RGBA16F),G===i.UNSIGNED_BYTE&&(H=ee===kt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&Q&&(H=Q.RGBA16_EXT),G===i.SHORT&&Q&&(H=Q.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function S(C,_){let G;return C?_===null||_===Ei||_===Rr?G=i.DEPTH24_STENCIL8:_===oi?G=i.DEPTH32F_STENCIL8:_===Ar&&(G=i.DEPTH24_STENCIL8,gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ei||_===Rr?G=i.DEPTH_COMPONENT24:_===oi?G=i.DEPTH_COMPONENT32F:_===Ar&&(G=i.DEPTH_COMPONENT16),G}function M(C,_){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==Tn&&C.minFilter!==yn?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function w(C){let _=C.target;_.removeEventListener("dispose",w),b(_),_.isVideoTexture&&h.delete(_),_.isHTMLTexture&&f.delete(_)}function x(C){let _=C.target;_.removeEventListener("dispose",x),N(_)}function b(C){let _=n.get(C);if(_.__webglInit===void 0)return;let G=C.source,z=m.get(G);if(z){let L=z[_.__cacheKey];L.usedTimes--,L.usedTimes===0&&P(C),Object.keys(z).length===0&&m.delete(G)}n.remove(C)}function P(C){let _=n.get(C);i.deleteTexture(_.__webglTexture);let G=C.source,z=m.get(G);delete z[_.__cacheKey],o.memory.textures--}function N(C){let _=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(_.__webglFramebuffer[z]))for(let L=0;L<_.__webglFramebuffer[z].length;L++)i.deleteFramebuffer(_.__webglFramebuffer[z][L]);else i.deleteFramebuffer(_.__webglFramebuffer[z]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[z])}else{if(Array.isArray(_.__webglFramebuffer))for(let z=0;z<_.__webglFramebuffer.length;z++)i.deleteFramebuffer(_.__webglFramebuffer[z]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let z=0;z<_.__webglColorRenderbuffer.length;z++)_.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[z]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let G=C.textures;for(let z=0,L=G.length;z<L;z++){let V=n.get(G[z]);V.__webglTexture&&(i.deleteTexture(V.__webglTexture),o.memory.textures--),n.remove(G[z])}n.remove(C)}let F=0;function k(){F=0}function D(){return F}function O(C){F=C}function Z(){let C=F;return C>=s.maxTextures&&gt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,C}function J(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function te(C,_){let G=n.get(C);if(C.isVideoTexture&&U(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let z=C.image;if(z===null)gt("WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)gt("WebGLRenderer: Texture marked for update but image is incomplete");else{ze(G,C,_);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+_)}function j(C,_){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){ze(G,C,_);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+_)}function ie(C,_){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){ze(G,C,_);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+_)}function se(C,_){let G=n.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&G.__version!==C.version){Oe(G,C,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+_)}let Le={[Zn]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},Fe={[Tn]:i.NEAREST,[wd]:i.NEAREST_MIPMAP_NEAREST,[zo]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Sl]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},De={[Cd]:i.NEVER,[Nd]:i.ALWAYS,[Pd]:i.LESS,[oc]:i.LEQUAL,[Id]:i.EQUAL,[ac]:i.GEQUAL,[Ld]:i.GREATER,[Dd]:i.NOTEQUAL};function Ye(C,_){if(_.type===oi&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===yn||_.magFilter===Sl||_.magFilter===zo||_.magFilter===ri||_.minFilter===yn||_.minFilter===Sl||_.minFilter===zo||_.minFilter===ri)&&gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Le[_.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Le[_.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Le[_.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Fe[_.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Fe[_.minFilter]),_.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,De[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Tn||_.minFilter!==zo&&_.minFilter!==ri||_.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ot(C,_){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",w));let z=_.source,L=m.get(z);L===void 0&&(L={},m.set(z,L));let V=J(_);if(V!==C.__cacheKey){L[V]===void 0&&(L[V]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),L[V].usedTimes++;let Q=L[C.__cacheKey];Q!==void 0&&(L[C.__cacheKey].usedTimes--,Q.usedTimes===0&&P(_)),C.__cacheKey=V,C.__webglTexture=L[V].texture}return G}function ue(C,_,G){return Math.floor(Math.floor(C/G)/_)}function me(C,_,G,z){let V=C.updateRanges;if(V.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,G,z,_.data);else{V.sort((Be,xe)=>Be.start-xe.start);let Q=0;for(let Be=1;Be<V.length;Be++){let xe=V[Q],Ee=V[Be],Ve=xe.start+xe.count,Ue=ue(Ee.start,_.width,4),$e=ue(xe.start,_.width,4);Ee.start<=Ve+1&&Ue===$e&&ue(Ee.start+Ee.count-1,_.width,4)===Ue?xe.count=Math.max(xe.count,Ee.start+Ee.count-xe.start):(++Q,V[Q]=Ee)}V.length=Q+1;let H=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Be=0,xe=V.length;Be<xe;Be++){let Ee=V[Be],Ve=Math.floor(Ee.start/4),Ue=Math.ceil(Ee.count/4),$e=Ve%_.width,q=Math.floor(Ve/_.width),Ie=Ue,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),t.pixelStorei(i.UNPACK_SKIP_ROWS,q),t.texSubImage2D(i.TEXTURE_2D,0,$e,q,Ie,pe,G,z,_.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,H),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function ze(C,_,G){let z=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(z=i.TEXTURE_3D);let L=ot(C,_),V=_.source;t.bindTexture(z,C.__webglTexture,i.TEXTURE0+G);let Q=n.get(V);if(V.version!==Q.__version||L===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let pe=Lt.getPrimaries(Lt.workingColorSpace),We=_.colorSpace===Ki?null:Lt.getPrimaries(_.colorSpace),I=_.colorSpace===Ki||pe===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,I)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let ee=d(_.image,!1,s.maxTextureSize);ee=Re(_,ee);let ve=r.convert(_.format,_.colorSpace),Be=r.convert(_.type),xe=y(_.internalFormat,ve,Be,_.normalized,_.colorSpace,_.isVideoTexture);Ye(z,_);let Ee,Ve=_.mipmaps,Ue=_.isVideoTexture!==!0,$e=Q.__version===void 0||L===!0,q=V.dataReady,Ie=M(_,ee);if(_.isDepthTexture)xe=S(_.format===ms,_.type),$e&&(Ue?t.texStorage2D(i.TEXTURE_2D,1,xe,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,xe,ee.width,ee.height,0,ve,Be,null));else if(_.isDataTexture)if(Ve.length>0){Ue&&$e&&t.texStorage2D(i.TEXTURE_2D,Ie,xe,Ve[0].width,Ve[0].height);for(let pe=0,We=Ve.length;pe<We;pe++)Ee=Ve[pe],Ue?q&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Ee.width,Ee.height,ve,Be,Ee.data):t.texImage2D(i.TEXTURE_2D,pe,xe,Ee.width,Ee.height,0,ve,Be,Ee.data);_.generateMipmaps=!1}else Ue?($e&&t.texStorage2D(i.TEXTURE_2D,Ie,xe,ee.width,ee.height),q&&me(_,ee,ve,Be)):t.texImage2D(i.TEXTURE_2D,0,xe,ee.width,ee.height,0,ve,Be,ee.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ue&&$e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,xe,Ve[0].width,Ve[0].height,ee.depth);for(let pe=0,We=Ve.length;pe<We;pe++)if(Ee=Ve[pe],_.format!==ai)if(ve!==null)if(Ue){if(q)if(_.layerUpdates.size>0){let I=Hh(Ee.width,Ee.height,_.format,_.type);for(let B of _.layerUpdates){let re=Ee.data.subarray(B*I/Ee.data.BYTES_PER_ELEMENT,(B+1)*I/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,B,Ee.width,Ee.height,1,ve,re)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Ee.width,Ee.height,ee.depth,ve,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,xe,Ee.width,Ee.height,ee.depth,0,Ee.data,0,0);else gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?q&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Ee.width,Ee.height,ee.depth,ve,Be,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,xe,Ee.width,Ee.height,ee.depth,0,ve,Be,Ee.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Ue&&$e&&t.texStorage2D(i.TEXTURE_2D,Ie,xe,Ve[0].width,Ve[0].height);for(let pe=0,We=Ve.length;pe<We;pe++)Ee=Ve[pe],_.format!==ai?ve!==null?Ue?q&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,Ee.width,Ee.height,ve,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,xe,Ee.width,Ee.height,0,Ee.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?q&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Ee.width,Ee.height,ve,Be,Ee.data):t.texImage2D(i.TEXTURE_2D,pe,xe,Ee.width,Ee.height,0,ve,Be,Ee.data)}else if(_.isDataArrayTexture)if(Ue){if($e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,xe,ee.width,ee.height,ee.depth),q)if(_.layerUpdates.size>0){let pe=Hh(ee.width,ee.height,_.format,_.type);for(let We of _.layerUpdates){let I=ee.data.subarray(We*pe/ee.data.BYTES_PER_ELEMENT,(We+1)*pe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,We,ee.width,ee.height,1,ve,Be,I)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ve,Be,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,xe,ee.width,ee.height,ee.depth,0,ve,Be,ee.data);else if(_.isData3DTexture)Ue?($e&&t.texStorage3D(i.TEXTURE_3D,Ie,xe,ee.width,ee.height,ee.depth),q&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ve,Be,ee.data)):t.texImage3D(i.TEXTURE_3D,0,xe,ee.width,ee.height,ee.depth,0,ve,Be,ee.data);else if(_.isFramebufferTexture){if($e)if(Ue)t.texStorage2D(i.TEXTURE_2D,Ie,xe,ee.width,ee.height);else{let pe=ee.width,We=ee.height;for(let I=0;I<Ie;I++)t.texImage2D(i.TEXTURE_2D,I,xe,pe,We,0,ve,Be,null),pe>>=1,We>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let pe=i.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),ee.parentNode!==pe){pe.appendChild(ee),f.add(_),pe.onpaint=We=>{let I=We.changedElements;for(let B of f)I.includes(B.image)&&(B.needsUpdate=!0)},pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{let I=i.RGBA,B=i.RGBA,re=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,I,B,re,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ve.length>0){if(Ue&&$e){let pe=Ce(Ve[0]);t.texStorage2D(i.TEXTURE_2D,Ie,xe,pe.width,pe.height)}for(let pe=0,We=Ve.length;pe<We;pe++)Ee=Ve[pe],Ue?q&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ve,Be,Ee):t.texImage2D(i.TEXTURE_2D,pe,xe,ve,Be,Ee);_.generateMipmaps=!1}else if(Ue){if($e){let pe=Ce(ee);t.texStorage2D(i.TEXTURE_2D,Ie,xe,pe.width,pe.height)}q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Be,ee)}else t.texImage2D(i.TEXTURE_2D,0,xe,ve,Be,ee);p(_)&&E(z),Q.__version=V.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function Oe(C,_,G){if(_.image.length!==6)return;let z=ot(C,_),L=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let V=n.get(L);if(L.version!==V.__version||z===!0){t.activeTexture(i.TEXTURE0+G);let Q=Lt.getPrimaries(Lt.workingColorSpace),H=_.colorSpace===Ki?null:Lt.getPrimaries(_.colorSpace),ee=_.colorSpace===Ki||Q===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ve=_.isCompressedTexture||_.image[0].isCompressedTexture,Be=_.image[0]&&_.image[0].isDataTexture,xe=[];for(let B=0;B<6;B++)!ve&&!Be?xe[B]=d(_.image[B],!0,s.maxCubemapSize):xe[B]=Be?_.image[B].image:_.image[B],xe[B]=Re(_,xe[B]);let Ee=xe[0],Ve=r.convert(_.format,_.colorSpace),Ue=r.convert(_.type),$e=y(_.internalFormat,Ve,Ue,_.normalized,_.colorSpace),q=_.isVideoTexture!==!0,Ie=V.__version===void 0||z===!0,pe=L.dataReady,We=M(_,Ee);Ye(i.TEXTURE_CUBE_MAP,_);let I;if(ve){q&&Ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,$e,Ee.width,Ee.height);for(let B=0;B<6;B++){I=xe[B].mipmaps;for(let re=0;re<I.length;re++){let de=I[re];_.format!==ai?Ve!==null?q?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,re,0,0,de.width,de.height,Ve,de.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,re,$e,de.width,de.height,0,de.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,re,0,0,de.width,de.height,Ve,Ue,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,re,$e,de.width,de.height,0,Ve,Ue,de.data)}}}else{if(I=_.mipmaps,q&&Ie){I.length>0&&We++;let B=Ce(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,We,$e,B.width,B.height)}for(let B=0;B<6;B++)if(Be){q?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,xe[B].width,xe[B].height,Ve,Ue,xe[B].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,$e,xe[B].width,xe[B].height,0,Ve,Ue,xe[B].data);for(let re=0;re<I.length;re++){let K=I[re].image[B].image;q?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,re+1,0,0,K.width,K.height,Ve,Ue,K.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,re+1,$e,K.width,K.height,0,Ve,Ue,K.data)}}else{q?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,Ve,Ue,xe[B]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,$e,Ve,Ue,xe[B]);for(let re=0;re<I.length;re++){let de=I[re];q?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,re+1,0,0,Ve,Ue,de.image[B]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,re+1,$e,Ve,Ue,de.image[B])}}}p(_)&&E(i.TEXTURE_CUBE_MAP),V.__version=L.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function Ae(C,_,G,z,L,V){let Q=r.convert(G.format,G.colorSpace),H=r.convert(G.type),ee=y(G.internalFormat,Q,H,G.normalized,G.colorSpace),ve=n.get(_),Be=n.get(G);if(Be.__renderTarget=_,!ve.__hasExternalTextures){let xe=Math.max(1,_.width>>V),Ee=Math.max(1,_.height>>V);L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?t.texImage3D(L,V,ee,xe,Ee,_.depth,0,Q,H,null):t.texImage2D(L,V,ee,xe,Ee,0,Q,H,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),he(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,L,Be.__webglTexture,0,Ge(_)):(L===i.TEXTURE_2D||L>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,L,Be.__webglTexture,V),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(C,_,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),_.depthBuffer){let z=_.depthTexture,L=z&&z.isDepthTexture?z.type:null,V=S(_.stencilBuffer,L),Q=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge(_),V,_.width,_.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge(_),V,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,V,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,C)}else{let z=_.textures;for(let L=0;L<z.length;L++){let V=z[L],Q=r.convert(V.format,V.colorSpace),H=r.convert(V.type),ee=y(V.internalFormat,Q,H,V.normalized,V.colorSpace);he(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge(_),ee,_.width,_.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge(_),ee,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ee,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(C,_,G){let z=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let L=n.get(_.depthTexture);if(L.__renderTarget=_,(!L.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),z){if(L.__webglInit===void 0&&(L.__webglInit=!0,_.depthTexture.addEventListener("dispose",w)),L.__webglTexture===void 0){L.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,_.depthTexture);let ve=r.convert(_.depthTexture.format),Be=r.convert(_.depthTexture.type),xe;_.depthTexture.format===Ii?xe=i.DEPTH_COMPONENT24:_.depthTexture.format===ms&&(xe=i.DEPTH24_STENCIL8);for(let Ee=0;Ee<6;Ee++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,xe,_.width,_.height,0,ve,Be,null)}}else te(_.depthTexture,0);let V=L.__webglTexture,Q=Ge(_),H=z?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ee=_.depthTexture.format===ms?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Ii)he(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,H,V,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ee,H,V,0);else if(_.depthTexture.format===ms)he(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,H,V,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ee,H,V,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ge(C){let _=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let z=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),z){let L=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,z.removeEventListener("dispose",L)};z.addEventListener("dispose",L),_.__depthDisposeCallback=L}_.__boundDepthTexture=z}if(C.depthTexture&&!_.__autoAllocateDepthBuffer)if(G)for(let z=0;z<6;z++)dt(_.__webglFramebuffer[z],C,z);else{let z=C.texture.mipmaps;z&&z.length>0?dt(_.__webglFramebuffer[0],C,0):dt(_.__webglFramebuffer,C,0)}else if(G){_.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[z]),_.__webglDepthbuffer[z]===void 0)_.__webglDepthbuffer[z]=i.createRenderbuffer(),Ke(_.__webglDepthbuffer[z],C,!1);else{let L=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=_.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,V)}}else{let z=C.texture.mipmaps;if(z&&z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ke(_.__webglDepthbuffer,C,!1);else{let L=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,V)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(C,_,G){let z=n.get(C);_!==void 0&&Ae(z.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ge(C)}function _e(C){let _=C.texture,G=n.get(C),z=n.get(_);C.addEventListener("dispose",x);let L=C.textures,V=C.isWebGLCubeRenderTarget===!0,Q=L.length>1;if(Q||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=_.version,o.memory.textures++),V){G.__webglFramebuffer=[];for(let H=0;H<6;H++)if(_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer[H]=[];for(let ee=0;ee<_.mipmaps.length;ee++)G.__webglFramebuffer[H][ee]=i.createFramebuffer()}else G.__webglFramebuffer[H]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer=[];for(let H=0;H<_.mipmaps.length;H++)G.__webglFramebuffer[H]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Q)for(let H=0,ee=L.length;H<ee;H++){let ve=n.get(L[H]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&he(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let H=0;H<L.length;H++){let ee=L[H];G.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[H]);let ve=r.convert(ee.format,ee.colorSpace),Be=r.convert(ee.type),xe=y(ee.internalFormat,ve,Be,ee.normalized,ee.colorSpace,C.isXRRenderTarget===!0),Ee=Ge(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,xe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,G.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ke(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(V){t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,_);for(let H=0;H<6;H++)if(_.mipmaps&&_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)Ae(G.__webglFramebuffer[H][ee],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ee);else Ae(G.__webglFramebuffer[H],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);p(_)&&E(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Q){for(let H=0,ee=L.length;H<ee;H++){let ve=L[H],Be=n.get(ve),xe=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,Be.__webglTexture),Ye(xe,ve),Ae(G.__webglFramebuffer,C,ve,i.COLOR_ATTACHMENT0+H,xe,0),p(ve)&&E(xe)}t.unbindTexture()}else{let H=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(H=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,z.__webglTexture),Ye(H,_),_.mipmaps&&_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)Ae(G.__webglFramebuffer[ee],C,_,i.COLOR_ATTACHMENT0,H,ee);else Ae(G.__webglFramebuffer,C,_,i.COLOR_ATTACHMENT0,H,0);p(_)&&E(H),t.unbindTexture()}C.depthBuffer&&ge(C)}function be(C){let _=C.textures;for(let G=0,z=_.length;G<z;G++){let L=_[G];if(p(L)){let V=T(C),Q=n.get(L).__webglTexture;t.bindTexture(V,Q),E(V),t.unbindTexture()}}}let Pe=[],tt=[];function Je(C){if(C.samples>0){if(he(C)===!1){let _=C.textures,G=C.width,z=C.height,L=i.COLOR_BUFFER_BIT,V=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=n.get(C),H=_.length>1;if(H)for(let ve=0;ve<_.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer);let ee=C.texture.mipmaps;ee&&ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let ve=0;ve<_.length;ve++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(L|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(L|=i.STENCIL_BUFFER_BIT)),H){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Q.__webglColorRenderbuffer[ve]);let Be=n.get(_[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,G,z,0,0,G,z,L,i.NEAREST),l===!0&&(Pe.length=0,tt.length=0,Pe.push(i.COLOR_ATTACHMENT0+ve),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(Pe.push(V),tt.push(V),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,tt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let ve=0;ve<_.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Q.__webglColorRenderbuffer[ve]);let Be=n.get(_[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let _=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Ge(C){return Math.min(s.maxSamples,C.samples)}function he(C){let _=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function U(C){let _=o.render.frame;h.get(C)!==_&&(h.set(C,_),C.update())}function Re(C,_){let G=C.colorSpace,z=C.format,L=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==so&&G!==Ki&&(Lt.getTransfer(G)===kt?(z!==ai||L!==zn)&&gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",G)),_}function Ce(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=k,this.getTextureUnits=D,this.setTextureUnits=O,this.setTexture2D=te,this.setTexture2DArray=j,this.setTexture3D=ie,this.setTextureCube=se,this.rebindTextures=fe,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=he,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function yy(i,e){function t(n,s=Ki){let r,o=Lt.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return i.BYTE;if(n===wh)return i.SHORT;if(n===Ar)return i.UNSIGNED_SHORT;if(n===bl)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===Rh)return i.ALPHA;if(n===Ch)return i.RGB;if(n===ai)return i.RGBA;if(n===Ii)return i.DEPTH_COMPONENT;if(n===ms)return i.DEPTH_STENCIL;if(n===Cr)return i.RED;if(n===Al)return i.RED_INTEGER;if(n===gs)return i.RG;if(n===Rl)return i.RG_INTEGER;if(n===Cl)return i.RGBA_INTEGER;if(n===ko||n===Vo||n===Wo||n===Xo)if(o===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Il||n===Ll||n===Dl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===Ul||n===Fl||n===Bl||n===Hl||n===qo||n===Ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nl||n===Ul)return o===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bl)return r.COMPRESSED_R11_EAC;if(n===Hl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===qo)return r.COMPRESSED_RG11_EAC;if(n===Ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Gl||n===zl||n===kl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$l)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ec||n===tc||n===nc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ec)return o===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ic||n===sc||n===Yo||n===rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,My=`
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

}`,iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ft({vertexShader:vy,fragmentShader:My,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Y(new Ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},su=class extends _i{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,g=null,v=typeof XRWebGLBinding<"u",d=new iu,p={},E=t.getContextAttributes(),T=null,y=null,S=[],M=[],w=new we,x=null,b=null,P=new Rn;P.viewport=new rn;let N=new Rn;N.viewport=new rn;let F=[P,N],k=new xl,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let me=S[ue];return me===void 0&&(me=new gr,S[ue]=me),me.getTargetRaySpace()},this.getControllerGrip=function(ue){let me=S[ue];return me===void 0&&(me=new gr,S[ue]=me),me.getGripSpace()},this.getHand=function(ue){let me=S[ue];return me===void 0&&(me=new gr,S[ue]=me),me.getHandSpace()};function Z(ue){let me=M.indexOf(ue.inputSource);if(me===-1)return;let ze=S[me];ze!==void 0&&(ze.update(ue.inputSource,ue.frame,c||o),ze.dispatchEvent({type:ue.type,data:ue.inputSource}))}function J(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",te);for(let ue=0;ue<S.length;ue++){let me=M[ue];me!==null&&(M[ue]=null,S[ue].disconnect(me))}D=null,O=null,d.reset();for(let ue in p)delete p[ue];if(e.setRenderTarget(T),m=null,u=null,f=null,s=null,y=null,ot.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(w.width,w.height,!1),b!==null){let ue=b.camera;ue.fov=b.fov,ue.zoom=b.zoom,ue.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){r=ue,n.isPresenting===!0&&gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){a=ue,n.isPresenting===!0&&gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ue){c=ue},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ue){if(s=ue,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",J),s.addEventListener("inputsourceschange",te),E.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,Oe=null,Ae=null;E.depth&&(Ae=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=E.stencil?ms:Ii,Oe=E.stencil?Rr:Ei);let Ke={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new un(u.textureWidth,u.textureHeight,{format:ai,type:zn,depthTexture:new as(u.textureWidth,u.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ze={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ze),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new un(m.framebufferWidth,m.framebufferHeight,{format:ai,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function te(ue){for(let me=0;me<ue.removed.length;me++){let ze=ue.removed[me],Oe=M.indexOf(ze);Oe>=0&&(M[Oe]=null,S[Oe].disconnect(ze))}for(let me=0;me<ue.added.length;me++){let ze=ue.added[me],Oe=M.indexOf(ze);if(Oe===-1){for(let Ke=0;Ke<S.length;Ke++)if(Ke>=M.length){M.push(ze),Oe=Ke;break}else if(M[Ke]===null){M[Ke]=ze,Oe=Ke;break}if(Oe===-1)break}let Ae=S[Oe];Ae&&Ae.connect(ze)}}let j=new R,ie=new R;function se(ue,me,ze){j.setFromMatrixPosition(me.matrixWorld),ie.setFromMatrixPosition(ze.matrixWorld);let Oe=j.distanceTo(ie),Ae=me.projectionMatrix.elements,Ke=ze.projectionMatrix.elements,dt=Ae[14]/(Ae[10]-1),ge=Ae[14]/(Ae[10]+1),fe=(Ae[9]+1)/Ae[5],_e=(Ae[9]-1)/Ae[5],be=(Ae[8]-1)/Ae[0],Pe=(Ke[8]+1)/Ke[0],tt=dt*be,Je=dt*Pe,Ge=Oe/(-be+Pe),he=Ge*-be;if(me.matrixWorld.decompose(ue.position,ue.quaternion,ue.scale),ue.translateX(he),ue.translateZ(Ge),ue.matrixWorld.compose(ue.position,ue.quaternion,ue.scale),ue.matrixWorldInverse.copy(ue.matrixWorld).invert(),Ae[10]===-1)ue.projectionMatrix.copy(me.projectionMatrix),ue.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{let U=dt+Ge,Re=ge+Ge,Ce=tt-he,C=Je+(Oe-he),_=fe*ge/Re*U,G=_e*ge/Re*U;ue.projectionMatrix.makePerspective(Ce,C,_,G,U,Re),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert()}}function Le(ue,me){me===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(me.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(s===null)return;let me=ue.near,ze=ue.far;d.texture!==null&&(d.depthNear>0&&(me=d.depthNear),d.depthFar>0&&(ze=d.depthFar)),k.near=N.near=P.near=me,k.far=N.far=P.far=ze,(D!==k.near||O!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),D=k.near,O=k.far),k.layers.mask=ue.layers.mask|6,P.layers.mask=k.layers.mask&-5,N.layers.mask=k.layers.mask&-3;let Oe=ue.parent,Ae=k.cameras;Le(k,Oe);for(let Ke=0;Ke<Ae.length;Ke++)Le(Ae[Ke],Oe);Ae.length===2?se(k,P,N):k.projectionMatrix.copy(P.projectionMatrix),b===null&&ue.isPerspectiveCamera&&(b={camera:ue,fov:ue.fov,zoom:ue.zoom}),Fe(ue,k,Oe)};function Fe(ue,me,ze){ze===null?ue.matrix.copy(me.matrixWorld):(ue.matrix.copy(ze.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(me.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(me.projectionMatrix),ue.projectionMatrixInverse.copy(me.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=fr*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(ue){l=ue,u!==null&&(u.fixedFoveation=ue),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ue)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(k)},this.getCameraTexture=function(ue){return p[ue]};let De=null;function Ye(ue,me){if(h=me.getViewerPose(c||o),g=me,h!==null){let ze=h.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let Oe=!1;ze.length!==k.cameras.length&&(k.cameras.length=0,Oe=!0);for(let ge=0;ge<ze.length;ge++){let fe=ze[ge],_e=null;if(m!==null)_e=m.getViewport(fe);else{let Pe=f.getViewSubImage(u,fe);_e=Pe.viewport,ge===0&&(e.setRenderTargetTextures(y,Pe.colorTexture,Pe.depthStencilTexture),e.setRenderTarget(y))}let be=F[ge];be===void 0&&(be=new Rn,be.layers.enable(ge),be.viewport=new rn,F[ge]=be),be.matrix.fromArray(fe.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(fe.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(_e.x,_e.y,_e.width,_e.height),ge===0&&(k.matrix.copy(be.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Oe===!0&&k.cameras.push(be)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let ge=f.getDepthInformation(ze[0]);ge&&ge.isValid&&ge.texture&&d.init(ge,s.renderState)}if(Ae&&Ae.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let ge=0;ge<ze.length;ge++){let fe=ze[ge].camera;if(fe){let _e=p[fe];_e||(_e=new mo,p[fe]=_e);let be=f.getCameraImage(fe);_e.sourceTexture=be}}}}for(let ze=0;ze<S.length;ze++){let Oe=M[ze],Ae=S[ze];Oe!==null&&Ae!==void 0&&Ae.update(Oe,me,c||o)}De&&De(ue,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),g=null}let ot=new mf;ot.setAnimationLoop(Ye),this.setAnimationLoop=function(ue){De=ue},this.dispose=function(){}}},Ey=new vt,Mf=new wt;Mf.set(-1,0,0,0,1,0,0,0,1);function Sy(i,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,Uh(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,E,T,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),f(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),u(d,p),p.isMeshPhysicalMaterial&&m(d,p,y)):p.isMeshMatcapMaterial?(r(d,p),g(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),v(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(o(d,p),p.isLineDashedMaterial&&a(d,p)):p.isPointsMaterial?l(d,p,E,T):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===vn&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===vn&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let E=e.get(p),T=E.envMap,y=E.envMapRotation;T&&(d.envMap.value=T,d.envMapRotation.value.setFromMatrix4(Ey.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Mf),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function o(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function a(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,E,T){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*E,d.scale.value=T*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function f(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function u(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,E){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=E.texture,d.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,p){p.matcap&&(d.matcap.value=p.matcap)}function v(d,p){let E=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(E.matrixWorld),d.nearDistance.value=E.shadow.camera.near,d.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function by(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){let M=S.program;n.uniformBlockBinding(y,M)}function c(y,S){let M=s[y.id];M===void 0&&(d(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",E));let w=S.program;n.updateUBOMapping(y,w);let x=e.render.frame;r[y.id]!==x&&(u(y),r[y.id]=x)}function h(y){let S=f();y.__bindingPointIndex=S;let M=i.createBuffer(),w=y.__size,x=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,w,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return xt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let S=s[y.id],M=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let x=0,b=M.length;x<b;x++){let P=M[x];if(Array.isArray(P))for(let N=0,F=P.length;N<F;N++)m(P[N],x,N,w);else m(P,x,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,S,M,w){if(v(y,S,M,w)===!0){let x=y.__offset,b=y.value;if(Array.isArray(b)){let P=0;for(let N=0;N<b.length;N++){let F=b[N],k=p(F);g(F,y.__data,P),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(P+=k.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(b,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,y.__data)}}function g(y,S,M){typeof y=="number"||typeof y=="boolean"?S[0]=y:y.isMatrix3?(S[0]=y.elements[0],S[1]=y.elements[1],S[2]=y.elements[2],S[3]=0,S[4]=y.elements[3],S[5]=y.elements[4],S[6]=y.elements[5],S[7]=0,S[8]=y.elements[6],S[9]=y.elements[7],S[10]=y.elements[8],S[11]=0):ArrayBuffer.isView(y)?S.set(new y.constructor(y.buffer,y.byteOffset,S.length)):y.toArray(S,M)}function v(y,S,M,w){let x=y.value,b=S+"_"+M;if(w[b]===void 0)return typeof x=="number"||typeof x=="boolean"?w[b]=x:ArrayBuffer.isView(x)?w[b]=x.slice():w[b]=x.clone(),!0;{let P=w[b];if(typeof x=="number"||typeof x=="boolean"){if(P!==x)return w[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(P.equals(x)===!1)return P.copy(x),!0}}return!1}function d(y){let S=y.uniforms,M=0,w=16;for(let b=0,P=S.length;b<P;b++){let N=Array.isArray(S[b])?S[b]:[S[b]];for(let F=0,k=N.length;F<k;F++){let D=N[F],O=Array.isArray(D.value)?D.value:[D.value];for(let Z=0,J=O.length;Z<J;Z++){let te=O[Z],j=p(te),ie=M%w,se=ie%j.boundary,Le=ie+se;M+=se,Le!==0&&w-Le<j.storage&&(M+=w-Le),D.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=j.storage}}}let x=M%w;return x>0&&(M+=w-x),y.__size=M,y.__cache={},this}function p(y){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):gt("WebGLRenderer: Unsupported uniform value type.",y),S}function E(y){let S=y.target;S.removeEventListener("dispose",E);let M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function T(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:T}}var wy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function Ty(){return Hi===null&&(Hi=new Rs(wy,16,16,gs,Pn),Hi.name="DFG_LUT",Hi.minFilter=yn,Hi.magFilter=yn,Hi.wrapS=Ci,Hi.wrapT=Ci,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var uc=class{constructor(e={}){let{canvas:t=Ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=zn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=m,d=new Set([Cl,Rl,Al]),p=new Set([zn,Ei,Ar,Rr,wl,Tl]),E=new Uint32Array(4),T=new Int32Array(4),y=new R,S=null,M=null,w=[],x=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,F=null,k=null,D=null,O=null;this._outputColorSpace=An;let Z=0,J=0,te=null,j=-1,ie=null,se=new rn,Le=new rn,Fe=null,De=new oe(0),Ye=0,ot=t.width,ue=t.height,me=1,ze=null,Oe=null,Ae=new rn(0,0,ot,ue),Ke=new rn(0,0,ot,ue),dt=!1,ge=new yr,fe=!1,_e=!1,be=new vt,Pe=new R,tt=new rn,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function he(){return te===null?me:1}let U=n;function Re(A,$){return t.getContext(A,$)}let Ce,C,_,G,z,L,V,Q,H,ee,ve,Be,xe,Ee,Ve,Ue,$e,q,Ie,pe,We,I,B;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",Me,!1),U===null){let $="webgl2";if(U=Re($,A),U===null)throw Re($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(A){throw t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),xt("WebGLRenderer: "+A.message),A}function re(){Ce=new D_(U),Ce.init(),We=new yy(U,Ce),C=new S_(U,Ce,e,We),_=new _y(U,Ce),C.reversedDepthBuffer&&u&&_.buffers.depth.setReversed(!0),k=U.createFramebuffer(),D=U.createFramebuffer(),O=U.createFramebuffer(),G=new F_(U),z=new iy,L=new xy(U,Ce,_,z,C,We,G),V=new L_(P),Q=new Hm(U),I=new M_(U,Q),H=new N_(U,Q,G,I),ee=new H_(U,H,Q,I,G),q=new B_(U,C,L),Ve=new b_(z),ve=new ny(P,V,Ce,C,I,Ve),Be=new Sy(P,z),xe=new ry,Ee=new uy(Ce),$e=new v_(P,V,_,ee,g,l),Ue=new gy(P,ee,C),B=new by(U,G,C,_),Ie=new E_(U,Ce,G),pe=new U_(U,Ce,G),G.programs=ve.programs,P.capabilities=C,P.extensions=Ce,P.properties=z,P.renderLists=xe,P.shadowMap=Ue,P.state=_,P.info=G}v!==zn&&(b=new G_(v,t.width,t.height,a,s,r));let de=new su(P,U);this.xr=de,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=Ce.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ce.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(A){A!==void 0&&(me=A,this.setSize(ot,ue,!1))},this.getSize=function(A){return A.set(ot,ue)},this.setSize=function(A,$,ae=!0){if(de.isPresenting){gt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=A,ue=$,t.width=Math.floor(A*me),t.height=Math.floor($*me),ae===!0&&(t.style.width=A+"px",t.style.height=$+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,A,$)},this.getDrawingBufferSize=function(A){return A.set(ot*me,ue*me).floor()},this.setDrawingBufferSize=function(A,$,ae){ot=A,ue=$,me=ae,t.width=Math.floor(A*ae),t.height=Math.floor($*ae),this.setViewport(0,0,A,$)},this.setEffects=function(A){if(v===zn){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let $=0;$<A.length;$++)if(A[$].isOutputPass===!0){gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(se)},this.getViewport=function(A){return A.copy(Ae)},this.setViewport=function(A,$,ae,ne){A.isVector4?Ae.set(A.x,A.y,A.z,A.w):Ae.set(A,$,ae,ne),_.viewport(se.copy(Ae).multiplyScalar(me).round())},this.getScissor=function(A){return A.copy(Ke)},this.setScissor=function(A,$,ae,ne){A.isVector4?Ke.set(A.x,A.y,A.z,A.w):Ke.set(A,$,ae,ne),_.scissor(Le.copy(Ke).multiplyScalar(me).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(A){_.setScissorTest(dt=A)},this.setOpaqueSort=function(A){ze=A},this.setTransparentSort=function(A){Oe=A},this.getClearColor=function(A){return A.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(A=!0,$=!0,ae=!0){let ne=0;if(A){let W=!1;if(te!==null){let ye=te.texture.format;W=d.has(ye)}if(W){let ye=te.texture.type,He=p.has(ye),Se=$e.getClearColor(),Ne=$e.getClearAlpha(),Ze=Se.r,rt=Se.g,Qe=Se.b;He?(E[0]=Ze,E[1]=rt,E[2]=Qe,E[3]=Ne,U.clearBufferuiv(U.COLOR,0,E)):(T[0]=Ze,T[1]=rt,T[2]=Qe,T[3]=Ne,U.clearBufferiv(U.COLOR,0,T))}else ne|=U.COLOR_BUFFER_BIT}$&&(ne|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ne|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&U.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),$e.dispose(),xe.dispose(),Ee.dispose(),z.dispose(),V.dispose(),ee.dispose(),I.dispose(),B.dispose(),ve.dispose(),de.dispose(),de.removeEventListener("sessionstart",st),de.removeEventListener("sessionend",Et),mt.stop()};function K(A){A.preventDefault(),ao("WebGLRenderer: Context Lost."),N=!0}function ce(){ao("WebGLRenderer: Context Restored."),N=!1;let A=G.autoReset,$=Ue.enabled,ae=Ue.autoUpdate,ne=Ue.needsUpdate,W=Ue.type;re(),G.autoReset=A,Ue.enabled=$,Ue.autoUpdate=ae,Ue.needsUpdate=ne,Ue.type=W}function Me(A){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Xe(A){let $=A.target;$.removeEventListener("dispose",Xe),nt($)}function nt(A){ut(A),z.remove(A)}function ut(A){let $=z.get(A).programs;$!==void 0&&($.forEach(function(ae){ve.releaseProgram(ae)}),A.isShaderMaterial&&ve.releaseShaderCache(A))}this.renderBufferDirect=function(A,$,ae,ne,W,ye){$===null&&($=Je);let He=W.isMesh&&W.matrixWorld.determinantAffine()<0,Se=ft(A,$,ae,ne,W);_.setMaterial(ne,He);let Ne=ae.index,Ze=1;if(ne.wireframe===!0){if(Ne=H.getWireframeAttribute(ae),Ne===void 0)return;Ze=2}let rt=ae.drawRange,Qe=ae.attributes.position,qe=rt.start*Ze,St=(rt.start+rt.count)*Ze;ye!==null&&(qe=Math.max(qe,ye.start*Ze),St=Math.min(St,(ye.start+ye.count)*Ze)),Ne!==null?(qe=Math.max(qe,0),St=Math.min(St,Ne.count)):Qe!=null&&(qe=Math.max(qe,0),St=Math.min(St,Qe.count));let zt=St-qe;if(zt<0||zt===1/0)return;I.setup(W,ne,Se,ae,Ne);let Ut,At=Ie;if(Ne!==null&&(Ut=Q.get(Ne),At=pe,At.setIndex(Ut)),W.isMesh)ne.wireframe===!0?(_.setLineWidth(ne.wireframeLinewidth*he()),At.setMode(U.LINES)):At.setMode(U.TRIANGLES);else if(W.isLine){let on=ne.linewidth;on===void 0&&(on=1),_.setLineWidth(on*he()),W.isLineSegments?At.setMode(U.LINES):W.isLineLoop?At.setMode(U.LINE_LOOP):At.setMode(U.LINE_STRIP)}else W.isPoints?At.setMode(U.POINTS):W.isSprite&&At.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))At.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let on=W._multiDrawStarts,at=W._multiDrawCounts,xn=W._multiDrawCount,Dt=Ne?Q.get(Ne).bytesPerElement:1,an=z.get(ne).currentProgram.getUniforms();for(let Wn=0;Wn<xn;Wn++)an.setValue(U,"_gl_DrawID",Wn),At.render(on[Wn]/Dt,at[Wn])}else if(W.isInstancedMesh)At.renderInstances(qe,zt,W.count);else if(ae.isInstancedBufferGeometry){let on=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,at=Math.min(ae.instanceCount,on);At.renderInstances(qe,zt,at)}else At.render(qe,zt)};function X(A,$,ae,ne){F!==null&&A.isNodeMaterial&&F.setObject(ne,A),fe===!0&&Ve.setState(A,ae,!1),A.transparent===!0&&A.side===fn&&A.forceSinglePass===!1?(A.side=vn,A.needsUpdate=!0,ci(A,$,ne),A.side=fs,A.needsUpdate=!0,ci(A,$,ne),A.side=fn):ci(A,$,ne)}this.compile=function(A,$,ae=null){ae===null&&(ae=A),F!==null&&F.renderStart(A,$,ae),M=Ee.get(ae),M.init($),x.push(M),ae.traverseVisible(function(W){W.isLight&&W.layers.test($.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),A!==ae&&A.traverseVisible(function(W){W.isLight&&W.layers.test($.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),_e=this.localClippingEnabled,fe=Ve.init(this.clippingPlanes,_e),fe===!0&&Ve.setGlobalState(this.clippingPlanes,$),F!==null&&Ue.render(M.state.shadowsArray,ae,$);let ne=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ye=W.material;if(ye)if(Array.isArray(ye))for(let He=0;He<ye.length;He++){let Se=ye[He];X(Se,ae,$,W),ne.add(Se)}else X(ye,ae,$,W),ne.add(ye)}),M=x.pop(),F!==null&&F.renderEnd(),ne},this.compileAsync=function(A,$,ae=null){let ne=this.compile(A,$,ae);return new Promise(W=>{function ye(){if(ne.forEach(function(He){let Ne=z.get(He).currentProgram;(Ne===void 0||Ne.isReady())&&ne.delete(He)}),ne.size===0){W(A);return}setTimeout(ye,10)}Ce.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let le=null;function ht(A){le&&le(A)}function st(){mt.stop()}function Et(){mt.start()}let mt=new mf;mt.setAnimationLoop(ht),typeof self<"u"&&mt.setContext(self),this.setAnimationLoop=function(A){le=A,de.setAnimationLoop(A),A===null?mt.stop():mt.start()},de.addEventListener("sessionstart",st),de.addEventListener("sessionend",Et),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(A,$);let ae=de.enabled===!0&&de.isPresenting===!0,ne=b!==null&&(te===null||ae)&&b.begin(P,te);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera($),$=de.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,$,te),M=Ee.get(A,x.length),M.init($),M.state.textureUnits=L.getTextureUnits(),x.push(M),be.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),ge.setFromProjectionMatrix(be,gi,$.reversedDepth),_e=this.localClippingEnabled,fe=Ve.init(this.clippingPlanes,_e),S=xe.get(A,w.length),S.init(),w.push(S),de.enabled===!0&&de.isPresenting===!0){let He=P.xr.getDepthSensingMesh();He!==null&&Gt(He,$,-1/0,P.sortObjects)}Gt(A,$,0,P.sortObjects),S.finish(),F!==null&&F.updateLights(M.state.lightsArray),P.sortObjects===!0&&S.sort(ze,Oe),Ge=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Ge&&$e.addToRenderList(S,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),fe===!0&&Ve.beginShadows();let W=M.state.shadowsArray;if(Ue.render(W,A,$),fe===!0&&Ve.endShadows(),(ne&&b.hasRenderPass())===!1){let He=S.opaque,Se=S.transmissive;if(M.setupLights(),$.isArrayCamera){let Ne=$.cameras;if(Se.length>0)for(let Ze=0,rt=Ne.length;Ze<rt;Ze++){let Qe=Ne[Ze];qt(He,Se,A,Qe)}Ge&&$e.render(A);for(let Ze=0,rt=Ne.length;Ze<rt;Ze++){let Qe=Ne[Ze];Jt(S,A,Qe,Qe.viewport)}}else Se.length>0&&qt(He,Se,A,$),Ge&&$e.render(A),Jt(S,A,$)}te!==null&&J===0&&(L.updateMultisampleRenderTarget(te),L.updateRenderTargetMipmap(te)),ne&&b.end(P),A.isScene===!0&&A.onAfterRender(P,A,$),I.resetDefaultState(),j=-1,ie=null,x.pop(),x.length>0?(M=x[x.length-1],L.setTextureUnits(M.state.textureUnits),fe===!0&&Ve.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,w.pop(),w.length>0?S=w[w.length-1]:S=null,F!==null&&F.renderEnd()};function Gt(A,$,ae,ne){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)ae=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLightProbeGrid)M.pushLightProbeGrid(A);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(ge)){ne&&tt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(be);let He=ee.update(A),Se=A.material;Se.visible&&S.push(A,He,Se,ae,tt.z,null,$)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(ge))){let He=ee.update(A),Se=A.material;if(ne&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),tt.copy(A.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),tt.copy(He.boundingSphere.center)),tt.applyMatrix4(A.matrixWorld).applyMatrix4(be)),Array.isArray(Se)){let Ne=He.groups;for(let Ze=0,rt=Ne.length;Ze<rt;Ze++){let Qe=Ne[Ze],qe=Se[Qe.materialIndex];qe&&qe.visible&&S.push(A,He,qe,ae,tt.z,Qe,$)}}else Se.visible&&S.push(A,He,Se,ae,tt.z,null,$)}}let ye=A.children;for(let He=0,Se=ye.length;He<Se;He++)Gt(ye[He],$,ae,ne)}function Jt(A,$,ae,ne){let{opaque:W,transmissive:ye,transparent:He}=A;M.setupLightsView(ae),fe===!0&&Ve.setGlobalState(P.clippingPlanes,ae),ne&&_.viewport(se.copy(ne)),W.length>0&&Vn(W,$,ae),ye.length>0&&Vn(ye,$,ae),He.length>0&&Vn(He,$,ae),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function qt(A,$,ae,ne){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ne.id]===void 0){let qe=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ne.id]=new un(1,1,{generateMipmaps:!0,type:qe?Pn:zn,minFilter:ri,samples:Math.max(4,C.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Lt.workingColorSpace})}let ye=M.state.transmissionRenderTarget[ne.id],He=ne.viewport||se;ye.setSize(He.z*P.transmissionResolutionScale,He.w*P.transmissionResolutionScale);let Se=P.getRenderTarget(),Ne=P.getActiveCubeFace(),Ze=P.getActiveMipmapLevel();P.setRenderTarget(ye),P.getClearColor(De),Ye=P.getClearAlpha(),Ye<1&&P.setClearColor(16777215,.5),P.clear(),Ge&&$e.render(ae);let rt=P.toneMapping;P.toneMapping=Mi;let Qe=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),M.setupLightsView(ne),fe===!0&&Ve.setGlobalState(P.clippingPlanes,ne),Vn(A,ae,ne),L.updateMultisampleRenderTarget(ye),L.updateRenderTargetMipmap(ye),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let St=0,zt=$.length;St<zt;St++){let Ut=$[St],{object:At,geometry:on,material:at,group:xn}=Ut;if(at.side===fn&&At.layers.test(ne.layers)){let Dt=at.side;at.side=vn,at.needsUpdate=!0,bi(At,ae,ne,on,at,xn),at.side=Dt,at.needsUpdate=!0,qe=!0}}qe===!0&&(L.updateMultisampleRenderTarget(ye),L.updateRenderTargetMipmap(ye))}P.setRenderTarget(Se,Ne,Ze),P.setClearColor(De,Ye),Qe!==void 0&&(ne.viewport=Qe),P.toneMapping=rt}function Vn(A,$,ae){let ne=$.isScene===!0?$.overrideMaterial:null;for(let W=0,ye=A.length;W<ye;W++){let He=A[W],{object:Se,geometry:Ne,group:Ze}=He,rt=He.material;rt.allowOverride===!0&&ne!==null&&(rt=ne),Se.layers.test(ae.layers)&&bi(Se,$,ae,Ne,rt,Ze)}}function bi(A,$,ae,ne,W,ye){F!==null&&W.isNodeMaterial&&F.setObject(A,W),A.onBeforeRender(P,$,ae,ne,W,ye),A.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(P,$,ae,ne,A,ye),W.transparent===!0&&W.side===fn&&W.forceSinglePass===!1?(W.side=vn,W.needsUpdate=!0,P.renderBufferDirect(ae,$,ne,W,A,ye),W.side=fs,W.needsUpdate=!0,P.renderBufferDirect(ae,$,ne,W,A,ye),W.side=fn):P.renderBufferDirect(ae,$,ne,W,A,ye),A.onAfterRender(P,$,ae,ne,W,ye)}function ci(A,$,ae){$.isScene!==!0&&($=Je);let ne=z.get(A),W=M.state.lights,ye=M.state.shadowsArray,He=W.state.version,Se=ve.getParameters(A,W.state,ye,$,ae,M.state.lightProbeGridArray),Ne=ve.getProgramCacheKey(Se),Ze=ne.programs;ne.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?$.environment:null,ne.fog=$.fog;let rt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ne.envMap=V.get(A.envMap||ne.environment,rt),ne.envMapRotation=ne.environment!==null&&A.envMap===null?$.environmentRotation:A.envMapRotation,Ze===void 0&&(A.addEventListener("dispose",Xe),Ze=new Map,ne.programs=Ze);let Qe=Ze.get(Ne);if(Qe!==void 0){if(ne.currentProgram===Qe&&ne.lightsStateVersion===He)return Te(A,Se),Qe}else Se.uniforms=ve.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,ae,Se),A.onBeforeCompile(Se,P),Qe=ve.acquireProgram(Se,Ne),Ze.set(Ne,Qe),ne.uniforms=Se.uniforms;let qe=ne.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(qe.clippingPlanes=Ve.uniform),Te(A,Se),ne.needsLights=$t(A),ne.lightsStateVersion=He,ne.needsLights&&(qe.ambientLightColor.value=W.state.ambient,qe.lightProbe.value=W.state.probe,qe.sunLights.value=W.state.sun,qe.sunLightShadows.value=W.state.sunShadow,qe.directionalLights.value=W.state.directional,qe.directionalLightShadows.value=W.state.directionalShadow,qe.spotLights.value=W.state.spot,qe.spotLightShadows.value=W.state.spotShadow,qe.rectAreaLights.value=W.state.rectArea,qe.ltc_1.value=W.state.rectAreaLTC1,qe.ltc_2.value=W.state.rectAreaLTC2,qe.pointLights.value=W.state.point,qe.pointLightShadows.value=W.state.pointShadow,qe.hemisphereLights.value=W.state.hemi,qe.sunShadowMatrix.value=W.state.sunShadowMatrix,qe.sunShadowCascade.value=W.state.sunShadowCascade,qe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,qe.spotLightMatrix.value=W.state.spotLightMatrix,qe.spotLightMap.value=W.state.spotLightMap,qe.pointShadowMatrix.value=W.state.pointShadowMatrix),ne.lightProbeGrid=M.state.lightProbeGridArray.length>0,ne.currentProgram=Qe,ne.uniformsList=null,Qe}function ts(A){if(A.uniformsList===null){let $=A.currentProgram.getUniforms();A.uniformsList=Lr.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function Te(A,$){let ae=z.get(A);ae.outputColorSpace=$.outputColorSpace,ae.batching=$.batching,ae.batchingColor=$.batchingColor,ae.instancing=$.instancing,ae.instancingColor=$.instancingColor,ae.instancingMorph=$.instancingMorph,ae.skinning=$.skinning,ae.morphTargets=$.morphTargets,ae.morphNormals=$.morphNormals,ae.morphColors=$.morphColors,ae.morphTargetsCount=$.morphTargetsCount,ae.numClippingPlanes=$.numClippingPlanes,ae.numIntersection=$.numClipIntersection,ae.vertexAlphas=$.vertexAlphas,ae.vertexTangents=$.vertexTangents,ae.toneMapping=$.toneMapping}function ke(A,$){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;y.setFromMatrixPosition($.matrixWorld);for(let ae=0,ne=A.length;ae<ne;ae++){let W=A[ae];if(W.texture!==null&&W.boundingBox.containsPoint(y))return W}return null}function ft(A,$,ae,ne,W){$.isScene!==!0&&($=Je),L.resetTextureUnits();let ye=$.fog,He=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?$.environment:null,Se=te===null?P.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Lt.workingColorSpace,Ne=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Ze=V.get(ne.envMap||He,Ne),rt=ne.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Qe=!!ae.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),qe=!!ae.morphAttributes.position,St=!!ae.morphAttributes.normal,zt=!!ae.morphAttributes.color,Ut=Mi;ne.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ut=P.toneMapping);let At=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,on=At!==void 0?At.length:0,at=z.get(ne),xn=M.state.lights;if(fe===!0&&(_e===!0||A!==ie)){let Vt=A===ie&&ne.id===j;Ve.setState(ne,A,Vt)}let Dt=!1;ne.version===at.__version?(at.needsLights&&at.lightsStateVersion!==xn.state.version||at.outputColorSpace!==Se||W.isBatchedMesh&&at.batching===!1||!W.isBatchedMesh&&at.batching===!0||W.isBatchedMesh&&at.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&at.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&at.instancing===!1||!W.isInstancedMesh&&at.instancing===!0||W.isSkinnedMesh&&at.skinning===!1||!W.isSkinnedMesh&&at.skinning===!0||W.isInstancedMesh&&at.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&at.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&at.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&at.instancingMorph===!1&&W.morphTexture!==null||at.envMap!==Ze||ne.fog===!0&&at.fog!==ye||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==Ve.numPlanes||at.numIntersection!==Ve.numIntersection)||at.vertexAlphas!==rt||at.vertexTangents!==Qe||at.morphTargets!==qe||at.morphNormals!==St||at.morphColors!==zt||at.toneMapping!==Ut||at.morphTargetsCount!==on||!!at.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(Dt=!0):(Dt=!0,at.__version=ne.version);let an=at.currentProgram;Dt===!0&&(an=ci(ne,$,W),F&&ne.isNodeMaterial&&F.onUpdateProgram(ne,an,at));let Wn=!1,ti=!1,zi=!1,Ht=an.getUniforms(),ln=at.uniforms;if(_.useProgram(an.program)&&(Wn=!0,ti=!0,zi=!0),ne.id!==j&&(j=ne.id,ti=!0),at.needsLights){let Vt=ke(M.state.lightProbeGridArray,W);at.lightProbeGrid!==Vt&&(at.lightProbeGrid=Vt,ti=!0)}if(Wn||ie!==A){_.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ht.setValue(U,"projectionMatrix",A.projectionMatrix),Ht.setValue(U,"viewMatrix",A.matrixWorldInverse);let wi=Ht.map.cameraPosition;wi!==void 0&&wi.setValue(U,Pe.setFromMatrixPosition(A.matrixWorld)),C.logarithmicDepthBuffer&&Ht.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Ht.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),ie!==A&&(ie=A,ti=!0,zi=!0)}if(at.needsLights&&(xn.state.sunShadowMap.length>0&&Ht.setValue(U,"sunShadowMap",xn.state.sunShadowMap,L),xn.state.directionalShadowMap.length>0&&Ht.setValue(U,"directionalShadowMap",xn.state.directionalShadowMap,L),xn.state.spotShadowMap.length>0&&Ht.setValue(U,"spotShadowMap",xn.state.spotShadowMap,L),xn.state.pointShadowMap.length>0&&Ht.setValue(U,"pointShadowMap",xn.state.pointShadowMap,L)),W.isSkinnedMesh){Ht.setOptional(U,W,"bindMatrix"),Ht.setOptional(U,W,"bindMatrixInverse");let Vt=W.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),Ht.setValue(U,"boneTexture",Vt.boneTexture,L))}W.isBatchedMesh&&(Ht.setOptional(U,W,"batchingTexture"),Ht.setValue(U,"batchingTexture",W._matricesTexture,L),Ht.setOptional(U,W,"batchingIdTexture"),Ht.setValue(U,"batchingIdTexture",W._indirectTexture,L),Ht.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&Ht.setValue(U,"batchingColorTexture",W._colorsTexture,L));let hi=ae.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&q.update(W,ae,an),(ti||at.receiveShadow!==W.receiveShadow)&&(at.receiveShadow=W.receiveShadow,Ht.setValue(U,"receiveShadow",W.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&$.environment!==null&&(ln.envMapIntensity.value=$.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=Ty()),ti){if(Ht.setValue(U,"toneMappingExposure",P.toneMappingExposure),at.needsLights&&yt(ln,zi),ye&&ne.fog===!0&&Be.refreshFogUniforms(ln,ye),Be.refreshMaterialUniforms(ln,ne,me,ue,M.state.transmissionRenderTarget[A.id]),at.needsLights&&at.lightProbeGrid){let Vt=at.lightProbeGrid;ln.probesSH.value=Vt.texture,ln.probesMin.value.copy(Vt.boundingBox.min),ln.probesMax.value.copy(Vt.boundingBox.max),ln.probesResolution.value.copy(Vt.resolution)}Lr.upload(U,ts(at),ln,L)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Lr.upload(U,ts(at),ln,L),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Ht.setValue(U,"center",W.center),Ht.setValue(U,"modelViewMatrix",W.modelViewMatrix),Ht.setValue(U,"normalMatrix",W.normalMatrix),Ht.setValue(U,"modelMatrix",W.matrixWorld),ne.uniformsGroups!==void 0){let Vt=ne.uniformsGroups;for(let wi=0,Xt=Vt.length;wi<Xt;wi++){let hn=Vt[wi];B.update(hn,an),B.bind(hn,an)}}return an}function yt(A,$){A.ambientLightColor.needsUpdate=$,A.lightProbe.needsUpdate=$,A.sunLights.needsUpdate=$,A.sunLightShadows.needsUpdate=$,A.directionalLights.needsUpdate=$,A.directionalLightShadows.needsUpdate=$,A.pointLights.needsUpdate=$,A.pointLightShadows.needsUpdate=$,A.spotLights.needsUpdate=$,A.spotLightShadows.needsUpdate=$,A.rectAreaLights.needsUpdate=$,A.hemisphereLights.needsUpdate=$}function $t(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(A,$,ae){let ne=z.get(A);ne.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),z.get(A.texture).__webglTexture=$,z.get(A.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ae,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,$){let ae=z.get(A);ae.__webglFramebuffer=$,ae.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(A,$=0,ae=0){te=A,Z=$,J=ae;let ne=null,W=!1,ye=!1;if(A){let Se=z.get(A);if(Se.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(U.FRAMEBUFFER,Se.__webglFramebuffer),se.copy(A.viewport),Le.copy(A.scissor),Fe=A.scissorTest,_.viewport(se),_.scissor(Le),_.setScissorTest(Fe),j=-1;return}else if(Se.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(Se.__hasExternalTextures)L.rebindTextures(A,z.get(A.texture).__webglTexture,z.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let rt=A.depthTexture;if(Se.__boundDepthTexture!==rt){if(rt!==null&&z.has(rt)&&(A.width!==rt.image.width||A.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}let Ne=A.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(ye=!0);let Ze=z.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ze[$])?ne=Ze[$][ae]:ne=Ze[$],W=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?ne=z.get(A).__webglMultisampledFramebuffer:Array.isArray(Ze)?ne=Ze[ae]:ne=Ze,se.copy(A.viewport),Le.copy(A.scissor),Fe=A.scissorTest}else se.copy(Ae).multiplyScalar(me).floor(),Le.copy(Ke).multiplyScalar(me).floor(),Fe=dt;if(ae!==0&&(ne=k),_.bindFramebuffer(U.FRAMEBUFFER,ne)&&_.drawBuffers(A,ne),_.viewport(se),_.scissor(Le),_.setScissorTest(Fe),W){let Se=z.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se.__webglTexture,ae)}else if(ye){let Se=$;for(let Ne=0;Ne<A.textures.length;Ne++){let Ze=z.get(A.textures[Ne]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ne,Ze.__webglTexture,ae,Se)}}else if(A!==null&&ae!==0){let Se=z.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Se.__webglTexture,ae)}j=-1};function Wt(A){let $=z.get(A);return($.__readFormat!==A.format||$.__readType!==A.type)&&($.__readFormat=A.format,$.__readType=A.type,$.__formatReadable=C.textureFormatReadable(A.format),$.__typeReadable=C.textureTypeReadable(A.type)),$}this.readRenderTargetPixels=function(A,$,ae,ne,W,ye,He,Se=0){if(!(A&&A.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=z.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Ne=Ne[He]),Ne){_.bindFramebuffer(U.FRAMEBUFFER,Ne);try{let Ze=A.textures[Se],rt=Ze.format,Qe=Ze.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Se);let qe=Wt(Ze);if(qe.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=A.width-ne&&ae>=0&&ae<=A.height-W&&U.readPixels($,ae,ne,W,We.convert(rt),We.convert(Qe),ye)}finally{let Ze=te!==null?z.get(te).__webglFramebuffer:null;_.bindFramebuffer(U.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(A,$,ae,ne,W,ye,He,Se=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=z.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Ne=Ne[He]),Ne)if($>=0&&$<=A.width-ne&&ae>=0&&ae<=A.height-W){_.bindFramebuffer(U.FRAMEBUFFER,Ne);let Ze=A.textures[Se],rt=Ze.format,Qe=Ze.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Se);let qe=Wt(Ze);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,St),U.bufferData(U.PIXEL_PACK_BUFFER,ye.byteLength,U.STREAM_READ),U.readPixels($,ae,ne,W,We.convert(rt),We.convert(Qe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let zt=te!==null?z.get(te).__webglFramebuffer:null;_.bindFramebuffer(U.FRAMEBUFFER,zt);let Ut=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Bd(U,Ut,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,St),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ye),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(St),U.deleteSync(Ut),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,$=null,ae=0){let ne=Math.pow(2,-ae),W=Math.floor(A.image.width*ne),ye=Math.floor(A.image.height*ne),He=$!==null?$.x:0,Se=$!==null?$.y:0;L.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,ae,0,0,He,Se,W,ye),_.unbindTexture()},this.copyTextureToTexture=function(A,$,ae=null,ne=null,W=0,ye=0){let He,Se,Ne,Ze,rt,Qe,qe,St,zt,Ut=A.isCompressedTexture?A.mipmaps[ye]:A.image;if(ae!==null)He=ae.max.x-ae.min.x,Se=ae.max.y-ae.min.y,Ne=ae.isBox3?ae.max.z-ae.min.z:1,Ze=ae.min.x,rt=ae.min.y,Qe=ae.isBox3?ae.min.z:0;else{let ln=Math.pow(2,-W);He=Math.floor(Ut.width*ln),Se=Math.floor(Ut.height*ln),A.isDataArrayTexture?Ne=Ut.depth:A.isData3DTexture?Ne=Math.floor(Ut.depth*ln):Ne=1,Ze=0,rt=0,Qe=0}ne!==null?(qe=ne.x,St=ne.y,zt=ne.z):(qe=0,St=0,zt=0);let At=We.convert($.format),on=We.convert($.type),at;$.isData3DTexture?(L.setTexture3D($,0),at=U.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(L.setTexture2DArray($,0),at=U.TEXTURE_2D_ARRAY):(L.setTexture2D($,0),at=U.TEXTURE_2D),_.activeTexture(U.TEXTURE0),_.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,$.flipY),_.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),_.pixelStorei(U.UNPACK_ALIGNMENT,$.unpackAlignment);let xn=_.getParameter(U.UNPACK_ROW_LENGTH),Dt=_.getParameter(U.UNPACK_IMAGE_HEIGHT),an=_.getParameter(U.UNPACK_SKIP_PIXELS),Wn=_.getParameter(U.UNPACK_SKIP_ROWS),ti=_.getParameter(U.UNPACK_SKIP_IMAGES);_.pixelStorei(U.UNPACK_ROW_LENGTH,Ut.width),_.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ut.height),_.pixelStorei(U.UNPACK_SKIP_PIXELS,Ze),_.pixelStorei(U.UNPACK_SKIP_ROWS,rt),_.pixelStorei(U.UNPACK_SKIP_IMAGES,Qe);let zi=A.isDataArrayTexture||A.isData3DTexture,Ht=$.isDataArrayTexture||$.isData3DTexture;if(A.isDepthTexture){let ln=z.get(A),hi=z.get($),Vt=z.get(ln.__renderTarget),wi=z.get(hi.__renderTarget);_.bindFramebuffer(U.READ_FRAMEBUFFER,Vt.__webglFramebuffer),_.bindFramebuffer(U.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let Xt=0;Xt<Ne;Xt++)zi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,z.get(A).__webglTexture,W,Qe+Xt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,z.get($).__webglTexture,ye,zt+Xt)),U.blitFramebuffer(Ze,rt,He,Se,qe,St,He,Se,U.DEPTH_BUFFER_BIT,U.NEAREST);_.bindFramebuffer(U.READ_FRAMEBUFFER,null),_.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||z.has(A)){let ln=z.get(A),hi=z.get($);_.bindFramebuffer(U.READ_FRAMEBUFFER,D),_.bindFramebuffer(U.DRAW_FRAMEBUFFER,O);for(let Vt=0;Vt<Ne;Vt++)zi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ln.__webglTexture,W,Qe+Vt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ln.__webglTexture,W),Ht?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,hi.__webglTexture,ye,zt+Vt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,hi.__webglTexture,ye),W!==0?U.blitFramebuffer(Ze,rt,He,Se,qe,St,He,Se,U.COLOR_BUFFER_BIT,U.NEAREST):Ht?U.copyTexSubImage3D(at,ye,qe,St,zt+Vt,Ze,rt,He,Se):U.copyTexSubImage2D(at,ye,qe,St,Ze,rt,He,Se);_.bindFramebuffer(U.READ_FRAMEBUFFER,null),_.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ht?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(at,ye,qe,St,zt,He,Se,Ne,At,on,Ut.data):$.isCompressedArrayTexture?U.compressedTexSubImage3D(at,ye,qe,St,zt,He,Se,Ne,At,Ut.data):U.texSubImage3D(at,ye,qe,St,zt,He,Se,Ne,At,on,Ut):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ye,qe,St,He,Se,At,on,Ut.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ye,qe,St,Ut.width,Ut.height,At,Ut.data):U.texSubImage2D(U.TEXTURE_2D,ye,qe,St,He,Se,At,on,Ut);_.pixelStorei(U.UNPACK_ROW_LENGTH,xn),_.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Dt),_.pixelStorei(U.UNPACK_SKIP_PIXELS,an),_.pixelStorei(U.UNPACK_SKIP_ROWS,Wn),_.pixelStorei(U.UNPACK_SKIP_IMAGES,ti),ye===0&&$.generateMipmaps&&U.generateMipmap(at),_.unbindTexture()},this.initRenderTarget=function(A){z.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),_.unbindTexture()},this.resetState=function(){Z=0,J=0,te=null,_.reset(),I.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}};var Ef={type:"change"},ou={type:"start"},bf={type:"end"},pc=new Ji,Sf=new Yn,Ay=Math.cos(70*jt.DEG2RAD),Sn=new R,kn=2*Math.PI,Zt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ru=1e-6,mc=class extends Do{constructor(e,t=null){super(e,t),this.state=Zt.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:us.ROTATE,MIDDLE:us.DOLLY,RIGHT:us.PAN},this.touches={ONE:ds.ROTATE,TWO:ds.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new sn,this._lastTargetPosition=new R,this._quat=new sn().setFromUnitVectors(e.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Bi,this._sphericalDelta=new Bi,this._scale=1,this._panOffset=new R,this._rotateStart=new we,this._rotateEnd=new we,this._rotateDelta=new we,this._panStart=new we,this._panEnd=new we,this._panDelta=new we,this._dollyStart=new we,this._dollyEnd=new we,this._dollyDelta=new we,this._dollyDirection=new R,this._mouse=new we,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Cy.bind(this),this._onPointerDown=Ry.bind(this),this._onPointerUp=Py.bind(this),this._onContextMenu=By.bind(this),this._onMouseWheel=Dy.bind(this),this._onKeyDown=Ny.bind(this),this._onTouchStart=Uy.bind(this),this._onTouchMove=Fy.bind(this),this._onMouseDown=Iy.bind(this),this._onMouseMove=Ly.bind(this),this._interceptControlDown=Hy.bind(this),this._interceptControlUp=Oy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Zt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let e=this.domElement.getRootNode();e.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),e.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ef),this.update(),this.state=Zt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Sn.copy(t).sub(this.target),Sn.applyQuaternion(this._quat),this._spherical.setFromVector3(Sn),this.autoRotate&&this.state===Zt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=kn:n>Math.PI&&(n-=kn),s<-Math.PI?s+=kn:s>Math.PI&&(s-=kn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Sn.setFromSpherical(this._spherical),Sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(Sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Sn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new R(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(pc.origin.copy(this.object.position),pc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(pc.direction))<Ay?this.object.lookAt(this.target):(Sf.setFromNormalAndCoplanarPoint(this.object.up,this.target),pc.intersectPlane(Sf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ru||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ru||this._lastTargetPosition.distanceToSquared(this.target)>ru?(this.dispatchEvent(Ef),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?kn/60*this.autoRotateSpeed*e:kn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Sn.setFromMatrixColumn(t,0),Sn.multiplyScalar(-e),this._panOffset.add(Sn)}_panUp(e,t){this.screenSpacePanning===!0?Sn.setFromMatrixColumn(t,1):(Sn.setFromMatrixColumn(t,0),Sn.crossVectors(this.object.up,Sn)),Sn.multiplyScalar(e),this._panOffset.add(Sn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Sn.copy(s).sub(this.target);let r=Sn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(kn*this._rotateDelta.x/t.clientHeight),this._rotateUp(kn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(kn*this._rotateDelta.x/t.clientHeight),this._rotateUp(kn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new we,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ry(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Cy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Py(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(bf),this.state=Zt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Iy(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case us.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Zt.DOLLY;break;case us.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Zt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Zt.ROTATE}break;case us.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Zt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Zt.PAN}break;default:this.state=Zt.NONE}this.state!==Zt.NONE&&this.dispatchEvent(ou)}function Ly(i){switch(this.state){case Zt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Zt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Zt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Dy(i){this.enabled===!1||this.enableZoom===!1||this.state!==Zt.NONE||(i.preventDefault(),this.dispatchEvent(ou),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(bf))}function Ny(i){this.enabled!==!1&&this._handleKeyDown(i)}function Uy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ds.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Zt.TOUCH_ROTATE;break;case ds.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Zt.TOUCH_PAN;break;default:this.state=Zt.NONE}break;case 2:switch(this.touches.TWO){case ds.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Zt.TOUCH_DOLLY_PAN;break;case ds.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Zt.TOUCH_DOLLY_ROTATE;break;default:this.state=Zt.NONE}break;default:this.state=Zt.NONE}this.state!==Zt.NONE&&this.dispatchEvent(ou)}function Fy(i){switch(this._trackPointer(i),this.state){case Zt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Zt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Zt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Zt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Zt.NONE}}function By(i){this.enabled!==!1&&i.preventDefault()}function Hy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Oy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ur={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Qn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Gy=new Fi(-1,1,1,-1,0,1),au=class extends Tt{constructor(){super(),this.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new bt([0,2,0,0,2,0],2))}},zy=new au,_s=class{constructor(e){this._mesh=new Y(zy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Gy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var gc=class extends Qn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ft?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ji.clone(e.uniforms),this.material=new Ft({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new _s(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var jo=class extends Qn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},_c=class extends Qn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var xc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new we);this._width=n.width,this._height=n.height,t=new un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gc(Ur),this.copyPass.material.blending=si,this.timer=new Io}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}jo!==void 0&&(o instanceof jo?n=!0:o instanceof _c&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new we);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Qo=class extends Qn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new oe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var wf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new oe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Fr=class i extends Qn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new we(e.x,e.y):new we(256,256),this.clearColor=new oe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new un(r,o,{type:Pn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new un(r,o,{type:Pn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new un(r,o,{type:Pn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=wf;this.highPassUniforms=ji.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ft({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new we(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ji.clone(Ur.uniforms),this.blendMaterial=new Ft({uniforms:this.copyUniforms,vertexShader:Ur.vertexShader,fragmentShader:Ur.fragmentShader,premultipliedAlpha:!0,blending:Bt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new oe,this._oldClearAlpha=1,this._basic=new It,this._fsQuad=new _s(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new we(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Ft({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new we(.5,.5)},direction:{value:new we(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Ft({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Fr.BlurDirectionX=new we(1,0);Fr.BlurDirectionY=new we(0,1);var ea={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var yc=class extends Qn{constructor(){super(),this.isOutputPass=!0,this.uniforms=ji.clone(ea.uniforms),this.material=new Er({name:ea.name,uniforms:this.uniforms,vertexShader:ea.vertexShader,fragmentShader:ea.fragmentShader}),this._fsQuad=new _s(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Lt.getTransfer(this._outputColorSpace)===kt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===No?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Uo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Us?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ho?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Bo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var vc=class extends xi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new lt;e.deleteAttribute("uv");let t=new et({side:vn}),n=new et,s=new gn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Y(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new dn(e,n,6),a=new tn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Y(e,Br(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Y(e,Br(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Y(e,Br(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new Y(e,Br(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new Y(e,Br(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let m=new Y(e,Br(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Br(i){return new Ao({color:0,emissive:16777215,emissiveIntensity:i})}var Gi={linear:i=>i,inQuad:i=>i*i,outQuad:i=>1-(1-i)*(1-i),outCubic:i=>1-Math.pow(1-i,3),inCubic:i=>i*i*i,inOutCubic:i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,inOutSine:i=>-(Math.cos(Math.PI*i)-1)/2,outBack:i=>1+2.70158*Math.pow(i-1,3)+1.70158*Math.pow(i-1,2),outElastic:i=>i===0||i===1?i:Math.pow(2,-10*i)*Math.sin((i*10-.75)*(2*Math.PI)/3)+1,outBounce:i=>i<.36363636363636365?7.5625*i*i:i<.7272727272727273?7.5625*(i-=.5454545454545454)*i+.75:i<.9090909090909091?7.5625*(i-=.8181818181818182)*i+.9375:7.5625*(i-=.9545454545454546)*i+.984375},Ec=new Set;function Os({from:i=0,to:e=1,duration:t=1,delay:n=0,ease:s=Gi.outCubic,onUpdate:r,onComplete:o}={}){let a,l=new Promise(h=>a=h),c={t:-n,from:i,to:e,duration:Math.max(1e-4,t),ease:s,onUpdate:r,onComplete:o,resolve:a};return Ec.add(c),{promise:l,stop:()=>Ec.delete(c)}}function Tf(i){for(let e of Ec){if(e.t+=i,e.t<0)continue;let t=Math.min(1,e.t/e.duration),n=e.from+(e.to-e.from)*e.ease(t);e.onUpdate&&e.onUpdate(n,t),t>=1&&(Ec.delete(e),e.onComplete&&e.onComplete(),e.resolve())}}var Sc=class{constructor(){this.map={}}on(e,t){var n;return((n=this.map)[e]||(n[e]=[])).push(t),()=>this.off(e,t)}off(e,t){this.map[e]=(this.map[e]||[]).filter(n=>n!==t)}emit(e,...t){(this.map[e]||[]).forEach(n=>n(...t))}};function Mc(i,e){let t=Math.imul(i|0,374761393)+Math.imul(e|0,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),t^=t>>>16,(t>>>0)/4294967296}function bc(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=Mc(t,n),c=Mc(t+1,n),h=Mc(t,n+1),f=Mc(t+1,n+1);return l+(c-l)*o+(h-l)*a+(l-c-h+f)*o*a}function wc(i,e,t=4){let n=0,s=.5,r=1,o=0;for(let a=0;a<t;a++)n+=s*bc(i*r,e*r),o+=s,s*=.5,r*=2.03;return n/o}function Si(i){return function(){let e=i+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Gs=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};var Af=(i,e,t)=>Math.min(t,Math.max(e,i)),xs=i=>i[Math.floor(Math.random()*i.length)];function Hr(i){let e=document.createElement("canvas"),t=e.getContext("2d"),n=Si(352);e.width=e.height=512;let s=(o,...a)=>{t.fillStyle=o,t.fillRect(...a)};if(i==="wood")for(let o=0;o<8;o++){let a=o*64,l=t.createLinearGradient(0,a,0,a+64);l.addColorStop(0,"#502812"),l.addColorStop(.15,"#bc7c4c"),l.addColorStop(.69,"#995832"),l.addColorStop(1,"#492818"),s(l,0,a,512,64);for(let c=0;c<180;c++){let h=n()*560-130,f=a+n()*63;t.strokeStyle=c%2?"#ffe7ae23":"#31160733",t.lineWidth=.25+n(),t.beginPath(),t.moveTo(h,f),t.bezierCurveTo(h+68,f+n()*4,h+121,f-2,h+190,f),t.stroke()}}else if(i==="plaid"){s("#85212b",0,0,512,512);for(let o=0;o<2;o++){for(let a=0;a<512;a+=128){s("#102626ae",a+6,0,45,512),s("#100c1199",a+18,0,16,512);for(let l of[3,55,67,91,95])s("#ffdda78e",a+l,0,2,512)}t.translate(512,0),t.rotate(Math.PI/2)}}else if(i==="score"){s("#ffe4ad",0,0,512,512);for(let o=0;o<4;o++){let a=58+o*119;for(let l=0;l<5;l++)s("#463125",36,a+l*11,440,2);for(let l=0;l<9;l++){let c=50+l*49,h=a+Math.floor(n()*9)*5.5;t.beginPath(),t.ellipse(c,h,8,5,-.3,0,Math.PI*2),t.fill(),s("#463125",c+5,h-32,3,32)}}}else if(i==="calendar"){s("#f1d6a3",0,0,512,512),t.textAlign="center",t.font="bold 36px Georgia",t.fillStyle="#753329",t.fillText("DECEMBER",256,51);for(let o=0;o<24;o++){let a=22+o%4*118,l=73+Math.floor(o/4)*70;s(["#a63331","#315042","#803635"][(o+Math.floor(o/4))%3],a,l,110,64),t.fillStyle="#ffefce",t.fillText(o+1,a+55,l+45)}}else{s("#813532",0,0,512,512);for(let o of[5,12,34,39,48])t.strokeStyle=o===34?"#253a37":"#e1bf88",t.lineWidth=o===34?12:3,t.strokeRect(o,o,512-o*2,512-o*2);for(let o=0;o<13;o++)for(let a=0;a<13;a++){let l=o*a===0||o===12||a===12;t.save(),t.translate(40+o*36,40+a*36),t.scale(l?.56:1,l?.56:1);for(let c=0;c<8;c++)t.rotate(Math.PI/4),s((o+a)%2?"#dbb784":"#203635",-2,4,4,12),s("#d69e62",-4,8,8,3);s("#e3c9a1",-3,-3,6,6),t.restore()}}if(i!=="calendar"){let o=t.getImageData(0,0,512,512);for(let a=0;a<o.data.length;a+=4){let l=(n()-.5)*37+a/4%2*5;for(let c=0;c<3;c++)o.data[a+c]+=l}t.putImageData(o,0,0)}let r=new Ni(e);return r.colorSpace=An,r.anisotropy=4,r.wrapS=r.wrapT=Zn,r}function Rf(){let i=[],e=new Tt;for(let t=0;t<16;t++){let n=s=>[Math.sin(s*Math.PI/8)*(s%2?.41:1),Math.cos(s*Math.PI/8)*(s%2?.41:1),0];i.push(0,0,.35,...n(t+1),...n(t),0,0,-.35,...n(t),...n(t+1))}return e.setAttribute("position",new bt(i,3)),e.computeVertexNormals(),e}var ta=new R;function li(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ta.copy(e),ta[n]=0,ta.normalize();let c=.5*o/(o+a),h=1-ta.angleTo(i)/l;return Math.sign(ta[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Tc=class i extends lt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new R,c=new R,h=new R(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,m=this.attributes.uv.array,g=f.length/6,v=new R,d=.5/o;for(let p=0,E=0;p<f.length;p+=3,E+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),m[E+0]=li(v,c,"z","y",r,n),m[E+1]=1-li(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),m[E+0]=1-li(v,c,"z","y",r,n),m[E+1]=1-li(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),m[E+0]=1-li(v,c,"x","z",r,e),m[E+1]=li(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),m[E+0]=1-li(v,c,"x","z",r,e),m[E+1]=1-li(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),m[E+0]=1-li(v,c,"x","y",r,e),m[E+1]=1-li(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),m[E+0]=li(v,c,"x","y",r,e),m[E+1]=1-li(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Qi(i,e,t,{srgb:n=!0}={}){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let o=new Ni(s);return n&&(o.colorSpace=An),o.anisotropy=4,o}var Cf={},ys=(i,e)=>Cf[i]||(Cf[i]=e()),bn=()=>ys("glow",()=>Qi(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,0.55)"),e.addColorStop(.45,"rgba(255,255,255,0.14)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)})),lu=()=>ys("sparkle",()=>Qi(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,30);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128),i.globalCompositeOperation="lighter";let t=(n,s,r)=>{i.save(),i.translate(64,64),i.rotate(n);let o=i.createLinearGradient(-s,0,s,0);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.5,"rgba(255,255,255,0.95)"),o.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=o,i.beginPath(),i.moveTo(-s,0),i.lineTo(0,-r),i.lineTo(s,0),i.lineTo(0,r),i.closePath(),i.fill(),i.restore()};t(0,62,3),t(Math.PI/2,62,3),t(Math.PI/4,34,1.5),t(-Math.PI/4,34,1.5)})),Pf=()=>ys("rays",()=>Qi(256,256,i=>{i.translate(128,128),i.globalCompositeOperation="lighter";for(let e=0;e<24;e++){let t=e/24*Math.PI*2+(Math.random()-.5)*.08,n=70+Math.random()*58*(e%2?.6:1);i.save(),i.rotate(t);let s=i.createLinearGradient(0,0,n,0);s.addColorStop(0,"rgba(255,255,255,0.7)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.beginPath(),i.moveTo(0,-2.5),i.lineTo(n,0),i.lineTo(0,2.5),i.fill(),i.restore()}}));function If(i,e,t){return ys(`gift-${i}-${e}-${t}`,()=>{let n=Qi(256,256,(s,r,o)=>{if(s.fillStyle=i,s.fillRect(0,0,r,o),s.fillStyle=e,s.strokeStyle=e,t==="stripes"){s.lineWidth=18;for(let l=-r;l<r*2;l+=52)s.beginPath(),s.moveTo(l,0),s.lineTo(l+o,o),s.stroke()}else if(t==="dots")for(let l=0;l<o;l+=32)for(let c=l/32%2?16:0;c<r+16;c+=32)s.beginPath(),s.arc(c,l,6,0,7),s.fill();else if(t==="stars")for(let l=20;l<o;l+=56)for(let c=l/56%2?48:20;c<r;c+=56)ky(s,c,l,11,5);else if(t==="plaid"){s.globalAlpha=.45,s.lineWidth=14;for(let l=16;l<r;l+=64)s.beginPath(),s.moveTo(l,0),s.lineTo(l,o),s.stroke(),s.beginPath(),s.moveTo(0,l),s.lineTo(r,l),s.stroke();s.globalAlpha=.7,s.lineWidth=3;for(let l=40;l<r;l+=64)s.beginPath(),s.moveTo(l,0),s.lineTo(l,o),s.stroke(),s.beginPath(),s.moveTo(0,l),s.lineTo(r,l),s.stroke()}else if(t==="flakes"){s.lineWidth=2.5,s.lineCap="round";for(let l=24;l<o;l+=64)for(let c=l/64%2?56:24;c<r;c+=64)Vy(s,c,l,13)}else if(t==="zigzag"){s.lineWidth=7,s.lineJoin="round";for(let l=20;l<o;l+=42){s.beginPath();for(let c=0;c<=r;c+=32)s.lineTo(c,l+(c/32%2?12:-2));s.stroke()}}let a=s.getImageData(0,0,r,o);for(let l=0;l<a.data.length;l+=4){let c=(Math.random()-.5)*10;a.data[l]+=c,a.data[l+1]+=c,a.data[l+2]+=c}s.putImageData(a,0,0)});return n.wrapS=n.wrapT=Zn,n})}function ky(i,e,t,n,s){i.beginPath();for(let r=0;r<s*2;r++){let o=r%2?n*.45:n,a=r/(s*2)*Math.PI*2-Math.PI/2;i.lineTo(e+Math.cos(a)*o,t+Math.sin(a)*o)}i.closePath(),i.fill()}function Vy(i,e,t,n){for(let s=0;s<6;s++){let r=s/6*Math.PI*2,o=e+Math.cos(r)*n,a=t+Math.sin(r)*n;i.beginPath(),i.moveTo(e,t),i.lineTo(o,a),i.stroke();let l=e+Math.cos(r)*n*.6,c=t+Math.sin(r)*n*.6;for(let h of[-1,1])i.beginPath(),i.moveTo(l,c),i.lineTo(l+Math.cos(r+h*.8)*n*.35,c+Math.sin(r+h*.8)*n*.35),i.stroke()}}var Or=()=>ys("candy",()=>{let i=Qi(64,64,(e,t,n)=>{e.fillStyle="#fbf6ef",e.fillRect(0,0,t,n),e.fillStyle="#d0202e";for(let s=-64;s<128;s+=32)e.beginPath(),e.moveTo(s,0),e.lineTo(s+14,0),e.lineTo(s+14+64,64),e.lineTo(s+64,64),e.fill();e.fillStyle="#2a8a4e";for(let s=-64;s<128;s+=32)e.beginPath(),e.moveTo(s+18,0),e.lineTo(s+21,0),e.lineTo(s+21+64,64),e.lineTo(s+18+64,64),e.fill()});return i.wrapS=i.wrapT=Zn,i}),Lf=()=>ys("moon",()=>Qi(512,512,(i,e)=>{let t=i.createRadialGradient(220,210,20,256,256,256);t.addColorStop(0,"#fffdf2"),t.addColorStop(.7,"#ece6d2"),t.addColorStop(1,"#cfc6ae"),i.fillStyle=t,i.fillRect(0,0,e,e);let n=Wy(7);for(let s=0;s<9;s++){let r=120+n()*280,o=120+n()*280,a=40+n()*70,l=i.createRadialGradient(r,o,0,r,o,a);l.addColorStop(0,"rgba(150,145,130,0.45)"),l.addColorStop(1,"rgba(150,145,130,0)"),i.fillStyle=l,i.fillRect(0,0,e,e)}for(let s=0;s<60;s++){let r=n()*e,o=n()*e,a=3+Math.pow(n(),2.5)*28;i.beginPath(),i.arc(r,o,a,0,7),i.fillStyle="rgba(120,115,100,0.22)",i.fill(),i.beginPath(),i.arc(r-a*.15,o-a*.15,a*.85,0,7),i.fillStyle="rgba(255,255,245,0.12)",i.fill()}}));function Wy(i){return function(){let e=i+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Gr(i="#6b3f26"){return ys("planks"+i,()=>{let e=Qi(256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s);for(let r=0;r<s;r+=32){t.fillStyle="rgba(0,0,0,0.35)",t.fillRect(0,r,n,3),t.fillStyle="rgba(255,255,255,0.06)",t.fillRect(0,r+3,n,2);for(let o=0;o<8;o++)t.fillStyle=`rgba(0,0,0,${.05+Math.random()*.08})`,t.fillRect(Math.random()*n,r+6+Math.random()*22,30+Math.random()*60,1.5);t.fillStyle="rgba(0,0,0,0.25)",t.fillRect(r/32%2*128+60,r,2,32)}});return e.wrapS=e.wrapT=Zn,e})}var Ac=()=>ys("shingle",()=>{let i=Qi(256,256,(e,t,n)=>{e.fillStyle="#5a1f22",e.fillRect(0,0,t,n);for(let s=0;s<n;s+=24)for(let r=s/24%2?-16:0;r<t;r+=32)e.fillStyle=`hsl(${355+Math.random()*8},${45+Math.random()*15}%,${22+Math.random()*8}%)`,e.beginPath(),e.moveTo(r+1,s),e.lineTo(r+31,s),e.lineTo(r+31,s+18),e.quadraticCurveTo(r+16,s+26,r+1,s+18),e.fill()});return i.wrapS=i.wrapT=Zn,i});function na(i,{bg:e="#7a1520",fg:t="#f6d58e",w:n=512,h:s=128,font:r="bold 64px Georgia, serif"}={}){return Qi(n,s,o=>{o.fillStyle=e,o.fillRect(0,0,n,s),o.strokeStyle=t,o.lineWidth=6,o.strokeRect(10,10,n-20,s-20),o.fillStyle=t,o.font=r,o.textAlign="center",o.textBaseline="middle",o.fillText(i,n/2,s/2+4)})}function zs(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Tt,c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m])}if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let m=i[u].index;for(let g=0;g<m.count;++g)f.push(m.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Df(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let m=[];for(let v=0;v<o[h].length;++v)m.push(o[h][v][u]);let g=Df(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Df(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Mt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,m=h.count;u<m;u++)for(let g=0;g<t;g++){let v=h.getComponent(u,g);a.setComponent(u+f,g,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Qt(i){let e=new Map;for(let t of i.children){if(!t.isMesh||t.isInstancedMesh||t.children.length||Array.isArray(t.material))continue;let n=[t.material.uuid,t.castShadow,t.receiveShadow,!!t.geometry.index].join("/");e.has(n)||e.set(n,[]),e.get(n).push(t)}for(let t of e.values()){if(t.length<2)continue;let n=t.map(a=>(a.updateMatrix(),a.geometry.clone().applyMatrix4(a.matrix))),s=zs(n);if(!s)continue;let r=t[0],o=new Y(s,r.material);o.castShadow=r.castShadow,o.receiveShadow=r.receiveShadow,i.remove(...t),i.add(o)}}function Nf(i,e){let t=new xi,n=new je,s=Si(452);t.environment=i.envMap,t.environmentIntensity=.13,t.add(n);let r=(I,B={})=>new et({color:I,...B}),o=I=>new It({color:I});function a(I,B,re){let de=Gr(I).clone();return de.repeat.set(B,re),de.needsUpdate=!0,r("white",{map:de,bumpMap:de,bumpScale:.016,roughness:.68})}let l=a("#955333",3,2),c=a("#b4784d",4,5),h=a("#69351e",1,1),f=Hr("wood");f.repeat.set(1.5,1.1),l.map=l.bumpMap=f;let u=r("#ffffff",{map:Hr("plaid"),roughness:1}),m=r("#492011"),g=r("#201419"),v=r("#ffdeb1"),d=r("#992039"),p=r("#125036"),E=r("#ffbe51",{metalness:.78,roughness:.29}),T=o(new oe(3,1.45,.32)),y=new lt,S=new pt(1,14,10);function M(I,B,re,de,K,ce=n){let Me=new Y(I,B);return Me.position.set(re,de,K),Me.castShadow=Me.receiveShadow=!B.isMeshBasicMaterial,ce.add(Me),Me}function w(I,B,re,de,K,ce,Me,Xe=n,nt=0){let ut=M(nt?new Tc(K,ce,Me,2,nt):y,I,B,re,de,Xe);return nt||ut.scale.set(K,ce,Me),ut}let x=(I,B,re,de,K,ce)=>{let Me=M(S,I,B,re,de,ce);return Me.scale.setScalar(K),Me},b=(I,B,re,de,K,ce,Me)=>M(new _t(K,K,ce,24),I,B,re,de,Me),P=(I,B,re)=>{let de=new je;return de.position.set(I,B,re),t.add(de),de},N=(I,B,re)=>(I.userData.action={label:B,run:re},I);function F(I,B,re,de,K,ce){let Me=new gn(I,B,ce,1.65);return Me.position.set(re,de,K),t.add(Me),Me}t.add(new Ls("#ffdeb9","#825c5c",.72));let k=F("#ffce87",14,0,3.65,.5,10);k.castShadow=!0,k.shadow.mapSize.set(512,512),k.shadow.normalBias=.025;let D=F("#8bbfff",5,0,2.6,-3.8,9);w(c,0,-.1,0,10,.2,10),w(l,0,4.6,0,10,.2,10),w(l,0,2.25,5,10,4.5,.15);for(let I=-4;I<=4;I+=2)w(m,I,2.25,4.87,.18,4.5,.17);function O(I,B,re,de){let K=P(I,0,B);K.rotation.y=re;let ce=de/2;for(let Me of[-1,1])w(l,Me*(5+ce)/2,2.25,0,5-ce,4.5,.18,K),w(h,Me*(ce+.05),2.29,.12,.19,3.58,.27,K),w(m,Me*4.78,2.25,.1,.21,4.5,.18,K);w(l,0,.32,0,de,.64,.18,K),w(l,0,4.25,0,de,.5,.18,K);for(let Me of[.15,4.17])w(m,0,Me,.14,10,.16,.26,K);w(h,0,.66,.19,de+.48,.16,.64,K),w(h,0,4,.13,de+.4,.14,.28,K);for(let Me of[-1,1])w(h,Me*de*.318,2.32,.05,.066,3.4,.11,K),w(h,0,2.32+Me*1.06,.05,de,.055,.11,K);Qt(K)}O(0,-5,0,3.45),O(5,0,-Math.PI/2,3.6),O(-5,0,Math.PI/2,3.6);for(let I=-4;I<=4;I+=2)w(m,0,4.31,I,10,.31,.21);let Z=r("#ffffff",{map:Hr("rug"),roughness:1});w(Z,0,.025,0,5.7,.045,5);for(let I of[-1,1])for(let B=-45;B<=45;B++)w(v,B*.061,.026,2.55*I,.021,.023,.13);let J=Rf(),te=r("#fff0b6",{emissive:new oe(1.65,.86,.24)}),j=new Ot(1,1,5),ie=[p,r("#344c24"),r("#27402a")];function se(I,B,re,de,K=n,ce=.25){let Me=M(j,ie[Math.floor(s()*3)],I,B,re,K);Me.scale.set(.06,ce,.065),Me.rotation.set(s()*1.15,0,de),Me.castShadow=!1}function Le(I,B,re,de,K){let ce=Math.floor(de*34);for(let Me=0;Me<ce;Me++){let Xe=Me/ce,nt=I+de*Xe,ut=B-K*Math.sin(Math.PI*Xe);se(nt,ut+s()*.12,re+s()*.13,1.8+s()*2),Me%4===0&&x(T,nt,ut+s()*.135,re+.155,.023),Me%15===0&&x(Me%2?d:E,nt,ut-.063,re+.11,.072)}}for(let I of[-3.9,-1.93,2.05])for(let B=0;B<3;B++)Le(-4.8+B*3.2,4.23,I,3.2,.27);for(let[I,B,re,de]of[[-1.74,3.42,-2,.31],[1.6,3.53,-2,.25],[-3.6,3.19,-.8,.32],[3.5,3.34,-.8,.31]])b(E,I,(4.26+B)/2,re,.008,4.26-B),M(J,te,I,B,re).scale.setScalar(de);Le(-1.86,4,-4.63,3.72,.31);for(let I of[-1,1])for(let B=0;B<56;B++){let re=3.96-B*.038;se(1.81*I,re,-4.58,2.5+s()*1.3),B%6===0&&x(T,1.81*I,re,-4.41,.022)}function Fe(I,B,re,de,K=n){b(E,I,B+.03,re,.097,.06,K),b(v,I,B+de/2,re,.052,de,K),x(T,I,B+de+.045,re,.035,K).scale.y=.086}for(let I of[-1,1])Fe(I*1.34,.74,-4.71,.32),Fe(I*1.11,.74,-4.71,.21);let De=N(P(3.27,0,-4.23),"壁炉 · 添柴或熄火",()=>{Ye=!Ye,i.audio.pop()}),Ye=!0;w(g,0,1,-.32,2.9,2,1,De);let ot=["#957258","#a58568","#856650","#695347","#b79a7d"].map(I=>r(I,{roughness:1,bumpMap:l.map,bumpScale:.035}));for(let I=0;I<18;I++){let B=I<6?[[-1.49,-.68],[.68,1.49]]:[[-1.49,1.49]];for(let[re,de]of B){let K=re;for(;K<de-.001;){let ce=.34+s()*.4,Me=de-K<ce+.24?de-K:ce;w(ot[Math.floor(s()*5)],K+Me/2,.14+I*.25,(I<8?.3:-.3)+s()*.05,Me,.25,.64,De,.048),K+=Me}}}w(m,0,2.05,.1,3.55,.21,1.26,De,.035),w(E,0,1.94,.6,3.44,.036,.12,De);for(let I=0;I<36;I++){let B=I*.09-1.58,re=2.16+.062*Math.cos(I*.41);x(p,B,re,.7,.115,De),x(I%4?T:d,B,re,.805,I%4?.022:.069,De)}for(let I of[-1,-.5,.5,1])w(I<0?u:d,I,1.67,.79,.21,.46,.12,De,.05).rotation.z=-.17,w(v,I+.04,1.88,.8,.25,.13,.15,De,.04),w(I<0?u:d,I-.095,1.45,.8,.34,.15,.15,De,.07);M(new Ct(.55,.12,10,40),p,0,3.14,.17,De);for(let I=0;I<32;I++){let B=I*Math.PI/16;x(I%3===0?d:I%3===1?E:T,.55*Math.sin(B),3.14+.55*Math.cos(B),.295,I%3===2?.03:.068,De)}for(let I=0;I<4;I++)b(m,0,.22+I*.08,.42,.105,1.3,De).rotation.z=1.42+I*.09;for(let I=0;I<84;I++){let B=I*Math.PI/42;se(.55*Math.sin(B),3.14+.55*Math.cos(B),.265,B+1.25,De,.19)}for(let I=0;I<12;I++)b(g,-.69+I*.125,.44,.92,.014,.62,De);for(let I of[.22,.71])w(g,0,I,.92,1.52,.032,.032,De);for(let I of[-1,1])Fe(I*1.35,2.15,.27,.47,De),Fe(I*1.1,2.15,.27,.33,De);Qt(De);let ue=[],me=F("#ff792a",7,3.27,.85,-3.02,5.4);for(let I=0;I<19;I++){let B=M(new Ot(.116,1,8),o(new oe(2.65,.24+s()*.77,.025)),(s()-.5)*1.25,.7,.39+s()*.2,De);ue.push(B)}let ze=new nn(new Kt({map:bn(),color:"#ff902c",depthWrite:!1,blending:Bt}));ze.position.set(0,.81,.76),ze.material.opacity=.44,ze.scale.set(2.6,2,1),De.add(ze);let Oe=[d,p,E,r("#274167"),v];for(let I of[-1]){let B=P(3.25*I,0,I===1?-4.53:4.53);I===-1&&(B.rotation.y=Math.PI);for(let re=0;re<=5;re++)w(h,0,.2+.68*re,0,2.56,.11,.76,B);for(let re of[-1,1])w(m,1.22*re,1.87,0,.12,3.53,.78,B);for(let re=0;re<5;re++)for(let de=0;de<14;de++){if(re===2)continue;let K=.31+s()*.25,ce=de*.16-1.04;w(Oe[Math.floor(s()*5)],ce,.26+.68*re+K/2,0,.145,K,.55,B),w(E,ce,.35+.68*re,.28,.137,.024,.02,B)}for(let re=-2;re<=2;re++){let de=re*.435,K=.24+s()*.16;w(m,de,1.62+K/2,0,.34,K,.3,B),M(new Ot(.31,.19,4),v,de,1.62+K+.09,0,B).rotation.y=.785;for(let ce of[-1,1])w(T,de+ce*.08,1.74,.158,.055,.095,.015,B)}Qt(B)}let Ae=N(P(-3.02,0,-2.92),"圣诞树 · 换一套灯色",()=>{Ke=(Ke+1)%3,i.audio.chime(880)}),Ke=0,dt=o("#ffdd74");for(let I=0;I<5;I++){let B=1.16-I*.18;M(new Ot(B,1.38,18),p,0,1.06+I*.5,0,Ae);for(let re=0;re<180;re++){let de=re*2.4,K=s()*.65,ce=B*(1-K/1.38),Me=M(j,ie[re%3],ce*Math.sin(de),.47+I*.5+K,ce*Math.cos(de),Ae);Me.rotation.set(2.48,de,0,"YXZ"),Me.scale.set(.087,.38,.09),re%7===0&&x(dt,(ce+.08)*Math.sin(de),.45+I*.5+K,(ce+.08)*Math.cos(de),.024,Ae)}for(let re=0;re<23;re++){let de=re*6.28/23+I;x(re%4?dt:re%8?d:E,(B+.06)*Math.cos(de),.49+I*.5+.046*Math.sin(de*4),(B+.06)*Math.sin(de),re%4?.031:.092,Ae)}}M(J,te,0,3.78,0,Ae).scale.setScalar(.27),Qt(Ae),[["💌","圣诞邮戳","把窗外的灯火和屋里的暖意，一起装进一张贺卡。","制作贺卡",()=>e.open("card")],["❄️","玻璃雪花球","看向窗外，摇一摇整个小镇的雪花。","摇一摇",e.snow],["🎵","小小唱片","给这间屋子选一首圣诞曲。","点一首歌",e.music],["🌟","星光开关","看看窗外的圣诞树，换一组彩灯。","切换灯光",e.lights],["📮","北极信纸","写下一个心愿，让它在夜空中闪烁。","写下愿望",()=>e.open("wish")]].forEach(([I,B,re,de,K],ce)=>{let Me=.29+s()*.36,Xe=N(P(-3.92+ce*.46,.05,-1.81-.36*Math.abs(ce-2)/2),"拆开礼物 · "+B,()=>{i.audio.pop(),i.events.emit("gift-open",{icon:I,title:B,text:re,label:de,run:K})});w([d,v,p,u,d][ce],0,Me/2,0,.43,Me,.41,Xe);let nt=ce===1?d:E;w(nt,0,Me/2,0,.065,Me+.012,.423,Xe),w(nt,0,Me/2,0,.443,Me+.012,.062,Xe);for(let ut of[-1,1])M(new Ct(.07,.017,6,12),nt,ut*.067,Me+.074,0,Xe).rotation.y=.32});let fe=P(-3,.06,-2.8),_e=[],be=!0,Pe=0;N(fe,"玩具火车 · 停靠或发车",()=>{be=!be,i.audio.chime(be?784:523)});for(let I of[1.45,1.59]){let B=M(new Ct(I,.017,6,72),g,0,.028,0,fe);B.rotation.x=Math.PI/2,B.scale.y=1.16}for(let I=0;I<66;I++){let B=I*Math.PI/33;w(m,1.52*Math.sin(B),.01,1.76*Math.cos(B),.052,.03,.29,fe).rotation.y=B}Qt(fe);for(let I=0;I<3;I++){let B=new je;fe.add(B),_e.push(B),w(g,0,.084,0,.43,.07,.19,B),w(I===1?p:d,0,.184,0,.38,.16,.16,B),w(E,0,.27,0,.43,.031,.19,B);for(let re of[-1,1])for(let de of[-1,1])b(g,re*.132,.07,de*.104,.055,.027,B).rotation.x=Math.PI/2,w(T,re*.091,.2,de*.082,.114,.067,.008,B);I||(b(g,.124,.33,0,.048,.12,B),x(T,.21,.16,0,.041,B)),Qt(B)}let tt=N(P(-4.66,2.44,-2.6),"打开降临节日历",()=>e.open("advent"));tt.rotation.y=1.13,w(r("white",{map:Hr("calendar")}),0,0,0,.94,1.33,.045,tt),w(E,0,.7,0,1.05,.05,.067,tt);let Je=N(P(-.03,.63,-.09),"火漆信封 · 许个愿",()=>e.open("wish"));Je.rotation.y=-.23,w(v,0,0,0,.4,.016,.26,Je),b(d,0,.025,0,.049,.022,Je);let Ge=N(P(.54,.63,-.88),"水晶球 · 看窗外飘雪",e.snow);b(E,0,.05,0,.145,.1,Ge),M(new Ot(.1,.23,10),p,0,.22,0,Ge),x(r("#d3eeff",{roughness:.15,transparent:!0,opacity:.28}),0,.25,0,.2,Ge);for(let I=0;I<20;I++)x(v,s()*.21-.105,.15+s()*.22,s()*.23-.115,.01,Ge);let he=r("#812338",{roughness:.98});w(he,3.87,.54,-.65,1.38,.62,2.6,n,.19),w(he,4.47,1.07,-.65,.48,1.14,2.6,n,.22);for(let I of[-1,1])w(he,3.83,.91,-.65+I*1.15,1.42,.55,.37,n,.15),w(I===1?v:u,4.06,1.15,-.65+I*.71,.34,.65,.69,n,.15).rotation.z=.22;let U=F("#ffba66",4.8,3.66,1.82,.93,4.4);b(E,3.66,1,.93,.043,2),b(E,3.66,.11,.93,.34,.12),N(M(new _t(.29,.48,.58,20),o("#ffcc78"),3.66,2.04,.93,t),"阅读灯 · 开关",()=>{U.visible=!U.visible,Re.material.color.set(U.visible?"#ffcc78":"#735343"),i.audio.uiTick()});let Re=t.children.at(-1);b(h,0,.55,-.6,.91,.12);for(let I of[-1,1])for(let B of[-1,1])b(m,.47*I,.28,-.6+.44*B,.066,.56);let Ce=N(P(-.35,.61,-.48),"热可可 · 暖暖手",()=>{i.audio.pop(),e.say(ve.visible?"薄荷可可还冒着热气。":"向左转，去热可可吧加一点薄荷糖吧。")});b(d,0,.14,0,.14,.28,Ce),b(m,0,.282,0,.124,.008,Ce),M(new Ct(.09,.024,8,16),d,-.14,.15,0,Ce);for(let I=0;I<3;I++)x(v,I*.061-.06,.294,0,.038,Ce);b(v,.28,.636,-.66,.28,.038);for(let I=0;I<4;I++)b(E,.28+.1*Math.cos(I*1.57),.67+I*.024,-.66+.1*Math.sin(I*1.57),.109,.044);let C=N(P(-3.9,0,.62),"留声机 · 选曲",e.music);w(h,0,.6,0,1.25,1.2,1.14,C),b(g,0,1.24,0,.49,.045,C),b(E,0,1.27,0,.16,.025,C),b(E,-.43,1.57,-.34,.065,.64,C);let _=M(new _t(.54,.08,.83,14,1,!0),E,-.16,2.12,-.19,C);_.rotation.z=-.83,_.rotation.x=.6,E.side=fn;let G=[];w(h,3.14,1,4.27,2.84,2,1),w(m,3.14,2.04,4.27,2.95,.1,1.12),w(E,3.14,1.25,3.76,2.8,.045,.05),w(m,3.14,.89,3.57,2.86,.11,.52);for(let I of[2,4.28])w(h,I,.44,3.57,.13,.88,.18);let z=r("#ffffff",{map:Hr("score")});for(let I of[2.91,3.37]){let B=w(z,I,1.58,3.73,.45,.51,.038,t);B.rotation.y=I<3?.11:-.11,N(B,"琴谱 · 挑一首圣诞曲",e.music)}for(let I of[2.12,4.16])Fe(I,2.09,4.08,.34),Fe(I+.18,2.09,4.08,.22);let L=P(3.15,2.99,4.55);for(let I=0;I<90;I++){let B=I*Math.PI/45;se(.62*Math.cos(B),.62*Math.sin(B),0,2.2-B,L),I%6===0&&x(I%4?d:T,.6*Math.cos(B),.6*Math.sin(B),-.13,.04,L)}Qt(L);for(let I=0;I<8;I++){let B=w(v,1.93+I*.34,1,3.62,.325,.09,.6,t,.02);if(N(B,"钢琴 · "+["Do","Re","Mi","Fa","Sol","La","Si","Do"][I],()=>{i.audio.chime([523,587,659,698,784,880,988,1047][I]),B.position.y=.93}),G.push(B),[0,1,3,4,5].includes(I)){let re=w(g,2.1+I*.34,1.087,3.64,.167,.085,.33,t,.012),de=523.25*2**([1,3,0,6,8,10][I]/12);N(re,"钢琴 · 升半音",()=>i.audio.chime(de))}}w(h,0,1.46,4.79,2.2,3,.2);let V=N(P(0,0,0),"推门回到广场",e.exit);w(r("#7b2430"),0,1.41,4.64,1.93,2.8,.13,V);for(let I of[-.41,.41])for(let B of[.59,1.42])w(d,I,B,4.56,.7,.7,.05,V,.024);w(E,-.79,1.18,4.5,.15,.35,.05,V),x(E,-.79,1.18,4.415,.085,V),w(new It({map:na("EXIT",{w:256,h:128})}),0,2.14,4.55,.85,.36,.02,V).rotation.y=Math.PI;for(let I=0;I<65;I++){let B=I*Math.PI*2/65;se(.58*Math.cos(B),2.14+.56*Math.sin(B),4.45,2.2-B,V,.24),I%6===0&&x(I%4?d:E,.55*Math.cos(B),2.14+.56*Math.sin(B),4.33,.055,V)}Qt(V);let Q=P(-4.49,0,2.86);Q.rotation.y=Math.PI/2,w(h,0,.53,0,2,1.06,.78,Q),w(m,0,1.09,0,2.18,.11,.96,Q);for(let I of[.23,.55,.87])for(let B of[-1,1])w(h,B*.49,I,.405,.93,.285,.066,Q),x(E,B*.49,I,.49,.05,Q);for(let I of[1.94,2.65]){w(m,0,I,-.13,2.1,.09,.51,Q);for(let B=-2;B<=2;B++)b(B%2?v:d,B*.37,I+.16,-.09,.102,.232,Q),M(new Ct(.074,.017,6,14),B%2?v:d,B*.37+.11,I+.17,-.09,Q)}w(new It({map:na("HOT COCOA",{w:512,h:128})}),0,3.13,-.26,1.64,.42,.04,Q);let H=["点铜壶倒入热可可","点中间的棉花糖罐","点右边的拐杖糖"],ee=0,ve=P(-.39,.659,-.24);ve.visible=!1;for(let I=0;I<10;I++)b(I%2?d:v,0,.015+I*.035,0,.021,.036,ve);M(new Ct(.055,.021,6,16,Math.PI),v,.055,.347,0,ve);function Be(I){if(I!==ee){e.say(H[ee]);return}i.audio.chime([523,659,784][ee]),ee=(ee+1)%3,ee?e.say(H[ee]):(ve.visible=!0,e.lights(),e.say("薄荷可可做好了！茶桌上多了一根糖，窗外也换了灯色。"))}let xe=N(new je,H[0],()=>Be(0));Q.add(xe),x(E,-.62,1.36,.05,.225,xe),b(E,-.62,1.57,.05,.121,.06,xe),M(new Ct(.17,.023,8,24),g,-.62,1.55,.05,xe),b(E,-.41,1.43,.05,.057,.34,xe).rotation.z=-.67;let Ee=N(new je,H[1],()=>Be(1));Q.add(Ee),b(r("#cce5ff",{transparent:!0,opacity:.27}),0,1.35,0,.183,.41,Ee),b(E,0,1.57,0,.184,.044,Ee);for(let I=0;I<34;I++)b(v,s()*.21-.105,1.21+s()*.28,s()*.21-.105,.054,.097,Ee).rotation.z=s();let Ve=N(new je,H[2],()=>Be(2));Q.add(Ve),b(d,.61,1.3,0,.138,.31,Ve);for(let I=-1;I<=1;I++){for(let B=0;B<9;B++)b(B%2?d:v,.61+I*.082,1.46+B*.036,I*.056,.024,.037,Ve);M(new Ct(.058,.023,6,16,Math.PI),v,.668+I*.082,1.75,I*.056,Ve)}N(Q,"热可可吧 · 点击查看配方",()=>e.say(H[ee]));for(let I=0;I<50;I++){let B=I*.042-1.03,re=3.71-.19*Math.cos(B*1.58);se(B,re,.095,2.6+s(),Q),I%4===0&&x(T,B,re,.26,.028,Q)}for(let I=0;I<2;I++)Fe(.84-I*.16,1.15,.27,.2+I*.12,Q);Qt(Q),Qt(n);let Ue=new R,$e=new Set,q=0,Ie=0;function pe(){Ue.set(0,1.58,3.34),q=0,Ie=.035,$e.clear()}function We(I){let B=Number($e.has("w"))-Number($e.has("s")),re=Number($e.has("d"))-Number($e.has("a")),de=Ue.x+(re*Math.cos(q)-B*Math.sin(q))*I*2.45,K=Ue.z-(re*Math.sin(q)+B*Math.cos(q))*I*2.45,ce=(Me,Xe)=>Math.abs(Me)<4.35&&Math.abs(Xe)<4.05&&!(Xe<-3.15||Me<-3&&Xe<1.5&&Xe>-.3||Me<-1.32&&Xe<-1.01||Me>2.92&&Xe<1.47&&Xe>-2.29||Me>1.45&&Xe>3||Me<-3.8&&Xe>1.6||Me<-1.7&&Xe>3.61||Math.hypot(Me,Xe+.6)<1.06);ce(de,Ue.z)&&(Ue.x=de),ce(Ue.x,K)&&(Ue.z=K),i.camera.position.copy(Ue),i.camera.rotation.set(Ie,q,0,"YXZ"),i.camera.updateMatrixWorld()}return{scene:t,offset:new R(0,1.24,18),held:$e,reset:pe,look(I,B){let re=Math.max(.004,3.8/innerWidth);q-=I*re,Ie=jt.clamp(Ie-B*re,-1.19,1.15)},pick(I){let B=I.intersectObjects(t.children,!0)[0]?.object;for(;B&&!B.userData.action;)B=B.parent;return B?.userData.action},update(I,B){We(I),D.color.setRGB(.29+.71*i.light.day+.6*i.light.gold,.55+.36*i.light.day,1-.56*i.light.gold),D.intensity=5+i.light.day*21+i.light.gold*10,be&&(Pe+=I*.59),_e.forEach((re,de)=>{let K=Pe-de*.316;re.position.set(1.52*Math.sin(K),.018,1.76*Math.cos(K)),re.rotation.y=Math.atan2(1.76*Math.sin(K),1.52*Math.cos(K))}),me.intensity=Ye?5.4+.6*Math.sin(B*9)+.35*Math.cos(B*17):0,ze.visible=Ye,ue.forEach((re,de)=>{re.visible=Ye,re.scale.y=.56+.28*Math.sin(de*87+B*5)+.13*Math.cos(B*9+de),re.position.y=.49+re.scale.y*.46,re.rotation.z=.19*Math.sin(de+B*7)}),dt.color.setRGB(...[[3,1.24,.26],[.38,1.9,2.8],[3,.29,.39]][Ke]),G.forEach(re=>re.position.y+=(1-re.position.y)*Math.min(1,I*9))}}}var Xy={C:0,D:2,E:4,F:5,G:7,A:9,B:11};function ei(i,e=0){let t=/^([A-G])([#b]?)(-?\d)$/.exec(i),n=Xy[t[1]]+(t[2]==="#"?1:t[2]==="b"?-1:0),s=(+t[3]+1)*12+n+e;return 440*Math.pow(2,(s-69)/12)}var qy={C:["C3","E3","G3"],F:["F3","A3","C4"],G:["G3","B3","D4"],G7:["G3","B3","F4"],D7:["D3","F#3","C4"],Dm:["D3","F3","A3"],Am:["A3","C4","E4"],Bb:["Bb2","D3","F3"],C7:["C3","E3","Bb3"]},ks=[{name:"Jingle Bells · 铃儿响叮当",bpm:168,beatsPerBar:4,transpose:12,sleigh:!0,melody:`G3:1 E4:1 D4:1 C4:1 G3:3 G3:.5 G3:.5 G3:1 E4:1 D4:1 C4:1 A3:4 A3:1 F4:1 E4:1 D4:1 B3:4 G4:1 G4:1 F4:1 D4:1 E4:4
      G3:1 E4:1 D4:1 C4:1 G3:4 G3:1 E4:1 D4:1 C4:1 A3:3 A3:1 A3:1 F4:1 E4:1 D4:1 G4:1 G4:1 G4:1 G4:1 A4:1 G4:1 F4:1 D4:1 C4:2 G4:2
      E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 E4:1 D4:1 D4:1 E4:1 D4:2 G4:2
      E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 G4:1 G4:1 F4:1 D4:1 C4:4`,chords:"C C C F F G G C C C C F F G G7 C C C C C F C D7 G7 C C C C F C G7 C"},{name:"We Wish You a Merry Christmas",bpm:152,beatsPerBar:3,transpose:12,pickup:1,melody:`C4:1 F4:1 F4:.5 G4:.5 F4:.5 E4:.5 D4:1 D4:1 D4:1 G4:1 G4:.5 A4:.5 G4:.5 F4:.5 E4:1 C4:1 C4:1
      A4:1 A4:.5 Bb4:.5 A4:.5 G4:.5 F4:1 D4:1 C4:.5 C4:.5 D4:1 G4:1 E4:1 F4:2 C4:1
      F4:1 F4:1 F4:1 E4:2 E4:1 F4:1 E4:1 D4:1 C4:2 G4:1 A4:1 G4:1 F4:1 C5:1 C4:1 C4:.5 C4:.5 D4:1 G4:1 E4:1 F4:3`,chords:"F Bb G7 C Dm Bb C7 F F C Dm C F F C7 F"},{name:"Silent Night · 平安夜",bpm:168,beatsPerBar:6,transpose:12,gentle:!0,melody:`G4:3 A4:1 G4:2 E4:6 G4:3 A4:1 G4:2 E4:6 D5:4 D5:2 B4:6 C5:4 C5:2 G4:6
      A4:4 A4:2 C5:3 B4:1 A4:2 G4:3 A4:1 G4:2 E4:6 A4:4 A4:2 C5:3 B4:1 A4:2 G4:3 A4:1 G4:2 E4:6
      D5:4 D5:2 F5:3 D5:1 B4:2 C5:6 E5:6 C5:3 G4:1 E4:2 G4:3 F4:1 D4:2 C4:12`,chords:"C C C C G G C C F F C C F F C C G G C C C G7 C C"},{name:"Deck the Halls · 装饰大厅",bpm:150,beatsPerBar:4,transpose:12,melody:`C5:1.5 Bb4:.5 A4:1 G4:1 F4:1 G4:1 A4:1 F4:1 G4:.5 A4:.5 Bb4:.5 G4:.5 A4:1.5 G4:.5 F4:1 E4:1 F4:2
      C5:1.5 Bb4:.5 A4:1 G4:1 F4:1 G4:1 A4:1 F4:1 G4:.5 A4:.5 Bb4:.5 G4:.5 A4:1.5 G4:.5 F4:1 E4:1 F4:2
      G4:1.5 A4:.5 Bb4:1 G4:1 A4:1.5 Bb4:.5 C5:1 G4:1 A4:.5 B4:.5 C5:1 D5:.5 E5:.5 F5:1 E5:1 D5:1 C5:2
      C5:1.5 Bb4:.5 A4:1 G4:1 F4:1 G4:1 A4:1 F4:1 D5:.5 D5:.5 D5:.5 D5:.5 C5:1.5 Bb4:.5 A4:1 G4:1 F4:2`,chords:"F F C F F F C F C F G7 C F F Bb F"},{name:"Joy to the World · 普世欢腾",bpm:142,beatsPerBar:4,transpose:12,melody:"C5:2 B4:1.5 A4:.5 G4:3 F4:1 E4:2 D4:2 C4:4 G4:2 A4:2 A4:2 B4:2 B4:2 C5:2 C5:4 C5:1 C5:1 B4:1 A4:1 G4:1 G4:.5 F4:.5 E4:1 C5:1 C5:1 B4:1 A4:1 G4:1 G4:.5 F4:.5 E4:1 E4:1 E4:1 E4:1 E4:.5 F4:.5 G4:3 F4:.5 E4:.5 D4:1 D4:1 D4:1 D4:.5 E4:.5 F4:3 E4:.5 D4:.5 C4:1 C5:2 A4:1 G4:1 F4:1 E4:2 D4:2 C4:4",chords:"C G C C F G G C C C C C C G G C F C G C"},{name:"O Christmas Tree · 圣诞树",bpm:108,beatsPerBar:3,transpose:12,gentle:!0,pickup:1,melody:"G3:1 C4:1.5 C4:.5 C4:1 D4:1.5 E4:.5 E4:1 E4:1.5 D4:.5 E4:1 F4:1 B3:1 D4:1 C4:2 G3:1 C4:1.5 C4:.5 C4:1 D4:1.5 E4:.5 E4:1 E4:1.5 D4:.5 E4:1 F4:1 B3:1 D4:1 C4:2 G4:1 G4:1 E4:1 A4:1 G4:1.5 G4:.5 F4:1 F4:1 D4:1 G4:1 F4:1.5 F4:.5 E4:1 E4:1 C4:1 G3:1 C4:1.5 C4:.5 C4:1 D4:1.5 E4:.5 E4:1 E4:1.5 D4:.5 E4:1 F4:1 B3:1 D4:1 C4:3",chords:"C C C G7 C C C C G7 C C C G7 G7 C C C C G7 C"},{name:"The First Noel · 圣诞佳音",bpm:116,beatsPerBar:3,transpose:12,gentle:!0,pickup:1,melody:"E4:.5 D4:.5 C4:1.5 D4:.5 E4:1 F4:1 G4:2 A4:.5 B4:.5 C5:1 B4:1 A4:1 G4:2 A4:.5 B4:.5 C5:1 B4:1 A4:1 G4:1 A4:1 B4:1 C5:1 G4:1 F4:1 E4:2 E4:.5 D4:.5 C4:1.5 D4:.5 E4:1 F4:1 G4:2 A4:.5 B4:.5 C5:1 B4:1 A4:1 G4:2 A4:.5 B4:.5 C5:1 B4:1 A4:1 G4:1 A4:1 B4:1 C5:1 G4:1 F4:1 E4:2",chords:"C C F G C G C C C C F G C G C C"},{name:"Up on the Housetop · 屋顶上的圣诞老人",bpm:144,beatsPerBar:4,transpose:12,sleigh:!0,melody:"G4:1 G4:.5 G4:.5 A4:1 G4:1 E4:1 C4:1 E4:2 G4:1 G4:.5 G4:.5 A4:1 G4:1 D4:1 G4:1 F4:2 G4:1 G4:.5 G4:.5 A4:1 G4:1 E4:1 C4:1 E4:2 G4:1 G4:.5 G4:.5 A4:1 G4:1 D4:1 G4:1 C4:2 F4:1 F4:1 F4:2 E4:1 E4:.5 E4:.5 E4:2 D4:1 D4:1 D4:2 C4:1 E4:.5 G4:.5 C5:2 G4:1 G4:.5 G4:.5 A4:1 G4:1 E4:1 C4:1 E4:2 G4:1 G4:.5 G4:.5 A4:1 G4:1 D4:1 G4:1 C4:2",chords:"C C C G C C G C F C G C C C G C"}];function Yy(i){return i.trim().split(/\s+/).map(e=>{let[t,n]=e.split(":");return{note:t==="R"?null:t,beats:parseFloat(n)}})}var Rc=class{constructor(){this.ctx=null,this.volume=.7,this.playing=!1,this.songIndex=0,this.noteQueue=[],this.onSongChange=null}init(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.volume;let n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=3,n.attack.value=.005,n.release.value=.2,this.master.connect(n),n.connect(t.destination),this.reverb=t.createConvolver(),this.reverb.buffer=this._impulse(3.2,2.6);let s=t.createGain();s.gain.value=.9,this.reverb.connect(s),s.connect(this.master),this.musicBus=t.createGain(),this.musicBus.gain.value=.9,this.sfxBus=t.createGain(),this.sfxBus.gain.value=1;for(let[l,c]of[[this.musicBus,.32],[this.sfxBus,.28]]){l.connect(this.master);let h=t.createGain();h.gain.value=c,l.connect(h),h.connect(this.reverb)}this.analyser=t.createAnalyser(),this.analyser.fftSize=64,this.analyser.smoothingTimeConstant=.75,this.musicBus.connect(this.analyser);let r=l=>{let c=t.createStereoPanner();return c.pan.value=l,c.connect(this.musicBus),c};this.plucks=r(-.32),this.soundboard=r(.24),this.freqData=new Uint8Array(this.analyser.frequencyBinCount);let o=t.sampleRate;this.noise=t.createBuffer(1,o,t.sampleRate);let a=this.noise.getChannelData(0);for(let l=0;l<o;l++)a[l]=Math.random()*2-1;this.timer=setInterval(()=>this._schedule(),25)}get ready(){return!!this.ctx}get now(){return this.ctx?this.ctx.currentTime:0}setVolume(e){this.volume=e,this.master&&this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.05)}_impulse(e,t){let n=this.ctx,s=n.sampleRate,r=Math.floor(s*e),o=n.createBuffer(2,r,s);for(let a=0;a<2;a++){let l=o.getChannelData(a);for(let c=0;c<r;c++)l[c]=(Math.random()*2-1)*Math.pow(1-c/r,t)}return o}_env(e,t,n,s,r){e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(n,t+s),e.gain.exponentialRampToValueAtTime(1e-4,t+r)}_osc(e,t,n,s,r,o,a=.005){let l=this.ctx,c=l.createOscillator(),h=l.createGain();return c.type=e,c.frequency.value=t,this._env(h,n,r,a,s),c.connect(h),h.connect(o),c.start(n),c.stop(n+s+.05),c}celesta(e,t,n=1.4,s=.16,r=this.musicBus){this._osc("sine",e,t,n,s,r,.004),this._osc("sine",e*2,t,n*.45,s*.32,r,.003),this._osc("sine",e*3.003,t,n*.22,s*.12,r,.002),this._osc("sine",e*.5,t,n*.78,s*.23,r,.018),r===this.musicBus&&(this._osc("sine",e*1.002,t+.014,n*1.16,s*.24,this.soundboard,.013),this._osc("sine",e*5.41,t,.085,s*.052,this.soundboard,.002))}bell(e,t=this.now,{gain:n=.2,dur:s=2.6,ratio:r=3.5,index:o=2.2,out:a=this.sfxBus}={}){if(!this.ctx)return;let l=this.ctx,c=l.createOscillator(),h=l.createOscillator(),f=l.createGain(),u=l.createGain();c.frequency.value=e,h.frequency.value=e*r,f.gain.setValueAtTime(e*o,t),f.gain.exponentialRampToValueAtTime(e*.02,t+s*.7),h.connect(f),f.connect(c.frequency),this._env(u,t,n,.004,s),c.connect(u),u.connect(a),c.start(t),h.start(t),c.stop(t+s+.1),h.stop(t+s+.1),this._osc("sine",e*2,t,s*.35,n*.25,a,.003)}pad(e,t,n,s=.035){let r=this.ctx,o=r.createBiquadFilter();o.type="lowpass",o.frequency.value=660,o.Q.value=.4;let a=r.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(s,t+Math.min(.35,n*.3)),a.gain.setValueAtTime(s,t+n*.8),a.gain.linearRampToValueAtTime(1e-4,t+n+.4),o.connect(a),a.connect(this.musicBus);for(let l of e)for(let c of[-7,7]){let h=r.createOscillator();h.type="sawtooth",h.frequency.value=ei(l),h.detune.value=c,h.connect(o),h.start(t),h.stop(t+n+.5)}}bass(e,t,n,s=.16){this._osc("triangle",e,t,n,s,this.musicBus,.01),this._osc("sine",e,t,n*.8,s*.6,this.musicBus,.01)}_noise(e,t,{gain:n=.2,type:s="bandpass",freq:r=6e3,q:o=1,out:a=this.sfxBus,attack:l=.002,sweepTo:c}={}){let h=this.ctx,f=h.createBufferSource();f.buffer=this.noise,f.playbackRate.value=.8+Math.random()*.4;let u=h.createBiquadFilter();u.type=s,u.frequency.setValueAtTime(r,e),u.Q.value=o,c&&u.frequency.exponentialRampToValueAtTime(c,e+t);let m=h.createGain();this._env(m,e,n,l,t),f.connect(u),u.connect(m),m.connect(a),f.start(e,Math.random()*.5),f.stop(e+t+.05)}sleighBells(e=this.now,t=.06,n=this.musicBus){if(this.ctx)for(let s=0;s<3;s++){let r=e+s*.018+Math.random()*.01;this._noise(r,.09+Math.random()*.05,{gain:t*(1-s*.25),freq:7e3+Math.random()*3e3,q:4,out:n}),this._osc("sine",5200+Math.random()*1800,r,.06,t*.25,n,.001)}}chime(e){if(this.ctx){let t=this.now;this.bell(e,t,{gain:.16,dur:2.4,ratio:3.5,index:1.6}),this.celesta(e*2,t,1.2,.05,this.sfxBus)}}uiTick(){this.ctx&&this._osc("sine",1800,this.now,.05,.03,this.sfxBus,.001)}arpeggio(e=["C6","E6","G6","C7"],t=.07,n=.09){if(!this.ctx)return;let s=this.now;e.forEach((r,o)=>this.celesta(ei(r),s+o*t,1.2,n,this.sfxBus))}pop(){if(!this.ctx)return;let e=this.now;this._noise(e,.25,{gain:.25,type:"bandpass",freq:600,q:.8,sweepTo:3500}),this._osc("sine",220,e,.18,.2,this.sfxBus,.002),this.arpeggio(["G5","C6","E6","G6","C7","E7"],.06,.08),this.sleighBells(e+.1,.08,this.sfxBus)}crunch(){if(!this.ctx)return;let e=this.now;for(let t=0;t<6;t++)this._noise(e+t*.02+Math.random()*.02,.06,{gain:.08,type:"lowpass",freq:1400+Math.random()*800,q:2})}launch(){if(!this.ctx)return;let e=this.now,t=this.ctx,n=t.createOscillator(),s=t.createGain();n.type="sine",n.frequency.setValueAtTime(500,e),n.frequency.exponentialRampToValueAtTime(1700,e+.9),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.025,e+.1),s.gain.exponentialRampToValueAtTime(1e-4,e+1),n.connect(s),s.connect(this.sfxBus),n.start(e),n.stop(e+1.1),this._noise(e,.9,{gain:.05,type:"highpass",freq:3e3,q:.5})}boom(e=0,t=1){if(!this.ctx)return;let n=this.now+e,s=this.ctx,r=s.createOscillator(),o=s.createGain();r.frequency.setValueAtTime(110,n),r.frequency.exponentialRampToValueAtTime(35,n+.8),this._env(o,n,.35*t,.005,1.2),r.connect(o),o.connect(this.sfxBus),r.start(n),r.stop(n+1.3),this._noise(n,1.4,{gain:.3*t,type:"lowpass",freq:1800,q:.3,sweepTo:200});for(let a=0;a<14;a++)this._noise(n+.3+Math.random()*1.2,.03,{gain:.05,type:"highpass",freq:4e3,q:1})}whistle(){if(!this.ctx)return;let e=this.ctx;[0,.42].forEach((t,n)=>{let s=this.now+t,r=n?.7:.32,o=e.createBiquadFilter();o.type="bandpass",o.frequency.value=1100,o.Q.value=2;let a=e.createGain();a.gain.setValueAtTime(1e-4,s),a.gain.exponentialRampToValueAtTime(.09,s+.05),a.gain.setValueAtTime(.09,s+r-.08),a.gain.exponentialRampToValueAtTime(1e-4,s+r),o.connect(a),a.connect(this.sfxBus);for(let l of[740,932,1108]){let c=e.createOscillator();c.type="sawtooth",c.frequency.value=l,c.connect(o),c.start(s),c.stop(s+r+.05)}this._noise(s,r,{gain:.04,type:"bandpass",freq:2500,q:.8})})}boing(){if(!this.ctx)return;let e=this.now,t=this.ctx,n=t.createOscillator(),s=t.createGain();n.type="sine",n.frequency.setValueAtTime(260,e),n.frequency.exponentialRampToValueAtTime(620,e+.12),n.frequency.exponentialRampToValueAtTime(380,e+.35),this._env(s,e,.12,.01,.45),n.connect(s),s.connect(this.sfxBus),n.start(e),n.stop(e+.5)}whoosh(){if(!this.ctx)return;let e=this.now;this._noise(e,1.2,{gain:.18,type:"bandpass",freq:300,q:1.2,sweepTo:2600,attack:.3}),this.arpeggio(["E6","B6","E7","G#6","B6","E7"],.09,.05)}shutter(){if(!this.ctx)return;let e=this.now;this._noise(e,.04,{gain:.3,type:"highpass",freq:2e3,q:.7}),this._noise(e+.09,.05,{gain:.25,type:"bandpass",freq:1200,q:1})}_compile(e){let t=60/e.bpm,n=[],s=0;for(let a of Yy(e.melody))a.note&&n.push({kind:"mel",b:s,f:ei(a.note,e.transpose),d:a.beats}),s+=a.beats;let r=e.pickup||0;for(let a of e.chords.trim().split(/\s+/)){let l=qy[a];n.push({kind:"pad",b:r,notes:l,d:e.beatsPerBar});let c=ei(l[0],-12);(e.beatsPerBar===6?[0,1,2,3,2,1]:e.beatsPerBar===3?[0,2,1]:[0,1,2,3]).forEach((f,u)=>{(u||e.gentle)&&n.push({kind:"pluck",b:r+u+.015,d:1.45,f:ei(l[f%3],f===3?12:0),velocity:f===3?.036:.025})}),e.beatsPerBar===6?(n.push({kind:"bass",b:r,f:c,d:3}),n.push({kind:"bass",b:r+3,f:ei(l[2],-12),d:3})):e.beatsPerBar===3?(n.push({kind:"bass",b:r,f:c,d:1}),n.push({kind:"bass",b:r+1,f:ei(l[1],-12)*2,d:.5,soft:!0}),n.push({kind:"bass",b:r+2,f:ei(l[2],-12)*2,d:.5,soft:!0})):(n.push({kind:"bass",b:r,f:c,d:1.5}),n.push({kind:"bass",b:r+2,f:ei(l[2],-12),d:1.5})),r+=e.beatsPerBar}if(e.sleigh)for(let a=0;a<s;a+=.5)n.push({kind:"sleigh",b:a,accent:a%1===0});n.sort((a,l)=>a.b-l.b);for(let a of n)a.t=a.b*t,a.dur=(a.d||0)*t;let o=Math.max(s,r)*t;return{events:n,length:o}}play(e=this.songIndex){if(!this.ctx)return;this.songIndex=(e+ks.length)%ks.length;let t=ks[this.songIndex];this.noteQueue.length=0,this.compiled=this._compile(t),this.cursor=0,this.songStart=this.ctx.currentTime+.15,this.musicBus.gain.cancelScheduledValues(this.ctx.currentTime),this.musicBus.gain.setTargetAtTime(.9,this.ctx.currentTime,.02),this.playing=!0,this.onSongChange&&this.onSongChange(t,this.songIndex)}stop(){this.ctx&&(this.playing=!1,this.musicBus.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.15))}toggle(){return this.playing?this.stop():this.play(this.songIndex),this.playing}next(){this.play(this.songIndex+1)}prev(){this.play(this.songIndex-1)}get songName(){return ks[this.songIndex].name}_schedule(){if(!this.playing||!this.compiled)return;let e=this.ctx.currentTime,t=e+.15,{events:n,length:s}=this.compiled,r=ks[this.songIndex];for(;this.cursor<n.length&&this.songStart+n[this.cursor].t<t;){let o=n[this.cursor++],a=this.songStart+o.t;a<e-.05||(o.kind==="pluck"?(this._osc("triangle",o.f,a,o.dur,o.velocity,this.plucks,.008),this._osc("sine",2*o.f,a,o.dur*.43,o.velocity*.38,this.plucks,.004)):o.kind==="mel"?(this.celesta(o.f,a,Math.max(.9,o.dur*1.6),(r.gentle?.108:.133)*(o.b%r.beatsPerBar===0?1.12:o.d<1?.79:.95)),this.noteQueue.push({t:a,f:o.f})):o.kind==="pad"?this.pad(o.notes,a,o.dur,r.gentle?.04:.028):o.kind==="bass"?this.bass(o.f,a,o.dur,o.soft?.07:.14):o.kind==="sleigh"&&this.sleighBells(a,o.accent?.032:.014))}this.cursor>=n.length&&e>this.songStart+s+1.4&&this.next()}pollNotes(){if(!this.noteQueue.length)return null;let e=this.now,t=[];for(;this.noteQueue.length&&this.noteQueue[0].t<=e;)t.push(this.noteQueue.shift());return t.length?t:null}levels(){return this.analyser?(this.analyser.getByteFrequencyData(this.freqData),this.freqData):null}};function Uf(i,e,t,n){let s=new xi,r=new Fi(-6,6,6,-6,.1,140);s.background=new oe(0);let o=new un(512,512,{generateMipmaps:!0,minFilter:ri}),a={value:new vt},l={value:0},c={value:o.texture},h=new Ft({side:fn,vertexShader:`void main(){
      vec4 p=vec4(position,1.);
      #ifdef USE_INSTANCING
        p=instanceMatrix*p;
      #endif
      gl_Position=projectionMatrix*modelViewMatrix*p;
    }`,fragmentShader:"void main(){gl_FragColor=vec4(1.,gl_FragCoord.z,0.,1.);}"}),f=new Map,u=[];e.root.traverse(d=>{if(d.isLine){let T=new $i(d.geometry,h);T.frustumCulled=!1,s.add(T)}if(!d.isMesh)return;d.receiveShadow=!0;let p=d.geometry,E=/^(Sphere|Cylinder|Capsule|Cone|Box|Torus)Geometry$/.test(p.type)?p.type+JSON.stringify(p.parameters):p.uuid;f.has(E)||f.set(E,[]),f.get(E).push(d)});for(let d of f.values()){let p=new dn(d[0].geometry,h,d.length);p.frustumCulled=!1,p.instanceMatrix.setUsage(Ih),s.add(p),u.push({mesh:p,parts:d})}let m=new Set;for(let d of n)d.traverse(p=>{p.isMesh&&p.material.isMeshStandardMaterial&&!p.material.transparent&&m.add(p.material)});for(let d of m)d.onBeforeCompile=p=>{Object.assign(p.uniforms,{teamMatrix:a,teamMask:c,teamStrength:l}),p.vertexShader=`uniform mat4 teamMatrix; varying vec3 teamUV;
`+p.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        vec3 teamWorld=transpose(mat3(viewMatrix))*mvPosition.xyz+cameraPosition;
        teamUV=(teamMatrix*vec4(teamWorld,1.)).xyz*.5+.5;
      `),p.fragmentShader=`uniform sampler2D teamMask; uniform float teamStrength; varying vec3 teamUV;
`+p.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        if(teamStrength>0. && all(lessThan(abs(teamUV.xy-.5),vec2(.499)))){
          float distanceToTeam=max(0.,teamUV.z*139.9-16.);
          float level=clamp(log2(1.+distanceToTeam*.18),.5,3.65);
          vec2 occ=textureLod(teamMask,teamUV.xy,level).rg;
          float blocked=step(occ.g,teamUV.z*occ.r)*occ.r*teamStrength;
          reflectedLight.directDiffuse*=1.-blocked;
          reflectedLight.directSpecular*=1.-blocked;
          reflectedLight.indirectDiffuse*=1.-.24*blocked;
        }
      `)};let g=new R,v=new R;return()=>{if(l.value=0,!e.root.visible)return;let d=e.progress;l.value=(.77+.19*i.light.day)*jt.smoothstep(d,0,.045)*(1-jt.smoothstep(d,.825,.902)),g.lerpVectors(e.sleighGroup.position,e.leader.position,.5),v.copy(t.position).sub(t.target.position).normalize(),r.position.copy(g).addScaledVector(v,16),r.lookAt(g),r.updateMatrixWorld(),a.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);for(let{mesh:T,parts:y}of u){for(let S=0;S<y.length;S++)T.setMatrixAt(S,y[S].matrixWorld);T.instanceMatrix.needsUpdate=!0}let p=i.renderer,E=p.getRenderTarget();try{p.setRenderTarget(o),p.render(s,r)}finally{p.setRenderTarget(E)}}}var Ff=()=>{let i=new Date;return i.getHours()+(i.getMinutes()+(i.getSeconds()+i.getMilliseconds()/1e3)/60)/60},zr=jt.smoothstep;function Bf(i,e,t,n){let s=document.querySelectorAll("[data-hour]"),r=document.querySelector("#time-label"),o="",a=Ff(),l=0,c=a,h="",f=new R,u=new R,m=new oe,g=new oe("#b0caff"),v=new oe("#dbf1ff"),d=new oe("#ffb088"),p=new oe("#ffc6b6"),E=new oe("#b9d4ff"),T=new oe("#fff1cc"),y=new oe("#374e86"),S=new oe("#84b6df"),M=new oe("#ef916b"),w=new oe("#e6acac"),x=i.light={day:0,gold:0,night:1,sun:f,morning:0};for(let P of s)P.onclick=()=>{c=a,l=0,o=P.dataset.hour;for(let N of s)N.setAttribute("aria-pressed",String(N===P))};function b(P){let N=o===""?Ff():Number(o);l>=1&&Math.abs((N-a+36)%24-12)>.04&&(c=a,l=0),l=Math.min(1,l+P/4),a=l===1?N:(c+zr(l,0,1)*((N-c+36)%24-12)+24)%24;let F=(a-12)*Math.PI/12,k=.83*Math.cos(F)-.115,D=zr(k,-.19,.32),O=zr(k,-.2,.018)*(1-zr(k,.018,.38)),Z=1-zr(a,10,14),J=1-zr(k,-.22,.085);Object.assign(x,{day:D,gold:O,morning:Z,night:J}),f.set(.19*Math.sin(F),k+.127,-.88+.34*Math.cos(F)).normalize(),u.set(-.43,.73,-.8).lerp(f,1-J),u.y=Math.max(.23,u.y),t.position.copy(u.normalize()).multiplyScalar(43),t.color.copy(E).lerp(T,D).lerp(m.setRGB(1,.38+.18*Z,.14+.16*Z),O),t.intensity=1.35+D*1.04+O*.31,e.color.copy(g).lerp(v,D).lerp(m.copy(d).lerp(p,Z),O*.59),e.intensity=.64+D*.79+O*.29,n.intensity=.62+D*.23,i.scene.environmentIntensity=.086+D*.22,i.scene.fog.color.copy(y).lerp(S,D).lerp(m.copy(M).lerp(w,Z),O*.82),i.scene.fog.density=.018-.005*D+.003*O*Z;let te=Math.floor(a*60),j=(o===""?"本地 ":"预览 ")+String(Math.floor(te/60)).padStart(2,"0")+":"+String(te%60).padStart(2,"0");h!==j&&(r.textContent=h=j)}return b(0),b}var Hf=new R(-.147,.15,-.97).normalize(),Zy=`
varying vec3 vDir;
void main(){
  vDir = normalize(position);
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,Jy=`
uniform float uTime; uniform float uAurora; uniform vec3 uMoonDir,uSun;uniform float uDay,uGold,uNight,uRise;
varying vec3 vDir;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x), u.y); }
float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*noise(p); p*=2.03; a*=.5; } return s; }

vec3 aurora(vec3 d){
  float h = d.y;
  float az = atan(d.x, -d.z);
  vec3 acc = vec3(0.);
  float t = uTime * 0.035;
  for(int i=0;i<3;i++){
    float fi = float(i);
    float c = 0.085 + fi*0.055 + 0.057*(fbm(vec2(az*1.3 + fi*4.0 + t, t*0.6 + fi)) - 0.5)*2.0;
    float above = h - c;
    float curtain = smoothstep(-0.012, 0.025, above) * exp(-max(above, 0.0) * (6.5 - fi*1.4));
    float rays = pow(0.5 + 0.5*sin(az*(38. + fi*15.) + fbm(vec2(az*5. + fi, t*2.5))*9.), 2.0);
    float flick = 0.55 + 0.45*fbm(vec2(az*2.5 - t*3., fi*2. + t));
    vec3 lo = mix(vec3(0.15,1.0,0.55), vec3(0.2,0.75,1.0), fi*0.5);
    vec3 hi = vec3(0.65,0.25,0.95);
    vec3 col = mix(lo, hi, smoothstep(0.0, 0.22, above));
    acc += col * curtain * (0.35 + 0.65*rays) * flick * (1.0 - fi*0.25);
  }
  float mask = smoothstep(2.2, 0.3, abs(az));
  return acc * mask * 0.26;
}

void main(){
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 zen = vec3(0.004, 0.008, 0.026);
  vec3 mid = vec3(0.006, 0.012, 0.056);
  vec3 hor = vec3(0.055, 0.046, 0.155);
  vec3 col = mix(hor, mid, smoothstep(-0.05, 0.28, h));
  col = mix(col, zen, smoothstep(0.28, 0.95, h));
  col += vec3(0.10, 0.045, 0.08) * exp(-abs(h - 0.01) * 16.0) * 0.7;
  float md = max(dot(d, uMoonDir), 0.0);
  col += vec3(0.50, 0.56, 0.72) * pow(md, 170.0) * 0.36 + vec3(0.16, 0.20, 0.34) * pow(md, 8.0) * 0.22;
  if (uAurora*uNight > 0.001 && h > -0.02) col += aurora(d) * uAurora*uNight;
  vec3 daylight=mix(vec3(.61,.98,1.41),vec3(.032,.226,.71),smoothstep(.0,.235,h));
  col=mix(col,daylight,uDay);
  float solar=max(dot(d,uSun),0.);
  vec3 amber=mix(vec3(2.,.49,.13),vec3(1.75,.7,.49),uRise);
  vec3 dusk=mix(amber,vec3(.105,.081,.32),smoothstep(.0,.39,h));
  col=mix(col,dusk,uGold*(.36+.57*solar));
  if(uDay+uGold>.001 && h>.0){
    vec2 uv=d.xz/(h+.055)*vec2(.72,1.2)+vec2(uTime*.008,0.);
    float mist=smoothstep(.38,.76,fbm(uv)) * smoothstep(.0,.18,h);
    col=mix(col,mix(vec3(1.2),amber,uGold),mist*(.54*uDay+.32*uGold));
    col+=mix(vec3(1.),amber,uGold)*(pow(solar,52.)*.74+pow(solar,410.)*1.5+smoothstep(.99942,.99953,solar)*8.)*(1.-uNight);
  }
  // 地平线以下
  col = mix(col, vec3(0.02,0.03,0.07), 1.-smoothstep(-0.15,0.,h));
  gl_FragColor = vec4(col, 1.0);
}`;function Of(i){let e=new je;e.name="sky";let t=new Ft({uniforms:{uTime:{value:0},uAurora:{value:1},uMoonDir:{value:Hf},uDay:{value:0},uGold:{value:0},uNight:{value:1},uRise:{value:0},uSun:{value:i.light.sun}},vertexShader:Zy,fragmentShader:Jy,side:vn,depthWrite:!1,fog:!1}),n=new Y(new pt(500,64,32),t);n.renderOrder=-10,n.frustumCulled=!1,e.add(n);let s=5400,r=new Float32Array(s*3),o=new Float32Array(s*2),a=new Float32Array(s*3),l=[new oe("#ffffff"),new oe("#cfe0ff"),new oe("#fff1d6"),new oe("#ffd9c9")];for(let O=0;O<s;O++){let Z;do Z=new R(Math.random()*2-1,Math.random()*1-.05,Math.random()*2-1);while(Z.lengthSq()>1||Z.lengthSq()<.05);Z.normalize().multiplyScalar(420),r.set([Z.x,Z.y,Z.z],O*3),o[O*2]=Math.random(),o[O*2+1]=Math.pow(Math.random(),4);let J=l[Math.floor(Math.random()*l.length)];a.set([J.r,J.g,J.b],O*3)}let c=new Tt;c.setAttribute("position",new Mt(r,3)),c.setAttribute("aSeed",new Mt(o,2)),c.setAttribute("aColor",new Mt(a,3));let h=new Ft({uniforms:{uNight:{value:1},uTime:{value:0},uPR:{value:i.renderer.getPixelRatio()}},vertexShader:`
      attribute vec2 aSeed; attribute vec3 aColor; uniform float uTime, uPR,uNight; varying vec3 vC; varying float vA;
      void main(){
        float tw = 0.65 + 0.35*sin(uTime*(1.0+aSeed.x*3.0) + aSeed.x*60.0);
        float b = 0.35 + aSeed.y*2.6;
        vA = uNight * tw * smoothstep(-0.05, 0.12, normalize(position).y);
        vC = aColor * b;
        gl_PointSize = (1.2 + aSeed.y*3.2) * uPR;
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0);
        gl_Position = p.xyww;
      }`,fragmentShader:`
      varying vec3 vC; varying float vA;
      void main(){ float d = length(gl_PointCoord-0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vC*a*a*vA, 1.0); }`,transparent:!0,depthWrite:!1,blending:Bt,fog:!1}),f=new Bn(c,h);f.frustumCulled=!1,f.renderOrder=-9,e.add(f);let u=new je,m=new Y(new pt(13,48,32),new It({map:Lf(),color:new oe(1.6,1.58,1.45),fog:!1}));m.rotation.y=-.4,m.material.transparent=!0,u.add(m);let g=new nn(new Kt({map:bn(),color:new oe(.55,.62,.85),transparent:!0,opacity:.55,depthWrite:!1,blending:Bt,fog:!1}));g.scale.setScalar(120),u.add(g);let v=g.clone();v.material=g.material.clone(),v.material.opacity=.22,v.scale.setScalar(260),u.add(v),u.position.copy(Hf).multiplyScalar(380),e.add(u);let d=40,p=new Tt,E=new Float32Array(d*3),T=new Float32Array(d);for(let O=0;O<d;O++)T[O]=Math.pow(1-O/d,1.6);p.setAttribute("position",new Mt(E,3)),p.setAttribute("aA",new Mt(T,1));let y=new Ft({uniforms:{uFade:{value:0},uPR:{value:i.renderer.getPixelRatio()}},vertexShader:`attribute float aA; uniform float uFade, uPR; varying float vA;
      void main(){ vA = aA*uFade; gl_PointSize = (1.0 + aA*4.5)*uPR; vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position = p.xyww; }`,fragmentShader:"varying float vA; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,0.,d); gl_FragColor=vec4(vec3(1.4,1.5,2.0)*a*vA,1.); }",transparent:!0,depthWrite:!1,blending:Bt,fog:!1}),S=new Bn(p,y);S.frustumCulled=!1,S.visible=!1,e.add(S);let M=null,w=9+Math.random()*10;function x(O=!1){let Z=new R;i.camera.getWorldDirection(Z);let J=Math.atan2(Z.x,-Z.z)+(Math.random()-.5)*1.4,te=.35+Math.random()*.35,j=new R(Math.sin(J)*Math.cos(te),Math.sin(te),-Math.cos(J)*Math.cos(te)).multiplyScalar(400),se=new R(Math.cos(J),0,Math.sin(J)).multiplyScalar(Math.random()<.5?-1:1).multiplyScalar(260).add(new R(0,-120-Math.random()*60,0));if(M={start:j,vel:se,t:0,life:1.1+Math.random()*.5},O){let Le=Math.random()<.5?-1:1,Fe=Math.min(.38,i.camera.aspect*.29),De=Math.atan2(Z.x,-Z.z),Ye=new R(Math.cos(De),0,Math.sin(De));M.start.set(Math.sin(De),.242,-Math.cos(De)).addScaledVector(Ye,-Le*Fe).multiplyScalar(400),M.vel.copy(Ye).multiplyScalar(625*Le*Fe).y=-52,M.life=1.28,w=16}S.visible=!0,O||i.events.emit("shootingStar")}let b=new Float32Array(108),P=new Tt;P.setAttribute("position",new Mt(b,3));let N=new Cs(P,new yi({color:"#433954",transparent:!0,depthWrite:!1,fog:!1}));N.frustumCulled=!1,e.add(N);function F(O,Z){let{day:J,gold:te,night:j,morning:ie}=i.light,se=t.uniforms;if(se.uDay.value=J,se.uGold.value=te,se.uNight.value=j,se.uRise.value=ie,h.uniforms.uNight.value=j,f.visible=j>.002,u.visible=j>.02,m.material.opacity=j*j,v.material.opacity=.22*j,N.visible=J+te>.08,N.visible){N.material.opacity=Math.min(.86,(J+te)*.69);let Le=Z*.046-.46;N.position.set(68*Math.sin(Le),12+2*Math.cos(Le*3),-68*Math.cos(Le)),N.rotation.y=-Le;for(let Fe=0;Fe<9;Fe++){let De=-Math.abs(4-Fe)*1.64,Ye=(Fe-4)*.39+Math.sin(Fe+Z)*.15,ot=Fe-4,ue=.43*Math.sin(6*Z+Fe*1.86);b.set([De-.34,Ye+ue+.18,ot-.6,De,Ye,ot,De,Ye,ot,De+.31,Ye+ue-.08,ot+.6],Fe*12)}P.attributes.position.needsUpdate=!0}if(e.position.copy(i.camera.position),t.uniforms.uTime.value=Z,h.uniforms.uTime.value=Z,g.material.opacity=j*(.5+Math.sin(Z*.5)*.05),w-=O,j>.65&&w<=0&&!M&&(x(),w=14+Math.random()*18),M){M.t+=O;let Le=M.t/M.life,Fe=M.start.clone().addScaledVector(M.vel,M.t),De=M.vel.clone().normalize();for(let Ye=0;Ye<d;Ye++){let ot=Fe.clone().addScaledVector(De,-Ye*1.6*Math.min(1,M.t*4));ot.normalize().multiplyScalar(410),E.set([ot.x,ot.y,ot.z],Ye*3)}p.attributes.position.needsUpdate=!0,y.uniforms.uFade.value=Math.sin(Math.min(1,Le)*Math.PI),Le>=1&&(M=null,S.visible=!1)}}function k(O){let Z=t.uniforms.uAurora.value,J=O?1:0;i.tween({from:Z,to:J,duration:2.5,onUpdate:te=>t.uniforms.uAurora.value=te})}function D(O){h.uniforms.uPR.value=O,y.uniforms.uPR.value=O}return i.scene.add(e),{group:e,moon:u,moonMesh:m,update:F,setAurora:k,spawnShootingStar:x,setPixelRatio:D,get aurora(){return t.uniforms.uAurora.value>.5}}}var Cc=[8.6,-16],ia=Si(2401),cu=Array.from({length:54},(i,e)=>{let t=e*2.39996,n=29+Math.floor(e/18)*14+ia()*6;return[Math.sin(t)*n,Math.cos(t)*n,.72+ia()*.55]});function Gf(i,e,t){let n=new je,s=new je,r=(D,O={})=>new et({color:D,...O}),o=r("#442431"),a=r("#d9e7ff"),l=r("#f4b456",{metalness:.56,roughness:.32}),c=Gr("#965135"),h=Ac(),f=r("#fff5ec",{map:c,bumpMap:c,bumpScale:.025}),u=r("#694358",{map:h,roughness:.65}),m=new It({color:new oe(2.4,1.15,.31)}),g=new It({color:new oe(1.2,.5,.1)}),v=new lt;function d(D,O,Z,J,te,j){let ie=new Y(O,Z);return ie.position.set(J,te,j),D.add(ie),ie}function p(D,O,Z,J,te,j,ie,se){let Le=d(D,v,O,Z,J,te);return Le.scale.set(j,ie,se),Le}let E=new $n;E.moveTo(-1.8,0),E.lineTo(1.8,0),E.lineTo(0,1.24),E.closePath();let T=new Kn(E,{depth:3,bevelEnabled:!1});for(let[D,O,Z]of cu){let J=e(D,O),te=new je;p(te,ia()>.5?f:o,0,1,0,3.6,3.4,3),d(te,T,f,0,2.67,-1.5);for(let j of[-1,1]){p(te,g,0,3.02,j*1.51,.39,.39,.05),p(te,a,0,2.78,j*1.57,.53,.07,.17),p(te,o,0,.7,j*1.51,.68,1.8,.08);let ie=p(te,u,j*.99,3.22,0,2.6,.26,3.6);ie.rotation.z=-j*.59,p(te,a,j*1.02,3.42,0,2.62,.22,3.62).rotation.z=ie.rotation.z;for(let se of[-1,1])p(te,ia()>.3?m:g,j*.92,1.68,se*1.52,.58,.8,.08),p(te,o,j*.92,1.68,se*1.58,.065,.8,.04);p(te,g,j*1.81,1.68,0,.06,.82,.57)}p(te,o,1,3.8,-.55,.42,1.5,.46),p(te,a,1,4.56,-.55,.52,.12,.54),te.position.set(D,J,O),te.rotation.y=ia()*6.28,te.scale.setScalar(Z),te.updateMatrix();for(let j of[...te.children])j.applyMatrix4(te.matrix),n.add(j)}Qt(n),n.traverse(D=>{D.isMesh&&!D.material.isMeshBasicMaterial&&(D.receiveShadow=!0)}),i.scene.add(n);let[y,S]=Cc;s.position.set(y,e(y,S)-.18,S),s.rotation.y=-.27,p(s,f,0,3.35,0,2.52,7.5,2.52);for(let D of[-1,1])for(let O of[-1,1])p(s,o,1.22*D,3.5,1.22*O,.2,7.4,.2);for(let D of[1,4.65,7.16])p(s,o,0,D,0,3,.32,3),p(s,a,0,D+.2,0,3.1,.14,3.1);let M=new It({color:new oe(1.08,.68,.27)}),w=[];for(let D=0;D<4;D++){let O=new je;O.rotation.y=D*Math.PI/2,s.add(O);for(let Z of[-.54,0,.54])p(O,g,Z,3,1.272,.29,1.72,.04),p(O,o,Z,3.4,1.31,.31,.08,.04);d(O,new Ps(.91,48),M,0,5.97,1.28),d(O,new Ct(.93,.086,8,48),l,0,5.97,1.32);for(let Z=0;Z<12;Z++){let J=Z*Math.PI/6;p(O,o,.755*Math.sin(J),5.97+.755*Math.cos(J),1.33,.07,.15,.04).rotation.z=-J}Qt(O);for(let Z of[!1,!0]){let J=new je;J.position.set(0,5.97,1.38),O.add(J);let te=Z?.67:.44;p(J,o,0,te/2,0,.09,te,.055),w.push({pivot:J,minute:Z})}}d(s,new Ot(2.55,2.98,4),u,0,8.77,0).rotation.y=.7854,d(s,new Ot(2.43,2.94,4),a,0,9,0).rotation.y=.7854,d(s,new pt(.19,12,10),l,0,10.53,0),p(s,l,0,10.92,0,.06,1,.06),p(s,r("#cc1a2e"),.46,11.18,0,.9,.39,.045);let x=r("#635461",{roughness:.96});for(let D=0;D<3;D++)p(s,x,0,.1+D*.16,2.05-D*.29,1.8-D*.15,.18,.65);p(s,o,0,1.12,1.56,1.1,1.58,.15),p(s,f,0,1.07,1.65,.9,1.43,.06),p(s,l,.31,1.05,1.71,.09,.09,.09),p(s,a,0,1.96,1.61,1.41,.14,.77);for(let D of[-1,1])p(s,l,D*.73,1.66,1.46,.23,.45,.2),p(s,m,D*.73,1.66,1.48,.2,.34,.19);Qt(s),s.traverse(D=>{D.isMesh&&!D.material.isMeshBasicMaterial&&(D.castShadow=!0)}),i.scene.add(s);let b=s.position.clone();b.y+=10.6,s.userData.interactive={hint:"小镇钟楼 · 敲响报时钟",onClick:()=>{[523.25,392,440,329.63].forEach((D,O)=>i.audio.bell(D,i.audio.now+O*.42,{gain:.105,dur:3.2})),i.events.emit("stamp","clock"),i.events.emit("bubble",{pos:b,text:"小镇时间  "+new Date().toTimeString().slice(0,5)}),i.sparks.burst(b,{count:60,speed:2.5,life:1.8,color:new oe(2,1.3,.36),size:.085})}},i.interactive.push(s);let P=new je,N=[];for(let D=1;D<t.length;D++){let O=Array.from({length:9},(Z,J)=>{let te=t[D-1].clone().lerp(t[D],J/8);return te.y+=.97-.34*Math.sin(Math.PI*J/8),te});d(P,new Hn(new Cn(O),10,.014,4),o,0,0,0);for(let Z of[1,3,5,7])N.push(O[Z])}Qt(P);let F=new dn(new pt(.047,8,6),m,N.length);N.forEach((D,O)=>F.setMatrixAt(O,new vt().makeTranslation(D.x,D.y-.046,D.z))),P.add(F),i.scene.add(P);let k=-1;return D=>{let O=Math.floor(Date.now()/6e4);if(O!==k){let Z=new Date;k=O;for(let J of w)J.pivot.rotation.z=-Math.PI*2*(J.minute?Z.getMinutes()/60:(Z.getHours()+Z.getMinutes()/60)/12)}m.color.setRGB(2.55+.23*Math.sin(D*2),1.22,.34)}}function pn(i,e){let t=Math.hypot(i,e),n=Gs(9,40,t),s=(wc(i*.035+3.1,e*.035-1.7,4)-.42)*5,r=Gs(50,120,t)*wc(i*.012,e*.012,3)*16,o=(bc(i*.45,e*.45)-.5)*.07;return n*Math.max(-.4,s)+r+o*(.5+n)}var hu=[{x:-12.5,z:-8.5,ry:.55,s:1},{x:12.8,z:-10.5,ry:-.6,s:1.1},{x:-8.5,z:-24,ry:.08,s:1.25},{x:21,z:-1.5,ry:-1.2,s:.95}];function zf(i){let e=new je,t=340,n=230,s=new Ui(t,t,n,n);s.rotateX(-Math.PI/2);let r=s.attributes.position,o=new Float32Array(r.count*3),a=new oe("#627da9"),l=new oe("#abc5eb"),c=new oe;for(let he=0;he<r.count;he++){let U=r.getX(he),Re=r.getZ(he),Ce=pn(U,Re);r.setY(he,Ce);let C=jt.clamp(.55+Ce*.18+(bc(U*.2,Re*.2)-.5)*.25,0,1);c.copy(a).lerp(l,C),o.set([c.r,c.g,c.b],he*3)}s.setAttribute("color",new Mt(o,3)),s.computeVertexNormals();let h=new et({color:16777215,vertexColors:!0,roughness:.88,metalness:0}),f=new Uint8Array(256*256),u=Si(25);for(let he=0;he<f.length;he++)f[he]=128+(u()-.5)*115+46*Math.sin(he/256*.27+Math.sin(he%256*.12));let m=new Rs(f,256,256,Cr);m.wrapS=m.wrapT=Zn,m.magFilter=yn,m.minFilter=ri,m.generateMipmaps=!0,m.needsUpdate=!0,m.repeat.setScalar(t/5),h.bumpMap=m,h.bumpScale=.006,i.frost=m.clone(),i.frost.repeat.set(4,3);let g=new Y(s,h);g.receiveShadow=!0,g.name="ground",e.add(g);let v=document.createElement("canvas");v.width=v.height=1024;let d=v.getContext("2d");d.fillStyle="#ffffff",d.fillRect(0,0,1024,1024),d.translate(512,512),d.scale(32,32);function p(he,U,Re,Ce){let C=d.createRadialGradient(he,U,0,he,U,Re);C.addColorStop(0,Ce),C.addColorStop(1,Ce.slice(0,7)+"00"),d.fillStyle=C,d.fillRect(he-Re,U-Re,2*Re,2*Re)}for(let[he,U,Re]of[[-3.75,2.65,1.17],[3.9,2.45,.69],[0,0,3.3]])p(he,U,Re,"#151433ed");let E=new Ni(v);E.repeat.setScalar(t/32),E.offset.setScalar((1-t/32)/2),h.map=E;let T=v.cloneNode(),y=T.getContext("2d");y.fillStyle="#000",y.fillRect(0,0,1024,1024),y.translate(512,512),y.scale(32,32);let S=new Ni(T);S.repeat.copy(E.repeat),S.offset.copy(E.offset),h.emissiveMap=S,h.emissive.setRGB(1.25,.52,.16),i.snowLight=(he,U,Re)=>{let Ce=y.createRadialGradient(he,U,0,he,U,Re);Ce.addColorStop(0,"#fff"),Ce.addColorStop(.35,"#888"),Ce.addColorStop(1,"#0000"),y.fillStyle=Ce,y.fillRect(he-Re,U-Re,2*Re,2*Re),p(he,U,.4,"#211d42ad"),S.needsUpdate=E.needsUpdate=!0};let M=[],w,x=0;function b(he){Math.max(Math.abs(he.x),Math.abs(he.z))>13.5||(w??(w=d.getImageData(0,0,1024,1024)),M.push({x:he.x,z:he.z,angle:Math.atan2(i.camera.position.x-he.x,i.camera.position.z-he.z),t:0}),M.length>16&&M.shift(),x=.6)}function P(he){if(M.length&&(x+=he,!(x<.5))){d.putImageData(w,0,0);for(let U of M){U.t+=x,d.save(),d.translate(U.x,U.z),d.rotate(-U.angle),d.globalAlpha=.83*(1-Gs(5,13,U.t));for(let Re=0;Re<4;Re++){let Ce=Re%2?.13:-.13,C=-Re*.4;d.fillStyle="#465482";for(let[_,G,z]of[[0,0,.088],[-.1,-.09,.038],[0,-.14,.044],[.1,-.09,.038]])d.beginPath(),d.arc(Ce+_,C+G,z,0,Math.PI*2),d.fill()}d.restore()}for(;M.length&&M[0].t>=13;)M.shift();x=0,E.needsUpdate=!0}}let N=6e3,F=new Float32Array(N*3),k=new Float32Array(N);for(let he=0;he<N;he++){let U=2.5+Math.pow(Math.random(),1.6)*34,Re=Math.random()*Math.PI*2,Ce=Math.cos(Re)*U,C=Math.sin(Re)*U;F.set([Ce,pn(Ce,C)+.03,C],he*3),k[he]=Math.random()}let D=new Tt;D.setAttribute("position",new Mt(F,3)),D.setAttribute("aPhase",new Mt(k,1));let O=new Ft({uniforms:{uTime:{value:0},uScale:i.pointScale},vertexShader:`
      attribute float aPhase; uniform float uTime, uScale; varying float vA;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float tw = pow(max(0.0, sin(uTime*(0.8 + fract(aPhase*7.0)*2.2) + aPhase*80.0)), 28.0);
        vA = tw * smoothstep(42.0, 5.0, -mv.z);
        gl_PointSize = (0.035 + 0.06*tw) * uScale / -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying float vA;
      void main(){ vec2 q = gl_PointCoord - 0.5; float d = length(q);
        float cross = max(smoothstep(0.08,0.0,abs(q.x))*smoothstep(0.5,0.0,abs(q.y)), smoothstep(0.08,0.0,abs(q.y))*smoothstep(0.5,0.0,abs(q.x)));
        float a = max(smoothstep(0.25,0.0,d), cross*0.7);
        gl_FragColor = vec4(vec3(1.7,1.9,2.4)*a*vA, 1.0); }`,transparent:!0,depthWrite:!1,blending:Bt}),Z=new Bn(D,O);Z.frustumCulled=!1,e.add(Z);let J=[];function te(he,U,Re,Ce,C,_){let G=new _t(he,he,1,360,10,!0),z=G.attributes.position,L=new Float32Array(z.count*3),V=new oe(Ce),Q=new oe(C),H=new oe(_),ee=new oe;for(let Be=0;Be<z.count;Be++){let xe=z.getX(Be),Ee=z.getZ(Be),Ve=z.getY(Be)+.5,Ue=Math.atan2(xe,Ee),$e=wc(5.5*Math.sin(Ue)+Re,5.5*Math.cos(Ue)+Re*2.3,5);$e=Math.pow($e,1.55)*1.95;let q=U*(.32+$e),Ie=1-Ve*.2;z.setXYZ(Be,xe*Ie,-3.5+Ve*q,Ee*Ie);let pe=Gs(.58,.92,Ve)*Gs(.32,.72,$e);ee.copy(V).lerp(Q,Gs(.08,.45,Ve)).lerp(H,pe*.85),L.set([ee.r,ee.g,ee.b],Be*3)}G.setAttribute("color",new Mt(L,3));let ve=new Y(G,new It({vertexColors:!0,fog:!1,side:fn}));return ve.renderOrder=-5,J.push(ve.material),ve}e.add(te(300,30,1.7,"#374e86","#304678","#778ec4")),e.add(te(215,15,7.3,"#374e86","#374e86","#6a84b8"));let j=new je,ie=new et({color:"#5b3a24",roughness:.9}),se=new et({color:"#eef4ff",roughness:.78}),Le=8.4,Fe=20,De=[];for(let he=0;he<Fe;he++){let U=Math.PI*1.18+he/(Fe-1)*Math.PI*1.64,Re=Math.sin(U)*Le,Ce=-Math.cos(U)*Le,C=pn(Re,Ce),_=new R(Re,C,Ce);De.push(_),p(Re,Ce,.52,"#221e4aaa");let G=new Y(new _t(.075,.09,1.05,8),ie);G.position.set(Re,C+.48,Ce),G.castShadow=!0,j.add(G);let z=new Y(new pt(.11,8,6),se);z.scale.set(1,.55,1),z.position.set(Re,C+1.02,Ce),j.add(z)}for(let he=0;he<De.length-1;he++){let U=De[he],Re=De[he+1],Ce=U.distanceTo(Re),C=U.clone().add(Re).multiplyScalar(.5);for(let _ of[.38,.76]){let G=new Y(new lt(.06,.08,Ce),ie);if(G.position.set(C.x,C.y+_,C.z),G.lookAt(Re.x,Re.y+_,Re.z),G.castShadow=!0,j.add(G),_>.6){let z=new Y(new lt(.075,.045,Ce*.96),se);z.position.set(C.x,C.y+_+.055,C.z),z.lookAt(Re.x,Re.y+_+.055,Re.z),j.add(z)}}}let Ye=new et({color:"#6b4730",roughness:.92});for(let he=0;he<6;he++){let U=4.35+he*.95,Re=Math.sin(he*.75)*.28,Ce=pn(Re,U),C=new Y(new _t(.36,.4,.08,12),Ye);C.scale.set(1.2,1,.72),C.position.set(Re,Ce+.015,U),C.rotation.y=he%2?.14:-.14,C.receiveShadow=!0,j.add(C)}Qt(j),e.add(j);let ot=new je,ue=new et({color:"#5c392b",roughness:.52,metalness:.38}),me=new It({color:new oe(3,1.45,.45)}),ze=new et({color:"#8798ae",roughness:.93});for(let he=0;he<48;he++){let U=9.8+he*.86,Re=3.1*Math.sin((U-10)*.24),Ce=new Y(new _t(.58,.62,.135,9),ze);if(Ce.scale.set(2.4,1,.62),Ce.position.set(Re,pn(Re,U)+.014,U),Ce.receiveShadow=!0,ot.add(Ce),he%5===0)for(let C of[-1,1]){let _=Re+C*2.1,G=pn(_,U);for(let[z,L,V,Q,H]of[[.09,.13,1.6,.8,ue],[.18,.15,.41,1.69,me],[.025,.3,.23,2,ue],[.02,.28,.2,2.06,se]]){let ee=new Y(new _t(z,L,V,6),H);ee.position.set(_,G+Q,U),ot.add(ee)}}}Qt(ot),e.add(ot);let Oe=$y(),Ae=new et({vertexColors:!0,roughness:.85,flatShading:!0}),Ke=Si(2026),dt=[],ge=0;for(;dt.length<470&&ge++<6e3;){let he=12+Math.pow(Ke(),.87)*82,U=Ke()*Math.PI*2,Re=Math.sin(U)*he,Ce=Math.cos(U)*he;Ce>0&&he<22&&Math.abs(Re)<11||Math.hypot(Re-Cc[0],Ce-Cc[1])<3.8||Ce>-16&&Ce<-5&&Math.abs(Re-8)<2.1||cu.some(([C,_])=>Math.hypot(Re-C,Ce-_)<3.4)||Ce>8&&Ce<54&&Math.abs(Re-3.1*Math.sin((Ce-10)*.24))<4.2||hu.some(C=>Math.hypot(C.x-Re,C.z-Ce)<6*C.s)||dt.some(C=>Math.hypot(C.x-Re,C.z-Ce)<2.2)||dt.push({x:Re,z:Ce,s:.74+Ke()*1.13+(he>40?.55:0),ry:Ke()*6.28})}let fe=new dn(Oe,Ae,dt.length),_e=new vt,be=new sn,Pe=new R,tt=new R;dt.forEach((he,U)=>{be.setFromAxisAngle(new R(0,1,0),he.ry),Pe.set(he.s,he.s*(.9+Ke()*.35),he.s),tt.set(he.x,pn(he.x,he.z)-.1,he.z),_e.compose(tt,be,Pe),fe.setMatrixAt(U,_e),fe.setColorAt(U,new oe().setScalar(.68+.32*Math.sin(he.x*2+he.z)**2)),Math.hypot(he.x,he.z)<14&&p(he.x,he.z,he.s*1.7,"#243268bb")}),fe.castShadow=!0,fe.receiveShadow=!0,e.add(fe);let Je=Gf(i,pn,De);function Ge(he,U){P(he);let{day:Re,gold:Ce}=i.light;for(let C of J)C.color.setRGB(1+3.5*Re+3.8*Ce,1+3.1*Re+.92*Ce,1+1.63*Re);h.color.setRGB(1+.52*Re+.28*Ce,1+.26*Re,1),h.roughness=.88-Re*.17,h.emissiveIntensity=1-.96*Re,Je(U),O.uniforms.uTime.value=U}return i.scene.add(e),{group:e,ground:g,update:Ge,paw:b}}function $y(){let i=[],e=(s,r)=>{let o=s.attributes.position,a=new Float32Array(o.count*3),l=new oe;for(let c=0;c<o.count;c++)r(l,o.getX(c),o.getY(c),o.getZ(c)),a.set([l.r,l.g,l.b],c*3);return s.setAttribute("color",new Mt(a,3)),s},t=new _t(.1,.15,.8,6);t.translate(0,.4,0),i.push(e(t,s=>s.set("#3d2a1d")));let n=[[1.12,1.28,.35],[1.07,1.26,.84],[.89,1.17,1.32],[.72,1.12,1.76],[.55,1,2.21],[.36,.85,2.64]];for(let[s,r,o]of n){let a=new Ot(s,r,16,6);a.translate(0,o+r/2,0);let l=a.attributes.position;for(let c=0;c<l.count;c++){let h=l.getY(c)-o,f=l.getX(c),u=l.getZ(c),m=Math.atan2(u,f),g=Math.cos(m*7+o*3),v=(1-h/r)**2*(.17*g+.05*Math.sin(3*m+o));l.setXYZ(c,f*(1+v),o+h-v,u*(1+v))}a.computeVertexNormals(),a.rotateY(o*2.5),i.push(e(a,(c,h,f,u)=>{let m=(f-o)/r;m>.12+.11*Math.sin(h*7+u*5)?c.set("#abc8ed").multiplyScalar(.35+Math.min(.62,m)):c.set("#10304a")}))}return zs(i.map(s=>s.toNonIndexed()))}var kf=["#6b3f26","#7a2e2a","#4f5d3a","#5b4636"];function Vf(i){let e=new je,t=[],n=new et({color:"#f2f6ff",roughness:.75}),s=new et({color:"#efe6d6",roughness:.7}),r=new et({color:"#2a1a12",roughness:.8}),o=new et({color:"#6d6a72",roughness:.95}),a=new vi({color:"#dff0ff",roughness:.15,metalness:.05,transparent:!0,opacity:.85,clearcoat:1}),l=new et({color:"#593620",roughness:.92}),c=new pt(.055,8,6),h=new Ot(.036,.28,5);h.rotateX(Math.PI);let f=bn();hu.forEach((E,T)=>{let x=new je,b=Gr(kf[T%kf.length]).clone();b.needsUpdate=!0,b.repeat.set(2,1.4);let P=new et({map:b,bumpMap:b,bumpScale:.035,roughness:.8}),N=new Y(new lt(3.6,2.3,3),P);N.position.y=2.3/2,N.castShadow=N.receiveShadow=!0,x.add(N);let F=new Y(new lt(3.6+.2,.35,3+.2),o);F.position.y=.1,x.add(F);let k=new $n;k.moveTo(-3.6/2,0),k.lineTo(3.6/2,0),k.lineTo(0,1.6),k.closePath();let D=new Kn(k,{depth:3,bevelEnabled:!1});D.translate(0,2.3,-3/2);let O=new Y(D,P);O.castShadow=!0,x.add(O);let Z=Math.atan2(1.6,3.6/2),J=Math.hypot(3.6/2,1.6)+.45,te=Ac().clone();te.needsUpdate=!0,te.repeat.set(2,2);let j=new et({map:te,roughness:.8});for(let _ of[-1,1]){let G=new Y(new lt(J,.12,3.7),j);G.position.set(_*(3.6/4+.08),2.3+1.6/2+.02,0),G.rotation.z=-_*Z,G.castShadow=!0,x.add(G);let z=new Y(new lt(J-.1,.16,3+.78),n);z.position.set(_*(3.6/4+.12),2.3+1.6/2+.15,0),z.rotation.z=-_*Z,z.castShadow=!0,x.add(z);let L=new Y(new _t(.1,.1,3+.78,8),n);L.rotation.x=Math.PI/2,L.position.set(_*(3.6/2+.3),2.3-.12,0),x.add(L)}let ie=new Y(new _t(.14,.14,3+.78,8),n);ie.rotation.x=Math.PI/2,ie.position.y=2.3+1.6+.13,x.add(ie);let se=new Y(new lt(.45,1.3,.45),o);se.position.set(3.6*.24,2.3+1.6*.75,-3*.15),se.castShadow=!0,x.add(se);let Le=new Y(new lt(.55,.12,.55),n);Le.position.set(se.position.x,se.position.y+.7,se.position.z),x.add(Le);let Fe=new R(se.position.x,se.position.y+.8,se.position.z),De=new Y(new lt(.75,1.35,.08),new et({color:"#4a2516",roughness:.7}));De.position.set(-3.6*.22,.7,3/2+.03),x.add(De);let Ye=new Y(new lt(1.12,.08,.56),n);Ye.position.set(De.position.x,1.56,3/2+.26),Ye.rotation.x=.22,x.add(Ye);let ot=new Y(new pt(.06,8,6),new It({color:new oe(2,1.45,.7)}));ot.position.set(De.position.x+.48,1.32,3/2+.12),x.add(ot);let ue=new Y(new pt(.04,8,6),new et({color:"#d9a74a",metalness:1,roughness:.3}));ue.position.set(De.position.x+.26,.68,3/2+.09),x.add(ue);for(let _=0;_<9;_++){let G=-1.65+_/8*3.3;for(let z of[-1,1]){let L=new Y(h,a),V=.65+(_*37+T*13)%10*.07;L.scale.set(1,V,1),L.position.set(z*(3.6/2+.31),2.3-.28-V*.06,G),x.add(L)}}for(let _=0;_<2;_++)for(let G=0;G<4-_;G++){let z=new Y(new _t(.07,.075,.55,7),l);z.rotation.x=Math.PI/2,z.position.set(3.6/2+.16+_*.06,.22+_*.12,-3*.28+G*.15+_*.07),x.add(z)}let me=new It({color:new oe(2,.4,.3)}),ze=new Y(new Ct(.2,.065,8,20),new et({color:"#1f5a35",roughness:.8}));ze.position.set(De.position.x,1.05,3/2+.12),x.add(ze);let Oe=new Y(new pt(.06,8,6),new et({color:"#c9343f"}));Oe.position.set(De.position.x,.86,3/2+.16),x.add(Oe);for(let _=0;_<6;_++){let G=new Y(new pt(.025,6,4),me),z=_/6*Math.PI*2;G.position.set(De.position.x+Math.cos(z)*.2,1.05+Math.sin(z)*.2,3/2+.18),x.add(G)}let Ae=new et({color:"#261408",emissive:new oe("#ffaa4c"),emissiveIntensity:1.55,roughness:.35}),Ke=r,dt=[],ge=(_,G,z,L=0)=>{let V=new je,Q=new Y(new Ui(.75,.85),Ae);V.add(Q);let H=new Y(new lt(.8,.05,.05),Ke);V.add(H);let ee=new Y(new lt(.05,.9,.05),Ke);V.add(ee);let ve=new Y(new lt(.95,.08,.18),s);ve.position.set(0,-.47,.05),V.add(ve);let Be=new Y(new lt(.95,.06,.2),n);Be.position.set(0,-.41,.06),V.add(Be);let xe=new Y(new lt(.95,.07,.12),s);xe.position.set(0,.47,.03),V.add(xe);let Ee=new nn(new Kt({map:f,color:new oe("#ffae55"),transparent:!0,opacity:.55,depthWrite:!1,blending:Bt}));Ee.scale.set(2.4,2.2,1),Ee.position.z=.3,V.add(Ee),V.position.set(_,G,z),V.rotation.y=L,Qt(V),x.add(V),dt.push(Ee)};ge(3.6*.2,1.35,3/2+.01),ge(-3.6/2-.01,1.35,0,-Math.PI/2),ge(3.6/2+.01,1.35,0,Math.PI/2),ge(-.81,1.35,-3/2-.01,Math.PI),ge(.81,1.35,-3/2-.01,Math.PI);let fe=new Y(new Ps(.28,20),Ae);fe.position.set(0,2.3+.6,3/2+.01),x.add(fe);let _e=new Y(new Ct(.288,.037,8,32),s);_e.position.copy(fe.position),_e.position.z+=.024,x.add(_e);for(let _ of[0,Math.PI/2]){let G=new Y(new lt(.55,.035,.04),r);G.position.copy(_e.position),G.rotation.z=_,x.add(G)}for(let _ of[-1,1]){let G=new Y(new lt(.25,.84,.06),l);G.position.set(3.6*.2+_*.54,1.35,3/2+.04),x.add(G);for(let L of[1.08,1.62]){let V=new Y(new lt(.26,.06,.04),s);V.position.set(G.position.x,L,3/2+.09),x.add(V)}let z=new Y(new lt(.105,2.3,.105),l);z.position.set(_*(3.6/2-.04),2.3/2,3/2+.017),x.add(z)}let be=new je;x.add(be),be.add(De,ue,ze,Oe),be.userData.interactive={hint:"推门进入暖冬小屋",onClick:()=>i.events.emit("cabin",De)},Qt(x);let Pe=[],tt=25,Je=3.6/2+.28;for(let _=0;_<tt;_++){let G=_/(tt-1),z=-Je+G*Je*2,L=2.3-.08+(1.6+.2)*(1-Math.abs(z)/Je);Pe.push(new R(z,L,3/2+.4))}let Ge=new dn(c,new It({color:16777215}),Pe.length),he=new vt;Pe.forEach((_,G)=>{he.makeTranslation(_.x,_.y,_.z),Ge.setMatrixAt(G,he),Ge.setColorAt(G,new oe(1,1,1))}),x.add(Ge);let U=pn(E.x,E.z)-.25;x.position.set(E.x,U,E.z),x.rotation.y=E.ry,x.scale.setScalar(E.s),e.add(x);let Re=new Y(new Ui(4.2,4.5),new It({map:f,color:"#ff9436",transparent:!0,depthWrite:!1,blending:Bt}));Re.rotation.x=-Math.PI/2,Re.position.set(.4,.31,2.1),Re.raycast=()=>{},x.add(Re);let Ce=new gn("#ff9b45",1.8,4.8,1.7);Ce.position.set(-.2,1.48,2.32),x.add(Ce);let C={porchLight:Ce,spill:Re,porchLamp:ot,group:x,winMat:Ae,windows:dt,eaveMesh:Ge,on:!0,level:1,chimTop:Fe,idx:T};x.userData.interactive={hint:"小木屋 · 点击开关灯",onClick:()=>g(C)},i.interactive.push(x),t.push(C)});let u=[new oe(2,.35,.32),new oe(.35,1.8,.55),new oe(2.1,1.5,.45),new oe(.45,.85,2.2),new oe(1.9,.55,1.4)],m=new oe;function g(E){i.events.emit("stamp","house"),E.on=!E.on,i.audio.bell(E.on?1046.5:523.25,void 0,{gain:.12,dur:1.4,ratio:2,index:1}),i.tween({from:E.level,to:E.on?1:0,duration:.6,onUpdate:T=>E.level=T})}let v=0,d=new R;function p(E,T){v+=E;let y=v>.22;y&&(v=0);for(let S of t){let M=(1-.76*i.light.day)*(.92+.08*Math.sin(T*7+S.idx*3)*Math.sin(T*3.3+S.idx));S.porchLight.intensity=1.85*S.level*M,S.spill.material.opacity=.42*S.level*M,S.porchLamp.visible=S.level>.1,S.winMat.emissiveIntensity=2.08*S.level*M+.02;for(let w of S.windows)w.material.opacity=.62*S.level*M;for(let w=0;w<S.eaveMesh.count;w++){let x=.5+.5*Math.sin(T*3+w*.9+S.idx);m.copy(u[(w+S.idx)%u.length]).multiplyScalar((.25+x*.9)*S.level+.03),S.eaveMesh.setColorAt(w,m)}S.eaveMesh.instanceColor.needsUpdate=!0,y&&(d.copy(S.chimTop),S.group.localToWorld(d),i.smoke.emit(d,.5+Math.random()*.3))}}return i.scene.add(e),{group:e,houses:t,update:p}}var _n={baseY:.85,topY:6.8,baseR:2.55,starY:7.08};function Vs(i){let e=(_n.topY-i)/(_n.topY-_n.baseY);return Math.max(0,_n.baseR*Math.min(1.05,Math.max(0,e)))}var uu=["C5","D5","E5","G5","A5","C6","D6","E6","G6","A6","C7"],fu=["#c9243a","#d9a74a","#e9ebf2","#2a5bd7","#1f8a52","#8e1b5e","#f08bb0","#5fcfff"],Xf=[{id:"ball",name:"彩球"},{id:"bell",name:"铃铛"},{id:"cane",name:"拐杖糖"},{id:"star",name:"星星"},{id:"snowflake",name:"雪花"},{id:"heart",name:"爱心"},{id:"gift",name:"小礼盒"}],Ws=[{id:"warm",name:"暖光"},{id:"rainbow",name:"彩虹流光"},{id:"twinkle",name:"星光闪烁"},{id:"chase",name:"跑马追逐"},{id:"breathe",name:"呼吸"},{id:"music",name:"音乐律动"}],Pc=null;function qf(){if(Pc)return Pc;let i=(r,o,a=5)=>{let l=new $n;for(let c=0;c<a*2;c++){let h=c%2?o:r,f=c/(a*2)*Math.PI*2+Math.PI/2;c?l.lineTo(Math.cos(f)*h,Math.sin(f)*h):l.moveTo(Math.cos(f)*h,Math.sin(f)*h)}return l.closePath(),l},e=new $n;e.moveTo(0,-.9),e.bezierCurveTo(-.15,-.65,-1,-.3,-1,.25),e.bezierCurveTo(-1,.75,-.45,.95,0,.55),e.bezierCurveTo(.45,.95,1,.75,1,.25),e.bezierCurveTo(1,-.3,.15,-.65,0,-.9);let t=[[0,1],[.18,.98],[.32,.88],[.4,.6],[.48,.25],[.62,.05],[.72,-.02],[.68,-.08],[0,-.08]].map(([r,o])=>new we(r,o)),n=new Cn([new R(0,-1.6,0),new R(0,-.6,0),new R(0,.1,0),new R(.12,.38,0),new R(.4,.45,0),new R(.6,.25,0),new R(.62,.02,0)]),s=[];for(let r=0;r<3;r++){let o=new lt(.1,2,.06);o.rotateZ(r*Math.PI/3),s.push(o);for(let a of[-1,1])for(let l of[.55,-.55]){let c=new lt(.07,.5,.05);c.rotateZ(a*.75),c.translate(a*.14,l+Math.sign(l)*.12,0),c.rotateZ(r*Math.PI/3),s.push(c)}}return Pc={ball:new pt(1,32,22),cap:new _t(.3,.3,.28,14),hook:new Ct(.13,.035,6,14),band:new Ct(1,.06,8,40),bell:new To(t,28),clapper:new pt(.16,12,10),cane:new Hn(n,48,.12,10,!1),star:new Kn(i(1,.45),{depth:.28,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:2}).center(),heart:new Kn(e,{depth:.35,bevelEnabled:!0,bevelSize:.1,bevelThickness:.1,bevelSegments:3,curveSegments:24}).center(),flake:zs(s),box:new lt(1,1,1),topStar:new Kn(i(.58,.25),{depth:.12,bevelEnabled:!0,bevelSize:.045,bevelThickness:.05,bevelSegments:3}).center()},Pc}var du=new Map,Ic=null;function es(i,e="gloss"){let t=i+e;if(du.has(t))return du.get(t);let n=new oe(i),s;return e==="gloss"?s=new vi({color:n,metalness:.3,roughness:.14,clearcoat:1,clearcoatRoughness:.09,envMapIntensity:.57}):e==="metal"?s=new et({color:n,metalness:.94,roughness:.21,envMapIntensity:.68}):e==="satin"?s=new et({color:n,metalness:.65,roughness:.42}):e==="glow"?s=new et({color:n,emissive:n,emissiveIntensity:.9,metalness:.3,roughness:.35}):e==="candy"&&(s=new vi({map:Or(),roughness:.25,clearcoat:1})),Ic&&(s.envMap=Ic,s.envMapIntensity=e==="metal"?1.1:.85),du.set(t,s),s}function Wf(i,e,t=.16,n){let s=qf(),r=new je,o=new je;r.add(o);let a=es("#d9a74a","metal"),l=(h,f,u=0,m=0,g=0,v=1)=>{let d=new Y(h,f);return d.position.set(u,m,g),d.scale.setScalar(v),d.castShadow=!0,o.add(d),d},c=l(s.hook,a,0,-.02,0,t*.5);if(c.castShadow=!1,i==="ball"){let h=n||"gloss";if(l(s.ball,es(e,h),0,-t-.07,0,t),l(s.cap,a,0,-.07,0,t*.6),h!=="metal"&&Math.random()<.35){let f=l(s.band,a,0,-t-.07,0,t*1);f.rotation.x=Math.PI/2,f.scale.z=t*.6}}else if(i==="bell")l(s.bell,es(e,n||"metal"),0,-t*1.1,0,t*1.1),l(s.clapper,a,0,-t*1.18,0,t);else if(i==="cane"){let h=l(s.cane,es("#fff","candy"),-t*.62*.9,-t*.45,0,t*.9);h.rotation.y=Math.PI,h.position.x=t*.55}else if(i==="star")l(s.star,es(e,n||"glow"),0,-t-.04,0,t);else if(i==="heart")l(s.heart,es(e,n||"gloss"),0,-t-.04,0,t*.95);else if(i==="snowflake")l(s.flake,es(e==="#d9a74a"?e:"#e9f3ff","glow"),0,-t-.04,0,t);else if(i==="gift"){let h=t*1.5;l(s.box,es(e,"satin"),0,-h*.55,0,h),l(s.box,a,0,-h*.55,0,1).scale.set(h*1.04,h*1.04,h*.2),l(s.box,a,0,-h*.55,0,1).scale.set(h*.2,h*1.04,h*1.04)}return r.userData.orn={swing:0,phase:Math.random()*10},r}function Yf(i){Ic=i.envMap;let e=new je;e.name="tree";let t=Si(1225),n=_n.topY-_n.baseY,s=new Y(new _t(.2,.32,1.4,12),new et({color:"#4a2e1c",roughness:.9}));s.position.y=.6,s.castShadow=!0,e.add(s);let r=new _t(1.75,2,.07,64,1),o=r.attributes.position;for(let K=0;K<o.count;K++){let ce=o.getX(K),Me=o.getZ(K),Xe=Math.atan2(Me,ce);Math.hypot(ce,Me)>1.8&&o.setY(K,o.getY(K)+Math.sin(Xe*12)*.035)}r.computeVertexNormals();let a=new Y(r,new vi({color:"#a1172c",roughness:.92,sheen:.65,sheenColor:"#ef8890"}));a.position.y=.035,a.receiveShadow=!0,e.add(a);let l=new Y(new Ct(1.95,.08,10,80),new et({color:"#f5f2ec",roughness:1}));l.rotation.x=Math.PI/2,l.position.y=.06,e.add(l);let c=new et({vertexColors:!0,roughness:.82,flatShading:!0,side:fn}),h=[],f=9,u=new oe("#092818"),m=new oe("#1c5631"),g=new oe;for(let K=0;K<f;K++){let ce=_n.baseY+K*(n-.6)/f,Me=1.35-K*.04,Xe=Vs(ce)+.12,nt=new Ot(Xe,Me,44,5,!0);nt.translate(0,ce+Me/2,0);let ut=nt.attributes.position,X=new Float32Array(ut.count*3);for(let le=0;le<ut.count;le++){let ht=ut.getX(le),st=ut.getY(le),Et=ut.getZ(le),mt=(st-ce)/Me,Gt=Math.atan2(Et,ht),Jt=Math.sin(ht*7.1+st*3.3)*Math.cos(Et*6.7-st*2.1),qt=1+(.068*Math.sin(Gt*11+K*1.3)+Jt*.05)*(1-mt);ht*=qt,Et*=qt,st+=(1-mt)*(-.12*Math.max(0,Math.sin(Gt*11+K*1.3)))+Jt*.035,ut.setXYZ(le,ht,st,Et),g.copy(u).lerp(m,Math.min(1,(1-mt)*.55+(Jt*.5+.5)*.35)),X.set([g.r,g.g,g.b],le*3)}nt.setAttribute("color",new Mt(X,3)),h.push(nt)}let v=new Y(zs(h),c);v.geometry.computeVertexNormals(),v.castShadow=!0,v.receiveShadow=!0,e.add(v);let d=6100,p=new Ot(.034,.32,4,1);p.translate(0,.16,0);let E=new dn(p,new et({roughness:.8,flatShading:!0}),d),T=new R(0,1,0),y=new R,S=new sn,M=new vt,w=new R,x=new R,b=[];for(let K=0;K<d;K++){let ce=_n.topY-.15-(n-.1)*Math.sqrt(t()),Me=t()*Math.PI*2,Xe=Vs(ce),nt=Xe*(.78+t()*.23);w.set(Math.cos(Me)*nt,ce,Math.sin(Me)*nt),y.set(Math.cos(Me+(t()-.5)*.8),-.15-t()*.45+.2,Math.sin(Me+(t()-.5)*.8)).normalize(),S.setFromUnitVectors(T,y);let ut=.6+t()*.7*(.6+Xe/_n.baseR*.6);x.set(ut,ut*(.8+t()*.5),ut),M.compose(w,S,x),E.setMatrixAt(K,M),g.setHSL(.37+t()*.05,.52+t()*.18,.043+t()*.062),E.setColorAt(K,g),t()<.08&&b.push(w.clone().addScaledVector(y,.21*ut))}E.castShadow=!0,e.add(E);let P=new wo(.075,1),N=f*11+b.length,F=new dn(P,new et({color:"#dbe7fa",roughness:.82}),N),k=0;for(let K=0;K<f;K++){let ce=_n.baseY+K*(n-.6)/f,Me=Vs(ce)+.12;for(let Xe=0;Xe<11;Xe++){let nt=(Math.PI/2-K*1.3+Math.PI*2*Xe)/11,ut=Me*1.04;w.set(Math.cos(nt)*ut,ce-.04,Math.sin(nt)*ut),S.setFromAxisAngle(T,t()*6);let X=.55+t()*.45;x.set(X*2.55,X*.57,X*2.15),M.compose(w,S,x),F.setMatrixAt(k++,M)}}for(let K of b){S.setFromAxisAngle(T,t()*6);let ce=.32+t()*.35;x.set(ce*1.25,ce*.38,ce*1.25),M.compose(K,S,x),F.setMatrixAt(k++,M)}F.castShadow=!0,e.add(F);let D=new Y(new Ot(_n.baseR*1.02,n,32,1,!0).translate(0,_n.baseY+n/2,0),new It({visible:!1,side:fn}));e.add(D);let O=300,Z=[],J=[];for(let K=0;K<O;K++){let ce=K/(O-1),Me=_n.baseY+.12+ce*(n-.5),Xe=ce*Math.PI*2*9,nt=Vs(Me)+.24;Z.push(new R(Math.cos(Xe)*nt,Me-.05*Math.abs(Math.sin(Xe*2.5)),Math.sin(Xe)*nt)),J.push(ce)}let te=new dn(new pt(.048,10,8),new It({color:16777215}),O);Z.forEach((K,ce)=>{M.makeTranslation(K.x,K.y,K.z),te.setMatrixAt(ce,M),te.setColorAt(ce,new oe(1,1,1))}),e.add(te);let j=new Y(new Hn(new Cn(Z.filter((K,ce)=>ce%3===0)),600,.008,4),new et({color:"#10261a",roughness:.6}));e.add(j);let ie=new Tt,se=new Float32Array(O*3),Le=new Float32Array(O*3);Z.forEach((K,ce)=>se.set([K.x,K.y,K.z],ce*3)),ie.setAttribute("position",new Mt(se,3)),ie.setAttribute("aColor",new Mt(Le,3));let Fe=new Ft({uniforms:{uScale:i.pointScale,uSize:{value:.28}},vertexShader:`attribute vec3 aColor; uniform float uScale, uSize; varying vec3 vC;
      void main(){ vC = aColor; vec4 mv = modelViewMatrix*vec4(position,1.); gl_PointSize = uSize*uScale/-mv.z; gl_Position = projectionMatrix*mv; }`,fragmentShader:"varying vec3 vC; void main(){ float d = length(gl_PointCoord-.5); float a = pow(smoothstep(.5,0.,d), 2.2); gl_FragColor = vec4(vC*a, 1.); }",transparent:!0,depthWrite:!1,blending:Bt}),De=new Bn(ie,Fe);e.add(De);let Ye=[new oe(1.9,.28,.26),new oe(.32,1.7,.55),new oe(2,1.4,.4),new oe(.38,.72,2.1),new oe(1.9,.52,1.35),new oe(.38,1.6,1.85)],ot=new oe(1.85,1.12,.42),ue=Z.map(()=>Math.random()*100),me=Z.map(()=>1.5+Math.random()*3.5),ze=[];for(let K=0;K<=500;K++){let ce=K/500,Me=_n.baseY+.45+ce*(n-1.3),Xe=ce*Math.PI*2*4.5+Math.PI,nt=Vs(Me)+.26,ut=Math.sin(Xe/(Math.PI*2)*5%1*Math.PI)*.16;ze.push(new R(Math.cos(Xe)*nt,Me-ut,Math.sin(Xe)*nt))}let Oe=new Cn(ze),Ae=es("#e3b04f","metal"),Ke=new Y(new Hn(Oe,900,.022,6),Ae);e.add(Ke);let dt=1400,ge=new dn(new lt(.012,.1,.004),Ae,dt),fe=new On;for(let K=0;K<dt;K++)Oe.getPointAt(K/dt,w),w.x+=(t()-.5)*.06,w.y+=(t()-.5)*.06,w.z+=(t()-.5)*.06,fe.set(t()*6,t()*6,t()*6),S.setFromEuler(fe),x.setScalar(.7+t()*.8),M.compose(w,S,x),ge.setMatrixAt(K,M);e.add(ge);let _e=[];for(let K=0;K<520;K++){let ce=K/520,Me=_n.baseY+.3+ce*(n-1),Xe=ce*Math.PI*2*5.5+Math.PI/2,nt=Vs(Me)+.23,ut=Math.sin(Xe/(Math.PI*2)*6%1*Math.PI)*.12;_e.push(new R(Math.cos(Xe)*nt,Me-ut,Math.sin(Xe)*nt))}let be=new et({metalness:.85,roughness:.22,envMap:Ic,envMapIntensity:1}),Pe=new dn(new pt(.03,10,8),be,_e.length),tt=[new oe("#c41e30"),new oe("#e8e8f2"),new oe("#c41e30"),new oe("#d9a74a")];_e.forEach((K,ce)=>{M.makeTranslation(K.x,K.y,K.z),Pe.setMatrixAt(ce,M),Pe.setColorAt(ce,tt[ce%4])}),e.add(Pe);let Je=[],Ge=[],he=K=>{let ce=Math.round(jt.clamp((K-_n.baseY)/n,0,1)*(uu.length-1));return{name:uu[ce],freq:ei(uu[ce])}};function U(K,ce){let Me=he(K.position.y);K.userData.note=Me,K.userData.interactive={hint:ce?`我的装饰 · 敲一下 ♪ ${Me.name}`:`敲一敲 ♪ ${Me.name}`,onClick:()=>Re(K)},i.interactive.push(K),Je.push(K)}function Re(K){K.userData.orn.swing=1,i.audio.chime(K.userData.note.freq);let ce=K.getWorldPosition(new R);ce.y-=.2,i.sparks.burst(ce,{count:26,speed:1.4,color:new oe(2.4,2,1.2),life:.9,size:.06,gravity:.6}),Ve.push({pos:(K.position.y-_n.baseY)/n,strength:1.2,dir:0}),i.events.emit("orn-ring",K)}let Ce=67,C=["gloss","gloss","metal","satin"],_=["#ec1231","#c41023","#ffbe47","#f7c164","#fff4df","#ef2945","#ad0921","#1ab3ad"];for(let K=0;K<Ce;K++){let ce=(K+.5)/Ce,Me=_n.topY-.55-(n-.75)*Math.sqrt(ce),Xe=K*2.39996+t()*.3,nt=Vs(Me)+.37,ut=t(),X=ut<.66?"ball":ut<.76?"bell":ut<.84?"cane":ut<.92?"star":"snowflake",le=X==="ball"?.154+t()*.08*(nt/_n.baseR+.5):.15,ht=X==="bell"?t()<.6?"#d9a74a":"#e9ebf2":X==="star"?"#ffcf5a":_[Math.floor(t()*_.length)],st=Wf(X,ht,le,X==="ball"?C[Math.floor(t()*C.length)]:void 0);st.position.set(Math.cos(Xe)*nt,Me,Math.sin(Xe)*nt),st.rotation.y=-Xe+Math.PI/2,e.add(st),U(st,!1)}let G=qf(),z=new je,L=new et({color:"#ffd36b",emissive:"#ffaa22",emissiveIntensity:1.45,metalness:.65,roughness:.25}),V=new je,Q=new Y(G.topStar,L);V.add(Q),z.add(V);let H=new nn(new Kt({map:Pf(),color:new oe(1.25,.95,.45),transparent:!0,opacity:.28,depthWrite:!1,blending:Bt}));H.scale.setScalar(2.6),z.add(H);let ee=new nn(new Kt({map:bn(),color:new oe(1.1,.8,.35),transparent:!0,opacity:.42,depthWrite:!1,blending:Bt}));ee.scale.setScalar(2.8),z.add(ee);let ve=new gn("#ffcf85",6.5,12,1.8);z.add(ve),z.position.y=_n.starY,e.add(z),z.userData.interactive={hint:"树顶星 · 点击切换灯光",onClick:()=>i.app.cycleLightMode(!0)},i.interactive.push(z);let Be="warm",xe=0,Ee=0,Ve=[],Ue=new oe;function $e(K,ce,Me){let Xe=J[K],nt=Ye[K%Ye.length];switch(Be){case"warm":{let ut=.85+.15*Math.sin(ce*2.2+ue[K]);return Me.copy(ot).multiplyScalar(ut)}case"rainbow":return Me.setHSL(((Xe*3-ce*.22)%1+1)%1,.95,.5),Me.multiplyScalar(1.8);case"twinkle":{let ut=.15+1.2*Math.pow(.5+.5*Math.sin(ce*me[K]+ue[K]),5);return Me.copy(nt).multiplyScalar(ut)}case"chase":{let ut=(K+Math.floor(ce*14))%7<2;return Me.copy(nt).multiplyScalar(ut?1.25:.12)}case"breathe":{let ut=.15+1*(.5+.5*Math.sin(ce*1.7));return Me.copy(K%2?ot:nt).multiplyScalar(ut)}case"music":{let ut=.18;for(let X of Ve){let le=Xe-X.pos;ut+=Math.exp(-(le*le)/.004)*X.strength*1.4}return Me.copy(nt).multiplyScalar(Math.min(ut,2.2)),Me}}return Me.copy(ot)}function q(K,ce){xe=Math.max(0,xe-K*1.4),Ee=Math.max(0,Ee-K*2.5);for(let Xe=Ve.length-1;Xe>=0;Xe--){let nt=Ve[Xe];nt.pos+=nt.dir===0?0:K*1.4,nt.strength-=K*(nt.dir===0?1.4:.9),nt.strength<=0&&Ve.splice(Xe,1)}for(let Xe=0;Xe<O;Xe++)$e(Xe,ce,Ue),xe>0&&Ue.multiplyScalar(1+xe*.7),te.setColorAt(Xe,Ue),Le[Xe*3]=Ue.r*.22,Le[Xe*3+1]=Ue.g*.22,Le[Xe*3+2]=Ue.b*.22;te.instanceColor.needsUpdate=!0,ie.attributes.aColor.needsUpdate=!0,V.rotation.y=Math.atan2(i.camera.position.x,i.camera.position.z)+.13*Math.sin(ce*1.4);let Me=1+Ee*.2+Math.sin(ce*2)*.03;z.scale.setScalar(Me),L.emissiveIntensity=1.05+Ee*1.1+xe*.8,H.material.rotation=ce*.08,H.material.opacity=.24+Math.sin(ce*1.3)*.05+Ee*.16,ee.material.opacity=.36+Ee*.18,ve.intensity=6.5+Ee*4+xe*4;for(let Xe of Je){let nt=Xe.userData.orn;nt.swing*=Math.exp(-K*1.6),Xe.children[0].rotation.z=Math.sin(ce*7+nt.phase)*nt.swing*.55+Math.sin(ce*1.1+nt.phase)*.03*i.state.windAbs,Xe.children[0].rotation.x=Math.cos(ce*5.3+nt.phase)*nt.swing*.3}}function Ie(K){let ce=jt.clamp((Math.log2(K)-Math.log2(400))/2.2,0,1);Ve.push({pos:ce,strength:1,dir:0}),Ee=Math.min(1,Ee+.35)}function pe(K){Be=K,xe=.8,Ee=1}function We(K,ce,Me,{save:Xe=!0,animate:nt=!0}={}){let ut=new R(Me.x,0,Me.z).normalize(),X=Wf(K,ce,.17);return X.position.copy(Me).addScaledVector(ut,.37),X.rotation.y=-Math.atan2(ut.z,ut.x)+Math.PI/2,e.add(X),U(X,!0),Ge.push({o:X,data:{type:K,color:ce,p:[+X.position.x.toFixed(3),+X.position.y.toFixed(3),+X.position.z.toFixed(3)]}}),nt&&(X.scale.setScalar(.001),i.tween({duration:.6,ease:Gi.outBack,onUpdate:le=>X.scale.setScalar(Math.max(.001,le))}),X.userData.orn.swing=.8,i.audio.chime(X.userData.note.freq)),Xe&&de(),X}function I(K){let{o:ce}=K;e.remove(ce),Je.splice(Je.indexOf(ce),1),i.interactive.splice(i.interactive.indexOf(ce),1)}function B(){let K=Ge.pop();return K?(I(K),de(),!0):!1}function re(){for(;Ge.length;)I(Ge.pop());de()}function de(){try{localStorage.setItem("xmas.ornaments",JSON.stringify(Ge.map(K=>K.data)))}catch{}}try{let K=JSON.parse(localStorage.getItem("xmas.ornaments")||"[]");for(let ce of K)We(ce.type,ce.color,new R(...ce.p),{save:!1,animate:!1}).position.set(...ce.p)}catch{}return i.scene.add(e),{group:e,collider:D,star:z,ornaments:Je,update:q,onNote:Ie,setMode:pe,addOrnament:We,undo:B,clearUser:re,flash:(K=1)=>{xe=Math.max(xe,K),Ee=1},get mode(){return Be},get userCount(){return Ge.length},starWorld:()=>z.getWorldPosition(new R)}}var Lc=[{icon:"🧣",title:"手工羊绒红围巾",text:"北极精灵一针一线织成的暖意，愿这个冬天所有的风雪都被温柔挡在门外。"},{icon:"☕",title:"肉桂热可可券",text:"凭此券可兑换一杯冒着热气、顶着绵软棉花糖的圣诞热可可，随时生效！"},{icon:"🔮",title:"永不融化的雪花球",text:"把今夜的星光、松香与笑声封存其中，摇一摇就会下起只属于你的雪。"},{icon:"🧦",title:"装满好运的圣诞袜",text:"里面塞满了一整年的小确幸：早睡早起、烦恼清零、灵感源源不断。"},{icon:"🍪",title:"姜饼人烘焙秘方",text:"三勺蜂蜜、一点肉桂、还有刚刚好烤出金黄酥脆的耐心——甜度满分！"},{icon:"🎫",title:"极地特快黄金车票",text:"开往北极村的午夜专列为你预留了靠窗席位，沿途将穿过一整片翠绿极光。"},{icon:"🎶",title:"森林八音盒",text:"拧紧发条就会奏响《平安夜》，愿你往后的每个夜晚都安稳好梦。"},{icon:"🌟",title:"许愿星碎片",text:"这是圣诞老人从银河里悄悄摘下的一角，藏在口袋里，愿望会实现得更快一点。"},{icon:"🦌",title:"鲁道夫的发光铃铛",text:"红鼻子驯鹿亲赠的幸运铃，迷路的时候摇一摇，前方自有光亮指引。"}],Zf=["圣诞快乐！今天我终于没有融化～","别戳我啦，胡萝卜鼻子要掉下来了！","嘘——听说敲圣诞树上的挂件能弹钢琴！","我最喜欢看小火车绕着树跑圈啦 🚂","刚刚是不是有流星飞过去了？快去邮筒许个愿吧！","想看极光吗？抬头点一下月亮试试 🌙","我的围巾好看吗？是红白圣诞限定款！","按空格键可以召唤圣诞老人哦，飞过时记得点他！","好冷啊…开玩笑的，我是雪人，越冷越精神 ❄️"];function vs({w:i=.65,h:e=.55,d:t=.65,base:n="#b91c2c",accent:s="#f6d58e",pattern:r="stripes",ribbon:o="#e5b54f"}={}){let a=new je,l=If(n,s,r),c=new et({map:l,bumpMap:l,bumpScale:.0014,roughness:.49,metalness:.05}),h=new et({color:o,roughness:.3,metalness:.45}),f=new Y(new lt(i,e,t),c);f.position.y=e/2,f.castShadow=f.receiveShadow=!0,a.add(f);let u=Math.min(i,t)*.16,m=new Y(new lt(i+.015,e+.005,u),h);m.position.y=e/2,a.add(m);let g=new Y(new lt(u,e+.005,t+.015),h);g.position.y=e/2,a.add(g);let v=new je;v.position.set(0,e,0);let d=Math.max(.11,e*.24),p=new Y(new lt(i+.06,d,t+.06),c);p.position.y=d/2-.03,p.castShadow=!0,v.add(p);let E=new Y(new lt(i+.075,d+.01,u),h);E.position.y=p.position.y,v.add(E);let T=new Y(new lt(u,d+.01,t+.075),h);T.position.y=p.position.y,v.add(T);let y=new je;y.position.y=d-.01;let S=new Ct(u*1.15,u*.34,8,18);for(let x=0;x<4;x++){let b=new Y(S,h),P=x/4*Math.PI*2+Math.PI/4;b.rotation.set(.45,P,.35),b.position.set(Math.cos(P)*u*.7,u*.45,Math.sin(P)*u*.7),b.scale.set(1.1,.75,.7),y.add(b)}let M=new Y(new pt(u*.55,10,8),h);M.position.y=u*.25,y.add(M),Qt(y),Qt(v),Qt(a),v.add(y),a.add(v);let w=new nn(new Kt({map:bn(),color:new oe(2.4,1.8,.8),transparent:!0,opacity:0,depthWrite:!1,blending:Bt}));return w.position.y=e*.95,w.scale.setScalar(Math.max(i,t)*2.2),a.add(w),a.userData.gift={lidGroup:v,innerGlow:w,opened:!1,h:e},a}function Jf(i){let e=new je;e.name="props";let t=[{x:1.35,z:1.15,ry:.4,w:.76,h:.58,d:.72,base:"#b91c2c",accent:"#f6d58e",pattern:"stripes",ribbon:"#f0c25c"},{x:-1.45,z:1.05,ry:-.35,w:.68,h:.72,d:.68,base:"#1a5e3c",accent:"#e7f2ea",pattern:"flakes",ribbon:"#d63544"},{x:.48,z:1.78,ry:.22,w:.62,h:.44,d:.52,base:"#21478a",accent:"#dbe9ff",pattern:"stars",ribbon:"#f6d58e"},{x:-.68,z:1.72,ry:-.5,w:.54,h:.5,d:.54,base:"#8e1b4d",accent:"#ffd3e2",pattern:"dots",ribbon:"#f7e5b7"},{x:1.95,z:-.25,ry:.9,w:.74,h:.64,d:.62,base:"#c48f32",accent:"#fff4d2",pattern:"plaid",ribbon:"#a81c2c"},{x:-1.85,z:-.45,ry:-.8,w:.64,h:.52,d:.72,base:"#7d1e2b",accent:"#236b43",pattern:"plaid",ribbon:"#f6d58e"},{x:.92,z:-1.55,ry:1.2,w:.7,h:.56,d:.64,base:"#235e4f",accent:"#f5d280",pattern:"zigzag",ribbon:"#e0424f"},{x:-.95,z:-1.5,ry:-1.1,w:.6,h:.66,d:.6,base:"#c9343f",accent:"#ffffff",pattern:"dots",ribbon:"#227a4d"},{x:.02,z:-2.35,ry:.15,w:.44,h:.36,d:.44,base:"#e8d7b8",accent:"#b92636",pattern:"stripes",ribbon:"#c9343f",stackY:0}],n=[["🌠","流星口袋","把一小片星空缝在口袋里，打开它，让流星一颗颗划过小镇。","放出流星",Te=>Te.meteorShow()],["🎼","极地指挥棒","让树尖跟着旋律起伏。下一曲的第一拍，整棵树都会回应你。","指挥音乐树",Te=>{Te.nextSong(),Te.setLightMode("music")}],["🎆","糖果烟花筒","六束糖果色的焰火，送给陪你看雪的人。","点燃烟花",Te=>Te.launchFireworks(6)],["❄️","冬日雪花球","晃动雪花球，风会卷起广场上的雪，灯光也跟着奔跑。","唤起风雪",Te=>{Te.setLightMode("chase"),Te.shakeGlobe()}],["🌌","极光水晶","把北方的光藏进水晶，释放时会染亮树上的每一盏灯。","点亮极光",Te=>{Te.setAurora(!0),Te.setLightMode("rainbow")}],["💌","北极邮戳","把眼前的小镇印成一张贺卡，写给你想念的人。","制作贺卡",Te=>Te.openModal("modal-card")]],s=[],r=[],o=[];function a(Te){for(let ke of o)ke.visible=!Te}let l=0;function c(Te,ke){Te.userData.interactive={hint:"圣诞礼物 · 点击拆开",onClick:()=>h(Te,ke)},i.interactive.push(Te),r.push(Te)}function h(Te,ke){let ft=Te.userData.gift,yt=Te.getWorldPosition(new R);yt.y+=ft.h*.9,i.audio.pop(),i.sparks.burst(yt,{count:75,speed:3.4,color:new oe(2.8,2,.8),life:1.5,size:.085,gravity:2.2}),i.sparks.burst(yt,{count:45,speed:2.8,color:new oe(2.6,.5,.7),life:1.3,size:.075,gravity:1.8}),ft.opened?i.tween({duration:.45,ease:Gi.outBounce,onUpdate:Wt=>{Te.scale.y=1+Math.sin(Wt*Math.PI)*.14}}):(ft.opened=!0,Te.userData.interactive.hint="已拆开的礼物 · 再看一次惊喜",i.tween({duration:.75,ease:Gi.outBack,onUpdate:Wt=>{ft.lidGroup.position.set(0,ft.h+Wt*.32,-Wt*.28),ft.lidGroup.rotation.x=-Wt*1.15,ft.innerGlow.material.opacity=Wt*.75}}));let $t=ke||Te.userData.surprise||Lc[l++%Lc.length];$t.run&&i.events.emit("stamp","drop"),Te.userData.surprise=$t,i.tween({duration:.48,onComplete:()=>i.events.emit("gift-open",$t)})}t.forEach((Te,ke)=>{let ft=vs(Te),yt=2.38/Math.hypot(Te.x,Te.z);ft.position.set(Te.x*yt,pn(Te.x*yt,Te.z*yt)+.01,Te.z*yt),ft.rotation.y=Te.ry,e.add(ft),c(ft,Lc[ke%Lc.length])});function f(Te){let ft=xs([{base:"#c9243a",accent:"#ffe6a8",pattern:"stars",ribbon:"#f6d58e"},{base:"#1d6945",accent:"#fff4d6",pattern:"stripes",ribbon:"#e03e4b"},{base:"#274d99",accent:"#ffffff",pattern:"flakes",ribbon:"#f6d58e"}]),yt=vs({w:.56,h:.5,d:.56,...ft}),$t=Te.x,Wt=Te.z,A=pn($t,Wt);yt.position.set($t,A,Wt),yt.rotation.y=Math.random()*Math.PI*2,yt.scale.setScalar(.01),e.add(yt),i.tween({duration:.65,ease:Gi.outBack,onUpdate:Se=>yt.scale.setScalar(Math.max(.01,Se))}),i.sparks.burst(new R($t,A+.4,Wt),{count:40,speed:2.2,color:new oe(2.5,2,.9),life:1.1,size:.07}),s.length||(s=n.slice());let[$,ae,ne,W,ye]=s.splice(Math.floor(Math.random()*s.length),1)[0],He={icon:$,title:ae,text:ne,label:W,run:ye};if(r.length>=t.length+12){let[Se]=r.splice(t.length,1);e.remove(Se),i.interactive.splice(i.interactive.indexOf(Se),1),Se.traverse(Ne=>{Ne.isMesh&&Ne.geometry.dispose(),Ne.material?.dispose()})}return c(yt,He),yt.userData.interactive.hint="空投礼盒 · 点击拆开！",yt}let u=new je,m=-3.75,g=2.65,v=new et({color:"#f4f8ff",roughness:.78,bumpMap:i.frost,bumpScale:.006}),d=new et({color:"#1b1d24",roughness:.65}),p=new et({color:"#c82636",roughness:.88}),E=new et({color:"#51321c",roughness:.9}),T=new je;u.add(T);let y=new Y(new pt(.68,24,18),v);y.position.y=.58,y.scale.set(1,.92,1),y.castShadow=y.receiveShadow=!0,T.add(y);let S=new Y(new pt(.49,24,18),v);S.position.y=1.42,S.castShadow=S.receiveShadow=!0,T.add(S);let M=new Y(new pt(.35,22,16),v);M.position.y=2.1,M.castShadow=!0,T.add(M);let w=new et({color:"#f29aa0",roughness:.75});for(let Te of[-.11,.11]){let ke=new Y(new pt(.042,10,8),d);ke.position.set(Te,2.18,.31),T.add(ke);let ft=new Y(new pt(.052,8,6),w);ft.scale.set(1.25,.72,.45),ft.position.set(Te*1.65,2.08,.295),T.add(ft)}for(let Te=-2;Te<=2;Te++){let ke=new Y(new pt(.024,8,6),d);ke.position.set(Te*.052,1.98+Math.abs(Te)*.015,.33-Math.abs(Te)*.018),T.add(ke)}let x=new Y(new Ot(.055,.32,12),new et({color:"#f06b22",roughness:.55}));x.rotation.x=Math.PI/2,x.position.set(0,2.1,.45),T.add(x);for(let Te=0;Te<3;Te++){let ke=new Y(new pt(.048,10,8),d);ke.position.set(0,1.6-Te*.19,.47-Math.abs(Te-1)*.03),T.add(ke)}let b=new Y(new Ct(.36,.09,10,24),p);b.rotation.x=Math.PI/2,b.position.y=1.8,T.add(b);let P=new je;P.position.set(.24,1.76,.31);let N=new Y(new lt(.16,.54,.06),p);N.position.set(.03,-.24,.05),N.rotation.z=.22,N.rotation.x=-.22;let F=new Y(new lt(.168,.07,.068),v);F.position.set(.06,-.4,.08),F.rotation.z=.22,F.rotation.x=-.22,P.add(N,F),T.add(P);let k=new je;k.position.set(0,2.38,0),k.rotation.z=-.08;let D=new Y(new _t(.45,.45,.05,22),d);k.add(D);let O=new Y(new _t(.28,.31,.48,22),d);O.position.y=.25,O.castShadow=!0,k.add(O);let Z=new Y(new _t(.305,.315,.09,22),p);Z.position.y=.09,k.add(Z);let J=new et({color:"#1b6f3d",roughness:.65});for(let Te of[-1,1]){let ke=new Y(new Ot(.06,.16,4),J);ke.scale.set(1,1,.35),ke.position.set(.16+Te*.07,.14,.28),ke.rotation.z=-Te*.95,k.add(ke)}for(let[Te,ke]of[[.14,.12],[.19,.12],[.165,.16]]){let ft=new Y(new pt(.028,8,6),p);ft.position.set(Te,ke,.31),k.add(ft)}T.add(k);let te=[];for(let Te of[-1,1]){let ke=new je;ke.position.set(Te*.44,1.52,0);let ft=new Y(new _t(.025,.035,.72,6),E);ft.rotation.z=-Te*1.05,ft.position.set(Te*.3,.14,0),ke.add(ft);let yt=new Y(new _t(.015,.02,.22,5),E);yt.rotation.z=-Te*.45,yt.position.set(Te*.48,.3,0),ke.add(yt),T.add(ke),te.push(ke)}u.position.set(m,pn(m,g)-.04,g),u.rotation.y=.65,e.add(u),o.push(u);let j=0,ie=0;u.userData.interactive={hint:"雪人 · 戳戳他",onClick:()=>{j=1,i.audio.boing(),i.events.emit("stamp","snow");let Te=u.position.clone().add(new R(0,3,0)),ke=Zf[ie++%Zf.length];i.events.emit("bubble",{pos:Te,text:ke}),i.sparks.burst(u.position.clone().add(new R(0,1.6,0)),{count:24,speed:1.8,color:new oe(1.4,1.8,2.5),life:.9,size:.07})}},i.interactive.push(u);let se=3.18,Le=new je,Fe=new et({color:"#9ca8ba",metalness:.85,roughness:.35}),De=new et({color:"#4d2f1e",roughness:.9});for(let Te of[se-.16,se+.16]){let ke=new Y(new Ct(Te,.022,8,96),Fe);ke.rotation.x=Math.PI/2,ke.position.y=.06,Le.add(ke)}let Ye=56,ot=new dn(new lt(.5,.04,.1),De,Ye),ue=new vt,me=new sn,ze=new R,Oe=new R(1,1,1),Ae=new R(0,1,0);for(let Te=0;Te<Ye;Te++){let ke=Te/Ye*Math.PI*2;ze.set(Math.cos(ke)*se,.025,Math.sin(ke)*se),me.setFromAxisAngle(Ae,-ke),ue.compose(ze,me,Oe),ot.setMatrixAt(Te,ue)}Le.add(ot),e.add(Le);let Ke=new je,dt=new et({color:"#b81d2c",roughness:.32,metalness:.25}),ge=new et({color:"#1b643c",roughness:.38,metalness:.2}),fe=new et({color:"#e3b24c",roughness:.25,metalness:.9}),_e=new et({color:"#1d222c",roughness:.5,metalness:.6}),be=new Ct(.106,.017,6,20);be.rotateY(Math.PI/2);let Pe=new _t(.025,.025,.02,10);Pe.rotateZ(Math.PI/2);let tt=new _t(.12,.12,.05,14);tt.rotateZ(Math.PI/2);function Je(Te,ke){let ft=[];for(let yt of ke)for(let $t of[-.18,.18]){let Wt=new Y(tt,fe);Wt.position.set($t,.13,yt);let A=new Y(be,_e);A.position.x=Math.sign($t)*.024;let $=new Y(Pe,dt);$.position.x=Math.sign($t)*.035,Wt.add(A,$),Te.add(Wt),ft.push(Wt)}return ft}let Ge=new je,he=new Y(new lt(.42,.12,1.05),_e);he.position.y=.18,Ge.add(he);let U=new Y(new _t(.18,.18,.62,18),dt);U.rotation.x=Math.PI/2,U.position.set(0,.38,.14),U.castShadow=!0,Ge.add(U);let Re=new Y(new _t(.15,.18,.08,16),fe);Re.rotation.x=Math.PI/2,Re.position.set(0,.38,.47),Ge.add(Re);let Ce=new Y(new lt(.42,.46,.38),ge);Ce.position.set(0,.46,-.3),Ce.castShadow=!0,Ge.add(Ce);let C=new Y(new lt(.48,.06,.46),dt);C.position.set(0,.72,-.3),Ge.add(C);let _=new Y(new lt(.43,.16,.2),new It({color:new oe(2.6,1.8,.7)}));_.position.set(0,.52,-.3),Ge.add(_);let G=new Y(new _t(.09,.055,.28,12),_e);G.position.set(0,.62,.3),Ge.add(G);let z=new Y(new Ct(.088,.02,8,14),fe);z.rotation.x=Math.PI/2,z.position.set(0,.75,.3),Ge.add(z);let L=new Y(new Ot(.2,.22,4),fe);L.rotation.set(Math.PI/2,Math.PI/4,0),L.position.set(0,.16,.58),Ge.add(L);let V=new Y(new pt(.065,10,8),new It({color:new oe(2,1.5,.8)}));V.position.set(0,.42,.52),Ge.add(V);let Q=new nn(new Kt({map:bn(),color:new oe("#ffbe66"),transparent:!0,opacity:.48,depthWrite:!1,blending:Bt}));Q.position.set(0,.42,.62),Q.scale.setScalar(.95),Ge.add(Q);let H=new gn("#ffcf7c",2.2,4.5,2);H.position.set(0,.42,.75),Ge.add(H);for(let Te of[-.08,.12,.36]){let ke=new Y(new Ct(.181,.012,6,24),fe);ke.position.set(0,.38,Te),Ge.add(ke)}let ee=new Y(new lt(.452,.025,.4),fe);ee.position.set(0,.395,-.3),Ge.add(ee);let ve=Je(Ge,[-.32,0,.32]),Be=[];for(let Te of[-.228,.228]){let ke=new Y(new lt(.022,.032,.68),fe);ke.position.set(Te,.13,0),Ge.add(ke),Be.push({rod:ke,side:Te>0?1:-1})}let xe=new Y(new lt(.06,.04,.26),_e);xe.position.set(0,.18,-.58),Ge.add(xe),Ke.add(Ge);let Ee=[Ge],Ve=[...ve];for(let Te=0;Te<2;Te++){let ke=new je,ft=new Y(new lt(.38,.1,.74),_e);ft.position.y=.18,ke.add(ft);let yt=new Y(new lt(.38,.24,.7),Te===0?ge:dt);yt.position.y=.32,yt.castShadow=!0,ke.add(yt);let $t=new Y(new lt(.4,.04,.72),fe);$t.position.y=.44,ke.add($t);let Wt=new Y(new lt(.055,.038,.22),_e);if(Wt.position.set(0,.18,.44),ke.add(Wt),Te===1){let ae=new Y(new pt(.045,8,6),new It({color:new oe(2.4,.35,.3)}));ae.position.set(0,.36,-.37),ke.add(ae)}let A=vs({w:.22,h:.22,d:.22,base:Te===0?"#c9343f":"#2359a8",accent:"#f6d58e",pattern:"dots",ribbon:"#f6d58e"});A.position.set(-.04,.42,.14),A.rotation.y=.3,ke.add(A);let $=vs({w:.2,h:.18,d:.2,base:Te===0?"#e3b24c":"#1f7a4a",accent:"#ffffff",pattern:"stripes",ribbon:"#c9343f"});$.position.set(.04,.42,-.15),$.rotation.y=-.4,ke.add($),Ve.push(...Je(ke,[-.22,.22])),Ke.add(ke),Ee.push(ke)}e.add(Ke);let Ue=!0,$e=.9,q=.38,Ie=0,pe=new R;Ke.userData.interactive={hint:"圣诞小火车 · 点击鸣笛 / 启停",onClick:()=>{Ue=!Ue,i.audio.whistle(),i.events.emit("toast",{icon:"🚂",text:Ue?"呜——小火车出发啦！":"小火车在圣诞树下靠站休息了"}),i.events.emit("stamp","train"),i.events.emit("train-toggle",Ue)}},i.interactive.push(Ke);function We(Te,ke){let ft=Math.cos(ke)*se,yt=Math.sin(ke)*se;Te.position.set(ft,pn(ft,yt),yt),Te.rotation.y=Math.PI-ke}let I=new je,B=3.9,re=2.45,de=new et({color:"#1b3d2b",roughness:.7}),K=new et({color:"#c41e2e",roughness:.35,metalness:.25}),ce=new Y(new _t(.08,.1,1.25,12),de);ce.position.y=.62,ce.castShadow=!0,I.add(ce);let Me=new Y(new _t(.24,.3,.14,14),v);Me.position.y=.05,I.add(Me);let Xe=new Y(new lt(.46,.36,.62),K);Xe.position.y=1.4,Xe.castShadow=!0,I.add(Xe);let nt=new Y(new _t(.23,.23,.62,16,1,!1,0,Math.PI),K);nt.rotation.set(0,Math.PI/2,Math.PI/2),nt.position.y=1.58,I.add(nt);let ut=new Y(new _t(.24,.24,.64,16,1,!1,0,Math.PI),v);ut.rotation.set(0,Math.PI/2,Math.PI/2),ut.position.y=1.61,ut.scale.set(.65,1,1.02),I.add(ut);let X=new Y(new lt(.32,.06,.03),new It({color:new oe(2.4,1.7,.7)}));X.position.set(0,1.48,.315),I.add(X);let le=new Y(new lt(.03,.28,.08),fe);le.position.set(.25,1.54,.05),le.rotation.x=-.3,I.add(le);let ht=new Y(new lt(.84,.24,.05),new et({map:na("NORTH POLE",{font:"bold 48px Georgia, serif"}),roughness:.4}));ht.position.set(0,1.05,.08),I.add(ht);let st=new nn(new Kt({map:bn(),color:new oe("#ffcf78"),transparent:!0,opacity:.55,depthWrite:!1,blending:Bt}));st.position.set(0,1.5,.4),st.scale.setScalar(1.6),I.add(st),I.position.set(B,pn(B,re)-.02,re),I.rotation.y=-.68,e.add(I),o.push(I),I.userData.interactive={hint:"北极邮筒 · 点击写下圣诞愿望",onClick:()=>{i.audio.arpeggio(["C6","E6","G6","B6"],.06,.08),i.events.emit("open-wish")}},i.interactive.push(I);let Et=[{x:-6.9,z:-.4},{x:6.6,z:-1.4},{x:-5.6,z:5.6},{x:5.8,z:5.3}],mt=new et({color:"#1b202b",roughness:.55,metalness:.65}),Gt=new It({color:new oe(1.85,1.32,.62)}),Jt=[];for(let Te of Et){let ke=new je,ft=new Y(new _t(.055,.09,3.1,10),mt);ft.position.y=1.55,ft.castShadow=!0,ke.add(ft);let yt=new Y(new _t(.16,.24,.35,10),mt);yt.position.y=.17,ke.add(yt);let $t=new Y(new _t(.18,.12,.42,6),Gt);$t.position.y=3.22,ke.add($t);let Wt=new Y(new Ot(.26,.26,6),mt);Wt.position.y=3.55,ke.add(Wt);let A=new Y(new Ot(.24,.14,6),v);A.position.y=3.63,ke.add(A);let $=new Y(new Ct(.16,.045,6,14),ge);$.position.set(0,2.55,.09),ke.add($);let ae=new Y(new Ct(.08,.026,6,12),dt);ae.position.set(0,2.4,.12),ke.add(ae);let ne=new Y(new lt(.48,.045,.045),mt);ne.position.y=2.84,ke.add(ne);let W=new nn(new Kt({map:bn(),color:new oe("#ffbe66"),transparent:!0,opacity:.48,depthWrite:!1,blending:Bt}));W.position.y=3.22,W.scale.setScalar(1.9),ke.add(W),Jt.push(W);let ye=pn(Te.x,Te.z);ke.position.set(Te.x,ye,Te.z),i.snowLight(Te.x,Te.z,2.9),e.add(ke),o.push(ke)}for(let[Te,ke]of[[-1.65,5.1],[1.75,5.05],[-1.7,7.1],[1.7,7.05]]){let ft=new je,yt=new Y(new _t(.13,.16,.08,6),mt);yt.position.y=.04,ft.add(yt);let $t=new Y(new _t(.1,.09,.24,6),Gt);$t.position.y=.2,ft.add($t);let Wt=new Y(new Ot(.16,.12,6),mt);Wt.position.y=.38,ft.add(Wt);let A=new nn(new Kt({map:bn(),color:new oe("#ffbd66"),transparent:!0,opacity:.45,depthWrite:!1,blending:Bt}));A.position.y=.22,A.scale.setScalar(1.25),ft.add(A),Jt.push(A),ft.position.set(Te,pn(Te,ke),ke),i.snowLight(Te,ke,1.18),e.add(ft)}let qt=new Cn([new R(0,0,0),new R(0,1,0),new R(0,1.32,0),new R(.12,1.52,0),new R(.32,1.54,0),new R(.45,1.38,0)]),Vn=new Hn(qt,36,.075,10,!1),bi=new vi({map:Or(),roughness:.25,clearcoat:.9});for(let[Te,ke,ft]of[[-2.55,4.3,.3],[2.6,4.2,Math.PI-.3]]){let yt=new Y(Vn,bi);yt.position.set(Te,pn(Te,ke)-.05,ke),yt.rotation.y=ft,yt.castShadow=!0,e.add(yt),o.push(yt)}function ci(Te,ke){j=Math.max(0,j-Te*1.9);let ft=Math.sin(j*Math.PI);T.position.y=ft*.55,T.rotation.z=Math.sin(ke*1.4)*.03+Math.sin(j*Math.PI*3)*.16*j,k.position.y=2.38+ft*.28,k.rotation.z=-.08+ft*.32,te[0].rotation.z=Math.sin(ke*2.2)*.08+ft*.45,te[1].rotation.z=-Math.sin(ke*2.2)*.08-ft*.45;let yt=i.state.wind*.45+Math.sin(ke*3.4)*(.08+i.state.windAbs*.14);P.rotation.z=yt+ft*.22,P.rotation.x=Math.cos(ke*2.7)*.08,st.material.opacity=.42+.18*Math.sin(ke*2.6),le.rotation.x=-.3+Math.sin(ke*2.2)*.06;let $t=1-.87*i.light.day;Gt.color.setRGB(1.85,1.32,.62).multiplyScalar($t),Jt.forEach((ae,ne)=>{ae.material.opacity=$t*(.42+.08*Math.sin(ke*3.1+ne*2.1))}),q+=((Ue?.42:0)-q)*Math.min(1,Te*3.2),$e-=Te*q,We(Ee[0],$e),We(Ee[1],$e+.34),We(Ee[2],$e+.62);let A=Te*q*se/.12;for(let ae of Ve)ae.rotation.x+=A;let $=Ve[0].rotation.x;for(let ae of Be){let ne=$+(ae.side>0?0:Math.PI*.5);ae.rod.position.y=.13+Math.sin(ne)*.045,ae.rod.position.z=Math.cos(ne)*.045}q>.05&&(Ie+=Te,Ie>.14&&(Ie=0,pe.set(0,.82,.3),Ge.localToWorld(pe),i.smoke.emit(pe,.32)))}function ts(Te){Ue!==Te&&(Ue=Te,Te&&i.audio.whistle())}return i.scene.add(e),{group:e,loco:Ge,setRailView:a,mailboxPos:()=>I.position.clone().add(new R(0,1.55,0)),spawnDroppedGift:f,setTrain:ts,get trainRunning(){return Ue},update:ci}}function $f(i){let e=new je;e.visible=!1;let t=new et({color:"#b81a2b",roughness:.42,metalness:.16}),n=new et({color:"#7c111e",roughness:.65,metalness:.12}),s=new et({color:"#efc05a",roughness:.24,metalness:.88,envMap:i.envMap,envMapIntensity:1}),r=new et({color:"#faf6ef",roughness:.92}),o=new et({color:"#f7c8a6",roughness:.62}),a=new et({color:"#eb8d88",roughness:.72}),l=new et({color:"#1b1d24",roughness:.48,metalness:.2}),c=new et({color:"#845230",roughness:.8}),h=new et({color:"#d7be9e",roughness:.86}),f=new et({color:"#4c2c17",roughness:.84}),u=new et({color:"#cab28c",roughness:.68}),m=new et({color:"#211916",roughness:.52,metalness:.2}),g=new et({color:"#ffd36b",emissive:"#ffae30",emissiveIntensity:.9,metalness:.85,roughness:.2}),v=bn(),d=new je,p=new $n;p.moveTo(-.92,.22),p.bezierCurveTo(-.98,.72,-.78,1.04,-.52,1.02),p.bezierCurveTo(-.36,1,-.34,.66,-.06,.64),p.bezierCurveTo(.28,.62,.56,.72,.88,.96),p.bezierCurveTo(1.06,1.08,1.12,.78,.96,.52),p.bezierCurveTo(.84,.3,.54,.2,-.92,.22);let E=new Kn(p,{depth:.065,bevelEnabled:!0,bevelThickness:.018,bevelSize:.015,bevelSegments:2});E.rotateY(Math.PI/2);for(let W of[-.52,.455]){let ye=new Y(E,t);ye.position.set(W,0,0),d.add(ye)}let T=new Y(new lt(.98,.14,1.84),n);T.position.set(0,.28,.02),d.add(T);let y=new Y(new lt(.96,.52,.12),t);y.position.set(0,.58,.84),y.rotation.x=.45,d.add(y);let S=new Y(new lt(.96,.64,.12),t);S.position.set(0,.66,-.78),S.rotation.x=-.22,d.add(S);let M=new Y(new lt(.86,.18,.58),n);M.position.set(0,.42,.16),d.add(M);let w=new Cn([new R(0,.18,-1.16),new R(0,.04,-.82),new R(0,.04,.78),new R(0,.26,1.24),new R(0,.56,1.32),new R(0,.66,1.12),new R(0,.52,1.04)]),x=new Hn(w,44,.036,8,!1),b=new Cn([new R(0,1.03,-.58),new R(0,.66,-.06),new R(0,.78,.56),new R(0,.98,.92)]),P=new Hn(b,28,.028,8,!1);for(let W of[-.5,.5]){let ye=new Y(x,s);ye.position.x=W,d.add(ye);let He=new Y(P,s);He.position.x=W,d.add(He);for(let Se of[-.58,.06,.68]){let Ne=new Y(new _t(.022,.026,.24,6),s);Ne.position.set(W,.16,Se),Ne.rotation.x=Se>0?.16:-.14,d.add(Ne)}}let N=new Y(new _t(.025,.025,1.04,8),s);N.rotation.z=Math.PI/2,N.position.set(0,.52,1.06),d.add(N);let F=new je;F.position.set(0,.96,1.04);let k=new Y(new _t(.015,.015,.14,6),s);k.position.y=-.05,F.add(k);let D=new Y(new _t(.075,.055,.17,6),new It({color:new oe(2.4,1.75,.85)}));D.position.y=-.18,F.add(D);let O=new Y(new Ot(.105,.08,6),s);O.position.y=-.07,F.add(O);let Z=new nn(new Kt({map:v,color:new oe("#ffbe66"),transparent:!0,opacity:.65,depthWrite:!1,blending:Bt}));Z.position.y=-.18,Z.scale.setScalar(1.1),F.add(Z),d.add(F);let J=new je;J.position.set(0,.42,-.38);let te=new Y(new pt(.42,16,14),new et({color:"#8c1925",roughness:.88}));te.scale.set(1.06,1.15,.94),te.position.y=.34,J.add(te);let j=new Y(new Ct(.22,.042,8,16),s);j.rotation.x=Math.PI/2,j.position.y=.72,J.add(j);let ie=vs({w:.24,h:.22,d:.24,base:"#1e6e44",accent:"#f6d58e",pattern:"dots",ribbon:"#e63946"});ie.position.set(-.14,.7,.05),ie.rotation.set(.18,.4,.26),J.add(ie);let se=vs({w:.2,h:.2,d:.2,base:"#244b96",accent:"#ffffff",pattern:"stars",ribbon:"#f6d58e"});se.position.set(.16,.68,-.06),se.rotation.set(-.2,-.3,-.22),J.add(se);let Le=new Hn(new Cn([new R(0,0,0),new R(0,.26,0),new R(.05,.35,0),new R(.13,.33,0)]),18,.028,8,!1),Fe=new Y(Le,new et({map:Or(),roughness:.35}));Fe.position.set(.02,.68,.14),Fe.rotation.set(.2,.6,-.2),J.add(Fe),d.add(J);let De=new je;De.position.set(0,.52,.22);let Ye=new Y(new pt(.32,16,14),t);Ye.scale.set(1.02,1.15,.98),Ye.position.y=.28,De.add(Ye);let ot=new Y(new Ct(.31,.065,8,18),r);ot.rotation.x=Math.PI/2,ot.position.y=.06,De.add(ot);let ue=new Y(new lt(.09,.52,.08),r);ue.position.set(0,.32,.28),De.add(ue);let me=new Y(new Ct(.315,.042,8,20),l);me.rotation.x=Math.PI/2,me.position.y=.24,De.add(me);let ze=new Y(new lt(.12,.1,.04),s);ze.position.set(0,.24,.34),De.add(ze);let Oe=new Y(new Ct(.19,.058,8,16),r);Oe.rotation.x=Math.PI/2,Oe.position.y=.56,De.add(Oe);let Ae=new je;Ae.position.set(0,.62,.02);let Ke=new Y(new pt(.185,16,14),o);Ke.position.y=.14,Ae.add(Ke);for(let W of[-.068,.068]){let ye=new Y(new pt(.024,8,8),l);ye.position.set(W,.18,.16),Ae.add(ye);let He=new Y(new pt(.036,8,8),a);He.scale.set(1.2,.8,.6),He.position.set(W*1.45,.13,.155),Ae.add(He)}let dt=new Y(new pt(.036,10,8),a);dt.position.set(0,.145,.19),Ae.add(dt);let ge=new Y(new Ot(.175,.3,12),r);ge.rotation.x=Math.PI,ge.position.set(0,-.02,.12),ge.scale.set(1.05,1,.72),Ae.add(ge);for(let W of[-1,1]){let ye=new Y(new Gn(.036,.08,6,8),r);ye.rotation.z=W*1.15,ye.position.set(W*.065,.1,.185),Ae.add(ye)}let fe=new je;fe.position.set(0,.25,0);let _e=new Y(new Ct(.185,.055,8,18),r);_e.rotation.x=Math.PI/2,fe.add(_e);let be=new Y(new Ot(.175,.28,12),t);be.position.set(0,.14,-.03),be.rotation.x=-.3,fe.add(be);let Pe=new je;Pe.position.set(0,.25,-.09);let tt=new Y(new Ot(.09,.28,10),t);tt.position.set(0,.04,-.1),tt.rotation.x=-1.15,Pe.add(tt);let Je=new Y(new pt(.068,10,8),r);Je.position.set(0,-.02,-.24),Pe.add(Je),fe.add(Pe),Ae.add(fe),De.add(Ae);let Ge=new je;Ge.position.set(-.27,.5,.02);let he=new Y(new Gn(.068,.2,6,10),t);he.position.y=-.12,Ge.add(he);let U=new je;U.position.set(0,-.24,0);let Re=new Y(new Gn(.06,.18,6,10),t);Re.position.y=-.1,U.add(Re);let Ce=new Y(new Ct(.066,.026,6,12),r);Ce.rotation.x=Math.PI/2,Ce.position.y=-.19,U.add(Ce);let C=new Y(new pt(.068,10,8),l);C.position.y=-.24,U.add(C),Ge.add(U),De.add(Ge);let _=new je;_.position.set(.27,.5,.02);let G=new Y(new Gn(.068,.2,6,10),t);G.position.y=-.12,_.add(G);let z=new je;z.position.set(0,-.24,0);let L=new Y(new Gn(.06,.18,6,10),t);L.position.y=-.1,z.add(L);let V=new Y(new Ct(.066,.026,6,12),r);V.rotation.x=Math.PI/2,V.position.y=-.19,z.add(V);let Q=new Y(new pt(.068,10,8),l);Q.position.y=-.24,z.add(Q);let H=new tn;H.position.set(-.04,-.25,.06),z.add(H),_.add(z),De.add(_),d.add(De);let ee=new gn("#ffd27a",6.5,11,1.7);ee.position.set(0,1,1.4),d.add(ee),e.add(d);function ve(W,ye){let He=new je,Se=new je;He.add(Se);let Ne=new Y(new pt(.22,14,12),c);Ne.scale.set(.92,1.06,1.25),Ne.position.set(0,.62,.22),Se.add(Ne);let Ze=new Y(new Gn(.18,.36,8,12),c);Ze.rotation.x=Math.PI/2,Ze.position.set(0,.61,0),Se.add(Ze);let rt=new Y(new pt(.21,14,12),c);rt.scale.set(.95,1.02,1.15),rt.position.set(0,.63,-.24),Se.add(rt);let Qe=new Y(new pt(.16,10,8),h);Qe.scale.set(.85,.65,2),Qe.position.set(0,.5,.02),Se.add(Qe);let qe=new Y(new pt(.16,10,8),h);qe.scale.set(.85,1.1,.9),qe.position.set(0,.58,.34),Se.add(qe);let St=new Y(new Ct(.195,.036,8,16),t);St.position.set(0,.62,.04),Se.add(St);let zt=new je;zt.position.set(0,.72,-.42);let Ut=new Y(new Ot(.075,.22,8),r);Ut.rotation.x=-.8,Ut.position.set(0,.06,-.08),zt.add(Ut),Se.add(zt);let At=new je;At.position.set(0,.7,.34);let on=new Y(new Gn(.105,.28,6,10),c);on.rotation.x=.36,on.position.set(0,.16,.08),At.add(on);let at=new Y(new Ct(.125,.032,8,16),t);at.rotation.x=Math.PI/2+.36,at.position.set(0,.08,.05),At.add(at);for(let Xt=-1;Xt<=1;Xt++){let hn=new Y(new pt(.03,8,6),g);hn.position.set(Xt*.095,.02+Math.abs(Xt)*.03,.15-Math.abs(Xt)*.05),At.add(hn)}let xn=new tn;xn.position.set(.12,.14,.08),At.add(xn);let Dt=new tn;Dt.position.set(-.12,.14,.08),At.add(Dt);let an=new je;an.position.set(0,.34,.15);let Wn=new Y(new pt(.125,12,10),c);Wn.scale.set(.92,.95,1.2),an.add(Wn);let ti=new Y(new Gn(.068,.14,6,10),f);ti.rotation.x=Math.PI/2+.16,ti.position.set(0,-.03,.17),an.add(ti);for(let Xt of[-.085,.085]){let hn=new Y(new pt(.024,8,8),l);hn.position.set(Xt,.035,.09),an.add(hn)}let zi=[];for(let Xt of[-1,1]){let hn=new je;hn.position.set(Xt*.1,.09,-.02);let ui=new Y(new Ot(.045,.17,7),c);ui.rotation.z=-Xt*.85,ui.rotation.x=-.25,ui.position.set(Xt*.07,.04,-.02),hn.add(ui),an.add(hn),zi.push(hn)}let Ht=null,ln=W?new It({color:new oe(3.4,.32,.24)}):m,hi=new Y(new pt(W?.056:.04,10,8),ln);hi.position.set(0,-.03,.27),an.add(hi),W&&(Ht=new nn(new Kt({map:v,color:new oe("#ff3b2f"),transparent:!0,opacity:.85,depthWrite:!1,blending:Bt})),Ht.position.set(0,-.03,.31),Ht.scale.setScalar(1.05),an.add(Ht));for(let Xt of[-1,1]){let hn=new je;hn.position.set(Xt*.06,.11,-.01);let ui=new Y(new _t(.012,.022,.36,6),u);ui.position.set(Xt*.09,.16,-.06),ui.rotation.z=-Xt*.48,ui.rotation.x=-.38,hn.add(ui);let Ti=new Y(new _t(.008,.014,.16,5),u);Ti.position.set(Xt*.08,.14,.05),Ti.rotation.x=.72,Ti.rotation.z=-Xt*.25,hn.add(Ti);let Ms=new Y(new _t(.008,.013,.17,5),u);Ms.position.set(Xt*.18,.27,-.03),Ms.rotation.z=-Xt*.15,Ms.rotation.x=.22,hn.add(Ms);let Ai=new Y(new _t(.007,.012,.14,5),u);Ai.position.set(Xt*.2,.34,-.14),Ai.rotation.z=-Xt*.55,Ai.rotation.x=-.35,hn.add(Ai),an.add(hn)}At.add(an),Se.add(At);function Vt(Xt,hn,ui){let Ti=new je;Ti.position.set(Xt,.54,hn);let Ms=new Y(new Gn(.044,.2,5,8),c);Ms.position.y=-.12,Ti.add(Ms);let Ai=new je;Ai.position.set(0,-.25,0);let pu=new Y(new Gn(.03,.22,5,8),f);pu.position.y=-.12,Ai.add(pu);let mu=new Y(new _t(.028,.036,.065,8),m);return mu.position.set(0,-.26,.012),Ai.add(mu),Ti.add(Ai),Se.add(Ti),{hip:Ti,knee:Ai,isFront:ui}}let wi={fl:Vt(.115,.27,!0),fr:Vt(-.115,.27,!0),bl:Vt(.12,-.26,!1),br:Vt(-.12,-.26,!1)};return He.userData.rig={bodyRoot:Se,neckPivot:At,headPivot:an,tailPivot:zt,ears:zi,legs:wi,rudolphGlow:Ht,reinRingL:xn,reinRingR:Dt,phaseOffset:ye},He}let xe=[{along:.115,lat:0,yOff:.14,rudolph:!0,ph:0},{along:.078,lat:.42,yOff:.07,rudolph:!1,ph:.75},{along:.078,lat:-.42,yOff:.07,rudolph:!1,ph:1.15},{along:.042,lat:.44,yOff:.02,rudolph:!1,ph:1.9},{along:.042,lat:-.44,yOff:.02,rudolph:!1,ph:2.3}].map(W=>{let ye=ve(W.rudolph,W.ph);return e.add(ye),{mesh:ye,slot:W}}),Ee=3,Ve=10,Ue=Ee*Ve+1;function $e(){let W=new Float32Array(Ue*3),ye=new Tt;ye.setAttribute("position",new Mt(W,3));let He=new $i(ye,new yi({color:"#f6cf78",transparent:!0,opacity:.88}));return He.frustumCulled=!1,e.add(He),{line:He,geo:ye,arr:W}}let q=$e(),Ie=$e(),pe=[new R,new R,new R,new R];function We(W,ye,He){let Se=0;for(let Ne=0;Ne<Ee;Ne++){let Ze=ye[Ne],rt=ye[Ne+1],Qe=Ne===0?0:1;for(let qe=Qe;qe<=Ve;qe++){let St=qe/Ve,zt=4*St*(1-St)*He;W.arr[Se*3]=Ze.x+(rt.x-Ze.x)*St,W.arr[Se*3+1]=Ze.y+(rt.y-Ze.y)*St-zt,W.arr[Se*3+2]=Ze.z+(rt.z-Ze.z)*St,Se++}}W.geo.attributes.position.needsUpdate=!0}let I=[];function B(){let W=new je,ye=vs({w:.44,h:.38,d:.44,base:"#c9243a",accent:"#ffe6a8",pattern:"stars",ribbon:"#f6d58e"});W.add(ye);let He=new Y(new pt(.68,16,10,0,Math.PI*2,0,Math.PI/2),new et({color:"#fff3dc",roughness:.7,side:fn}));He.position.y=1.18,W.add(He);let Se=new Y(new Ct(.68,.032,6,20),t);Se.rotation.x=Math.PI/2,Se.position.y=1.18,W.add(Se);let Ne=new yi({color:"#f6d58e"});for(let Ut=0;Ut<4;Ut++){let At=Ut/4*Math.PI*2+Math.PI/4;W.add(new $i(new Tt().setFromPoints([new R(0,.38,0),new R(Math.cos(At)*.64,1.18,Math.sin(At)*.64)]),Ne))}let Ze=d.position.clone(),rt=Math.random()*Math.PI*2,Qe=4.2+Math.random()*2,qe=Math.cos(rt)*Qe,St=Math.sin(rt)*Qe,zt=pn(qe,St);W.position.copy(Ze),i.scene.add(W),I.push({mesh:W,start:Ze,target:new R(qe,zt,St),t:0,dur:3.4})}let re=0,de=0,K=0,ce=1,Me=new Map;e.traverse(W=>{W.material&&!Me.has(W.material)&&Me.set(W.material,[W.material.opacity,W.material.transparent])});let Xe=new je;i.scene.add(Xe);for(let W=0;W<24;W++){let ye=new nn(new Kt({map:v,color:"#d8e3ff",transparent:!0,opacity:0,depthWrite:!1}));ye.scale.set(16+W%5,8+W%4,1),Xe.add(ye)}function nt(W){for(let[ye,[He,Se]]of Me){let Ne=Se||W>0;ye.transparent!==Ne&&(ye.transparent=Ne,ye.needsUpdate=!0),ye.opacity=He*(1-W)}ee.intensity=6.5*(1-W)}e.userData.interactive={hint:"🎅 圣诞老人与鲁道夫！快点他接空投礼物！",onClick:()=>{!ut||le>.87||I.length>=3||(re=1,i.audio.sleighBells(void 0,.14,i.audio.sfxBus),i.audio.pop(),B(),i.sparks.burst(d.position.clone(),{count:60,speed:3.2,color:new oe(2.6,2,.85),life:1.4,size:.095}),i.events.emit("bubble",{pos:d.position.clone().add(new R(0,1.5,0)),text:"Ho Ho Ho! 接住你的圣诞礼物！🎁"}))}},i.interactive.push(e);let ut=!1,X=1,le=0,ht=36,st=null,Et=36,mt=0,Gt=0;function Jt(W=!1){if(ut&&le<.86){W&&i.events.emit("toast",{icon:"🎅",text:"圣诞老人正在夜空中飞过，快抬头点他！"});return}ut=!0,le=0,nt(0);let ye=new R;i.camera.getWorldDirection(ye),ye.y=0,ye.lengthSq()<1e-4&&ye.set(0,0,-1),ye.normalize();let He=new R().crossVectors(ye,new R(0,1,0)).normalize(),Se=Math.random()<.5?1:-1;X=Se;let Ne=(rt,Qe,qe)=>new R().addScaledVector(He,rt*Se).addScaledVector(ye,Qe).setY(qe),Ze=[Ne(-27,9,10.4),Ne(-16,5,9),Ne(-7,0,9.1),Ne(-5,-6,9.65)];for(let rt=0;rt<=24;rt++){let Qe=rt*Math.PI/12;Ze.push(Ne(10*Math.sin(Qe),-9.5*Math.cos(Qe),10.1+.85*Math.sin(2*Qe)))}Ze.push(Ne(10,-8,11.5),Ne(18,-4,13),Ne(28,4,16),Ne(42,14,20),Ne(56,24,25)),st=new Cn(Ze),st.arcLengthDivisions=1400,ce=52/st.getLength(),Xe.children.forEach((rt,Qe)=>{st.getPointAt(.79+Qe%8*.021,rt.position),rt.position.x+=Math.sin(Qe*7)*3,rt.position.y+=Math.cos(Qe*5)*1.9,rt.position.z+=Math.sin(Qe*4)*4}),e.visible=!0,i.audio.sleighBells(void 0,.12,i.audio.sfxBus),i.events.emit("toast",{icon:"🎅",text:"铃儿响啦！圣诞老人驾着驯鹿雪橇飞过来了，快点他！"})}let qt=new R,Vn=new R,bi=new R,ci=new R,ts=new R,Te=new R,ke=new R(0,1,0),ft=new vt,yt=new sn,$t=new sn,Wt=new R(0,0,1);function A(W,ye,He=0,Se=0,Ne=0){let Ze=Math.max(.005,Math.min(.99,ye)),rt=Math.min(.998,Ze+.003),Qe=Math.max(.001,Ze-.003);st.getPointAt(Ze,qt),st.getPointAt(rt,Vn),st.getPointAt(Qe,bi),ci.subVectors(Vn,qt).normalize(),ts.subVectors(qt,bi).normalize(),Te.crossVectors(ke,ci).normalize();let qe=ts.x*ci.z-ts.z*ci.x,St=jt.clamp(qe*14,-.36,.36);W.position.copy(qt).addScaledVector(Te,He),W.position.y+=Se+Ne,ft.lookAt(Vn,qt,ke),$t.setFromRotationMatrix(ft),yt.setFromAxisAngle(Wt,St),W.quaternion.copy($t).multiply(yt)}let $=new R,ae=new R;function ne(W,ye){if(re=Math.max(0,re-W*.9),!ut&&i.state.entered)Et-=W,Et<=0&&(Et=55+Math.random()*35,Jt(!1));else if(ut){le+=W/ht;let He=jt.smoothstep(le,.825,.902);if(He>0&&nt(He),Xe.children.forEach((Se,Ne)=>Se.material.opacity=.56*jt.smoothstep(le,.73,.85)*(1-jt.smoothstep(le,.9,1))),le>=1)ut=!1,e.visible=!1;else{de+=W*(8.6+re*2.4),K+=W*(7.5+re*6),e.visible=He<1;let Se=Math.sin(ye*3)*.14;A(d,le,0,0,Se),F.rotation.x=.22+Math.sin(ye*5.2)*.12,F.rotation.z=Math.cos(ye*3.8)*.1,J.rotation.z=Math.sin(ye*3-.5)*.045,J.rotation.x=-.05+Math.cos(ye*3)*.04,De.rotation.x=-.04+Math.sin(ye*3-.6)*.045,Ae.rotation.y=Math.sin(ye*1.6)*.24,Ae.rotation.x=Math.sin(ye*3.2)*.08-re*.12,Pe.rotation.x=-.35+Math.sin(ye*6.5)*.16,Pe.rotation.z=Math.cos(ye*5)*.14,Ge.rotation.set(-.35,0,-2.28+Math.sin(K)*.22),U.rotation.set(0,0,-.35+Math.sin(K-.5)*.42),_.rotation.set(-1.02+Math.sin(de)*.08,.18,.22),z.rotation.set(-.55-Math.sin(de)*.08,0,0);for(let{mesh:Ze,slot:rt}of xe){let Qe=Ze.userData.rig,qe=de+Qe.phaseOffset,St=Math.sin(qe)*.16;if(A(Ze,le+rt.along*ce,rt.lat,rt.yOff,St),Qe.bodyRoot.rotation.x=-Math.cos(qe)*.14,Qe.neckPivot.rotation.x=.08+Math.sin(qe-.4)*.14,Qe.headPivot.rotation.x=-Qe.neckPivot.rotation.x*.72+Math.cos(qe)*.05,Qe.headPivot.rotation.y=Math.sin(ye*1.9+Qe.phaseOffset)*.07,Qe.ears[0].rotation.x=-.15+Math.sin(qe*1.2)*.14,Qe.ears[1].rotation.x=-.15+Math.cos(qe*1.2)*.14,Qe.tailPivot.rotation.x=Math.sin(qe*2)*.24,Qe.rudolphGlow){let at=.85+.22*Math.sin(ye*6.5)+re*.4;Qe.rudolphGlow.scale.setScalar(1.05*at),Qe.rudolphGlow.material.opacity=Math.min(1,.78+.18*Math.sin(ye*6.5))}let zt=qe,Ut=qe+.42;Qe.legs.fl.hip.rotation.x=Math.sin(zt)*.72-.14,Qe.legs.fl.knee.rotation.x=.18+Math.pow(Math.max(0,Math.cos(zt-.45)),1.3)*1.18,Qe.legs.fr.hip.rotation.x=Math.sin(Ut)*.72-.14,Qe.legs.fr.knee.rotation.x=.18+Math.pow(Math.max(0,Math.cos(Ut-.45)),1.3)*1.18;let At=qe+Math.PI,on=qe+Math.PI+.42;Qe.legs.bl.hip.rotation.x=Math.sin(At)*.76+.12,Qe.legs.bl.knee.rotation.x=-.12-Math.pow(Math.max(0,-Math.cos(At+.35)),1.3)*.98,Qe.legs.br.hip.rotation.x=Math.sin(on)*.76+.12,Qe.legs.br.knee.rotation.x=-.12-Math.pow(Math.max(0,-Math.cos(on+.35)),1.3)*.98}d.updateMatrixWorld(!0),xe.forEach(({mesh:Ze})=>Ze.updateMatrixWorld(!0));let Ne=.16+Math.sin(de)*.035;H.getWorldPosition(pe[0]),xe[3].mesh.userData.rig.reinRingL.getWorldPosition(pe[1]),xe[1].mesh.userData.rig.reinRingL.getWorldPosition(pe[2]),xe[0].mesh.userData.rig.reinRingL.getWorldPosition(pe[3]),We(q,pe,Ne),H.getWorldPosition(pe[0]),xe[4].mesh.userData.rig.reinRingR.getWorldPosition(pe[1]),xe[2].mesh.userData.rig.reinRingR.getWorldPosition(pe[2]),xe[0].mesh.userData.rig.reinRingR.getWorldPosition(pe[3]),We(Ie,pe,Ne),mt+=W,le<.855&&mt>.038&&(mt=0,$.set(-.5,.16,-1.16),d.localToWorld($),ae.set(.5,.16,-1.16),d.localToWorld(ae),i.sparks.burst($,{count:2,speed:.45,color:new oe(2.4,1.9,.85),life:1.25,size:.075,gravity:.22}),i.sparks.burst(ae,{count:2,speed:.45,color:new oe(1.4,2,2.8),life:1.25,size:.075,gravity:.22})),Gt+=W,Gt>1.7&&(Gt=0,i.audio.sleighBells(void 0,.045,i.audio.sfxBus))}}for(let He=I.length-1;He>=0;He--){let Se=I[He];Se.t+=W/Se.dur;let Ne=Math.min(1,Se.t),Ze=1-Math.pow(1-Ne,2);Se.mesh.position.lerpVectors(Se.start,Se.target,Ze),Se.mesh.position.x+=Math.sin(Ne*Math.PI*4)*.45*(1-Ne),Se.mesh.rotation.z=Math.cos(Ne*Math.PI*4)*.22*(1-Ne),Ne>=1&&(i.scene.remove(Se.mesh),Se.mesh.traverse(rt=>{rt.isSprite||rt.geometry?.dispose(),rt.material&&rt.material!==t&&rt.material.dispose()}),I.splice(He,1),i.events.emit("santa-drop-land",Se.target))}}return i.scene.add(e),{root:e,leader:xe[0].mesh,sleighGroup:d,summon:Jt,update:ne,get progress(){return le},get active(){return ut},get viewSide(){return X}}}function Kf(i){let s=new Float32Array(15e3),r=new Float32Array(5e3*3),o=new Float32Array(5e3*2);for(let v=0;v<5e3;v++)s[v*3]=(Math.random()-.5)*42,s[v*3+1]=Math.random()*26,s[v*3+2]=(Math.random()-.5)*42,r[v*3]=(Math.random()-.5)*.4,r[v*3+1]=-(.65+Math.random()*1.1),r[v*3+2]=(Math.random()-.5)*.4,o[v*2]=Math.random()*6.28,o[v*2+1]=.6+Math.random()*1.3;let a=new Tt;a.setAttribute("position",new Mt(s,3)),a.setAttribute("aSeed",new Mt(o,2)),a.setDrawRange(0,Math.floor(5e3*.8));let l=new Ft({uniforms:{uScale:i.pointScale},vertexShader:`
      attribute vec2 aSeed;
      uniform float uScale;
      varying float vA;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float dist = max(1.0, -mv.z);
        vA = smoothstep(32.0, 4.0, dist) * smoothstep(0.0, 1.4, position.y);
        gl_PointSize = clamp((0.11 * aSeed.y) * uScale / dist, 1.5, 22.0);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying float vA;
      void main(){
        vec2 p = gl_PointCoord - 0.5;
        float d = length(p);
        float soft = smoothstep(0.5, 0.08, d);
        float core = smoothstep(0.24, 0.0, d);
        gl_FragColor = vec4(vec3(0.95, 0.98, 1.08), (soft * 0.65 + core * 0.35) * vA);
      }`,transparent:!0,depthWrite:!1}),c=new Bn(a,l);c.frustumCulled=!1,i.scene.add(c);let h=.8,f=0;function u(v){h=Af(v,0,1),a.setDrawRange(0,Math.floor(5e3*Math.min(1,h+f*.45)))}function m(){f=1,a.setDrawRange(0,5e3),i.audio.whoosh(),i.audio.sleighBells(void 0,.1,i.audio.sfxBus)}function g(v,d){f>0&&(f=Math.max(0,f-v*.24),f===0&&u(h));let p=a.drawRange.count,E=i.state.wind*2.8,T=f*9,y=42*.5;for(let S=0;S<p;S++){let M=S*3,w=o[S*2],x=s[M],b=s[M+1],P=s[M+2];if(T>.05){let N=Math.atan2(P,x);x+=(-Math.sin(N)*T+Math.cos(d*3+w)*1.6)*v,P+=(Math.cos(N)*T+Math.sin(d*3+w)*1.6)*v,b+=(Math.sin(w+d*2.2)*3.5+1.8*f)*v}else x+=(r[M]+E+Math.sin(d*.9+w)*.38)*v,P+=(r[M+2]+Math.cos(d*.8+w)*.32)*v,b+=r[M+1]*(1+Math.abs(E)*.15)*v;b<.05?(b=26,x=(Math.random()-.5)*42,P=(Math.random()-.5)*42):b>28&&(b=.2),x>y?x-=42:x<-y&&(x+=42),P>y?P-=42:P<-y&&(P+=42),s[M]=x,s[M+1]=b,s[M+2]=P}a.attributes.position.needsUpdate=!0}return{points:c,setAmount:u,shakeGlobe:m,update:g}}function jf(i){let t=new Float32Array(6600),n=new Float32Array(2200*3),s=new Float32Array(2200*3),r=new Float32Array(2200),o=new Float32Array(2200),a=new Float32Array(2200),l=new Float32Array(2200),c=new Float32Array(2200);for(let E=0;E<2200;E++)r[E]=999,o[E]=1,c[E]=0;let h=new Tt;h.setAttribute("position",new Mt(t,3)),h.setAttribute("aColor",new Mt(s,3)),h.setAttribute("aSize",new Mt(a,1)),h.setAttribute("aAlpha",new Mt(c,1));let f=new Ft({uniforms:{uScale:i.pointScale,uMap:{value:lu()}},vertexShader:`
      attribute vec3 aColor; attribute float aSize; attribute float aAlpha;
      uniform float uScale;
      varying vec3 vC; varying float vA;
      void main(){
        vC = aColor; vA = aAlpha;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aAlpha > 0.001 ? clamp(aSize * uScale / max(1.0, -mv.z), 1.0, 48.0) : 0.0;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform sampler2D uMap;
      varying vec3 vC; varying float vA;
      void main(){
        if (vA <= 0.002) discard;
        vec4 tex = texture2D(uMap, gl_PointCoord);
        gl_FragColor = vec4(vC * tex.rgb * vA, tex.a * vA);
      }`,transparent:!0,depthWrite:!1,blending:Bt}),u=new Bn(h,f);u.frustumCulled=!1,i.scene.add(u);let m=0;function g(E,T,y,S=1,M=.14,w=1.2){let x=m++%2200,b=x*3;t[b]=E.x,t[b+1]=E.y,t[b+2]=E.z,n[b]=T.x,n[b+1]=T.y,n[b+2]=T.z,s[b]=y.r,s[b+1]=y.g,s[b+2]=y.b,r[x]=0,o[x]=S,a[x]=M,l[x]=w,c[x]=1}let v=new R;function d(E,{count:T=24,speed:y=2,color:S=new oe(2.4,1.9,.9),life:M=1.1,size:w=.08,gravity:x=1.4,upward:b=.4}={}){for(let P=0;P<T;P++){let N=Math.random()*Math.PI*2,F=Math.random()*2-1,k=Math.sqrt(1-F*F),D=y*(.35+Math.random()*.75);v.set(k*Math.cos(N)*D,(F+b)*D,k*Math.sin(N)*D),g(E,v,S,M*(.7+Math.random()*.5),w*(1.5+Math.random()*1.4),x)}}function p(E){let T=!1;for(let y=0;y<2200;y++){if(r[y]>=o[y])continue;T=!0,r[y]+=E;let S=r[y]/o[y];if(S>=1){c[y]=0;continue}let M=y*3,w=Math.exp(-E*1.6);n[M]*=w,n[M+1]=n[M+1]*w-l[y]*E,n[M+2]*=w,t[M]+=n[M]*E,t[M+1]+=n[M+1]*E,t[M+2]+=n[M+2]*E,c[y]=Math.pow(1-S,1.4)}T&&(h.attributes.position.needsUpdate=!0,h.attributes.aColor.needsUpdate=!0,h.attributes.aSize.needsUpdate=!0,h.attributes.aAlpha.needsUpdate=!0)}return{mesh:u,spawn:g,burst:d,update:p}}function Qf(i){let t=new Float32Array(660),n=new Float32Array(660),s=new Float32Array(220),r=new Float32Array(220),o=new Float32Array(220),a=new Float32Array(220);for(let g=0;g<220;g++)s[g]=999,r[g]=1,a[g]=0;let l=new Tt;l.setAttribute("position",new Mt(t,3)),l.setAttribute("aSize",new Mt(o,1)),l.setAttribute("aAlpha",new Mt(a,1));let c=new Ft({uniforms:{uScale:i.pointScale,uMap:{value:bn()}},vertexShader:`
      attribute float aSize; attribute float aAlpha; uniform float uScale; varying float vA;
      void main(){
        vA = aAlpha;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aAlpha > 0.001 ? clamp(aSize * uScale / max(1.0, -mv.z), 2.0, 90.0) : 0.0;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform sampler2D uMap; varying float vA;
      void main(){
        if (vA <= 0.002) discard;
        float a = texture2D(uMap, gl_PointCoord).a * vA;
        gl_FragColor = vec4(vec3(0.86, 0.90, 0.98), a * 0.42);
      }`,transparent:!0,depthWrite:!1}),h=new Bn(l,c);h.frustumCulled=!1,i.scene.add(h);let f=0;function u(g,v=.5){let d=f++%220,p=d*3;t[p]=g.x,t[p+1]=g.y,t[p+2]=g.z,n[p]=(Math.random()-.5)*.25,n[p+1]=.8+Math.random()*.45,n[p+2]=(Math.random()-.5)*.25,s[d]=0,r[d]=3.2+Math.random()*1.4,o[d]=v,a[d]=.01}function m(g){let v=i.state.wind*1.4,d=!1;for(let p=0;p<220;p++){if(s[p]>=r[p])continue;d=!0,s[p]+=g;let E=s[p]/r[p];if(E>=1){a[p]=0;continue}let T=p*3;t[T]+=(n[T]+v*(.4+E))*g,t[T+1]+=n[T+1]*g,t[T+2]+=n[T+2]*g,o[p]+=g*.42,a[p]=Math.sin(E*Math.PI)*(1-E*.5)}d&&(l.attributes.position.needsUpdate=!0,l.attributes.aSize.needsUpdate=!0,l.attributes.aAlpha.needsUpdate=!0)}return{mesh:h,emit:u,update:m}}var Ky=[[new oe(3.2,.45,.5),new oe(3,2.2,.7)],[new oe(.5,2.8,1.4),new oe(2.6,2.8,1)],[new oe(.6,1.6,3.4),new oe(2.6,1,2.8)],[new oe(3.2,2.3,.8),new oe(3.2,1.2,.4)],[new oe(3,.7,1.9),new oe(.8,2.5,3.2)]];function ep(i){let e=[],s=new Tt,r=new Mt(new Float32Array(960*11*6),3),o=new Mt(new Float32Array(960*11*6),3);s.setAttribute("position",r),s.setAttribute("color",o),s.setDrawRange(0,0);let a=new Cs(s,new yi({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Bt,fog:!1})),l=new Tt;l.setAttribute("position",r),l.setAttribute("aColor",o),l.setIndex(Array.from({length:960},(y,S)=>S*11*2));let c=new Bn(l,new Ft({transparent:!0,blending:Bt,depthWrite:!1,uniforms:{scale:i.pointScale},vertexShader:"attribute vec3 aColor;uniform float scale;varying vec3 tint;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(scale*.58/max(1.,-p.z),3.,24.);tint=aColor;}",fragmentShader:"varying vec3 tint;void main(){vec2 p=gl_PointCoord-.5;float r=dot(p,p);gl_FragColor=vec4(tint*(exp(-120.*r)+.18*exp(-18.*r)),1.);}"}));c.frustumCulled=!1,i.scene.add(c),a.frustumCulled=!1,i.scene.add(a);let h=[],f=0;function u(y,S,M){let w=M==="willow",x=w?84:124,b=new oe,P=new R;for(let N=0;N<x;N++){let F=1-2*(N+.5)/x,k=Math.sqrt(1-F*F),D=N*2.39996+Math.random()*.07,O=(w?4.35:5.15)*(.82+Math.random()*.24);P.set(k*Math.cos(D),F,k*Math.sin(D)).multiplyScalar(O),P.y+=w?2.4:.6,w?b.setRGB(2.7,1.26,.25):M==="prism"?b.setHSL(D/6.283%1,.94,.56).multiplyScalar(3.6):b.copy(S[N%5?0:1]),b.multiply(b).multiplyScalar(.29),h[f]={x:y.x,y:y.y,z:y.z,vx:P.x,vy:P.y,vz:P.z,c:b.clone(),age:0,life:(w?2.45:1.48)+Math.random()*.56,willow:w},f=(f+1)%960}}function m(y){let S=0;for(let M of h){if(M.age>=M.life)continue;M.age+=y;let w=M.age/M.life,x=1-jt.smoothstep(w,.45,1),b=Math.min(M.age,(M.willow?.92:.44)*(.6+w)),P=Math.exp(-M.age*8),N=.76+.24*Math.cos(24*M.age+M.vx*13);for(let F=0;F<=11;F++){let k=F/11,D=M.age-k*b,O=(1-Math.exp(-.94*D))/.94,Z=M.x+M.vx*O+i.state.wind*D*D*.43,J=M.y+M.vy*O-(M.willow?1.13:.86)*D*D,te=M.z+M.vz*O,j=(1-k)**2*x*N*(F===0?1.18:.62);for(let ie=0;ie<(F===0||F===11?1:2);ie++)r.setXYZ(S,Z,J,te),o.setXYZ(S++,(M.c.r+P)*j,(M.c.g+P)*j,(M.c.b+P)*j)}}if(c.visible=a.visible=S>0,l.setDrawRange(0,S/22),S){s.setDrawRange(0,S);for(let M of[r,o])M.clearUpdateRanges(),M.addUpdateRange(0,S*3),M.needsUpdate=!0}}let g=new gn("#ffd699",0,45,1.4);i.scene.add(g);let v=0;function d(y,S){let M=new R(y.x+(Math.random()-.5)*3,.2,y.z+(Math.random()-.5)*3),w=xs(Ky),x=S||xs(["sphere","ring","heart","double","willow","prism","prism","willow"]);e.push({pos:M.clone(),start:M,target:y.clone(),t:0,dur:.78+Math.random()*.28,pal:w,shape:x,trail:0}),i.audio.launch()}function p(y=1){let S=new R;i.camera.getWorldDirection(S),S.y=0,S.lengthSq()<1e-4&&S.set(0,0,-1),S.normalize();let M=new R().crossVectors(S,new R(0,1,0)).normalize();for(let w=0;w<y;w++)setTimeout(()=>{let x=(w%2===0?-1:1)*(4.1+Math.random()*1.52),b=6.5+Math.random()*5.5,P=new R().addScaledVector(S,b).addScaledVector(M,x);P.y=6.45+Math.random()*1.36,d(P,y>1&&w===0?"prism":y>2&&w===1?"willow":void 0)},w*260)}function E(y,S,M){i.audio.boom(0,M==="double"?1.15:.9),g.position.copy(y),g.color.copy(S[0]).multiplyScalar(.5),v=38,i.smoke.emit(y,1.3),i.sparks.burst(y,{count:44,speed:2.4,color:new oe(4,2.7,1.3),life:.55,size:.23}),M!=="heart"&&M!=="ring"&&u(y,S,M);let w=new R;if(M==="heart"){let b=Math.atan2(-i.camera.position.x,i.camera.position.z),P=Math.cos(b),N=Math.sin(b);for(let F=0;F<110;F++){let k=F/110*Math.PI*2,D=16*Math.pow(Math.sin(k),3)*.24,O=(13*Math.cos(k)-5*Math.cos(2*k)-2*Math.cos(3*k)-Math.cos(4*k))*.24;w.set(D*P,O+.8,D*N).multiplyScalar(.95+Math.random()*.12),i.sparks.spawn(y,w,F%3?S[0]:S[1],1.7+Math.random()*.5,.24,1.5)}}else if(M==="ring"){let b=(Math.random()-.5)*.9,P=(Math.random()-.5)*.9,N=new On(b,0,P);for(let F=0;F<95;F++){let k=F/95*Math.PI*2;w.set(Math.cos(k)*5.2,0,Math.sin(k)*5.2).applyEuler(N),w.y+=.6,i.sparks.spawn(y,w,S[0],1.65+Math.random()*.4,.24,1.6)}i.sparks.burst(y,{count:40,speed:2.2,color:S[1],life:1.2,size:.1,gravity:1.5})}else M==="double"?(i.sparks.burst(y,{count:105,speed:5.4,color:S[0],life:1.85,size:.13,gravity:1.7,upward:.15}),i.sparks.burst(y,{count:60,speed:2.8,color:S[1],life:1.4,size:.11,gravity:1.4,upward:.15})):(i.sparks.burst(y,{count:120,speed:5.2,color:S[0],life:1.8,size:.125,gravity:1.7,upward:.15}),i.sparks.burst(y,{count:35,speed:3.4,color:S[1],life:1.3,size:.09,gravity:1.5,upward:.15}))}function T(y){m(y),v>0&&(v=Math.max(0,v-y*55),g.intensity=v);for(let S=e.length-1;S>=0;S--){let M=e[S];M.t+=y/M.dur;let w=Math.min(1,M.t),x=1-Math.pow(1-w,2.2);M.pos.lerpVectors(M.start,M.target,x),M.trail+=y,M.trail>.016&&(M.trail=0,i.sparks.spawn(M.pos,new R((Math.random()-.5)*.6,-1.2,(Math.random()-.5)*.6),M.pal[1],.68,.23,1)),w>=1&&(E(M.target,M.pal,M.shape),e.splice(S,1))}}return{launchAt:d,launchRandom:p,update:T}}function tp(i){let e=new je;i.scene.add(e);let t=[],n=lu(),s=bn(),r=["#ffe596","#9ee6ff","#ffb8d8","#b8ffd2","#ffd1a3"];function o(h){let f=-Math.PI*.85+h*1.6180339%1*Math.PI*1.7,u=18+h%5*2.4,m=9.5+h*.618%1*7.5;return new R(Math.sin(f)*u,m,-Math.cos(f)*u-4)}function a(h,{animateFrom:f}={}){let u=t.length,m=o(u),g=new oe(r[u%r.length]),v=new je,d=new nn(new Kt({map:n,color:g.clone().multiplyScalar(2.4),transparent:!0,opacity:1,depthWrite:!1,blending:Bt}));d.scale.setScalar(1.35),v.add(d);let p=new nn(new Kt({map:s,color:g,transparent:!0,opacity:.65,depthWrite:!1,blending:Bt}));p.scale.setScalar(2.4),v.add(p);let E=new Y(new pt(.9,8,8),new It({visible:!1}));v.add(E),v.position.copy(f||m),v.userData.interactive={hint:`✦ 愿望星：「${h.text.slice(0,14)}${h.text.length>14?"…":""}」`,onClick:()=>{i.audio.chime(1318.5),i.events.emit("bubble",{pos:v.position.clone().add(new R(0,.8,0)),text:`✦ ${h.text}`}),i.sparks.burst(v.position.clone(),{count:28,speed:1.8,color:g.clone().multiplyScalar(2.2),life:1,size:.09,gravity:.2})}},i.interactive.push(v),e.add(v);let T={holder:v,core:d,halo:p,wish:h,target:m,phase:Math.random()*6.28,flying:!!f,start:f?f.clone():m.clone(),t:0,trail:0};return t.push(T),T}function l(){for(let h of t){e.remove(h.holder);for(let u of h.holder.children)u.isMesh&&u.geometry.dispose(),u.material?.dispose();let f=i.interactive.indexOf(h.holder);f>=0&&i.interactive.splice(f,1)}t.length=0}function c(h,f){for(let u of t){if(u.flying){u.t+=h/1.9;let g=Math.min(1,u.t),v=1-Math.pow(1-g,3);u.holder.position.lerpVectors(u.start,u.target,v),u.holder.position.x+=Math.sin(g*Math.PI*2)*1.1*(1-g),u.holder.position.y+=Math.sin(g*Math.PI)*1.8,u.trail+=h,u.trail>.03&&(u.trail=0,i.sparks.spawn(u.holder.position,new R((Math.random()-.5)*.4,-.3,(Math.random()-.5)*.4),new oe(2.6,2.2,1.2),.7,.16,.1)),g>=1&&(u.flying=!1,i.sparks.burst(u.target,{count:45,speed:2.6,color:new oe(2.8,2.4,1.2),life:1.2,size:.1,gravity:.2}),i.audio.arpeggio(["E6","G#6","B6","E7"],.055,.08))}let m=.82+.25*Math.sin(f*2.5+u.phase);u.core.scale.setScalar(1.35*m),u.halo.material.opacity=.42+.25*Math.sin(f*2.5+u.phase)}}return{group:e,addStar:a,clear:l,update:c,get count(){return t.length}}}function np(i){let e=i.getContext("2d"),t=0,n=0,s=1,r=!0,o=[],a=-999,l=-999;function c(){s=Math.min(window.devicePixelRatio||1,2),t=window.innerWidth,n=window.innerHeight,i.width=Math.floor(t*s),i.height=Math.floor(n*s),e.setTransform(s,0,0,s,0,0)}c(),window.addEventListener("resize",c);let h=["#fff5d6","#ffd27a","#ff9db8","#a3e4ff","#ffffff"];function f(g,v,d,p,E,T,y){o.length>260&&o.shift(),o.push({x:g,y:v,vx:d,vy:p,r:E,age:0,life:T,star:y,col:h[Math.floor(Math.random()*h.length)],rot:Math.random()*6.28})}window.addEventListener("pointermove",g=>{if(!r)return;let v=g.clientX-a,d=g.clientY-l;if(!(v*v+d*d<36)){a=g.clientX,l=g.clientY;for(let p=0;p<2;p++)f(g.clientX+(Math.random()-.5)*6,g.clientY+(Math.random()-.5)*6,(Math.random()-.5)*28,14+Math.random()*28,2.2+Math.random()*3.4,.55+Math.random()*.45,Math.random()<.45)}},{passive:!0}),window.addEventListener("pointerdown",g=>{if(r)for(let v=0;v<10;v++){let d=v/10*Math.PI*2+Math.random()*.3,p=35+Math.random()*55;f(g.clientX,g.clientY,Math.cos(d)*p,Math.sin(d)*p,2.5+Math.random()*3,.5+Math.random()*.35,!0)}},{passive:!0});function u(g,v,d,p){e.save(),e.translate(g,v),e.rotate(p),e.beginPath(),e.moveTo(0,-d*1.9),e.lineTo(d*.38,-d*.38),e.lineTo(d*1.9,0),e.lineTo(d*.38,d*.38),e.lineTo(0,d*1.9),e.lineTo(-d*.38,d*.38),e.lineTo(-d*1.9,0),e.lineTo(-d*.38,-d*.38),e.closePath(),e.fill(),e.restore()}function m(g){if(!o.length){r||e.clearRect(0,0,t,n);return}e.clearRect(0,0,t,n),e.globalCompositeOperation="lighter";for(let v=o.length-1;v>=0;v--){let d=o[v];if(d.age+=g,d.age>=d.life){o.splice(v,1);continue}let p=1-d.age/d.life;d.x+=d.vx*g,d.y+=d.vy*g,d.vy+=32*g,d.rot+=g*2.2,e.globalAlpha=p*p*.85,e.fillStyle=d.col,d.star?u(d.x,d.y,d.r*p,d.rot):(e.beginPath(),e.arc(d.x,d.y,d.r*p,0,Math.PI*2),e.fill())}e.globalAlpha=1,e.globalCompositeOperation="source-over"}return{update:m,setEnabled(g){r=g,g||(o.length=0,e.clearRect(0,0,t,n))}}}var ip=["#ee5654","#ffcf75","#ffeeae","#58c5c1","#ffe0a1","#ffbb58"],sp=["C6","D6","E6","G6","A6","C7","D7","E7"];function rp(i,e){function t(){i.innerHTML="";let s=window.innerWidth,r=Math.max(12,Math.min(34,Math.floor(s/54))),o=Math.max(2,Math.round(s/440)),a=document.createElementNS("http://www.w3.org/2000/svg","svg");a.setAttribute("viewBox",`0 0 ${s} 70`);let l=document.createElementNS("http://www.w3.org/2000/svg","path"),c="M 0 6",h=s/o;for(let f=0;f<o;f++){let u=f*h,m=(f+1)*h;c+=` Q ${(u+m)/2} 38 ${m} 6`}l.setAttribute("d",c),l.setAttribute("fill","none"),l.setAttribute("stroke","rgba(220,210,190,0.28)"),l.setAttribute("stroke-width","2"),a.appendChild(l),i.appendChild(a);for(let f=0;f<r;f++){let u=(f+.5)/r,m=u*s,g=u*o%1,v=6+4*g*(1-g)*16+7,d=document.createElement("span");d.className="bulb",d.style.left=`${m}px`,d.style.top=`${v}px`,d.style.setProperty("--c",ip[f%ip.length]),d.style.setProperty("--d",`${f*.23%1.8}s`),d.style.animationDelay=`${f*.19%3.2}s`;let p=()=>{d.classList.remove("pop"),d.offsetWidth,d.classList.add("pop"),e.ready&&e.celesta(ei(sp[f%sp.length]),e.now,.9,.08,e.sfxBus)};d.addEventListener("pointerdown",E=>{E.stopPropagation(),p()}),d.addEventListener("pointerenter",()=>{e.ready&&p()}),i.appendChild(d)}}t();let n;window.addEventListener("resize",()=>{clearTimeout(n),n=setTimeout(t,200)})}var jy={music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',bulb:'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',ornament:'<circle cx="12" cy="14" r="7"/><path d="M10 7V5a2 2 0 0 1 4 0v2M8.5 14c1.5 1.2 5.5 1.2 7 0"/>',star:'<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3"/>',calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M9 15l2 2 4-4"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',camera:'<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',firework:'<path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.5 3.5M15.5 15.5 19 19M19 5l-3.5 3.5M8.5 15.5 5 19"/><circle cx="12" cy="12" r="2"/>',sleigh:'<path d="M3 18h15a4 4 0 0 0 4-4M5 14h11l2-5H7l-2 5zM7 18v-4M15 18v-4M9 9V6h4v3"/>',globe:'<circle cx="12" cy="11" r="7"/><path d="M7 19h10l1 2H6l1-2zM12 7v8M9 9.5l6 3M15 9.5l-6 3"/>',sliders:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M2 14h4M10 8h4M18 16h4"/>',help:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>'};function op(){document.querySelectorAll("[data-icon]").forEach(e=>{let t=jy[e.dataset.icon];e.dataset.close&&e.setAttribute("aria-label","关闭"),t&&(e.innerHTML=`<svg class="ic" viewBox="0 0 24 24">${t}</svg>`)});let i=["音乐","灯光","装饰","许愿","日历","贺卡","拍照","烟花","雪橇","雪球","设置","玩法"];document.querySelectorAll("#dock button").forEach((e,t)=>{let n=document.createElement("span");n.textContent=i[t],e.appendChild(n),e.setAttribute("aria-label",e.dataset.tip)})}var ct=i=>document.querySelector(i),Qy=["希望明年和喜欢的人一起看一场大雪 ❄️","愿家人平安健康，三餐四季温暖如常 🕯️","希望所有努力都不被辜负，灵感与好运常伴 ✨","愿今年的遗憾，都是明年惊喜的铺垫 🎁","想要去北极看一次漫天翠绿的极光 🌌","希望烦恼像雪花一样融化，快乐像星光一样闪烁 ⭐","愿每一个认真生活的人，今夜都能收到温柔的回响 🎄"],sa=["愿漫天飘雪带去我最真挚的祝福，圣诞快乐，岁岁平安。","在这星光与炉火交织的冬夜，愿好运与温暖常伴你左右。","把一整个冬天的星光、松香与甜蜜，都打包寄给最珍贵的你。","Merry Christmas! 愿你永远保有拆开礼物时的那份雀跃与期待。","钟声敲响，雪落成诗。愿新的一年，所求皆如愿，所行皆坦途。"],ap=[{icon:"🕯️",title:"点亮第一支冬日蜡烛",text:"十二月翻开第一页，今晚不妨泡一杯热茶，把心情调到温暖的橙黄色。"},{icon:"❄️",title:"初雪的问候",text:"每一片落下的雪花都是独一无二的六边形几何奇迹。",act:"来一场雪球暴雪",fn:i=>i.shakeGlobe()},{icon:"☕",title:"热可可日",text:"加一点肉桂粉与两颗棉花糖，冬天立刻就变得柔软起来。"},{icon:"🎶",title:"音乐树秘密",text:"小提示：点击圣诞树上的每一个彩球、铃铛或星星，它们都是五声音阶的音符！"},{icon:"🧣",title:"暖意加倍",text:"出门别忘围上围巾，把寒风挡在领口之外。"},{icon:"🚂",title:"极地特快发车",text:"绕树奔跑的小火车正满载礼物，点击它听一听清亮的蒸汽汽笛吧！",act:"鸣笛出发",fn:i=>i.toggleTrain(!0)},{icon:"🍪",title:"姜饼人出炉",text:"空气里飘来蜂蜜与姜糖的香气，据说咬掉姜饼人的第一口会带来好运。"},{icon:"🌌",title:"极光预报",text:"北纬 66.5° 今夜地磁活跃，抬头看看绿紫交织的极光幕布吧！",act:"点亮极光",fn:i=>i.setAurora(!0)},{icon:"📮",title:"北极邮局开业",text:"寄往北极的信件永远免邮资。在树旁邮筒投递一个愿望，它会升上夜空。",act:"去许个愿",fn:i=>i.openModal("modal-wish")},{icon:"🎨",title:"专属装扮时刻",text:"圣诞树上还留着几根空枝丫，挂上一颗只属于你的星星或爱心吧！",act:"装饰圣诞树",fn:i=>i.toggleDecor(!0)},{icon:"⛄",title:"雪人的悄悄话",text:"树下那位戴黑礼帽的雪人其实是个话痨，多戳他几次会有惊喜台词。"},{icon:"🎆",title:"冬夜烟火大会",text:"寒冷的夜空最适合用漫天绚烂的烟花来升温！",act:"放三发烟花",fn:i=>i.launchFireworks(3)},{icon:"🔔",title:"圣诞铃声",text:"传说只要还相信奇迹，就能听见来自北极的银铃声。",act:"切换下一首歌",fn:i=>i.nextSong()},{icon:"🌟",title:"今日份小确幸 · 12月14日",text:"距离圣诞节只剩十一天啦！今天为你解锁漫天彩虹流光与烟花礼赞！",act:"开启彩虹流光",fn:i=>{i.setLightMode("rainbow"),i.launchFireworks(2)}},{icon:"🧦",title:"挂起圣诞袜",text:"挑一只最大最暖和的长筒袜，留给即将到来的平安夜惊喜。"},{icon:"🦌",title:"鲁道夫的试飞",text:"红鼻子驯鹿正在夜空热身试飞，记住：雪橇飞过时点它可以接空投礼盒！",act:"召唤圣诞老人",fn:i=>i.summonSanta()},{icon:"🏠",title:"林间小木屋",text:"远处雪松林里的小木屋亮着暖灯，点击屋子可以帮主人开关窗灯。"},{icon:"🌠",title:"流星之夜",text:"仰望夜空，偶有流星划过天际，趁它消失前默念你的心愿。",act:"召唤流星",fn:i=>i.spawnMeteor()},{icon:"💌",title:"手写一封贺卡",text:"用当前 3D 雪夜画面生成一张专属圣诞贺卡，发给想念的人吧。",act:"制作贺卡",fn:i=>i.openModal("modal-card")},{icon:"🌲",title:"松针与雪香",text:"深吸一口冬夜清冽的空气，听风吹过松林的沙沙声。"},{icon:"❄️",title:"冬至将至",text:"漫漫长夜过后，阳光就会一天比一天更长。"},{icon:"🎁",title:"包装秘密礼物",text:"最珍贵的礼物不一定装在盒子里，也可能是彼此陪伴的此刻。"},{icon:"✨",title:"平安夜前夕",text:"彩灯全部检查完毕，礼物袋已装满，静待明晚钟声响起。"},{icon:"🎅",title:"平安夜狂欢！",text:"Merry Christmas Eve! 祝你平安喜乐，万事胜意，今夜属于奇迹！",act:"开启圣诞大狂欢",fn:i=>i.celebrate()}],lp=["linear-gradient(145deg,#b92434,#75121d)","linear-gradient(145deg,#1d6442,#103b26)","linear-gradient(145deg,#254684,#142852)","linear-gradient(145deg,#a87424,#6e4812)"];function e1(i){let e=new TextEncoder().encode(JSON.stringify(i)),t="";return e.forEach(n=>t+=String.fromCharCode(n)),btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function t1(i){let e=i.replace(/-/g,"+").replace(/_/g,"/")+"===".slice((i.length+3)%4),t=atob(e),n=Uint8Array.from(t,s=>s.charCodeAt(0));return JSON.parse(new TextDecoder().decode(n))}function cp(i,e){let t=ct("#toasts");function n({icon:L="✨",text:V="",action:Q,duration:H=3400}){let ee=document.createElement("div");if(ee.className="toast",ee.innerHTML=`<span class="t-ic">${L}</span><span></span>`,ee.children[1].textContent=V,Q){let Be=document.createElement("button");Be.textContent=Q.label,Be.onclick=()=>{Q.onClick(),ve()},ee.appendChild(Be)}for(t.appendChild(ee);t.children.length>3;)t.firstChild.remove();let ve=()=>{ee.classList.contains("out")||(ee.classList.add("out"),setTimeout(()=>ee.remove(),400))};setTimeout(ve,H)}i.events.on("toast",n);let s=ct("#tooltip");function r(L,V,Q){if(!L){s.classList.remove("show");return}s.textContent=L,s.style.left=`${Math.min(window.innerWidth-220,V)}px`,s.style.top=`${Math.min(window.innerHeight-48,Q)}px`,s.classList.add("show")}document.querySelectorAll("#dock button[data-tip]").forEach(L=>{L.addEventListener("pointerenter",V=>r(L.dataset.tip,V.clientX,V.clientY-46)),L.addEventListener("pointermove",V=>r(L.dataset.tip,V.clientX,V.clientY-46)),L.addEventListener("pointerleave",()=>r(""))});let o=ct("#bubbles"),a=[],l=new R;function c({pos:L,text:V,duration:Q=3.8}){let H=document.createElement("div");H.className="bubble",H.textContent=V,o.appendChild(H);let ee={el:H,pos:L.clone(),t:0,duration:Q};a.push(ee),h(0)}i.events.on("bubble",c);function h(L){let V=window.innerWidth,Q=window.innerHeight;for(let H=a.length-1;H>=0;H--){let ee=a[H];if(ee.t+=L,l.copy(ee.pos).project(i.camera),l.z>1)ee.el.style.opacity="0";else{let ve=(l.x*.5+.5)*V,Be=(-l.y*.5+.5)*Q;ee.el.style.opacity="1",ee.el.style.left=`${Math.max(120,Math.min(V-120,ve))}px`,ee.el.style.top=`${Math.max(80,Math.min(Q-60,Be))}px`}ee.t>=ee.duration&&!ee.leaving&&(ee.leaving=!0,ee.el.classList.add("out"),setTimeout(()=>ee.el.remove(),360),a.splice(H,1))}}let f=ct("#cd-d"),u=ct("#cd-h"),m=ct("#cd-m"),g=ct("#cd-s"),v=ct("#cd-label"),d=ct("#countdown"),p=["","","",""];function E(){let L=new Date,V=L.getFullYear();if(L.getMonth()===11&&L.getDate()===25){d.classList.add("xmas"),v.textContent="🎄 今天就是圣诞节 · 圣诞快乐！",[f,u,m,g].forEach(Be=>Be.textContent="✦");return}d.classList.contains("xmas")&&(d.classList.remove("xmas"),v.textContent="距离圣诞节还有",p.fill(null));let H=new Date(V,11,25,0,0,0);L>H&&(H=new Date(V+1,11,25,0,0,0));let ee=Math.max(0,Math.floor((H-L)/1e3)),ve=[String(Math.floor(ee/86400)).padStart(2,"0"),String(Math.floor(ee%86400/3600)).padStart(2,"0"),String(Math.floor(ee%3600/60)).padStart(2,"0"),String(ee%60).padStart(2,"0")];[f,u,m,g].forEach((Be,xe)=>{ve[xe]!==p[xe]&&(Be.textContent=ve[xe],Be.classList.remove("tick"),Be.offsetWidth,Be.classList.add("tick"),p[xe]=ve[xe])})}E(),setInterval(E,1e3);function T(L){S();let V=ct("#"+L);V&&(V.classList.remove("hidden"),V.setAttribute("role","dialog"),V.setAttribute("aria-modal","true"),V.setAttribute("aria-label",V.querySelector("h2")?.textContent||"圣诞礼物"),V.querySelector("button")?.focus({preventScroll:!0}),i.audio.uiTick(),L==="modal-card"&&Oe(!0),L==="modal-advent"&&se())}function y(L){let V=ct("#"+L);V&&V.classList.add("hidden")}function S(){document.querySelectorAll(".modal").forEach(L=>L.classList.add("hidden")),ct("#settings").classList.remove("open"),ct('[data-action="settings"]').classList.remove("on")}document.querySelectorAll("[data-close]").forEach(L=>{L.addEventListener("click",()=>{let V=L.dataset.close;V==="settings"?(ct("#settings").classList.remove("open"),ct('[data-action="settings"]').classList.remove("on")):y(V)})}),document.querySelectorAll(".modal").forEach(L=>{L.addEventListener("click",V=>{V.target===L&&L.classList.add("hidden")})});let M={clock:"敲钟楼",snow:"戳雪人",house:"开关窗灯",train:"让火车鸣笛",note:"敲响挂件",drop:"拆空投"},w=new Set;try{w=new Set(JSON.parse(localStorage.getItem("xmas.stamps")||"[]").filter(L=>Object.hasOwn(M,L)))}catch{}function x(){let L=w.size===Object.keys(M).length;ct("#stamps-count").textContent=w.size+" / 6",ct("#stamps").replaceChildren(...Object.entries(M).map(([V,Q])=>{let H=document.createElement("button");return H.onclick=()=>{S(),e.visit(V)},H.textContent=(w.has(V)?"✦ ":"○ ")+Q,H.classList.toggle("earned",w.has(V)),H})),ct("#encore").hidden=!L,ct("#stamp-tip").hidden=L,ct('[data-action="help"] span').textContent="集章 "+w.size+"/6"}x(),ct("#encore").onclick=()=>{S(),e.finale()},i.events.on("orn-ring",()=>i.events.emit("stamp","note")),i.events.on("stamp",L=>{if(!w.has(L)){w.add(L),x();try{localStorage.setItem("xmas.stamps",JSON.stringify([...w]))}catch{}n({icon:"✦",text:w.size===6?"印章集齐！庆典已解锁":M[L]+" · 已集 "+w.size+" / 6 枚印章",duration:2400})}}),i.events.on("gift-open",L=>{if(document.querySelector(".modal:not(.hidden)"))return;let V=ct("#gr-play");V.hidden=!L.run,V.textContent=L.label||"",V.onclick=()=>{y("modal-gift"),L.run?.(e)},ct("#gr-icon").textContent=L.icon,ct("#gr-title").textContent=L.title,ct("#gr-text").textContent=L.text,T("modal-gift")});let b=[];try{b=JSON.parse(localStorage.getItem("xmas.wishes")||"[]")}catch{b=[]}Array.isArray(b)||(b=[]),b=b.filter(L=>typeof L?.text=="string");let P=ct("#wish-count"),N=ct("#wish-text"),F=ct("#wish-len"),k=ct("#wish-list");function D(){if(P.textContent=String(b.length),!b.length){k.innerHTML='<li class="empty">还没有寄出愿望，写下第一个心愿吧 ✦</li>';return}k.innerHTML="";for(let L of[...b].reverse()){let V=document.createElement("li"),Q=document.createElement("span");Q.textContent=L.text;let H=document.createElement("time");H.textContent=L.time||"",V.append(Q,H),k.appendChild(V)}}function O(){for(let L of b)i.wishStars.addStar(L);D()}N.addEventListener("input",()=>{F.textContent=`${N.value.length}/60`}),ct("#wish-random").addEventListener("click",()=>{N.value=xs(Qy),F.textContent=`${N.value.length}/60`,i.audio.uiTick()}),ct("#wish-send").addEventListener("click",()=>{let L=N.value.trim();if(!L){n({icon:"📮",text:"先写下你的圣诞心愿吧～"});return}let V=new Date,Q=`${V.getMonth()+1}/${V.getDate()} ${String(V.getHours()).padStart(2,"0")}:${String(V.getMinutes()).padStart(2,"0")}`,H={text:L,time:Q};b.push(H);try{localStorage.setItem("xmas.wishes",JSON.stringify(b))}catch{}N.value="",F.textContent="0/60",D(),y("modal-wish"),i.wishStars.addStar(H,{animateFrom:e.mailboxPos()}),i.audio.whoosh(),n({icon:"⭐",text:"愿望已乘着星光寄往北极！点击夜空中的星可随时重温。"})}),ct("#wish-clear").addEventListener("click",()=>{if(!(!b.length||!confirm("清除这台设备上保存的所有愿望星？"))){b=[];try{localStorage.removeItem("xmas.wishes")}catch{}i.wishStars.clear(),D(),n({icon:"✨",text:"愿望星已清空，随时可以重新许愿。"})}}),i.events.on("open-wish",()=>T("modal-wish"));let Z=new Date().getFullYear(),J=Z===2026?"xmas.advent":"xmas.advent."+Z,te=[];try{te=JSON.parse(localStorage.getItem(J)||"[]")}catch{te=[]}Array.isArray(te)||(te=[]);let j=ct("#advent-grid"),ie=ct("#advent-reveal");function se(){j.classList.remove("hidden"),ie.classList.add("hidden"),j.innerHTML="";let L=new Date,V=L.getMonth()===11?L.getDate():24;for(let Q=1;Q<=24;Q++){let H=document.createElement("button");H.setAttribute("aria-label","12 月 "+Q+" 日");let ee=Q>V,ve=te.includes(Q),Be=Q===V&&L.getMonth()===11;H.className="door"+(ve?" opened":"")+(ee?" locked":"")+(Be?" today":""),H.style.setProperty("--bg",lp[(Q-1)%lp.length]),H.innerHTML=`<div class="face back">${ap[Q-1].icon}</div><div class="face front"><span>${Q}</span></div>`,H.addEventListener("click",()=>{if(ee){H.classList.remove("shake"),H.offsetWidth,H.classList.add("shake"),i.audio.uiTick(),n({icon:"🔒",text:`12 月 ${Q} 日的小门还没到开启时间哦（今天是 12 月 ${V} 日）`});return}if(te.includes(Q))i.audio.uiTick();else{te.push(Q);try{localStorage.setItem(J,JSON.stringify(te))}catch{}i.audio.pop()}let xe=ap[Q-1];ct("#ar-day").textContent=`December ${Q}`,ct("#ar-icon").textContent=xe.icon,ct("#ar-title").textContent=xe.title,ct("#ar-text").textContent=xe.text;let Ee=ct("#ar-action");xe.act&&xe.fn?(Ee.hidden=!1,Ee.textContent=xe.act,Ee.onclick=()=>{y("modal-advent"),xe.fn(e)}):Ee.hidden=!0,j.classList.add("hidden"),ie.classList.remove("hidden")}),j.appendChild(H)}}ct("#ar-back").addEventListener("click",se);let Le=ct("#card-canvas"),Fe=Le.getContext("2d"),De=ct("#card-to"),Ye=ct("#card-msg"),ot=ct("#card-from");De.value="亲爱的你",Ye.value=sa[0],ot.value="圣诞夜的旅人";let ue="classic",me=null;function ze(L,V,Q,H,ee,ve){let Be=[...V.replace(/\s+/g," ")],xe="",Ee=H;for(let Ve of Be){if(Ve===`
`){L.fillText(xe,Q,Ee),xe="",Ee+=ve;continue}let Ue=xe+Ve;L.measureText(Ue).width>ee&&xe?(L.fillText(xe,Q,Ee),xe=Ve,Ee+=ve):xe=Ue}xe&&L.fillText(xe,Q,Ee)}function Oe(L=!1){(L||!me)&&(me=e.captureSceneImage());let V=Le.width,Q=Le.height,H=Fe,ve={classic:{bg:["#5e0f19","#991b28"],frame:"#f3cf80",paper:"#fff7e8",ink:"#4d1b18",accent:"#c9343f"},night:{bg:["#081129","#162956"],frame:"#cfe3ff",paper:"#0e1936",ink:"#f2f5ff",accent:"#f6d58e"},vintage:{bg:["#e6d5b8","#cbb28a"],frame:"#7d4d2a",paper:"#f8eedb",ink:"#4a2f1d",accent:"#a82932"}}[ue],Be=H.createLinearGradient(0,0,0,Q);Be.addColorStop(0,ve.bg[0]),Be.addColorStop(1,ve.bg[1]),H.fillStyle=Be,H.fillRect(0,0,V,Q),H.strokeStyle=ve.frame,H.lineWidth=4,H.strokeRect(36,36,V-72,Q-72),H.lineWidth=1.5,H.globalAlpha=.6,H.strokeRect(50,50,V-100,Q-100),H.globalAlpha=1,H.fillStyle=ve.frame,H.font='italic 82px Georgia, "Brush Script MT", serif',H.textAlign="center",H.fillText("Merry Christmas",V/2,146),H.font='26px "KaiTi", "STKaiti", serif',H.fillText("· "+Z+" 圣诞快乐 ·",V/2,194);let xe=86,Ee=236,Ve=V-172,Ue=680;if(H.save(),H.beginPath(),H.roundRect(xe,Ee,Ve,Ue,22),H.clip(),me){let We=me.width/me.height,I=Ve/Ue,B=0,re=0,de=me.width,K=me.height;We>I?(de=me.height*I,B=(me.width-de)/2):(K=me.width/I,re=(me.height-K)/2),H.drawImage(me,B,re,de,K,xe,Ee,Ve,Ue)}H.restore(),H.strokeStyle=ve.frame,H.lineWidth=3,H.beginPath(),H.roundRect(xe,Ee,Ve,Ue,22),H.stroke();let $e=86,q=950,Ie=V-172,pe=385;H.fillStyle=ve.paper,H.beginPath(),H.roundRect($e,q,Ie,pe,20),H.fill(),H.strokeStyle=ve.frame,H.lineWidth=2,H.globalAlpha=.5,H.beginPath(),H.roundRect($e+12,q+12,Ie-24,pe-24,14),H.stroke(),H.globalAlpha=1,H.textAlign="left",H.fillStyle=ve.accent,H.font='bold 36px "KaiTi", "STKaiti", serif',H.fillText(`To ${De.value.trim()||"你"}：`,$e+48,q+84),H.fillStyle=ve.ink,H.font='34px "KaiTi", "STKaiti", serif',ze(H,Ye.value.trim()||sa[0],$e+48,q+136,Ie-96,44),H.textAlign="right",H.fillStyle=ve.accent,H.font='32px "KaiTi", "STKaiti", serif',H.fillText(`—— ${ot.value.trim()||"圣诞老人"}`,$e+Ie-48,q+pe-46),H.textAlign="center",H.fillStyle=ve.frame,H.globalAlpha=.7,H.font="20px Georgia, serif",H.fillText("✦  NORTH POLE · WINTER WONDERLAND "+Z+"  ✦",V/2,Q-56),H.globalAlpha=1}[De,Ye,ot].forEach(L=>L.addEventListener("input",()=>Oe(!1))),ct("#card-random").addEventListener("click",()=>{Ye.value=xs(sa),Oe(!1),i.audio.uiTick()}),ct("#card-refresh").addEventListener("click",()=>{Oe(!0),i.audio.shutter(),n({icon:"🖼️",text:"已用当前视角重新取景"})}),document.querySelectorAll("#card-styles button").forEach(L=>{L.addEventListener("click",()=>{document.querySelectorAll("#card-styles button").forEach(V=>V.classList.remove("on")),L.classList.add("on"),ue=L.dataset.style,Oe(!1),i.audio.uiTick()})}),ct("#card-download").addEventListener("click",()=>{Oe(!1);let L=document.createElement("a");L.download=`Merry-Christmas-${Z}-${Date.now().toString().slice(-4)}.png`,L.href=Le.toDataURL("image/png"),L.click(),i.audio.pop(),n({icon:"💌",text:"圣诞贺卡已保存到本地！"})});let Ae=["http:","https:"].includes(location.protocol);Ae||(ct("#card-link").textContent="导出离线信笺"),ct("#card-note").textContent=Ae?"链接包含署名与祝福文字。分享当前画面请下载贺卡。":"信笺可单独打开，含贺卡画面与祝福，无需联网。",ct("#card-link").addEventListener("click",async()=>{if(!Ae){let Q='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>一封圣诞来信</title><style>body{margin:0;background:radial-gradient(#33467b,#060d23);display:grid;place-items:center;min-height:100vh}img{max-width:95vw;max-height:94vh;box-shadow:0 16px 64px #0008;border-radius:12px;animation:open 1s ease-out}@keyframes open{from{opacity:0;transform:translateY(4vh) rotate(-4deg)}}</style><img alt="圣诞贺卡" src="'+Le.toDataURL("image/png")+'"></html>',H=document.createElement("a");H.href=URL.createObjectURL(new Blob([Q],{type:"text/html;charset=utf-8"})),H.download="Christmas-Letter.html",H.click(),setTimeout(()=>URL.revokeObjectURL(H.href),3e4);return}let L={to:De.value.trim(),msg:Ye.value.trim()||sa[0],from:ot.value.trim()},V=location.origin+location.pathname+"#card="+e1(L);try{await navigator.clipboard.writeText(V),n({icon:"🔗",text:"专属贺卡链接已复制！对方打开就会看到你的圣诞来信。"})}catch{prompt("复制下方链接发送给好友：",V)}i.audio.uiTick()});try{let L=/card=([A-Za-z0-9_-]+)/.exec(location.hash);if(L&&L[1].length<2048){let V=t1(L[1]);for(let Q of["to","msg","from"])V[Q]=typeof V[Q]=="string"?V[Q].slice(0,Q==="msg"?80:16):"";V&&(V.msg||V.to)&&(ct("#gl-to").textContent=`To ${V.to||"亲爱的你"}：`,ct("#gl-msg").textContent=V.msg||sa[0],ct("#gl-from").textContent=`—— ${V.from||"远方的朋友"}`,ct("#gate-letter").hidden=!1)}}catch{}let Ke=ct("#dp-types"),dt=ct("#dp-colors"),ge={type:"ball",color:fu[0]};Xf.forEach((L,V)=>{let Q=document.createElement("button");Q.textContent=L.name,V===0&&Q.classList.add("on"),Q.onclick=()=>{Ke.querySelectorAll("button").forEach(H=>H.classList.remove("on")),Q.classList.add("on"),ge.type=L.id,i.audio.uiTick()},Ke.appendChild(Q)}),fu.forEach((L,V)=>{let Q=document.createElement("button");Q.setAttribute("aria-label","装饰颜色 "+L),Q.style.setProperty("--c",L),V===0&&Q.classList.add("on"),Q.onclick=()=>{dt.querySelectorAll("button").forEach(H=>H.classList.remove("on")),Q.classList.add("on"),ge.color=L,i.audio.uiTick()},dt.appendChild(Q)});let fe=ct("#seg-lights");Ws.forEach(L=>{let V=document.createElement("button");V.textContent=L.name,V.dataset.mode=L.id,L.id==="warm"&&V.classList.add("on"),V.onclick=()=>e.setLightMode(L.id),fe.appendChild(V)});function _e(L){let V=(L.value-L.min)/(L.max-L.min)*100;L.style.setProperty("--p",`${V}%`)}let be=ct("#r-snow"),Pe=ct("#r-wind"),tt=ct("#r-bloom"),Je=ct("#r-vol");[be,Pe,tt,Je].forEach(_e),be.addEventListener("input",()=>{_e(be);let L=be.value/100;ct("#v-snow").textContent=`${be.value}%`,e.setSnow(L)}),Pe.addEventListener("input",()=>{_e(Pe);let L=Pe.value/100,V=Math.abs(L);ct("#v-wind").textContent=V<.1?"无风":V<.4?"微风":V<.75?"清风":"大雪纷飞",e.setWind(L)}),tt.addEventListener("input",()=>{_e(tt),ct("#v-bloom").textContent=`${tt.value}%`,e.setBloom(tt.value/100)}),Je.addEventListener("input",()=>{_e(Je),ct("#v-vol").textContent=`${Je.value}%`,i.audio.setVolume(Je.value/100)});let Ge=ct("#t-aurora"),he=ct("#t-rotate"),U=ct("#t-train"),Re=ct("#t-cursor");Ge.addEventListener("change",()=>e.setAurora(Ge.checked)),he.addEventListener("change",()=>e.setAutoRotate(he.checked)),U.addEventListener("change",()=>e.toggleTrain(U.checked)),Re.addEventListener("change",()=>e.setCursorFx(Re.checked)),i.events.on("train-toggle",L=>{U.checked=L}),document.querySelectorAll("#seg-quality button").forEach(L=>{L.dataset.q==="high"&&L.classList.add("on"),L.onclick=()=>{document.querySelectorAll("#seg-quality button").forEach(V=>V.classList.remove("on")),L.classList.add("on"),e.setQuality(L.dataset.q)}});let Ce=ct("#now-playing"),C=ct("#np-name"),_=[...document.querySelectorAll("#np-eq i")];function G(L,V){ct('[data-action="music"]').classList.toggle("on",L),Ce.classList.toggle("hidden",!L),V&&(C.textContent=V)}function z(){if(!i.audio.playing)return;let L=i.audio.levels();L&&_.forEach((V,Q)=>{let H=L[Q*2+1]||0;V.style.height=`${Math.max(3,Math.round(H/255*16))}px`})}return{toast:n,setTooltip:r,showBubble:c,updateBubbles:h,openModal:T,closeModal:y,closeAllModals:S,initWishes:O,updateMusicUI:G,updateEq:z,decor:ge,syncLightMode(L){fe.querySelectorAll("button").forEach(V=>V.classList.toggle("on",V.dataset.mode===L))},syncAurora(L){Ge.checked=L}}}var Nt=i=>document.querySelector(i);function ra(i,e){let t=Nt("#loader-bar"),n=Nt("#loader-text");t&&(t.style.width=`${i}%`),n&&e&&(n.textContent=e)}async function n1(){document.body.classList.add("intro"),op(),ra(12,"正在点亮冬夜星空…");let i=Nt("#scene"),e=new uc({canvas:i,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),t=X=>Math.min(devicePixelRatio||1,X==="low"?.85:X==="mid"?1.25:2,Math.sqrt((X==="high"?38e5:X==="mid"?205e4:11e5)/(innerWidth*innerHeight))),n="high";e.setPixelRatio(t(n)),e.setSize(window.innerWidth,window.innerHeight),e.toneMapping=Us,e.toneMappingExposure=.9,e.shadowMap.enabled=!0,e.shadowMap.type=Ds;let s=new xi;s.fog=new co("#374e86",.018);let r=new Rn(44,window.innerWidth/window.innerHeight,.2,1200);r.position.set(0,7.6,18.5);let o=new mc(r,i),a=()=>r.aspect<.88,l=innerHeight;function c(){let X=9.8/r.aspect,le=Math.max(l*.38,l-320),ht=a()?10.7*l/le:0;return Math.min(28,Math.max(16.1,X,ht))}let h=()=>new R(0,5.65,c());o.target.set(0,3.25,0),r.position.set(0,5.5,c()+1.2),a()||r.setViewOffset(innerWidth,innerHeight,-innerWidth*.18,0,innerWidth,innerHeight),o.enableDamping=!0,o.dampingFactor=.055,o.enablePan=!1,o.minDistance=5.4,o.maxDistance=32,o.minPolarAngle=.2,o.maxPolarAngle=Math.PI*.485,o.enabled=!1,o.autoRotate=!1,o.autoRotateSpeed=.27;let f=new Dr(e),u=f.fromScene(new vc,.04).texture;f.dispose();let m=new xc(e),g=r.clone(),v=new Qo(s,g);v.enabled=!1,m.addPass(v);let d=new Qo(s,r);m.addPass(d);function p(){if(z&&(g.copy(r),g.position.add(G.offset),g.updateMatrixWorld()),ze){m.render();return}if(!z){e.render(s,r);return}e.render(s,g),e.autoClear=!1;try{e.clearDepth(),e.render(G.scene,r)}finally{e.autoClear=!0}}let E=new Fr(new we(window.innerWidth,window.innerHeight),.255,.37,1.03);m.addPass(E),m.addPass(new yc);let T=new Ls("#b0caff","#93799a",.64);s.add(T);let y=new br("#b9d4ff",1.35);y.position.set(-16,26,-29),y.castShadow=!0,y.shadow.mapSize.set(2048,2048),y.shadow.camera.near=10,y.shadow.camera.far=110;let S=24;y.shadow.camera.left=-S,y.shadow.camera.right=S,y.shadow.camera.top=S,y.shadow.camera.bottom=-S,y.shadow.bias=-5e-4,y.shadow.normalBias=.025,y.shadow.radius=3,s.add(y);let M=new br("#ffdbc5",.62);M.position.set(3,2,7),s.add(M),s.environment=u,s.environmentIntensity=.086;let w=new gn("#ffbd6b",7.5,14,1.7);w.position.set(0,3.2,1.4),s.add(w);let x=new gn("#ff9a48",4.8,12,1.7);x.position.set(0,1.4,-1),s.add(x);let b={value:window.innerHeight*e.getPixelRatio()*.5},P=new Rc,N=new Sc,F={wind:.15,windAbs:.15,decorMode:!1,bloomBase:.85,entered:!1},k={scene:s,camera:r,renderer:e,envMap:u,pointScale:b,audio:P,events:N,tween:Os,state:F,interactive:[],app:null};ra(34,"正在堆起雪松林与小木屋…");let D=jf(k),O=Qf(k);k.sparks=D,k.smoke=O;let Z=Bf(k,T,y,M),J=Of(k),te=zf(k),j=Vf(k);ra(62,"正在装点圣诞树与音乐彩灯…");let ie=Yf(k),se=Jf(k),Le=$f(k),Fe=Uf(k,Le,y,[te.group,j.group,ie.group]);ra(84,"正在准备飘雪、烟花与北极星光…");let De=Kf(k),Ye=ep(k),ot=tp(k);k.wishStars=ot;let ue=np(Nt("#cursor-fx"));rp(Nt("#garland"),P),N.on("santa-drop-land",X=>{let le=se.spawnDroppedGift(X);_.toast({icon:"🎁",text:"空投礼盒落地啦！",duration:9e3,action:{label:"马上拆开",onClick:()=>le.userData.interactive.onClick()}})}),N.on("shootingStar",()=>{F.entered&&_.toast({icon:"🌠",text:"流星划过夜空！快许个愿吧",action:{label:"去许愿",onClick:()=>_.openModal("modal-wish")},duration:4200})});let me=0,ze=!0,Oe="home",Ae=null,Ke=!1;function dt(){Ae?.stop(),Ke=!0,o.autoRotate=!1,o.enabled=!1;let X=o.target.clone(),le=new R(0,3.25,0),ht=new Bi().setFromVector3(r.position.clone().sub(X)),st=new Bi().setFromVector3(h().sub(le)),Et=Math.atan2(Math.sin(st.theta-ht.theta),Math.cos(st.theta-ht.theta)),mt=new R(0,0,1).applyQuaternion(Le.sleighGroup.quaternion).multiplyScalar(4.4),Gt=new Bi,Jt=5.6;Ae=Os({duration:Jt,ease:qt=>qt*qt*(3-2*qt),onUpdate:(qt,Vn)=>{let bi=Math.sin(qt*Math.PI);o.target.lerpVectors(X,le,qt).addScaledVector(mt,Jt*Vn*Math.pow(1-Vn,5)),Gt.set(jt.lerp(ht.radius,st.radius,qt)+6*bi,jt.lerp(ht.phi,st.phi,qt)-.21*bi*Math.min(1,ht.phi),ht.theta+Et*qt),r.position.setFromSpherical(Gt).add(o.target),r.lookAt(o.target)},onComplete:()=>{Ke=!1,Ae=null,o.enabled=!0,Oe="home",ge.forEach(qt=>qt.setAttribute("aria-pressed",String(qt.dataset.view===Oe))),o.autoRotate=Nt("#t-rotate").checked&&!F.decorMode}})}let ge=[...document.querySelectorAll("[data-view]")],fe=new R,_e=new R,be=new R,Pe=()=>Oe==="rail"||Oe==="sleigh",tt=new R,Je=new R(0,1,0),Ge=0;function he(X,le=1.45){if(Ke&&(Ke=!1,o.enabled=!0),r.view?.enabled&&r.clearViewOffset(),Ae?.stop(),Oe=X,se.setRailView(X==="rail"),ge.forEach(Gt=>Gt.setAttribute("aria-pressed",String(Gt.dataset.view===Oe))),o.autoRotate=!1,Oe==="free"){Ae=null;return}Oe==="sleigh"&&Le.summon(!1);let ht=r.position.clone(),st=o.target.clone(),Et=Oe==="sleigh"?Le.viewSide:1;o.minDistance=Oe==="rail"?1.9:4;function mt(Gt){Oe==="rail"?(_e.copy(se.loco.position),be.copy(_e).setY(0).normalize(),_e.y=.65,fe.copy(_e).addScaledVector(be,a()?5.65:3.9),fe.y=2.5):Oe==="sleigh"?(_e.copy(Le.sleighGroup.position),be.set(0,0,1).applyQuaternion(Le.sleighGroup.quaternion).setY(0).normalize(),_e.addScaledVector(be,a()?2.85:3.15),_e.y+=.5,fe.set(-be.z,0,be.x),fe.multiplyScalar(Et),fe.multiplyScalar(a()?19:11).add(_e),fe.y+=2.75):Oe==="clock"?(_e.set(8.6,5.4,-16),fe.set(5.4,6.25,-4.7)):Oe==="snow"?(_e.set(-3.75,1.35,2.65),fe.set(-2.5,2.1,8.7)):Oe==="village"?(_e.set(-12.5,1.8,-8.5),fe.set(-10.4,3.3,.7),a()&&fe.sub(_e).multiplyScalar(1.5).add(_e)):(_e.set(0,3.25,0),fe.copy(h()));let Jt=Math.atan2(fe.x-_e.x,fe.z-_e.z);Pe()&&!Ae?(tt.subVectors(r.position,o.target).applyAxisAngle(Je,Jt-Ge),r.position.copy(_e).add(tt)):r.position.lerpVectors(ht,fe,Gt),Ge=Jt,o.target.lerpVectors(st,_e,Gt)}Ce=mt,Ae=Os({duration:le,ease:Gi.inOutCubic,onUpdate:mt,onComplete:()=>{Ae=null,o.autoRotate=Oe==="home"&&Nt("#t-rotate").checked&&!F.decorMode}})}ge.forEach(X=>X.onclick=()=>{F.decorMode&&C.toggleDecor(!1),P.uiTick(),he(X.dataset.view)});function U(){if(!(ee||Ke||z||!F.entered||Oe==="free")){if(Pe()){Ae&&(Ae.stop(),Ae=null,Ce(1));return}he("free"),Nt("#t-rotate").checked=!1}}i.addEventListener("wheel",U,{passive:!0}),i.addEventListener("pointermove",X=>{X.buttons&&Oe!=="free"&&(!Ie||Math.hypot(X.clientX-Ie.x,X.clientY-Ie.y)>5)&&U()});function Re(){if(!Ke){if(Oe==="sleigh"&&(!Le.active||Le.progress>=.845)){dt();return}Ae||(Oe==="rail"||Oe==="sleigh"||Oe==="village")&&Ce?.(1)}}let Ce=null,C={visit(X){if(z)return ve(!1,()=>C.visit(X));F.decorMode&&this.toggleDecor(!1),he({clock:"clock",train:"rail",drop:"sleigh",house:"village",snow:"snow",note:"home"}[X])},mailboxPos:()=>se.mailboxPos(),setLightMode(X,le=!0){let ht=Ws.findIndex(Et=>Et.id===X);me=ht>=0?ht:0;let st=Ws[me];ie.setMode(st.id),_.syncLightMode(st.id),P.arpeggio(["C6","E6","G6","C7"],.045,.06),le&&_.toast({icon:"💡",text:`灯光模式：${st.name}`})},cycleLightMode(X=!0){let le=Ws[(me+1)%Ws.length];this.setLightMode(le.id,X)},toggleDecor(X){if(z)return ve(!1,()=>C.toggleDecor(X));let le=typeof X=="boolean"?X:!F.decorMode;F.decorMode=le,le&&Oe!=="home"&&he("home"),document.body.classList.toggle("decor",le),Nt("#decor-palette").classList.toggle("hidden",!le),Nt('[data-action="decor"]').classList.toggle("on",le),o.autoRotate=!Ae&&Oe==="home"&&!le&&Nt("#t-rotate").checked,le&&_.toast({icon:"🎄",text:"装饰模式开启：点击圣诞树任意位置即可挂上专属装饰！"}),P.uiTick()},setSnow(X){De.setAmount(X)},setWind(X){F.wind=X,F.windAbs=Math.abs(X)},setBloom(X){F.bloomBase=X,E.strength=.3*X},setAurora(X){J.setAurora(X),_.syncAurora(X),P.whoosh(),_.toast({icon:"🌌",text:X?"北极光在夜空中徐徐展开…":"极光隐入了静谧星河"})},setAutoRotate(X){X&&Oe!=="home"&&he("home"),o.autoRotate=X&&!F.decorMode&&!Ae},toggleTrain(X){se.setTrain(X)},setCursorFx(X){ue.setEnabled(X)},setQuality(X){n=X;let le=t(X);e.setPixelRatio(le),m.setPixelRatio(le),b.value=window.innerHeight*le*.5,J.setPixelRatio(le),ze=X!=="low",e.shadowMap.enabled=X!=="low",_.toast({icon:"⚙️",text:`画质已切换为：${X==="high"?"高":X==="mid"?"中":"低"}`})},launchFireworks(X=1){Ye.launchRandom(X)},summonSanta(){if(z)return ve(!1,()=>C.summonSanta());F.decorMode&&this.toggleDecor(!1),he("sleigh")},shakeGlobe(){De.shakeGlobe(),ie.flash(1.2),_.toast({icon:"🔮",text:"摇一摇雪花球！漫天雪花翩翩起舞～"})},spawnMeteor(){J.spawnShootingStar()},meteorShow(){if(z)return ve(!1,()=>C.meteorShow());he("home");for(let X=0;X<4;X++)Os({delay:1.55+X*1.35,duration:.01,onComplete:()=>J.spawnShootingStar(!0)})},nextSong(){P.init(),P.next()},prevSong(){P.init(),P.prev()},openModal(X){_.openModal(X)},captureSceneImage(){let X=innerWidth,le=innerHeight,ht=e.getPixelRatio(),st=(Et,mt,Gt)=>{r.aspect=Et/mt,r.updateProjectionMatrix(),e.setPixelRatio(Gt),e.setSize(Et,mt,!1),m.setPixelRatio(Gt),m.setSize(Et,mt),b.value=mt*Gt*.5,J.setPixelRatio(Gt)};try{st(1362,1020,1),p();let Et=document.createElement("canvas");return Et.width=i.width,Et.height=i.height,Et.getContext("2d").drawImage(i,0,0),Et}finally{st(X,le,ht)}},takePhoto(){_.closeAllModals(),document.body.classList.add("photo"),P.shutter();let X=Nt("#flash");X.classList.remove("go"),X.offsetWidth,X.classList.add("go"),requestAnimationFrame(()=>{p();let le=document.createElement("a");le.download=`Christmas-Night-${new Date().getFullYear()}-${Date.now().toString().slice(-4)}.png`,le.href=i.toDataURL("image/png"),le.click(),setTimeout(()=>{document.body.classList.remove("photo"),_.toast({icon:"📸",text:"已保存高清圣诞夜留念照！"})},350)})},finale(){if(z)return ve(!1,()=>C.finale());if(F.finale)return;F.finale=!0,F.decorMode&&this.toggleDecor(!1),he("home");let X=[[1.55,()=>{this.setLightMode("chase",!1),P.arpeggio(["C5","E5","G5","C6"],.16,.09)}],[2.4,()=>{J.setAurora(!0),_.syncAurora(!0),ie.flash(1.8)}],[2.8,()=>Ye.launchAt(new R(-4.2,6.8,-5),"ring")],[3.5,()=>Ye.launchAt(new R(4.2,6.8,-5),"double")],[4.6,()=>{this.setLightMode("rainbow",!1),De.shakeGlobe()}],[5.5,()=>{Ye.launchAt(new R(0,8.6,-3),"heart"),ie.flash(1.6)}],[7,()=>{F.finale=!1,_.toast({icon:"✦",text:"六枚印章，点亮了整座小镇。圣诞快乐！"})}]];for(let[le,ht]of X)Os({delay:le,duration:.01,onComplete:ht})},celebrate(){P.init(),P.playing||P.play(0),this.setLightMode("rainbow",!1),this.setAurora(!0),De.shakeGlobe(),Le.summon(!1),Ye.launchRandom(6),ie.flash(1.8),_.toast({icon:"🎉",text:"✨ 圣诞彩蛋触发！极光、烟花与圣诞老人齐聚今夜！",duration:5e3})}};k.app=C;let _=cp(k,C);_.initWishes();let G,z=!1,L,V=()=>_.openModal("modal-songs");Nt("#np-name").onclick=Nt("#songs").onclick=V,ks.forEach((X,le)=>{let ht=document.createElement("button");ht.textContent=String(le+1).padStart(2,"0")+"   "+X.name,ht.onclick=()=>{P.init(),Nt("#r-vol").value==="0"&&(Nt("#r-vol").value=70,Nt("#r-vol").dispatchEvent(new Event("input"))),P.play(le),_.closeAllModals()},Nt("#playlist").appendChild(ht)});let Q=document.createElement("canvas");Q.id="threshold",document.body.append(Q);let H=Q.getContext("2d",{alpha:!1}),ee=null;function ve(X,le,ht){if(ee||z===X||!F.entered)return;_.closeAllModals(),_.setTooltip(""),F.decorMode&&C.toggleDecor(!1),z?(G.held.clear(),L=null):he("free"),o.enabled=!1;let st=matchMedia("(prefers-reduced-motion: reduce)").matches;ee={toRoom:X,after:le,door:ht,reduced:st,t:0,phase:0,eye:r.position.clone(),rotation:r.quaternion.clone()},Q.style.pointerEvents="auto",document.body.classList.add("crossing")}function Be(X){let le=ee;if(!le)return;le.t+=X;let ht=le.reduced?.15:le.door?.85:.57,st=Math.min(1,le.t/(le.phase?le.reduced?1.02:1.52:ht)),Et=st*st*(3-2*st);if(le.phase===0)r.position.copy(le.eye),r.quaternion.copy(le.rotation),le.reduced||(le.door?(r.position.lerp(le.door.eye,Et),r.quaternion.slerp(le.door.rotation,Et)):le.toRoom?r.translateZ(-Math.min(2.4,le.eye.distanceTo(o.target)*.14)*Et):r.translateZ(-.12*Et)),st===1&&(le.capture=!0);else{let mt=jt.smoothstep(st,.045,.91);Q.style.opacity=1-mt,le.reduced||(Q.style.transform="scale("+(1+.16*mt)+")",Q.style.filter="blur("+7*mt+"px)",le.toRoom?r.position.z+=.82*(1-Et):(r.position.copy(h()),r.position.z-=3.3*(1-Et),r.position.y-=.72*(1-Et),r.lookAt(o.target))),st===1&&(ee=null,Q.style.cssText="",Q.width=Q.height=1,document.body.classList.remove("crossing"),o.enabled=!z,o.autoRotate=!z&&Nt("#t-rotate").checked,le.after?.())}r.updateMatrixWorld()}function xe(){let X=ee;X?.capture&&(Q.width=i.width,Q.height=i.height,H.drawImage(i,0,0),Q.style.opacity=1,X.toRoom?Ve():Ee(),o.enabled=!1,o.autoRotate=!1,X.capture=!1,X.phase=1,X.t=0)}function Ee(){z&&(z=!1,v.enabled=!1,d.clear=!0,d.clearDepth=!1,d.scene=s,r.fov=44,r.near=.2,r.updateProjectionMatrix(),document.body.classList.remove("indoor"),o.enabled=!0,_.setTooltip(""),L=Ie=null,o.target.set(0,3.25,0),r.position.copy(h()),r.lookAt(o.target),Oe="home",ge.forEach(X=>X.setAttribute("aria-pressed",String(X.dataset.view==="home"))))}function Ve(){!F.entered||z||(F.decorMode&&C.toggleDecor(!1),_.closeAllModals(),he("free"),o.enabled=!1,G??(G=Nf(k,{music:V,exit:()=>ve(!1),open:X=>_.openModal("modal-"+X),lights:()=>C.cycleLightMode(),snow:()=>C.shakeGlobe(),say:X=>_.toast({icon:"☕",text:X})})),G.reset(),d.scene=G.scene,z=!0,v.enabled=!0,d.clear=!1,d.clearDepth=!0,r.fov=69,r.near=.055,r.updateProjectionMatrix(),document.body.classList.add("indoor"),_.setTooltip(""),_.toast({icon:"✦",text:"WASD 或箭头走动，转身找找热可可吧。"}))}N.on("cabin",X=>{let le=X.getWorldPosition(new R),ht=X.localToWorld(new R(0,.18,1.47)),st=new sn().setFromRotationMatrix(new vt().lookAt(ht,le,Je));ve(!0,null,{eye:ht,rotation:st})}),Nt("#inside").onclick=()=>ve(!0),Nt("#outside").onclick=()=>ve(!1),Nt("#room-reset").onclick=()=>G.reset(),document.querySelectorAll("[data-step]").forEach(X=>{X.onpointerdown=le=>{X.setPointerCapture(le.pointerId),G.held.add(X.dataset.step)},X.onlostpointercapture=()=>G.held.delete(X.dataset.step)}),window.addEventListener("keyup",X=>G?.held.delete(X.key.toLowerCase())),window.addEventListener("blur",()=>{G?.held.clear(),L=null}),i.addEventListener("pointermove",X=>{!z||!L||X.pointerId!==L.id||(G.look(X.clientX-L.x,X.clientY-L.y),L.x=X.clientX,L.y=X.clientY)}),i.addEventListener("lostpointercapture",()=>L=null),P.onSongChange=(X,le)=>{_.updateMusicUI(!0,X.name),[...Nt("#playlist").children].forEach((ht,st)=>ht.classList.toggle("current",le===st))};function Ue(X){switch(P.init(),X){case"music":{!P.playing&&Nt("#r-vol").value==="0"&&(Nt("#r-vol").value=70,Nt("#r-vol").dispatchEvent(new Event("input")));let le=P.toggle();_.updateMusicUI(le,P.songName),_.toast({icon:le?"🎵":"🔇",text:le?`正在播放：${P.songName}`:"音乐已暂停"});break}case"next-song":C.nextSong();break;case"prev-song":C.prevSong();break;case"lights":C.cycleLightMode(!0);break;case"decor":C.toggleDecor();break;case"decor-done":C.toggleDecor(!1);break;case"decor-undo":ie.undo()?(P.uiTick(),_.toast({icon:"↩️",text:"已撤销上一个挂件"})):_.toast({icon:"🎄",text:"还没有你挂上去的装饰哦"});break;case"decor-clear":ie.userCount>0&&confirm("清空自己挂上的所有装饰？")&&(ie.clearUser(),P.uiTick(),_.toast({icon:"🧹",text:"已清空所有自定义挂件"}));break;case"wish":_.openModal("modal-wish");break;case"advent":_.openModal("modal-advent");break;case"card":_.openModal("modal-card");break;case"photo":C.takePhoto();break;case"fireworks":C.launchFireworks(2);break;case"santa":C.summonSanta();break;case"globe":C.shakeGlobe();break;case"settings":{let ht=Nt("#settings").classList.toggle("open");Nt('[data-action="settings"]').classList.toggle("on",ht),P.uiTick();break}case"help":_.openModal("modal-help");break}}document.querySelectorAll("[data-action]").forEach(X=>{X.addEventListener("click",()=>Ue(X.dataset.action))});let $e=new Lo,q=new we,Ie=null;function pe(X){let le=i.getBoundingClientRect();q.x=(X.clientX-le.left)/le.width*2-1,q.y=-((X.clientY-le.top)/le.height)*2+1}function We(X){let le=X;for(;le;){if(le.userData&&le.userData.interactive)return le.userData.interactive;le=le.parent}return null}let I=()=>{let X=$e.intersectObjects(k.interactive.filter(ht=>ht.visible),!0).filter(({object:ht})=>!ht.isSprite&&ht.visible),le=$e.intersectObject(ie.collider,!1)[0];return le?X.filter(ht=>ht.distance<=le.distance+.18):X},B=null;i.addEventListener("pointermove",X=>{X.pointerType==="mouse"&&!X.buttons&&(B=X)},{passive:!0}),i.addEventListener("pointerleave",()=>{B=null,_.setTooltip("")}),i.addEventListener("pointercancel",()=>{Ie=null});function re(X){if(!F.entered)return;if(pe(X),$e.setFromCamera(q,r),z){let st=G.pick($e);i.style.cursor=st?"pointer":"grab",_.setTooltip(st?.label||"",X.clientX,X.clientY);return}if(F.decorMode){if($e.intersectObject(ie.collider,!1).length){_.setTooltip("点击此处挂上装饰 ✨",X.clientX,X.clientY);return}_.setTooltip("");return}let le=I();if(le.length){let st=We(le[0].object);if(st&&st.hint){i.style.cursor="pointer",_.setTooltip(st.hint,X.clientX,X.clientY);return}}if($e.intersectObject(J.moonMesh,!1).length&&J.moon.visible){i.style.cursor="pointer",_.setTooltip("🌙 月亮 · 点击召唤/隐去极光",X.clientX,X.clientY);return}i.style.cursor="",_.setTooltip("")}i.addEventListener("pointerdown",X=>{if(_.setTooltip(""),!X.isPrimary||X.button!==0){Ie=null;return}z&&(i.setPointerCapture(X.pointerId),L={id:X.pointerId,x:X.clientX,y:X.clientY}),Ie={x:X.clientX,y:X.clientY,t:performance.now()}}),i.addEventListener("pointerup",X=>{if(ee||!F.entered||!Ie)return;let le=Math.hypot(X.clientX-Ie.x,X.clientY-Ie.y),ht=performance.now()-Ie.t;if(Ie=null,le>6||ht>450)return;if(P.init(),pe(X),$e.setFromCamera(q,r),z){G.pick($e)?.run();return}if(F.decorMode){let Jt=$e.intersectObject(ie.collider,!1);if(Jt.length){let qt=Jt[0].point;ie.addOrnament(_.decor.type,_.decor.color,qt,{save:!0,animate:!0}),D.burst(qt,{count:22,speed:1.8,color:new oe(2.6,2.1,1),life:.9,size:.08});return}}let st=I();if(st.length){let Jt=We(st[0].object);if(Jt&&Jt.onClick){Jt.onClick(st[0]);return}}if($e.intersectObject(J.moonMesh,!1).length&&J.moon.visible){C.setAurora(!J.aurora);return}let mt=$e.intersectObject(te.ground,!1);if(mt.length&&mt[0].distance<48){let Jt=mt[0].point.clone().add(new R(0,.12,0));P.crunch(),k.light.day>.32&&te.paw(mt[0].point),D.burst(Jt,{count:32,speed:2.2,color:new oe(1.4,1.8,2.5),life:1,size:.085,gravity:2.6,upward:.9});return}let Gt=$e.ray.origin.clone().addScaledVector($e.ray.direction,22);Gt.y=Math.max(8.5,Math.min(20,Gt.y)),Ye.launchAt(Gt)});let de=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"],K=0,ce="";window.addEventListener("keydown",X=>{let le=document.activeElement&&document.activeElement.tagName||"";if(le==="INPUT"||le==="TEXTAREA"){X.key==="Escape"&&_.closeAllModals();return}if(ee||X.ctrlKey||X.metaKey||X.altKey||X.repeat||X.isComposing)return;if(X.key==="Escape"){let mt=document.querySelector(".modal:not(.hidden),#settings.open");if(_.closeAllModals(),mt)return;if(z){ve(!1);return}F.decorMode?C.toggleDecor(!1):Oe!=="home"&&he("home");return}if(document.querySelector(".modal:not(.hidden)")||le==="BUTTON"&&(X.key===" "||X.key==="Enter"))return;if(!F.entered){(X.key==="Enter"||X.key===" ")&&Me();return}if(z){let mt=X.key.toLowerCase();if(["w","a","s","d"].includes(mt)){G.held.add(mt);return}if(!["m","n","p","c","h","j"].includes(mt))return}let ht=X.key.length===1?X.key.toLowerCase():X.key;if(ht===de[K]){if(K++,K===de.length){K=0,C.celebrate();return}}else K=ht===de[0]?1:0;if(X.key.length===1&&/[a-z]/i.test(X.key)&&(ce=(ce+X.key.toLowerCase()).slice(-4),ce==="xmas")){ce="",C.celebrate();return}if(["xm","xma"].some(mt=>ce.endsWith(mt)))return;let Et={m:()=>Ue("music"),n:()=>Ue("next-song"),l:()=>Ue("lights"),d:()=>Ue("decor"),w:()=>Ue("wish"),j:()=>Ue("advent"),c:()=>Ue("card"),p:()=>Ue("photo"),f:()=>Ue("fireworks"),g:()=>Ue("globe"),s:()=>Ue("settings"),h:()=>Ue("help")," ":()=>{X.preventDefault(),Ue("santa")}}[X.key.toLowerCase()];Et&&Et()}),window.addEventListener("resize",()=>{let X=window.innerWidth,le=window.innerHeight,ht=c();if(l=le,r.clearViewOffset(),r.aspect=X/le,Oe==="home"){let Et=c()/ht;r.position.x*=Et,r.position.z*=Et}!F.entered&&!a()&&r.setViewOffset(X,le,-X*.18,0,X,le),r.updateProjectionMatrix();let st=t(n);e.setPixelRatio(st),m.setPixelRatio(st),J.setPixelRatio(st),e.setSize(X,le),m.setSize(X,le),E.resolution.set(X,le),b.value=le*e.getPixelRatio()*.5});function Me(X=!1){if(F.entered)return;F.entered=!0,o.enabled=!0,P.init(),X?(Nt("#r-vol").value=0,Nt("#r-vol").dispatchEvent(new Event("input"))):(P.pop(),P.play(0)),o.autoRotate=!1;let le=Nt("#gate");le.classList.add("leave"),setTimeout(()=>le.classList.add("hidden"),1100),document.body.classList.remove("intro");let ht=r.position.clone(),st=new R,Et=r.view?.enabled?r.view.offsetX:0;Ae=Os({duration:2.2,ease:Gi.inOutCubic,onUpdate:mt=>{r.position.lerpVectors(ht,st.copy(h()),mt),Et&&!a()&&r.setViewOffset(innerWidth,innerHeight,Et*(1-mt),0,innerWidth,innerHeight),mt>=1&&(Ae=null,r.clearViewOffset(),o.autoRotate=Nt("#t-rotate").checked&&!F.decorMode)}}),ie.flash(1.4),setTimeout(()=>Ye.launchRandom(2),550)}Nt("#gate-btn").addEventListener("click",()=>Me()),Nt("#gate-quiet").onclick=()=>Me(!0),ra(100,"准备就绪 ✨"),setTimeout(()=>{Nt("#loader").classList.add("done"),setTimeout(()=>Nt("#gate").classList.remove("hidden"),920)},260);let Xe=performance.now(),nt=0;function ut(X){requestAnimationFrame(ut);let le=Math.min(.05,(X-Xe)/1e3);Xe=X,nt+=le,Tf(le);let ht=P.pollNotes();if(ht)for(let st of ht)ie.onNote(st.f);_.updateEq(),z&&(document.querySelector(".modal:not(.hidden)")&&G.held.clear(),G.update(le,nt),r.position.add(G.offset)),w.intensity=5.6+Math.sin(nt*3.1)*.8,x.intensity=3.6+Math.cos(nt*2.4)*.5,Z(le),E.strength=.3*F.bloomBase*(z?1:1-.68*k.light.day),e.toneMappingExposure=.9-(z?.04:.135)*k.light.day,J.update(le,nt),te.update(le,nt),j.update(le,nt),ie.update(le,nt),se.update(le,nt),Le.update(le,nt),Fe(),!z&&!ee&&(Re(),Ke||o.update(le)),De.update(le,nt),D.update(le),O.update(le),Ye.update(le),ot.update(le,nt),ue.update(le),_.updateBubbles(le),z&&(r.position.sub(G.offset),r.updateMatrixWorld()),Be(le),p(),xe(),B&&!ee&&(re(B),B=null)}requestAnimationFrame(ut)}n1().catch(i=>{console.error(i);let e=Nt("#loader-text");if(e){e.textContent="无法启动 3D 场景，请开启浏览器硬件加速或更换支持 WebGL 2 的浏览器。";let t=document.createElement("button");t.className="primary",t.textContent="重新加载",t.onclick=()=>location.reload(),e.after(t)}});})();
