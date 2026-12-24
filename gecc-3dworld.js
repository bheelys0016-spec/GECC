(()=>{var ch=0,El=1,hh=2;var Pi=1,uh=2,gs=3,ui=0,Oe=1,Be=2,Li=0,xs=1,Jn=2,wl=3,Tl=4,dh=5;var Ui=100,fh=101,ph=102,mh=103,gh=104,xh=200,yh=201,Ah=202,vh=203,Rl=204,Il=205,Sh=206,Mh=207,bh=208,_h=209,Eh=210,wh=211,Th=212,Rh=213,Ih=214,na=0,ia=1,sa=2,$i=3,ra=4,aa=5,oa=6,la=7,za=0,Ch=1,Ph=2,Fn=0,Cl=1,Pl=2,Ll=3,lr=4,Ul=5,Nl=6,Dl=7;var Fl=300,Qn=301,di=302,Ni=303,cr=304,ca=1e3,bn=1001,ha=1002,Me=1003,Va=1004;var Ol=1005;var qe=1006,Lh=1007;var Di=1008;var Ye=1009,Bl=1010,zl=1011,ys=1012,ka=1013,gn=1014,Ke=1015,xn=1016,Ha=1017,Ga=1018,Fi=1020,Vl=35902,kl=35899,Hl=1021,Gl=1022,yn=1023,wn=1026,On=1027,Wa=1028,qa=1029,fi=1030,Xa=1031;var Ka=1033,hr=33776,ur=33777,dr=33778,fr=33779,ja=35840,Za=35841,Ya=35842,Ja=35843,Qa=36196,$a=37492,to=37496,eo=37488,no=37489,pr=37490,io=37491,so=37808,ro=37809,ao=37810,oo=37811,lo=37812,co=37813,ho=37814,uo=37815,fo=37816,po=37817,mo=37818,go=37819,xo=37820,yo=37821,Ao=36492,vo=36494,So=36495,Mo=36283,bo=36284,mr=36285,_o=36286;var Fs=2300,ua=2301,ta=2302,hl=2303,ul=2400,dl=2401,fl=2402;var Uh=3200;var gr=0,Nh=1,$n="",Ce="srgb",Os="srgb-linear",Bs="linear",pe="srgb";var ea=7680;var Dh=519,Fh=512,Oh=513,Bh=514,Wl=515,zh=516,Vh=517,ql=518,Xl=519,kh=35044,Kl=35048;var jl="300 es",an=2e3,ts=2001;function Gu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Wu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wu.Float16Array=Float16Array);function qu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hh(){let i=zs("canvas");return i.style.display="block",i}var bc={},es=null;function Zl(...i){let t="THREE."+i.shift();es?es("log",t,...i):console.log(t,...i)}function Gh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=Gh(i);let t="THREE."+i.shift();if(es)es("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=Gh(i);let t="THREE."+i.shift();if(es)es("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function _n(...i){let t=i.join(" ");t in bc||(bc[t]=!0,jt(...i))}function Wh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var qh={[na]:na,[sa]:oa,[ra]:ra,[$i]:aa,[ia]:ia,[oa]:sa,[la]:la,[aa]:$i},Tn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fo=Math.PI/180,Vs=180/Math.PI;function As(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Xu(i,t){return(i%t+t)%t}function Oo(i,t,e){return(1-e)*i+e*t}function Eo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Yl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ku(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Yl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ju(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Yl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],m=r[a+2],y=r[a+3];if(f!==y||c!==u||l!==d||h!==m){let p=c*u+l*d+h*m+f*y;p<0&&(u=-u,d=-d,m=-m,y=-y,p=-p);let g=1-o;if(p<.9995){let v=Math.acos(p),R=Math.sin(v);g=Math.sin(g*v)/R,o=Math.sin(o*v)/R,c=c*g+u*o,l=l*g+d*o,h=h*g+m*o,f=f*g+y*o}else{c=c*g+u*o,l=l*g+d*o,h=h*g+m*o,f=f*g+y*o;let v=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=v,l*=v,h*=v,f*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*f+c*d-l*u,t[e+1]=c*m+h*u+l*f-o*d,t[e+2]=l*m+h*d+o*u-c*f,t[e+3]=h*m-o*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"YZX":this._x=u*h*f+l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f-u*d*m;break;case"XZY":this._x=u*h*f-l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f+u*d*m;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_c.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bo.copy(this).projectOnVector(t),this.sub(Bo)}reflect(t){return this.sub(Bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bo=new X,_c=new Rn,$t=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],y=s[0],p=s[3],g=s[6],v=s[1],R=s[4],w=s[7],C=s[2],b=s[5],x=s[8];return r[0]=a*y+o*v+c*C,r[3]=a*p+o*R+c*b,r[6]=a*g+o*w+c*x,r[1]=l*y+h*v+f*C,r[4]=l*p+h*R+f*b,r[7]=l*g+h*w+f*x,r[2]=u*y+d*v+m*C,r[5]=u*p+d*R+m*b,r[8]=u*g+d*w+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=f*y,t[1]=(s*l-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return _n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zo.makeScale(t,e)),this}rotate(t){return _n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zo.makeRotation(-t)),this}translate(t,e){return _n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zo=new $t,Ec=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wc=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zu(){let i={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=qn(s.r),s.g=qn(s.g),s.b=qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?Bs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Os]:{primaries:t,whitePoint:n,transfer:Bs,toXYZ:Ec,fromXYZ:wc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Ec,fromXYZ:wc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),i}var ae=Zu();function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bi,da=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bi===void 0&&(Bi=zs("canvas")),Bi.width=t.width,Bi.height=t.height;let s=Bi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Bi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yu=0,ns=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=As(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vo(s[a].image)):r.push(Vo(s[a]))}else r=Vo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Ju=0,ko=new X,Xe=class i extends Tn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bn,s=bn,r=qe,a=Di,o=yn,c=Ye,l=i.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=As(),this.name="",this.source=new ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ko).x}get height(){return this.source.getSize(ko).y}get depth(){return this.source.getSize(ko).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ca:t.x=t.x-Math.floor(t.x);break;case bn:t.x=t.x<0?0:1;break;case ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ca:t.y=t.y-Math.floor(t.y);break;case bn:t.y=t.y<0?0:1;break;case ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=Fl;Xe.DEFAULT_ANISOTROPY=1;var xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],m=c[9],y=c[2],p=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(l+1)/2,w=(d+1)/2,C=(g+1)/2,b=(h+u)/4,x=(f+y)/4,_=(m+p)/4;return R>w&&R>C?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=b/n,r=x/n):w>C?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=b/s,r=_/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=_/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-m)*(p-m)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(f-y)/v,this.z=(u-h)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fa=class extends Tn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Xe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ns(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends fa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ks=class extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pa=class extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,h,f,u,d,m,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,u,d,m,y,p)}set(t,e,n,s,r,a,o,c,l,h,f,u,d,m,y,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/zi.setFromMatrixColumn(t,0).length(),r=1/zi.setFromMatrixColumn(t,1).length(),a=1/zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,m=o*h,y=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+m*l,e[5]=u-y*l,e[9]=-o*c,e[2]=y-u*l,e[6]=m+d*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,m=l*h,y=l*f;e[0]=u+y*o,e[4]=m*o-d,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=y+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,m=l*h,y=l*f;e[0]=u-y*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,d=a*f,m=o*h,y=o*f;e[0]=c*h,e[4]=m*l-d,e[8]=u*l+y,e[1]=c*f,e[5]=y*l+u,e[9]=d*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,d=a*l,m=o*c,y=o*l;e[0]=c*h,e[4]=y-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*f+m,e[10]=u-y*f}else if(t.order==="XZY"){let u=a*c,d=a*l,m=o*c,y=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+y,e[5]=a*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qu,t,$u)}lookAt(t,e,n){let s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),ni.crossVectors(n,Je),ni.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),ni.crossVectors(n,Je)),ni.normalize(),Mr.crossVectors(Je,ni),s[0]=ni.x,s[4]=Mr.x,s[8]=Je.x,s[1]=ni.y,s[5]=Mr.y,s[9]=Je.y,s[2]=ni.z,s[6]=Mr.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],y=n[6],p=n[10],g=n[14],v=n[3],R=n[7],w=n[11],C=n[15],b=s[0],x=s[4],_=s[8],N=s[12],P=s[1],B=s[5],W=s[9],k=s[13],Q=s[2],F=s[6],Z=s[10],G=s[14],st=s[3],H=s[7],K=s[11],ct=s[15];return r[0]=a*b+o*P+c*Q+l*st,r[4]=a*x+o*B+c*F+l*H,r[8]=a*_+o*W+c*Z+l*K,r[12]=a*N+o*k+c*G+l*ct,r[1]=h*b+f*P+u*Q+d*st,r[5]=h*x+f*B+u*F+d*H,r[9]=h*_+f*W+u*Z+d*K,r[13]=h*N+f*k+u*G+d*ct,r[2]=m*b+y*P+p*Q+g*st,r[6]=m*x+y*B+p*F+g*H,r[10]=m*_+y*W+p*Z+g*K,r[14]=m*N+y*k+p*G+g*ct,r[3]=v*b+R*P+w*Q+C*st,r[7]=v*x+R*B+w*F+C*H,r[11]=v*_+R*W+w*Z+C*K,r[15]=v*N+R*k+w*G+C*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],y=t[7],p=t[11],g=t[15],v=c*d-l*u,R=o*d-l*f,w=o*u-c*f,C=a*d-l*h,b=a*u-c*h,x=a*f-o*h;return e*(y*v-p*R+g*w)-n*(m*v-p*C+g*b)+s*(m*R-y*C+g*x)-r*(m*w-y*b+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],y=t[13],p=t[14],g=t[15],v=e*o-n*a,R=e*c-s*a,w=e*l-r*a,C=n*c-s*o,b=n*l-r*o,x=s*l-r*c,_=h*y-f*m,N=h*p-u*m,P=h*g-d*m,B=f*p-u*y,W=f*g-d*y,k=u*g-d*p,Q=v*k-R*W+w*B+C*P-b*N+x*_;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/Q;return t[0]=(o*k-c*W+l*B)*F,t[1]=(s*W-n*k-r*B)*F,t[2]=(y*x-p*b+g*C)*F,t[3]=(u*b-f*x-d*C)*F,t[4]=(c*P-a*k-l*N)*F,t[5]=(e*k-s*P+r*N)*F,t[6]=(p*w-m*x-g*R)*F,t[7]=(h*x-u*w+d*R)*F,t[8]=(a*W-o*P+l*_)*F,t[9]=(n*P-e*W-r*_)*F,t[10]=(m*b-y*w+g*v)*F,t[11]=(f*w-h*b-d*v)*F,t[12]=(o*N-a*B-c*_)*F,t[13]=(e*B-n*N+s*_)*F,t[14]=(y*R-m*C-p*v)*F,t[15]=(h*C-f*R+u*v)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,m=r*f,y=a*h,p=a*f,g=o*f,v=c*l,R=c*h,w=c*f,C=n.x,b=n.y,x=n.z;return s[0]=(1-(y+g))*C,s[1]=(d+w)*C,s[2]=(m-R)*C,s[3]=0,s[4]=(d-w)*b,s[5]=(1-(u+g))*b,s[6]=(p+v)*b,s[7]=0,s[8]=(m+R)*x,s[9]=(p-v)*x,s[10]=(1-(u+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=zi.set(s[0],s[1],s[2]).length(),o=zi.set(s[4],s[5],s[6]).length(),c=zi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ln.copy(this);let l=1/a,h=1/o,f=1/c;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=f,ln.elements[9]*=f,ln.elements[10]*=f,e.setFromRotationMatrix(ln),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=an,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,y;if(c)m=r/(a-r),y=a*r/(a-r);else if(o===an)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ts)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=an,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),m,y;if(c)m=1/(a-r),y=a/(a-r);else if(o===an)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===ts)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zi=new X,ln=new oe,Qu=new X(0,0,0),$u=new X(1,1,1),ni=new X,Mr=new X,Je=new X,Tc=new oe,Rc=new Rn,In=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rc.setFromEuler(this),this.setFromQuaternion(Rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},td=0,Ic=new X,Vi=new Rn,Vn=new oe,br=new X,ws=new X,ed=new X,nd=new Rn,Cc=new X(1,0,0),Pc=new X(0,1,0),Lc=new X(0,0,1),Uc={type:"added"},id={type:"removed"},ki={type:"childadded",child:null},Ho={type:"childremoved",child:null},Go=!0,Wo=!0,Re=class i extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new In,n=new Rn,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new $t}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Go,this.matrixWorldAutoUpdate=Wo,this.matrixWorldNeedsUpdate=!1,this.layers=new is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(Cc,t)}rotateY(t){return this.rotateOnAxis(Pc,t)}rotateZ(t){return this.rotateOnAxis(Lc,t)}translateOnAxis(t,e){return Ic.copy(t).applyQuaternion(this.quaternion),this.position.add(Ic.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cc,t)}translateY(t){return this.translateOnAxis(Pc,t)}translateZ(t){return this.translateOnAxis(Lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?br.copy(t):br.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(ws,br,this.up):Vn.lookAt(br,ws,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(Vn),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uc),ki.child=t,this.dispatchEvent(ki),ki.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(id),Ho.child=t,this.dispatchEvent(Ho),Ho.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uc),ki.child=t,this.dispatchEvent(ki),ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,t,ed),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,nd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Go}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Go=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wo=t}};Re.DEFAULT_UP=new X(0,1,0);var De=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},sd={type:"move"},ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),g=this._getHandJoint(l,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new De;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cn={h:0,s:0,l:0},yi={h:0,s:0,l:0};function qo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Xu(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=qo(a,r,t+1/3),this.g=qo(a,r,t),this.b=qo(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=Xh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return ae.workingToColorSpace(He.copy(this),t),Math.round(ie(He.r*255,0,255))*65536+Math.round(ie(He.g*255,0,255))*256+Math.round(ie(He.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(He.copy(this),e);let n=He.r,s=He.g,r=He.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Ce){ae.workingToColorSpace(He.copy(this),t);let e=He.r,n=He.g,s=He.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(cn),this.setHSL(cn.h+t,cn.s+e,cn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(cn),t.getHSL(yi),cn.s===0&&(cn.h=yi.h),yi.s===0&&(yi.h=cn.h);let n=Oo(cn.h,yi.h,e),s=Oo(cn.s,yi.s,e),r=Oo(cn.l,yi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new Xt;Xt.NAMES=Xh;var Xn=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},dn=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hn=new X,kn=new X,Xo=new X,Hn=new X,Hi=new X,Gi=new X,Nc=new X,Ko=new X,jo=new X,Zo=new X,Yo=new xe,Jo=new xe,Qo=new xe,Hs=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hn.subVectors(t,e),s.cross(hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hn.subVectors(s,e),kn.subVectors(n,e),Xo.subVectors(t,e);let a=hn.dot(hn),o=hn.dot(kn),c=hn.dot(Xo),l=kn.dot(kn),h=kn.dot(Xo),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Hn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hn.x),c.addScaledVector(a,Hn.y),c.addScaledVector(o,Hn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Yo.setScalar(0),Jo.setScalar(0),Qo.setScalar(0),Yo.fromBufferAttribute(t,e),Jo.fromBufferAttribute(t,n),Qo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Yo,r.x),a.addScaledVector(Jo,r.y),a.addScaledVector(Qo,r.z),a}static isFrontFacing(t,e,n,s){return hn.subVectors(n,e),kn.subVectors(t,e),hn.cross(kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),hn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Hi.subVectors(s,n),Gi.subVectors(r,n),Ko.subVectors(t,n);let c=Hi.dot(Ko),l=Gi.dot(Ko);if(c<=0&&l<=0)return e.copy(n);jo.subVectors(t,s);let h=Hi.dot(jo),f=Gi.dot(jo);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Hi,a);Zo.subVectors(t,r);let d=Hi.dot(Zo),m=Gi.dot(Zo);if(m>=0&&d<=m)return e.copy(r);let y=d*l-c*m;if(y<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Gi,o);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return Nc.subVectors(r,s),o=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(Nc,o);let g=1/(p+y+u);return a=y*g,o=u*g,e.copy(n).addScaledVector(Hi,a).addScaledVector(Gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cn=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)),_r.applyMatrix4(t.matrixWorld),this.union(_r)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ts),Er.subVectors(this.max,Ts),Wi.subVectors(t.a,Ts),qi.subVectors(t.b,Ts),Xi.subVectors(t.c,Ts),!$o(rd,Wi,qi,Xi,Er)))return!1;ii.subVectors(qi,Wi),si.subVectors(Xi,qi),Ai.subVectors(Wi,Xi);let e=[0,-ii.z,ii.y,0,-si.z,si.y,0,-Ai.z,Ai.y,ii.z,0,-ii.x,si.z,0,-si.x,Ai.z,0,-Ai.x,-ii.y,ii.x,0,-si.y,si.x,0,-Ai.y,Ai.x,0];return $o(e,Wi,qi,Xi,Er)?(wr.crossVectors(ii,si),e=[wr.x,wr.y,wr.z],$o(e,Wi,qi,Xi,Er)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gn=[new X,new X,new X,new X,new X,new X,new X,new X],un=new X,_r=new Cn,Wi=new X,qi=new X,Xi=new X,ii=new X,si=new X,Ai=new X,Ts=new X,Er=new X,wr=new X,vi=new X,rd=[1,0,0,0,1,0,0,0,1];function $o(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vi.fromArray(i,r);let o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),c=t.dot(vi),l=e.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Te=new X,Tr=new Et,ad=0,$e=class extends Tn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ad++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kh,this.updateRanges=[],this.gpuType=Ke,this.version=0,this._normalizationScale=t!==void 0?Yl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Tr.fromBufferAttribute(this,e),Tr.applyMatrix3(t),this.setXY(e,Tr.x,Tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ku(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ju(t,this.array)}};var rs=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var as=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}},od=new Cn,Rs=new X,tl=new X,Pn=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):od.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rs.subVectors(t,this.center);let e=Rs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rs.copy(t.center).add(tl)),this.expandByPoint(Rs.copy(t.center).sub(tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ld=0,rn=new oe,el=new Re,Ki=new X,Qe=new Cn,Is=new Cn,Sn=new X,Rr=new X,Ir=new X,me=class i extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gu(t)?as:rs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return el.lookAt(t),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Rr.addVectors(this.boundingBox.min,Qe.min),Ir.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Rr),this.boundingBox.expandByPoint(Ir)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Is.setFromBufferAttribute(o),this.morphTargetsRelative?(Rr.addVectors(Qe.min,Is.min),Ir.addVectors(Qe.max,Is.max),Qe.expandByPoint(Rr),Qe.expandByPoint(Ir)):(Qe.expandByPoint(Is.min),Qe.expandByPoint(Is.max))}Qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Sn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Sn.fromBufferAttribute(o,l),c&&(Ki.fromBufferAttribute(t,l),Sn.add(Ki)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new $e(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new X,c[N]=new X;let h=new X,f=new X,u=new X,d=new Et,m=new Et,y=new Et,p=new X,g=new X;function v(N,P,B){l[N]=l[P]=l[B]=1,h.fromBufferAttribute(n,N),f.fromBufferAttribute(n,P),u.fromBufferAttribute(n,B),d.fromBufferAttribute(r,N),m.fromBufferAttribute(r,P),y.fromBufferAttribute(r,B),f.sub(h),u.sub(h),m.sub(d),y.sub(d);let W=1/(m.x*y.y-y.x*m.y);isFinite(W)&&(p.copy(f).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(W),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(W),o[N].add(p),o[P].add(p),o[B].add(p),c[N].add(g),c[P].add(g),c[B].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let N=0,P=R.length;N<P;++N){let B=R[N],W=B.start,k=B.count;for(let Q=W,F=Math.min(t.count,W+k);Q<F;Q+=3)v(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let w=new X,C=new X,b=new X,x=new X;function _(N){b.fromBufferAttribute(s,N),x.copy(b);let P=o[N];w.copy(P),w.sub(b.multiplyScalar(b.dot(P))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),C.crossVectors(x,P);let W=C.dot(c[N])<0?-1:1;a.setXYZW(N,w.x,w.y,w.z,W)}for(let N=0,P=n.count;N<P;++N)l[N]&&_(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new X,r=new X,a=new X,o=new X,c=new X,l=new X,h=new X,f=new X;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),y=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,m=0;for(let y=0,p=c.length;y<p;y++){o.isInterleavedBufferAttribute?d=c[y]*o.data.stride+o.offset:d=c[y]*h;for(let g=0;g<h;g++)u[m++]=l[d++]}return new $e(u,h,f)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nl=new X,cd=new X,hd=new $t,je=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=nl.subVectors(n,e).cross(cd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(nl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hd.getNormalMatrix(t),s=this.coplanarPoint(nl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ud=0,fn=class extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=As(),this.name="",this.type="Material",this.blending=xs,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rl,this.blendDst=Il,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ea,this.stencilZFail=ea,this.stencilZPass=ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new je().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Wn=new X,il=new X,Cr=new X,Pr=new X,bi=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){il.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),Pr.copy(this.origin).sub(il);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Cr),o=Pr.dot(this.direction),c=-Pr.dot(Cr),l=Pr.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*c-o,u=a*o-c,m=r*h,f>=0)if(u>=-m)if(u<=m){let y=1/h;f*=y,u*=y,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(il).addScaledVector(Cr,u),d}intersectSphere(t,e){if(t.radius<0)return null;Wn.subVectors(t.center,this.origin);let n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,m=e.x-a.x,y=e.y-a.y,p=e.z-a.z,g=n.x-a.x,v=n.y-a.y,R=n.z-a.z,w=Math.abs(c),C=Math.abs(l),b=Math.abs(h),x,_,N,P,B,W,k,Q,F,Z,G,st;if(w>=C&&w>=b?(N=c,W=f,F=m,st=g,c>=0?(x=l,_=h,P=u,B=d,k=y,Q=p,Z=v,G=R):(x=h,_=l,P=d,B=u,k=p,Q=y,Z=R,G=v)):C>=b?(N=l,W=u,F=y,st=v,l>=0?(x=h,_=c,P=d,B=f,k=p,Q=m,Z=R,G=g):(x=c,_=h,P=f,B=d,k=m,Q=p,Z=g,G=R)):(N=h,W=d,F=p,st=R,h>=0?(x=c,_=l,P=f,B=u,k=m,Q=y,Z=g,G=v):(x=l,_=c,P=u,B=f,k=y,Q=m,Z=v,G=g)),N===0)return null;let H=x/N,K=_/N,ct=1/N,ft=P-H*W,vt=B-K*W,tt=k-H*F,gt=Q-K*F,Mt=Z-H*st,wt=G-K*st,_t=Mt*gt-wt*tt,Ct=ft*wt-vt*Mt,It=tt*vt-gt*ft;if(s){if(_t<0||Ct<0||It<0)return null}else if((_t<0||Ct<0||It<0)&&(_t>0||Ct>0||It>0))return null;let rt=_t+Ct+It;if(rt===0)return null;let xt=ct*(_t*W+Ct*F+It*st);return(rt>0?xt<0:xt>0)?null:this.at(xt/rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class extends fn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Dc=new oe,Si=new bi,Lr=new Pn,Fc=new X,Ur=new X,Nr=new X,Dr=new X,Oc=new X,Bc=new X,zc=new X,Fr=new Et,Or=new Et,Br=new Et,sl=new xe,zr=new xe,Vc=new X,Vr=new X,te=class extends Re{constructor(t=new me,e=new Pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){zr.setScalar(0);for(let l=0,h=a.length;l<h;l++){let f=c[l];f!==0&&(sl.fromBufferAttribute(a[l],e),o?zr.addScaledVector(sl,f):zr.addScaledVector(sl.sub(n),f))}n.add(zr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(r),Si.copy(t.ray).recast(t.near),!(Lr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Lr,Fc)===null||Si.origin.distanceToSquared(Fc)>(t.far-t.near)**2))&&(Dc.copy(r).invert(),Si.copy(t.ray).applyMatrix4(Dc),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let p=u[m],g=a[p.materialIndex],v=Math.max(p.start,d.start),R=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let w=v,C=R;w<C;w+=3){let b=o.getX(w),x=o.getX(w+1),_=o.getX(w+2);s=kr(this,g,t,n,l,h,f,b,x,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let p=m,g=y;p<g;p+=3){let v=o.getX(p),R=o.getX(p+1),w=o.getX(p+2);s=kr(this,a,t,n,l,h,f,v,R,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let p=u[m],g=a[p.materialIndex],v=Math.max(p.start,d.start),R=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let w=v,C=R;w<C;w+=3){let b=w,x=w+1,_=w+2;s=kr(this,g,t,n,l,h,f,b,x,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let p=m,g=y;p<g;p+=3){let v=p,R=p+1,w=p+2;s=kr(this,a,t,n,l,h,f,v,R,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function dd(i,t,e,n,s,r,a,o){let c;if(t.side===Oe?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ui,o),c===null)return null;Vr.copy(o),Vr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Vr);return l<e.near||l>e.far?null:{distance:l,point:Vr.clone(),object:i}}function kr(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Ur),i.getVertexAttribute("position",c,Nr),i.getVertexAttribute("position",l,Dr);let h=dd(i,t,e,n,Ur,Nr,Dr,Vc);if(h){let f=new X;Hs.getBarycoord(Vc,Ur,Nr,Dr,f),s&&(i.getVertexAttribute("uv",o,Fr),i.getVertexAttribute("uv",c,Or),i.getVertexAttribute("uv",l,Br),h.uv=new Et().addScaledVector(Fr,f.x).addScaledVector(Or,f.y).addScaledVector(Br,f.z)),r&&(i.getVertexAttribute("uv1",o,Fr),i.getVertexAttribute("uv1",c,Or),i.getVertexAttribute("uv1",l,Br),h.uv1=new Et().addScaledVector(Fr,f.x).addScaledVector(Or,f.y).addScaledVector(Br,f.z)),a&&(i.getVertexAttribute("normal",o,Oc),i.getVertexAttribute("normal",c,Bc),i.getVertexAttribute("normal",l,zc),h.normal=new X().addScaledVector(Oc,f.x).addScaledVector(Bc,f.y).addScaledVector(zc,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new X,materialIndex:0};Hs.getNormal(Ur,Nr,Dr,u.normal),h.face=u,h.barycoord=f}return h}var Gs=class extends Xe{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Me,h=Me,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var os=class extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ji=new oe,kc=new oe,Hr=[],Hc=new Cn,fd=new oe,Cs=new te,Ps=new Pn,Ln=class extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ji),Hc.copy(t.boundingBox).applyMatrix4(ji),this.boundingBox.union(Hc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ji),Ps.copy(t.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(n),t.ray.intersectsSphere(Ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ji),kc.multiplyMatrices(n,ji),Cs.matrixWorld=kc,Cs.raycast(t,Hr);for(let a=0,o=Hr.length;a<o;a++){let c=Hr[a];c.instanceId=r,c.object=this,e.push(c)}Hr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gs(new Float32Array(s*this.count),s,this.count,Wa,Ke));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Mi=new Pn,pd=new Et(.5,.5),Gr=new X,ai=class{constructor(t=new je,e=new je,n=new je,s=new je,r=new je,a=new je){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=an,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],y=r[9],p=r[10],g=r[11],v=r[12],R=r[13],w=r[14],C=r[15];if(s[0].setComponents(l-a,d-h,g-m,C-v).normalize(),s[1].setComponents(l+a,d+h,g+m,C+v).normalize(),s[2].setComponents(l+o,d+f,g+y,C+R).normalize(),s[3].setComponents(l-o,d-f,g-y,C-R).normalize(),n)s[4].setComponents(c,u,p,w).normalize(),s[5].setComponents(l-c,d-u,g-p,C-w).normalize();else if(s[4].setComponents(l-c,d-u,g-p,C-w).normalize(),e===an)s[5].setComponents(l+c,d+u,g+p,C+w).normalize();else if(e===ts)s[5].setComponents(c,u,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){Mi.center.set(0,0,0);let e=pd.distanceTo(t.center);return Mi.radius=.7071067811865476+e,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Gr.x=s.normal.x>0?t.max.x:t.min.x,Gr.y=s.normal.y>0?t.max.y:t.min.y,Gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gc=new oe,ma=class i{constructor(){this.coordinateSystem=an,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ai),n[s].setFromProjectionMatrix(Gc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ai),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var _i=class extends fn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ga=new X,xa=new X,Wc=new oe,Ls=new bi,Wr=new Pn,rl=new X,qc=new X,ya=class extends Re{constructor(t=new me,e=new _i){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ga.fromBufferAttribute(e,s-1),xa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ga.distanceTo(xa);t.setAttribute("lineDistance",new Zt(n,1))}else jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(s),Wr.radius+=r,t.ray.intersectsSphere(Wr)===!1)return;Wc.copy(s).invert(),Ls.copy(t.ray).applyMatrix4(Wc);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let y=d,p=m-1;y<p;y+=l){let g=h.getX(y),v=h.getX(y+1),R=qr(this,t,Ls,c,g,v,y);R&&e.push(R)}if(this.isLineLoop){let y=h.getX(m-1),p=h.getX(d),g=qr(this,t,Ls,c,y,p,m-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let y=d,p=m-1;y<p;y+=l){let g=qr(this,t,Ls,c,y,y+1,y);g&&e.push(g)}if(this.isLineLoop){let y=qr(this,t,Ls,c,m-1,d,m-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function qr(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(ga.fromBufferAttribute(o,s),xa.fromBufferAttribute(o,r),e.distanceSqToSegment(ga,xa,rl,qc)>n)return;rl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(rl);if(!(l<t.near||l>t.far))return{distance:l,point:qc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var ls=class extends ya{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Un=class extends fn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xc=new oe,pl=new bi,Xr=new Pn,Kr=new X,Kn=class extends Re{constructor(t=new me,e=new Un){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(s),Xr.radius+=r,t.ray.intersectsSphere(Xr)===!1)return;Xc.copy(s).invert(),pl.copy(t.ray).applyMatrix4(Xc);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=u,y=d;m<y;m++){let p=l.getX(m);Kr.fromBufferAttribute(f,p),Kc(Kr,p,c,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=u,y=d;m<y;m++)Kr.fromBufferAttribute(f,m),Kc(Kr,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Kc(i,t,e,n,s,r,a){let o=pl.distanceSqToPoint(i);if(o<e){let c=new X;pl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ws=class extends Xe{constructor(t=[],e=Qn,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pn=class extends Xe{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jn=class extends Xe{constructor(t,e,n=gn,s,r,a,o=Me,c=Me,l,h=wn,f=1){if(h!==wn&&h!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qs=class extends jn{constructor(t,e=gn,n=Qn,s,r,a=Me,o=Me,c,l=wn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xs=class extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_e=class i extends me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2));function m(y,p,g,v,R,w,C,b,x,_,N){let P=w/x,B=C/_,W=w/2,k=C/2,Q=b/2,F=x+1,Z=_+1,G=0,st=0,H=new X;for(let K=0;K<Z;K++){let ct=K*B-k;for(let ft=0;ft<F;ft++){let vt=ft*P-W;H[y]=vt*v,H[p]=ct*R,H[g]=Q,l.push(H.x,H.y,H.z),H[y]=0,H[p]=0,H[g]=b>0?1:-1,h.push(H.x,H.y,H.z),f.push(ft/x),f.push(1-K/_),G+=1}}for(let K=0;K<_;K++)for(let ct=0;ct<x;ct++){let ft=u+ct+F*K,vt=u+ct+F*(K+1),tt=u+(ct+1)+F*(K+1),gt=u+(ct+1)+F*K;c.push(ft,vt,gt),c.push(vt,tt,gt),st+=6}o.addGroup(d,st,N),d+=st,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ks=class i extends me{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,m=n*2+r,y=s+1,p=new X,g=new X;for(let v=0;v<=m;v++){let R=0,w=0,C=0,b=0;if(v<=n){let N=v/n,P=N*Math.PI/2;w=-h-t*Math.cos(P),C=t*Math.sin(P),b=-t*Math.cos(P),R=N*f}else if(v<=n+r){let N=(v-n)/r;w=-h+N*e,C=t,b=0,R=f+N*u}else{let N=(v-n-r)/n,P=N*Math.PI/2;w=h+t*Math.sin(P),C=t*Math.cos(P),b=t*Math.sin(P),R=f+u+N*f}let x=Math.max(0,Math.min(1,R/d)),_=0;v===0?_=-.5/s:v===m&&(_=.5/s);for(let N=0;N<=s;N++){let P=N/s,B=P*Math.PI*2,W=Math.sin(B),k=Math.cos(B);g.x=-C*k,g.y=w,g.z=C*W,o.push(g.x,g.y,g.z),p.set(-C*k,b,C*W),p.normalize(),c.push(p.x,p.y,p.z),l.push(P+_,x)}if(v>0){let N=(v-1)*y;for(let P=0;P<s;P++){let B=N+P,W=N+P+1,k=v*y+P,Q=v*y+P+1;a.push(B,W,k),a.push(W,Q,k)}}}this.setIndex(a),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var mn=class i extends me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,y=[],p=n/2,g=0;v(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(d,2));function v(){let w=new X,C=new X,b=0,x=(e-t)/n;for(let _=0;_<=r;_++){let N=[],P=_/r,B=P*(e-t)+t;for(let W=0;W<=s;W++){let k=W/s,Q=k*c+o,F=Math.sin(Q),Z=Math.cos(Q);C.x=B*F,C.y=-P*n+p,C.z=B*Z,f.push(C.x,C.y,C.z),w.set(F,x,Z).normalize(),u.push(w.x,w.y,w.z),d.push(k,1-P),N.push(m++)}y.push(N)}for(let _=0;_<s;_++)for(let N=0;N<r;N++){let P=y[N][_],B=y[N+1][_],W=y[N+1][_+1],k=y[N][_+1];(t>0||N!==0)&&(h.push(P,B,k),b+=3),(e>0||N!==r-1)&&(h.push(B,W,k),b+=3)}l.addGroup(g,b,0),g+=b}function R(w){let C=m,b=new Et,x=new X,_=0,N=w===!0?t:e,P=w===!0?1:-1;for(let W=1;W<=s;W++)f.push(0,p*P,0),u.push(0,P,0),d.push(.5,.5),m++;let B=m;for(let W=0;W<=s;W++){let Q=W/s*c+o,F=Math.cos(Q),Z=Math.sin(Q);x.x=N*Z,x.y=p*P,x.z=N*F,f.push(x.x,x.y,x.z),u.push(0,P,0),b.x=F*.5+.5,b.y=Z*.5*P+.5,d.push(b.x,b.y),m++}for(let W=0;W<s;W++){let k=C+W,Q=B+W;w===!0?h.push(Q,Q+1,k):h.push(Q+1,Q,k),_+=3}l.addGroup(g,_,w===!0?1:2),g+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cs=class i extends mn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var en=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Et:new X);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],a=[],o=new X,c=new oe;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new X)}r[0]=new X,a[0]=new X;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ie(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ie(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},hs=class extends en{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Aa=class extends hs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jl(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var jc=new X,Zc=new X,al=new Jl,ol=new Jl,ll=new Jl,va=class extends en{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Zc.subVectors(s[0],s[1]).add(s[0]),l=Zc);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(jc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),m<1e-4&&(m=y),p<1e-4&&(p=y),al.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,m,y,p),ol.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,m,y,p),ll.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,m,y,p)}else this.curveType==="catmullrom"&&(al.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),ol.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),ll.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(al.calc(c),ol.calc(c),ll.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function md(i,t){let e=1-i;return e*e*t}function gd(i,t){return 2*(1-i)*i*t}function xd(i,t){return i*i*t}function Ns(i,t,e,n){return md(i,t)+gd(i,e)+xd(i,n)}function yd(i,t){let e=1-i;return e*e*e*t}function Ad(i,t){let e=1-i;return 3*e*e*i*t}function vd(i,t){return 3*(1-i)*i*i*t}function Sd(i,t){return i*i*i*t}function Ds(i,t,e,n,s){return yd(i,t)+Ad(i,e)+vd(i,n)+Sd(i,s)}var js=class extends en{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ds(t,s.x,r.x,a.x,o.x),Ds(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sa=class extends en{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ds(t,s.x,r.x,a.x,o.x),Ds(t,s.y,r.y,a.y,o.y),Ds(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zs=class extends en{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends en{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ys=class extends en{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ns(t,s.x,r.x,a.x),Ns(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends en{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ns(t,s.x,r.x,a.x),Ns(t,s.y,r.y,a.y),Ns(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Js=class extends en{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Yc(o,c.x,l.x,h.x,f.x),Yc(o,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},ml=Object.freeze({__proto__:null,ArcCurve:Aa,CatmullRomCurve3:va,CubicBezierCurve:js,CubicBezierCurve3:Sa,EllipseCurve:hs,LineCurve:Zs,LineCurve3:Ma,QuadraticBezierCurve:Ys,QuadraticBezierCurve3:ba,SplineCurve:Js}),_a=class extends en{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ml[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ml[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qs=class extends _a{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Zs(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ys(this.currentPoint.clone(),new Et(t,e),new Et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new js(this.currentPoint.clone(),new Et(t,e),new Et(n,s),new Et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Js(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new hs(t,e,n,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zn=class extends Qs{constructor(t){super(t),this.uuid=As(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Qs().fromJSON(s))}return this}};function Md(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Kh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Td(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,f=c;for(let u=e;u<s;u+=e){let d=i[u],m=i[u+1];d<o&&(o=d),m<c&&(c=m),d>h&&(h=d),m>f&&(f=m)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return $s(r,a,e,o,c,l,0),a}function Kh(i,t,e,n,s){let r;if(s===Bd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Jc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Jc(a/n|0,i[a],i[a+1],r);return r&&us(r,r.next)&&(er(r),r=r.next),r}function Ei(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(us(e,e.next)||Se(e.prev,e,e.next)===0)){if(er(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $s(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Ld(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?_d(i,n,s,r):bd(i)){t.push(c.i,i.i,l.i),er(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Ed(Ei(i),t),$s(i,t,e,n,s,r,2)):a===2&&wd(i,t,e,n,s,r):$s(Ei(i),t,e,n,s,r,1);break}}}function bd(i){let t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),f=Math.min(o,c,l),u=Math.max(s,r,a),d=Math.max(o,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&Us(s,o,r,c,a,l,m.x,m.y)&&Se(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function _d(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Se(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,c,l),m=Math.min(h,f,u),y=Math.max(o,c,l),p=Math.max(h,f,u),g=gl(d,m,t,e,n),v=gl(y,p,t,e,n),R=i.prevZ,w=i.nextZ;for(;R&&R.z>=g&&w&&w.z<=v;){if(R.x>=d&&R.x<=y&&R.y>=m&&R.y<=p&&R!==s&&R!==a&&Us(o,h,c,f,l,u,R.x,R.y)&&Se(R.prev,R,R.next)>=0||(R=R.prevZ,w.x>=d&&w.x<=y&&w.y>=m&&w.y<=p&&w!==s&&w!==a&&Us(o,h,c,f,l,u,w.x,w.y)&&Se(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;R&&R.z>=g;){if(R.x>=d&&R.x<=y&&R.y>=m&&R.y<=p&&R!==s&&R!==a&&Us(o,h,c,f,l,u,R.x,R.y)&&Se(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;w&&w.z<=v;){if(w.x>=d&&w.x<=y&&w.y>=m&&w.y<=p&&w!==s&&w!==a&&Us(o,h,c,f,l,u,w.x,w.y)&&Se(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Ed(i,t){let e=i;do{let n=e.prev,s=e.next.next;!us(n,s)&&Zh(n,e,e.next,s)&&tr(n,s)&&tr(s,n)&&(t.push(n.i,e.i,s.i),er(e),er(e.next),e=i=s),e=e.next}while(e!==i);return Ei(e)}function wd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dd(a,o)){let c=Yh(a,o);a=Ei(a,a.next),c=Ei(c,c.next),$s(a,t,e,n,s,r,0),$s(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Td(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Kh(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Nd(l))}s.sort(Rd);for(let r=0;r<s.length;r++)e=Id(s[r],e);return e}function Rd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Id(i,t){let e=Cd(i,t);if(!e)return t;let n=Yh(e,i);return Ei(n,n.next),Ei(e,e.next)}function Cd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(us(i,e))return e;do{if(us(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&jh(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);tr(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Pd(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Pd(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function Ld(i,t,e,n){let s=i;do s.z===0&&(s.z=gl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ud(s)}function Ud(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function gl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Nd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function jh(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Us(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&jh(i,t,e,n,s,r,a,o)}function Dd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Fd(i,t)&&(tr(i,t)&&tr(t,i)&&Od(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||us(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function us(i,t){return i.x===t.x&&i.y===t.y}function Zh(i,t,e,n){let s=Zr(Se(i,t,e)),r=Zr(Se(i,t,n)),a=Zr(Se(e,n,i)),o=Zr(Se(e,n,t));return!!(s!==r&&a!==o||s===0&&jr(i,e,t)||r===0&&jr(i,n,t)||a===0&&jr(e,i,n)||o===0&&jr(e,t,n))}function jr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Zr(i){return i>0?1:i<0?-1:0}function Fd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Zh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function tr(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function Od(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Yh(i,t){let e=xl(i.i,i.x,i.y),n=xl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jc(i,t,e,n){let s=xl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var yl=class{static triangulate(t,e,n=2){return Md(t,e,n)}},En=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Qc(t),$c(n,t);let a=t.length;e.forEach(Qc);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,$c(n,e[c]);let o=yl.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Qc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $c(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var wi=class i extends me{constructor(t=new Zn([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:zd,R,w=!1,C,b,x,_;if(g){R=g.getSpacedPoints(h),w=!0,u=!1;let j=g.isCatmullRomCurve3?g.closed:!1;C=g.computeFrenetFrames(h,j),b=new X,x=new X,_=new X}u||(p=0,d=0,m=0,y=0);let N=o.extractPoints(l),P=N.shape,B=N.holes;!En.isClockWise(P)&&(P=P.reverse());for(let j=0,at=B.length;j<at;j++){let lt=B[j];En.isClockWise(lt)&&(B[j]=lt.reverse())}function k(j){let lt=10000000000000001e-36,ht=j[0];for(let dt=1;dt<=j.length;dt++){let Ut=dt%j.length,Rt=j[Ut],Ht=Rt.x-ht.x,Gt=Rt.y-ht.y,Yt=Ht*Ht+Gt*Gt,O=Math.max(Math.abs(Rt.x),Math.abs(Rt.y),Math.abs(ht.x),Math.abs(ht.y)),le=lt*O*O;if(Yt<=le){j.splice(Ut,1),dt--;continue}ht=Rt}}k(P),B.forEach(k);let Q=B.length,F=P;for(let j=0;j<Q;j++){let at=B[j];P=P.concat(at)}function Z(j,at,lt){return at||Kt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(at,lt)}let G=P.length;function st(j,at,lt){let ht,dt,Ut,Rt=j.x-at.x,Ht=j.y-at.y,Gt=lt.x-j.x,Yt=lt.y-j.y,O=Rt*Rt+Ht*Ht,le=Rt*Yt-Ht*Gt;if(Math.abs(le)>Number.EPSILON){let ee=Math.sqrt(O),ce=Math.sqrt(Gt*Gt+Yt*Yt),Tt=at.x-Ht/ee,fe=at.y+Rt/ee,Vt=lt.x-Yt/ce,qt=lt.y+Gt/ce,I=((Vt-Tt)*Yt-(qt-fe)*Gt)/(Rt*Yt-Ht*Gt);ht=Tt+Rt*I-j.x,dt=fe+Ht*I-j.y;let S=ht*ht+dt*dt;if(S<=2)return new Et(ht,dt);Ut=Math.sqrt(S/2)}else{let ee=!1;Rt>Number.EPSILON?Gt>Number.EPSILON&&(ee=!0):Rt<-Number.EPSILON?Gt<-Number.EPSILON&&(ee=!0):Math.sign(Ht)===Math.sign(Yt)&&(ee=!0),ee?(ht=-Ht,dt=Rt,Ut=Math.sqrt(O)):(ht=Rt,dt=Ht,Ut=Math.sqrt(O/2))}return new Et(ht/Ut,dt/Ut)}let H=[];for(let j=0,at=F.length,lt=at-1,ht=j+1;j<at;j++,lt++,ht++)lt===at&&(lt=0),ht===at&&(ht=0),H[j]=st(F[j],F[lt],F[ht]);let K=[],ct,ft=H.concat();for(let j=0,at=Q;j<at;j++){let lt=B[j];ct=[];for(let ht=0,dt=lt.length,Ut=dt-1,Rt=ht+1;ht<dt;ht++,Ut++,Rt++)Ut===dt&&(Ut=0),Rt===dt&&(Rt=0),ct[ht]=st(lt[ht],lt[Ut],lt[Rt]);K.push(ct),ft=ft.concat(ct)}let vt;if(p===0)vt=En.triangulateShape(F,B);else{let j=[],at=[];for(let lt=0;lt<p;lt++){let ht=lt/p,dt=d*Math.cos(ht*Math.PI/2),Ut=m*Math.sin(ht*Math.PI/2)+y;for(let Rt=0,Ht=F.length;Rt<Ht;Rt++){let Gt=Z(F[Rt],H[Rt],Ut);Ct(Gt.x,Gt.y,-dt),ht===0&&j.push(Gt)}for(let Rt=0,Ht=Q;Rt<Ht;Rt++){let Gt=B[Rt];ct=K[Rt];let Yt=[];for(let O=0,le=Gt.length;O<le;O++){let ee=Z(Gt[O],ct[O],Ut);Ct(ee.x,ee.y,-dt),ht===0&&Yt.push(ee)}ht===0&&at.push(Yt)}}vt=En.triangulateShape(j,at)}let tt=vt.length,gt=m+y;for(let j=0;j<G;j++){let at=u?Z(P[j],ft[j],gt):P[j];w?(x.copy(C.normals[0]).multiplyScalar(at.x),b.copy(C.binormals[0]).multiplyScalar(at.y),_.copy(R[0]).add(x).add(b),Ct(_.x,_.y,_.z)):Ct(at.x,at.y,0)}for(let j=1;j<=h;j++)for(let at=0;at<G;at++){let lt=u?Z(P[at],ft[at],gt):P[at];w?(x.copy(C.normals[j]).multiplyScalar(lt.x),b.copy(C.binormals[j]).multiplyScalar(lt.y),_.copy(R[j]).add(x).add(b),Ct(_.x,_.y,_.z)):Ct(lt.x,lt.y,f/h*j)}for(let j=p-1;j>=0;j--){let at=j/p,lt=d*Math.cos(at*Math.PI/2),ht=m*Math.sin(at*Math.PI/2)+y;for(let dt=0,Ut=F.length;dt<Ut;dt++){let Rt=Z(F[dt],H[dt],ht);Ct(Rt.x,Rt.y,f+lt)}for(let dt=0,Ut=B.length;dt<Ut;dt++){let Rt=B[dt];ct=K[dt];for(let Ht=0,Gt=Rt.length;Ht<Gt;Ht++){let Yt=Z(Rt[Ht],ct[Ht],ht);w?Ct(Yt.x,Yt.y+R[h-1].y,R[h-1].x+lt):Ct(Yt.x,Yt.y,f+lt)}}}Mt(),wt();function Mt(){let j=s.length/3;if(u){let at=0,lt=G*at;for(let ht=0;ht<tt;ht++){let dt=vt[ht];It(dt[2]+lt,dt[1]+lt,dt[0]+lt)}at=h+p*2,lt=G*at;for(let ht=0;ht<tt;ht++){let dt=vt[ht];It(dt[0]+lt,dt[1]+lt,dt[2]+lt)}}else{for(let at=0;at<tt;at++){let lt=vt[at];It(lt[2],lt[1],lt[0])}for(let at=0;at<tt;at++){let lt=vt[at];It(lt[0]+G*h,lt[1]+G*h,lt[2]+G*h)}}n.addGroup(j,s.length/3-j,0)}function wt(){let j=s.length/3,at=0;_t(F,at),at+=F.length;for(let lt=0,ht=B.length;lt<ht;lt++){let dt=B[lt];_t(dt,at),at+=dt.length}n.addGroup(j,s.length/3-j,1)}function _t(j,at){let lt=j.length;for(;--lt>=0;){let ht=lt,dt=lt-1;dt<0&&(dt=j.length-1);for(let Ut=0,Rt=h+p*2;Ut<Rt;Ut++){let Ht=G*Ut,Gt=G*(Ut+1),Yt=at+ht+Ht,O=at+dt+Ht,le=at+dt+Gt,ee=at+ht+Gt;rt(Yt,O,le,ee)}}}function Ct(j,at,lt){c.push(j),c.push(at),c.push(lt)}function It(j,at,lt){xt(j),xt(at),xt(lt);let ht=s.length/3,dt=v.generateTopUV(n,s,ht-3,ht-2,ht-1);et(dt[0]),et(dt[1]),et(dt[2])}function rt(j,at,lt,ht){xt(j),xt(at),xt(ht),xt(at),xt(lt),xt(ht);let dt=s.length/3,Ut=v.generateSideWallUV(n,s,dt-6,dt-3,dt-2,dt-1);et(Ut[0]),et(Ut[1]),et(Ut[3]),et(Ut[1]),et(Ut[2]),et(Ut[3])}function xt(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function et(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Vd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ml[s.type]().fromJSON(s)),new i(n,t.options)}},zd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Et(r,a),new Et(o,c),new Et(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],m=t[s*3+2],y=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Et(a,1-c),new Et(l,1-f),new Et(u,1-m),new Et(y,1-g)]:[new Et(o,1-c),new Et(h,1-f),new Et(d,1-m),new Et(p,1-g)]}};function Vd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var nr=class i extends me{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,f=new X,u=new Et,d=new X,m=new X,y=new X,p=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-p,d.z=g*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:p=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(m)}for(let v=0;v<=e;v++){let R=n+v*h*s,w=Math.sin(R),C=Math.cos(R);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*w,f.y=t[b].y,f.z=t[b].x*C,a.push(f.x,f.y,f.z),u.x=v/e,u.y=b/(t.length-1),o.push(u.x,u.y);let x=c[3*b+0]*w,_=c[3*b+1],N=c[3*b+0]*C;l.push(x,_,N)}}for(let v=0;v<e;v++)for(let R=0;R<t.length-1;R++){let w=R+v*t.length,C=w,b=w+t.length,x=w+t.length+1,_=w+1;r.push(C,b,_),r.push(x,_,b)}this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("uv",new Zt(o,2)),this.setAttribute("normal",new Zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Fe=class i extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,d=[],m=[],y=[],p=[];for(let g=0;g<h;g++){let v=g*u-a;for(let R=0;R<l;R++){let w=R*f-r;m.push(w,-v,0),y.push(0,0,1),p.push(R/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){let R=v+l*g,w=v+l*(g+1),C=v+1+l*(g+1),b=v+1+l*g;d.push(R,w,b),d.push(w,C,b)}this.setIndex(d),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(y,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ti=class i extends me{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],f=t,u=(e-t)/s,d=new X,m=new Et;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){let g=r+p/n*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let y=0;y<s;y++){let p=y*(n+1);for(let g=0;g<n;g++){let v=g+p,R=v,w=v+n+1,C=v+n+2,b=v+1;o.push(R,w,b),o.push(w,C,b)}}this.setIndex(o),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ir=class i extends me{constructor(t=new Zn([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(r,3)),this.setAttribute("uv",new Zt(a,2));function l(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,m=u.holes;En.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let v=m[p];En.isClockWise(v)===!0&&(m[p]=v.reverse())}let y=En.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let v=m[p];d=d.concat(v)}for(let p=0,g=d.length;p<g;p++){let v=d[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,g=y.length;p<g;p++){let v=y[p],R=v[0]+f,w=v[1]+f,C=v[2]+f;n.push(R,w,C),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return kd(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function kd(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Nn=class i extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new X,u=new X,d=[],m=[],y=[],p=[];for(let g=0;g<=n;g++){let v=[],R=g/n,w=a+R*o,C=t*Math.cos(w),b=Math.sqrt(t*t-C*C),x=0;g===0&&a===0?x=.5/e:g===n&&c===Math.PI&&(x=-.5/e);for(let _=0;_<=e;_++){let N=_/e,P=s+N*r;f.x=-b*Math.cos(P),f.y=C,f.z=b*Math.sin(P),m.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),p.push(N+x,1-R),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let R=h[g][v+1],w=h[g][v],C=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&d.push(R,w,b),(g!==n-1||c<Math.PI)&&d.push(w,C,b)}this.setIndex(d),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(y,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ds=class i extends me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],f=[],u=new X,d=new X,m=new X;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(t+e*Math.cos(p))*Math.cos(v),d.y=(t+e*Math.cos(p))*Math.sin(v),d.z=e*Math.sin(p),l.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(g/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let g=(s+1)*y+p-1,v=(s+1)*(y-1)+p-1,R=(s+1)*(y-1)+p,w=(s+1)*y+p;c.push(g,v,w),c.push(v,R,w)}this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Oi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(th(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(th(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ge(i){let t={};for(let e=0;e<i.length;e++){let n=Oi(i[e]);for(let s in n)t[s]=n[s]}return t}function th(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ql(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Jh={clone:Oi,merge:Ge},Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends fn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Oi(t.uniforms),this.uniformsGroups=Hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ea=class extends Dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},oi=class extends fn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gr,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ze=class extends fn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gr,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=za,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wa=class extends fn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ta=class extends fn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Yr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var li=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ra=class extends li{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ul,endingEnd:ul}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dl:r=t,o=2*e-n;break;case fl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case dl:a=t,c=2*n-e;break;case fl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),y=m*m,p=y*m,g=-u*p+2*u*y-u*m,v=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*m+1,R=(-1-d)*p+(1.5+d)*y+.5*m,w=d*p-d*y;for(let C=0;C!==o;++C)r[C]=g*a[h+C]+v*a[l+C]+R*a[c+C]+w*a[f+C];return r}},Ia=class extends li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Ca=class extends li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pa=class extends li{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),y=1-m;for(let p=0;p!==o;++p)r[p]=a[l+p]*y+a[c+p]*m;return r}let u=o*2,d=t-1;for(let m=0;m!==o;++m){let y=a[l+m],p=a[c+m],g=d*u+m*2,v=f[g],R=f[g+1],w=t*u+m*2,C=h[w],b=h[w+1],x=Xd(n,e,v,C,s);r[m]=Qh(x,y,R,b,p)}return r}};function Qh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function qd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Xd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Qh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=qd(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zi(e,this.TimeBufferType),this.values=Zi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zi(t.times,Array),values:Zi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Yr(t.settings)&&(n.settings={inTangents:Zi(t.settings.inTangents,Array),outTangents:Zi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Pa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fs:e=this.InterpolantFactoryMethodDiscrete;break;case ua:e=this.InterpolantFactoryMethodLinear;break;case ta:e=this.InterpolantFactoryMethodSmooth;break;case hl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return ua;case this.InterpolantFactoryMethodSmooth:return ta;case this.InterpolantFactoryMethodBezier:return hl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Yr(this.settings)&&(eh(this.settings.inTangents,t),eh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Yr(this.settings)&&(nh(this.settings.inTangents,t),nh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Kt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Kt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&qu(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Kt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ta,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let y=e[f+m];if(y!==e[u+m]||y!==e[d+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Yr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function eh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function nh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=ua;var ci=class extends nn{constructor(t,e,n){super(t,e,n)}};ci.prototype.ValueTypeName="bool";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Fs;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};La.prototype.ValueTypeName="color";var Ua=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};Ua.prototype.ValueTypeName="number";var Na=class extends li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Rn.slerpFlat(r,0,a,l-o,a,l,c);return r}},sr=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}};sr.prototype.ValueTypeName="quaternion";sr.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends nn{constructor(t,e,n){super(t,e,n)}};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Fs;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};Da.prototype.ValueTypeName="vector";var Fa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$h=new Fa,Oa=class{constructor(t){this.manager=t!==void 0?t:$h,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Oa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ri=class extends Re{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Yn=class extends Ri{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},cl=new oe,ih=new X,sh=new X,fs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=Ye,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ai,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ih.setFromMatrixPosition(t.matrixWorld),e.position.copy(ih),sh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){cl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(cl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===ts||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Jr=new X,Qr=new Rn,Mn=new X,rr=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=an,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jr,Qr,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jr,Qr,Mn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Jr,Qr,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jr,Qr,Mn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ri=new X,rh=new Et,ah=new Et,Ee=class extends rr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,rh,ah),e.subVectors(ah,rh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Al=class extends fs{constructor(){super(new Ee(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Vs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ps=class extends Ri{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Al}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},vl=class extends fs{constructor(){super(new Ee(90,1,.5,500)),this.isPointLightShadow=!0}},Ii=class extends Ri{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ar=class extends rr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sl=class extends fs{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ci=class extends Ri{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new Sl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Yi=-90,Ji=1,ms=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ee(Yi,Ji,t,e);s.layers=this.layers,this.add(s);let r=new Ee(Yi,Ji,t,e);r.layers=this.layers,this.add(r);let a=new Ee(Yi,Ji,t,e);a.layers=this.layers,this.add(a);let o=new Ee(Yi,Ji,t,e);o.layers=this.layers,this.add(o);let c=new Ee(Yi,Ji,t,e);c.layers=this.layers,this.add(c);let l=new Ee(Yi,Ji,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===an)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ba=class extends Ee{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var $l="\\[\\]\\.:\\/",Kd=new RegExp("["+$l+"]","g"),tc="[^"+$l+"]",jd="[^"+$l.replace("\\.","")+"]",Zd=/((?:WC+[\/:])*)/.source.replace("WC",tc),Yd=/(WCOD+)?/.source.replace("WCOD",jd),Jd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tc),Qd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tc),$d=new RegExp("^"+Zd+Yd+Jd+Qd+"$"),tf=["material","materials","bones","map"],$r=["__proto__","constructor","prototype"],Ml=class{constructor(t,e,n){let s=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kd,"")}static parseTrackName(t){let e=$d.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if($r.includes(n)||$r.includes(e.objectIndex)||$r.includes(s)||$r.includes(r)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=Ml;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ng=new Float32Array(1);var oh=new oe,or=class{constructor(t,e,n=0,s=1/0){this.ray=new bi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return oh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(oh),this}intersectObject(t,e=!0,n=[]){return bl(t,this,n,e),n.sort(lh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)bl(t[s],this,n,e);return n.sort(lh),n}};function lh(i,t){return i.distance-t.distance}function bl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)bl(r[a],t,e,!0)}}var _l=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function ec(i,t,e,n){let s=ef(n);switch(e){case Hl:return i*t;case Wa:return i*t/s.components*s.byteLength;case qa:return i*t/s.components*s.byteLength;case fi:return i*t*2/s.components*s.byteLength;case Xa:return i*t*2/s.components*s.byteLength;case Gl:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case Ka:return i*t*4/s.components*s.byteLength;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dr:case fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:case Ja:return Math.max(i,16)*Math.max(t,8)/4;case ja:case Ya:return Math.max(i,8)*Math.max(t,8)/2;case Qa:case $a:case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case to:case pr:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ro:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ao:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case oo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case lo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case co:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ho:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case uo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case mo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case go:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ao:case vo:case So:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mo:case bo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mr:case _o:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ef(i){switch(i){case Ye:case Bl:return{byteLength:1,components:1};case ys:case zl:case xn:return{byteLength:2,components:1};case Ha:case Ga:return{byteLength:2,components:4};case gn:case ka:case Ke:return{byteLength:4,components:1};case Vl:case kl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Su(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function hf(i){let t=new WeakMap;function e(c,l){let h=c.array,f=c.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,f),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let f=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let y=u[d],p=u[m];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++d,u[d]=p)}u.length=d+1;for(let m=0,y=u.length;m<y;m++){let p=u[m];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xf=`#ifdef USE_AOMAP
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
#endif`,yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Af=`#ifdef USE_BATCHING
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
#endif`,vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_f=`#ifdef USE_IRIDESCENCE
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
#endif`,Ef=`#ifdef USE_BUMPMAP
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
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nf=`#define PI 3.141592653589793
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
} // validated`,Df=`vec3 transformedNormal = objectNormal;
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
#endif`,Ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",kf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jf=`#ifdef USE_GRADIENTMAP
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
}`,Qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ep=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,np=`#ifdef USE_ANISOTROPY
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
#endif`,ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,op=`PhysicalMaterial material;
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
#endif`,lp=`uniform sampler2D dfgLUT;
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
}`,cp=`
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
#endif`,hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vp=`#if defined( USE_POINTS_UV )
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
#endif`,Sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_p=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Up=`#ifdef USE_NORMALMAP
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
#endif`,Np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Op=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zp=`float getShadowMask() {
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
}`,Yp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,Qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,t1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s1=`#ifdef USE_TRANSMISSION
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
#endif`,r1=`#ifdef USE_TRANSMISSION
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,h1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u1=`uniform sampler2D t2D;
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`uniform float backgroundBlurriness;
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
}`,p1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`#include <common>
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
}`,x1=`#if DEPTH_PACKING == 3200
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
}`,y1=`#define DISTANCE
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
}`,A1=`#define DISTANCE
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M1=`uniform float scale;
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
}`,b1=`uniform vec3 diffuse;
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
}`,_1=`#include <common>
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
}`,E1=`uniform vec3 diffuse;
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
}`,w1=`#define LAMBERT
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
}`,T1=`#define LAMBERT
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
}`,R1=`#define MATCAP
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
}`,I1=`#define MATCAP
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
}`,C1=`#define NORMAL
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
}`,P1=`#define NORMAL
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
}`,L1=`#define PHONG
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
}`,U1=`#define PHONG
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
}`,N1=`#define STANDARD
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
}`,D1=`#define STANDARD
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
}`,F1=`#define TOON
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
}`,O1=`#define TOON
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
}`,B1=`uniform float size;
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
}`,z1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,k1=`uniform vec3 color;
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
}`,H1=`uniform float rotation;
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
}`,G1=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:uf,alphahash_pars_fragment:df,alphamap_fragment:ff,alphamap_pars_fragment:pf,alphatest_fragment:mf,alphatest_pars_fragment:gf,aomap_fragment:xf,aomap_pars_fragment:yf,batching_pars_vertex:Af,batching_vertex:vf,begin_vertex:Sf,beginnormal_vertex:Mf,bsdfs:bf,iridescence_fragment:_f,bumpmap_pars_fragment:Ef,clipping_planes_fragment:wf,clipping_planes_pars_fragment:Tf,clipping_planes_pars_vertex:Rf,clipping_planes_vertex:If,color_fragment:Cf,color_pars_fragment:Pf,color_pars_vertex:Lf,color_vertex:Uf,common:Nf,defaultnormal_vertex:Df,displacementmap_pars_vertex:Ff,displacementmap_vertex:Of,emissivemap_fragment:Bf,emissivemap_pars_fragment:zf,colorspace_fragment:Vf,colorspace_pars_fragment:kf,envmap_fragment:Hf,envmap_common_pars_fragment:Gf,envmap_pars_fragment:Wf,envmap_pars_vertex:qf,envmap_physical_pars_fragment:np,envmap_vertex:Xf,fog_vertex:Kf,fog_pars_vertex:jf,fog_fragment:Zf,fog_pars_fragment:Yf,gradientmap_pars_fragment:Jf,lightmap_pars_fragment:Qf,lights_lambert_fragment:$f,lights_lambert_pars_fragment:tp,lights_pars_begin:ep,lights_toon_fragment:ip,lights_toon_pars_fragment:sp,lights_phong_fragment:rp,lights_phong_pars_fragment:ap,lights_physical_fragment:op,lights_physical_pars_fragment:lp,lights_fragment_begin:cp,lights_fragment_maps:hp,lights_fragment_end:up,lightprobes_pars_fragment:dp,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:pp,logdepthbuf_pars_vertex:mp,logdepthbuf_vertex:gp,map_fragment:xp,map_pars_fragment:yp,map_particle_fragment:Ap,map_particle_pars_fragment:vp,metalnessmap_fragment:Sp,metalnessmap_pars_fragment:Mp,morphinstance_vertex:bp,morphcolor_vertex:_p,morphnormal_vertex:Ep,morphtarget_pars_vertex:wp,morphtarget_vertex:Tp,normal_fragment_begin:Rp,normal_fragment_maps:Ip,normal_pars_fragment:Cp,normal_pars_vertex:Pp,normal_vertex:Lp,normalmap_pars_fragment:Up,clearcoat_normal_fragment_begin:Np,clearcoat_normal_fragment_maps:Dp,clearcoat_pars_fragment:Fp,iridescence_pars_fragment:Op,opaque_fragment:Bp,packing:zp,premultiplied_alpha_fragment:Vp,project_vertex:kp,dithering_fragment:Hp,dithering_pars_fragment:Gp,roughnessmap_fragment:Wp,roughnessmap_pars_fragment:qp,shadowmap_pars_fragment:Xp,shadowmap_pars_vertex:Kp,shadowmap_vertex:jp,shadowmask_pars_fragment:Zp,skinbase_vertex:Yp,skinning_pars_vertex:Jp,skinning_vertex:Qp,skinnormal_vertex:$p,specularmap_fragment:t1,specularmap_pars_fragment:e1,tonemapping_fragment:n1,tonemapping_pars_fragment:i1,transmission_fragment:s1,transmission_pars_fragment:r1,uv_pars_fragment:a1,uv_pars_vertex:o1,uv_vertex:l1,worldpos_vertex:c1,background_vert:h1,background_frag:u1,backgroundCube_vert:d1,backgroundCube_frag:f1,cube_vert:p1,cube_frag:m1,depth_vert:g1,depth_frag:x1,distance_vert:y1,distance_frag:A1,equirect_vert:v1,equirect_frag:S1,linedashed_vert:M1,linedashed_frag:b1,meshbasic_vert:_1,meshbasic_frag:E1,meshlambert_vert:w1,meshlambert_frag:T1,meshmatcap_vert:R1,meshmatcap_frag:I1,meshnormal_vert:C1,meshnormal_frag:P1,meshphong_vert:L1,meshphong_frag:U1,meshphysical_vert:N1,meshphysical_frag:D1,meshtoon_vert:F1,meshtoon_frag:O1,points_vert:B1,points_frag:z1,shadow_vert:V1,shadow_frag:k1,sprite_vert:H1,sprite_frag:G1},Ar=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ws(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _e(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:Li});r.uniforms.tEquirect.value=e;let a=new te(s,r),o=e.minFilter;return e.minFilter===Di&&(e.minFilter=qe),new ms(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ro=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ms(1,10,null),this._boxMesh=new te(new _e(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Qn||t.mapping===di?(this._cubemapMaterial===null&&(this._cubemapMaterial=eu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Io(i,t,e){return new Ar(i,{minFilter:Di,generateMipmaps:t,type:xn,colorSpace:Os,depthBuffer:e})}function Ms(i,t,e){return new Dn({name:i,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:Oe,blending:Li,depthTest:!1,depthWrite:!1})}function tu(i){return Ms(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function eu(i){return Ms(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var W1=256,nu=256,q1=512,sc=class{constructor(t){this._cubeMapGenerator=new Ro(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Eo(6/r),16),W1),o=Math.min(2*a,nu),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Io(a,!1,!1),n.texture.minFilter=qe);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=X1());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Qn||t.mapping===di?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Eo(s),nu),q1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Io(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function X1(){return Ms("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Nt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},zn={basic:{uniforms:Ge([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Ge([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Ge([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Ge([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Ge([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Ge([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Ge([Nt.points,Nt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Ge([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Ge([Nt.common,Nt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Ge([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Ge([Nt.sprite,Nt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:Ge([Nt.common,Nt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:Ge([Nt.lights,Nt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};zn.physical={uniforms:Ge([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var wo={r:0,b:0,g:0},K1=new oe,Mu=new $t;Mu.set(-1,0,0,0,1,0,0,0,1);function j1(i,t,e,n,s,r){let a=new Xt(0),o=s===!0?0:1,c,l,h=null,f=0,u=null,d=new WeakMap,m=null;function y(C){let b=C.isScene===!0?C.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Qn||x===di||x===Ni||x===cr)&&C.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(C):b=t.get(b)}return b}function p(C){let b=C.background,x=d.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(C,x));let _=C.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==_){let N=b.image;if(!(N&&(b.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;m===null&&(m=new sc(i)),x.renderTarget=m.fromTexture(b,_,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=_}return x.renderTarget.texture}function g(C){let b=!1,x=y(C);x===null?R(a,o):x&&x.isColor&&(R(x,1),b=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(C,b){let x=y(b);x&&x.isCubeTexture?(l===void 0&&(l=new te(new _e(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Oi(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,N,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(K1.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Mu),l.material.toneMapped=ae.getTransfer(x.colorSpace)!==pe,(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new te(new Fe(2,2),new Dn({name:"BackgroundMaterial",uniforms:Oi(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ae.getTransfer(x.colorSpace)!==pe,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function R(C,b){C.getRGB(wo,Ql(i)),e.buffers.color.setClear(wo.r,wo.g,wo.b,b,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(C,b=1){a.set(C),o=b,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,R(a,o)},render:g,addToRenderList:v,dispose:w}}function Z1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(B,W,k,Q,F){let Z=!1,G=f(B,Q,k,W);r!==G&&(r=G,l(r.object)),Z=d(B,Q,k,F),Z&&m(B,Q,k,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,w(B,W,k,Q),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function f(B,W,k,Q){let F=Q.wireframe===!0,Z=n[W.id];Z===void 0&&(Z={},n[W.id]=Z);let G=B.isInstancedMesh===!0?B.id:0,st=Z[G];st===void 0&&(st={},Z[G]=st);let H=st[k.id];H===void 0&&(H={},st[k.id]=H);let K=H[F];return K===void 0&&(K=u(c()),H[F]=K),K}function u(B){let W=[],k=[],Q=[];for(let F=0;F<e;F++)W[F]=0,k[F]=0,Q[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:k,attributeDivisors:Q,object:B,attributes:{},index:null}}function d(B,W,k,Q){let F=r.attributes,Z=W.attributes,G=0,st=k.getAttributes();for(let H in st)if(st[H].location>=0){let ct=F[H],ft=Z[H];if(ft===void 0&&(H==="instanceMatrix"&&B.instanceMatrix&&(ft=B.instanceMatrix),H==="instanceColor"&&B.instanceColor&&(ft=B.instanceColor)),ct===void 0||ct.attribute!==ft||ft&&ct.data!==ft.data)return!0;G++}return r.attributesNum!==G||r.index!==Q}function m(B,W,k,Q){let F={},Z=W.attributes,G=0,st=k.getAttributes();for(let H in st)if(st[H].location>=0){let ct=Z[H];ct===void 0&&(H==="instanceMatrix"&&B.instanceMatrix&&(ct=B.instanceMatrix),H==="instanceColor"&&B.instanceColor&&(ct=B.instanceColor));let ft={};ft.attribute=ct,ct&&ct.data&&(ft.data=ct.data),F[H]=ft,G++}r.attributes=F,r.attributesNum=G,r.index=Q}function y(){let B=r.newAttributes;for(let W=0,k=B.length;W<k;W++)B[W]=0}function p(B){g(B,0)}function g(B,W){let k=r.newAttributes,Q=r.enabledAttributes,F=r.attributeDivisors;k[B]=1,Q[B]===0&&(i.enableVertexAttribArray(B),Q[B]=1),F[B]!==W&&(i.vertexAttribDivisor(B,W),F[B]=W)}function v(){let B=r.newAttributes,W=r.enabledAttributes;for(let k=0,Q=W.length;k<Q;k++)W[k]!==B[k]&&(i.disableVertexAttribArray(k),W[k]=0)}function R(B,W,k,Q,F,Z,G){G===!0?i.vertexAttribIPointer(B,W,k,F,Z):i.vertexAttribPointer(B,W,k,Q,F,Z)}function w(B,W,k,Q){y();let F=Q.attributes,Z=k.getAttributes(),G=W.defaultAttributeValues;for(let st in Z){let H=Z[st];if(H.location>=0){let K=F[st];if(K===void 0&&(st==="instanceMatrix"&&B.instanceMatrix&&(K=B.instanceMatrix),st==="instanceColor"&&B.instanceColor&&(K=B.instanceColor)),K!==void 0){let ct=K.normalized,ft=K.itemSize,vt=t.get(K);if(vt===void 0)continue;let tt=vt.buffer,gt=vt.type,Mt=vt.bytesPerElement,wt=gt===i.INT||gt===i.UNSIGNED_INT||K.gpuType===ka;if(K.isInterleavedBufferAttribute){let _t=K.data,Ct=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,It=K.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let rt=0;rt<H.locationSize;rt++)g(H.location+rt,_t.meshPerAttribute);B.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let rt=0;rt<H.locationSize;rt++)p(H.location+rt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let rt=0;rt<H.locationSize;rt++)R(H.location+rt,ft/H.locationSize,gt,ct,Ct*Mt,(It+ft/H.locationSize*rt)*Mt,wt)}else{if(K.isInstancedBufferAttribute){for(let _t=0;_t<H.locationSize;_t++)g(H.location+_t,K.meshPerAttribute);B.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let _t=0;_t<H.locationSize;_t++)p(H.location+_t);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let _t=0;_t<H.locationSize;_t++)R(H.location+_t,ft/H.locationSize,gt,ct,ft*Mt,ft/H.locationSize*_t*Mt,wt)}}else if(G!==void 0){let ct=G[st];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(H.location,ct);break;case 3:i.vertexAttrib3fv(H.location,ct);break;case 4:i.vertexAttrib4fv(H.location,ct);break;default:i.vertexAttrib1fv(H.location,ct)}}}}v()}function C(){N();for(let B in n){let W=n[B];for(let k in W){let Q=W[k];for(let F in Q){let Z=Q[F];for(let G in Z)h(Z[G].object),delete Z[G];delete Q[F]}}delete n[B]}}function b(B){if(n[B.id]===void 0)return;let W=n[B.id];for(let k in W){let Q=W[k];for(let F in Q){let Z=Q[F];for(let G in Z)h(Z[G].object),delete Z[G];delete Q[F]}}delete n[B.id]}function x(B){for(let W in n){let k=n[W];for(let Q in k){let F=k[Q];if(F[B.id]===void 0)continue;let Z=F[B.id];for(let G in Z)h(Z[G].object),delete Z[G];delete F[B.id]}}}function _(B){for(let W in n){let k=n[W],Q=B.isInstancedMesh===!0?B.id:0,F=k[Q];if(F!==void 0){for(let Z in F){let G=F[Z];for(let st in G)h(G[st].object),delete G[st];delete F[Z]}delete k[Q],Object.keys(k).length===0&&delete n[W]}}}function N(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:P,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function Y1(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function J1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==yn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let _=x===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ye&&x!==Ke&&!_&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(jt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:R,maxFragmentUniforms:w,maxSamples:C,samples:b}}function Q1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new je,o=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,y=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,R=v*4,w=g.clippingState||null;c.value=w,w=h(m,u,R,d);for(let C=0;C!==R;++C)w[C]=e[C];g.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){let y=f!==null?f.length:0,p=null;if(y!==0){if(p=c.value,m!==!0||p===null){let g=d+y*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let R=0,w=d;R!==y;++R,w+=4)a.copy(f[R]).applyMatrix4(v,o),a.normal.toArray(p,w),p[w+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var iu=256,$1=3,tm=20,bu=256,_u=16,em=3,nm=new X,im=new Xt,Ss=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ro(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=nm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(im));let p=new ms(n,s,h);return p.position.copy(o),p.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(iu,Eo(t))}_fromTexture(t,e){t.mapping===Qn||t.mapping===di?this._setSize(t.image.length===0?iu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Io(t,!1,!1),n=Math.log2(t)-$1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Io(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sm(),this._integrationMaterial=rm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/_u);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-em)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(bu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=am());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function sm(){return Ms("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bu}u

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
	`)}function rm(){return Ms("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_u}},`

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
	`)}function am(){return Ms("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tm}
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
	`)}function om(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ni||d===cr)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new Ar(m.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",l),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Ni||d===cr,y=d===Qn||d===di;if(m||y){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Ss(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return m&&v&&v.height>0||y&&v&&c(v)?(n===null&&(n=new Ss(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===Ni?u.mapping=Qn:d===cr&&(u.mapping=di),u}function c(u){let d=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&d++;return d===m}function l(u){let d=u.target;d.removeEventListener("dispose",l);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function lm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_n("WebGLRenderer: "+n+" extension not supported."),s}}}function cm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let p in y)t.update(y[p],i.ARRAY_BUFFER)}function f(m){let y=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=y!==null?y.count:p.count-1,R=p.count>=65535?as:rs,w=new R(Math.ceil(v/3)*6,1),C=w.array;if(y!==null){let x=y.array;g=y.version;for(let _=0,N=0;_<v;_+=3){let P=x[_+0],B=x[_+1],W=x[_+2];C[N++]=P,C[N++]=B,C[N++]=B,C[N++]=W,C[N++]=W,C[N++]=P}}else{g=p.version;for(let x=0,_=0;x<v;x+=3){let N=x+0,P=x+1,B=x+2;C[_++]=N,C[_++]=P,C[_++]=P,C[_++]=B,C[_++]=B,C[_++]=N}}w.version=g;let b=r.get(m);b&&t.remove(b),r.set(m,w)}function u(m){let y=r.get(m);if(y){let p=m.index;p!==null&&y.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function hm(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function l(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let y=0;for(let p=0;p<d;p++)y+=u[p];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function um(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function dm(i,t,e){let n=new WeakMap,s=new xe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let N=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],R=0;d===!0&&(R=1),m===!0&&(R=2),y===!0&&(R=3);let w=o.attributes.position.count*R,C=1;w>t.maxTextureSize&&(C=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let b=new Float32Array(w*C*4*f),x=new ks(b,w,C,f);x.type=Ke,x.needsUpdate=!0;let _=R*4;for(let P=0;P<f;P++){let B=p[P],W=g[P],k=v[P],Q=w*C*4*P;for(let F=0;F<B.count;F++){let Z=F*_;d===!0&&(s.fromBufferAttribute(B,F),b[Q+Z+0]=s.x,b[Q+Z+1]=s.y,b[Q+Z+2]=s.z,b[Q+Z+3]=0),m===!0&&(s.fromBufferAttribute(W,F),b[Q+Z+4]=s.x,b[Q+Z+5]=s.y,b[Q+Z+6]=s.z,b[Q+Z+7]=0),y===!0&&(s.fromBufferAttribute(k,F),b[Q+Z+8]=s.x,b[Q+Z+9]=s.y,b[Q+Z+10]=s.z,b[Q+Z+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Et(w,C)},n.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function fm(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var pm={[Cl]:"LINEAR_TONE_MAPPING",[Pl]:"REINHARD_TONE_MAPPING",[Ll]:"CINEON_TONE_MAPPING",[lr]:"ACES_FILMIC_TONE_MAPPING",[Nl]:"AGX_TONE_MAPPING",[Dl]:"NEUTRAL_TONE_MAPPING",[Ul]:"CUSTOM_TONE_MAPPING"};function mm(i,t,e,n,s,r){let a=new tn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new me;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let f=new Ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new te(h,f),d=new ar(-1,1,1,-1,0,1),m=null,y=null,p=!1,g,v=null,R=[],w=!1,C=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),c!==null&&c.setSize(b,x);for(let _=0;_<R.length;_++){let N=R[_];N.setSize&&N.setSize(b,x)}},this.setEffects=function(b){R=b,w=R.length>0&&R[0].isRenderPass===!0;let x=a.width,_=a.height;R.length>0&&o===null&&(o=new tn(x,_,{type:xn,depthBuffer:!1,stencilBuffer:!1}),c=new tn(x,_,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&R.some(P=>P.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&l===null&&(l=new jn(x,_),r===!0&&(l.format=On,l.type=Fi)),a.dispose(),a.depthTexture=N?l:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let P=0;P<R.length;P++){let B=R[P];B.setSize&&B.setSize(x,_),N&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(l)}},this.begin=function(b,x){if(p||b.toneMapping===Fn&&R.length===0)return!1;if(v=x,x!==null){let _=x.width,N=x.height;(a.width!==_||a.height!==N)&&this.setSize(_,N)}return w===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Fn,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=g,p=!0;let x=performance.now(),_=(x-C)/1e3;C=x;let N=a,P=o;for(let B=0;B<R.length;B++){let W=R[B];W.enabled!==!1&&(W.render(b,P,N,_),W.needsSwap!==!1&&(N=P,P=P===o?c:o))}if(m!==b.outputColorSpace||y!==b.toneMapping){m=b.outputColorSpace,y=b.toneMapping,f.defines={},ae.getTransfer(m)===pe&&(f.defines.SRGB_TRANSFER="");let B=pm[y];B&&(f.defines[B]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,b.setRenderTarget(v),b.render(u,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Eu=new Xe,wu=new jn(1,1),Tu=new qs(1),Ru=new ks,Iu=new pa,Cu=new Ws,su=[],ru=[],au=new Float32Array(16),ou=new Float32Array(9),lu=new Float32Array(4);function bs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=su[s];if(r===void 0&&(r=new Float32Array(s),su[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Co(i,t){let e=ru[t];e===void 0&&(e=new Int32Array(t),ru[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function gm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function vm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Le(e,n))return;lu.set(n),i.uniformMatrix2fv(this.addr,!1,lu),Ue(e,n)}}function Sm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Le(e,n))return;ou.set(n),i.uniformMatrix3fv(this.addr,!1,ou),Ue(e,n)}}function Mm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Le(e,n))return;au.set(n),i.uniformMatrix4fv(this.addr,!1,au),Ue(e,n)}}function bm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function Em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function Tm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function Po(i){return i.version===0&&(i.compareFunction=Xl,i.needsUpdate=!0),i}function Pm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Po(wu):r=Eu,e.setTexture2D(t||r,s)}function Lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Iu,s)}function Um(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Po(Tu):r=Cu,e.setTextureCube(t||r,s)}function Nm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ru,s)}function Dm(i){switch(i){case 5126:return gm;case 35664:return xm;case 35665:return ym;case 35666:return Am;case 35674:return vm;case 35675:return Sm;case 35676:return Mm;case 5124:case 35670:return bm;case 35667:case 35671:return _m;case 35668:case 35672:return Em;case 35669:case 35673:return wm;case 5125:return Tm;case 36294:return Rm;case 36295:return Im;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Um;case 36289:case 36303:case 36311:case 36292:return Nm}}function Fm(i,t){i.uniform1fv(this.addr,t)}function Om(i,t){let e=bs(t,this.size,2);i.uniform2fv(this.addr,e)}function Bm(i,t){let e=bs(t,this.size,3);i.uniform3fv(this.addr,e)}function zm(i,t){let e=bs(t,this.size,4);i.uniform4fv(this.addr,e)}function Vm(i,t){let e=bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function km(i,t){let e=bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hm(i,t){let e=bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Gm(i,t){i.uniform1iv(this.addr,t)}function Wm(i,t){i.uniform2iv(this.addr,t)}function qm(i,t){i.uniform3iv(this.addr,t)}function Xm(i,t){i.uniform4iv(this.addr,t)}function Km(i,t){i.uniform1uiv(this.addr,t)}function jm(i,t){i.uniform2uiv(this.addr,t)}function Zm(i,t){i.uniform3uiv(this.addr,t)}function Ym(i,t){i.uniform4uiv(this.addr,t)}function Jm(i,t,e){let n=this.cache,s=t.length,r=Co(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Po(wu):a=Eu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Qm(i,t,e){let n=this.cache,s=t.length,r=Co(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Iu,r[a])}function $m(i,t,e){let n=this.cache,s=t.length,r=Co(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Po(Tu):a=Cu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function t0(i,t,e){let n=this.cache,s=t.length,r=Co(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ru,r[a])}function e0(i){switch(i){case 5126:return Fm;case 35664:return Om;case 35665:return Bm;case 35666:return zm;case 35674:return Vm;case 35675:return km;case 35676:return Hm;case 5124:case 35670:return Gm;case 35667:case 35671:return Wm;case 35668:case 35672:return qm;case 35669:case 35673:return Xm;case 5125:return Km;case 36294:return jm;case 36295:return Zm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return $m;case 36289:case 36303:case 36311:case 36292:return t0}}var rc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dm(e.type)}},ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e0(e.type)}},oc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},nc=/(\w+)(\])?(\[|\.)?/g;function cu(i,t){i.seq.push(t),i.map[t.id]=t}function n0(i,t,e){let n=i.name,s=n.length;for(nc.lastIndex=0;;){let r=nc.exec(n),a=nc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){cu(e,l===void 0?new rc(o,i,t):new ac(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new oc(o),cu(e,f)),e=f}}}var vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);n0(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function hu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var i0=37297,s0=0;function r0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var uu=new $t;function a0(i){ae._getMatrix(uu,ae.workingColorSpace,i);let t=`mat3( ${uu.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Bs:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function du(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+r0(i.getShaderSource(t),o)}else return r}function o0(i,t){let e=a0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l0={[Cl]:"Linear",[Pl]:"Reinhard",[Ll]:"Cineon",[lr]:"ACESFilmic",[Nl]:"AgX",[Dl]:"Neutral",[Ul]:"Custom"};function c0(i,t){let e=l0[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var To=new X;function h0(){ae.getLuminanceCoefficients(To);let i=To.x.toFixed(4),t=To.y.toFixed(4),e=To.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function d0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function f0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function yr(i){return i!==""}function fu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p0=/^[ \t]*#include +<([\w\d./]+)>/gm;function lc(i){return i.replace(p0,m0)}function m0(i,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return lc(e)}var g0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(i){return i.replace(g0,x0)}function x0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var y0={[Pi]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function A0(i){return y0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var v0={[di]:"ENVMAP_MODE_REFRACTION"};function S0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":v0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var M0={[za]:"ENVMAP_BLENDING_MULTIPLY",[Ch]:"ENVMAP_BLENDING_MIX",[Ph]:"ENVMAP_BLENDING_ADD"};function b0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":M0[i.combine]||"ENVMAP_BLENDING_NONE"}function _0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=A0(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=S0(e),f=b0(e),u=u0(e),d=d0(r),m=s.createProgram(),y,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(yr).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(yr).join(`
`),p.length>0&&(p+=`
`)):(y=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),p=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Fn?c0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,o0("linearToOutputTexel",e.outputColorSpace),h0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),a=lc(a),a=fu(a,e),a=pu(a,e),o=lc(o),o=fu(o,e),o=pu(o,e),a=mu(a),o=mu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+y+a,R=g+p+o,w=hu(s,s.VERTEX_SHADER,v),C=hu(s,s.FRAGMENT_SHADER,R);s.attachShader(m,w),s.attachShader(m,C),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(P){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(m)||"",W=s.getShaderInfoLog(w)||"",k=s.getShaderInfoLog(C)||"",Q=B.trim(),F=W.trim(),Z=k.trim(),G=!0,st=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,C);else{let H=du(s,w,"vertex"),K=du(s,C,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Q+`
`+H+`
`+K)}else Q!==""?jt("WebGLProgram: Program Info Log:",Q):(F===""||Z==="")&&(st=!1);st&&(P.diagnostics={runnable:G,programLog:Q,vertexShader:{log:F,prefix:y},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(w),s.deleteShader(C),x=new vs(s,m),_=f0(s,m)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(m,i0)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=C,this}var E0=0,cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hc(t),e.set(t,n)),n}},hc=class{constructor(t){this.id=E0++,this.code=t,this.usedTimes=0}};function w0(i){return i===fi||i===pr||i===mr}function T0(i,t,e,n,s,r){let a=new is,o=new cc,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,_,N,P,B,W){let k=P.fog,Q=B.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||F,Z),st=u[x.type],H=n.precision;x.precision!==null&&(H=n.getMaxPrecision(x.precision),H!==x.precision&&jt("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let K=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ct=K!==void 0?K.length:0,ft=0;Q.morphAttributes.position!==void 0&&(ft=1),Q.morphAttributes.normal!==void 0&&(ft=2),Q.morphAttributes.color!==void 0&&(ft=3);let vt,tt,gt,Mt;if(st){let At=zn[st];vt=At.vertexShader,tt=At.fragmentShader}else{vt=x.vertexShader,tt=x.fragmentShader;let At=o.getVertexShaderStage(x),Ft=o.getFragmentShaderStage(x);o.update(x,At,Ft),gt=At.id,Mt=Ft.id}let wt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Ct=B.isInstancedMesh===!0,It=B.isBatchedMesh===!0,rt=!!x.map,xt=!!x.matcap,et=!!G,j=et&&G.isPMREMTexture===!0,at=!!x.aoMap,lt=!!x.lightMap,ht=!!x.bumpMap&&x.wireframe===!1,dt=!!x.normalMap,Ut=!!x.displacementMap,Rt=!!x.emissiveMap,Ht=!!x.metalnessMap,Gt=!!x.roughnessMap,Yt=x.anisotropy>0,O=x.clearcoat>0,le=x.diffuseRoughness>0,ee=x.dispersion>0,ce=x.retroreflectivity>0,Tt=x.iridescence>0,fe=x.sheen>0,Vt=x.transmission>0,qt=Yt&&!!x.anisotropyMap,I=O&&!!x.clearcoatMap,S=O&&!!x.clearcoatNormalMap,$=O&&!!x.clearcoatRoughnessMap,mt=le&&!!x.diffuseRoughnessMap,pt=Tt&&!!x.iridescenceMap,A=Tt&&!!x.iridescenceThicknessMap,U=fe&&!!x.sheenColorMap,D=fe&&!!x.sheenRoughnessMap,T=!!x.specularMap,L=!!x.specularColorMap,V=!!x.specularIntensityMap,E=Vt&&!!x.transmissionMap,z=Vt&&!!x.thicknessMap,Y=!!x.gradientMap,J=!!x.alphaMap,ut=x.alphaTest>0,bt=!!x.alphaHash,Ot=!!x.extensions,yt=Fn;x.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(yt=i.toneMapping);let Jt=j?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,St={shaderID:st,shaderType:x.type,shaderName:x.name,vertexShader:vt,fragmentShader:tt,defines:x.defines,customVertexShaderID:gt,customFragmentShaderID:Mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:It,batchingColor:It&&B._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&B.instanceColor!==null,instancingMorph:Ct&&B.morphTexture!==null,outputColorSpace:wt===null?i.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:rt,matcap:xt,envMap:et,envMapMode:et&&G.mapping,envMapPMREM:j,envMapMaxLod:j?Jt.length-1:null,envMapSize:j?Jt[0].width:null,aoMap:at,lightMap:lt,bumpMap:ht,normalMap:dt,displacementMap:Ut,emissiveMap:Rt,normalMapObjectSpace:dt&&x.normalMapType===Nh,normalMapTangentSpace:dt&&x.normalMapType===gr,packedNormalMap:dt&&x.normalMapType===gr&&w0(x.normalMap.format),metalnessMap:Ht,roughnessMap:Gt,anisotropy:Yt,anisotropyMap:qt,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:S,clearcoatRoughnessMap:$,diffuseRoughness:le,diffuseRoughnessMap:mt,dispersion:ee,retroreflection:ce,iridescence:Tt,iridescenceMap:pt,iridescenceThicknessMap:A,sheen:fe,sheenColorMap:U,sheenRoughnessMap:D,specularMap:T,specularColorMap:L,specularIntensityMap:V,transmission:Vt,transmissionMap:E,thicknessMap:z,gradientMap:Y,opaque:x.transparent===!1&&x.blending===xs&&x.alphaToCoverage===!1,alphaMap:J,alphaTest:ut,alphaHash:bt,combine:x.combine,mapUv:rt&&d(x.map.channel),aoMapUv:at&&d(x.aoMap.channel),lightMapUv:lt&&d(x.lightMap.channel),bumpMapUv:ht&&d(x.bumpMap.channel),normalMapUv:dt&&d(x.normalMap.channel),displacementMapUv:Ut&&d(x.displacementMap.channel),emissiveMapUv:Rt&&d(x.emissiveMap.channel),metalnessMapUv:Ht&&d(x.metalnessMap.channel),roughnessMapUv:Gt&&d(x.roughnessMap.channel),anisotropyMapUv:qt&&d(x.anisotropyMap.channel),clearcoatMapUv:I&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:A&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:U&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:D&&d(x.sheenRoughnessMap.channel),specularMapUv:T&&d(x.specularMap.channel),specularColorMapUv:L&&d(x.specularColorMap.channel),specularIntensityMapUv:V&&d(x.specularIntensityMap.channel),transmissionMapUv:E&&d(x.transmissionMap.channel),thicknessMapUv:z&&d(x.thicknessMap.channel),alphaMapUv:J&&d(x.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(dt||Yt),vertexNormals:!!Q.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Q.attributes.uv&&(rt||J),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||Q.attributes.normal===void 0&&dt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_t,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:ft,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:rt&&x.map.isVideoTexture===!0&&ae.getTransfer(x.map.colorSpace)===pe,decodeVideoTextureEmissive:Rt&&x.emissiveMap.isVideoTexture===!0&&ae.getTransfer(x.emissiveMap.colorSpace)===pe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Be,flipSided:x.side===Oe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ot&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&x.extensions.multiDraw===!0||It)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return St.vertexUv1s=c.has(1),St.vertexUv2s=c.has(2),St.vertexUv3s=c.has(3),c.clear(),St}function y(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)_.push(N),_.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(p(_,x),g(_,x)),_.push(x.customProgramCacheKey),_.join()}function p(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapPMREM),x.push(_.envMapMaxLod),x.push(_.envMapSize),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.diffuseRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.numSunLights),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numSunLightShadows),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbeGrids),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function g(x,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let _=u[x.type],N;if(_){let P=zn[_];N=Jh.clone(P.uniforms)}else N=x.uniforms;return N}function R(x,_){let N=h.get(_);return N!==void 0?++N.usedTimes:(N=new _0(i,_,x,s),l.push(N),h.set(_,N)),N}function w(x){if(--x.usedTimes===0){let _=l.indexOf(x);l[_]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:R,releaseProgram:w,releaseShaderCache:C,programs:l,dispose:b}}function R0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function I0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function xu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,y,p,g){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:g},i[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=m,v.materialVariant=a(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=p,v.group=g),t++,v}function c(u,d,m,y,p,g,v){v.reversedDepth===!0&&(p=-p);let R=o(u,d,m,y,p,g);m.transmission>0?n.push(R):m.transparent===!0?s.push(R):e.push(R)}function l(u,d,m,y,p,g){let v=o(u,d,m,y,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||I0),n.length>1&&n.sort(d||xu),s.length>1&&s.sort(d||xu)}function f(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function C0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new yu,i.set(n,[a])):s>=r.length?(a=new yu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function P0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new Xt};break;case"SpotLight":e={position:new X,direction:new X,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function L0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var U0=0;function N0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function D0(i){let t=new P0,e=L0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new oe,a=new oe;function o(l){let h=0,f=0,u=0,d=0,m=0,y=0,p=0,g=0,v=0,R=0,w=0,C=0,b=0,x=0,_=0,N=0;l.sort(N0);for(let B=0,W=l.length;B<W;B++){let k=l[B],Q=k.color,F=k.intensity,Z=k.distance,G=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===fi?G=k.shadow.map.texture:G=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=Q.r*F,f+=Q.g*F,u+=Q.b*F;else if(k.isSunLight){let st=t.get(k);if(st.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let H=k.shadow,K=e.get(k);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[m]=K,n.sunShadowMap[m]=G;let ct=H.getViewportCount();for(let ft=0;ft<ct;ft++)n.sunShadowMatrix[y+ft]=H.getMatrix(ft),n.sunShadowCascade[y+ft]=H._cascadeData[ft];y+=ct,m++}n.sun[d]=st,d++}else if(k.isDirectionalLight){let st=t.get(k);if(st.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let H=k.shadow,K=e.get(k);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=k.shadow.matrix,C++}n.directional[p]=st,p++}else if(k.isSpotLight){let st=t.get(k);st.position.setFromMatrixPosition(k.matrixWorld),st.color.copy(Q).multiplyScalar(F),st.distance=Z,st.coneCos=Math.cos(k.angle),st.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),st.decay=k.decay,n.spot[v]=st;let H=k.shadow;if(k.map&&(n.spotLightMap[_]=k.map,_++,H.updateMatrices(k),k.castShadow&&N++),n.spotLightMatrix[v]=H.matrix,k.castShadow){let K=e.get(k);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=G,x++}v++}else if(k.isRectAreaLight){let st=t.get(k);st.color.copy(Q).multiplyScalar(F),st.halfWidth.set(k.width*.5,0,0),st.halfHeight.set(0,k.height*.5,0),n.rectArea[R]=st,R++}else if(k.isPointLight){let st=t.get(k);if(st.color.copy(k.color).multiplyScalar(k.intensity),st.distance=k.distance,st.decay=k.decay,k.castShadow){let H=k.shadow,K=e.get(k);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,K.shadowCameraNear=H.camera.near,K.shadowCameraFar=H.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=k.shadow.matrix,b++}n.point[g]=st,g++}else if(k.isHemisphereLight){let st=t.get(k);st.skyColor.copy(k.color).multiplyScalar(F),st.groundColor.copy(k.groundColor).multiplyScalar(F),n.hemi[w]=st,w++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.sunLength!==d||P.directionalLength!==p||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==R||P.hemiLength!==w||P.numSunShadows!==m||P.numDirectionalShadows!==C||P.numPointShadows!==b||P.numSpotShadows!==x||P.numSpotMaps!==_)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=R,n.point.length=g,n.hemi.length=w,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+_-N,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=N,P.sunLength=d,P.directionalLength=p,P.pointLength=g,P.spotLength=v,P.rectAreaLength=R,P.hemiLength=w,P.numSunShadows=m,P.numDirectionalShadows=C,P.numPointShadows=b,P.numSpotShadows=x,P.numSpotMaps=_,n.version=U0++)}function c(l,h){let f=0,u=0,d=0,m=0,y=0,p=0,g=h.matrixWorldInverse;for(let v=0,R=l.length;v<R;v++){let w=l[v];if(w.isSunLight){let C=n.sun[f];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(g),f++}else if(w.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),u++}else if(w.isSpotLight){let C=n.spot[m];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),m++}else if(w.isRectAreaLight){let C=n.rectArea[y];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(w.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:o,setupView:c,state:n}}function Au(i){let t=new D0(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function F0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Au(i),t.set(s,[o])):r>=a.length?(o=new Au(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var O0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B0=`uniform sampler2D shadow_pass;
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
}`,z0=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],V0=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],vu=new oe,xr=new X,ic=new X;function k0(i,t,e){let n=new ai,s=new Et,r=new Et,a=new xe,o=new wa,c=new Ta,l={},h=e.maxTextureSize,f={[ui]:Oe,[Oe]:ui,[Be]:Be},u=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:O0,fragmentShader:B0}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new me;m.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new te(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pi;let g=this.type;this.render=function(b,x,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===uh&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pi);let N=i.getRenderTarget(),P=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Li),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let k=g!==this.type;k&&x.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(F=>F.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,F=b.length;Q<F;Q++){let Z=b[Q],G=Z.shadow;if(G===void 0){jt("WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let st=G.getFrameExtents();s.multiply(st),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,G.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=H,G.map===null||k===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===gs){if(Z.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new tn(s.x,s.y,{format:fi,type:xn,minFilter:qe,magFilter:qe,generateMipmaps:!1}),G.map.texture.name=Z.name+".shadowMap",G.map.depthTexture=new jn(s.x,s.y,Ke),G.map.depthTexture.name=Z.name+".shadowMapDepth",G.map.depthTexture.format=wn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Me,G.map.depthTexture.magFilter=Me}else Z.isPointLight?(G.map=new Ar(s.x),G.map.depthTexture=new qs(s.x,gn)):(G.map=new tn(s.x,s.y),G.map.depthTexture=new jn(s.x,s.y,gn)),G.map.depthTexture.name=Z.name+".shadowMap",G.map.depthTexture.format=wn,this.type===Pi?(G.map.depthTexture.compareFunction=H?ql:Wl,G.map.depthTexture.minFilter=qe,G.map.depthTexture.magFilter=qe):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Me,G.map.depthTexture.magFilter=Me);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Z.isPointLight!==!0&&G.updateMatrices(Z,_);let ct=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:_.layers;for(let ft=0;ft<K;ft++){let vt=G.getCamera(ft);if(Z.isPointLight){let tt=G.camera,gt=G.matrix,Mt=Z.distance||tt.far;Mt!==tt.far&&(tt.far=Mt,tt.updateProjectionMatrix()),xr.setFromMatrixPosition(Z.matrixWorld),tt.position.copy(xr),ic.copy(tt.position),ic.add(z0[ft]),tt.up.copy(V0[ft]),tt.lookAt(ic),tt.updateMatrixWorld(),gt.makeTranslation(-xr.x,-xr.y,-xr.z),vu.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),G._frustum.setFromProjectionMatrix(vu,tt.coordinateSystem,tt.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(G.map),i.clear());let tt=G.getViewport(ft);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),W.viewport(a)}n=G.getFrustum(ft),w(x,_,vt,Z,ct,this.type)}G.isPointLightShadow!==!0&&this.type===gs&&v(G,_),G.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(N,P,B)};function v(b,x){let _=t.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new tn(s.x,s.y,{format:fi,type:xn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,_,u,y,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,_,d,y,null)}function R(b,x,_,N){let P=null,B=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(B!==void 0)P=B;else if(P=_.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let W=P.uuid,k=x.uuid,Q=l[W];Q===void 0&&(Q={},l[W]=Q);let F=Q[k];F===void 0&&(F=P.clone(),Q[k]=F,x.addEventListener("dispose",C)),P=F}if(P.visible=x.visible,P.wireframe=x.wireframe,N===gs?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:f[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,_.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let W=i.properties.get(P);W.light=_}return P}function w(b,x,_,N,P,B){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&B===gs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);let Q=t.update(b),F=b.material;if(Array.isArray(F)){let Z=Q.groups;for(let G=0,st=Z.length;G<st;G++){let H=Z[G],K=F[H.materialIndex];if(K&&K.visible){let ct=R(b,K,N,B);b.onBeforeShadow(i,b,x,_,Q,ct,H),i.renderBufferDirect(_,null,Q,ct,b,H),b.onAfterShadow(i,b,x,_,Q,ct,H)}}}else if(F.visible){let Z=R(b,F,N,B);b.onBeforeShadow(i,b,x,_,Q,Z,null),i.renderBufferDirect(_,null,Q,Z,b,null),b.onAfterShadow(i,b,x,_,Q,Z,null)}}let k=b.children;for(let Q=0,F=k.length;Q<F;Q++)w(k[Q],x,_,N,P,B)}function C(b){b.target.removeEventListener("dispose",C);for(let _ in l){let N=l[_],P=b.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function H0(i,t){function e(){let E=!1,z=new xe,Y=null,J=new xe(0,0,0,0);return{setMask:function(ut){Y!==ut&&!E&&(i.colorMask(ut,ut,ut,ut),Y=ut)},setLocked:function(ut){E=ut},setClear:function(ut,bt,Ot,yt,Jt){Jt===!0&&(ut*=yt,bt*=yt,Ot*=yt),z.set(ut,bt,Ot,yt),J.equals(z)===!1&&(i.clearColor(ut,bt,Ot,yt),J.copy(z))},reset:function(){E=!1,Y=null,J.set(-1,0,0,0)}}}function n(){let E=!1,z=!1,Y=null,J=null,ut=null;return{setReversed:function(bt){if(z!==bt){let Ot=t.get("EXT_clip_control");bt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),z=bt;let yt=ut;ut=null,this.setClear(yt)}},getReversed:function(){return z},setTest:function(bt){bt?_t(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(bt){Y!==bt&&!E&&(i.depthMask(bt),Y=bt)},setFunc:function(bt){if(z&&(bt=qh[bt]),J!==bt){switch(bt){case na:i.depthFunc(i.NEVER);break;case ia:i.depthFunc(i.ALWAYS);break;case sa:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case ra:i.depthFunc(i.EQUAL);break;case aa:i.depthFunc(i.GEQUAL);break;case oa:i.depthFunc(i.GREATER);break;case la:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=bt}},setLocked:function(bt){E=bt},setClear:function(bt){ut!==bt&&(ut=bt,z&&(bt=1-bt),i.clearDepth(bt))},reset:function(){E=!1,Y=null,J=null,ut=null,z=!1}}}function s(){let E=!1,z=null,Y=null,J=null,ut=null,bt=null,Ot=null,yt=null,Jt=null;return{setTest:function(St){E||(St?_t(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(St){z!==St&&!E&&(i.stencilMask(St),z=St)},setFunc:function(St,At,Ft){(Y!==St||J!==At||ut!==Ft)&&(i.stencilFunc(St,At,Ft),Y=St,J=At,ut=Ft)},setOp:function(St,At,Ft){(bt!==St||Ot!==At||yt!==Ft)&&(i.stencilOp(St,At,Ft),bt=St,Ot=At,yt=Ft)},setLocked:function(St){E=St},setClear:function(St){Jt!==St&&(i.clearStencil(St),Jt=St)},reset:function(){E=!1,z=null,Y=null,J=null,ut=null,bt=null,Ot=null,yt=null,Jt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],y=null,p=!1,g=null,v=null,R=null,w=null,C=null,b=null,x=null,_=new Xt(0,0,0),N=0,P=!1,B=null,W=null,k=null,Q=null,F=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,st=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=st>=1):H.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=st>=2);let K=null,ct={},ft=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),tt=new xe().fromArray(ft),gt=new xe().fromArray(vt);function Mt(E,z,Y,J){let ut=new Uint8Array(4),bt=i.createTexture();i.bindTexture(E,bt),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<Y;Ot++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(z,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(z+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return bt}let wt={};wt[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc($i),dt(!1),Ut(El),_t(i.CULL_FACE),lt(Li);function _t(E){h[E]!==!0&&(i.enable(E),h[E]=!0)}function Ct(E){h[E]!==!1&&(i.disable(E),h[E]=!1)}function It(E,z){return E===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===z&&u[i.READ_FRAMEBUFFER]===z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,z),u[i.DRAW_FRAMEBUFFER]=z,u[i.READ_FRAMEBUFFER]=z,!0):u[E]===z?!1:(i.bindFramebuffer(E,z),u[E]=z,!0)}function rt(E){return E===i.FRAMEBUFFER&&(E=i.DRAW_FRAMEBUFFER),u[E]||null}function xt(E,z){let Y=m,J=!1;if(E){Y=d.get(z),Y===void 0&&(Y=[],d.set(z,Y));let ut=E.textures;if(Y.length!==ut.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Ot=ut.length;bt<Ot;bt++)Y[bt]=i.COLOR_ATTACHMENT0+bt;Y.length=ut.length,J=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,J=!0);J&&i.drawBuffers(Y)}function et(E){return y!==E?(i.useProgram(E),y=E,!0):!1}let j={[Ui]:i.FUNC_ADD,[fh]:i.FUNC_SUBTRACT,[ph]:i.FUNC_REVERSE_SUBTRACT};j[mh]=i.MIN,j[gh]=i.MAX;let at={[xh]:i.ZERO,[yh]:i.ONE,[Ah]:i.SRC_COLOR,[Rl]:i.SRC_ALPHA,[Eh]:i.SRC_ALPHA_SATURATE,[bh]:i.DST_COLOR,[Sh]:i.DST_ALPHA,[vh]:i.ONE_MINUS_SRC_COLOR,[Il]:i.ONE_MINUS_SRC_ALPHA,[_h]:i.ONE_MINUS_DST_COLOR,[Mh]:i.ONE_MINUS_DST_ALPHA,[wh]:i.CONSTANT_COLOR,[Th]:i.ONE_MINUS_CONSTANT_COLOR,[Rh]:i.CONSTANT_ALPHA,[Ih]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(E,z,Y,J,ut,bt,Ot,yt,Jt,St){if(E===Li){p===!0&&(Ct(i.BLEND),p=!1);return}if(p===!1&&(_t(i.BLEND),p=!0),E!==dh){if(E!==g||St!==P){if((v!==Ui||C!==Ui)&&(i.blendEquation(i.FUNC_ADD),v=Ui,C=Ui),St)switch(E){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFunc(i.ONE,i.ONE);break;case wl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",E);break}else switch(E){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wl:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",E);break}R=null,w=null,b=null,x=null,_.set(0,0,0),N=0,g=E,P=St}return}ut=ut||z,bt=bt||Y,Ot=Ot||J,(z!==v||ut!==C)&&(i.blendEquationSeparate(j[z],j[ut]),v=z,C=ut),(Y!==R||J!==w||bt!==b||Ot!==x)&&(i.blendFuncSeparate(at[Y],at[J],at[bt],at[Ot]),R=Y,w=J,b=bt,x=Ot),(yt.equals(_)===!1||Jt!==N)&&(i.blendColor(yt.r,yt.g,yt.b,Jt),_.copy(yt),N=Jt),g=E,P=!1}function ht(E,z){E.side===Be?Ct(i.CULL_FACE):_t(i.CULL_FACE);let Y=E.side===Oe;z&&(Y=!Y),dt(Y),E.blending===xs&&E.transparent===!1?lt(Li):lt(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let J=E.stencilWrite;o.setTest(J),J&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Ht(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(E){B!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),B=E)}function Ut(E){E!==ch?(_t(i.CULL_FACE),E!==W&&(E===El?i.cullFace(i.BACK):E===hh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),W=E}function Rt(E){E!==k&&(G&&i.lineWidth(E),k=E)}function Ht(E,z,Y){E?(_t(i.POLYGON_OFFSET_FILL),(Q!==z||F!==Y)&&(Q=z,F=Y,a.getReversed()&&(z=-z,Y=-Y),i.polygonOffset(z,Y))):Ct(i.POLYGON_OFFSET_FILL)}function Gt(E){E?_t(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function Yt(E){E===void 0&&(E=i.TEXTURE0+Z-1),K!==E&&(i.activeTexture(E),K=E)}function O(E,z,Y){Y===void 0&&(K===null?Y=i.TEXTURE0+Z-1:Y=K);let J=ct[Y];J===void 0&&(J={type:void 0,texture:void 0},ct[Y]=J),(J.type!==E||J.texture!==z)&&(K!==Y&&(i.activeTexture(Y),K=Y),i.bindTexture(E,z||wt[E]),J.type=E,J.texture=z)}function le(){let E=ct[K];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function ee(){try{i.compressedTexImage2D(...arguments)}catch(E){Kt("WebGLState:",E)}}function ce(){try{i.compressedTexImage3D(...arguments)}catch(E){Kt("WebGLState:",E)}}function Tt(){try{i.texSubImage2D(...arguments)}catch(E){Kt("WebGLState:",E)}}function fe(){try{i.texSubImage3D(...arguments)}catch(E){Kt("WebGLState:",E)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(E){Kt("WebGLState:",E)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(E){Kt("WebGLState:",E)}}function I(){try{i.texStorage2D(...arguments)}catch(E){Kt("WebGLState:",E)}}function S(){try{i.texStorage3D(...arguments)}catch(E){Kt("WebGLState:",E)}}function $(){try{i.texImage2D(...arguments)}catch(E){Kt("WebGLState:",E)}}function mt(){try{i.texImage3D(...arguments)}catch(E){Kt("WebGLState:",E)}}function pt(E){return f[E]!==void 0?f[E]:i.getParameter(E)}function A(E,z){f[E]!==z&&(i.pixelStorei(E,z),f[E]=z)}function U(E){tt.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),tt.copy(E))}function D(E){gt.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),gt.copy(E))}function T(E,z){let Y=l.get(z);Y===void 0&&(Y=new WeakMap,l.set(z,Y));let J=Y.get(E);J===void 0&&(J=i.getUniformBlockIndex(z,E.name),i.uniformBlockBinding(z,J,J),Y.set(E,J))}function L(E,z,Y){let ut=l.get(z).get(E);c[ut]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,ut,Y),c[ut]=Y)}function V(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,ct={},u={},c={},d=new WeakMap,m=[],y=null,p=!1,g=null,v=null,R=null,w=null,C=null,b=null,x=null,_=new Xt(0,0,0),N=0,P=!1,B=null,W=null,k=null,Q=null,F=null,tt.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Ct,bindFramebuffer:It,getBoundFramebuffer:rt,drawBuffers:xt,useProgram:et,setBlending:lt,setMaterial:ht,setFlipSided:dt,setCullFace:Ut,setLineWidth:Rt,setPolygonOffset:Ht,setScissorTest:Gt,activeTexture:Yt,bindTexture:O,unbindTexture:le,compressedTexImage2D:ee,compressedTexImage3D:ce,texImage2D:$,texImage3D:mt,pixelStorei:A,getParameter:pt,updateUBOMapping:T,uniformBlockBinding:L,texStorage2D:I,texStorage3D:S,texSubImage2D:Tt,texSubImage3D:fe,compressedTexSubImage2D:Vt,compressedTexSubImage3D:qt,scissor:U,viewport:D,reset:V}}function G0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Et,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,y=new FinalizationRegistry(I=>m.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return p?new OffscreenCanvas(I,S):zs("canvas")}function v(I,S,$){let mt=1,pt=qt(I);if((pt.width>$||pt.height>$)&&(mt=$/Math.max(pt.width,pt.height)),mt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let A=Math.floor(mt*pt.width),U=Math.floor(mt*pt.height);u===void 0&&(u=g(A,U));let D=S?g(A,U):u;return D.width=A,D.height=U,D.getContext("2d").drawImage(I,0,0,A,U),jt("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+A+"x"+U+")."),D}else return"data"in I&&jt("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),I;return I}function R(I){return I.type===Ke&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function w(I){i.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,S,$,mt,pt,A=!1){if(I!==null){if(i[I]!==void 0)return i[I];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let U;mt&&(U=t.get("EXT_texture_norm16"),U||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let D=S;if(S===i.RED&&($===i.FLOAT&&(D=i.R32F),$===i.HALF_FLOAT&&(D=i.R16F),$===i.UNSIGNED_BYTE&&(D=i.R8),$===i.UNSIGNED_SHORT&&U&&(D=U.R16_EXT),$===i.SHORT&&U&&(D=U.R16_SNORM_EXT)),S===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(D=i.R8UI),$===i.UNSIGNED_SHORT&&(D=i.R16UI),$===i.UNSIGNED_INT&&(D=i.R32UI),$===i.BYTE&&(D=i.R8I),$===i.SHORT&&(D=i.R16I),$===i.INT&&(D=i.R32I)),S===i.RG&&($===i.FLOAT&&(D=i.RG32F),$===i.HALF_FLOAT&&(D=i.RG16F),$===i.UNSIGNED_BYTE&&(D=i.RG8),$===i.UNSIGNED_SHORT&&U&&(D=U.RG16_EXT),$===i.SHORT&&U&&(D=U.RG16_SNORM_EXT)),S===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(D=i.RG8UI),$===i.UNSIGNED_SHORT&&(D=i.RG16UI),$===i.UNSIGNED_INT&&(D=i.RG32UI),$===i.BYTE&&(D=i.RG8I),$===i.SHORT&&(D=i.RG16I),$===i.INT&&(D=i.RG32I)),S===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(D=i.RGB8UI),$===i.UNSIGNED_SHORT&&(D=i.RGB16UI),$===i.UNSIGNED_INT&&(D=i.RGB32UI),$===i.BYTE&&(D=i.RGB8I),$===i.SHORT&&(D=i.RGB16I),$===i.INT&&(D=i.RGB32I)),S===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(D=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(D=i.RGBA16UI),$===i.UNSIGNED_INT&&(D=i.RGBA32UI),$===i.BYTE&&(D=i.RGBA8I),$===i.SHORT&&(D=i.RGBA16I),$===i.INT&&(D=i.RGBA32I)),S===i.RGB&&($===i.UNSIGNED_SHORT&&U&&(D=U.RGB16_EXT),$===i.SHORT&&U&&(D=U.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(D=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(D=i.R11F_G11F_B10F)),S===i.RGBA){let T=A?Bs:ae.getTransfer(pt);$===i.FLOAT&&(D=i.RGBA32F),$===i.HALF_FLOAT&&(D=i.RGBA16F),$===i.UNSIGNED_BYTE&&(D=T===pe?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&U&&(D=U.RGBA16_EXT),$===i.SHORT&&U&&(D=U.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(D=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(D=i.RGB5_A1)}return(D===i.R16F||D===i.R32F||D===i.RG16F||D===i.RG32F||D===i.RGBA16F||D===i.RGBA32F)&&t.get("EXT_color_buffer_float"),D}function x(I,S){let $;return I?S===null||S===gn||S===Fi?$=i.DEPTH24_STENCIL8:S===Ke?$=i.DEPTH32F_STENCIL8:S===ys&&($=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===gn||S===Fi?$=i.DEPTH_COMPONENT24:S===Ke?$=i.DEPTH_COMPONENT32F:S===ys&&($=i.DEPTH_COMPONENT16),$}function _(I,S){return R(I)===!0||I.isFramebufferTexture&&I.minFilter!==Me&&I.minFilter!==qe?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function N(I){let S=new WeakRef(I);n.get(I).__ref=S,m.add(S),y.register(I,S,S)}function P(I){let S=n.get(I).__ref;S!==void 0&&(m.delete(S),y.unregister(S))}function B(I){k(I.target)}function W(I){Q(I.target)}function k(I){I.removeEventListener("dispose",B),P(I),Z(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function Q(I){I.removeEventListener("dispose",W),P(I),st(I)}function F(){for(let I of m){let S=I.deref();S!==void 0&&(S.isRenderTarget===!0?Q(S):k(S))}m.clear(),f.clear()}function Z(I){let S=n.get(I);if(S.__webglInit===void 0)return;let $=I.source,mt=d.get($);if(mt){let pt=mt[S.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&G(I),Object.keys(mt).length===0&&d.delete($)}n.remove(I)}function G(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let $=I.source,mt=d.get($);delete mt[S.__cacheKey],a.memory.textures--}function st(I){let S=n.get(I);S.__depthDisposeCallback&&S.__depthDisposeCallback();let $=I.depthTexture;if($&&$.renderTarget===I&&k($),I.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(S.__webglFramebuffer[pt]))for(let A=0;A<S.__webglFramebuffer[pt].length;A++)i.deleteFramebuffer(S.__webglFramebuffer[pt][A]);else i.deleteFramebuffer(S.__webglFramebuffer[pt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[pt])}else{if(Array.isArray(S.__webglFramebuffer))for(let pt=0;pt<S.__webglFramebuffer.length;pt++)i.deleteFramebuffer(S.__webglFramebuffer[pt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let pt=0;pt<S.__webglColorRenderbuffer.length;pt++)S.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[pt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let mt=I.textures;for(let pt=0,A=mt.length;pt<A;pt++){let U=n.get(mt[pt]);U.__webglTexture&&(i.deleteTexture(U.__webglTexture),a.memory.textures--),n.remove(mt[pt])}n.remove(I)}let H=0;function K(){H=0}function ct(){return H}function ft(I){H=I}function vt(){let I=H;return I>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,I}function tt(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.mipmapsAutoUpdate),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function gt(I,S){let $=n.get(I);if(I.isVideoTexture&&fe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&$.__version!==I.version){let mt=I.image;if(mt===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt($,I,S);return}}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+S)}function Mt(I,S){let $=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){lt($,I,S);return}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+S)}function wt(I,S){let $=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){lt($,I,S);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+S)}function _t(I,S){let $=n.get(I);if(I.version>0&&$.__version!==I.version){ht($,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+S)}let Ct={[ca]:i.REPEAT,[bn]:i.CLAMP_TO_EDGE,[ha]:i.MIRRORED_REPEAT},It={[Me]:i.NEAREST,[Va]:i.NEAREST_MIPMAP_NEAREST,[Ol]:i.NEAREST_MIPMAP_LINEAR,[qe]:i.LINEAR,[Lh]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},rt={[Fh]:i.NEVER,[Xl]:i.ALWAYS,[Oh]:i.LESS,[Wl]:i.LEQUAL,[Bh]:i.EQUAL,[ql]:i.GEQUAL,[zh]:i.GREATER,[Vh]:i.NOTEQUAL};function xt(I,S){let $=S.magFilter,mt=S.minFilter;if(S.type===Ke&&S.format!==wn&&S.format!==On&&t.has("OES_texture_float_linear")===!1&&(($!==Me||mt!==Me&&mt!==Va)&&_n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Me,mt=mt!==Me&&mt!==qe&&S.mipmaps.length>0?Va:Me),i.texParameteri(I,i.TEXTURE_WRAP_S,Ct[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ct[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ct[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,It[$]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,It[mt]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,rt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Me||S.minFilter!==Ol&&S.minFilter!==Di||S.type===Ke&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let pt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function et(I,S){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",B),N(S));let mt=S.source,pt=d.get(mt);pt===void 0&&(pt={},d.set(mt,pt));let A=tt(S);if(A!==I.__cacheKey){pt[A]===void 0&&(pt[A]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),pt[A].usedTimes++;let U=pt[I.__cacheKey];U!==void 0&&(pt[I.__cacheKey].usedTimes--,U.usedTimes===0&&G(S)),I.__cacheKey=A,I.__webglTexture=pt[A].texture}return $}function j(I,S,$){return Math.floor(Math.floor(I/$)/S)}function at(I,S,$,mt){let A=I.updateRanges;if(A.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,$,mt,S.data);else{A.sort((V,E)=>V.start-E.start);let U=0;for(let V=1;V<A.length;V++){let E=A[U],z=A[V],Y=E.start+E.count,J=j(z.start,S.width,4),ut=j(E.start,S.width,4);z.start<=Y+1&&J===ut&&j(z.start+z.count-1,S.width,4)===J?E.count=Math.max(E.count,z.start+z.count-E.start):(++U,A[U]=z)}A.length=U+1;let D=e.getParameter(i.UNPACK_ROW_LENGTH),T=e.getParameter(i.UNPACK_SKIP_PIXELS),L=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let V=0,E=A.length;V<E;V++){let z=A[V],Y=Math.floor(z.start/4),J=Math.ceil(z.count/4),ut=Y%S.width,bt=Math.floor(Y/S.width),Ot=J,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,ut,bt,Ot,yt,$,mt,S.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,D),e.pixelStorei(i.UNPACK_SKIP_PIXELS,T),e.pixelStorei(i.UNPACK_SKIP_ROWS,L)}}function lt(I,S,$){let mt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(mt=i.TEXTURE_3D);let pt=et(I,S),A=S.source;e.bindTexture(mt,I.__webglTexture,i.TEXTURE0+$);let U=n.get(A);if(A.version!==U.__version||pt===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let yt=ae.getPrimaries(ae.workingColorSpace),Jt=S.colorSpace===$n?null:ae.getPrimaries(S.colorSpace),St=S.colorSpace===$n||yt===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let T=v(S.image,!1,s.maxTextureSize);T=Vt(S,T);let L=r.convert(S.format,S.colorSpace),V=r.convert(S.type),E=b(S.internalFormat,L,V,S.normalized,S.colorSpace,S.isVideoTexture);xt(mt,S);let z,Y=S.mipmaps,J=S.isVideoTexture!==!0,ut=U.__version===void 0||pt===!0,bt=A.dataReady,Ot=_(S,T);if(S.isDepthTexture)E=x(S.format===On,S.type),ut&&(J?e.texStorage2D(i.TEXTURE_2D,1,E,T.width,T.height):e.texImage2D(i.TEXTURE_2D,0,E,T.width,T.height,0,L,V,null));else if(S.isDataTexture)if(Y.length>0){J&&ut&&e.texStorage2D(i.TEXTURE_2D,Ot,E,Y[0].width,Y[0].height);for(let yt=0,Jt=Y.length;yt<Jt;yt++)z=Y[yt],J?bt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,z.width,z.height,L,V,z.data):e.texImage2D(i.TEXTURE_2D,yt,E,z.width,z.height,0,L,V,z.data);S.generateMipmaps=!1}else J?(ut&&e.texStorage2D(i.TEXTURE_2D,Ot,E,T.width,T.height),bt&&at(S,T,L,V)):e.texImage2D(i.TEXTURE_2D,0,E,T.width,T.height,0,L,V,T.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){J&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,E,Y[0].width,Y[0].height,T.depth);for(let yt=0,Jt=Y.length;yt<Jt;yt++)if(z=Y[yt],S.format!==yn)if(L!==null)if(J){if(bt)if(S.layerUpdates.size>0){let St=ec(z.width,z.height,S.format,S.type);for(let At of S.layerUpdates){let Ft=z.data.subarray(At*St/z.data.BYTES_PER_ELEMENT,(At+1)*St/z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,At,z.width,z.height,1,L,Ft)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,z.width,z.height,T.depth,L,z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,E,z.width,z.height,T.depth,0,z.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,z.width,z.height,T.depth,L,V,z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,E,z.width,z.height,T.depth,0,L,V,z.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{J&&ut&&e.texStorage2D(i.TEXTURE_2D,Ot,E,Y[0].width,Y[0].height);for(let yt=0,Jt=Y.length;yt<Jt;yt++)z=Y[yt],S.format!==yn?L!==null?J?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,z.width,z.height,L,z.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,E,z.width,z.height,0,z.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?bt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,z.width,z.height,L,V,z.data):e.texImage2D(i.TEXTURE_2D,yt,E,z.width,z.height,0,L,V,z.data)}else if(S.isDataArrayTexture)if(J){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,E,T.width,T.height,T.depth),bt)if(S.layerUpdates.size>0){let yt=ec(T.width,T.height,S.format,S.type);for(let Jt of S.layerUpdates){let St=T.data.subarray(Jt*yt/T.data.BYTES_PER_ELEMENT,(Jt+1)*yt/T.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,T.width,T.height,1,L,V,St)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,T.width,T.height,T.depth,L,V,T.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,E,T.width,T.height,T.depth,0,L,V,T.data);else if(S.isData3DTexture)J?(ut&&e.texStorage3D(i.TEXTURE_3D,Ot,E,T.width,T.height,T.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,T.width,T.height,T.depth,L,V,T.data)):e.texImage3D(i.TEXTURE_3D,0,E,T.width,T.height,T.depth,0,L,V,T.data);else if(S.isFramebufferTexture){if(ut)if(J)e.texStorage2D(i.TEXTURE_2D,Ot,E,T.width,T.height);else{let yt=T.width,Jt=T.height;for(let St=0;St<Ot;St++)e.texImage2D(i.TEXTURE_2D,St,E,yt,Jt,0,L,V,null),yt>>=1,Jt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let yt=i.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),T.hasAttribute("drawable")||T.setAttribute("drawable",""),T.parentNode!==yt){yt.appendChild(T),f.add(S),yt.onpaint=Ft=>{let he=Ft.changedElements;for(let we of f)he.includes(we.image)&&(we.needsUpdate=!0)},yt.requestPaint();return}let Jt;try{Jt=yt.getElementImageDefaultSize(T)}catch(Ft){if(Ft.name!=="InvalidStateError")throw Ft;yt.requestPaint();return}let St=Math.ceil(Jt.width),At=Math.ceil(Jt.height);if(St===0||At===0)return;(ut||I.__width!==St||I.__height!==At)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,St,At,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=St,I.__height=At),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,T,{width:St,height:At}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Y.length>0){if(J&&ut){let yt=qt(Y[0]);e.texStorage2D(i.TEXTURE_2D,Ot,E,yt.width,yt.height)}for(let yt=0,Jt=Y.length;yt<Jt;yt++)z=Y[yt],J?bt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,L,V,z):e.texImage2D(i.TEXTURE_2D,yt,E,L,V,z);S.generateMipmaps=!1}else if(J){if(ut){let yt=qt(T);e.texStorage2D(i.TEXTURE_2D,Ot,E,yt.width,yt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,L,V,T)}else e.texImage2D(i.TEXTURE_2D,0,E,L,V,T);R(S)&&S.mipmapsAutoUpdate===!0&&w(mt),U.__version=A.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ht(I,S,$){if(S.image.length!==6)return;let mt=et(I,S),pt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+$);let A=n.get(pt);if(pt.version!==A.__version||mt===!0){e.activeTexture(i.TEXTURE0+$);let U=ae.getPrimaries(ae.workingColorSpace),D=S.colorSpace===$n?null:ae.getPrimaries(S.colorSpace),T=S.colorSpace===$n||U===D?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,T);let L=S.isCompressedTexture||S.image[0].isCompressedTexture,V=S.image[0]&&S.image[0].isDataTexture,E=[];for(let At=0;At<6;At++)!L&&!V?E[At]=v(S.image[At],!0,s.maxCubemapSize):E[At]=V?S.image[At].image:S.image[At],E[At]=Vt(S,E[At]);let z=E[0],Y=r.convert(S.format,S.colorSpace),J=r.convert(S.type),ut=b(S.internalFormat,Y,J,S.normalized,S.colorSpace),bt=S.isVideoTexture!==!0,Ot=A.__version===void 0||mt===!0,yt=pt.dataReady,Jt=_(S,z);xt(i.TEXTURE_CUBE_MAP,S);let St;if(S.isDepthTexture){if(ut=x(S.format===On,S.type),Ot)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ut,z.width,z.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,ut,z.width,z.height,0,Y,J,null)}else if(L){bt&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,ut,z.width,z.height);for(let At=0;At<6;At++){St=E[At].mipmaps;for(let Ft=0;Ft<St.length;Ft++){let he=St[Ft];S.format!==yn?Y!==null?bt?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ft,0,0,he.width,he.height,Y,he.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ft,ut,he.width,he.height,0,he.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ft,0,0,he.width,he.height,Y,J,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ft,ut,he.width,he.height,0,Y,J,he.data)}}}else{if(St=S.mipmaps,bt&&Ot){St.length>0&&Jt++;let At=qt(E[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,ut,At.width,At.height)}for(let At=0;At<6;At++)if(V){bt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,E[At].width,E[At].height,Y,J,E[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,ut,E[At].width,E[At].height,0,Y,J,E[At].data);for(let Ft=0;Ft<St.length;Ft++){let we=St[Ft].image[At].image;bt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ft+1,0,0,we.width,we.height,Y,J,we.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ft+1,ut,we.width,we.height,0,Y,J,we.data)}}else{bt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Y,J,E[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,ut,Y,J,E[At]);for(let Ft=0;Ft<St.length;Ft++){let he=St[Ft];bt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ft+1,0,0,Y,J,he.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ft+1,ut,Y,J,he.image[At])}}}R(S)&&S.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),A.__version=pt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function dt(I,S,$,mt,pt,A){let U=r.convert($.format,$.colorSpace),D=r.convert($.type),T=b($.internalFormat,U,D,$.normalized,$.colorSpace),L=n.get(S),V=n.get($);if(V.__renderTarget=S,!L.__hasExternalTextures){let E=Math.max(1,S.width>>A),z=Math.max(1,S.height>>A);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,A,T,E,z,S.depth,0,U,D,null):e.texImage2D(pt,A,T,E,z,0,U,D,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Tt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,pt,V.__webglTexture,0,ce(S)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,pt,V.__webglTexture,A),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(I,S,$){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let mt=S.depthTexture,pt=mt&&mt.isDepthTexture?mt.type:null,A=x(S.stencilBuffer,pt),U=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(S),A,S.width,S.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(S),A,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,A,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,I)}else{let mt=S.textures;for(let pt=0;pt<mt.length;pt++){let A=mt[pt],U=r.convert(A.format,A.colorSpace),D=r.convert(A.type),T=b(A.internalFormat,U,D,A.normalized,A.colorSpace);Tt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(S),T,S.width,S.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(S),T,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,T,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(I,S,$){let mt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=n.get(S.depthTexture);pt.__renderTarget=S;let A=mt?S.depthTexture.image[0]:S.depthTexture.image;(!pt.__webglTexture||A.width!==S.width||A.height!==S.height)&&(A.width=S.width,A.height=S.height,S.depthTexture.needsUpdate=!0),mt?_t(S.depthTexture,0):gt(S.depthTexture,0);let U=pt.__webglTexture,D=ce(S),T=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,L=S.depthTexture.format===On?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===wn)Tt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,T,U,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,L,T,U,0);else if(S.depthTexture.format===On)Tt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,T,U,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,L,T,U,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(I){let S=n.get(I),$=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let mt=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),mt){let pt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,mt.removeEventListener("dispose",pt)};mt.addEventListener("dispose",pt),S.__depthDisposeCallback=pt}S.__boundDepthTexture=mt}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if($)for(let mt=0;mt<6;mt++)Rt(S.__webglFramebuffer[mt],I,mt);else I.texture.mipmaps.length>0?Rt(S.__webglFramebuffer[0],I,0):Rt(S.__webglFramebuffer,I,0);else if($){S.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[mt]),S.__webglDepthbuffer[mt]===void 0)S.__webglDepthbuffer[mt]=i.createRenderbuffer(),Ut(S.__webglDepthbuffer[mt],I,!1);else{let pt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,A=S.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,A),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,A)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ut(S.__webglDepthbuffer,I,!1);else{let pt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,A=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,A),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,A)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(I,S,$){let mt=n.get(I);S!==void 0&&dt(mt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Ht(I)}function Yt(I){let S=I.texture,$=n.get(I),mt=n.get(S);I.addEventListener("dispose",W),N(I);let pt=I.textures,A=I.isWebGLCubeRenderTarget===!0,U=pt.length>1;if(U||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=S.version,a.memory.textures++),A){$.__webglFramebuffer=[];for(let D=0;D<6;D++)if(S.mipmaps.length>0){$.__webglFramebuffer[D]=[];for(let T=0;T<S.mipmaps.length;T++)$.__webglFramebuffer[D][T]=i.createFramebuffer()}else $.__webglFramebuffer[D]=i.createFramebuffer()}else{if(S.mipmaps.length>0){$.__webglFramebuffer=[];for(let D=0;D<S.mipmaps.length;D++)$.__webglFramebuffer[D]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(U)for(let D=0,T=pt.length;D<T;D++){let L=n.get(pt[D]);L.__webglTexture===void 0&&(L.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Tt(I)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let D=0;D<pt.length;D++){let T=pt[D];$.__webglColorRenderbuffer[D]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[D]);let L=r.convert(T.format,T.colorSpace),V=r.convert(T.type),E=b(T.internalFormat,L,V,T.normalized,T.colorSpace,I.isXRRenderTarget===!0),z=ce(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,z,E,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.RENDERBUFFER,$.__webglColorRenderbuffer[D])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Ut($.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(A){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),xt(i.TEXTURE_CUBE_MAP,S);for(let D=0;D<6;D++)if(S.mipmaps.length>0)for(let T=0;T<S.mipmaps.length;T++)dt($.__webglFramebuffer[D][T],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,T);else dt($.__webglFramebuffer[D],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);R(S)?w(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(U){for(let D=0,T=pt.length;D<T;D++){let L=pt[D],V=n.get(L),E=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(E=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(E,V.__webglTexture),xt(E,L),dt($.__webglFramebuffer,I,L,i.COLOR_ATTACHMENT0+D,E,0),R(L)&&w(E)}e.unbindTexture()}else{let D=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,mt.__webglTexture),xt(D,S),S.mipmaps.length>0)for(let T=0;T<S.mipmaps.length;T++)dt($.__webglFramebuffer[T],I,S,i.COLOR_ATTACHMENT0,D,T);else dt($.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,D,0);R(S)?w(D):S.mipmaps.length>0&&i.texParameteri(D,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Ht(I)}function O(I){let S=I.textures;for(let $=0,mt=S.length;$<mt;$++){let pt=S[$];if(R(pt)&&pt.mipmapsAutoUpdate===!0){let A=C(I),U=n.get(pt).__webglTexture;e.bindTexture(A,U),w(A),e.unbindTexture()}}}let le=[];function ee(I){if(I.samples>0){if(Tt(I)===!1){let S=I.textures,$=I.width,mt=I.height,pt=i.COLOR_BUFFER_BIT,A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=n.get(I),D=S.length>1;if(D)for(let L=0;L<S.length;L++)e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,U.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglFramebuffer);for(let L=0;L<S.length;L++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),D){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,U.__webglColorRenderbuffer[L]);let V=n.get(S[L]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,$,mt,0,0,$,mt,pt,i.NEAREST),c===!0&&(le.length=0,le.push(i.COLOR_ATTACHMENT0+L),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&le.push(A),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),D)for(let L=0;L<S.length;L++){e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,U.__webglColorRenderbuffer[L]);let V=n.get(S[L]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.TEXTURE_2D,V,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ce(I){return Math.min(s.maxSamples,I.samples)}function Tt(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function fe(I){let S=a.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Vt(I,S){let $=I.colorSpace,mt=I.format,pt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==Os&&$!==$n&&(ae.getTransfer($)===pe?(mt!==yn||pt!==Ye)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",$)),S}function qt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=vt,this.resetTextureUnits=K,this.getTextureUnits=ct,this.setTextureUnits=ft,this.setTexture2D=gt,this.setTexture2DArray=Mt,this.setTexture3D=wt,this.setTextureCube=_t,this.rebindTextures=Gt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Tt,this.dispose=F}function W0(i,t){function e(n,s=$n){let r,a=ae.getTransfer(s);if(n===Ye)return i.UNSIGNED_BYTE;if(n===Ha)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bl)return i.BYTE;if(n===zl)return i.SHORT;if(n===ys)return i.UNSIGNED_SHORT;if(n===ka)return i.INT;if(n===gn)return i.UNSIGNED_INT;if(n===Ke)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===Hl)return i.ALPHA;if(n===Gl)return i.RGB;if(n===yn)return i.RGBA;if(n===wn)return i.DEPTH_COMPONENT;if(n===On)return i.DEPTH_STENCIL;if(n===Wa)return i.RED;if(n===qa)return i.RED_INTEGER;if(n===fi)return i.RG;if(n===Xa)return i.RG_INTEGER;if(n===Ka)return i.RGBA_INTEGER;if(n===hr||n===ur||n===dr||n===fr)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===Za||n===Ya||n===Ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qa||n===$a||n===to||n===eo||n===no||n===pr||n===io)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qa||n===$a)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===to)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===eo)return r.COMPRESSED_R11_EAC;if(n===no)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pr)return r.COMPRESSED_RG11_EAC;if(n===io)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===yo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===so)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ro)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ao)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===co)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ho)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===po)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===go)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ao||n===vo||n===So)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ao)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===So)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mo||n===bo||n===mr||n===_o)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var q0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X0=`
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

}`,uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Dn({vertexShader:q0,fragmentShader:X0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Fe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dc=class extends Tn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,m=null,y=typeof XRWebGLBinding<"u",p=new uc,g={},v=e.getContextAttributes(),R=null,w=null,C=[],b=[],x=new Et,_=null,N=null,P=new Ee;P.viewport=new xe;let B=new Ee;B.viewport=new xe;let W=[P,B],k=new Ba,Q=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let gt=C[tt];return gt===void 0&&(gt=new ss,C[tt]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(tt){let gt=C[tt];return gt===void 0&&(gt=new ss,C[tt]=gt),gt.getGripSpace()},this.getHand=function(tt){let gt=C[tt];return gt===void 0&&(gt=new ss,C[tt]=gt),gt.getHandSpace()};function Z(tt){let gt=b.indexOf(tt.inputSource);if(gt===-1)return;let Mt=C[gt];Mt!==void 0&&(Mt.update(tt.inputSource,tt.frame,l||a),Mt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function G(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",st);for(let tt=0;tt<C.length;tt++){let gt=b[tt];gt!==null&&(b[tt]=null,C[tt].disconnect(gt))}Q=null,F=null,p.reset();for(let tt in g)delete g[tt];if(t.setRenderTarget(R),d=null,u=null,f=null,s=null,w=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(x.width,x.height,!1),N!==null){let tt=N.camera;tt.fov=N.fov,tt.zoom=N.zoom,tt.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",st),v.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,wt=null,_t=null;v.depth&&(_t=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=v.stencil?On:wn,wt=v.stencil?Fi:gn);let Ct={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ct),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new tn(u.textureWidth,u.textureHeight,{format:yn,type:Ye,depthTexture:new jn(u.textureWidth,u.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new tn(d.framebufferWidth,d.framebufferHeight,{format:yn,type:Ye,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),vt.setContext(s),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function st(tt){for(let gt=0;gt<tt.removed.length;gt++){let Mt=tt.removed[gt],wt=b.indexOf(Mt);wt>=0&&(b[wt]=null,C[wt].disconnect(Mt))}for(let gt=0;gt<tt.added.length;gt++){let Mt=tt.added[gt],wt=b.indexOf(Mt);if(wt===-1){for(let Ct=0;Ct<C.length;Ct++)if(Ct>=b.length){b.push(Mt),wt=Ct;break}else if(b[Ct]===null){b[Ct]=Mt,wt=Ct;break}if(wt===-1)break}let _t=C[wt];_t&&_t.connect(Mt)}}function H(tt,gt){gt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(gt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let gt=tt.near,Mt=tt.far;p.texture!==null&&(p.depthNear>0&&(gt=p.depthNear),p.depthFar>0&&(Mt=p.depthFar)),k.near=B.near=P.near=gt,k.far=B.far=P.far=Mt,(Q!==k.near||F!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),Q=k.near,F=k.far),k.layers.mask=tt.layers.mask|6,P.layers.mask=k.layers.mask&-5,B.layers.mask=k.layers.mask&-3;let wt=tt.parent,_t=k.cameras;H(k,wt);for(let Ct=0;Ct<_t.length;Ct++)H(_t[Ct],wt);k.projectionMatrix.copy(P.projectionMatrix),k.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&tt.isPerspectiveCamera&&(N={camera:tt,fov:tt.fov,zoom:tt.zoom}),K(tt,k,wt)};function K(tt,gt,Mt){Mt===null?tt.matrix.copy(gt.matrixWorld):(tt.matrix.copy(Mt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(gt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(gt.projectionMatrix),tt.projectionMatrixInverse.copy(gt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Vs*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(tt){c=tt,u!==null&&(u.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(tt){return g[tt]};let ct=null;function ft(tt,gt){if(h=gt.getViewerPose(l||a),m=gt,h!==null){let Mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let wt=!1;Mt.length!==k.cameras.length&&(k.cameras.length=0,wt=!0);for(let rt=0;rt<Mt.length;rt++){let xt=Mt[rt],et=null;if(d!==null)et=d.getViewport(xt);else{let at=f.getViewSubImage(u,xt);et=at.viewport,rt===0&&(t.setRenderTargetTextures(w,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(w))}let j=W[rt];j===void 0&&(j=new Ee,j.layers.enable(rt),j.viewport=new xe,W[rt]=j),j.matrix.fromArray(xt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(xt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(et.x,et.y,et.width,et.height),rt===0&&(k.matrix.copy(j.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),wt===!0&&k.cameras.push(j)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let rt=f.getDepthInformation(Mt[0]);rt&&rt.isValid&&rt.texture&&p.init(rt,s.renderState)}if(_t&&_t.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let rt=0;rt<Mt.length;rt++){let xt=Mt[rt].camera;if(xt){let et=g[xt];et||(et=new Xs,g[xt]=et);let j=f.getCameraImage(xt);et.sourceTexture=j}}}}for(let Mt=0;Mt<C.length;Mt++){let wt=b[Mt],_t=C[Mt];wt!==null&&_t!==void 0&&_t.update(wt,gt,l||a)}ct&&ct(tt,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),m=null}let vt=new Su;vt.setAnimationLoop(ft),this.setAnimationLoop=function(tt){ct=tt},this.dispose=function(){}}},K0=new oe,Pu=new $t;Pu.set(-1,0,0,0,1,0,0,0,1);function j0(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Ql(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,R,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,w)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),y(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,v,R):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Oe&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Oe&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=t.get(g),R=v.envMap,w=v.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(K0.makeRotationFromEuler(w)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Pu),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,v,R){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=R*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Oe&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){let v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z0(i,t,e,n){let s={},r={};function a(v,R){let w=R.program;n.uniformBlockBinding(v,w,s[v.id])}function o(v,R){let w=s[v.id];w===void 0&&(m(v),w=c(v),s[v.id]=w,v.addEventListener("dispose",p));let C=R.program;n.updateUBOMapping(v,C);let b=t.render.frame;r[v.id]!==b&&(l(v),r[v.id]=b)}function c(v){let R=i.createBuffer(),w=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,w,C),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function l(v){let R=s[v.id],w=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let b=0,x=w.length;b<x;b++){let _=w[b];if(Array.isArray(_))for(let N=0,P=_.length;N<P;N++)h(_[N],b,N,C);else h(_,b,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,R,w,C){if(u(v,R,w,C)===!0){let b=v.__offset,x=v.value;if(Array.isArray(x)){let _=0;for(let N=0;N<x.length;N++){let P=x[N],B=y(P,!0);f(P,v.__data,_),_+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function f(v,R,w){typeof v=="number"||typeof v=="boolean"?R[w]=v:v.isMatrix3?(R[w]=v.elements[0],R[w+1]=v.elements[1],R[w+2]=v.elements[2],R[w+3]=0,R[w+4]=v.elements[3],R[w+5]=v.elements[4],R[w+6]=v.elements[5],R[w+7]=0,R[w+8]=v.elements[6],R[w+9]=v.elements[7],R[w+10]=v.elements[8],R[w+11]=0):ArrayBuffer.isView(v)?R.set(v.subarray(0,R.length-w),w):v.toArray(R,w)}function u(v,R,w,C){let b=v.value,x=R+"_"+w;if(Array.isArray(b)){C[x]===void 0&&(C[x]=[]);let _=C[x],N=!1;for(let P=0;P<b.length;P++)d(b[P],_,P)===!0&&(N=!0);return N}return d(b,C,x)}function d(v,R,w){if(R[w]===void 0)return typeof v=="number"||typeof v=="boolean"?R[w]=v:ArrayBuffer.isView(v)?R[w]=v.slice():R[w]=v.clone(),!0;{let C=R[w];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return R[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function m(v){let R=v.uniforms,w=0,C=16;for(let x=0,_=R.length;x<_;x++){let N=Array.isArray(R[x])?R[x]:[R[x]];for(let P=0,B=N.length;P<B;P++){let W=N[P],k=Array.isArray(W.value)?W.value:[W.value],Q=Array.isArray(R[x])||Array.isArray(W.value),F=w;for(let G=0,st=k.length;G<st;G++){let H=k[G],K=y(H,Q),ct=w%C,ft=ct%K.boundary,vt=ct+ft;w+=ft,vt!==0&&C-vt<K.storage&&(w+=C-vt),G===0&&(F=w),w+=K.storage}let Z=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new Z((w-F)/Float32Array.BYTES_PER_ELEMENT),W.__offset=F}}let b=w%C;return b>0&&(w+=C-b),v.__size=w,v.__cache={},this}function y(v,R){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",v),R===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(v){let R=v.target;R.removeEventListener("dispose",p),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var Y0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function J0(){return Bn===null&&(Bn=new Gs(Y0,16,16,fi,xn),Bn.name="DFG_LUT",Bn.minFilter=qe,Bn.magFilter=qe,Bn.wrapS=bn,Bn.wrapT=bn,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var pi=class{constructor(t={}){let{canvas:e=Hh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Ye}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=d,p=new Set([Ka,Xa,qa]),g=new Set([Ye,gn,ys,Fi,Ha,Ga]),v=new Uint32Array(4),R=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,b=null,x=[],_=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,B=!1,W=null,k=null,Q=null,F=null;this._outputColorSpace=Ce;let Z=0,G=0,st=null,H=-1,K=null,ct=new xe,ft=new xe,vt=null,tt=new Xt(0),gt=0,Mt=e.width,wt=e.height,_t=1,Ct=null,It=null,rt=new xe(0,0,Mt,wt),xt=new xe(0,0,Mt,wt),et=!1,j=new ai,at=new ma,lt=!1,ht=!1,dt=new oe,Ut=new X,Rt=new xe,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gt=!1;function Yt(){return st===null?_t:1}let O=n;function le(M,q){return e.getContext(M,q)}let ee,ce,Tt,fe,Vt,qt,I,S,$,mt,pt,A,U,D,T,L,V,E,z,Y,J,ut,bt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",At,!1),O===null){let q="webgl2";if(O=le(q,M),O===null)throw le(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(M){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Kt("WebGLRenderer: "+M.message),M}function Ot(){ee=new lm(O),ee.init(),J=new W0(O,ee),ce=new J1(O,ee,t,J),Tt=new H0(O,ee),ce.reversedDepthBuffer&&u&&Tt.buffers.depth.setReversed(!0),k=O.createFramebuffer(),Q=O.createFramebuffer(),F=O.createFramebuffer(),fe=new um(O),Vt=new R0,qt=new G0(O,ee,Tt,Vt,ce,J,fe),I=new om(P),S=new hf(O),ut=new Z1(O,S),$=new cm(O,S,fe,ut),mt=new fm(O,$,S,ut,fe),E=new dm(O,ce,qt),T=new Q1(Vt),pt=new T0(P,I,ee,ce,ut,T),A=new j0(P,Vt),U=new C0,D=new F0(ee),V=new j1(P,I,Tt,mt,m,c),L=new k0(P,mt,ce),bt=new Z0(O,fe,ce,Tt),z=new Y1(O,ee,fe),Y=new hm(O,ee,fe),fe.programs=pt.programs,P.capabilities=ce,P.extensions=ee,P.properties=Vt,P.renderLists=U,P.shadowMap=L,P.state=Tt,P.info=fe}y!==Ye&&(N=new mm(y,e.width,e.height,o,s,r));let yt=new dc(P,O);this.xr=yt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let M=ee.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ee.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(M){M===void 0||M===_t||(_t=M,this.setSize(Mt,wt,!1))},this.getSize=function(M){return M.set(Mt,wt)},this.setSize=function(M,q,ot=!0){if(yt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=M,wt=q,e.width=Math.floor(M*_t),e.height=Math.floor(q*_t),ot===!0&&(e.style.width=M+"px",e.style.height=q+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,M,q)},this.getDrawingBufferSize=function(M){return M.set(Mt*_t,wt*_t).floor()},this.setDrawingBufferSize=function(M,q,ot){Mt=M,wt=q,_t=ot,e.width=Math.floor(M*ot),e.height=Math.floor(q*ot),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,M,q)},this.setEffects=function(M){if(y===Ye){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let q=0;q<M.length;q++)if(M[q].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ct)},this.getViewport=function(M){return M.copy(rt)},this.setViewport=function(M,q,ot,nt){M.isVector4?rt.set(M.x,M.y,M.z,M.w):rt.set(M,q,ot,nt),Tt.viewport(ct.copy(rt).multiplyScalar(Yt()).round())},this.getScissor=function(M){return M.copy(xt)},this.setScissor=function(M,q,ot,nt){M.isVector4?xt.set(M.x,M.y,M.z,M.w):xt.set(M,q,ot,nt),Tt.scissor(ft.copy(xt).multiplyScalar(Yt()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(M){Tt.setScissorTest(et=M)},this.setOpaqueSort=function(M){Ct=M},this.setTransparentSort=function(M){It=M},this.getClearColor=function(M){return M.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(M=!0,q=!0,ot=!0){let nt=0;if(M){let it=!1;if(st!==null){let Pt=st.texture.format;it=p.has(Pt)}if(it){let Pt=st.texture.type,Bt=g.has(Pt),Lt=V.getClearColor(),Dt=V.getClearAlpha(),Wt=Lt.r,Qt=Lt.g,re=Lt.b;Bt?(v[0]=Wt,v[1]=Qt,v[2]=re,v[3]=Dt,O.clearBufferuiv(O.COLOR,0,v)):(R[0]=Wt,R[1]=Qt,R[2]=re,R[3]=Dt,O.clearBufferiv(O.COLOR,0,R))}else nt|=O.COLOR_BUFFER_BIT}q&&(nt|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(nt|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&O.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),W=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",At,!1),N!==null&&N.dispose(),V.dispose(),U.dispose(),D.dispose(),qt.dispose(),Vt.dispose(),I.dispose(),mt.dispose(),$.dispose(),ut.dispose(),bt.dispose(),pt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",fc),yt.removeEventListener("sessionend",pc),mi.stop()};function Jt(M){M.preventDefault(),Zl("WebGLRenderer: Context Lost."),B=!0}function St(){Zl("WebGLRenderer: Context Restored."),B=!1;let M=fe.autoReset,q=L.enabled,ot=L.autoUpdate,nt=L.needsUpdate,it=L.type;Ot(),fe.autoReset=M,L.enabled=q,L.autoUpdate=ot,L.needsUpdate=nt,L.type=it}function At(M){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ft(M){let q=M.target;q.removeEventListener("dispose",Ft),he(q)}function he(M){we(M),Vt.remove(M)}function we(M){let q=Vt.get(M).programs;q!==void 0&&(q.forEach(function(ot){pt.releaseProgram(ot)}),(M.isShaderMaterial||M.isNodeMaterial)&&pt.releaseShaderCache(M))}this.renderBufferDirect=function(M,q,ot,nt,it,Pt){q===null&&(q=Ht);let Bt=it.isMesh&&it.matrixWorld.determinantAffine()<0,Lt=Vu(M,q,ot,nt,it);Tt.setMaterial(nt,Bt);let Dt=ot.index,Wt=1;if(nt.wireframe===!0){if(Dt=$.getWireframeAttribute(ot),Dt===void 0)return;Wt=2}let Qt=ot.drawRange,re=ot.attributes.position,kt=Qt.start*Wt,se=(Qt.start+Qt.count)*Wt;Pt!==null&&(kt=Math.max(kt,Pt.start*Wt),se=Math.min(se,(Pt.start+Pt.count)*Wt)),Dt!==null?(kt=Math.max(kt,0),se=Math.min(se,Dt.count)):re!=null&&(kt=Math.max(kt,0),se=Math.min(se,re.count));let be=se-kt;if(be<0||be===1/0)return;ut.setup(it,nt,Lt,ot,Dt);let ye,ge=z;if(Dt!==null&&(ye=S.get(Dt),ge=Y,ge.setIndex(ye)),it.isMesh)nt.wireframe===!0?(Tt.setLineWidth(nt.wireframeLinewidth*Yt()),ge.setMode(O.LINES)):ge.setMode(O.TRIANGLES);else if(it.isLine){let ze=nt.linewidth;ze===void 0&&(ze=1),Tt.setLineWidth(ze*Yt()),it.isLineSegments?ge.setMode(O.LINES):it.isLineLoop?ge.setMode(O.LINE_LOOP):ge.setMode(O.LINE_STRIP)}else it.isPoints?ge.setMode(O.POINTS):it.isSprite&&ge.setMode(O.TRIANGLES);if(it.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))ge.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let ze=it._multiDrawStarts,zt=it._multiDrawCounts,We=it._multiDrawCount,de=Dt?S.get(Dt).bytesPerElement:1,gi=Vt.get(nt).currentProgram.getUniforms();for(let Ve=0;Ve<We;Ve++)gi.setValue(O,"_gl_DrawID",Ve),ge.render(ze[Ve]/de,zt[Ve])}else if(it.isInstancedMesh)ge.renderInstances(kt,be,it.count);else if(ot.isInstancedBufferGeometry){let ze=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,zt=Math.min(ot.instanceCount,ze);ge.renderInstances(kt,be,zt)}else ge.render(kt,be)};function sn(M,q,ot,nt){W!==null&&M.isNodeMaterial&&W.setObject(nt,M),lt===!0&&T.setState(M,ot,!1),M.transparent===!0&&M.side===Be&&M.forceSinglePass===!1?(M.side=Oe,M.needsUpdate=!0,Es(M,q,nt),M.side=ui,M.needsUpdate=!0,Es(M,q,nt),M.side=Be):Es(M,q,nt)}this.compile=function(M,q,ot=null){ot===null&&(ot=M),W!==null&&W.renderStart(M,q,ot),b=D.get(ot),b.init(q),_.push(b),ot.traverseVisible(function(it){it.isLight&&it.layers.test(q.layers)&&(b.pushLight(it),it.castShadow&&b.pushShadow(it))}),M!==ot&&M.traverseVisible(function(it){it.isLight&&it.layers.test(q.layers)&&(b.pushLight(it),it.castShadow&&b.pushShadow(it))}),b.setupLights(),W!==null&&W.updateLights(b.state.lightsArray),ht=this.localClippingEnabled,lt=T.init(this.clippingPlanes,ht),lt===!0&&T.setGlobalState(this.clippingPlanes,q),W!==null&&L.render(b.state.shadowsArray,ot,q);let nt=new Set;return M.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let Pt=it.material;if(Pt)if(Array.isArray(Pt))for(let Bt=0;Bt<Pt.length;Bt++){let Lt=Pt[Bt];sn(Lt,ot,q,it),nt.add(Lt)}else sn(Pt,ot,q,it),nt.add(Pt)}),b=_.pop(),W!==null&&W.renderEnd(),nt},this.compileAsync=function(M,q,ot=null){let nt=this.compile(M,q,ot);return new Promise(it=>{function Pt(){if(nt.forEach(function(Bt){let Dt=Vt.get(Bt).currentProgram;(Dt===void 0||Dt.isReady())&&nt.delete(Bt)}),nt.size===0){it(M);return}setTimeout(Pt,10)}ee.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let An=null;function ti(M){An&&An(M)}function fc(){mi.stop()}function pc(){mi.start()}let mi=new Su;mi.setAnimationLoop(ti),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(M){An=M,yt.setAnimationLoop(M),M===null?mi.stop():mi.start()},yt.addEventListener("sessionstart",fc),yt.addEventListener("sessionend",pc),this.render=function(M,q){if(q!==void 0&&q.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;W!==null&&W.renderStart(M,q);let ot=yt.enabled===!0&&yt.isPresenting===!0,nt=N!==null&&(st===null||ot)&&N.begin(P,st);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(q),q=yt.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,q,st),b=D.get(M,_.length),b.init(q),b.state.textureUnits=qt.getTextureUnits(),_.push(b),dt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?at.setFromArrayCamera(q):j.setFromProjectionMatrix(dt,an,q.reversedDepth),ht=this.localClippingEnabled,lt=T.init(this.clippingPlanes,ht),C=U.get(M,x.length),C.init(),x.push(C),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Bt=P.xr.getDepthSensingMesh();Bt!==null&&Do(Bt,q,-1/0,P.sortObjects)}Do(M,q,0,P.sortObjects),C.finish(),W!==null&&W.updateLights(b.state.lightsArray),P.sortObjects===!0&&C.sort(Ct,It),Gt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Gt&&V.addToRenderList(C,M),this.info.autoReset===!0&&this.info.reset(),lt===!0&&T.beginShadows();let it=b.state.shadowsArray;if(L.render(it,M,q),lt===!0&&T.endShadows(),(nt&&N.hasRenderPass())===!1){let Bt=C.opaque,Lt=C.transmissive;if(b.setupLights(),q.isArrayCamera){let Dt=q.cameras;if(Lt.length>0)for(let Wt=0,Qt=Dt.length;Wt<Qt;Wt++){let re=Dt[Wt];gc(Bt,Lt,M,re)}Gt&&V.render(M);for(let Wt=0,Qt=Dt.length;Wt<Qt;Wt++){let re=Dt[Wt];mc(C,M,re,re.viewport)}}else Lt.length>0&&gc(Bt,Lt,M,q),Gt&&V.render(M),mc(C,M,q)}st!==null&&G===0&&(qt.updateMultisampleRenderTarget(st),qt.updateRenderTargetMipmap(st)),nt&&N.end(P),M.isScene===!0&&M.onAfterRender(P,M,q),ut.resetDefaultState(),H=-1,K=null,_.pop(),_.length>0?(b=_[_.length-1],qt.setTextureUnits(b.state.textureUnits),lt===!0&&T.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,W!==null&&W.renderEnd()};function Do(M,q,ot,nt){if(M.visible===!1)return;if(M.layers.test(q.layers)){if(M.isGroup)ot=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(q);else if(M.isLight)b.pushLight(M),M.castShadow&&b.pushShadow(M);else if(M.isSprite){let Bt=q.isArrayCamera?at:j;if(!M.frustumCulled||M.intersectsFrustum(Bt)){nt&&Rt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(dt);let Lt=mt.update(M),Dt=M.material;Dt.visible&&C.push(M,Lt,Dt,ot,Rt.z,null,q)}}else if(M.isMesh||M.isLine||M.isPoints){let Bt=q.isArrayCamera?at:j;if(!M.frustumCulled||M.intersectsFrustum(Bt)){let Lt=mt.update(M),Dt=M.material;if(nt&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Rt.copy(M.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Rt.copy(Lt.boundingSphere.center)),Rt.applyMatrix4(M.matrixWorld).applyMatrix4(dt)),Array.isArray(Dt)){let Wt=Lt.groups;for(let Qt=0,re=Wt.length;Qt<re;Qt++){let kt=Wt[Qt],se=Dt[kt.materialIndex];se&&se.visible&&C.push(M,Lt,se,ot,Rt.z,kt,q)}}else Dt.visible&&C.push(M,Lt,Dt,ot,Rt.z,null,q)}}}let Pt=M.children;for(let Bt=0,Lt=Pt.length;Bt<Lt;Bt++)Do(Pt[Bt],q,ot,nt)}function mc(M,q,ot,nt){let{opaque:it,transmissive:Pt,transparent:Bt}=M;b.setupLightsView(ot),lt===!0&&T.setGlobalState(P.clippingPlanes,ot),nt&&Tt.viewport(ct.copy(nt)),it.length>0&&vr(it,q,ot),Pt.length>0&&vr(Pt,q,ot),Bt.length>0&&vr(Bt,q,ot),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function gc(M,q,ot,nt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[nt.id]===void 0){let kt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[nt.id]=new tn(1,1,{generateMipmaps:!0,type:kt?xn:Ye,minFilter:Di,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let Pt=b.state.transmissionRenderTarget[nt.id],Bt=nt.viewport||ct;Pt.setSize(Bt.z*P.transmissionResolutionScale,Bt.w*P.transmissionResolutionScale);let Lt=P.getRenderTarget(),Dt=P.getActiveCubeFace(),Wt=P.getActiveMipmapLevel();P.setRenderTarget(Pt),P.getClearColor(tt),gt=P.getClearAlpha(),gt<1&&P.setClearColor(16777215,.5),P.clear(),Gt&&V.render(ot);let Qt=P.toneMapping;P.toneMapping=Fn;let re=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),b.setupLightsView(nt),lt===!0&&T.setGlobalState(P.clippingPlanes,nt),vr(M,ot,nt),qt.updateMultisampleRenderTarget(Pt),qt.updateRenderTargetMipmap(Pt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let se=0,be=q.length;se<be;se++){let ye=q[se],{object:ge,geometry:ze,material:zt,group:We}=ye;if(zt.side===Be&&ge.layers.test(nt.layers)){let de=zt.side;zt.side=Oe,zt.needsUpdate=!0,xc(ge,ot,nt,ze,zt,We),zt.side=de,zt.needsUpdate=!0,kt=!0}}kt===!0&&(qt.updateMultisampleRenderTarget(Pt),qt.updateRenderTargetMipmap(Pt))}P.setRenderTarget(Lt,Dt,Wt),P.setClearColor(tt,gt),re!==void 0&&(nt.viewport=re),P.toneMapping=Qt}function vr(M,q,ot){let nt=q.isScene===!0?q.overrideMaterial:null;for(let it=0,Pt=M.length;it<Pt;it++){let Bt=M[it],{object:Lt,geometry:Dt,group:Wt}=Bt,Qt=Bt.material;Qt.allowOverride===!0&&nt!==null&&(Qt=nt),Lt.layers.test(ot.layers)&&xc(Lt,q,ot,Dt,Qt,Wt)}}function xc(M,q,ot,nt,it,Pt){W!==null&&it.isNodeMaterial&&W.setObject(M,it),M.onBeforeRender(P,q,ot,nt,it,Pt),M.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),it.onBeforeRender(P,q,ot,nt,M,Pt),it.transparent===!0&&it.side===Be&&it.forceSinglePass===!1?(it.side=Oe,it.needsUpdate=!0,P.renderBufferDirect(ot,q,nt,it,M,Pt),it.side=ui,it.needsUpdate=!0,P.renderBufferDirect(ot,q,nt,it,M,Pt),it.side=Be):P.renderBufferDirect(ot,q,nt,it,M,Pt),M.onAfterRender(P,q,ot,nt,it,Pt)}function yc(M){let q=0;for(let ot of M)ot.texture!==null&&q++;return q}function Es(M,q,ot){q.isScene!==!0&&(q=Ht);let nt=Vt.get(M),it=b.state.lights,Pt=b.state.shadowsArray,Bt=it.state.version,Lt=pt.getParameters(M,it.state,Pt,q,ot,b.state.lightProbeGridArray),Dt=pt.getProgramCacheKey(Lt),Wt=nt.programs;nt.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?q.environment:null,nt.fog=q.fog;let Qt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;nt.envMap=I.get(M.envMap||nt.environment,Qt),nt.envMapRotation=nt.environment!==null&&M.envMap===null?q.environmentRotation:M.envMapRotation,Wt===void 0&&(M.addEventListener("dispose",Ft),Wt=new Map,nt.programs=Wt,nt.programVariants=new Map);let re=Wt.get(Dt);if(re!==void 0){if(nt.currentProgram===re&&nt.lightsStateVersion===Bt)return vc(M,Lt),re}else Lt.uniforms=pt.getUniforms(M),W!==null&&M.isNodeMaterial&&W.build(M,ot,Lt),M.onBeforeCompile(Lt,P),re=pt.acquireProgram(Lt,Dt),Wt.set(Dt,re),nt.uniforms=Lt.uniforms;let kt=nt.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(kt.clippingPlanes=T.uniform),vc(M,Lt),nt.needsLights=Hu(M),nt.lightsStateVersion=Bt,nt.needsLights&&(kt.ambientLightColor.value=it.state.ambient,kt.sunLights.value=it.state.sun,kt.sunLightShadows.value=it.state.sunShadow,kt.directionalLights.value=it.state.directional,kt.directionalLightShadows.value=it.state.directionalShadow,kt.spotLights.value=it.state.spot,kt.spotLightShadows.value=it.state.spotShadow,kt.rectAreaLights.value=it.state.rectArea,kt.ltc_1.value=it.state.rectAreaLTC1,kt.ltc_2.value=it.state.rectAreaLTC2,kt.pointLights.value=it.state.point,kt.pointLightShadows.value=it.state.pointShadow,kt.hemisphereLights.value=it.state.hemi,kt.sunShadowMatrix.value=it.state.sunShadowMatrix,kt.sunShadowCascade.value=it.state.sunShadowCascade,kt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,kt.spotLightMatrix.value=it.state.spotLightMatrix,kt.spotLightMap.value=it.state.spotLightMap,kt.pointShadowMatrix.value=it.state.pointShadowMatrix),nt.numLightProbeGrids=yc(b.state.lightProbeGridArray),nt.currentProgram=re,nt.uniformsList=null,re}function zu(M,q,ot,nt,it){let Pt=Vt.get(M),Bt=Pt.currentProgram.id+","+nt+","+it,Lt=Pt.programVariants.get(Bt);return Lt===void 0?(Lt=Es(M,q,ot),Pt.programVariants.set(Bt,Lt)):(Pt.currentProgram=Lt,Pt.uniformsList=null,Pt.outputColorSpace=nt,Pt.toneMapping=it),Lt}function Ac(M){if(M.uniformsList===null){let q=M.currentProgram.getUniforms();M.uniformsList=vs.seqWithValue(q.seq,M.uniforms)}return M.uniformsList}function vc(M,q){let ot=Vt.get(M);ot.outputColorSpace=q.outputColorSpace,ot.batching=q.batching,ot.batchingColor=q.batchingColor,ot.instancing=q.instancing,ot.instancingColor=q.instancingColor,ot.instancingMorph=q.instancingMorph,ot.skinning=q.skinning,ot.morphTargets=q.morphTargets,ot.morphNormals=q.morphNormals,ot.morphColors=q.morphColors,ot.morphTargetsCount=q.morphTargetsCount,ot.numClippingPlanes=q.numClippingPlanes,ot.numIntersection=q.numClipIntersection,ot.vertexAlphas=q.vertexAlphas,ot.vertexTangents=q.vertexTangents,ot.toneMapping=q.toneMapping}function Vu(M,q,ot,nt,it){q.isScene!==!0&&(q=Ht),qt.resetTextureUnits();let Pt=q.fog,Bt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?q.environment:null,Lt=st===null?P.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ae.workingColorSpace,Dt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,Wt=I.get(nt.envMap||Bt,Dt),Qt=nt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,re=!!ot.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),kt=!!ot.morphAttributes.position,se=!!ot.morphAttributes.normal,be=!!ot.morphAttributes.color,ye=Fn;nt.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ye=P.toneMapping);let ge=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,ze=ge!==void 0?ge.length:0,zt=Vt.get(nt),We=b.state.lights;if(lt===!0&&(ht===!0||M!==K)){let Ae=M===K&&nt.id===H;T.setState(nt,M,Ae)}let de=!1,gi=!1;nt.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==We.state.version||it.isBatchedMesh&&zt.batching===!1||!it.isBatchedMesh&&zt.batching===!0||it.isBatchedMesh&&zt.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&zt.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&zt.instancing===!1||!it.isInstancedMesh&&zt.instancing===!0||it.isSkinnedMesh&&zt.skinning===!1||!it.isSkinnedMesh&&zt.skinning===!0||it.isInstancedMesh&&zt.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&zt.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&zt.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&zt.instancingMorph===!1&&it.morphTexture!==null||zt.envMap!==Wt||nt.fog===!0&&zt.fog!==Pt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==T.numPlanes||zt.numIntersection!==T.numIntersection)||zt.vertexAlphas!==Qt||zt.vertexTangents!==re||zt.morphTargets!==kt||zt.morphNormals!==se||zt.morphColors!==be||zt.morphTargetsCount!==ze||zt.numLightProbeGrids!==yc(b.state.lightProbeGridArray)?de=!0:(zt.outputColorSpace!==Lt||zt.toneMapping!==ye)&&(gi=!0):(de=!0,zt.__version=nt.version);let Ve=zt.currentProgram;(de===!0||gi===!0)&&(Ve=gi===!0?zu(nt,q,it,Lt,ye):Es(nt,q,it),W&&nt.isNodeMaterial&&W.onUpdateProgram(nt,Ve,zt));let Sr=!1,ei=!1,xi=!1,ue=Ve.getUniforms(),Ne=zt.uniforms;if(Tt.useProgram(Ve.program)&&(Sr=!0,ei=!0,xi=!0),nt.id!==H&&(H=nt.id,ei=!0),Sr||K!==M){Tt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ue.setValue(O,"projectionMatrix",M.projectionMatrix),ue.setValue(O,"viewMatrix",M.matrixWorldInverse);let Ie=ue.map.cameraPosition;Ie!==void 0&&Ie.setValue(O,Ut.setFromMatrixPosition(M.matrixWorld)),ce.logarithmicDepthBuffer&&ue.setValue(O,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&ue.setValue(O,"isOrthographic",M.isOrthographicCamera===!0),K!==M&&(K=M,ei=!0,xi=!0)}if(zt.needsLights&&(We.state.sunShadowMap.length>0&&ue.setValue(O,"sunShadowMap",We.state.sunShadowMap,qt),We.state.directionalShadowMap.length>0&&ue.setValue(O,"directionalShadowMap",We.state.directionalShadowMap,qt),We.state.spotShadowMap.length>0&&ue.setValue(O,"spotShadowMap",We.state.spotShadowMap,qt),We.state.pointShadowMap.length>0&&ue.setValue(O,"pointShadowMap",We.state.pointShadowMap,qt)),it.isSkinnedMesh){ue.setOptional(O,it,"bindMatrix"),ue.setOptional(O,it,"bindMatrixInverse");let Ae=it.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ue.setValue(O,"boneTexture",Ae.boneTexture,qt))}it.isBatchedMesh&&(ue.setOptional(O,it,"batchingTexture"),ue.setValue(O,"batchingTexture",it._matricesTexture,qt),ue.setOptional(O,it,"batchingIdTexture"),ue.setValue(O,"batchingIdTexture",it._indirectTexture,qt),ue.setOptional(O,it,"batchingColorTexture"),it._colorsTexture!==null&&ue.setValue(O,"batchingColorTexture",it._colorsTexture,qt));let on=ot.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&E.update(it,ot,Ve),(ei||zt.receiveShadow!==it.receiveShadow)&&(zt.receiveShadow=it.receiveShadow,ue.setValue(O,"receiveShadow",it.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&q.environment!==null&&(Ne.envMapIntensity.value=q.environmentIntensity),Ne.dfgLUT!==void 0&&(Ne.dfgLUT.value=J0()),ei){if(ue.setValue(O,"toneMappingExposure",P.toneMappingExposure),zt.needsLights&&ku(Ne,xi),Pt&&nt.fog===!0&&A.refreshFogUniforms(Ne,Pt),A.refreshMaterialUniforms(Ne,nt,_t,wt,b.state.transmissionRenderTarget[M.id]),zt.needsLights&&zt.numLightProbeGrids>0){let Ae=w,Ie=0;for(let vn of b.state.lightProbeGridArray)vn.texture!==null&&(Ae.textures[Ie]=vn.texture,Ae.min[Ie]=vn.boundingBox.min,Ae.max[Ie]=vn.boundingBox.max,Ae.resolution[Ie]=vn.resolution,Ae.intensity[Ie]=vn.intensity,Ie++);for(let vn in Ae)Ae[vn].length=Ie;Ne.probesSH.value=Ae.textures,Ne.probesMin.value=Ae.min,Ne.probesMax.value=Ae.max,Ne.probesResolution.value=Ae.resolution,Ne.probesIntensity.value=Ae.intensity}vs.upload(O,Ac(zt),Ne,qt)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(vs.upload(O,Ac(zt),Ne,qt),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&ue.setValue(O,"center",it.center),ue.setValue(O,"modelViewMatrix",it.modelViewMatrix),ue.setValue(O,"normalMatrix",it.normalMatrix),ue.setValue(O,"modelMatrix",it.matrixWorld),nt.uniformsGroups!==void 0){let Ae=nt.uniformsGroups;for(let Ie=0,vn=Ae.length;Ie<vn;Ie++){let Mc=Ae[Ie];bt.update(Mc,Ve),bt.bind(Mc,Ve)}}return Ve}function ku(M,q){M.ambientLightColor.needsUpdate=q,M.sunLights.needsUpdate=q,M.sunLightShadows.needsUpdate=q,M.directionalLights.needsUpdate=q,M.directionalLightShadows.needsUpdate=q,M.pointLights.needsUpdate=q,M.pointLightShadows.needsUpdate=q,M.spotLights.needsUpdate=q,M.spotLightShadows.needsUpdate=q,M.rectAreaLights.needsUpdate=q,M.hemisphereLights.needsUpdate=q}function Hu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(M,q,ot){let nt=Vt.get(M);nt.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),Vt.get(M.texture).__webglTexture=q,Vt.get(M.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:ot,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,q){let ot=Vt.get(M);ot.__webglFramebuffer=q,ot.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(M,q=0,ot=0){st=M,Z=q,G=ot;let nt=null,it=!1,Pt=!1;if(M){let Lt=Vt.get(M);if(Lt.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(O.FRAMEBUFFER,Lt.__webglFramebuffer),ct.copy(M.viewport),ft.copy(M.scissor),vt=M.scissorTest,Tt.viewport(ct),Tt.scissor(ft),Tt.setScissorTest(vt),H=-1;return}else if(Lt.__webglFramebuffer===void 0)qt.setupRenderTarget(M);else if(Lt.__hasExternalTextures)qt.rebindTextures(M,Vt.get(M.texture).__webglTexture,Vt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Qt=M.depthTexture;if(Lt.__boundDepthTexture!==Qt){if(Qt!==null&&Vt.has(Qt)&&(M.width!==Qt.image.width||M.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(M)}}let Dt=M.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(Pt=!0);let Wt=Vt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Wt[q])?nt=Wt[q][ot]:nt=Wt[q],it=!0):M.samples>0&&qt.useMultisampledRTT(M)===!1?nt=Vt.get(M).__webglMultisampledFramebuffer:Array.isArray(Wt)?nt=Wt[ot]:nt=Wt,ct.copy(M.viewport),ft.copy(M.scissor),vt=M.scissorTest}else ct.copy(rt).multiplyScalar(_t).round(),ft.copy(xt).multiplyScalar(_t).round(),vt=et;if(ot!==0&&(nt=k),Tt.bindFramebuffer(O.FRAMEBUFFER,nt)&&Tt.drawBuffers(M,nt),Tt.viewport(ct),Tt.scissor(ft),Tt.setScissorTest(vt),it){let Lt=Vt.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+q,Lt.__webglTexture,ot)}else if(Pt){let Lt=q;for(let Dt=0;Dt<M.textures.length;Dt++){let Wt=Vt.get(M.textures[Dt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Dt,Wt.__webglTexture,ot,Lt)}}else if(M!==null&&ot!==0){let Lt=Vt.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Lt.__webglTexture,ot)}H=-1};function Sc(M){let q=Vt.get(M);return(q.__readFormat!==M.format||q.__readType!==M.type)&&(q.__readFormat=M.format,q.__readType=M.type,q.__formatReadable=ce.textureFormatReadable(M.format),q.__typeReadable=ce.textureTypeReadable(M.type)),q}this.readRenderTargetPixels=function(M,q,ot,nt,it,Pt,Bt,Lt=0){if(!(M&&M.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Vt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Bt!==void 0&&(Dt=Dt[Bt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let Wt=Tt.getBoundFramebuffer(O.READ_FRAMEBUFFER);Tt.bindFramebuffer(O.READ_FRAMEBUFFER,Dt);try{let Qt=M.textures[Lt],re=Qt.format,kt=Qt.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Lt);let se=Sc(Qt);if(se.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=M.width-nt&&ot>=0&&ot<=M.height-it&&O.readPixels(q,ot,nt,it,J.convert(re),J.convert(kt),Pt)}finally{Tt.bindFramebuffer(O.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(M,q,ot,nt,it,Pt,Bt,Lt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Vt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Bt!==void 0&&(Dt=Dt[Bt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(q>=0&&q<=M.width-nt&&ot>=0&&ot<=M.height-it){let Wt=Tt.getBoundFramebuffer(O.READ_FRAMEBUFFER);Tt.bindFramebuffer(O.READ_FRAMEBUFFER,Dt);let Qt=M.textures[Lt],re=Qt.format,kt=Qt.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Lt);let se=Sc(Qt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,be),O.bufferData(O.PIXEL_PACK_BUFFER,Pt.byteLength,O.STREAM_READ),O.readPixels(q,ot,nt,it,J.convert(re),J.convert(kt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),Tt.bindFramebuffer(O.READ_FRAMEBUFFER,Wt);let ye=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Wh(O,ye,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,be),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Pt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(be),O.deleteSync(ye),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,q=null,ot=0){let nt=Math.pow(2,-ot),it=Math.floor(M.image.width*nt),Pt=Math.floor(M.image.height*nt),Bt=q!==null?q.x:0,Lt=q!==null?q.y:0;qt.setTexture2D(M,0),Tt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,ot,0,0,Bt,Lt,it,Pt),Tt.unbindTexture()},this.copyTextureToTexture=function(M,q,ot=null,nt=null,it=0,Pt=0){let Bt,Lt,Dt,Wt,Qt,re,kt,se,be,ye=M.isCompressedTexture?M.mipmaps[Pt]:M.image;if(ot!==null)Bt=ot.max.x-ot.min.x,Lt=ot.max.y-ot.min.y,Dt=ot.isBox3?ot.max.z-ot.min.z:1,Wt=ot.min.x,Qt=ot.min.y,re=ot.isBox3?ot.min.z:0;else{let ue=Math.pow(2,-it);Bt=Math.floor(M.width*ue),Lt=Math.floor(M.height*ue),M.isDataArrayTexture?Dt=ye.depth:M.isData3DTexture?Dt=Math.floor(ye.depth*ue):Dt=1,Wt=0,Qt=0,re=0}nt!==null?(kt=nt.x,se=nt.y,be=nt.z):(kt=0,se=0,be=0);let ge=J.convert(q.format),ze=J.convert(q.type),zt;q.isData3DTexture?(qt.setTexture3D(q,0),zt=O.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(qt.setTexture2DArray(q,0),zt=O.TEXTURE_2D_ARRAY):(qt.setTexture2D(q,0),zt=O.TEXTURE_2D),Tt.activeTexture(O.TEXTURE0),Tt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,q.flipY),Tt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Tt.pixelStorei(O.UNPACK_ALIGNMENT,q.unpackAlignment);let We=Tt.getParameter(O.UNPACK_ROW_LENGTH),de=Tt.getParameter(O.UNPACK_IMAGE_HEIGHT),gi=Tt.getParameter(O.UNPACK_SKIP_PIXELS),Ve=Tt.getParameter(O.UNPACK_SKIP_ROWS),Sr=Tt.getParameter(O.UNPACK_SKIP_IMAGES);Tt.pixelStorei(O.UNPACK_ROW_LENGTH,ye.width),Tt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ye.height),Tt.pixelStorei(O.UNPACK_SKIP_PIXELS,Wt),Tt.pixelStorei(O.UNPACK_SKIP_ROWS,Qt),Tt.pixelStorei(O.UNPACK_SKIP_IMAGES,re);let ei=M.isDataArrayTexture||M.isData3DTexture,xi=q.isDataArrayTexture||q.isData3DTexture;if(M.isDepthTexture){let ue=Vt.get(M),Ne=Vt.get(q),on=Vt.get(ue.__renderTarget),Ae=Vt.get(Ne.__renderTarget);Tt.bindFramebuffer(O.READ_FRAMEBUFFER,on.__webglFramebuffer),Tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ie=0;Ie<Dt;Ie++)ei&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Vt.get(M).__webglTexture,it,re+Ie),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Vt.get(q).__webglTexture,Pt,be+Ie)),O.blitFramebuffer(Wt,Qt,Wt+Bt,Qt+Lt,kt,se,kt+Bt,se+Lt,O.DEPTH_BUFFER_BIT,O.NEAREST);Tt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(it!==0||M.isRenderTargetTexture||Vt.has(M)){let ue=Vt.get(M),Ne=Vt.get(q);Tt.bindFramebuffer(O.READ_FRAMEBUFFER,Q),Tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,F);for(let on=0;on<Dt;on++)ei?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ue.__webglTexture,it,re+on):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ue.__webglTexture,it),xi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.__webglTexture,Pt,be+on):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ne.__webglTexture,Pt),it!==0?O.blitFramebuffer(Wt,Qt,Wt+Bt,Qt+Lt,kt,se,kt+Bt,se+Lt,O.COLOR_BUFFER_BIT,O.NEAREST):xi?O.copyTexSubImage3D(zt,Pt,kt,se,be+on,Wt,Qt,Bt,Lt):O.copyTexSubImage2D(zt,Pt,kt,se,Wt,Qt,Bt,Lt);Tt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else xi?M.isDataTexture||M.isData3DTexture?O.texSubImage3D(zt,Pt,kt,se,be,Bt,Lt,Dt,ge,ze,ye.data):q.isCompressedArrayTexture?O.compressedTexSubImage3D(zt,Pt,kt,se,be,ye.width,ye.height,Dt,ge,ye.data):O.texSubImage3D(zt,Pt,kt,se,be,Bt,Lt,Dt,ge,ze,ye):M.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Pt,kt,se,Bt,Lt,ge,ze,ye.data):M.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Pt,kt,se,ye.width,ye.height,ge,ye.data):O.texSubImage2D(O.TEXTURE_2D,Pt,kt,se,Bt,Lt,ge,ze,ye);Tt.pixelStorei(O.UNPACK_ROW_LENGTH,We),Tt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,de),Tt.pixelStorei(O.UNPACK_SKIP_PIXELS,gi),Tt.pixelStorei(O.UNPACK_SKIP_ROWS,Ve),Tt.pixelStorei(O.UNPACK_SKIP_IMAGES,Sr),Pt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&O.generateMipmap(zt),Tt.unbindTexture()},this.initRenderTarget=function(M){Vt.get(M).__webglFramebuffer===void 0&&qt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?qt.setTextureCube(M,0):M.isData3DTexture?qt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?qt.setTexture2DArray(M,0):qt.setTexture2D(M,0),Tt.unbindTexture()},this.resetState=function(){Z=0,G=0,st=null,Tt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return an}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};function Uu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new me;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Lu(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let y=0;y<a[h].length;++y)d.push(a[h][y][u]);let m=Lu(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function Lu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Ke:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new $e(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<e;m++){let y=h.getComponent(u,m);o.setComponent(u+f,m,y)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Q0=new Float64Array(1),$x=new Int32Array(Q0.buffer);function Nu(i,t){let e=A=>!!(t.bad&&t.bad.has(A)),n=!!t.walk,s=new pi({antialias:!0,alpha:!0,powerPreference:"low-power"});s.setPixelRatio(Math.min(devicePixelRatio||1,1.75)),s.shadowMap.enabled=!0,s.shadowMap.type=Pi,s.shadowMap.autoUpdate=!1,s.localClippingEnabled=!0,i.prepend(s.domElement),s.domElement.setAttribute("aria-hidden","true");let r=new dn,a=new Ee(27,1,1,260),o={},c=(A,U)=>{let D=A+JSON.stringify(U||{});return o[D]||(o[D]=new Ze({color:A,...U}))},l=(A,U,D,T,L,V,E,z,Y)=>{let J=new te(new _e(D,T,L),typeof U=="object"&&U.isMaterial?U:c(U,Y));return J.position.set(V,E+T/2,z),J.castShadow=J.receiveShadow=!0,A.add(J),J},h=(A,U,D,T,L,V,E,z,Y)=>{let J=new te(new mn(z===void 0?D:z,D,T,Y||14),c(U));return J.position.set(L,V+T/2,E),J.castShadow=J.receiveShadow=!0,A.add(J),J},f=(A,U,D)=>{let T=document.createElement("canvas"),L=t.walk?3:1;T.width=A*L,T.height=U*L;let V=T.getContext("2d");V.scale(L,L),D(V,A,U);let E=new pn(T);return E.colorSpace=Ce,E.anisotropy=4,E.redraw=z=>{V.clearRect(0,0,A,U),z(V,A,U),E.needsUpdate=!0},E},u=(A,U,D,T,L,V,E,z)=>{let Y=new te(new Fe(D,T),new Ze({map:U}));return Y.position.set(L,V,E),Y.rotation.y=z||0,A.add(Y),Y},d='"Noto Sans Thai Variable","Noto Sans Thai",sans-serif',m=(A,U,D,T,L,V,E,z,Y)=>{let J=D/2,ut=L/2,bt=[-J,0,ut,J,0,ut,J,T,0,-J,0,ut,J,T,0,-J,T,0,J,0,-ut,-J,0,-ut,-J,T,0,J,0,-ut,-J,T,0,J,T,0,J,0,ut,J,0,-ut,J,T,0,-J,0,-ut,-J,0,ut,-J,T,0,-J,0,-ut,J,0,-ut,J,0,ut,-J,0,-ut,J,0,ut,-J,0,ut],Ot=new me;Ot.setAttribute("position",new Zt(bt,3)),Ot.computeVertexNormals();let yt=new te(Ot,c(U,Y));return yt.position.set(V,E,z),yt.castShadow=!0,yt.receiveShadow=!0,A.add(yt),yt},y=new De;r.add(y);let p=(A,U,D,T)=>{let L=new te(new Ks(.25,.75,4,10),c(T));L.position.set(A,U+.65,D),L.castShadow=!0,y.add(L);let V=new te(new Nn(.21,12,10),c(15317391));V.position.set(A,U+1.5,D),V.castShadow=!0,y.add(V)};l(y,2765168,52,1.2,42,0,-1.2,2),l(y,10272906,52,.12,42,0,0,2),l(y,5659502,52,.14,6.4,0,.04,19.6);for(let A=-24;A<25;A+=4)l(y,16052710,2,.02,.18,A,.18,19.6).castShadow=!1;l(y,14276300,52,.22,1.4,0,.04,15.6),[-9.4,-13.4].forEach(A=>{l(y,10722448,52,.28,3,0,.04,A);for(let U=-25.4;U<25.6;U+=1.15)l(y,7166537,.42,.12,2.3,U,.3,A).castShadow=!1;[-.72,.72].forEach(U=>l(y,13620188,52,.16,.13,0,.4,A+U).castShadow=!1)}),l(y,14209990,44,.95,3.2,0,.04,-6),l(y,16756768,44,.03,.28,0,.99,-7.2).castShadow=!1,l(y,15196885,34,.42,9.6,0,.06,-.3),l(y,14472904,46,.16,5.2,0,.06,7);let g=16050379,v=8080175,R=11817788;l(y,g,18.4,4.2,.3,0,.48,-4.2),[-9.1,9.1].forEach(A=>l(y,g,.3,4.2,7,A,.48,-.8)),[-9.1,-5.4,-2,2,5.4,9.1].forEach(A=>{l(y,v,.34,4.2,.34,A,.48,3.2),l(y,15326395,.6,.4,.6,A,.48,3.2)}),l(y,13608826,18,.03,7,0,.48,-.6).castShadow=!1;let w=new De;y.add(w),[-13,13].forEach(A=>{l(w,g,7.4,3.6,6.4,A,.48,-1),[-2,0,2].forEach(U=>{l(w,v,1.25,1.7,.1,A+U,1.5,2.22),l(w,C(),1.02,1.46,.12,A+U,1.62,2.24)}),m(w,R,8.4,2,8,A,4.1,-1)});function C(){return o.gl||(o.gl=new Ze({color:9418454,emissive:16762726,emissiveIntensity:0}))}let b=new De;y.add(b);let x={transparent:!0};m(b,R,20.8,3,11,0,4.7,-.6,x),m(b,10306609,14.6,2.6,7.4,0,6.35,-.6,x),l(b,16765818,14.9,.16,.2,0,8.94,-.6,x),l(b,v,20.8,.22,.22,0,4.6,4.85,x);let _=m(b,R,5.4,2.4,6.4,0,4.9,2.6,x);_.rotation.y=Math.PI/2;let N=f(768,176,()=>{}),P=f(512,176,()=>{}),B=l(b,1448506,7.6,1.66,.2,0,3.3,5.05,x),W=u(b,N,7.4,1.5,0,4.13,5.17);W.material=new Pe({map:N}),W.material.transparent=!0,[-15,15].forEach(A=>{l(y,1448506,.16,2.6,.16,A-1.6,.98,-5.1),l(y,1448506,.16,2.6,.16,A+1.6,.98,-5.1),l(y,16777215,3.9,1.36,.12,A,2.4,-5.1),u(y,P,3.7,1.2,A,3.08,-5.02)}),l(y,10117432,8,1.15,1.1,-4,.5,-2.9),l(y,15254670,8.2,.1,1.3,-4,1.65,-2.9),[-6.6,-4,-1.4].forEach((A,U)=>{l(y,C(),1.9,1.1,.08,A,1.95,-3),u(y,f(128,48,(D,T,L)=>{D.fillStyle="#161A3A",D.fillRect(0,0,T,L),D.fillStyle="#FFB020",D.font="600 30px "+d,D.textAlign="center",D.fillText("ช่อง "+(U+1),T/2,35)}),1.7,.6,A,3.45,-4.02)});let k=(A,U,D,T,L,V,E,z)=>(l(y,5001843,T+.2,L+.2,.1,A,U-L/2-.1,D-.07),u(y,f(320,Math.round(320*L/T),(Y,J,ut)=>{Y.fillStyle="#fff",Y.fillRect(0,0,J,ut),Y.fillStyle=z,Y.fillRect(0,0,J,58),Y.fillStyle="#fff",Y.font="700 32px "+d,Y.textAlign="center",Y.fillText(V,J/2,41),E(Y,J,ut)}),T,L,A,U,D));if(k(3.2,2.9,-3.98,2.2,1.7,"ผู้รับผิดชอบ",(A,U,D)=>{e(5)||(A.fillStyle="#CDD2E6",A.fillRect(22,80,86,110),A.fillStyle="#8a90b4",[90,120,150,180].forEach(T=>A.fillRect(126,T-4,170,12)))},"#1D4ED8"),k(6.6,2.9,-3.98,3,1.7,"ขั้นตอนรับบริการ",(A,U,D)=>{e(12)||[50,160,270].forEach((T,L)=>{A.fillStyle="#FFB020",A.beginPath(),A.arc(T,112,28,0,7),A.fill(),A.fillStyle="#161A3A",A.font="700 34px "+d,A.textAlign="center",A.fillText(L+1,T,124),L<2&&(A.fillStyle="#8a90b4",A.fillRect(T+36,108,38,8))})},"#0F766E"),e(4)?(l(y,16756768,.34,.03,1.1,0,.5,4).castShadow=!1,l(y,12163690,.34,.03,.8,.1,.5,1.6).castShadow=!1):l(y,16756768,.34,.03,7.2,0,.5,1).castShadow=!1,e(4)||(l(y,16756768,4.2,.03,.34,-2,.5,-1.7).castShadow=!1),l(y,15254670,2.2,.1,1.1,-7.4,1.18,.6),[-8.3,-6.5].forEach(A=>l(y,v,.1,.7,.9,A,.5,.6)),l(y,16777215,.5,.22,.36,-7.7,1.28,.6),l(y,3448996,.5,.3,.36,-7,1.28,.6),e(6)&&[[-7.9,1.5,.8],[-7.1,1.6,.7],[-7.6,1.5,.6]].forEach((A,U)=>l(y,13081186,A[2],.62,A[2],A[0],.5+(U===2?.62:0),A[1])),l(y,1448506,1.9,1.05,.8,-3.6,.5,1.4),l(y,16756768,2,.09,.95,-3.6,1.55,1.4),l(y,16119547,.7,1.5,.5,1.5,.5,.6),l(y,e(10)?1316383:2450411,.5,.42,.04,1.5,1.42,.87),n&&u(y,f(200,e(10)?120:160,(A,U,D)=>{A.fillStyle=e(10)?"#fff":"#2563EB",A.fillRect(0,0,U,D),A.fillStyle=e(10)?"#C2251E":"#fff",A.textAlign="center",A.font="700 "+(e(10)?44:34)+"px "+d,A.fillText(e(10)?"เครื่องเสีย":"กดรับบัตรคิว",U/2,e(10)?76:62),e(10)||(A.font="700 56px "+d,A.fillText("A012",U/2,128))}),e(10)?.6:.48,e(10)?.36:.4,1.5,e(10)?1.35:1.63,.9),[[-.9,-.4],[-.9,-1.2],[1.2,-.4],[1.2,-1.2]].forEach(A=>{h(y,13214266,.05,.95,A[0]-1.6,.5,A[1]),h(y,13214266,.2,.06,A[0]-1.6,.5,A[1])}),[-.4,-1.2].forEach(A=>l(y,13710392,2.1,.09,.04,-1.45,1.32,A)),e(8)){let A=new De;l(A,3108784,4,.12,.7,0,0,0),l(A,3108784,4,.7,.1,0,.15,-.36),A.position.set(5.6,.78,.2),A.rotation.z=.2,y.add(A),l(y,8225433,.1,.45,.6,4,.5,.2)}(e(8)?[-1.6]:[-1.6,.2]).forEach(A=>{l(y,3108784,4,.12,.7,5.6,.95,A),l(y,3108784,4,.7,.1,5.6,1.1,A-.36),[4,7.2].forEach(U=>l(y,8225433,.1,.45,.6,U,.5,A))}),l(y,16119547,.7,1.1,.6,8.3,.5,-2.8),e(8)||h(y,8373484,.27,.6,8.3,1.6,-2.8),h(y,8225433,.06,1,7.4,.5,2);let Q=u(y,f(256,150,(A,U,D)=>{A.fillStyle=e(13)?"#0b0c12":"#161A3A",A.fillRect(0,0,U,D),!e(13)&&[["#22B67A",1],["#FFB020",0],["#E5484D",-1]].forEach((T,L)=>{let V=46+L*82;A.fillStyle=T[0],A.beginPath(),A.arc(V,75,34,0,7),A.fill(),A.fillStyle="#161A3A",A.beginPath(),A.arc(V-12,66,4.5,0,7),A.arc(V+12,66,4.5,0,7),A.fill(),A.strokeStyle="#161A3A",A.lineWidth=5,A.beginPath(),T[1]>0?A.arc(V,76,15,.4,2.7):T[1]<0?A.arc(V,98,15,3.6,5.8):(A.moveTo(V-12,88),A.lineTo(V+12,88)),A.stroke()})}),1.4,.82,7.4,1.85,2.06);Q.rotation.x=-.25,l(y,1448506,1.5,.9,.06,7.4,1.4,1.96).rotation.x=-.25;let F=(A,U,D,T)=>h(y,T||5001843,.09,D,A,.05,U);F(-10.6,6,4.4,1448506);let Z=f(256,256,A=>{A.fillStyle="#161A3A",A.beginPath(),A.arc(128,128,126,0,7),A.fill(),A.fillStyle="#fff",A.beginPath(),A.arc(128,128,108,0,7),A.fill(),A.strokeStyle="#161A3A",A.lineCap="round";for(let L=0;L<12;L++){let V=L*Math.PI/6;A.lineWidth=L%3?6:12,A.beginPath(),A.moveTo(128+92*Math.sin(V),128-92*Math.cos(V)),A.lineTo(128+76*Math.sin(V),128-76*Math.cos(V)),A.stroke()}let U=new Date,D=U.getMinutes()/60*2*Math.PI;[[(U.getHours()%12+U.getMinutes()/60)/12*2*Math.PI,50,14],[D,74,9]].forEach(L=>{A.lineWidth=L[2],A.beginPath(),A.moveTo(128,128),A.lineTo(128+L[1]*Math.sin(L[0]),128-L[1]*Math.cos(L[0])),A.stroke()})}),G=new te(new mn(1,1,.34,28),c(1448506));G.rotation.x=Math.PI/2,G.position.set(-10.6,5.1,6),G.castShadow=!0,y.add(G);let st=u(y,Z,1.96,1.96,-10.6,5.1,6.18);st.material.transparent=!0,l(y,5001843,.14,2.7,.14,-21.4,.1,13),l(y,5001843,.14,2.7,.14,-16.6,.1,13),l(y,2450411,5.8,.16,2.2,-19,2.8,13.2),l(y,10117432,3.8,.12,.7,-19,.7,13);{let A=new De;l(A,13710392,2.1,1.5,2,2.7,.55,0),l(A,10275818,.1,.7,1.7,3.76,1.25,0),l(A,13710392,4,.9,2,-.3,.55,0),l(A,16050379,4.2,.14,2.2,-.3,2.6,0),[[-2.2,.9],[-2.2,-.9],[1.6,.9],[1.6,-.9]].forEach(U=>l(A,16050379,.09,1.3,.09,U[0],1.4,U[1])),[-1.5,2.6].forEach(U=>[-1,1].forEach(D=>{let T=h(A,2237754,.46,.3,U,.3,D);T.rotation.x=Math.PI/2})),A.position.set(-17.6,.05,18.2),t.bare||y.add(A)}F(-4.6,10.6,3.6);let H=new De;y.add(H),e(3)&&(H.position.set(-3.1,1.15,10.75),H.rotation.z=1.2),[["ชานชาลา",1920728,3.1],["ห้องน้ำ",1920728,2.45]].forEach(A=>{l(H,A[1],2.5,.52,.1,e(3)?0:-4.6,A[2]-.05-(e(3)?2.6:0),e(3)?0:10.6),u(H,f(256,54,(U,D,T)=>{U.fillStyle="#1D4ED8",U.fillRect(0,0,D,T),U.fillStyle="#fff",U.font="600 36px "+d,U.textAlign="center",U.fillText(A[0],D/2,39)}),2.44,.5,e(3)?0:-4.6,A[2]+.21-(e(3)?2.6:0),e(3)?.06:10.66)});let K=new Ze({color:16774877,emissive:16764784,emissiveIntensity:0});if([[-14.6,8.6],[11.4,6.6],[-22,-5.4],[22,-5.4]].forEach(A=>{F(A[0],A[1],4.6,2765168);let U=new te(new Nn(.36,14,10),K);U.position.set(A[0],4.9,A[1]),y.add(U)}),F(-13,9,2.4),e(7)||(l(y,2006634,1.7,1.7,.1,-13,1.8,9),u(y,f(200,200,A=>{A.fillStyle="#1E9E6A",A.fillRect(0,0,200,200),A.fillStyle="#fff",[[100,62],[62,82],[138,82]].forEach(U=>{A.beginPath(),A.arc(U[0],U[1],15,0,7),A.fill(),A.fillRect(U[0]-13,U[1]+18,26,38)}),A.font="700 32px "+d,A.textAlign="center",A.fillText("จุดรวมพล",100,180)}),1.62,1.62,-13,2.65,9.06)),F(9.4,8,2.2),!e(14))l(y,16777215,1.5,1.5,.1,9.4,1.7,8),u(y,f(200,200,A=>{A.fillStyle="#fff",A.fillRect(0,0,200,200),A.fillStyle="#22253a",A.fillRect(50,92,80,18),A.fillStyle="#E5484D",A.fillRect(134,92,14,18),A.strokeStyle="#D13438",A.lineWidth=16,A.beginPath(),A.arc(100,100,76,0,7),A.moveTo(47,47),A.lineTo(153,153),A.stroke()}),1.42,1.42,9.4,2.45,8.06);else{p(10.4,.2,8.4,5988464);let A=(U,D,T)=>{let L=new te(new Nn(T,10,8),new Pe({color:14672874,transparent:!0,opacity:.55}));L.position.set(U,D,8.7),y.add(L)};A(10.55,1.95,.1),A(10.7,2.2,.16),A(10.9,2.5,.22)}l(y,15196885,6.4,.3,6,20,.06,1),l(y,14674419,5.4,3,4.6,20,.36,.6),m(y,4157343,6.4,1.4,6,20,3.36,.6),[[18.7,"ชาย","#1D4ED8"],[21.3,"หญิง","#D6336C"]].forEach(A=>{l(y,5001843,1.2,2.1,.08,A[0],.36,2.92),u(y,f(128,64,(U,D,T)=>{U.fillStyle=A[2],U.fillRect(0,0,D,T),U.fillStyle="#fff",U.font="700 40px "+d,U.textAlign="center",U.fillText(A[1],D/2,46)}),1.1,.55,A[0],2.86,2.97)}),l(y,6975362,14.4,.12,5.4,16.6,.1,11.8);for(let A=0;A<5;A++)l(y,16777215,.12,.02,4.6,10+A*3.3,.22,11.8).castShadow=!1;l(y,2450411,3.1,.02,4.6,11.65,.22,11.8).castShadow=!1;let ct=u(y,f(200,200,A=>{A.strokeStyle=A.fillStyle="#fff",A.lineCap=A.lineJoin="round",A.beginPath(),A.arc(92,36,15,0,7),A.fill(),A.lineWidth=15,A.beginPath(),A.moveTo(92,62),A.lineTo(94,112),A.lineTo(134,112),A.lineTo(150,158),A.moveTo(94,86),A.lineTo(128,86),A.stroke(),A.lineWidth=12,A.beginPath(),A.arc(90,128,42,1,4.2),A.stroke()}),2.2,2.2,11.65,.27,11.9);ct.material.transparent=!0,ct.rotation.x=-Math.PI/2,e(9)&&(l(y,16761856,2.6,.9,.06,20,.75,3.3),u(y,f(260,90,(A,U,D)=>{A.fillStyle="#FFC400",A.fillRect(0,0,U,D),A.fillStyle="#161A3A",A.font="700 46px "+d,A.textAlign="center",A.fillText("ปิดปรับปรุง",U/2,60)}),2.5,.86,20,1.2,3.34),[18.9,21.1].forEach(A=>l(y,5001843,.08,.8,.08,A,.1,3.3)));let ft=(A,U,D)=>{l(y,D,1.9,.75,3.9,A,.45,U),l(y,2240591,1.7,.62,2,A,1.2,U+.1),l(y,D,1.72,.08,1.9,A,1.82,U+.1),[-.95,.95].forEach(T=>[-1.2,1.25].forEach(L=>{let V=h(y,2237754,.36,.22,A+T,.27,U+L);V.rotation.z=Math.PI/2}))};ft(15,11.9,16119547),e(15)&&ft(11.65,11.9,14239772),ft(21.6,11.7,8160969),[[-22,3],[-19.5,-2.4],[-20.6,8],[24.6,7.4],...t.bare||n?[]:[[-9,13],[3.4,13.4]],[24.6,-2.6]].forEach((A,U)=>{h(y,8084028,.2,1.5,A[0],.05,A[1]);let D=new te(new Nn(1.35+U%3*.2,10,8),c(U%2?6265436:5212759));D.position.set(A[0],2.6,A[1]),D.scale.y=1.15,D.castShadow=!0,y.add(D)}),e(11)?u(y,f(220,90,(A,U,D)=>{A.fillStyle="#fff",A.fillRect(0,0,U,D),A.fillStyle="#161A3A",A.font="700 34px "+d,A.textAlign="center",A.fillText("พักกลางวัน",U/2,57)}),.9,.37,-3.6,1.85,1.5):p(-3.6,.5,.6,10165294),p(-1.9,.5,-1.95,3116931),p(-1.2,.5,-.85,14254884),p(-6.4,.5,-3.6,1448506),p(5,1,-1.6,5793476),p(-19.8,.1,12.6,11754118),t.bare||p(2,.2,8.4,5793476),p(-16,1,-6,14254884);let vt=new De;y.add(vt);let tt=n?[]:[new je(new X(1,0,0),25.9),new je(new X(-1,0,0),25.9)],gt=(A,U)=>new Ze({color:A,clippingPlanes:tt,clipShadows:!0,...U}),Mt=gt(16756768),wt=gt(1448506),_t=gt(10275818,{emissive:16764784,emissiveIntensity:0}),Ct=gt(13225435);for(let A=0;A<3;A++){let U=(A-1)*13;l(vt,Mt,12.6,2.5,2.7,U,1,0),l(vt,wt,12.62,.5,2.74,U,.9,0),l(vt,Ct,12.2,.3,2.4,U,3.5,0);for(let D=-4.6;D<5;D+=2.3)l(vt,_t,1.5,.95,2.78,U+D,2.15,0).castShadow=!1;[-4.4,4.4].forEach(D=>l(vt,wt,2.4,.6,2.2,U+D,.45,0))}vt.position.set(0,0,-9.4);let It=A=>{let U=new Map;[...A.children].concat(A===y?y.children.filter(D=>D.isGroup&&D!==b&&D!==w&&D!==vt).flatMap(D=>(D.updateMatrixWorld(!0),D.children.map(T=>(T.pm=D.matrix,T)))):[]).forEach(D=>{if(!D.isMesh||D.material.map)return;let T=D.material.uuid+D.castShadow;(U.get(T)||U.set(T,[]).get(T)).push(D)}),U.forEach(D=>{if(D.length<2)return;let T=Uu(D.map(V=>{V.updateMatrix();let E=V.geometry.index?V.geometry.toNonIndexed():V.geometry.clone();return E.deleteAttribute("uv"),E.applyMatrix4(V.matrix),V.pm&&E.applyMatrix4(V.pm),E})),L=new te(T,D[0].material);L.castShadow=D[0].castShadow,L.receiveShadow=!0,D.forEach(V=>{V.parent.remove(V),V.geometry.dispose()}),A.add(L)})};if(It(y),It(w),It(vt),n){let A=(E,z,Y,J,ut,bt,Ot,yt,Jt)=>{l(y,5001843,J+.12,ut+.12,.08,E,Y-.06,z),u(y,f(360,Math.round(360*ut/J),(St,At,Ft)=>{St.fillStyle="#fff",St.fillRect(0,0,At,Ft),St.fillStyle=yt,St.fillRect(0,0,At,58),St.fillStyle="#fff",St.font="700 32px "+d,St.textAlign="center",St.fillText(bt,At/2,41),!Jt&&(St.fillStyle="#161A3A",Ot.forEach((he,we)=>{St.font=(we?"500 27px ":"700 34px ")+d,St.fillText(he,At/2,108+we*42)}))}),J,ut,E,Y+ut/2,z+.06)};A(-10.6,6.12,1.7,2,1.25,"เวลาให้บริการ",["08.30 ถึง 16.30 น.","ทุกวัน ไม่พักเที่ยง"],"#161A3A",e(1)),F(-15.4,13.4,2.6),A(-15.4,13.5,1.5,1.7,1.2,"รถสาธารณะ",["สาย 1  ตลาด","สาย 2  โรงพยาบาล"],"#2563EB",e(2));let U=new te(new Fe(600,600),c(9681792));U.rotation.x=-Math.PI/2,U.position.y=.03,U.receiveShadow=!0,r.add(U),[-1,1].forEach(E=>{l(y,5659502,170,.14,6.4,E*111,.04,19.6).castShadow=!1,l(y,14276300,170,.22,1.4,E*111,.04,15.6).castShadow=!1,[-9.4,-13.4].forEach(z=>{l(y,10722448,170,.28,3,E*111,.04,z).castShadow=!1,[-.72,.72].forEach(Y=>l(y,13620188,170,.16,.13,E*111,.4,z+Y).castShadow=!1)});for(let z=28;z<60;z+=4)l(y,16052710,2,.02,.18,E*z,.18,19.6).castShadow=!1}),l(y,14276300,392,.22,1.6,0,.04,23.7).castShadow=!1;let D=[15321504,13229032,15785912,14205916,13163716],T=[11817788,3108784,4164202,14254884];for(let E=-9;E<10;E++){let z=E*7.2,Y=5.6+(E*7+63)%3*1.3;l(y,D[(E+20)%5],7,Y,7,z,.05,29),l(y,T[(E+20)%4],6.8,.16,2,z,2.9,24.8),l(y,4870512,5.6,2.4,.1,z,.2,25.47),[-1.8,1.8].forEach(J=>l(y,6258336,1.5,1.3,.1,z+J,3.7,25.47))}let L=7,V=()=>(L=L*16807%2147483647)/2147483647;for(let E=0;E<70;E++){let z=V()<.5,Y=z?(V()<.5?-1:1)*(28+V()*70):(V()-.5)*150,J=z?-6+V()*20:-19-V()*55,ut=1.3+V()*1.5;if(Math.abs(J+11.4)<5)continue;h(y,8084028,.24,ut*1.3,Y,.05,J);let bt=new te(new Nn(ut,9,7),c(E%2?6265436:5212759));bt.position.set(Y,ut*2,J),bt.castShadow=!1,y.add(bt)}for(let E=0;E<9;E++){let z=new te(new Nn(30+V()*26,18,10),c(E%2?8825776:8102044));z.scale.y=.42,z.position.set(-190+E*47,-3,-150-V()*30),r.add(z)}}let rt=new Yn(16777215,12170399,2),xt=new Ci(16773590,2.5);xt.position.set(-20,34,26),xt.castShadow=!0,xt.shadow.mapSize.set(2048,2048),Object.assign(xt.shadow.camera,{left:-32,right:32,top:30,bottom:-26,near:5,far:90}),xt.shadow.bias=-8e-4,xt.shadow.normalBias=.04,r.add(rt,xt);let et=[[0,3.6,.5,60],[-13,4.6,10,34],[14,4.6,9,34]].map(A=>{let U=new Ii(16762219,0,20,1.7);return U.position.set(A[0],A[1],A[2]),U.f=A[3],r.add(U),U}),j=new te(new Ti(1.35,1.6,40),new Pe({color:16756768,side:Be,transparent:!0,depthTest:!1}));j.rotation.x=-Math.PI/2,j.renderOrder=5,j.visible=!1,r.add(j);let at=[[-10.6,6.8,6],[-18,3.9,14.6],[-4.6,4.5,10.6],[0,1.4,3.4,1],[3.2,4.3,-3.9,1],[-7.4,2.5,.6,1],[-13,4.2,9],[4.4,2.6,-1.4,1],[20,5.4,1.6],[1.5,2.9,.6,1],[-3.6,2.9,1.2,1],[6.9,4.3,-3.9,1],[7.4,3.1,2,1],[9.4,4,8],[11.65,1.7,11.9]],lt={az:.3,el:.55,d:88,x:0,y:.4,z:2.6,roof:0,train:0,n:0};t.view&&Object.assign(lt,t.view);let ht={...lt},dt={...lt},Ut=null,Rt=0,Ht=0,Gt=0,Yt=1,O=1,le=1,ee=0,ce=matchMedia("(prefers-reduced-motion:reduce)").matches;function Tt(){n||(a.position.set(ht.x+ht.d*Math.cos(ht.el)*Math.sin(ht.az),ht.y+ht.d*Math.sin(ht.el),ht.z+ht.d*Math.cos(ht.el)*Math.cos(ht.az)),a.lookAt(ht.x,ht.y,ht.z)),b.position.y=ht.roof*6,b.visible=ht.roof<.985,b.traverse(D=>{D.material&&(D.material.opacity=1-ht.roof,D.castShadow=ht.roof<.5&&D!==W)});let A=1-ht.train;vt.position.x=2-60*(1-A),vt.visible=A>.02;let U=ht.n;rt.intensity=2-1.35*U,xt.intensity=2.5-2.05*U,xt.color.setHex(16773590).lerp(new Xt(9413887),U),rt.color.setHex(16777215).lerp(new Xt(9938431),U),et.forEach(D=>D.intensity=D.f*U),n&&(et[0].intensity=30,rt.intensity=2.35),K.emissiveIntensity=1.6*U,_t.emissiveIntensity=.9*U,C().emissiveIntensity=.8*U}let fe=new X;function Vt(){Tt(),Yt&&(s.shadowMap.needsUpdate=!0,Yt=0),s.render(r,a),t.place(at.map(A=>(fe.set(A[0],A[1],A[2]).project(a),[(fe.x+1)/2*O,(1-fe.y)/2*le,fe.z]))),pt.frames++}function qt(A){if(Gt=0,Ut){let U=Math.min(1,(A-Rt)/Ht),D=U<.5?4*U*U*U:1-Math.pow(-2*U+2,3)/2;for(let T in ht)ht[T]=Ut[T]+(dt[T]-Ut[T])*D;(Ut.roof!==dt.roof||Ut.train!==dt.train)&&(Yt=1),U>=1&&(Ut=null)}Vt(),Ut&&(Gt=requestAnimationFrame(qt))}function I(){n||Gt||(Gt=requestAnimationFrame(qt))}function S(A){if(ce){Object.assign(ht,dt),Ut=null,Yt=1,I();return}Ut={...ht},Rt=performance.now(),Ht=A,I()}function $(){if(O=i.clientWidth,le=i.clientHeight,!!O){if(s.setSize(O,le),a.aspect=O/le,a.fov=O/le<1.35?Math.min(50,27*1.45/(O/le)):27,t.off){let A=t.off();a.setViewOffset(O,le,A[0],A[1],O,le)}a.updateProjectionMatrix(),Ut||Vt()}}let mt=null;s.domElement.style.touchAction="pan-y",n?s.domElement.style.touchAction="none":(s.domElement.addEventListener("pointerdown",A=>{mt={x:A.clientX,y:A.clientY,az:ht.az,el:ht.el},Ut=null,s.domElement.setPointerCapture(A.pointerId)}),s.domElement.addEventListener("pointermove",A=>{mt&&(ht.az=dt.az=Math.max(-1.15,Math.min(1.15,mt.az-(A.clientX-mt.x)*.006)),A.pointerType!=="touch"&&(ht.el=dt.el=Math.max(.2,Math.min(1.25,mt.el+(A.clientY-mt.y)*.005))),I())}),["pointerup","pointercancel"].forEach(A=>s.domElement.addEventListener(A,()=>mt=null)));let pt={frames:0,R:s,size:$,raw:{S:r,C:a,T:vt,P:at,V:ht,A:dt,apply:Tt,F:d},station(A,U,D){let T=(L,V,E,z,Y)=>{L.redraw((J,ut,bt)=>{J.fillStyle=z,J.fillRect(0,0,ut,bt),J.fillStyle=Y,J.textAlign="center";let Ot=Math.round(bt*.5);do J.font="700 "+Ot+"px "+d,Ot-=4;while(J.measureText(A).width>ut-40);J.fillText(A,ut/2,bt*.55),J.font="500 "+Math.round(bt*.22)+"px "+d,J.fillText(U,ut/2,bt*.86)})};T(N,0,0,"#161A3A","#FFFFFF"),T(P,0,0,"#FFFFFF","#161A3A"),w.visible=D!==3&&D!==4,ht.train=1,dt.train=0,Yt=1,S(1500)},focus(A){let U=at[A];Object.assign(dt,{x:U[0],y:Math.max(1,U[1]*.45),z:U[2],d:U[3]?30:34,el:U[3]?.62:.42,az:A===4||A===11?.12:.36,roof:U[3]?1:0}),j.visible=!0,j.position.set(U[0],U[3]?.6:A===8?.4:.3,U[2]+(A===4||A===11?1:0)),S(850)},view(A,U){Object.assign(dt,A),S(U)},set(A){Object.assign(ht,A),Object.assign(dt,A),Ut=null,I()},base:lt,home(A){Object.assign(dt,lt,{n:dt.n,roof:A?1:0,train:0}),j.visible=!1,S(800)},roof(A){dt.roof=A?1:0,S(600)},get roofOn(){return dt.roof<.5},night(A,U){dt.n=A?1:0,U?(ht.n=dt.n,I()):S(500)},stats:()=>s.info.render};return n||($(),window.ResizeObserver&&new ResizeObserver($).observe(i)),pt}function Lo(i,t,e,n,s){let r=t.domElement,a=new X(s.start[0],0,s.start[1]),o=s.start[2]||0,c=s.start[3]||0,l=s.h(a.x,a.z),h={},f=[0,0],u=null,d=[],m=null,y=0,p=0,g=!1,v=0,R=null,w=0,C=0,b=0,x=new or,_=new Et;n.rotation.order="YXZ",n.near=.08,n.far=420,n.fov=68;let N=(H,K)=>{let ft=s.bounds;return H<ft[0]||H>ft[1]||K<ft[2]||K>ft[3]?!0:s.blocks.some(vt=>H>vt[0]-.36&&H<vt[1]+.36&&K>vt[2]-.36&&K<vt[3]+.36)};function P(H){if(y=0,g)return;let K=Math.min(.05,(H-p)/1e3||.016);p=H;let ct=0,ft=0,vt=!1;if(s.lock())u=null;else{(h.KeyW||h.KeyS||h.KeyA||h.KeyD||f[0]||f[1])&&(d=[]);let Mt=(h.KeyW||h.ArrowUp?1:0)-(h.KeyS||h.ArrowDown?1:0)-f[1],wt=(h.KeyD?1:0)-(h.KeyA?1:0)+f[0],_t=(h.ArrowLeft||h.KeyQ?1:0)-(h.ArrowRight||h.KeyE?1:0);if(_t&&(o+=_t*1.9*K,vt=!0,R=null),Mt||wt){u=null,R=null;let Ct=Math.max(1,Math.hypot(Mt,wt));ct=(-Math.sin(o)*Mt+Math.cos(o)*wt)/Ct,ft=(-Math.cos(o)*Mt-Math.sin(o)*wt)/Ct}else if(u){let Ct=u[0]-a.x,It=u[1]-a.z,rt=Math.hypot(Ct,It);if(rt<(d.length?.35:.12))u=d.shift()||null,!u&&m!=null&&(R=m,m=null);else{let xt=d.length?1:Math.min(1,rt/.7);ct=Ct/rt*xt,ft=It/rt*xt}}}if(ct||ft){let Mt=(h.ShiftLeft?6.4:4.1)*K,wt=a.x+ct*Mt,_t=a.z+ft*Mt,Ct=a.x,It=a.z;N(wt,_t)?N(wt,a.z)?N(a.x,_t)||(a.z=_t):a.x=wt:(a.x=wt,a.z=_t),Math.hypot(a.x-Ct,a.z-It)<Mt*.12?u=null:v+=K*9,vt=!0}if(R!=null){let Mt=R-o;for(;Mt>Math.PI;)Mt-=2*Math.PI;for(;Mt<-Math.PI;)Mt+=2*Math.PI;Math.abs(Mt)<.01&&Math.abs(w-c)<.01?R=null:(o+=Mt*Math.min(1,K*5),c+=(w-c)*Math.min(1,K*4),vt=!0)}let tt=s.h(a.x,a.z);Math.abs(tt-l)>.002&&(l+=(tt-l)*Math.min(1,K*12),vt=!0),n.position.set(a.x,l+1.62+(s.still?0:Math.sin(v)*.025),a.z),n.rotation.set(c,o,0),n.updateMatrixWorld();let gt=s.tick(K,a,o,c);t.render(e,n),C++,K>.034&&++b===50&&t.setPixelRatio(1),(vt||gt||h.any||f[0]||f[1]||u||R!=null)&&B()}let B=()=>{!y&&!g&&(performance.now()-p>120&&(p=performance.now()),y=requestAnimationFrame(P))};function W(){let H=i.clientWidth,K=i.clientHeight;H&&(t.setSize(H,K),n.aspect=H/K,n.fov=H<K?82:68,n.clearViewOffset(),n.updateProjectionMatrix(),B())}let k=H=>{/INPUT|SELECT/.test(H.target.tagName)||/^(Key[WASDQE]|Arrow|Shift)/.test(H.code)&&(H.code.startsWith("Arrow")&&H.preventDefault(),h[H.code]=1,h.any=1,B())},Q=H=>{delete h[H.code],delete h.any,Object.keys(h).length&&(h.any=1)},F=()=>{h={}};addEventListener("keydown",k),addEventListener("keyup",Q),addEventListener("blur",F);let Z=null;r.addEventListener("pointerdown",H=>{Z||(Z=[H.pointerId,H.clientX,H.clientY,o,c,0],r.setPointerCapture(H.pointerId))}),r.addEventListener("pointermove",H=>{if(!Z||Z[0]!==H.pointerId)return;let K=H.clientX-Z[1],ct=H.clientY-Z[2];!Z[5]&&Math.hypot(K,ct)<6||(Z[5]=1,R=null,o=Z[3]+K*.0052,c=Math.max(-1.1,Math.min(1.1,Z[4]+ct*.0042)),B())}),r.addEventListener("pointerup",H=>{if(!Z||Z[0]!==H.pointerId)return;let K=Z[5];if(Z=null,K||s.lock())return;let ct=r.getBoundingClientRect();if(_.set((H.clientX-ct.left)/ct.width*2-1,1-(H.clientY-ct.top)/ct.height*2),x.setFromCamera(_,n),s.click&&s.click(x))return;let ft=x.ray.direction,vt=x.ray.origin;if(ft.y>-.02)return;let tt=(l-vt.y)/ft.y;tt>40||(d=[],m=null,u=[vt.x+ft.x*tt,vt.z+ft.z*tt],B())}),r.addEventListener("pointercancel",()=>Z=null);let G=s.joy;if(G){let H=null,K=G.firstElementChild,ct=vt=>{let tt=G.getBoundingClientRect(),gt=(vt.clientX-tt.left-tt.width/2)/(tt.width/2),Mt=(vt.clientY-tt.top-tt.height/2)/(tt.height/2),wt=Math.hypot(gt,Mt);wt>1&&(gt/=wt,Mt/=wt),f=[gt,Mt],K.style.transform="translate("+gt*30+"px,"+Mt*30+"px)",B()},ft=()=>{H=null,f=[0,0],K.style.transform=""};G.addEventListener("pointerdown",vt=>{H=vt.pointerId,G.setPointerCapture(H),ct(vt)}),G.addEventListener("pointermove",vt=>{vt.pointerId===H&&ct(vt)}),G.addEventListener("pointerup",ft),G.addEventListener("pointercancel",ft)}let st=new ResizeObserver(W);return st.observe(i),p=performance.now(),W(),{kick:B,p:a,get yaw(){return o},goto(H,K,ct,ft,vt,tt){if(d=(tt||[]).concat([[H,K]]),u=d.shift(),m=null,R=null,ct!=null){if(m=Math.atan2(-(ct-H),-(ft-K)),w=vt==null?0:Math.max(-.6,Math.min(.3,Math.atan2(vt-s.h(H,K)-1.62,Math.hypot(ct-H,ft-K))-.17)),!d.length&&Math.hypot(H-a.x,K-a.z)<.3)R=m,m=null;else if(!s.still&&u){let gt=u;R=Math.atan2(-(gt[0]-a.x),-(gt[1]-a.z))}}B()},set(H,K,ct,ft){a.x=H,a.z=K,o=ct,c=ft||0,u=null,R=null,l=s.h(H,K),B()},get frames(){return C},stop(){g=!0,st.disconnect(),removeEventListener("keydown",k),removeEventListener("keyup",Q),removeEventListener("blur",F),cancelAnimationFrame(y),t.dispose(),t.forceContextLoss()}}}function Du(i,t,e){let n=document.createElement("canvas");n.width=4,n.height=256;let s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,256);r.addColorStop(0,i),r.addColorStop(.49,t),r.addColorStop(1,e),s.fillStyle=r,s.fillRect(0,0,4,256);let a=new pn(n);return a.colorSpace=Ce,a.mapping=Ni,a}function Fu(i,t){let e=Nu(i,{walk:1,bare:0,bad:t.bad,place(){},off:null}),{S:n,C:s,T:r,P:a,V:o,apply:c}=e.raw,l=e.R;e.station(t.name,t.en,3),o.roof=0,o.n=0,o.train=0,e.raw.A.roof=0,n.background=Du("#4f8fd8","#d3e6f6","#d3e6f6"),n.fog=new Xn(13887222,55,230);let h=a.map(v=>new X(...v));h[0].set(-10.6,2.4,6),h[1].set(-15.4,2.1,13.4),h[2].set(-4.6,2.4,10.6),h[3].set(0,.7,2.6),h[4].set(3.2,2.1,-3.9),h[5].set(-7.4,1.5,.6),h[6].set(-13,2.5,9),h[7].set(5.6,1.3,-.2),h[8].set(20,2.2,2.9),h[9].set(1.5,1.7,.6),h[10].set(-3.6,1.7,1.2),h[11].set(6.6,2.1,-3.9),h[12].set(7.4,1.9,2),h[13].set(9.6,2.2,8.1),h[14].set(11.65,.9,11.9);let f=[[-10.6,9.2],[-14.6,16.6],[-4.6,13.4],[.6,5.8],[3.2,-1.9],[-6.2,2.4],[-13,11.8],[4.8,2.6],[20,6],[1.5,3],[-3.6,4],[6.9,-2.6],[7.4,4.6],[9.4,11],[11.65,16.2]],u=0,d=new X,m=innerWidth<760?5.2:4.6,y=2,p=Lo(i,l,n,s,{start:[1.6,14.6,.12,.02],still:t.still,lock:t.lock,joy:t.joy,bounds:[-24,24,-3.6,17.2],blocks:[[-9.3,-8.9,-4.4,2.8],[8.9,9.3,-4.4,2.8],[-8.1,.1,-3.5,-2.2],[-8.5,-6.3,0,1.2],[-4.6,-2.6,.9,1.9],[1.1,1.9,.3,.9],[3.6,7.6,-2.05,-1.2],[3.6,7.6,-.25,.6],[7.9,8.7,-3.2,-2.4],[7.2,7.6,1.8,2.2],[17.2,22.8,-1.8,3],[14,16,9.9,13.9],[20.6,22.6,9.7,13.7],[-21,-17,12.6,13.4],[-10.8,-10.4,5.8,6.2],[-4.8,-4.4,10.4,10.8],[9.2,9.6,7.8,8.2],[-13.2,-12.8,8.8,9.2],[-15.6,-15.2,13.2,13.6]].concat(t.bad.has(15)?[[10.7,12.6,9.9,13.9]]:[]),h:(v,R)=>Math.abs(v)<17&&R<4.5?.5:Math.abs(v)<23&&R<9.6||v>9.4&&R>9&&R<14.5?.22:.12,tick(v,R,w){let C=!1;if(u<1){u=Math.min(1,u+v/5.5);let B=1-Math.pow(1-u,3);C=!0,c(),r.visible=!0,r.position.x=2-90*(1-B),y=1}else y&&(c(),r.position.x=2,y=0);(u<1||y!==0||!e.fst)&&(l.shadowMap.needsUpdate=!0,e.fst=1);let b=-Math.sin(w),x=-Math.cos(w),_=-1,N=1e9,P=h.map((B,W)=>{let k=B.x-R.x,Q=B.z-R.z,F=Math.hypot(k,Q),Z=(k*b+Q*x)/(F||1);return F<m&&Z>.62&&F*(1.7-Z)<N&&(N=F*(1.7-Z),_=W),d.set(B.x,B.y+.75,B.z).project(s),[(d.x+1)/2*i.clientWidth,(1-d.y)/2*i.clientHeight,d.z<1&&Z>0,F]});return t.near(_,P),C}}),g=v=>{let R=[p.p.x,p.p.z],w=f[v],C=[],b=_=>_[0]>9&&_[1]>14.4&&_[0]<24,x=[R,w].map(_=>_[1]<4.6&&Math.abs(_[0])<9.5);if(Math.hypot(R[0]-w[0],R[1]-w[1])<2.2&&!(x[0]&&x[1]))return C;if(x[0]&&(R[1]<0?C.push([2.7,R[1]<-2.45?R[1]:Math.min(R[1],-2.6)>-3.5?-2.6:R[1]],[2.7,5.6]):C.push([R[0],5.6])),b(R)!==b(w)){let _=[[8.2,16],[8.2,6]];C.push(...b(R)?_:_.reverse())}return x[1]&&(w[1]<0?C.push([2.7,5.6],[2.7,-2.6]):C.push([w[0],5.6])),C};return{w:p,pos:h.map(v=>[v.x,v.z]),to(v){p.goto(f[v][0],f[v][1],h[v].x,h[v].z,h[v].y,g(v))},tp(v){p.set(f[v][0],f[v][1],Math.atan2(-(h[v].x-f[v][0]),-(h[v].z-f[v][1])),-.2)},stop(){p.stop()}}}var Uo=class extends dn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new _e;t.deleteAttribute("uv");let e=new oi({side:Oe}),n=new oi,s=new Ii(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new te(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ln(t,n,6),o=new Re;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new te(t,_s(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new te(t,_s(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new te(t,_s(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new te(t,_s(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new te(t,_s(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new te(t,_s(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function _s(i){return new Ze({color:0,emissive:16777215,emissiveIntensity:i})}function Ou(i,t,e){let n=new pi({antialias:!0});n.setPixelRatio(Math.min(devicePixelRatio||1,1.75)),n.toneMapping=lr,n.toneMappingExposure=1.15,i.prepend(n.domElement),n.domElement.style.touchAction="none";let s=new dn,r=new Ee,a=new Ss(n);s.environment=a.fromScene(new Uo,.03).texture,s.environmentIntensity=.42,s.background=new Xt(658728),s.fog=new Xn(658728,18,64),s.add(new Yn(10465535,1711957,.7));let o='"Noto Sans Thai Variable","Noto Sans Thai",sans-serif',c=(et,j,at,lt)=>new oi({color:et,metalness:j,roughness:at,...lt}),l=Math.max(30,20+Math.ceil((t.length-1)/2)*7.2),h=(et,j,at,lt,ht,dt)=>{let Ut=new te(et,j);return Ut.position.set(at,lt,ht),(dt||s).add(Ut),Ut},f=(et,j,at)=>{let lt=document.createElement("canvas");lt.width=et,lt.height=j,at(lt.getContext("2d"),et,j);let ht=new pn(lt);return ht.colorSpace=Ce,ht.anisotropy=8,ht},u=c(2108018,0,.9),d=c(16761405,1,.2),m=c(14015462,1,.18),y=c(13467461,1,.26),p=c(1448506,.2,.4),g=c(15328990,.05,.45),v=[y,m,d],R=h(new Fe(16,l+8),c(2830704,.35,.16),0,0,-l/2+4);R.rotation.x=-Math.PI/2;let w=h(new Fe(3.2,l),c(9313583,0,.95),0,.012,-l/2+3);w.rotation.x=-Math.PI/2,[-1.66,1.66].forEach(et=>{let j=h(new Fe(.09,l),d,et,.014,-l/2+3);j.rotation.x=-Math.PI/2}),[-8,8].forEach(et=>h(new _e(.3,7,l+8),u,et,3.5,-l/2+4)),h(new _e(16,7,.3),u,0,3.5,8),h(new _e(16,.3,l+8),c(1185608,0,.95),0,7,-l/2+4),h(new _e(16,7,.3),c(2766480,0,.9),0,3.5,-l),[-7.8,7.8].forEach(et=>{h(new _e(.12,.1,l+8),d,et,.55,-l/2+4),h(new _e(.14,.14,l+8),d,et,6.3,-l/2+4)});let C=new mn(.34,.4,6.7,20),b=Math.floor(l/6),x=new Ln(C,g,b*2),_=new Ln(new mn(.5,.55,.35,20),d,b*4),N=new oe,P=0,B=0;for(let et=0;et<b;et++)[-7.1,7.1].forEach(j=>{let at=5-et*6;N.makeTranslation(j,3.4,at),x.setMatrixAt(P++,N),N.makeTranslation(j,.2,at),_.setMatrixAt(B++,N),N.makeTranslation(j,6.75,at),_.setMatrixAt(B++,N)});s.add(x,_);let W=(et,j)=>new Et(et,j),k=new nr([W(0,0),W(.34,0),W(.34,.07),W(.27,.12),W(.1,.2),W(.07,.36),W(.12,.42),W(.08,.48),W(.14,.56),W(.3,.72),W(.38,.98),W(.4,1.22),W(.43,1.25),W(.38,1.26),W(.35,1),W(.26,.76),W(0,.66)],44),Q=new ds(.2,.032,10,28,Math.PI*1.25),F=new Zn;for(let et=0;et<10;et++){let j=et%2?.075:.17,at=et*Math.PI/5+Math.PI/2;et?F.lineTo(j*Math.cos(at),j*Math.sin(at)):F.moveTo(j*Math.cos(at),j*Math.sin(at))}let Z=new wi(F,{depth:.05,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2}),G=(et,j,at)=>{let lt=new De;return h(k,et,0,0,0,lt),[-1,1].forEach(ht=>{let dt=h(Q,et,ht*.42,.96,0,lt);dt.rotation.z=ht>0?-Math.PI*.62:Math.PI*.38}),h(Z,et===d?m:d,0,.98,.37,lt),lt.scale.setScalar(at),j.add(lt),lt},st=new Pe({color:16767370,transparent:!0,opacity:.085,blending:Jn,depthWrite:!1,side:Be,fog:!1}),H=["ระดับพื้นฐาน","ระดับก้าวหน้า","ระดับเป็นเลิศ"],K=[],ct=[];t.slice(1).forEach((et,j)=>{let at=j%2?4.3:-4.3,lt=-3-Math.floor(j/2)*7.2,ht=new De;ht.position.set(at,0,lt),ht.rotation.y=at<0?.62:-.62,s.add(ht),h(new _e(1.5,.16,1.5),d,0,.08,0,ht),h(new _e(1.3,1.1,1.3),p,0,.7,0,ht),h(new _e(1.42,.09,1.42),d,0,1.29,0,ht),h(new Fe(1.2,.86),new Pe({map:f(480,345,(Rt,Ht,Gt)=>{if(Rt.scale(.75,.75),Ht=640,Gt=460,Rt.fillStyle="#161A3A",Rt.fillRect(0,0,Ht,Gt),e.plain)return;Rt.textAlign="center",Rt.fillStyle="#fff";let Yt=88;do Rt.font="700 "+Yt+"px "+o,Yt-=4;while(Rt.measureText(et.n).width>Ht-60);Rt.fillText(et.n,Ht/2,140),Rt.fillStyle="#FFC23D",Rt.font="700 128px "+o,Rt.fillText(et.s.toFixed(1),Ht/2,294),Rt.fillStyle="#C9CFF2",Rt.font="500 50px "+o,Rt.fillText(H[et.v],Ht/2,392)}),toneMapped:!1}),0,.72,.655,ht);let dt=G(v[et.v],ht,1.05);dt.position.y=1.33;let Ut=h(new cs(1.25,5.6,28,1,!0),st,0,4.05,0,ht);K.push({t:dt,x:at,z:lt,s:et,b:Ut}),ct.push([at-.95,at+.95,lt-.95,lt+.95])});let ft=-l+7,vt=t[0];[[3.4,.3,.15],[2.7,.3,.45],[2,.3,.75]].forEach((et,j)=>{h(new mn(et[0],et[0],et[1],56),j%2?g:p,0,et[2],ft);let at=h(new ds(et[0],.045,8,72),d,0,et[2]+.15,ft);at.rotation.x=Math.PI/2});let tt=G(d,s,1.75);tt.position.set(0,.9,ft),K.unshift({t:tt,x:0,z:ft,s:vt,big:1}),h(new cs(3.3,6.6,40,1,!0),st,0,3.8,ft),h(new Fe(8.6,2.42),new Pe({map:f(1760,496,(et,j,at)=>{if(e.plain)return;et.textAlign="center",et.fillStyle="#FFC23D",et.font="700 92px "+o,et.fillText(e.title,j/2,120),et.fillStyle="#fff";let lt=190;do et.font="700 "+lt+"px "+o,lt-=8;while(et.measureText("สถานี"+vt.n).width>j-80);et.fillText("สถานี"+vt.n,j/2,330),et.fillStyle="#C9CFF2",et.font="600 84px "+o,et.fillText(vt.s.toFixed(1)+" คะแนน จาก 300",j/2,456)}),transparent:!0,toneMapped:!1}),0,5.25,-l+.2),h(new Fe(7.6,1.5),new Pe({map:f(1520,300,(et,j,at)=>{et.textAlign="center",et.fillStyle="#FFC23D",et.font="700 150px "+o,et.fillText("หอเกียรติยศ GECC",j/2,170),et.fillStyle="#fff",et.font="500 62px "+o,et.fillText("สถานีที่ผ่านมาตรฐานศูนย์ราชการสะดวก",j/2,262)}),transparent:!0,toneMapped:!1}),0,5.6,-1.2).scale.setScalar(innerWidth<innerHeight?.72:1);let gt=new ps(16769704,260,16,.62,.6,1.6);gt.position.set(0,6.8,ft+4.5),gt.target.position.set(0,2,ft),s.add(gt,gt.target);let Mt=new ps(16769704,0,9,.6,.7,1.6);s.add(Mt,Mt.target);{let et=[],j=5,at=()=>(j=j*16807%2147483647)/2147483647;for(let ht=0;ht<220;ht++)et.push((at()-.5)*13,at()*6.4+.2,5-at()*l);let lt=new me;lt.setAttribute("position",new Zt(et,3));var wt=new Kn(lt,new Un({map:f(32,32,ht=>{let dt=ht.createRadialGradient(16,16,0,16,16,16);dt.addColorStop(0,"#fff"),dt.addColorStop(1,"rgba(255,255,255,0)"),ht.fillStyle=dt,ht.fillRect(0,0,32,32)}),color:16767370,size:.07,transparent:!0,opacity:.7,depthWrite:!1}));s.add(wt)}let _t=-1,Ct=0,It=new X,rt=Lo(i,n,s,r,{start:[0,5.6,0,.04],still:e.still,lock:()=>!1,joy:e.joy,bounds:[-6.4,6.4,-l+1,7],blocks:ct.concat([[-3.2,3.2,ft-3.2,ft+3.2]]),h:()=>0,click(et){let j=null,at=1e9;return K.forEach((lt,ht)=>{It.set(lt.x,lt.big?2.5:1.6,lt.z);let dt=et.ray.distanceToPoint(It),Ut=It.distanceTo(et.ray.origin);dt<(lt.big?2:.9)&&Ut<at&&Ut<34&&(at=Ut,j=ht)}),j==null?!1:(xt.to(j),!0)},tick(et,j,at){Ct+=et,e.still||(K.forEach((Rt,Ht)=>Rt.t.rotation.y=Ht===_t||Rt.big?Ct*.7:Math.sin(Ct*.4+Ht)*.35),wt.position.y=Math.sin(Ct*.25)*.25);let lt=-Math.sin(at),ht=-Math.cos(at),dt=-1,Ut=1e9;return K.forEach((Rt,Ht)=>{let Gt=Rt.x-j.x,Yt=Rt.z-j.z,O=Math.hypot(Gt,Yt),le=(Gt*lt+Yt*ht)/O;O<(Rt.big?7.5:4.6)&&le>.72&&O<Ut&&(Ut=O,dt=Ht)}),dt!==_t&&(_t=dt,dt>=0&&!K[dt].big?(Mt.position.set(K[dt].x*.75,6,K[dt].z+1.6),Mt.target.position.set(K[dt].x,1.7,K[dt].z),Mt.intensity=150):Mt.intensity=0,e.pick(dt<0?null:K[dt].s)),!e.still}}),xt={w:rt,to(et){let j=K[et];j.big?rt.goto(0,ft+6,0,ft):rt.goto(j.x*.36,j.z+2.4,j.x,j.z)},n:K.length,stop:()=>rt.stop(),tp:(et,j)=>rt.set(0,et,j||0,.05)};return xt}function Bu(i,t,e,n){let s=new pi({antialias:!0,powerPreference:"high-performance"}),r=Math.min(devicePixelRatio||1,1.75);s.setPixelRatio(r),i.prepend(s.domElement);let a=new dn,o=new Ee(32,1,.1,260),c=527138;a.background=new Xt(c),a.fog=new Xn(c,46,120),a.add(new Yn(11187967,1317448,1.5));let l=new Ci(16768160,2.1);l.position.set(-26,22,-12),a.add(l);let h=t.length,f=Math.cos(13*Math.PI/180),u=t.map(T=>T.g?[(T.g[1]*f-98.79)*2.5,(13.1-T.g[0])*2.5]:null),d=(()=>{let T=document.createElement("canvas");T.width=T.height=64;let L=T.getContext("2d"),V=L.createRadialGradient(32,32,0,32,32,32);return V.addColorStop(0,"rgba(255,255,255,1)"),V.addColorStop(.25,"rgba(255,255,255,.55)"),V.addColorStop(1,"rgba(255,255,255,0)"),L.fillStyle=V,L.fillRect(0,0,64,64),new pn(T)})(),m=new te(new Fe(260,260),new Pe({color:658988}));m.rotation.x=-Math.PI/2,m.position.y=-1.02,a.add(m);let y=T=>{let L=new Zn;return T.forEach((V,E)=>E?L.lineTo(V[0],-V[1]):L.moveTo(V[0],-V[1])),L};e.nb.forEach(T=>{let L=new te(new ir(y(T)),new Pe({color:1581138}));L.rotation.x=-Math.PI/2,L.position.y=-1,a.add(L)});let p=new Ze({color:4609988}),g=new Ze({color:2569356});e.th.forEach(T=>{let L=new te(new wi(y(T),{depth:.9,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05,bevelSegments:1,curveSegments:1}),[p,g]);L.rotation.x=-Math.PI/2,L.position.y=-1,a.add(L);let V=new Float32Array(T.length*3);T.forEach((z,Y)=>{V[Y*3]=z[0],V[Y*3+1]=-.03,V[Y*3+2]=z[1]});let E=new me;E.setAttribute("position",new Zt(V,3)),a.add(new ls(E,new _i({color:10465535,transparent:!0,opacity:.85}))),[1,2,3].forEach(z=>{let Y=new ls(E,new _i({color:5926368,transparent:!0,opacity:.26/z}));Y.position.y=-.95;let J=0,ut=0;T.forEach(Ot=>{J+=Ot[0]/T.length,ut+=Ot[1]/T.length});let bt=1+z*.022;Y.scale.set(bt,1,bt),Y.position.x=J*(1-bt),Y.position.z=ut*(1-bt),T.length>200&&a.add(Y)})});let v=[],R=[],w=t.findIndex(T=>T.n==="กรุงเทพ");for(let T=0;T<5;T++){let L=[];if(t.forEach((St,At)=>{u[At]&&St.l.indexOf(T)>=0&&L.push(At)}),L.length<2)continue;let V=L[0];L.forEach(St=>{let At=Ft=>Math.hypot(u[Ft][0]-u[w][0],u[Ft][1]-u[w][1]);At(St)<At(V)&&(V=St)});let E={},z={},Y=L.filter(St=>St!==V);Y.forEach(St=>z[St]=[Math.hypot(u[St][0]-u[V][0],u[St][1]-u[V][1]),V]),E[V]=-1;let J={},ut=[];for(;Y.length;){let St=Y[0];Y.forEach(Ft=>{z[Ft][0]<z[St][0]&&(St=Ft)});let At=z[St];Y=Y.filter(Ft=>Ft!==St),At[0]<1.12?(E[St]=At[1],J[At[1]]=1,ut.push(u[At[1]],u[St])):E[St]=-1,Y.forEach(Ft=>{let he=Math.hypot(u[Ft][0]-u[St][0],u[Ft][1]-u[St][1]);he<z[Ft][0]&&(z[Ft]=[he,St])})}let bt=[];ut.forEach(St=>bt.push(St[0],0,St[1]));let Ot=[];for(let St=0;St<ut.length;St+=2){let At=ut[St],Ft=ut[St+1],he=Ft[0]-At[0],we=Ft[1]-At[1],sn=Math.hypot(he,we)||1,An=-we/sn*.045,ti=he/sn*.045;Ot.push(At[0]+An,0,At[1]+ti,Ft[0]+An,0,Ft[1]+ti,Ft[0]-An,0,Ft[1]-ti,At[0]+An,0,At[1]+ti,Ft[0]-An,0,Ft[1]-ti,At[0]-An,0,At[1]-ti)}let yt=new me;yt.setAttribute("position",new Zt(Ot,3));let Jt=new te(yt,new Pe({color:12831999,transparent:!0,side:Be,depthWrite:!1}));Jt.position.y=.02,Jt.l=T,a.add(Jt),R[T]=Jt,L.filter(St=>!J[St]&&E[St]>=0).forEach(St=>{let At=[],Ft=St;for(;Ft>=0;)At.push(u[Ft]),Ft=E[Ft];At.reverse();let he=0,we=[0];for(let sn=1;sn<At.length;sn++)he+=Math.hypot(At[sn][0]-At[sn-1][0],At[sn][1]-At[sn-1][1]),we.push(he);he>3.2&&v.push({a:At,c:we,L:he,l:T})})}v.sort((T,L)=>L.L-T.L);let C=new _e(1,1,1);C.translate(0,.5,0);{let T=C.attributes.position,L=[];for(let V=0;V<T.count;V++){let E=T.getY(V)>.5?1:.32;L.push(E,E,E)}C.setAttribute("color",new Zt(L,3))}let b=new Ln(C,new Pe({vertexColors:!0,fog:!0}),h);b.frustumCulled=!1,a.add(b);let x=new Float32Array(h),_=new Float32Array(h),N=new oe,P=new Float32Array(h),B={ok:new Xt(3531674),no:new Xt(16751903),nn:new Xt(8161759),off:new Xt(2502767)},W=-1,k=new Float32Array(h*3),Q=new Float32Array(h*3),F=new me;F.setAttribute("position",new Zt(k,3)),F.setAttribute("color",new Zt(Q,3));let Z=new Kn(F,new Un({size:1.5,map:d,vertexColors:!0,transparent:!0,opacity:.8,depthWrite:!1,blending:Jn}));Z.frustumCulled=!1,a.add(Z);function G(){for(let T=0;T<h;T++){let L=u[T],V=t[T],E=W<0||V.l.indexOf(W)>=0,z=V.s!=null,Y=T*3;if(!L){N.makeScale(0,0,0),b.setMatrixAt(T,N),F.attributes.position.setXYZ(T,0,-50,0);continue}let J=z?.17:.085,ut=z?Math.max(.04,E?x[T]:.04):.05;N.makeScale(J,ut,J),N.setPosition(L[0],.02,L[1]),b.setMatrixAt(T,N);let bt=E?z?V.ok?B.ok:B.no:B.nn:B.off;b.setColorAt(T,bt);let Ot=z&&E&&x[T]>.1;F.attributes.position.setXYZ(T,L[0],Ot?ut+.02:-50,L[1]),F.attributes.color.setXYZ(T,bt.r*.8,bt.g*.8,bt.b*.8)}b.instanceMatrix.needsUpdate=!0,b.instanceColor.needsUpdate=!0,F.attributes.position.needsUpdate=!0,F.attributes.color.needsUpdate=!0}t.forEach((T,L)=>{_[L]=T.s==null?0:T.s/300*3.4,u[L]&&w>=0&&(P[L]=Math.hypot(u[L][0]-u[w][0],u[L][1]-u[w][1])/22)});let st=n.still?0:16,H=16,K=new me,ct=new Float32Array(st*H*3),ft=new Float32Array(st*H*3);K.setAttribute("position",new Zt(ct,3).setUsage(Kl)),K.setAttribute("color",new Zt(ft,3));let vt=[];for(let T=0;T<st;T++){let L=v[T%Math.min(v.length,9)];vt.push({p:L,u:T*.37%1*L.L,d:T%2?1:-1,v:.85+T%4*.16})}let tt=new Kn(K,new Un({size:.95,map:d,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Jn}));tt.frustumCulled=!1,a.add(tt);let gt=(T,L)=>{L=Math.max(0,Math.min(T.L,L));let V=0,E=T.c.length-1;for(;E-V>1;){let Y=V+E>>1;T.c[Y]<=L?V=Y:E=Y}let z=(L-T.c[V])/(T.c[E]-T.c[V]||1);return[T.a[V][0]+(T.a[E][0]-T.a[V][0])*z,T.a[V][1]+(T.a[E][1]-T.a[V][1])*z]};function Mt(T){for(let L=0;L<st;L++){let V=vt[L];V.u+=V.d*V.v*T,V.u>V.p.L+1&&(V.d=-1),V.u<-1&&(V.d=1);let E=W<0||V.p.l===W;for(let z=0;z<H;z++){let Y=gt(V.p,V.u-V.d*z*.075),J=L*H+z,ut=E?Math.pow(1-z/H,2):0;K.attributes.position.setXYZ(J,Y[0],.12,Y[1]),K.attributes.color.setXYZ(J,ut*(z?1:1.2),ut*.72,ut*.2+(z?0:.5))}}K.attributes.position.needsUpdate=!0,K.attributes.color.needsUpdate=!0}let wt=n.urgent.filter(T=>u[T]).map((T,L)=>{let V=new te(new Ti(.42,.5,40),new Pe({color:16756768,transparent:!0,side:Be,depthWrite:!1}));return V.rotation.x=-Math.PI/2,V.position.set(u[T][0],.06,u[T][1]),V.k=L,V.i=T,a.add(V),V});{let T=[],L=9,V=()=>(L=L*16807%2147483647)/2147483647;for(let z=0;z<340;z++)T.push((V()-.5)*80,V()*16+1,(V()-.5)*80);let E=new me;E.setAttribute("position",new Zt(T,3));var _t=new Kn(E,new Un({size:.16,map:d,color:10465535,transparent:!0,opacity:.5,depthWrite:!1,blending:Jn}));a.add(_t)}let Ct={x:.2,z:1.2,d:59,az:.3,el:.9},It=n.still?{...Ct}:{x:-1.4,z:13.5,d:10,az:.12,el:.3},rt={...It},xt=null,et=0,j=1,at=null,lt=0,ht=1,dt=1,Ut=0,Rt=0,Ht=0,Gt=n.still?9:-1,Yt=!0,O=0,le=0;function ee(){let T=ht/dt;Ct.d=(n.dist||59)*Math.max(1,1.02/T)*(ht<760?.92:1)}let ce=new X,Tt=T=>{let L=u[T];return ce.set(L[0],x[T]+.15,L[1]).project(o),[(ce.x+1)/2*ht,(1-ce.y)/2*dt,ce.z]};function fe(T){Ut=0;let L=Math.min(.05,(T-Rt)/1e3||.016);if(Rt=T,Ht+=L,le++,xt){let E=Math.min(1,Math.max(0,(T-et)/j)),z=lt===1?E*E*E:lt===2?E<.5?4*E*E*E:1-Math.pow(-2*E+2,3)/2:1-Math.pow(1-E,3);for(let Y in It)It[Y]=Y==="d"?Math.exp(Math.log(xt.d)+(Math.log(rt.d)-Math.log(xt.d))*z):xt[Y]+(rt[Y]-xt[Y])*z;if(E>=1){xt=null;let Y=at;at=null,Y&&Y()}}let V=!1;if(Gt>=0&&Gt<4){Gt+=L;for(let E=0;E<h;E++){let z=Math.max(0,Math.min(1,(Gt-P[E]*1.6)/.9));x[E]=_[E]*(1-Math.pow(1-z,3))}V=!0}else Gt>=4&&Gt<9&&(x.set(_),Gt=9,V=!0);if(qt){let E=0,z=Math.min(1,L*3.2);for(let Y=0;Y<h;Y++){let J=_[Y]-x[Y];Math.abs(J)>.004?(x[Y]+=J*z,E=1):x[Y]=_[Y]}E&&(V=!0)}(V||Vt)&&(G(),Vt=!1),n.still||(Mt(L),_t.rotation.y=Ht*.008,wt.forEach(E=>{let z=(Ht*.55+E.k*.27)%1;E.scale.setScalar(.6+z*2.2),E.material.opacity=(1-z)*.9*(W<0||t[E.i].l.indexOf(W)>=0?1:0)})),o.position.set(It.x+It.d*Math.cos(It.el)*Math.sin(It.az),It.d*Math.sin(It.el),It.z+It.d*Math.cos(It.el)*Math.cos(It.az)),o.lookAt(It.x,0,It.z),o.updateMatrixWorld(),a.fog.near=It.d*.75+4,a.fog.far=It.d*1.5+45,s.render(a,o),n.place(Tt,It.d),!n.still&&L>.03&&++O===45&&r>1&&(r=1,s.setPixelRatio(1),s.setSize(ht,dt)),Yt&&(!n.still||xt)&&(Ut=requestAnimationFrame(fe))}let Vt=!0,qt=!1,I=()=>{!Ut&&Yt&&(Rt=performance.now(),Ut=requestAnimationFrame(fe))};function S(T,L,V,E){for(Object.assign(rt,It,T);rt.az-It.az>Math.PI;)rt.az-=2*Math.PI;for(;rt.az-It.az<-Math.PI;)rt.az+=2*Math.PI;xt={...It},et=performance.now(),j=n.still?1:L,lt=V||0,at=E||null,I()}function $(){if(ht=i.clientWidth,dt=i.clientHeight,!ht)return;s.setSize(ht,dt),o.aspect=ht/dt;let T=n.off();o.setViewOffset(ht,dt,T[0],T[1],ht,dt),o.updateProjectionMatrix();let L=Ct.d;ee(),!xt&&It.d===L&&(It.d=Ct.d),I()}let mt=null,pt=0,A=s.domElement;A.style.touchAction="none";let U=T=>{let L=A.getBoundingClientRect(),V=T.clientX-L.left,E=T.clientY-L.top,z=-1,Y=T.pointerType==="touch"?24:15;for(let J=0;J<h;J++){if(!u[J]||W>=0&&t[J].l.indexOf(W)<0)continue;let ut=Tt(J);if(ut[2]>1)continue;let bt=Math.hypot(ut[0]-V,ut[1]-E)-(t[J].s!=null?5:0);bt<Y&&(Y=bt,z=J)}return z};A.addEventListener("pointerdown",T=>{mt=[T.clientX,T.clientY,It.az,It.el],pt=0,A.setPointerCapture(T.pointerId),n.tip(-1),n.touch()}),A.addEventListener("pointermove",T=>{if(mt){if(!pt&&Math.hypot(T.clientX-mt[0],T.clientY-mt[1])<6)return;pt=1,xt=null,at=null,It.az=mt[2]-(T.clientX-mt[0])*.006,It.el=Math.max(.25,Math.min(1.4,mt[3]+(T.clientY-mt[1])*.004)),I();return}let L=U(T);n.tip(L,L<0?0:Tt(L))}),A.addEventListener("pointerup",T=>{if(mt&&!pt){let L=U(T);L>=0&&n.pick(L)}mt=null}),A.addEventListener("pointercancel",()=>mt=null),A.addEventListener("wheel",T=>{T.preventDefault(),xt=null,It.d=Math.max(8,Math.min(110,It.d*Math.exp(T.deltaY*.001))),n.touch(),I()},{passive:!1}),new ResizeObserver($).observe(i),$();let D=T=>{W=T,R.forEach((L,V)=>{L.material.opacity=T<0||V===T?1:.16}),Vt=!0};return{intro(T){S({...Ct},4200,2,T),setTimeout(()=>{Gt=0},n.still?0:1500),n.still&&(x.set(_),Vt=!0)},home(T,L){D(-1),S({...Ct},L||1500,2,T)},line(T,L){D(T);let V=1e9,E=-1e9,z=1e9,Y=-1e9;u.forEach((J,ut)=>{J&&t[ut].l.indexOf(T)>=0&&(V=Math.min(V,J[0]),E=Math.max(E,J[0]),z=Math.min(z,J[1]),Y=Math.max(Y,J[1]))}),S({x:(V+E)/2,z:(z+Y)/2,d:Math.max(13,Math.max(Y-z,(E-V)*.9)*1.65+7)*Math.max(1,1.02/(ht/dt)),az:.3,el:.72},1500,2,L)},dive(T,L){let V=u[T];S({x:V[0],z:V[1],d:1.6,el:.95,az:It.az+.5},1700,1,L)},rise(T,L){let V=u[T];V&&Object.assign(It,{x:V[0],z:V[1],d:2,el:.95}),xt=null,W<0?this.home(L,1800):this.line(W,L)},has:T=>!!u[T],vals(T){qt=!0,Gt=9;for(let L=0;L<h;L++){let V=T[L];t[L].s=V==null?null:V.s,t[L].ok=!!(V&&V.ok),_[L]=V==null?0:Math.max(.12,Math.min(1,V.s/300)*3.4)}Vt=!0,I()},spin(T){xt||(It.az+=T),I()},stop(){Yt=!1,cancelAnimationFrame(Ut),s.dispose(),s.forceContextLoss()},play(T){Yt=T,T&&(Rt=performance.now(),I())},get line_(){return W},stats:()=>({c:s.info.render.calls,t:s.info.render.triangles,f:le,n:v.length})}}var $0=`*{box-sizing:border-box}html,body{margin:0;height:100%;overflow:hidden!important;background:#0a0d28;color:#fff;font:400 15px/1.55 "Noto Sans Thai",sans-serif}button,input{font:inherit;color:inherit}button{cursor:pointer}[hidden]{display:none!important}:focus-visible{outline:3px solid #FFB020;outline-offset:2px}h1,h2,h3,p{margin:0}
.stage{position:fixed;inset:0;overflow:hidden;user-select:none;-webkit-user-select:none}.stage canvas{position:absolute;inset:0;display:block;cursor:grab}.stage canvas:active{cursor:grabbing}
#menu{position:fixed;inset:0;z-index:30;overflow:auto;background:radial-gradient(90% 70% at 50% 0,#26317d,#0a0d28 75%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:26px 22px}#menu h1{font-size:clamp(26px,4vw,40px);line-height:1.25;text-align:center;margin-bottom:26px}.cds{display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:16px;width:min(1180px,100%)}
.cd{position:relative;border:0;border-radius:22px;overflow:hidden;height:min(56vh,440px);text-align:left;padding:0;background:#1c2566 center/cover;display:flex;align-items:flex-end}.cd:before{content:"";position:absolute;inset:0;background:linear-gradient(transparent 32%,rgba(8,11,36,.94) 84%)}.cd div{position:relative;padding:22px}.cd b{display:block;font-size:23px;line-height:1.3}.cd span{font-size:14.5px;color:#d3d9fa;display:block;margin-top:4px}.cd:hover{outline:3px solid #FFB020}.fine{font-size:13px;color:#a9b2e4;margin-top:20px;text-align:center}
.bt{border:0;border-radius:999px;background:rgba(18,23,62,.9);padding:11px 18px;font-weight:600;font-size:14px;white-space:nowrap}.bt:hover{background:#2f3a86}.bt.am{background:#FFB020;color:#161A3A}.bt.am:hover{background:#ffc550}
.top{position:fixed;left:14px;right:14px;top:14px;z-index:12;display:flex;gap:8px;align-items:center;pointer-events:none}.top>*{pointer-events:auto}.top .sp{flex:1;pointer-events:none}.pl{background:rgba(18,23,62,.9);border-radius:999px;padding:10px 18px;font-weight:600;font-size:14px;font-variant-numeric:tabular-nums;white-space:nowrap}
.mk{position:absolute;left:0;top:0;width:34px;height:34px;margin:-34px 0 0 -17px;border:3px solid #fff;border-radius:50% 50% 50% 6px;background:#161A3A;color:#fff;font-weight:700;font-size:14px;padding:0;line-height:1;z-index:3;box-shadow:0 3px 10px rgba(10,14,40,.4)}.mk.dn{background:#8b91ad;opacity:.75}.mk.nr{background:#FFB020;color:#161A3A;scale:1.25}
.cr{position:absolute;left:50%;top:50%;width:8px;height:8px;margin:-4px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px rgba(22,26,58,.5);z-index:4;pointer-events:none}
.ask{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:14;width:min(600px,calc(100vw - 28px));background:#fff;color:#161A3A;border-radius:20px;padding:18px 20px;box-shadow:0 18px 50px rgba(10,14,40,.4)}.ask h2{font-size:19px;line-height:1.35}.ask p{font-size:15px;color:#454b6e;margin:3px 0 13px}.ask .r{display:flex;gap:10px}.ask .r button{flex:1;border:0;border-radius:12px;padding:13px;font-weight:700;font-size:16px;color:#fff}.ask .y{background:#0F7A54}.ask .n{background:#B93A0C}.ask .y:hover{background:#0b6646}.ask .n:hover{background:#9c2f08}.ask kbd{font:inherit;font-weight:400;opacity:.85;margin-left:8px;font-size:13px}.ask.g{box-shadow:inset 0 0 0 4px #0F7A54,0 18px 50px rgba(10,14,40,.4)}.ask.w{box-shadow:inset 0 0 0 4px #B93A0C,0 18px 50px rgba(10,14,40,.4)}.ask .nx{background:#161A3A}
.tip{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:11;background:rgba(18,23,62,.9);border-radius:999px;padding:10px 20px;font-size:14px;text-align:center;max-width:calc(100vw - 28px)}
.joy{display:none;position:fixed;left:20px;bottom:24px;width:116px;height:116px;border-radius:50%;background:rgba(18,23,62,.5);border:2px solid rgba(255,255,255,.5);z-index:13;touch-action:none}.joy i{position:absolute;left:33px;top:33px;width:46px;height:46px;border-radius:50%;background:#fff;opacity:.92}
.box{position:fixed;inset:0;z-index:25;background:rgba(8,11,36,.72);display:grid;place-items:center;padding:16px;overflow:auto}.box>div{background:#fff;color:#161A3A;border-radius:24px;width:min(620px,100%);max-height:calc(100vh - 32px);overflow:auto;padding:26px 28px}.box h1{font-size:28px;line-height:1.3}.box p{color:#454b6e;margin:6px 0 14px}.box ul{list-style:none;margin:0 0 18px;padding:0}.box li{border-top:1px solid #dde0eb;padding:10px 0;font-size:14.5px;line-height:1.5}.box li b{display:block}.box .rr{display:flex;gap:10px;flex-wrap:wrap}.box .bt{background:#161A3A}.box .bt.am{background:#FFB020}.rs{display:grid;grid-template-columns:repeat(3,1fr);gap:0;margin:0 0 16px;border:1px solid #dde0eb;border-radius:14px}.rs div{padding:12px 16px;border-left:1px solid #dde0eb;font-size:13.5px;color:#454b6e}.rs div:first-child{border:0}.rs b{display:block;font-size:28px;line-height:1.2;color:#161A3A}.hw{display:flex;gap:18px;align-items:center}.hw img{width:120px;flex:none}
.hp{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:12;background:#fff;color:#161A3A;border-radius:18px;padding:14px 24px;text-align:center;box-shadow:0 16px 44px rgba(0,0,0,.45);min-width:280px}.hp b{font-size:20px;display:block}.hp span{font-size:14.5px;color:#454b6e}
.tm{position:fixed;left:26px;top:86px;z-index:10}.tm .m{font-size:clamp(40px,7vw,84px);font-weight:700;line-height:1.05}.tm .y{font-size:20px;color:#c3c9ee}.tm .q{margin-top:16px;font-size:17px;line-height:1.7}.tm .q b{font-size:26px;font-variant-numeric:tabular-nums}.bar{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:12;width:min(860px,calc(100vw - 28px));background:rgba(18,23,62,.92);border-radius:20px;padding:14px 20px 12px;display:grid;grid-template-columns:auto 1fr;gap:4px 18px;align-items:center}.bar input{width:100%;accent-color:#FFB020;height:26px}.bar .ms{grid-column:2;display:flex;justify-content:space-between;font-size:12.5px;color:#c3c9ee}.wmk{position:fixed;left:26px;bottom:118px;z-index:9;font-size:13px;color:#c3c9ee;max-width:250px}
#lb{position:absolute;inset:0;pointer-events:none}#lb span{position:absolute;left:0;top:0;font-weight:600;font-size:13px;text-shadow:0 0 5px #0a0e2c,0 0 5px #0a0e2c;white-space:nowrap}
.ld{position:fixed;inset:0;z-index:28;display:grid;place-items:center;background:#0a0d28;font-size:17px;font-weight:600;transition:opacity .4s}.ld.o{opacity:0;pointer-events:none}
@media(pointer:coarse){.joy{display:block}.ask{bottom:12px}.tip{bottom:154px}.ask kbd{display:none}.hp{bottom:154px}}
@media(max-width:760px){#menu{justify-content:flex-start}.cds{grid-template-columns:1fr}.cd{height:200px}.cd b{font-size:19px}.pl{padding:9px 13px;font-size:13px}.bt{padding:10px 14px;font-size:13px}.ask{padding:14px 16px}.ask h2{font-size:17px}.box>div{padding:20px 18px}.hw img{width:78px}.rs b{font-size:22px}.rs div{padding:10px}.tm{left:16px;top:74px}.tm .q{margin-top:6px;font-size:14px}.tm .q b{font-size:19px}.wmk{display:none}.bar .ms span:nth-child(even){display:none}.wn{display:none}}
@media(pointer:coarse){body:has(.ask:not([hidden])) .joy{bottom:178px}}@media(max-width:760px){#pt{display:none}.top{gap:6px;left:10px;right:10px}}
.box li small{display:block;font-size:13px;color:#5a607f;margin-top:3px}#gecc-db-wrap,#gecc-ro-pill{display:none!important}#menu[hidden]{display:none}`,tg={th:[[[3.712,3.633],[3.694,3.583],[3.703,3.456],[3.668,3.325],[3.502,3.106],[3.379,2.992],[3.361,2.721],[3.317,2.65],[3.028,2.371],[3.028,2.346],[3.081,2.35],[2.958,2.24],[2.967,2.198],[2.861,2.244],[2.844,2.291],[2.879,2.523],[2.914,2.582],[2.905,2.629],[2.826,2.599],[2.826,2.523],[2.721,2.418],[2.344,2.261],[2.309,2.257],[2.283,2.299],[2.195,2.266],[2.195,2.198],[2.133,2.071],[2.133,2.025],[2.195,2.042],[2.309,1.983],[2.37,1.881],[2.344,1.831],[2.309,1.81],[2.283,1.835],[2.326,1.873],[2.291,1.932],[2.247,1.957],[2.204,1.953],[2.177,1.898],[2.186,1.784],[2.23,1.683],[2.212,1.683],[2.151,1.767],[2.133,1.738],[2.133,1.675],[2.151,1.649],[2.081,1.683],[2.046,1.679],[2.028,1.649],[1.976,1.666],[2.011,1.7],[1.993,1.751],[2.063,1.717],[2.081,1.742],[2.081,1.818],[2.133,1.856],[2.16,1.936],[2.133,1.983],[2.046,1.941],[1.897,1.784],[1.791,1.725],[1.8,1.7],[1.669,1.527],[1.677,1.476],[1.695,1.506],[1.73,1.51],[1.695,1.489],[1.765,1.409],[1.713,1.442],[1.677,1.425],[1.73,1.392],[1.607,1.396],[1.599,1.375],[1.642,1.324],[1.511,1.337],[1.511,1.358],[1.599,1.442],[1.642,1.442],[1.625,1.577],[1.511,1.413],[1.423,1.396],[1.397,1.409],[1.397,1.299],[1.371,1.236],[1.327,1.29],[1.362,1.425],[1.248,1.324],[1.23,1.29],[1.274,1.307],[1.265,1.265],[1.213,1.257],[1.178,1.219],[1.125,1.113],[1.02,1.029],[.923,.986],[.722,.995],[.66,1.1],[.573,1.126],[.467,1.117],[.432,1.172],[.292,1.151],[.187,1.168],[.108,1.21],[.099,1.257],[.073,1.261],[-.155,1.143],[-.339,1.1],[-.734,1.05],[-.787,1.058],[-.866,1.109],[-.971,1.126],[-.997,1.151],[-1.006,1.257],[-1.129,1.202],[-1.094,1.16],[-1.102,1.117],[-1.146,1.092],[-1.19,1.117],[-1.216,1.105],[-1.295,1.117],[-1.26,1.084],[-1.26,1.067],[-1.313,1.067],[-1.278,.999],[-1.339,.982],[-1.304,.868],[-1.269,.822],[-1.208,.843],[-1.138,.725],[-1.155,.649],[-1.278,.45],[-1.208,.379],[-1.19,.294],[-1.173,.307],[-1.146,.294],[-1.111,.243],[-1.111,.184],[-1.164,.108],[-1.173,.062],[-1.234,.032],[-1.243,.003],[-1.076,-.25],[-1.12,-.415],[-1.164,-.483],[-1.111,-.597],[-.988,-.647],[-.98,-.795],[-1.015,-.841],[-.953,-.989],[-1.032,-.93],[-1.216,-.922],[-1.725,-1.023],[-1.944,-1.137],[-1.927,-1.28],[-1.962,-1.192],[-1.962,-1.086],[-1.979,-1.048],[-2.032,-1.027],[-2.339,-.972],[-2.453,-.981],[-2.558,-.955],[-2.716,-1.04],[-2.734,-.993],[-2.804,-.943],[-3.251,-.782],[-3.286,-.757],[-3.33,-.668],[-3.382,-.681],[-3.347,-.664],[-3.365,-.584],[-3.47,-.525],[-3.479,-.478],[-3.461,-.398],[-3.382,-.297],[-3.198,-.132],[-3.172,.011],[-3.128,.108],[-3.154,.189],[-3.251,.336],[-3.321,.632],[-3.409,.775],[-3.47,.974],[-3.479,1.185],[-3.426,1.4],[-3.435,1.556],[-3.356,1.793],[-3.426,2.076],[-3.356,2.147],[-3.33,2.27],[-3.4,2.342],[-3.435,2.481],[-3.488,2.57],[-3.733,2.827],[-3.795,2.937],[-3.812,3.055],[-3.777,3.139],[-3.847,3.19],[-3.83,3.397],[-3.917,3.405],[-3.988,3.477],[-4.189,3.806],[-4.268,3.988],[-4.295,4.148],[-4.373,4.338],[-4.435,4.414],[-4.435,4.613],[-4.391,4.714],[-4.391,4.76],[-4.435,4.803],[-4.452,4.752],[-4.487,4.752],[-4.531,4.782],[-4.601,4.879],[-4.619,4.963],[-4.566,5.153],[-4.566,5.204],[-4.619,5.33],[-4.566,5.546],[-4.575,5.584],[-4.619,5.554],[-4.742,5.575],[-4.759,5.744],[-4.908,5.972],[-4.9,6.035],[-5.022,6.09],[-5.084,6.17],[-5.119,6.343],[-5.145,6.386],[-5.224,6.411],[-5.224,6.466],[-5.163,6.479],[-5.233,6.609],[-5.119,6.719],[-5.11,6.799],[-5.145,6.858],[-5.198,6.858],[-5.25,6.892],[-5.277,6.837],[-5.329,6.804],[-5.426,6.829],[-5.452,6.858],[-5.435,6.994],[-5.408,7.032],[-5.268,7.171],[-5.198,7.162],[-5.233,7.213],[-5.329,7.222],[-5.452,7.492],[-5.443,7.559],[-5.382,7.686],[-5.435,7.775],[-5.417,8.083],[-5.399,8.125],[-5.452,8.176],[-5.47,8.273],[-5.399,8.585],[-5.285,8.796],[-5.277,8.893],[-5.171,9.083],[-5.031,9.273],[-5.11,9.273],[-5.119,9.307],[-5.242,9.408],[-5.259,9.45],[-5.25,9.556],[-5.198,9.67],[-4.961,9.704],[-4.9,9.767],[-4.733,9.759],[-4.663,9.746],[-4.593,9.7],[-4.549,9.577],[-4.514,9.548],[-4.373,9.564],[-4.181,9.493],[-4.137,9.459],[-4.031,9.472],[-3.988,9.45],[-3.917,9.48],[-3.865,9.442],[-3.742,9.514],[-3.724,9.607],[-3.681,9.683],[-3.663,9.666],[-3.663,9.856],[-3.575,10.033],[-3.575,10.181],[-3.549,10.219],[-3.549,10.253],[-3.575,10.282],[-3.558,10.59],[-3.532,10.67],[-3.461,11.236],[-3.418,11.299],[-3.286,11.388],[-3.154,11.633],[-3.146,11.684],[-3.032,11.776],[-2.997,11.785],[-2.926,11.755],[-2.953,11.684],[-2.953,11.582],[-2.979,11.498],[-3.067,11.464],[-3.014,11.443],[-2.944,11.498],[-2.874,11.574],[-2.725,11.958],[-2.646,12.452],[-2.313,14.056],[-2.164,14.415],[-1.979,14.727],[-1.988,14.761],[-2.05,14.757],[-2.164,14.643],[-2.234,14.605],[-2.304,14.605],[-2.348,14.58],[-2.313,14.516],[-2.356,14.326],[-2.392,14.305],[-2.392,13.929],[-2.435,13.837],[-2.506,13.803],[-2.593,13.815],[-2.681,13.955],[-2.725,13.908],[-2.707,13.807],[-2.628,13.756],[-2.593,13.71],[-2.584,13.613],[-2.637,13.355],[-2.681,13.279],[-2.725,13.262],[-2.865,13.296],[-3.032,13.452],[-3.005,13.71],[-2.935,13.963],[-2.83,14.052],[-2.707,14.343],[-2.646,14.394],[-2.479,14.419],[-2.444,14.584],[-2.339,14.639],[-2.427,14.693],[-2.321,14.85],[-2.251,14.858],[-2.181,14.909],[-2.12,14.913],[-2.032,14.888],[-1.944,14.799],[-1.953,14.689],[-1.515,15.293],[-1.471,15.331],[-1.366,15.369],[-1.313,15.344],[-1.076,15.546],[-.953,15.61],[-.48,15.597],[-.383,15.55],[-.348,15.496],[-.269,15.508],[-.173,15.559],[-.094,15.559],[-.147,15.453],[-.304,15.39],[-.234,15.365],[-.164,15.377],[-.006,15.487],[.239,15.555],[.415,15.648],[.932,16.5],[1.02,16.589],[1.265,16.745],[1.537,17.011],[1.669,17.104],[1.651,17.239],[1.66,17.433],[1.634,17.513],[1.572,17.581],[1.388,17.72],[1.327,17.796],[1.292,17.898],[1.274,18.1],[1.169,18.189],[1.134,18.256],[1.064,18.299],[1.002,18.4],[.967,18.404],[.915,18.375],[.827,18.282],[.73,18.345],[.678,18.337],[.634,18.294],[.59,18.18],[.599,18.113],[.511,18.066],[.467,17.986],[.415,17.974],[.011,18.121],[-.173,18.227],[-.269,18.244],[-.339,18.282],[-.375,18.451],[-.427,18.548],[-.585,18.653],[-.646,18.674],[-.69,18.657],[-.752,18.531],[-.804,18.476],[-.857,18.438],[-.927,18.438],[-.971,18.408],[-1.032,18.269],[-.91,18.003],[-.769,17.952],[-.752,17.906],[-.717,17.535],[-.734,17.488],[-.822,17.412],[-.787,17.315],[-.725,17.277],[-.752,17.133],[-.778,17.121],[-.892,17.146],[-1.006,17.07],[-1.059,17.079],[-1.12,17.15],[-1.164,17.159],[-1.295,17.129],[-1.357,17.159],[-1.383,17.1],[-1.366,16.939],[-1.409,16.859],[-1.418,16.711],[-1.444,16.665],[-1.497,16.631],[-1.594,16.61],[-1.602,16.517],[-1.646,16.517],[-1.804,16.631],[-1.848,16.64],[-2.12,16.547],[-2.242,16.467],[-2.383,16.462],[-2.462,16.433],[-2.584,16.357],[-2.698,16.027],[-2.742,15.998],[-2.795,15.998],[-2.83,16.027],[-2.865,16.027],[-2.926,15.981],[-2.979,16.011],[-3.005,16.201],[-2.979,16.336],[-3.032,16.403],[-3.032,16.551],[-3.076,16.644],[-3.119,16.551],[-3.163,16.538],[-3.128,16.416],[-3.154,16.399],[-3.19,16.407],[-3.225,16.483],[-3.312,16.412],[-3.382,16.331],[-3.4,16.255],[-3.418,16.243],[-3.479,16.255],[-3.444,16.192],[-3.479,16.099],[-3.532,16.087],[-3.558,16.019],[-3.646,15.939],[-3.707,15.842],[-3.742,15.808],[-3.812,15.825],[-3.874,15.694],[-4.084,15.614],[-4.145,15.555],[-4.137,15.411],[-4.075,15.394],[-4.093,15.348],[-4.163,15.314],[-4.145,15.217],[-4.163,15.183],[-4.128,15.099],[-3.996,14.934],[-4.014,14.909],[-4.128,14.959],[-4.172,14.943],[-4.181,14.824],[-4.321,14.909],[-4.33,14.871],[-4.4,14.858],[-4.461,14.757],[-4.505,14.639],[-4.487,14.584],[-4.435,14.554],[-4.391,14.482],[-4.347,14.309],[-4.365,14.309],[-4.479,14.495],[-4.54,14.47],[-4.54,14.326],[-4.549,14.292],[-4.584,14.288],[-4.628,14.411],[-4.628,14.537],[-4.672,14.55],[-4.777,14.487],[-4.9,14.449],[-4.996,14.292],[-4.97,14.191],[-4.979,14.077],[-5.014,13.993],[-5.101,13.98],[-5.066,13.929],[-5.101,13.697],[-5.163,13.71],[-5.189,13.697],[-5.215,13.663],[-5.18,13.642],[-5.224,13.571],[-5.312,13.537],[-5.347,13.486],[-5.487,13.389],[-5.505,13.33],[-5.549,13.486],[-5.592,13.52],[-5.68,13.503],[-5.741,13.444],[-5.75,13.279],[-5.785,13.212],[-5.663,13.102],[-5.645,12.937],[-5.698,12.988],[-5.75,12.992],[-5.82,12.895],[-5.899,12.861],[-5.917,12.735],[-6.022,12.621],[-6.066,12.642],[-6.092,12.697],[-6.197,12.743],[-6.233,12.735],[-6.259,12.659],[-6.303,12.621],[-6.364,12.693],[-6.382,12.693],[-6.39,12.633],[-6.425,12.6],[-6.443,12.532],[-6.443,12.211],[-6.487,12.114],[-6.531,12.186],[-6.539,12.004],[-6.557,11.979],[-6.671,12.038],[-6.715,12.03],[-6.715,12.047],[-6.732,12.047],[-6.732,11.886],[-6.653,11.802],[-6.785,11.755],[-6.794,11.814],[-6.908,11.848],[-6.969,11.907],[-7.013,11.924],[-7.048,11.89],[-7.066,11.937],[-7.118,11.912],[-7.118,11.941],[-7.171,11.937],[-7.215,11.958],[-7.223,11.983],[-7.153,12.013],[-7.127,12.211],[-7.171,12.313],[-7.223,12.38],[-7.267,12.338],[-7.302,12.41],[-7.381,12.287],[-7.451,12.262],[-7.469,12.224],[-7.539,12.211],[-7.565,12.186],[-7.574,12.042],[-7.618,11.966],[-7.662,11.734],[-7.776,11.359],[-7.741,11.295],[-7.715,11.401],[-7.653,11.464],[-7.636,11.413],[-7.723,11.312],[-7.671,11.147],[-7.671,11.067],[-7.715,10.936],[-7.636,10.835],[-7.618,10.624],[-7.565,10.54],[-7.539,10.438],[-7.443,10.299],[-7.364,10.316],[-7.381,10.261],[-7.302,10.16],[-7.416,10.206],[-7.443,10.185],[-7.451,10.122],[-7.425,10.092],[-7.32,10.071],[-7.451,9.839],[-7.469,9.725],[-7.425,9.75],[-7.355,9.683],[-7.399,9.662],[-7.399,9.624],[-7.32,9.459],[-7.267,9.256],[-7.215,9.168],[-7.145,8.881],[-7.066,8.931],[-6.96,8.834],[-6.969,8.809],[-7.066,8.8],[-7.074,8.758],[-7.127,8.737],[-7.109,8.699],[-7.039,8.665],[-7.004,8.623],[-7.004,8.594],[-7.048,8.534],[-7.013,8.534],[-7.004,8.513],[-7.048,8.467],[-7.039,8.45],[-6.96,8.492],[-6.925,8.484],[-6.917,8.442],[-6.873,8.395],[-6.987,8.361],[-7.013,8.399],[-7.013,8.315],[-6.899,8.256],[-6.838,8.142],[-6.917,8.226],[-6.943,8.222],[-6.96,8.184],[-7.004,8.159],[-6.987,8.112],[-6.917,8.041],[-6.89,8.066],[-6.855,8.057],[-6.864,8.041],[-6.82,7.986],[-6.864,7.96],[-6.811,7.893],[-6.715,7.867],[-6.715,7.842],[-6.759,7.834],[-6.767,7.851],[-6.794,7.817],[-6.785,7.766],[-6.645,7.538],[-6.496,7.179],[-6.478,7.019],[-6.434,6.926],[-6.434,6.875],[-6.329,6.5],[-6.373,6.263],[-6.425,6.225],[-6.434,6.192],[-6.39,6.027],[-6.233,5.841],[-6.136,5.824],[-6.083,5.727],[-6.048,5.714],[-5.978,5.731],[-5.882,5.689],[-5.847,5.601],[-5.864,5.427],[-5.838,5.381],[-5.803,5.351],[-5.68,5.385],[-5.645,5.28],[-5.592,5.216],[-5.452,5.132],[-5.391,5.031],[-5.303,4.98],[-5.198,4.701],[-5.084,4.549],[-5.049,4.448],[-4.935,4.309],[-4.9,4.161],[-4.803,4.051],[-4.751,3.958],[-4.751,3.815],[-4.724,3.714],[-4.68,3.688],[-4.523,3.671],[-4.496,3.65],[-4.338,3.435],[-4.286,3.186],[-4.373,3.144],[-4.452,3.068],[-4.47,3.013],[-4.417,2.81],[-4.47,2.734],[-4.558,2.683],[-4.487,2.422],[-4.496,2.396],[-4.549,2.388],[-4.68,2.434],[-4.715,2.426],[-4.715,2.358],[-4.663,2.282],[-4.707,2.181],[-4.724,2.054],[-4.777,1.979],[-4.794,1.793],[-4.865,1.637],[-4.873,1.561],[-4.829,1.48],[-4.838,1.312],[-4.856,1.274],[-4.979,1.21],[-5.066,1.117],[-5.145,1.088],[-5.171,.995],[-5.268,.957],[-5.303,.868],[-5.303,.771],[-5.391,.666],[-5.408,.564],[-5.443,.488],[-5.443,.433],[-5.408,.362],[-5.417,.311],[-5.496,.222],[-5.592,.155],[-5.601,.104],[-5.566,-.01],[-5.566,-.179],[-5.54,-.221],[-5.399,-.25],[-5.364,-.28],[-5.356,-.322],[-5.399,-.47],[-5.364,-.571],[-5.356,-.77],[-5.452,-1.204],[-5.443,-1.538],[-5.557,-1.656],[-5.575,-1.698],[-5.601,-1.817],[-5.592,-1.909],[-5.619,-1.956],[-5.671,-1.969],[-5.689,-2.023],[-5.803,-2.125],[-5.855,-2.226],[-5.934,-2.319],[-5.952,-2.424],[-5.978,-2.462],[-6.127,-2.53],[-6.417,-2.75],[-6.531,-2.927],[-6.618,-2.918],[-6.689,-2.99],[-6.759,-3.011],[-6.917,-3.193],[-7.092,-3.543],[-7.153,-3.568],[-7.232,-3.767],[-7.53,-4.054],[-7.662,-4.261],[-7.679,-4.311],[-7.671,-4.362],[-7.715,-4.413],[-7.715,-4.552],[-7.785,-4.721],[-7.758,-4.822],[-7.767,-4.877],[-7.846,-4.957],[-7.864,-5.016],[-7.794,-5.198],[-7.82,-5.303],[-7.732,-5.299],[-7.688,-5.316],[-7.565,-5.477],[-7.478,-5.472],[-7.355,-5.405],[-7.302,-5.396],[-7.294,-5.451],[-7.337,-5.489],[-7.276,-5.578],[-7.285,-5.641],[-7.101,-5.709],[-6.995,-5.658],[-6.96,-5.62],[-6.952,-5.565],[-6.89,-5.637],[-6.864,-5.755],[-6.934,-6.253],[-6.934,-6.587],[-6.846,-6.887],[-6.873,-7.051],[-6.829,-7.19],[-6.925,-7.368],[-6.899,-7.389],[-6.82,-7.364],[-6.75,-7.376],[-6.689,-7.448],[-6.653,-7.541],[-6.601,-7.566],[-6.408,-7.549],[-6.347,-7.507],[-6.285,-7.528],[-6.215,-7.613],[-6.224,-7.667],[-6.197,-7.773],[-6.101,-7.895],[-6.057,-8.204],[-6.101,-8.267],[-6.197,-8.347],[-6.206,-8.432],[-6.259,-8.389],[-6.329,-8.187],[-6.478,-8.073],[-6.592,-7.933],[-6.636,-7.967],[-6.724,-8.258],[-6.697,-8.334],[-6.715,-8.406],[-6.881,-8.63],[-6.873,-8.727],[-7.039,-8.904],[-7.066,-9.001],[-7.145,-9.056],[-7.145,-9.103],[-7.101,-9.191],[-7.022,-9.225],[-6.987,-9.284],[-7.048,-9.327],[-7.057,-9.356],[-7.057,-9.394],[-7.039,-9.407],[-6.978,-9.377],[-7.013,-9.483],[-7.074,-9.516],[-7.083,-9.592],[-7.162,-9.74],[-7.232,-9.825],[-7.329,-9.863],[-7.495,-9.88],[-7.557,-9.968],[-7.539,-10.019],[-7.601,-10.019],[-7.609,-10.04],[-7.574,-10.091],[-7.627,-10.129],[-7.715,-10.251],[-7.802,-10.31],[-8.03,-10.53],[-8.022,-10.648],[-8.039,-10.682],[-8.171,-10.762],[-8.206,-10.867],[-8.293,-11.015],[-8.416,-11.078],[-8.82,-11.45],[-8.855,-11.513],[-8.863,-11.598],[-8.942,-11.674],[-8.969,-11.737],[-9.048,-11.826],[-8.986,-11.834],[-9.021,-11.952],[-8.934,-12.108],[-8.863,-12.159],[-8.855,-12.201],[-8.934,-12.383],[-8.995,-12.4],[-9.004,-12.438],[-8.986,-12.476],[-9.021,-12.615],[-9.188,-12.856],[-9.126,-12.932],[-9.118,-12.978],[-9.135,-13.016],[-9.293,-13.084],[-9.328,-13.071],[-9.372,-12.949],[-9.407,-12.915],[-9.504,-12.982],[-9.591,-13.084],[-9.609,-13.257],[-9.767,-13.552],[-9.837,-13.628],[-9.74,-13.607],[-9.679,-13.489],[-9.653,-13.472],[-9.451,-13.476],[-9.188,-13.632],[-9.135,-13.649],[-9.012,-13.645],[-8.881,-13.675],[-8.855,-13.704],[-8.837,-13.805],[-8.934,-14.295],[-8.925,-14.38],[-8.96,-14.439],[-9.021,-14.481],[-9.091,-14.565],[-8.977,-14.662],[-8.916,-14.844],[-8.767,-14.958],[-8.714,-15.03],[-8.714,-15.27],[-8.749,-15.342],[-8.82,-15.393],[-8.828,-15.418],[-8.82,-15.443],[-8.749,-15.452],[-8.723,-15.502],[-8.784,-15.591],[-8.82,-15.743],[-8.741,-15.853],[-8.635,-15.95],[-8.644,-16.14],[-8.627,-16.169],[-8.53,-16.182],[-8.381,-16.258],[-8.302,-16.334],[-8.232,-16.347],[-8.223,-16.423],[-8.241,-16.558],[-8.197,-16.756],[-8.144,-16.769],[-8.074,-16.693],[-7.986,-16.693],[-7.837,-16.579],[-7.732,-16.545],[-7.723,-16.444],[-7.679,-16.41],[-7.504,-16.473],[-7.18,-16.469],[-7.092,-16.516],[-7.039,-16.503],[-6.96,-16.44],[-6.917,-16.482],[-6.811,-16.511],[-6.732,-16.596],[-6.425,-16.659],[-6.285,-16.765],[-6.145,-16.684],[-6.101,-16.613],[-6.066,-16.621],[-5.978,-16.684],[-5.882,-16.718],[-5.82,-16.803],[-5.794,-16.866],[-5.82,-17.018],[-5.785,-17.086],[-5.803,-17.183],[-5.777,-17.351],[-5.733,-17.436],[-5.636,-17.503],[-5.531,-17.546],[-5.382,-17.554],[-5.242,-17.508],[-5.101,-17.406],[-4.742,-17.503],[-4.628,-17.605],[-4.575,-17.63],[-4.54,-17.74],[-4.558,-17.782],[-4.637,-17.862],[-4.68,-18.056],[-4.794,-18.187],[-4.751,-18.204],[-4.593,-18.111],[-4.409,-18.052],[-4.312,-18.056],[-4.233,-18.018],[-4.04,-18.073],[-3.944,-18.069],[-3.9,-18.086],[-3.856,-18.124],[-3.777,-18.293],[-3.681,-18.339],[-3.532,-18.365],[-3.479,-18.318],[-3.47,-18.272],[-3.418,-18.217],[-3.295,-18.183],[-3.251,-18.111],[-3.137,-18.044],[-3.146,-17.959],[-3.128,-17.909],[-3.102,-17.871],[-3.014,-17.85],[-2.97,-17.883],[-2.979,-17.98],[-2.874,-18.027],[-2.848,-18.124],[-2.795,-18.183],[-2.725,-18.23],[-2.637,-18.251],[-2.541,-18.225],[-2.26,-17.727],[-2.093,-17.626],[-2.05,-17.668],[-2.041,-17.516],[-2.058,-17.415],[-2.181,-17.077],[-2.19,-16.993],[-2.225,-16.912],[-2.33,-16.845],[-2.462,-16.613],[-2.392,-16.499],[-2.365,-16.334],[-2.269,-16.212],[-2.26,-16.093],[-2.111,-16.005],[-2.006,-15.988],[-1.953,-16.064],[-1.9,-16.102],[-1.839,-16.106],[-1.602,-16.013],[-1.55,-15.954],[-1.409,-16.089],[-1.252,-16.283],[-.945,-16.275],[-.717,-16.169],[-.646,-16.161],[-.515,-16.186],[-.436,-16.224],[-.366,-16.195],[-.322,-16.119],[-.331,-15.988],[-.366,-15.929],[-.48,-15.882],[-.515,-15.794],[-.515,-15.616],[-.453,-15.595],[-.436,-15.566],[-.383,-15.313],[-.392,-15.11],[-.375,-15.072],[-.173,-14.873],[-.155,-14.802],[-.252,-14.705],[-.296,-14.586],[-.401,-14.439],[-.392,-14.24],[-.445,-14.076],[-.436,-14.029],[-.375,-13.974],[-.375,-13.894],[-.471,-13.793],[-.559,-13.751],[-.568,-13.641],[-.76,-13.527],[-.787,-13.442],[-.857,-13.371],[-.874,-13.32],[-.822,-13.231],[-.769,-13.181],[-.594,-13.092],[-.568,-13.058],[-.629,-12.978],[-.638,-12.864],[-.55,-12.737],[-.603,-12.56],[-.541,-12.383],[-.559,-12.349],[-.673,-12.277],[-.787,-12.083],[-.945,-11.961],[-.945,-11.826],[-1.032,-11.745],[-1.006,-11.691],[-1.05,-11.661],[-1.05,-11.517],[-1.111,-11.387],[-1.225,-11.239],[-1.225,-11.184],[-1.181,-11.154],[-.988,-11.121],[-.857,-11.032],[-.831,-10.99],[-.62,-10.905],[-.585,-10.931],[-.541,-11.028],[-.453,-11.057],[-.348,-11.23],[-.076,-11.446],[-.015,-11.463],[.038,-11.522],[.038,-11.539],[-.015,-11.551],[.003,-11.572],[.108,-11.585],[.16,-11.627],[.195,-11.551],[.274,-11.665],[.406,-11.729],[.353,-11.775],[.441,-11.821],[.459,-11.851],[.459,-11.918],[.52,-11.885],[.564,-11.961],[.599,-11.986],[.827,-12.032],[.915,-12.349],[.976,-12.433],[1.204,-12.328],[1.257,-12.345],[1.677,-12.784],[1.862,-12.775],[1.905,-12.75],[1.958,-12.632],[2.239,-12.379],[2.309,-12.341],[2.379,-12.349],[2.493,-12.235],[2.572,-12.193],[2.87,-12.176],[2.949,-12.138],[2.984,-12.037],[2.94,-11.851],[3.151,-11.775],[3.116,-11.876],[3.124,-11.914],[3.247,-11.956],[3.379,-12.058],[3.519,-12.134],[3.563,-12.18],[3.817,-12.282],[3.975,-12.21],[4.019,-12.227],[4.107,-12.341],[4.08,-12.484],[4.098,-12.564],[4.15,-12.602],[4.142,-12.585],[4.238,-12.628],[4.282,-12.721],[4.308,-12.843],[4.352,-12.885],[4.589,-12.94],[4.642,-12.97],[4.65,-12.991],[4.633,-13.012],[4.501,-13.105],[4.492,-13.138],[4.519,-13.202],[4.615,-13.29],[4.677,-13.316],[4.896,-13.354],[5.071,-13.303],[5.264,-13.29],[5.404,-13.252],[5.457,-13.206],[5.624,-13.134],[5.878,-13.096],[5.948,-13.05],[6.018,-12.965],[6.053,-12.957],[6.185,-13.071],[6.246,-13.084],[6.36,-13.046],[6.527,-12.788],[6.659,-12.488],[6.878,-12.273],[7.018,-11.935],[7.22,-11.8],[7.351,-11.602],[7.386,-11.501],[7.535,-11.353],[8.07,-11.07],[8.184,-10.897],[8.29,-10.808],[8.36,-10.652],[8.342,-10.234],[8.167,-9.757],[8.184,-9.525],[8.228,-9.419],[8.202,-9.246],[8.255,-9.039],[8.255,-8.985],[8.193,-8.786],[8.184,-8.622],[8.202,-8.571],[8.272,-8.491],[8.447,-8.385],[8.526,-8.258],[8.57,-8.132],[8.833,-7.942],[8.86,-7.895],[8.877,-7.663],[8.939,-7.554],[8.991,-7.516],[9.377,-7.376],[9.5,-7.368],[9.824,-7.275],[9.833,-7.254],[9.737,-7.203],[9.684,-7.136],[9.675,-7.047],[9.701,-6.954],[9.824,-6.709],[9.886,-6.663],[10.026,-6.667],[10.184,-6.625],[10.289,-6.553],[10.359,-6.456],[10.386,-6.338],[10.359,-6.207],[10.298,-6.055],[10.272,-5.848],[10.14,-5.755],[9.982,-5.688],[9.965,-5.633],[9.973,-5.586],[10.008,-5.561],[10.166,-5.553],[10.175,-5.43],[10.026,-5.329],[9.929,-5.223],[9.903,-5.19],[9.877,-5.084],[9.894,-4.987],[9.947,-4.978],[10.008,-4.915],[10.07,-4.915],[10.07,-4.877],[10.149,-4.763],[10.175,-4.738],[10.245,-4.725],[10.122,-4.632],[10.096,-4.586],[10.14,-4.506],[10.122,-4.451],[10.052,-4.43],[10.079,-4.341],[10.017,-4.32],[10,-4.273],[9.991,-4.159],[10.026,-4.092],[10.008,-3.898],[10.043,-3.733],[10.035,-3.661],[9.929,-3.488],[9.851,-3.421],[9.807,-3.319],[9.693,-3.286],[9.614,-3.214],[9.517,-3.248],[9.447,-3.159],[9.245,-3.113],[9.175,-3.075],[9.044,-2.825],[8.912,-2.783],[8.816,-2.859],[8.737,-3.003],[8.737,-3.201],[8.553,-3.239],[8.474,-3.286],[8.386,-3.281],[8.281,-3.345],[8.237,-3.349],[8.132,-3.273],[8.079,-3.281],[8.053,-3.336],[8.027,-3.328],[7.991,-3.273],[7.851,-3.298],[7.807,-3.273],[7.763,-3.201],[7.685,-3.151],[7.562,-3.184],[7.465,-3.142],[7.15,-3.193],[7.018,-3.248],[6.965,-3.252],[6.851,-3.197],[6.808,-3.227],[6.816,-3.26],[6.79,-3.26],[6.702,-3.163],[6.632,-3.201],[6.36,-3.113],[6.299,-3.167],[6.167,-3.163],[6.124,-3.104],[6.08,-3.1],[5.931,-3.172],[5.817,-3.167],[5.571,-3.218],[5.562,-3.324],[5.501,-3.362],[5.457,-3.345],[5.431,-3.286],[5.378,-3.26],[5.264,-3.307],[5.133,-3.252],[5.036,-3.184],[4.992,-3.18],[4.957,-3.214],[4.808,-3.134],[4.589,-3.129],[4.405,-3.07],[4.264,-3.049],[4.133,-2.99],[3.94,-2.821],[3.765,-2.754],[3.73,-2.716],[3.712,-2.674],[3.712,-2.581],[3.624,-2.429],[3.607,-2.302],[3.37,-2.091],[3.265,-1.829],[3.212,-1.753],[3.195,-1.656],[2.809,-1.424],[2.809,-1.373],[2.949,-1.264],[2.739,-1.166],[2.3,-1.162],[2.256,-1.103],[2.291,-1.01],[2.291,-.432],[2.467,-.006],[2.581,.121],[2.642,.235],[2.686,.26],[2.677,.29],[2.625,.328],[2.66,.366],[2.625,.404],[2.625,.429],[2.668,.64],[2.721,.75],[2.695,.885],[2.651,.953],[2.66,1.058],[2.712,1.126],[2.853,1.172],[2.923,1.227],[3.107,1.413],[3.186,1.468],[3.203,1.548],[3.238,1.586],[3.344,1.658],[3.352,1.708],[3.335,1.746],[3.274,1.801],[3.23,1.894],[3.177,2.304],[3.195,2.405],[3.37,2.658],[3.431,2.869],[3.545,3.085],[3.712,3.338],[3.747,3.435],[3.756,3.578],[3.712,3.633]],[[-4.181,16.458],[-4.181,16.483],[-4.216,16.517],[-4.277,16.369],[-4.356,16.293],[-4.295,16.192],[-4.303,16.12],[-4.251,16.07],[-4.233,15.956],[-4.216,15.939],[-4.163,16.07],[-4.163,16.188],[-4.102,16.353],[-4.11,16.416],[-4.172,16.437],[-4.181,16.458]],[[-5.733,13.638],[-5.636,13.727],[-5.636,13.815],[-5.61,13.908],[-5.531,14.052],[-5.575,14.081],[-5.68,13.989],[-5.75,13.82],[-5.75,13.693],[-5.768,13.659],[-5.733,13.638]],[[-5.513,13.609],[-5.513,13.731],[-5.531,13.761],[-5.557,13.765],[-5.645,13.693],[-5.706,13.592],[-5.654,13.562],[-5.566,13.575],[-5.513,13.609]],[[-6.934,12.486],[-6.785,12.591],[-6.767,12.663],[-6.767,12.933],[-6.785,12.992],[-6.82,12.988],[-6.864,12.904],[-6.881,12.785],[-6.838,12.76],[-6.838,12.714],[-6.855,12.671],[-6.899,12.659],[-6.943,12.57],[-6.969,12.439],[-6.934,12.486]],[[-7.232,12.992],[-7.206,12.958],[-7.18,12.996],[-7.18,13.034],[-7.206,13.064],[-7.285,13.089],[-7.285,13.212],[-7.373,13.17],[-7.416,13.17],[-7.443,13.284],[-7.469,13.322],[-7.504,13.33],[-7.557,13.271],[-7.565,13.11],[-7.601,13.051],[-7.601,13.026],[-7.557,12.992],[-7.565,12.958],[-7.636,12.929],[-7.583,12.866],[-7.609,12.815],[-7.565,12.743],[-7.583,12.667],[-7.583,12.562],[-7.548,12.477],[-7.565,12.27],[-7.495,12.287],[-7.451,12.325],[-7.416,12.477],[-7.381,12.452],[-7.267,12.545],[-7.223,12.503],[-7.188,12.545],[-7.188,12.587],[-7.241,12.701],[-7.232,12.769],[-7.285,12.819],[-7.276,12.912],[-7.232,12.992]],[[-6.697,12.321],[-6.741,12.524],[-6.846,12.486],[-6.864,12.452],[-6.803,12.422],[-6.811,12.384],[-6.732,12.27],[-6.697,12.321]],[[-7.53,9.885],[-7.478,9.957],[-7.469,10.058],[-7.522,10.113],[-7.504,10.126],[-7.583,10.16],[-7.636,10.16],[-7.671,10.126],[-7.653,9.877],[-7.592,9.851],[-7.53,9.885]],[[-3.216,8.783],[-3.172,8.813],[-3.163,8.847],[-3.19,8.876],[-3.233,9.092],[-3.304,9.125],[-3.339,9.185],[-3.514,9.206],[-3.558,9.016],[-3.523,8.969],[-3.558,8.834],[-3.54,8.805],[-3.479,8.796],[-3.277,8.838],[-3.233,8.83],[-3.216,8.783]],[[-3.295,8.26],[-3.216,8.311],[-3.163,8.585],[-3.409,8.45],[-3.409,8.391],[-3.453,8.34],[-3.426,8.268],[-3.409,8.247],[-3.295,8.26]],[[2.861,3.481],[2.923,3.473],[2.967,3.54],[2.967,3.629],[2.931,3.705],[2.931,3.722],[2.967,3.722],[2.94,3.756],[2.949,3.84],[2.914,3.828],[2.861,3.76],[2.782,3.739],[2.817,3.684],[2.782,3.549],[2.826,3.367],[2.844,3.35],[2.87,3.388],[2.879,3.448],[2.861,3.481]],[[2.467,2.641],[2.572,2.789],[2.563,2.831],[2.528,2.848],[2.414,2.743],[2.405,2.823],[2.344,2.827],[2.247,2.797],[2.265,2.848],[2.195,2.814],[2.204,2.608],[2.116,2.422],[2.151,2.422],[2.098,2.367],[2.247,2.384],[2.353,2.472],[2.467,2.641]],[[-7.548,10.24],[-7.495,10.303],[-7.504,10.354],[-7.592,10.556],[-7.618,10.552],[-7.644,10.455],[-7.627,10.333],[-7.636,10.257],[-7.618,10.219],[-7.548,10.24]]],nb:[[[1.783,-23.245],[1.993,-22.865],[2.668,-22.303],[2.651,-22.143],[2.931,-22.004],[3.072,-21.396],[3.247,-21.404],[3.379,-21.518],[3.458,-21.839],[3.554,-21.51],[3.8,-21.594],[3.861,-21.189],[3.563,-20.813],[3.73,-20.876],[3.624,-20.513],[3.44,-20.387],[3.651,-20.319],[3.642,-20.193],[3.782,-19.96],[3.958,-19.851],[4.238,-19.386],[4.799,-19.217],[4.966,-19.302],[5.133,-19.12],[5.334,-19.082],[5.597,-18.892],[5.668,-18.93],[5.65,-19.053],[5.773,-19.124],[5.834,-19.365],[6.387,-19.521],[6.588,-19.652],[7.044,-19.479],[7.307,-19.179],[7.465,-19.158],[7.562,-19.006],[7.86,-18.867],[7.685,-18.588],[7.571,-18.529],[7.448,-18.588],[7.237,-18.348],[7.799,-18.268],[8.018,-18.103],[7.948,-17.816],[8.044,-17.74],[8.36,-17.803],[8.57,-17.689],[8.561,-17.588],[8.711,-17.44],[8.675,-17.238],[8.491,-17.208],[8.263,-17.022],[8.202,-16.917],[8.351,-16.87],[8.325,-16.727],[7.974,-16.528],[7.86,-16.267],[7.597,-16.258],[7.29,-16.465],[7.079,-16.389],[6.922,-16.516],[6.58,-16.381],[6.36,-16.452],[6.58,-15.958],[6.457,-15.781],[6.246,-15.726],[5.992,-15.498],[6.299,-15.313],[6.72,-15.207],[6.878,-15],[7.229,-14.869],[7.369,-14.709],[7.535,-14.696],[8.088,-14.24],[8.491,-14.194],[8.605,-14.088],[9.07,-13.995],[9.21,-13.789],[9.07,-13.704],[8.991,-13.388],[9.193,-13.164],[9.202,-13.016],[9.368,-12.873],[9.509,-12.881],[9.517,-12.737],[9.693,-12.623],[9.798,-12.754],[9.938,-12.704],[9.956,-12.569],[10.236,-12.239],[10.272,-11.885],[10.561,-11.433],[10.798,-11.302],[11.28,-10.736],[11.683,-10.395],[11.771,-10.361],[11.929,-10.462],[11.964,-10.23],[12.236,-9.74],[12.446,-9.66],[12.508,-9.723],[12.534,-8.959],[12.63,-8.782],[12.806,-8.689],[12.867,-8.36],[13.043,-8.305],[13.297,-8.575],[13.314,-8.288],[13.56,-8.018],[13.937,-7.921],[14.042,-7.663],[14.253,-7.575],[14.393,-7.41],[14.718,-7.435],[14.753,-7.275],[14.586,-7.047],[14.121,-6.899],[14.034,-6.735],[14.569,-5.992],[14.761,-6.021],[14.858,-5.954],[14.875,-5.802],[15.068,-5.776],[15.095,-5.607],[15.288,-5.422],[15.103,-4.894],[14.753,-4.814],[14.797,-4.641],[15.025,-4.442],[14.867,-4.261],[14.937,-4.012],[14.683,-3.606],[14.367,-3.746],[13.99,-3.319],[13.858,-3.252],[13.744,-3.341],[13.534,-3.058],[13.411,-3.091],[13.271,-3.02],[12.955,-3.324],[12.56,-3.53],[12.481,-3.725],[12.385,-3.661],[12.411,-3.56],[12.297,-3.56],[12.192,-3.391],[11.982,-3.362],[11.797,-3.476],[11.657,-3.176],[11.157,-3.138],[11.262,-2.813],[11.587,-2.433],[11.403,-2.04],[10.982,-2.061],[10.614,-2.467],[10.298,-2.509],[10.096,-2.661],[9.684,-2.509],[9.421,-2.707],[9.245,-3.113],[9.807,-3.319],[10.035,-3.661],[10,-4.273],[10.14,-4.506],[10.096,-4.586],[10.245,-4.725],[9.894,-4.987],[9.877,-5.084],[9.929,-5.223],[10.175,-5.43],[10.166,-5.553],[10.008,-5.561],[9.965,-5.633],[10.272,-5.848],[10.359,-6.456],[10.184,-6.625],[9.824,-6.709],[9.675,-7.047],[9.824,-7.275],[8.939,-7.554],[8.833,-7.942],[8.57,-8.132],[8.447,-8.385],[8.202,-8.571],[8.255,-9.039],[8.167,-9.757],[8.333,-10.179],[8.351,-10.682],[8.07,-11.07],[7.535,-11.353],[7.22,-11.8],[7.036,-11.91],[6.36,-13.046],[6.185,-13.071],[6.053,-12.957],[5.878,-13.096],[5.264,-13.29],[4.677,-13.316],[4.492,-13.138],[4.642,-12.97],[4.308,-12.843],[4.238,-12.628],[4.098,-12.564],[4.107,-12.341],[4.019,-12.227],[3.817,-12.282],[3.563,-12.18],[3.124,-11.914],[3.151,-11.775],[2.94,-11.851],[2.949,-12.138],[2.572,-12.193],[2.239,-12.379],[1.905,-12.75],[1.677,-12.784],[1.257,-12.345],[.976,-12.433],[.827,-12.032],[.459,-11.918],[.353,-11.775],[.406,-11.729],[.195,-11.551],[.16,-11.627],[.003,-11.572],[-.015,-11.463],[-.348,-11.23],[-.62,-10.905],[-1.225,-11.184],[-1.05,-11.517],[-.945,-11.961],[-.541,-12.383],[-.603,-12.56],[-.55,-12.737],[-.638,-12.864],[-.568,-13.058],[-.874,-13.32],[-.375,-13.894],[-.445,-14.076],[-.401,-14.439],[-.155,-14.802],[-.392,-15.11],[-.436,-15.566],[-.515,-15.616],[-.515,-15.794],[-.366,-15.929],[-.322,-16.119],[-.436,-16.224],[-.646,-16.161],[-.945,-16.275],[-1.252,-16.283],[-1.55,-15.954],[-1.839,-16.106],[-2.006,-15.988],[-2.26,-16.093],[-2.462,-16.613],[-2.19,-16.993],[-2.05,-17.668],[-2.093,-17.626],[-2.26,-17.727],[-2.497,-18.17],[-2.637,-18.251],[-2.979,-17.98],[-2.97,-17.883],[-3.102,-17.871],[-3.146,-18.12],[-3.023,-18.622],[-2.865,-18.994],[-2.497,-19.319],[-2.076,-19.268],[-1.795,-19.441],[-2.085,-19.437],[-2.12,-19.517],[-2.023,-19.728],[-2.058,-19.817],[-1.857,-19.884],[-1.708,-20.15],[-1.62,-20.53],[-1.313,-20.539],[-.568,-21.049],[-.559,-21.13],[-.489,-21.087],[-.532,-20.758],[-.375,-20.678],[-.436,-20.366],[-.313,-20.197],[.318,-20.357],[.476,-20.311],[.467,-20.188],[.651,-20.222],[.765,-20.087],[.923,-20.125],[.906,-20.239],[1.037,-20.273],[1.055,-20.37],[.792,-20.551],[.844,-21.176],[.985,-21.223],[1.011,-21.315],[.897,-21.37],[.827,-21.543],[.879,-21.792],[.695,-22.079],[.529,-22.168],[.406,-22.476],[.423,-22.692],[.309,-22.865],[.52,-22.941],[.651,-23.367],[.792,-23.477],[.967,-23.43],[1.107,-23.207],[1.169,-23.198],[1.221,-23.325],[1.476,-23.367],[1.783,-23.245]],[[14.937,-4.012],[14.805,-3.374],[14.612,-3.307],[14.525,-3.104],[14.542,-2.847],[14.446,-2.551],[14.533,-2.256],[14.718,-2.209],[14.735,-1.745],[15.139,-.998],[15.147,-.673],[14.788,.197],[14.858,.573],[14.972,.75],[15.051,1.316],[14.919,1.89],[14.683,2.114],[14.446,1.928],[14.183,1.987],[13.551,2.548],[13.113,2.586],[12.946,2.823],[12.192,2.827],[12.306,3.089],[12.201,3.346],[12.271,3.595],[12.096,3.524],[11.903,3.557],[11.78,3.439],[11.271,3.325],[11.07,3.642],[10.885,3.595],[10.754,3.688],[10.719,3.781],[10.877,3.882],[10.929,4.178],[10.85,4.524],[10.956,4.579],[10.991,4.706],[11.21,4.807],[11.447,5.111],[11.508,5.031],[11.622,5.115],[11.692,5.309],[11.552,5.326],[11.526,5.436],[11.666,5.833],[11.341,5.736],[11.07,5.508],[10.938,5.681],[10.631,5.212],[9.947,5.398],[9.798,5.343],[9.57,5.651],[9.412,5.541],[9.035,5.465],[8.991,5.381],[8.825,5.541],[8.956,5.883],[8.903,6.023],[8.658,6.145],[8.439,6.424],[7.746,6.428],[7.509,6.711],[7.246,6.529],[7.088,6.546],[6.974,6.322],[6.58,6.365],[6.229,6.28],[6.036,6.002],[6.027,6.242],[5.922,6.39],[5.632,6.343],[5.746,6.479],[5.448,6.5],[5.404,6.36],[5.159,6.238],[5.159,6.162],[5.308,5.934],[5.606,5.896],[5.58,5.748],[5.685,5.638],[5.685,5.512],[5.536,5.174],[5.571,5.09],[5.22,4.845],[5.062,4.87],[4.94,5.516],[4.782,5.571],[4.598,5.419],[4.37,5.588],[4.238,5.546],[4.159,5.415],[4.212,4.879],[4.142,4.706],[4.063,4.697],[4.115,4.566],[4.3,4.456],[4.264,4.355],[4.168,4.359],[4.08,4.131],[4.238,4.098],[4.352,4.186],[4.264,3.979],[4.203,4.081],[4.08,3.992],[4.019,3.739],[4.001,3.891],[3.861,3.929],[3.817,3.857],[3.931,3.874],[3.914,3.659],[4.028,3.688],[3.896,3.566],[3.852,3.654],[3.896,3.494],[4.133,3.431],[3.879,3.464],[3.668,3.173],[3.852,3.464],[3.817,3.823],[3.712,3.633],[3.712,3.338],[3.195,2.405],[3.23,1.894],[3.344,1.658],[2.923,1.227],[2.677,1.096],[2.721,.75],[2.625,.328],[2.686,.26],[2.467,-.006],[2.291,-.432],[2.256,-1.103],[2.949,-1.264],[2.809,-1.424],[3.195,-1.656],[3.37,-2.091],[3.607,-2.302],[3.765,-2.754],[4.212,-3.032],[5.036,-3.184],[5.264,-3.307],[5.378,-3.26],[5.501,-3.362],[5.571,-3.218],[6.08,-3.1],[6.167,-3.163],[6.702,-3.163],[6.79,-3.26],[6.851,-3.197],[6.965,-3.252],[7.685,-3.151],[7.851,-3.298],[7.991,-3.273],[8.053,-3.336],[8.097,-3.269],[8.281,-3.345],[8.737,-3.201],[8.737,-3.003],[8.912,-2.783],[9.044,-2.825],[9.245,-3.113],[9.421,-2.707],[9.649,-2.513],[10.096,-2.661],[10.298,-2.509],[10.614,-2.467],[10.982,-2.061],[11.403,-2.04],[11.587,-2.433],[11.262,-2.813],[11.166,-3.163],[11.657,-3.176],[11.797,-3.476],[11.982,-3.362],[12.253,-3.416],[12.297,-3.56],[12.411,-3.56],[12.385,-3.661],[12.481,-3.725],[12.56,-3.53],[12.955,-3.324],[13.2,-3.032],[13.507,-3.049],[13.735,-3.336],[13.858,-3.252],[13.99,-3.319],[14.367,-3.746],[14.683,-3.606],[14.937,-4.012]],[[-21.465,-22.193],[-21.281,-22.299],[-21.202,-22.637],[-20.834,-22.367],[-20.728,-22.143],[-20.658,-22.295],[-20.509,-22.219],[-20.518,-22.409],[-20.369,-22.531],[-20.378,-22.755],[-20.088,-22.717],[-20.132,-22.831],[-20.018,-22.869],[-20.027,-23.215],[-20.193,-23.532],[-20.237,-24.182],[-20.009,-24.456],[-20.062,-24.874],[-19.773,-24.764],[-19.518,-25.072],[-19.378,-26.368],[-19.518,-26.596],[-19.571,-27.019],[-19.685,-27.192],[-19.65,-27.449],[-19.536,-27.445],[-19.325,-27.149],[-19.045,-27.171],[-18.939,-27.272],[-18.703,-27.263],[-18.475,-27.09],[-18.212,-27.099],[-17.756,-26.858],[-17.677,-26.892],[-17.282,-28.082],[-16.765,-28.973],[-16.58,-29.074],[-16.274,-29.813],[-16.317,-30.096],[-16.651,-30.261],[-16.519,-30.738],[-15.905,-31.168],[-15.66,-31.544],[-15.537,-31.595],[-15.563,-32.055],[-15.195,-32.376],[-15.344,-32.511],[-15.335,-32.739],[-15.423,-32.794],[-15.458,-32.971],[-15.405,-33.271],[-15.467,-33.439],[-15.239,-33.802],[-15.063,-33.921],[-14.923,-33.87],[-14.563,-34.005],[-14.371,-34.275],[-14.125,-34.309],[-13.669,-34.74],[-13.397,-34.816],[-13.09,-35.225],[-12.775,-35.394],[-11.88,-35.483],[-11.696,-35.635],[-11.573,-35.588],[-11.407,-35.651],[-11.029,-35.352],[-11.073,-35.221],[-11.021,-35.179],[-10.6,-34.968],[-10.398,-34.968],[-10.363,-35.069],[-10.442,-35.208],[-10.977,-35.858],[-11.029,-36.247],[-10.144,-36.998],[-10.021,-37.028],[-9.977,-36.943],[-9.863,-37.002],[-9.81,-37.239],[-9.977,-37.488],[-9.898,-37.792],[-9.758,-37.961],[-9.6,-37.994],[-9.609,-38.205],[-9.363,-38.598],[-9.197,-38.454],[-9.056,-38.526],[-8.986,-38.471],[-8.828,-38.129],[-8.504,-38.138],[-8.276,-37.923],[-8.276,-37.783],[-7.969,-37.602],[-7.995,-37.184],[-7.82,-37.032],[-7.916,-36.947],[-7.776,-36.808],[-7.758,-36.567],[-7.539,-36.09],[-7.364,-36.082],[-7.259,-36.462],[-6.987,-36.39],[-6.846,-36.23],[-6.68,-36.28],[-6.61,-36.217],[-6.61,-35.715],[-6.531,-35.592],[-6.618,-35.187],[-6.575,-34.98],[-6.461,-34.87],[-6.513,-34.406],[-6.425,-34.229],[-6.417,-33.811],[-6.513,-33.224],[-6.689,-32.929],[-6.548,-32.663],[-6.689,-32.494],[-6.75,-32.616],[-6.917,-32.553],[-6.925,-32.473],[-6.855,-32.236],[-6.583,-31.996],[-6.583,-31.882],[-6.767,-31.751],[-7.039,-31.827],[-7.495,-31.143],[-7.916,-31.278],[-7.925,-31.088],[-8.013,-30.999],[-7.978,-30.742],[-8.144,-30.531],[-8.478,-30.269],[-8.688,-30.404],[-8.741,-30.345],[-8.855,-30.033],[-8.986,-29.914],[-8.969,-29.568],[-8.828,-29.336],[-9.074,-29.323],[-9.381,-29.112],[-9.442,-28.403],[-9.425,-28.327],[-9.135,-28.348],[-9.012,-28.171],[-9.135,-28.07],[-8.942,-27.943],[-8.934,-27.618],[-9.433,-27.107],[-9.17,-26.867],[-8.521,-27.306],[-7.995,-27.504],[-7.101,-27.572],[-6.829,-27.441],[-6.145,-27.614],[-6.171,-27.458],[-6.653,-27.154],[-6.636,-26.744],[-6.32,-26.647],[-6.162,-26.263],[-6.355,-26.081],[-6.083,-25.769],[-6.18,-25.588],[-6.04,-25.495],[-6.162,-25.199],[-5.75,-25.153],[-5.68,-25.026],[-5.347,-24.988],[-5.268,-24.891],[-5.005,-25.072],[-4.838,-24.921],[-4.619,-24.895],[-4.505,-24.566],[-4.812,-24.579],[-4.812,-24.393],[-5.066,-24.114],[-4.943,-23.489],[-5.224,-23.232],[-5.435,-22.713],[-5.391,-22.67],[-5.47,-22.633],[-5.207,-22.506],[-4.505,-22.519],[-4.277,-22.464],[-4.154,-22.345],[-4.058,-22.426],[-3.821,-22.295],[-3.751,-22.388],[-3.523,-22.362],[-3.47,-22.155],[-3.584,-21.822],[-3.505,-21.552],[-3.032,-21.387],[-3.154,-21.248],[-3.163,-21.071],[-2.926,-20.822],[-2.549,-21.075],[-2.444,-21.071],[-2.269,-20.889],[-1.865,-20.923],[-1.348,-21.396],[-.743,-21.666],[-.655,-21.649],[-.524,-21.282],[-.568,-21.049],[-.936,-20.767],[-1.401,-20.501],[-1.62,-20.53],[-1.708,-20.15],[-1.857,-19.884],[-2.058,-19.817],[-2.023,-19.728],[-2.12,-19.517],[-2.085,-19.437],[-1.795,-19.441],[-2.076,-19.268],[-2.497,-19.319],[-2.865,-18.994],[-3.137,-18.044],[-3.532,-18.365],[-3.777,-18.293],[-3.9,-18.086],[-4.233,-18.018],[-4.794,-18.187],[-4.54,-17.74],[-4.575,-17.63],[-4.742,-17.503],[-5.101,-17.406],[-5.382,-17.554],[-5.636,-17.503],[-5.777,-17.351],[-5.82,-16.803],[-6.066,-16.621],[-6.285,-16.765],[-6.96,-16.44],[-7.092,-16.516],[-7.679,-16.41],[-7.732,-16.545],[-8.197,-16.756],[-8.232,-16.347],[-8.627,-16.169],[-8.635,-15.95],[-8.82,-15.743],[-8.723,-15.502],[-8.828,-15.418],[-8.714,-15.27],[-8.714,-15.03],[-9.091,-14.565],[-8.925,-14.38],[-8.855,-13.704],[-9.188,-13.632],[-9.451,-13.476],[-9.653,-13.472],[-9.837,-13.628],[-9.504,-12.982],[-9.407,-12.915],[-9.293,-13.084],[-9.135,-13.016],[-9.188,-12.856],[-8.855,-12.201],[-9.021,-11.952],[-8.986,-11.834],[-9.048,-11.826],[-8.82,-11.45],[-8.293,-11.015],[-8.171,-10.762],[-8.039,-10.682],[-8.03,-10.53],[-7.574,-10.091],[-7.609,-10.04],[-7.495,-9.88],[-7.232,-9.825],[-7.013,-9.483],[-6.978,-9.377],[-7.057,-9.356],[-6.987,-9.284],[-7.145,-9.056],[-6.715,-8.406],[-6.636,-7.967],[-6.592,-7.933],[-6.329,-8.187],[-6.206,-8.432],[-6.057,-8.204],[-6.101,-7.895],[-6.285,-7.528],[-6.601,-7.566],[-6.75,-7.376],[-6.925,-7.368],[-6.829,-7.19],[-6.934,-6.587],[-6.89,-5.637],[-6.952,-5.565],[-7.101,-5.709],[-7.285,-5.641],[-7.302,-5.396],[-7.565,-5.477],[-7.688,-5.316],[-7.82,-5.303],[-7.864,-5.016],[-7.767,-4.877],[-7.662,-4.261],[-7.232,-3.767],[-6.917,-3.193],[-5.978,-2.462],[-5.592,-1.909],[-5.575,-1.698],[-5.443,-1.538],[-5.356,-.77],[-5.364,-.28],[-5.566,-.179],[-5.592,.155],[-5.417,.311],[-5.443,.488],[-5.268,.957],[-4.838,1.312],[-4.865,1.637],[-4.663,2.282],[-4.715,2.426],[-4.496,2.396],[-4.558,2.683],[-4.417,2.81],[-4.452,3.068],[-4.286,3.186],[-4.338,3.435],[-4.496,3.65],[-4.724,3.714],[-4.751,3.958],[-5.303,4.98],[-5.592,5.216],[-5.68,5.385],[-5.838,5.381],[-5.882,5.689],[-6.083,5.727],[-6.39,6.027],[-6.434,6.192],[-6.329,6.5],[-6.434,6.875],[-6.934,7.783],[-7.066,7.255],[-6.969,6.837],[-7.136,5.964],[-7.039,5.921],[-6.969,6.018],[-6.987,5.896],[-6.881,5.93],[-6.803,5.655],[-6.715,5.622],[-6.838,5.546],[-6.68,5.453],[-6.531,5.47],[-6.496,5.297],[-6.566,5.229],[-6.496,5.136],[-6.653,4.921],[-6.487,4.858],[-6.408,4.592],[-6.487,4.288],[-6.557,4.279],[-6.513,4.144],[-6.364,4.115],[-6.417,3.946],[-6.504,3.92],[-6.452,3.587],[-6.268,3.557],[-6.215,3.473],[-6.083,3.515],[-6.347,3.363],[-6.241,3.186],[-6.285,3.123],[-6.539,3.507],[-6.68,3.498],[-6.785,3.367],[-6.715,3.241],[-6.785,3.241],[-6.531,3.055],[-6.917,3.055],[-6.496,2.84],[-6.522,2.591],[-6.636,2.599],[-6.724,2.422],[-6.522,2.181],[-6.636,2.16],[-6.803,2.266],[-6.943,2.147],[-6.873,2.021],[-6.531,1.881],[-6.776,1.704],[-6.75,1.535],[-6.522,1.468],[-6.732,1.354],[-6.566,.936],[-6.689,.932],[-6.601,.86],[-6.75,.834],[-6.671,.759],[-6.706,.552],[-6.82,.45],[-6.759,.366],[-6.846,-.217],[-7.101,-.483],[-7.101,-.782],[-7.153,-.698],[-7.215,-.977],[-7.434,-1.247],[-7.522,-1.504],[-7.662,-1.534],[-7.688,-2.256],[-7.785,-2.412],[-7.802,-1.112],[-7.899,-1.095],[-7.943,-1.204],[-7.846,-1.454],[-8.004,-1.504],[-7.969,-1.572],[-8.057,-1.673],[-7.986,-1.728],[-7.986,-2.007],[-8.1,-2.277],[-7.986,-2.669],[-8.267,-3.075],[-8.25,-3.421],[-8.337,-3.37],[-8.434,-3.784],[-8.53,-3.889],[-8.486,-4.024],[-8.39,-4.05],[-8.188,-3.868],[-8.372,-4.248],[-8.425,-4.13],[-8.504,-4.244],[-8.495,-4.096],[-8.618,-4.058],[-8.758,-4.451],[-8.714,-4.708],[-8.802,-4.793],[-8.723,-4.826],[-8.688,-5.274],[-8.82,-5.308],[-8.925,-5.599],[-8.758,-5.768],[-8.951,-6.642],[-8.916,-6.857],[-9.276,-7.271],[-9.302,-7.406],[-9.179,-7.562],[-9.109,-7.9],[-9.135,-8.444],[-8.898,-8.668],[-9.153,-8.579],[-9.661,-8.558],[-9.784,-8.457],[-9.889,-8.951],[-9.933,-8.879],[-10.065,-8.993],[-10.109,-9.436],[-10.179,-9.335],[-10.152,-9.504],[-10.24,-9.554],[-10.205,-9.782],[-10.31,-9.968],[-10.266,-10.031],[-10.056,-10.019],[-10.302,-10.074],[-10.372,-9.947],[-10.521,-10.378],[-10.924,-10.69],[-10.977,-10.893],[-11.038,-10.72],[-11.126,-10.736],[-10.907,-10.542],[-11.056,-10.281],[-10.907,-9.812],[-10.986,-9.588],[-11.091,-9.588],[-11.038,-9.504],[-11.161,-9.521],[-11.064,-9.36],[-11.468,-8.689],[-11.626,-8.546],[-12.064,-8.444],[-12.476,-8.744],[-12.573,-9.153],[-12.424,-9.284],[-12.713,-9.179],[-12.538,-8.875],[-12.555,-8.689],[-12.31,-8.347],[-12.345,-8.288],[-12.433,-8.166],[-12.836,-8.056],[-13.108,-8.22],[-12.959,-8.026],[-13.222,-7.79],[-13.248,-7.895],[-13.415,-7.773],[-13.397,-7.862],[-13.616,-7.613],[-13.722,-7.613],[-13.801,-7.807],[-13.774,-7.566],[-13.941,-7.123],[-14.546,-6.557],[-14.862,-6.599],[-14.87,-6.844],[-14.66,-7.292],[-14.677,-7.621],[-14.765,-7.52],[-14.73,-7.212],[-14.949,-6.92],[-14.897,-7.258],[-15.02,-7.047],[-15.046,-6.718],[-15.212,-6.722],[-15.256,-6.794],[-15.23,-7.266],[-15.248,-7.347],[-15.3,-7.212],[-15.326,-7.313],[-15.23,-7.503],[-15.011,-7.549],[-15.23,-7.621],[-15.388,-7.435],[-15.476,-6.764],[-15.625,-6.659],[-15.932,-6.726],[-15.818,-6.87],[-15.923,-6.853],[-15.967,-7.123],[-15.747,-7.347],[-15.835,-7.292],[-15.896,-7.57],[-15.581,-7.879],[-15.914,-7.651],[-15.879,-7.351],[-16.238,-6.891],[-16.396,-6.887],[-16.537,-7.051],[-16.212,-7.292],[-16.063,-7.655],[-16.282,-7.3],[-16.616,-7.089],[-16.344,-7.554],[-16.379,-7.895],[-16.212,-8.153],[-16.282,-8.432],[-16.212,-8.562],[-16.3,-8.52],[-16.352,-8.579],[-16.335,-8.161],[-16.466,-7.9],[-16.58,-7.857],[-16.466,-8.111],[-16.598,-7.929],[-16.73,-7.988],[-16.747,-7.765],[-16.887,-7.516],[-17.115,-7.372],[-17.168,-7.241],[-17.414,-7.19],[-17.492,-7.359],[-17.343,-8.567],[-17.168,-8.622],[-17.203,-8.765],[-17.115,-8.837],[-17.019,-9.221],[-17.063,-9.504],[-16.966,-9.504],[-16.87,-9.626],[-16.887,-9.875],[-16.808,-10.061],[-16.887,-10.2],[-16.686,-10.217],[-16.756,-10.327],[-16.668,-10.551],[-16.554,-10.479],[-16.651,-11.142],[-16.633,-11.205],[-16.502,-11.112],[-16.914,-12.218],[-16.8,-12.315],[-16.8,-12.429],[-16.966,-12.856],[-17.203,-12.898],[-17.194,-13.008],[-17.054,-12.965],[-16.984,-13.033],[-17.37,-13.523],[-17.396,-13.848],[-17.633,-14.076],[-17.317,-14.097],[-17.484,-14.105],[-17.633,-14.422],[-17.703,-14.291],[-17.905,-14.396],[-17.905,-14.713],[-17.764,-14.966],[-17.931,-14.987],[-17.834,-15.722],[-17.94,-15.464],[-17.913,-15.262],[-18.062,-15.114],[-18.15,-15.262],[-18.22,-15.228],[-18.106,-15.068],[-18.115,-14.831],[-18.036,-14.671],[-18.168,-14.396],[-18.782,-14.798],[-18.869,-15.085],[-19.246,-15.583],[-19.238,-15.768],[-19.089,-15.828],[-18.948,-15.76],[-18.922,-15.587],[-18.597,-15.367],[-18.404,-15.346],[-18.168,-15.498],[-18.027,-15.718],[-18.036,-15.912],[-18.185,-15.908],[-18.15,-15.98],[-18.282,-16.005],[-18.633,-16.292],[-18.633,-16.376],[-18.483,-16.393],[-18.466,-16.613],[-18.58,-16.435],[-18.703,-16.533],[-18.606,-16.663],[-18.747,-16.562],[-18.852,-16.562],[-18.887,-16.651],[-18.966,-16.545],[-18.957,-16.739],[-18.782,-16.959],[-18.633,-16.955],[-18.615,-17.043],[-18.685,-17.094],[-19.053,-16.963],[-19.106,-17.005],[-19.053,-17.043],[-19.167,-17.098],[-19.15,-17.246],[-19.238,-17.162],[-19.29,-17.212],[-19.317,-17.136],[-19.404,-17.162],[-19.501,-17.47],[-19.553,-17.318],[-19.606,-17.503],[-19.773,-17.368],[-20.001,-17.385],[-20.123,-17.487],[-19.851,-16.803],[-20.115,-17.267],[-20.176,-17.077],[-20.027,-16.769],[-20.509,-17.575],[-20.299,-17.588],[-20.237,-17.677],[-20.202,-17.626],[-20.141,-17.778],[-20.457,-17.639],[-20.334,-18.082],[-20.211,-18.204],[-20.193,-18.327],[-20.29,-18.154],[-20.36,-18.276],[-20.255,-18.635],[-20.378,-18.382],[-20.395,-18.061],[-20.755,-17.554],[-20.991,-17.753],[-20.974,-17.829],[-20.571,-18.052],[-20.807,-18.192],[-20.86,-18.487],[-20.939,-18.517],[-21,-18.386],[-21.114,-18.732],[-21.325,-18.994],[-21.141,-18.698],[-21.088,-17.896],[-21.632,-18.774],[-21.965,-19.053],[-22.21,-19.872],[-22.447,-20.188],[-22.438,-20.501],[-22.298,-20.792],[-22.175,-20.796],[-22.088,-20.906],[-21.921,-20.691],[-21.597,-20.653],[-21.483,-20.37],[-21.325,-20.454],[-21.43,-20.927],[-21.465,-22.193]],[[1.669,17.108],[1.888,17.256],[1.976,17.167],[2.309,17.307],[2.756,18.071],[3.019,18.256],[3.116,18.438],[3.993,19.037],[4.466,19.696],[5.019,20.734],[5.027,21.528],[5.133,22.013],[4.887,22.461],[4.984,22.875],[4.931,22.841],[4.887,22.913],[4.843,23.242],[4.747,23.356],[4.87,23.689],[5.054,23.913],[5.019,23.989],[5.098,23.972],[4.966,24.331],[5.036,24.741],[5.001,25.446],[5.194,25.779],[5.483,26.07],[5.79,26.129],[5.974,26.438],[5.966,26.59],[6.238,26.902],[6.308,27.269],[6.623,27.784],[6.667,28.075],[6.773,28.13],[6.983,28.654],[7.079,29.072],[7.036,29.333],[6.895,29.384],[6.641,29.329],[6.509,29.038],[6.72,28.886],[6.492,28.983],[6.281,28.628],[6.387,29.127],[6.299,29.198],[5.974,29.059],[5.624,29.122],[5.387,29.367],[5.247,29.308],[5.185,29.574],[5.01,29.35],[4.887,28.983],[4.72,28.835],[3.765,28.379],[3.528,28.135],[3.195,28.101],[2.774,27.573],[1.862,27.159],[1.458,26.763],[1.309,26.695],[1.16,26.763],[1.125,26.552],[.941,26.286],[.371,26.096],[.029,25.703],[-.252,25.627],[-.208,25.513],[-.261,25.471],[-.041,25.243],[-.225,24.563],[-.699,24.044],[-.848,23.694],[-1.401,23.284],[-1.322,23.124],[-1.471,23.153],[-1.655,23.044],[-1.664,22.79],[-1.26,22.702],[-1.287,22.651],[-1.488,22.697],[-1.515,22.499],[-1.734,22.339],[-1.839,22.36],[-1.883,22.119],[-2.006,21.95],[-1.813,21.351],[-1.927,21.321],[-1.936,21.224],[-1.76,21.076],[-1.909,21.085],[-1.936,20.891],[-1.839,20.836],[-1.979,20.751],[-2.041,20.561],[-2.181,20.57],[-2.137,20.481],[-2.278,20.477],[-2.497,20.038],[-2.33,19.772],[-2.532,18.788],[-2.541,18.577],[-2.444,18.577],[-2.47,18.223],[-2.549,17.674],[-3.049,16.8],[-2.979,16.011],[-2.716,16.011],[-2.584,16.357],[-2.435,16.445],[-1.848,16.64],[-1.602,16.517],[-1.594,16.61],[-1.418,16.711],[-1.357,17.159],[-1.006,17.07],[-.752,17.133],[-.725,17.277],[-.822,17.412],[-.717,17.535],[-.752,17.906],[-.91,18.003],[-1.032,18.269],[-.971,18.408],[-.804,18.476],[-.646,18.674],[-.427,18.548],[-.339,18.282],[.415,17.974],[.599,18.113],[.678,18.337],[.827,18.282],[1.002,18.4],[1.274,18.1],[1.327,17.796],[1.634,17.513],[1.669,17.108]],[[33.51,20.477],[33.616,20.456],[33.668,20.35],[34.028,20.494],[34.493,20.11],[34.633,19.721],[34.431,19.73],[34.133,19.438],[34.045,19.481],[34.089,19.261],[34.493,18.898],[34.633,18.662],[34.58,18.877],[34.633,18.949],[34.668,18.831],[34.8,18.928],[35.01,18.94],[35.22,18.852],[35.422,18.341],[35.72,18.142],[35.94,17.568],[35.843,17.513],[35.852,17.433],[36.133,17.159],[36.299,17.167],[36.308,17.062],[36.168,17.07],[36.352,16.982],[36.439,16.8],[36.817,16.513],[36.86,16.327],[37.15,16.002],[37.22,15.559],[37.483,15.183],[37.623,15.318],[37.667,15.525],[37.597,15.491],[37.571,15.593],[37.685,15.707],[37.501,16.272],[37.65,16.268],[37.965,15.981],[38.158,15.673],[38.123,15.394],[38.228,15.377],[38.22,15.268],[38.395,15.242],[38.641,15.386],[38.588,15.707],[38.746,16.158],[38.912,16.188],[39.149,16.382],[39.325,16.196],[39.386,16.399],[39.614,16.458],[39.719,16.623],[39.789,16.606],[39.807,17.074],[39.623,17.117],[39.491,17.256],[39.64,17.484],[39.57,17.649],[39.675,17.779],[39.167,18.079],[39.412,17.995],[39.912,17.982],[39.93,17.872],[40.184,17.864],[40.508,17.598],[40.772,18.092],[40.605,18.227],[40.245,18.256],[40.368,18.531],[40.596,18.455],[40.789,18.527],[40.894,18.235],[41.35,18.214],[41.912,18.543],[41.841,18.936],[41.929,18.704],[42.052,18.657],[42.464,19.054],[42.49,18.987],[42.701,19.113],[42.771,19.278],[42.859,19.16],[43.113,19.227],[43.402,19.143],[43.569,19.346],[43.551,19.747],[43.28,19.983],[42.175,20.384],[41.859,20.321],[41.684,20.422],[41.377,20.148],[41.175,20.304],[40.991,20.338],[40.789,20.599],[41.254,21.106],[41.508,21.266],[41.622,21.245],[41.605,21.406],[41.692,21.494],[41.806,21.418],[41.929,21.452],[42.034,21.659],[41.903,21.676],[41.824,21.84],[41.324,21.845],[40.473,22.17],[40.202,22.106],[40,21.916],[39.754,21.824],[39.667,21.684],[39.5,21.794],[39.623,22.068],[39.491,22.212],[39.553,22.309],[39.412,22.351],[39.088,22.288],[38.553,21.866],[37.553,21.925],[37.325,21.832],[37.001,21.921],[36.86,21.756],[36.799,21.937],[36.597,22.03],[36.352,21.79],[36.15,21.862],[35.896,21.802],[35.641,22.073],[35.536,21.929],[35.212,21.777],[35.036,22.187],[34.94,22.153],[34.729,22.326],[34.642,22.756],[34.466,22.946],[34.589,23.107],[34.484,23.677],[34.624,24.175],[34.51,24.188],[34.414,24.356],[34.335,24.732],[34.414,24.859],[34.291,25.171],[33.914,25.285],[33.747,25.146],[33.318,25.678],[33.414,25.847],[33.291,25.973],[33.291,26.226],[33.554,26.273],[33.66,26.476],[33.09,26.855],[32.967,26.864],[32.949,27.041],[32.616,27.134],[32.555,27.413],[32.625,27.662],[32.783,27.687],[32.748,27.995],[32.362,28.168],[32.353,28.514],[32.09,28.907],[32.046,29.165],[31.634,28.983],[31.143,29.198],[30.95,29.084],[30.503,29.143],[30.257,29.401],[29.81,29.68],[29.564,29.464],[29.257,29.515],[29.073,29.371],[28.503,29.173],[28.179,29.211],[28.345,28.962],[28.222,28.827],[27.933,28.793],[27.802,28.89],[26.995,28.831],[26.241,29.165],[26.232,29.249],[26.311,29.27],[26.074,29.891],[25.627,29.967],[25.416,30.228],[25.267,30.266],[24.925,30.174],[24.636,30.355],[24.566,30.195],[24.32,30.233],[23.89,30.064],[23.119,30.224],[22.917,30.376],[22.891,30.482],[22.584,30.57],[22.47,30.515],[22.329,30.621],[22.101,30.549],[21.865,30.296],[21.619,30.262],[21.391,29.815],[21.102,29.713],[20.891,29.502],[20.786,29.262],[20.549,29.207],[20.146,28.755],[20.102,28.299],[19.892,28.244],[19.83,28.025],[20.111,27.544],[20.137,27.907],[20.225,28.067],[20.663,28.316],[20.804,28.519],[21.496,28.544],[21.593,28.485],[21.689,28.565],[21.777,28.244],[21.926,28.502],[22.215,28.396],[22.11,28.7],[22.207,28.666],[22.286,28.759],[22.408,28.734],[22.75,28.882],[22.759,29.004],[22.628,29.127],[22.838,29.051],[22.908,28.818],[23.233,28.924],[23.785,29.333],[23.978,29.262],[24.241,29.418],[24.346,29.367],[24.048,29.198],[23.794,29.236],[23.531,29.059],[23.426,28.768],[23.505,28.557],[23.645,28.531],[23.75,28.544],[23.847,28.683],[24.066,28.683],[23.838,28.607],[23.645,28.312],[23.733,28.27],[23.689,28.16],[23.925,27.565],[24.066,27.582],[24.031,27.434],[24.215,27.476],[24.338,27.345],[24.215,27.43],[23.847,27.362],[23.899,27.223],[23.996,27.21],[23.864,27.117],[23.952,26.708],[24.013,26.661],[24.303,26.898],[24.504,26.817],[24.618,26.885],[24.399,26.539],[24.68,26.522],[24.425,26.362],[24.531,25.986],[25.048,25.644],[25.881,25.534],[28.301,24.846],[28.486,24.61],[28.468,24.529],[28.959,24.04],[29.345,23.369],[30.082,22.748],[30.59,22.064],[30.704,21.659],[30.66,21.262],[31.011,21.346],[31.318,21.545],[31.423,21.845],[31.406,22.089],[31.739,22.098],[31.879,22.389],[32.151,22.697],[32.248,22.71],[32.59,22.419],[32.712,22.102],[32.625,22.039],[32.783,21.76],[32.642,21.596],[32.528,20.924],[32.809,20.734],[32.993,20.726],[33.195,20.46],[33.221,21.102],[33.396,21.773],[34.002,21.967],[34.028,21.874],[33.817,21.562],[33.817,21.157],[33.51,20.477]],[[14.937,-4.012],[14.867,-4.261],[15.025,-4.468],[14.797,-4.641],[14.753,-4.814],[15.103,-4.894],[15.288,-5.422],[15.095,-5.607],[15.068,-5.776],[14.875,-5.802],[14.858,-5.954],[14.761,-6.021],[14.569,-5.992],[14.253,-6.363],[14.218,-6.54],[14.034,-6.684],[14.121,-6.899],[14.586,-7.047],[14.753,-7.275],[14.718,-7.435],[14.393,-7.41],[14.253,-7.575],[14.042,-7.663],[13.937,-7.921],[13.56,-8.018],[13.314,-8.288],[13.297,-8.575],[13.043,-8.305],[12.867,-8.36],[12.806,-8.689],[12.63,-8.782],[12.534,-8.959],[12.508,-9.723],[12.446,-9.66],[12.236,-9.74],[11.964,-10.23],[11.929,-10.462],[11.771,-10.361],[11.683,-10.395],[11.28,-10.736],[10.798,-11.302],[10.561,-11.433],[10.272,-11.885],[10.236,-12.239],[9.956,-12.569],[9.938,-12.704],[9.798,-12.754],[9.693,-12.623],[9.517,-12.737],[9.509,-12.881],[9.368,-12.873],[9.202,-13.016],[9.193,-13.164],[8.991,-13.388],[9.07,-13.704],[9.21,-13.789],[9.07,-13.995],[8.605,-14.088],[8.491,-14.194],[8.088,-14.24],[7.535,-14.696],[7.369,-14.709],[7.229,-14.869],[6.878,-15],[6.72,-15.207],[6.299,-15.313],[5.992,-15.498],[6.246,-15.726],[6.457,-15.781],[6.58,-15.958],[6.36,-16.452],[6.58,-16.381],[6.922,-16.516],[7.079,-16.389],[7.29,-16.465],[7.597,-16.258],[7.86,-16.267],[7.974,-16.528],[8.325,-16.727],[8.351,-16.87],[8.202,-16.917],[8.263,-17.022],[8.491,-17.208],[8.675,-17.238],[8.711,-17.44],[8.561,-17.588],[8.57,-17.689],[8.36,-17.803],[8.044,-17.74],[7.948,-17.816],[8.018,-18.103],[7.799,-18.268],[7.237,-18.348],[7.448,-18.588],[7.571,-18.529],[7.685,-18.588],[7.86,-18.867],[7.562,-19.006],[7.465,-19.158],[7.307,-19.179],[7.044,-19.479],[6.588,-19.652],[6.387,-19.521],[5.834,-19.365],[5.773,-19.124],[5.65,-19.053],[5.668,-18.93],[5.597,-18.892],[5.334,-19.082],[5.133,-19.12],[5.001,-19.289],[4.799,-19.217],[4.203,-19.42],[3.958,-19.851],[3.782,-19.96],[3.642,-20.193],[3.651,-20.319],[3.44,-20.387],[3.624,-20.513],[3.73,-20.876],[3.563,-20.813],[3.861,-21.189],[3.8,-21.594],[3.554,-21.51],[3.458,-21.839],[3.379,-21.518],[3.247,-21.404],[3.072,-21.396],[2.931,-22.004],[2.651,-22.143],[2.668,-22.303],[1.993,-22.865],[1.791,-23.211],[1.844,-23.304],[2.055,-23.316],[2.107,-23.489],[2.423,-23.823],[2.353,-23.924],[2.484,-23.983],[2.572,-24.165],[2.747,-24.114],[2.791,-23.988],[2.923,-24.038],[3.519,-23.751],[3.686,-23.443],[3.949,-23.325],[4.036,-23.35],[4.036,-23.464],[4.273,-23.595],[4.273,-23.768],[4.519,-23.92],[4.712,-24.224],[4.905,-24.093],[4.922,-23.937],[5.15,-23.705],[5.361,-24.169],[5.501,-24.249],[6.264,-23.519],[6.536,-24.207],[6.948,-24.313],[6.939,-24.106],[7.193,-23.966],[7.711,-24.342],[7.799,-24.266],[8.07,-24.296],[8.369,-24.562],[8.307,-24.963],[8.456,-25.047],[8.483,-25.157],[8.64,-25.136],[9.175,-25.419],[9.289,-25.385],[9.368,-25.55],[9.561,-25.664],[9.631,-25.512],[9.851,-25.419],[10.087,-25.14],[10.14,-24.899],[10.482,-24.861],[10.877,-24.511],[11.14,-24.583],[11.227,-24.688],[11.552,-24.688],[11.727,-24.617],[11.806,-24.41],[11.903,-24.376],[12.35,-24.473],[12.42,-24.562],[12.648,-24.49],[12.718,-24.38],[12.858,-24.418],[13.016,-24.245],[13.157,-24.241],[12.894,-23.701],[12.639,-23.739],[12.516,-23.346],[12.552,-23.114],[12.78,-23.025],[12.85,-22.81],[12.788,-22.725],[12.876,-22.417],[12.823,-22.172],[13.008,-22.269],[13.341,-22.168],[13.472,-22.042],[13.692,-22.067],[13.639,-21.809],[14.086,-21.539],[14.332,-21.548],[14.516,-21.248],[14.709,-21.379],[14.788,-21.239],[14.911,-21.206],[14.963,-21.273],[15.568,-21.391],[15.7,-21.349],[16.086,-20.965],[15.937,-20.855],[15.884,-21.066],[15.77,-21.075],[15.709,-20.969],[15.682,-21.066],[15.665,-20.982],[15.577,-21.062],[15.498,-21.016],[15.586,-20.986],[15.586,-20.897],[15.489,-20.779],[15.296,-20.779],[15.13,-20.496],[15.016,-20.513],[14.946,-20.623],[14.954,-20.496],[14.683,-20.572],[14.753,-20.471],[14.56,-20.433],[14.577,-19.821],[14.183,-19.732],[14.235,-19.699],[14.148,-19.593],[13.832,-19.648],[14.034,-19.851],[13.876,-19.766],[13.797,-19.834],[13.779,-19.749],[13.735,-19.834],[13.762,-19.749],[13.665,-19.8],[13.735,-19.682],[13.674,-19.627],[13.314,-19.732],[13.534,-19.526],[13.367,-19.593],[13.35,-19.458],[13.262,-19.593],[13.113,-19.644],[13.236,-19.69],[13.174,-19.813],[12.797,-19.8],[12.894,-19.766],[12.832,-19.749],[12.902,-19.631],[13.069,-19.597],[13.043,-19.458],[12.981,-19.509],[12.937,-19.458],[13.043,-19.374],[13.06,-19.26],[12.981,-19.268],[13.2,-18.943],[13.104,-19.032],[12.85,-18.994],[12.946,-18.901],[12.788,-18.821],[12.666,-18.909],[12.762,-18.749],[12.499,-18.601],[12.648,-18.618],[12.648,-18.445],[12.499,-18.344],[12.683,-18.369],[12.657,-18.204],[12.595,-18.192],[12.674,-17.938],[12.446,-18.023],[12.569,-17.98],[12.622,-17.829],[12.157,-17.778],[11.666,-17.229],[11.49,-17.162],[11.49,-17.335],[11.438,-17.162],[11.298,-17.246],[11.122,-17.064],[11.061,-16.735],[10.912,-16.684],[11.061,-16.701],[10.912,-16.554],[10.789,-16.22],[10.728,-16.258],[10.789,-16.186],[10.78,-15.806],[10.675,-15.76],[10.771,-15.452],[10.605,-15.329],[10.596,-15.021],[10.429,-14.975],[10.289,-14.713],[10.342,-14.523],[10.543,-14.388],[10.508,-14.337],[10.438,-14.388],[10.464,-14.329],[10.631,-14.215],[10.622,-13.907],[10.657,-14.147],[10.71,-14.118],[10.806,-13.734],[11.473,-12.974],[11.482,-12.877],[11.64,-12.915],[11.894,-12.759],[12.078,-12.581],[11.982,-12.501],[12.06,-12.501],[12.078,-12.4],[12.113,-12.501],[12.288,-12.56],[12.271,-12.433],[12.508,-12.125],[12.297,-11.956],[12.446,-11.526],[11.929,-11.682],[12.28,-11.577],[12.166,-11.547],[12.227,-11.458],[12.253,-11.534],[12.464,-11.458],[12.78,-10.926],[13.095,-10.589],[13.937,-9.972],[13.963,-9.795],[14.165,-9.546],[14.016,-9.419],[14.2,-9.521],[15.217,-8.719],[14.753,-8.871],[15.112,-8.719],[15.217,-8.647],[15.147,-8.613],[15.288,-8.63],[15.288,-8.495],[15.367,-8.55],[15.717,-8.199],[15.603,-8.199],[15.647,-8.035],[15.849,-7.946],[15.954,-8.031],[15.937,-8.132],[16.138,-8.047],[16.208,-8.115],[16.331,-7.841],[16.235,-7.904],[16.235,-7.841],[16.603,-7.79],[16.454,-7.621],[16.585,-7.431],[16.664,-7.473],[16.673,-7.342],[16.585,-7.258],[16.735,-7.275],[16.656,-7.566],[16.699,-7.655],[16.875,-7.587],[16.91,-7.638],[16.954,-7.587],[16.866,-7.499],[16.752,-7.52],[16.787,-7.241],[17.05,-6.996],[17.015,-6.925],[17.103,-6.954],[17.217,-6.616],[17.612,-6.072],[17.769,-6.046],[17.638,-5.89],[17.734,-5.869],[17.804,-5.975],[17.831,-5.844],[17.989,-5.717],[17.989,-5.565],[18.103,-5.616],[18.024,-5.683],[18.05,-5.823],[18.12,-5.823],[18.26,-5.464],[18.427,-5.375],[18.304,-5.308],[18.357,-5.253],[18.296,-5.135],[18.208,-5.13],[18.296,-5.05],[18.322,-5.118],[18.559,-4.345],[18.506,-4.341],[18.752,-4.037],[18.752,-3.712],[18.69,-3.661],[18.848,-3.412],[18.857,-3.21],[19.12,-2.581],[18.962,-2.64],[19.094,-2.509],[19.19,-2.053],[19.286,-1.939],[19.278,-1.648],[19.199,-1.639],[19.155,-1.977],[19.076,-1.766],[19.172,-1.694],[19.085,-1.555],[19.26,-1.078],[19.05,-1.327],[19.243,-1.023],[19.304,-1.057],[19.269,-.981],[19.357,-.854],[19.286,-.765],[19.208,-.829],[19.26,-.922],[19.137,-.964],[19.102,-.732],[19.286,-.63],[19.26,-.495],[19.172,-.495],[19.26,-.339],[19.278,-.508],[19.322,-.449],[19.286,-.082],[19.681,.505],[19.655,.619],[19.593,.636],[19.611,.552],[19.436,.687],[19.567,1.02],[19.69,1.109],[19.637,1.324],[19.532,1.206],[19.523,1.033],[19.453,1.151],[19.374,1.1],[19.488,.97],[19.418,.759],[19.041,1.134],[19.041,1.375],[19.146,1.286],[19.12,1.442],[19.383,1.759],[19.269,1.873],[19.067,1.649],[18.909,1.649],[19.129,1.987],[19.041,2.092],[18.971,2.059],[19.085,2.249],[18.988,2.266],[19.094,2.405],[19.076,2.624],[19.243,2.831],[19.19,2.975],[19.26,3.072],[19.085,3.055],[19.076,2.709],[18.997,2.456],[18.936,2.468],[19.05,2.81],[18.848,3.093],[18.936,3.19],[19.041,3.08],[19.041,3.287],[19.129,3.41],[18.874,3.823],[18.708,3.79],[18.594,3.667],[18.638,3.891],[18.567,3.891],[18.559,4.389],[18.427,4.473],[18.103,4.44],[17.883,4.794],[17.699,4.769],[17.401,4.866],[17.252,5.115],[17.006,5.191],[16.84,5.47],[16.735,5.373],[16.366,5.453],[16.103,6.002],[15.91,5.947],[15.673,6.018],[15.086,6.322],[14.911,6.495],[14.481,6.618],[14.332,6.804],[14.13,6.736],[14.2,6.664],[14.095,6.555],[13.814,6.546],[13.814,6.479],[13.744,6.563],[13.735,6.495],[13.648,6.546],[13.753,6.411],[13.727,6.111],[13.63,6.002],[13.735,6.411],[13.665,6.377],[13.648,6.187],[13.7,6.445],[13.578,6.584],[13.534,6.246],[13.385,6.12],[13.253,6.175],[13.148,6.048],[13.051,6.065],[13.113,6.242],[13.016,6.445],[12.832,6.445],[12.858,6.512],[12.683,6.652],[12.648,6.529],[12.648,6.618],[12.736,6.66],[12.832,6.563],[12.911,6.669],[13.034,6.58],[13.157,6.766],[13.157,7.036],[12.262,6.956],[13.174,7.357],[13.025,7.614],[12.946,7.627],[12.929,7.542],[12.815,7.813],[12.446,7.661],[12.113,7.196],[11.946,7.095],[12.411,7.711],[12.929,8.007],[12.858,8.142],[12.85,8.041],[12.788,8.184],[12.666,8.192],[11.508,7.162],[12.63,8.404],[12.56,8.788],[12.446,8.876],[12.174,8.881],[11.841,8.674],[11.07,7.863],[10.789,7.728],[11.412,8.378],[11.71,8.897],[11.745,9.075],[11.648,9.206],[11.701,9.328],[10.114,9.927],[9.789,10.248],[9.561,10.721],[9.245,10.898],[9.044,11.164],[8.447,11.337],[8.123,11.245],[8.395,11.097],[8.386,11.004],[8.579,11.038],[8.711,10.953],[8.439,10.97],[8.623,10.882],[8.605,10.725],[8.351,10.822],[8.246,10.704],[8.342,10.409],[8.395,8.859],[8.535,8.121],[8.728,8.116],[8.982,7.893],[9.07,8.108],[9.061,7.867],[8.807,7.521],[8.553,7.509],[8.246,7.184],[8.088,7.196],[7.948,7.39],[7.851,7.39],[7.799,7.099],[7.667,7.044],[7.588,6.858],[7.641,6.702],[7.509,6.804],[7.457,6.702],[7.535,6.707],[7.746,6.428],[8.439,6.424],[8.658,6.145],[8.956,5.964],[8.825,5.541],[8.991,5.381],[9.035,5.465],[9.412,5.541],[9.57,5.651],[9.798,5.343],[9.947,5.398],[10.631,5.212],[10.938,5.681],[11.07,5.508],[11.341,5.736],[11.666,5.833],[11.526,5.436],[11.552,5.326],[11.692,5.309],[11.622,5.115],[11.508,5.031],[11.447,5.111],[11.21,4.807],[10.991,4.706],[10.956,4.579],[10.85,4.524],[10.929,4.178],[10.877,3.882],[10.719,3.781],[10.754,3.688],[10.885,3.595],[11.07,3.642],[11.271,3.325],[11.78,3.439],[11.903,3.557],[12.096,3.524],[12.271,3.595],[12.201,3.346],[12.306,3.089],[12.192,2.827],[12.946,2.823],[13.113,2.586],[13.551,2.548],[14.183,1.987],[14.446,1.928],[14.683,2.114],[14.919,1.89],[15.051,1.316],[14.972,.75],[14.858,.573],[14.788,.197],[15.147,-.673],[15.139,-.998],[14.735,-1.745],[14.718,-2.209],[14.533,-2.256],[14.446,-2.551],[14.542,-2.847],[14.525,-3.104],[14.612,-3.307],[14.805,-3.374],[14.937,-4.012]]]},No=["เวลาให้บริการ","รถสาธารณะ","ป้ายบอกทาง","ผังทางเดินรับบริการ","ชื่อผู้รับผิดชอบ","โต๊ะระดับเอื้อมถึง","แสงสว่างและจุดรวมพล","ที่นั่งและน้ำดื่ม","ห้องน้ำ","ระบบคิว","จุดแรกรับ","แผนผังขั้นตอน","จุดประเมินความพึงพอใจ","เขตปลอดบุหรี่","ที่จอดรถผู้พิการ"],eg=["data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAIwAvgDASIAAhEBAxEB/8QAHAABAAEFAQEAAAAAAAAAAAAAAAECAwUGBwQI/8QAXxAAAQMDAQMGBwgOBgcGBAcAAQACAwQFEQYSITEHE0FRcYEiMmGRobHBFBUzQkNSktEIFyM2U2Jyc3SCk6LS4TQ1N1SywhYkJVVWg7NEY2SElNMmRXXxRmaVo6Ti4//EABsBAQACAwEBAAAAAAAAAAAAAAABAgMEBQYH/8QANhEAAgIBAQYCBwgDAQEBAAAAAAECAxEEBRIhMUFREzIUQmFxgZGhBhUiM1Kx0fAjweE0JFP/2gAMAwEAAhEDEQA/AOuphEXZOSQilEBThFVhQgKUwqlGFIIUKpQgIRThQgCYREIIRSiAhFOFCAYUYUopBThFUmEBQiqwmEGClMKcIhBGFGFKKQU4TCqTCApTKqwowgIRThRhAEwiIBhRhSmVIIwmFKICMJhSiAhQqkQFKKpEBChVIgIUKpEBCYUogITClEBGEwpRARhFKIAiJhQAiYU4QEIpwpwgKUwqsIgIRSiAYRFKAhFOFKgnBSpwpTCAhSmFKAjCYVWEwgIwmFKKAEREARThMIAmFKISERMIAilEBGFKnCICFOEU4UAhFOEQBMKUUEkKFUowpIIRThEBCYREBCKUQFOEVWFCApTCqUYUghQqsIgKUU4RAQmERCCMIpRAQilMICEwiICMKMKpFIKcJhVJhAUIqsJhBgpRThMIQRhMKcLXtU6iitMToYC2SucNzehnlP1LHddCmDnN4Rmo09momq61lsao1DFZ4xHEGy1jhkMPBo63fUrFi1ZS1+IqzZpqknAyfAd2Ho7CuczzSVEz5ZnufI85c5x3kq2vOS2vd4u/Hy9v71PYQ2Bp/B8OXm7/AN6HcMJhcvsOqKy2OEcpdUU3DYed7R+KfYuhWm70d1i26SXLgMujduc3tC7el19WpWE8Pseb12y79G8yWY91/vse3CYVSLdOaU4TCqRAU4RVYTCApwiqwmEBThFVhMICnCYVSICnCYVSICnCnClEBGEUogGEwpTCAjCKcJhAQinClQSUqVOEwgIwpTCnCAhMKUQEYU4U4RAQpwiKAMIilAQinCISQpUogIwpRMIAinCICMKcKcJhAQpwiKAEU4RAMJhSiAIiISEU4RQME4UYUogKcIqkwgKUUkKMICEwpwiAhQqlCkEIpwiEEJhEQEYRSiApwmFVhMIClRhVIpyCnCKcJhAUoqlGEBCKcIgIwmERCCMIpRAQilMICEU4Wpaw1MKBrqOgeDVkYe8fJ/z9SxX3wog5zZsabTWaqxV1riVat1M23NNLQua+tPjO4iLt8vkXOJZHzSvkle58jzlznHJJVLnFzi5xJcTkk9KheS1ernqZZly6I97odBXoobsOfV9wiItU3QrkE8tPK2WCR8cjeDmHBCtoieOKDSawzerBrNpDYLuCDwE7R/iHtC3WGSOeJssL2vjcMtc05BC4gslZ71W2mUOpZTzZPhRO3td3dHaF2dJteUPw3cV36/8ATz2v2DC3M9P+F9un/P2OwYTCwdh1NRXUNjJ5iqO7mnnxj+Ken1rPYXoKroWx3oPKPJ3UWUS3LFhlOEwqsKMLIYiMIqsKMICMJhVYUYQEYTCnCnCApwmFUmEBThMKpEyCEUomQRhMKUwgGEU4TCgEIpRAQpwiIBhERAEU4TCAhFOEQkYTClEBClMKUBCKUwgGEU4RAQpwinCgEIpwpQEYTClEAREwoJCKUQEKcIiAIpwmEBCKrCICVGFKKCSMKFUoTJBCKcIpBGFGFKICMKMKpEBSiqwowgIUYU4RARhFKIClFUowpIIRThEBGFGFKICEUogKcJhVYTCApUYVWEU5BThMKrCjCAhQqsLRdY6qLTJQWt+/xZZmnh5G/WsGo1MNPDfmbWk0dmrs8Otf8L+rtVNpWuo7ZIHVHCSUbxH5B5fV6ueOcXOLnElxOST0qEXk9Vqp6me9P5Hu9Foa9HDcr59X3CIi1jcCIiAIiIAiIgAJBBBwQtq0/rCpoi2G4F1TTcNo+OwdvT3rVUWWm+yiW9W8GDUaWrUw3LVlHardcKW5Qc9RTNlZwOOIPUR0L14XEqKsqKGcTUkz4pB0tPHtHSPIVv1g1nBUNbFdNmCbgJB4ju3q9S9FpNqwt/DZ+F/Q8lrth20ZnT+KP1X8m3YTCNcHNDmkFpGQR0qV1TgjCjClEAwmERAMJhEQDCIpQEIpwmEBCKcIhJCKpEBCYUjfwVQjeeDT5lSdkIcZtItGEpeVZKMJhXhBIfi47SqhTP6SAtSe09JXzsXzz+xnjor5coM8+FK9Qpet3oUmGNgy92B1k4WnP7QaKPKTfuT/AN4NiOy9RLmsfE8iYV2SqoIfHqIQerbBPmXjn1DZ6fO1VR5HEALUn9pavUrb+S/k2IbFtfmkj0BpPAZVYieeDSsJPri0RZDHPeR1AYKxtRyiUzSeYpXO6iTx7ty15faG+X5dWPe8/wAG1DYOebb+Bt4gkPQB3qoUzulwXPajlEqXZ5imjaOjPH1lY6o11dpSdh7WDoAA3LBLbG0J8sR+H85NuGwa1zTfvZ1YUw6XFHRwxAGRwaD852FxefUt2n8esk853edeCSvq5CS6okyekHC15arX2ea1/Dh+2DbhsaqPqr9zt0tfbofGqYOwPBRssc7RJCcxu3tOMZC4dHVzxu2mzPz5TlbdbNeVEQayvpY5WDA24vAIHZwPoW7sq7wLZT1FjeVjjlmrtLZNk61GiK+HA6JhMLC23VFqrwAypEMhz4E3gEd/D0rNAggEbwV6qFsLFmDyeVtospe7ZFp+0lEU4VzGQilEBGFOETCAIpAU4QFKnCnCIBhMKUQBETCgkIpwiAnCjClEJIwowqkwgKUVWFGEIIUKcIgIwilEBSiqUYUkEJhThQgIwmFKICnCKpMIClFOEwgKUwpwiAjCKUQFKKpQpyQQinCYQEJhHENaXOIDQMkk8FzvV+rHVBkobY/FP4skw4v6w3yeXp7OOvqdVDTQ3p/I3NForNZPcr+L7F7WWqg4PoLXJkb2yzN/wtPtWiIi8nqNRPUT35nu9Jo69JX4dfz7hERYDaCIiAIiIAiIgCIiAIiIAiIgMzYtRV1ocGxv52n6YXnd3dXcuj2W/wBDd2gU8mzPjJhfucOzr7lx9VRvdG9r43OY9pyHNOCFv6XaNun/AA849v4OVrtkU6v8S/DLuv8AZ3TCLn2ntayQ7EF3BkjAwJ2jwh2jp7ePaug0D47hTNqKSWOWF3BzXZ7l3o7T0zhvyml7+B5PUbL1NE91xz7VyJUYXqFI7pcAqxSN6XHuCwT27oYevn3J/wAFY7N1EvV/Y8WFK9bm00fjyNHa4LzzXC2U/wALPC3tK05/aXTLhCLfy/k2YbGvlzaKFIY48Gk9y8M2rbJBwqmOx8zBWOn5QLWzPNNlk7iPWFry+0lj/Lp+b/4bUNgTfOX0NiEEh+KVWKaQ8cDvWkT8o7fkKMn8s49qxs/KFcX/AAUMcfbv9i1pbb18/LFL++824fZ+HXPzR0sUh6X+hVe5mAZc4rkNRrK8zf8AaAz8gH61jZ73cpzmSslJ8hx6lglrto2c7Me7H8G3DYdMfVX1O2Oko4/HmiHa8Lyz3q002ecqYWkb1xKSpnkOZJ5X/lPJVla8lqLPzLW/i/5NuGy6ockvkdjqNZ2aEHE22R8wAj0LHVHKFQszzMEkm7ceHowuWosXocObbZsrSQR0Go5RZDnmKRoHRtcfWsbUa9ukmebEcY6ABn2LUEWRaatdC609a6GdqNV3ifO1Vub5G8PMsfNdK6YkyVMhPWDj1LxIsirguSMirguSLj5pZPhJHu/KcSraIrFksBERSSEREAREQBERAFkrbe7jbiPclXIxoGNg+E3HYdyxqHcN6tGcoPMXhlLK4WLdmsr2m927X7xhtypA4dL4Dg/RP1rarbqG13AAQVbGvIH3OTwXdm/j3Lir6mBnjzRt7XAKw+6UTONQzu3+pdGnal8OEvxI4up2HpLOMfwv2cvkz6IwmFwag1/PbSBT1s0kYI8B7S5p6Mb+HdhdO0Dqmq1RTSzS2409PH4Inzhsjuprd/DpOepdjTa+F73cNM85rdlWaVb+8nH+9DbMKURb2TmBEwpQEJhSiAjCnCJhCQinClAUoqsIgJwmFKKAU4TCqRAUIqsIQgKUwpwikFOEwqlCApwiqTCEFKKcJhAQowpwmEGCMIpRMgpRVKMKSCEU4TCAjCjCqUICMKMKpEBSocQ1pc4gNAySeAUyyMijdJK9rI2jLnOOAB1krmOsdUvuL30dA4sohuc7gZfqHkWrqtVDTR3pc+iN3Q6GzWT3Ycur7FWstUG4OfRW95FIDh7xxl/l61qCIvKX3zvm5zZ7zTaavS1qutcAiIsRnCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAvfaLvW2ioE1BO6M/Gbxa7tHArwIoaTWGGk+DNon1xeZT4MrIx+I0/WsdUaiu05+6VsndgepYhMrGqa1yiiIxiuh6Za2ql+FqZ39HhSErzoiyJJcjIgiIpJCIiAIiIAiIgCKl8sbPHe1vacKw+upWcZ4+459SENpHpReB92o28JC7saVZffIB4scju3AU7rKuyK6mVRYOS/fMp+8u/krD77UHxI4mjygn2qdxlXdBGxotVfd613CUN7GhWH19W/jUSdzsepTuMq9RE3FW3zxMztysbjrcAtKfJI/x3ud2nKoU+GUep7I3F9xo28aiPuOfUrD71RN4Pc7safatUKKfDRV6iRsr7/Tg+BFK7twFYfqE/EpwO1/8AJYFFO4ijvm+pln3+qOdlkTR2En1rzyXiufnE2yD0NaF4CoKsorsUdk31PS+vq3+NUy9ziF53ve/x3Od2nKpRWwUbb5hEXqttFJcKyOnh3Fx3uPBo6SUIxngjNaF0pU6quwhj2o6OLDqifHit6h+Mejz9C+krdRU9uooaSjibFTwtDGMaMAD61pGm7rZtN2mKhttJUOA3ySPDWukd0uOCf/svZLrZ3yVCB5XSZ9i6um1Ol00eM8yfvOLrNDrtZP8ADXiK5ZaXx5m6ItBk1nXuJ5uGmaPKHE+teSXVN1eMCdrPyYx7VlltjTrll/AxQ+zurlzwvj/COkqcLlUt7ucnjV04/Jds+peWSsqZc87UzPzx2nkrBLbcPVgzZj9mbX5rEvhn+DrUk8MXwssbPynALyyXe2xeNXU3YJAT6FyhFgltyfqwXzNqH2YrXmsb+GP5OmzantMef9a2z1MY4+zC8kmsrazxGVL+xgHrK56iwy2zqHywjZh9nNJHm2/j/wAN/brWg37VPVDsDT7VcbrK2kZLKkeQsH1rniKi2vqO6+Rd/Z7Rvo/mdIbq21E75JW+UxlFzdFf751HZf34mN/ZzSd5fNfwdqwmEReoPEEIpRCCEUphAQiYRARhMKUQFOEwqkQFKhV4UYTIKUVWFGFIIwowqsKEBGFGFUiApRVYTCEFKK1V1cNDTunqd0TeJ6lgJ9eWiI4jbLIR1NwuPrdreiWeH4bb+h09Jsyeqhvxf+zZAM8AqKh7KaB807hHEwbTnO3ABabUco0I3QUTz5XOWq6m1TWX0NifsxUzTnm2Z8I9Z61offmok+FaS9rz/B06vs/l/jky7q7U8l4kNPT7UdC07m9Mh6z9S1pEWjbbO6TnN5Z6SiivTwVdawkERFjMoREQBERAEREAREQBERAEREAREQBERAEREAREQBERAFOVCITktyVMMZw+VgPVnerLrjTN+UJ7GlV1NLFUN8NvhdDhxCw9XQyQZONqP5w9qEOTR733eAeKyR3cArTryPiQnvcsUQqSFOEUc5GRfeJvixxjtyVYfdKs8Htb2NHtXkIUYVsIo5S7l59dVO4zv7jj1Kw+WR/jyPd2uJQhUkKSjbKcKFUoUlcFKKVCkgghUlVqkqSCFBUoUIKSoVQGTgcVdZR1MnwdPM/8lhKEYzyLBUL2Nt1WTgwlp6nkN9aue9FUPH5pv/MDvVlTlE7r7GPRZUWZ+MuqIexu0T6grkdnix90qXjyNiB/zJvIbkjClQVn4rRTE4cZ3nqa4D2Fehtkjaf6JM4fj7Xswm+kSqmzV0W5NsoxmOgjb2nP+IleiO0ykY5imix07DQfOBlV8RFlp5GjsY57w1gJcdwAW52B1NbKbZdG4zu8d4358nYvdFbqlvg+6Axn4pPqU+8+/fPn9T+apKyMlhmaumcHvJHrjuFM/wCUDT+MML0se14yxzXDyHK8AtMGN75POPqV2O3U7B4riesuIPoWFqPQ2oufVHsRURxtj8Xa73E+tVqhkCKh0sbfGe0dpVl9bSt41EXc4FThkOUVzZ6UXhfdaJvy2T5Gkqy690gG7nHdjVO5LsY3fWvWRlEWGdfoh4kLz2kBWn38/EpwO1+fYp8OXYo9XSupnkWtvvtQfFjiA7CfarTrxWEbntb2NCnwpGN66pdzaUWouuVY7jO/u3Ip8JlfvCHZn0yiqRe4Pm5ThFOEwgKUVWFGEyCEU4TCAhMKVCkDChSiAhFKIQQinCYQEKMI4hrS5xAaBkk8AFr911haLeXM5/3TKPiQDa9PD0rHZbCtZm8GWrT23Pdri2/YbBhUyOZEwvkc1jRxc44AXNLnygV02W2+COmbv8J3hu+oeYrVa64Vle/arKmWY/juJA7AubbtaqPCtZ+h2tP9nr58bWor5v8Aj6nU7nrG0UQIZOaqQA4bCMj6XBanctfXCfLaGKKlZ0OPhu9O70LTUXNt2nfZwTwvYdzT7E0tPFreft/jkeisrKmtk5yrnlmf1vcTjs6l50ULQbbeWdVJRWEgiIoICIiEBERAEREAREQBERAEREAREQBERAEREAREQBERAERQ5zW+M4DtKAlFZdVQN4zR/SCtuuFK3jKD2AlMEby7nqReB11pxw23dgVp94iG8Rux5SAp3WQ7IrqZRFgZNRRN6YW/lSheSXVMYz92gHYCVkjRZLlFmKWqqjzkjNVVuZJl0XgP6ugrEzQvhdsyNLT614ZdWN+LOT+TH9axty1G6ppnxxvnDzwccDG9Z4aG+TS3cGtZtHTxTalkzZCoeQ0ZcQB1laQ+qqHnw55XdryrRyTknJW9HZMusvoc2W2o+rD6m6vqqdnjzxDteFYfc6JvGob3An1LUMIVlWyoLnJmGW2LH5Yo6BBSzTxskiZlj2hzSSG5BGQd/kV02ycePzbf1w71ZWw6etsEljt0hc921TxkjIxnZCynvdS/gv3j9a4c5KMmj0ldUpwUu5pvvU7GXVEXY0OJ9Sqba49nwqh+eoRj15W6Clp2txzMeB1tBQPp4QcOijHTggKnidi/gJc2ahDa4HOxieQ9TCAfUVfFoYHbqSZw/H2vZhbK+vpG8aiPuOfUrL7vRt4Sl3Y0pvyfJFXCpc5L6GJ95iPEoY2/rZ9ZK9DLTKWgiOmjPkYAfOAvS++Uo4Nld2AfWrTr9H8WBx7XYTM30I36F6xcht1Q0EGp2B1MJP1KW2cZ8KYkeRuPavK+/PPiQNHa7KsvvlUeDYm9gP1qcTKvUade0ynvTB8+Xzj6ldFupQPg8+UuKwL7vWO4ShvY0Ky+vq3caiTuOPUm5PuVerpXKJtDKOnYMCFh7Rn1qsRwwnaDI2HrwAtPdUTO8aWQ9rirfHinhPqyHr4rlE3N9VTs8aeIdrwrL7nRt4zt7gT6lqKJ4SKPaE+iRtDrzRjg5zuxpVp99px4scp7QB7VriK3hRKPXWszzr+Pi05Pa/8AkrL79MfEijHbkrDop8OPYo9Xc/WMm69VZ4GNvY1Wn3SsdxnI7AAvA57W+M4DtKtuqYG8Zo/pBSoLsY3fY+cme19ZUv8AGqJfpFWnyPf473O7TleN1fTN4yjuBKtm50w4Fx7Gqyj7DE7M82e1FjnXaEeKyQ9uAqHXcfFhJ7XKd1ld+JlEWHN2k+LE0dpyqDc6l3BrB2NU7jI30ZtFgjWVjuBcB5GhUmWsd8eTz4TcJ3n0Rn0JAGSQB5VrxbUu3ue7vco9zPJyXBN1dx+LsZ508TfGlYO1wRYIUh6XjzIp3V3J3bOx9kopUL1h44YTCImQMKFKICFGFUmEBThFVhRhSCnCYVWEQFOFDiGNLnEBoGSTwAXN9a6/utjLmN0/VUse0WtqKjDmu7NklvpK5jddd3O5n/WnySN+a6TDfogALn37QjU91Jt/I62l2TO5KUpJL5/tw+p3i56ss9vLmvqhNICQWQDbOe3h6Vqdy5QqmTLbdSxwjd4cp2neXdw9a46+/wBU7xWRN7AfrVh94rX/AC2yPxWgLmW6/UWcE91ew7dGy9HTxknJ+3+Dfbjda+5OzXVcswznZc7wR2AbgvDw4rSn11U/xqiXucQrLnvf47nO7TlaEoyk8yeWdSN0ILdhHCN2fUQs8eaNva4BWX3OjZxqGHs3+paapTwyXqX0RtT71Rtzhz3djfrUQ3YVEojp6eR5PScDHateoqaSrmEcQ7T0ALa6KkjpIQyMZPxndJKrJJFoTnP3Ho7URFQzBERCAiIgCIoJAGSQB5UBKK06eFvjSxjtcFbdXUzeMre7JTAyj0ovEbnTjgXHsarMl4gZvLXAdbiAp3WyrnFdTJosFLqKnZu2oWnyyj1LySaqgb8rEOxriskaLJcosxS1VMeckbQi02XVzB4sjz+TGPavJJq0nxefI7Q31LKtDe/VZgltLTx9Y31Q5wb4xA7VzmXU8zuETj5XSErzSagqT4scTe0E+1Zo7MvfNGGW2NOuTydLdUQt8aWMfrBW3V9M3jKO4ErmL73Wu4PY3sYParL7nWu41Dx2bvUssdk2vm0YJbbqXJP+/E6e65044F57ArUl4haM7DsdbiAuXvqqh/jzyu7XkqySSck5Kyx2P3l9DDLbn6YfU6ZLqKBnF0LT+NKF5JdUwN4TQjsBcufIs0dk1rnJmCW2rnySN3l1bH8WVx/Jj+teSTVhPi+6D3gepamiyx2ZQu7MMtrah9TYZNTSuziJxPW6Un2Lzvv9QR4EUTe3JWGRZVoaF6pgltDUS5yMk69Vp4PY3saFZdc6xx31D+7AXjRZVp6lyivkYpam6XOT+ZefVVD/AB55T2vKtOcXHLiSfKoRZVFR5IxOTlzYREUlQiIgCIiAKCpUFQ+RJvtsutbFb6KJk7mxtiaABgbsLKGrqHjwp5T2vK1mjqIxSUu8+DG0Hd5FkPfOFrcBryewLy9sVvvC6noa7ZbqyzJOc5xy5xJ8pVKxrrq34sRPa7Ctm6yHxYm+fKx7rLb6Msiw5uNU7xY2jsaVSaqtdwyP1Qp3WN7sjNIsHt1ruL3DvAUGOpd40ru95Td9pP4uxnSccVQ6WNvjSMHa4LB+5Hu3ueM+dVCj63+hMLuTuz7GXNXTjjMzuOVbdcKYfKZ7AVjfcbOlzlUKWPynvTCJ8Ow9jrpAOAeewK2btH0RuPaVYFPEPi+lVCKMfEb5kwh4U+5U67H4sIHa5WzdJz4sbB3Eq4GtHBo8ylTw7E+DLqyx7vrHeKMdjFSaiudxc7zAL0omfYT4HdnkPut3jSP+mqTBM7xn57SV7ETeHgRPGKQ9Lx5lUKQdLz5l6kTeZPgw7HnFIwcS4qRTRjoJ71fUJlllXBdC0IIx8UKoRsHBjfMq0UZLbqXQgADgAFKIhIREQBERAEREB9gIpwmF6w8KQowpwmEBGEwpRAUoqkQgpRHuaxpc8hrRxJOAFjKu/wBqpciWtiLhxDDtns3ZVZ2Qhxk8GSumy14ri37lkyaLVKrW9DHup4J5jjpw0fX6FiKvXFbJkU1PDCOt2Xn2D0LTs2np4etn3HRq2JrLPUx7+H/Tf5oY54nxTxskieMOY8AgjqIK0LVPJrpmvDqgEWmXB8KBzWRk+Vh3ebCwtVqG61OecrZQD0MOx6sLGPe6RxdI5znHiXHJXPv2tVNYUM+86+l+z99b3nbu+7j/AAaTqLSFXaJniCop7hCCcPpiScdZH1ZWtkYODuK6vJIyMZke1o4ZccLE3Btvr90lM6peBuLGkEd/FcxXbzzjgdp6RRilvcfac+UgrZBp9jpfgasNJ3DIGO/ZWkahfPQ3ippY3uYyNwABwSNwPEBbWnqeoluxNHU2ejQ35rhyMor9HTSVUoZHuHxnHg0LUHVM7uM0n0ioiqJonh7JXhw6cre+7J48xz/vWGfK8HWaVtLRQCNkkY6SS4ZcVU6vpW8Zm92SuXuu9aeEoHY0K0+4VbuNRJ3HHqWFbJsfOSNl7brXCMWdRddKYcHOd2NVmS9U7OLXD8ogLlz55X+PLI7tcSrayx2P3l9DDLbj6Q+p0qTUtM3PhQjtlB9C8surIG8JIu5riufossdk1Lm2YZbaufJI3aTVzMHZe79WMe1eWTVzyTsiY94HqWpos0dmULoYJbW1L6mwyaondwjd+tISvM/UFU4nZjiHaCT61h0WVaGhcomGWv1EucjIuvVa7hI1vYwKy+5Vj+NRJ3HHqXkRZVp6o8or5GKWptlzk/mXX1M7/Hmkd2uJVo7+KIsiilyRhcm+bCIikgIiIAiKWMdI4NY0uceAAySgIReya1XCCDnpqGrjh/CPhcG+fCyWhLtQWPVNDcbtb/fKkgJLqY48M7JDePUSD3KG+GUSenR+iL1qi9UdBSUdREyocB7okicI2DpcSumXjkVtRsd3l05qE19ztO6qhdHstzv3A9xXXrVrTXNzt7Kix8n0cFKWgxGprGRbTejDcZXIb3ysXy5X7/R91rt9oE1Y1tb7lALpSDvDnY39q1t+cnwLYSNc1RyKal01puqvNzfSNp6doc5jZNp3cuXr7o+yD/slvn5sesL5A5PtD3fXN5FDaIxst8Kad5wyJvWfqWSqxuLciGuxqyL6xtH2N2nKOBrrzdayolPHYLY258m5W9TfY22WW3yv07X1UVUAXMbO4Pa7yZAGE8eA3WfKSL1XSgqLXcqmhrIzHUU8jopGnoLTg+peVZioREQBERAEREAREQBERAFBUqCofIk2u1QRut8DnNyS3rXsEEQ+I3zKzaf6tp/yV68Ly1z/AMkvez1dEI+HHh0RQI2Dg1o7lOFKLGZsYIwowqkwgKUUqMKQERSATwBQghQqth2M7Jx2KEIKUUqEJCIikgIiIAVClQgCIiEBQVKhAEREAREQBERAEReq22+sulW2lt1NNU1DuEcTC44693AeVAeVF0yl5J52xMN0u8NLK4EmOKIzY3nG/IG/d50RJswPU1p4yd2RYCr1daKfIbO+Zw6ImE+k4CwdZyhQs3U9KAeuWUD0D616Ceu08Ocvlx/Y85XsrV28VBr38P3N7RcmrdfVsoIbWU0A4ERAH15KwVbqb3ST7puE0ueglxH1LUnteteSLf0N+vYFj/NsjH6/wdoq7tbqT+kVkDD83bBPmG/oWGq9aWuHPM89UHo2WbI9OPUuQOvdIBu5x3Y1WnX6IeJC89pAWpPat8vJFI369i6KHGybl/f71Om1eu5iSKSijb1GVxd6Bj1rC1OqLvUcaoxjqjaG+nitHdf3fEpwO12fYrL77UHxY4gOwn2rUnqdTZ5pP9v2N6ujZ9Pkgn8M/ubTPUz1BzUTSynOcveXetWlqzrxWEbntb2NCtOuVY7jO/u3LWdcnxbNv06qKxFG3KCQBknAWmOqZ3eNNKe15Vpzi45cST5VPg+0o9oLpE3R1RC0ZdNGB5XBWXXCkbxqGdxytQQkAZJAHlU+Eij2hLojaTdqJnivJzvOGFW33ymHisld3D61qzpom+NKwdrgqDWU44yt7t6t4SMb19nsNmdf2fFp3Htdhcq1RUGq1BWzOaGlz+A8gA9i2t1wphweT2NK0q6yCW5VL28C84XU2VWo2NrscnampnbWlJ9TyoiLvHDCIiAIiIAiIgCIvtnQOkbHdOR+0Q3CipmxSU4kmk5sAuAcScnsCx2WbhZLJ8a0VmuddE6Sit9XUMHExROd6gvFNFJDI6OZjo5GnDmuGCO0L7d0Nyp6VvOpf9FrFA+Lmw5kREezG7YG/A7lyT7LHT1JTajslbRRMimrQ6OXZbjaIIwfWqRublhrAceBxvSujdQarldHYLZPWbJw5zcNa3tc4gLfn/Y+a4bT84Kej2sZLOfGfRlfRLvcnJRyQGaipmPkoaUEg7uemI4uPlcufchXK7qLWWuJLVe/crqd8D5Wc1Hs7BaR5fKqu2ck3HkicI+aL5Z7hYrlLQXalkpauI4dG8b113k75Arjqiy0V4uF1goKKqYJY2tj5x7mHeOkAblmfswaSJmoLHUxtAlkgc15A8bwt3qVzRmjOUrWOmLVBPeH2OwQQMZTsY90cj2AYBIbjORv3lWdjcE84GOJnKr7Ga1SUrjRX6p58DwS6NuyT5V896n0rW6b1c+w3PDZ2ytZtt4Oa47nBfZfJZoGfRMlWJ9RVl1M7RmKc5DCD4w3kriXL1amXnl/s1tc90TaqGnje9nEAvfkjy4VK7HlpsNG60PJryVaRpKWXUtZSvrHxtcfdlZsZJGdzA4LZY+Tbk11haHyWajopInDZFTRyHaae3K1+/cjOgrJTe+GqLvWNi2g3nqqqwCegZKw32MLoIdb61pLPKZLJHJmmOctLdtwac9OWgKnNbybJNS0Tpum0Hy+x2C8ww1dHUxujhdMwOBDt7XYPA5YQut8scdDour09q+mtzDDb6jmahkDGgmJ+7dwGc4XMPsobgy28qtirKc4qaWnjlcW8cCQkD0Fd21dSRa65J6psbWvNbQiaMHf90A2gPpBJPyyYXYnQWsrDynWKpkpqXLGHm56apaC5uc4z5ivmLXGj6TS/LpbLVTRD3unr6Z7IzwDXyNy3sGcLr32KOm6yz6eu1wrmOjbWTNbE1wxkM2gT2b1zvlVvEN3+yMs7aZ7XxUtfSQZac+EJGhw86tDhNqPIPkd85atSXPSWgpK+wNZ7uEsUUYdGX7nOAwAOnC+b7ryXai0xX2TUF4dFKyrq2OmDM5hc4g4d5/Qvrq+2qnujaI1oaaelmbUuDuBLd7c9hwe5aFpvXVl5Sa/UOmjshsD8QO6ZGDHhjyh3rCxwk4rgS0ev7IX+ya9/kD1hcf+xR1MKGWvskFpqauoqZRO6oiLQ2JgaB4WfL611/7IXI5Jb1k79hvrC579h1Ez3m1BLsjnPdDG7XTjZzhWj+WyOpkfsn7LRPsT7xPfKmmr4WgU9CJQGSbwDhvHy5Wz/Y3V9VX8l9E+snkmeyR7GuecnAO4ZXEfss5Hu5QqZjnEtZSt2QTuGV2X7GD+yyl/PSetJLFaY6nzVy7NDeVK9hoABlzuWgroHLx/ale8fhFz9bdflRR8wiIrEBERAEREAREQBERAFBUqCj5Em42Xfa6cnq9pXswvJZP6qp+w+sr2ryl/5kvez11H5Ufcv2KVGFUQowsZlKUVShCCFClFJBLyY4Nphw4nivOZpD8d3nV+f+jjtXlWSHI0Lm99lQc4uGSSrysN8YdqvqJGbT8mFBUqFU2CERFJAREQBQpKhAEREIBUIiAIiIAiKuGGSeVscEb5JHcGsaST3BAUK/Q0dRX1UdNRwvmnkIa1jBkkldG03yU1c2xNqOf3DCd/ueEh8xHlPis9J6wF0+y2e22OnMNoo46Zrhh7x4Uj/wAp53ns4dQUZNezURjwXE5xpfkr2mMqdS1DogcEUdPjbO7Phv4N6iACfKF0220VHaqP3JaqSGjpzxbEN7vK5x3uPlJKvooNOdsp8zx1/jM7Cimv4M70WePI1Zcz56dI9ww57iPKVQsIRUO8aof3EqkwF3jSvKxbq7nVxN9DOOe1vjOA7SrbqmBvGaP6QWGFKzrcqhTx9RPemETuTMm6vpm8ZR3AlWzc6YcC49jV4hDGPiBVBjBwa3zJhE+HLueh11h+KyQ+YKg3U/Egce0/yVsADgMKU4E+E+5JuNQfFpwO3Kg1tY7gxje7+aZUpwJ8L2lJmrXfKNaOwKk+6neNOR2FXFKnJKpiWDFK7e6d57yo9yNJ8J7ivQiZZPgw7FkUsf4x71UKaIfF9KuooyyyriuhQIYx8RvmWpV+Pd1RgYAkcPStxWmVhzWVB65HetdLZnnkczaiShHHctIiLtHECIiAIiIAiIgC+57ATByDxOBwW2l5/dcvhhfQ45c7PDyaDTsVvqn1RoHUvOEgNDi0jPZvWC+LljBeLwaZ9jM3a5W7ceqKU/urpP2WcrYrvpRzzhjJC49m0Fw7kw1d/oRqyG9e5fdRjjewR5x43Ssvyu8pc/KJU0MktDHSMpWlrQ1xJOSkoN2Z6EJ8D6y5Q7PJrnkvqaO1vY6Ssp2SwEnc44DgMrhnINpC7aP5ZIqK+wNhqH26WVrWu2vB2mhaXoblp1RpG1tt0D4ayjj+DZUDJZ5Aepea6cr+p63V0eoo5Kemr46Y0jObjy0Rl20ePTlVjXNJx6E5XM619ky6l/0/0cK/+i7jJ2c4V2LX9sut+0XLR6RuMdBVShnNzg7tjIyARnGQvh/WWsr1rGqhqL9Ve6JIWbDN2ABnPtV61a/1XaqIUlvv1dDTtGGs5zaDR1DOcJ4LwvYN4+ieQWyXTTPKNqm1364uramGkgcZXSOcPCcTu2loX2Q9396eXK3XSnIeaOGmlw05zsvcSO8Lj81/u01bPVyXGqNVPgSy84Q5+OGSvBUTzVMhkqJZJZDu2pHFx85V41Pe3mQ3wPuCsuei+VbR7aOquUJhlDZHRiYMlicPIfqWOtVbye8j1gqGUVwY97ztuAkEs0zugbt3qXxZk4xk46kVfA6Z4E7xs/KRqyfWmrqy8zsMbZCGRRk52GDgF3HkY5Z7Dp7QUFr1DLUCppXuZGGs29ph3g57SR3L5nRZZVqS3SqeD6W119kbTyW2ai0fQTRSvaWCpnAAYOtrQePavn2x3Z1v1Pb7vUB1Q+mrI6t4J3yFrw47+s4WLRI1xisIN5O966+yGqb/AKarbVbLY6gfVM5oz87lzWnccY6cLjmk9RV2l9QU14tr8VUDsja4OB4g+RYdFMa4xWEG2zqWteWzUWrbFUWmthpIqWfAfzbN/HrWsaN5QNQ6OpamnsFYKeOoeHyeACSQMLVERQiljAyzMap1LddU3H3de6p1TU7IYHEYwB0Kbdqm+22iFJQXWrp6YEkRRyENyVhkU7qxgZLtXUzVlQ+eqlfLM85c95ySe1WkRSQEREAREQBERAEREAREQBQVKgo+RJuVh32inPaP3ivcQvDp7+p6f9b/ABFZAheT1H5sve/3PYab8mHuX7FCFSVCxmRlJRSVCEEKFJUKSBN/R+9eVeuX+jHtXkWWHI593nDfGHavQvOOIXoUTMum5MKCpVKqbIREUkBEUIAiKMoQSoREAREQBTGx0j2sjaXPcQGtaMknqC3TTXJxebuGTVjfe2idvElQ07bh+LHxPfgHoK63pjS1q03GPe+EvqcEOqpsOkOcZA6GjcNw85UZMNl8Ye1nMNNcl90rwye8v966U4Ow9u1O4eRnxf1iCOorquntP2vTsJjtNNzbzjbnkO3K8gEZLujidzQAssd5JO8npUKDSndKfMhERDECoUlQgPLX+IztRTXfBN7UWaHIwz5ny9lSvpO5cmOlq3aIoHUz3b9qnlc3G/O4HLfQtWuXIrTOybZd5ozjc2ojD897cY6OhbMtn2x5cTbhtWiXPK/vsOKougXTkl1LRtLqZtLXN44hl2XeZ2PQtUu2nb1Zw59xtlXTsZxldGdgb8eMN3Ejp6Vrypsh5om3DU1TX4ZJmLDSeAKhU7biRlxPer+MrG1gmN2ehaRZGx2qW83eC308sMMs21h8xIaMNLt+AT0dS3FnJZcXMIFzt5lxua3nME9paPUowWd0I83g56i2m46B1FRE/wComoYPj07g/Pdx9C1yrpKmjk5urp5oJPmysLT5ihdSjLkyzlSoRCxKnKpypygJRQpyhJOVpdQdqplPW8n0rczwWlyHMrz1uK6my1+KRyNqvhH4lKIi7BxgiIgCIiAIiIAiIgCIiAIiID2Wamp6y6U1PW1baOmkfsyTuGRGOvC63VcmOjrfpqG+1ur6iS3TSGKOWCl3OcOjG/rXGF2LUzmt+x204wOG0a2Q4zv4NWKzOVhlkahVcnGo2UdZcI7fK22QR8+2aYhm1GRlpAPSRg48q9U3JRqiGyTXJ9NTlsMXPSQNqWOlZHjO0WgndhbzysVkNdqTQ1qrrlJDZzb6dtQI5MNbkbyR1reZ3WbTUOqo4zp+jop7ZPDRSRTc5U1P3N2NtxPT1daxu2SSJwjjdVog3K2aCpLZQRUddemTE1L5y8TloYclvxcZPDrV+r5HqyG2XV8N7tdTdLZG6apoIXlz2NGTxxjOBwWz2zUtmp6jkgfLcqVrbbFUe7Dzg+4bTG42urOCsLo3VVpt2rOUKrrq5jYbhFVNpX7zzpc92zjtBCnenjh/eI4Ey6ON50/yc0GzQUgurpGmeCD7qenLz8ZX28lGn6k3u1W7UklTqK1xPmkj9z7MR2fi7WePWVdt2vbBSwcmwlqnk2bbdWBsbjsZG7o39yxGldd2m0691bd6jn3UtyinZTljN5LzuyOhR+Pp/eI4Fdu0VpWyaQtF11rV3D3VeHOFLBR7PgMBA23Z7R51iOWXSFs0feLdS2eWaaCejZOZJSMuJA3jduW+6cdFq/ROnKW+aRvlwNA90dFVUDQY3NLhuefijcM9i137Jaspp9a0lNTOj26OjjhlYx2RG7ZHg58imEm54Ya4HI0RFsFAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAKCiFQ+RJuOnTm0QjqLh+8VkSsbp04tMXa71rIkryuoX+aXvZ6/Sv/BD3L9iCoQlQSsRlbBVKZUKSAiEqnKkqVyf0Z3avIvU7+iu7V5VkhyNG/zAcVfVhXkkX0/UIiZVTZCZUKMoCUyoRCAiIgCLO6b0tdNQSs9x07m021h1Q8YY0dO/pPkG9da0vyf2uztbLVsbXVgwduVuWsOB4reHHpO9DFZdGHvOW6a0VeL9sSQwe56Q7/dE+WtI/FHF3du8oXY9K6PtOnCJaeEVFaP+0ztDnNOScsHBp3gZG/ctiClVZpWXynw5IkkkkuJJPElERDCEREBSikqEAUKVCA89d8CO1FNZ8Ae0Is0ORinzNnTClF6U4hGFqHK48R8nd4c4HBbG3d5ZGj2rcFpHLQ8s5O7kBjD3RNP7Rp9ixXfly9zMtHGyPvR80t8Ydq9C87PGHavQvPM9LE6NyX6Y91QN1GKnZ9yVEkBg2PGzG3Bzn8c9HQunUXw47Cta5KMN5OpsAAurnZ8vgt+pbNQ/DHsWWyKjFY6o0JTlOx56PB71RNFHPGY5o2SMO4te0EHuKrRaxlNcuGiNPV5c6W2xRvd8aEmM9uBu6epazX8k9E/JoLjUQnfumYJB6MLpSKMmSNs48mcMuPJnf6UF1O2mrB1RSYPmdha1cbFdbaCa631ULRxe6M7P0uC+mFOEyZo6qS5o+VEyvpa46cs9yya23U0rj8bYDXdHSN/QFq9x5LrJUEupJKqkdvwGv22judv9KnJljqovmcRJ3LS3HLiR1rueoeTOttlDV1kFdTz09PG6Vwe0sfstBJwN4JwOtcLC62y/W+H+znbSnGe7uvuSiIuucoIiIAihEBKKMplMglFGUymQSijKZTKJJRU7Q6woL2ji5vnUbyGCtXHTyvibE6V7om72sLiQOwLz86z57fOo55nzgm8hgukknJJJ8qKzz8fzvQqhIHeKHuzww0qN9IYbLiKA2V3i087uyMqsU9WcYoqs5/7oqrugupdVTfJFKK82gr3bxQz94wrjbTc3YxQu39b2j2qj1NS5yXzLrTWvlF/I9tv1Le7dRmkobrWQUxz9yZKQ0Z6h0LFSSPlkc+V7nvcclzjklextjurh/RWt7ZW/Wro07dCQNmnHlMip6ZQvWRdaLUP1H8jFplZhul7m4b5aNva531K83SdaT4VZTAeQEqj2hQvWMi2dqX6jMDlMrYm6QqCPCuMYPkiz7Vdbo4Z8O6OI8kAH+ZUe09OvW+jLrZWqfq/VfyaxlMraxo6nx4VwnJ8jQFdbo+379urrT2PaPYqPatHd/IyLY+pfRfM0/KZW5t0lahjMlW7HzpBv8wVY0vZgcmKV3bKVR7Wq7Muti3918zSCcKNtvzh51uddp+0RQAw0mH5G8yPPtXhFqoQN1MzvyVaO04SWUmYLdnWVS3ZNGs84z57fOo55nzwtxobdQipZtUkDhv3OYCOHlWVFHQtGG0dK0eSJo9ipPaii8bpmp2VK2O9vJHOOfj+d6E90R/O9C6TzcAOWwxA9YYFUHhow0ADyLH97PpH6mf7m7z+n/Tmwc5xw2OVx8jSqwydwy2lqCPJGV0QyKkvVfvSf6SfueHWf0NBFLWk4FDVd8ZCqFBcCMihm79y3ovUFyj7zs7In7pq/UzSRa7m7hRHvkaPaq22e6EDNOxvbIN3pW47SguVfvG7si33XT3f9+B5bNBLS26OKfZEgJJDTkcSvYXKjKjK0pNzk5Pqb8EoRUVyRVlQSqcoMuIABJO4AKME5JyoyrzKSpkOI6aZx44DCVeZablIMst9Y4cMthcfYpwV3keNRlZRunb0/Z2bRcSDwPuZ+PPhXmaTv7zgWmsH5UZHrQrvx7mI/7M/tXlWXuVrrbXGY7jTPp5Hjaa1/EjrWIV4Gpc8yygruVaW8Q8m99ljD80jQd4zKd48ySJpnGGd5ml5TK3xnJfejjaqbe0Hj90eSP3VeZyW3HPh19IB5A4+xVwZvHr7nPUXSGcldTjw7pCD5IifarzOSrht3jtApvbtqcMr6TX3OYouqM5LKYHw7pMR5IgPaspZ+TW0U1RztXJPWbPCN5DWd4G8+fCYKvVV9Dllg0/cr7MWW6nc9rdzpDuY04zgldZ03yb2u27M1y/2hUjfh4xE0/k9PfkeQLdKeGKmhZDTxMiiYMNYxoa1o8gCuhVNazUSnwXBBjWsY1rGhrWjAAGAAqkRDCSpChSFAJREQBERAQVCkqEAUKVBQFmr/AKO7u9aKanfA/sRZocjFPmbRhMKUXpDiEALnvLq8M0FI3aI26iNuB07ycehdH5mXZzzT8deyVzHl/eGaIgBzl9bG0fQefYsF8l4UsGfTr/LH3nzzH44XoViPxwr64DPRx5HduTZhZyaUpJHh1MhHnI9i2Ch+Fd+SsLoBmxyYWk5zzk0ruzw3j2LN0Hju7FsX8l7kc2Pnl72e1SFCkLTNgIiICQpREAREQGG1m4N0hes9NHM3zsI9q+QZrdVxndCXjra4L66104N0deC44HuZ484wvmxbWm1Eqc7vUiVMbVxNXbbbi9uW0UmPK4BZ6x6A1TfKd89vtbXwMcWF7qmNvhAA4xnPAhZqH4JnYuycj4I0xUkg76txH0GLK9pW55IT0NcY5yzjLOSDWTmAmko2H5rqluR5lbr+SPWNICRS0k7AM5hm2vRgH0L6jRQ9oXGFaeCPjqr0rd6KTYr4xTP6Q+Nw9YHUrIsNQeNVGOxmV9kSMZIwska17DuLXDIKwFfo7T9dkzWuna453xAxn93Cr6dd3M8aqPWj9T5ZGn5N2a3txF/NVDT4x4VXIexoC77cuSu3yhxt9bUU7zvAkAkb2dB9K16o5LbsyQiKsoXx9DnOe0+YNKj0y5+sZ406Tt+5yYafh+NU1B68ED2KsafpMb5ag9rx9S6vHyWXZxbtXG1tB4+FKSP/ANtXmcldZt4kulKG9bGOPrwqvU2v1mX8PSrojkosNDneJT2vKrFitwG+Ante7611+PkpcR90vDWn8Wmz/mC9EfJNBlu3fZcdIFEPN8Iqu+x+sy3/AMq6L5HHBZ7eN4pWd5JVAttEBupou9uV2ep5LqGnpKmZ1zqX83G5zWiJrckDO/eVyRI2TfNspZ4UvIl8i9a7fRkyE0lPncPg2/UrtZTU7JQ1sETRjgGAK7auEnaF0nRejbVfbU6tuAndKJHR4ZJstwAPJ5VhlJufMzwcK4bzRy9uG+KAOwKrbXc4+TfTjRh1NM89Zmd7F6o+T3TDdn/ZuSOkzyb/AN5QT6XBHAttVba+hY9D6bYci0wno8Jzj6yvTFo/TzG4FnoiPxowfWq5RPpi7HzkHpzi+mItM2Jmzs2W2gt4H3KzPnwvZFZrXGcx22iaeGWwNHsVXJE+mew+XOcVTZC4gNySdwAX1ZFQ0sYxHTQNHHDYwF7GNDQA0AAbgB0KrmuxPpb7HyhHTVchxHTTvPHDYyfYvRHartI3MdsrnjhlsDz7F9VtVxqq5+wn0uXY+WWab1A/Z2bHdCHcD7kkx58L0x6P1NI7DbLXA8fCiLfWvp8KoKviewq9XLsfM0ehNVyNy2zVGOHhOaPWV6Wcm+r37P8AsnZB6TURDHb4WV9JBSniPsR6ZM+dI+S7Vb3YdSwMHW6ob7CV6Gck2p3ty40LD1OmPsC+g8KcKPEZX0uw+Yta6Au+mrIyvuM9E+F0rY9mF7nOBIJ6WgdHWtDX0d9kAP8A4Fj/AEyP/C9fOK3KHmOTDObm8sy+kbQ6+6jorbHMIXVDi0SFu0G4aTw7l1tvIqfBL7/2gUnqO2ud8kn9otl/OP8A+m5fU6xXyalwLQtlBYizkbORilB+6XmdwxwbAB7SrrORu1hp5y51zj1tDB7CuqlUlYd+RbxpvqcybyP2FuztVlzcRx+6MAP7ivM5J9OMJLvdr/I6YewLoblQ5TvMq7Z9zQ28mGmWDDqWd563Tu9hV5vJzpVmz/svJHSaiXf+8tycrZVlJlHZPuaszQmmWHLbRATjHhOcfWVcbo/T0Yw2z0RH40YPrWxFUOVk2Vc5dzDN01Y2bOzZraC3gfcrM+fCuss9sjOY7dRtPDLYGj2LIuVBVijk+55WUVLGCI6aFo44awBXQA0AAAAbgAqyqSpKFBVKrKoKsiCkqCqiqVJByXloaPd9E7G8wOB7nfzXL11PlpaRV0DsbjC8Dz/zXLFeJsLyoL6btZLrZSEkkmFhJP5IXzIvpiyP5yy0D8Y2qeM4/VCmRit6HsUFSoKgwkFQpKhSCCrkPSrZVyHiVD5BF4KQoCkKhcqREQklSFCkKASiIgCIiAgqFJUIAoUqEBbqPgX9iKZvgn/klFlhyMc+ZtAIIBByCq46mCkDpqgAho3A8Mrg9Pdauj/otVNCOpjyB5ltll1xFURCi1AwPjd4Puho4flAeseZdP02N0XB/hbOFVdFSTkjdq/VLpXFsLsN61yvlwuElVpiijLi5vuwOJ8uw8D1lWa++yfbUo9NW7mpbdUlhE+1tO2SzbODnHWr/L3SwUFhs9PAXeHUPcdo5LsN4nz+lYZaayqDk+R1qrYynFI4rF44V9WYvHV5aLOtHkfQWjWhnJrYWtGAecd37bj7VlqDi/uWP08wxaA060jZzBtYHl359KyNB8fuWxqO3sX7HMr4yb9r/c9alQpC0zYCkKFKAlERAEREBrnKK8M0Tdic/BY3eVwC+cl9Ecprg3Qt1LjgbLB53tC+d1khyMkORkYfgmdgXaOST71X/pL/AFNXF4/Eb2Bds5KQBpFmABmZ5PlWLqZ7vIbgiIrGoQoUqChBBVqbgFdKtTcApRDLYUhQFIVypUpChSFUk8l7fzdluD8Z2aeQ468NK+ZV9L6g/qC5/o0v+Ar5oVomasyFq4SdoXcuTH71o/zr/WuG2vxX9q7lyYferH+df61hfnZs2flI24KsKkLzXO50NppfdNzq4KSn2g3nJnhoyeA39KYbeEah7grjVqzteaVY0udf7cQPmzAnzBUHlG0i1pJv1HgDO4kn1KfBsfqv5BTj3NwarjVpA5UNG/79h/Zyfwq2OVzRH++//wCJP/Ao9Htfqv5MnxId0b+1XGrH2W5Ut4ttPcLfIZKSdu1G8tLdpueODvHesi1a8k08MzLiVtVwLA6u1LQ6Tsr7pdBMaZr2sIhbtOJcd27IWgycvmlGOAbSXmQY4tgjx6ZArw09tqzCOUVlbCHCTOvBVBceq+XvT9O8M96b0H4yRJHGwjq+OV5ZPshLKC3mbNcXnp2nMb6iVdaG98VEo7611O2qVw2f7IShjaNnT1btHofM1u7zFbdyYcpsWvLhW00NrfRe5ohIXOmD9rJxjGyFWejuhFzlHgvcQroN4TOiIinC1TIcz+yA+8SP9Mj/AML184r6O+yA+8SP9Mj/AML184re0/kJNv5JP7RbL+cf/wBNy+pivlnkk/tFsv5x/wD03L6nKxanzIFBVmSeFji18sbXDiC4Aq+5fPvLMAddS5/u8fqWbZ+ietvVEXhsxai9aet2NZwdxfcqFpIdW0wIOCDK36155L1amOLX3Oha4cQahgPrXy7zbepbZpHRE+orbWVkbxFFCdhriMguABIPUMdK9HZ9lJ0x37LUl8f4OZDbCte7CDydsl1JY2OLX3m2tcOINVGD615pNWafa4tN5t+R1TtI84K5meSm4G5mBk7H0ozmYRnaPYzO/wA6ofyUXY1XNRT0ZBeWjbJaeOBkYIGe0rHHYNHW9fX+DI9fb/8Amzo8ms9ONcWm8UmR1OyPQvPLrnTTDg3aA9PgtcfUFzn7WNzNNFOJ6TYfGJCDkFuQDvyOpw38N60PZb1DzLco+zFd2dy7ODXt2rOvzQxk71LygaYYcG6NJ/FhkPqathpaiKspIamndtwTMbJG7BGWkZBwd/Ar5hkAEbsAL6J0T96Fn/RY/UuXtjZMdmuKUs5NnRax6pN4xgzBWnXblBstsr56OoFWZ4XljwyLgR2lbiV8/aw+/a8/nvYFoaSmNsmpFtdqXpqnYlnB0GTlRsbcbNPcX5+bE3d53KzJypWgD7nQ3Jx8rGD/ADLmK6dYdEx1Wki2QMkrq10boJOiPaDtnPA/FOePQt6WlphzOPp9rX6htQguHtLUnKlQY+52yucep2yPaVafypU4adi0VRd1F4HsXjoOTmtqI6eSevpqZk7IXRl4ccukcWtbuHHI9K9MPJdXzRxbNfTiR0mw9hY4bAyQHZ6RkdCeDp1/WW9P1z5V/VGp641MNSineKN9LzDHjDn7W1nHkHUtKW46w07NYYKE1ErXmridIAGkbIBxgrTlpWKMbGocjv6OydmnhOxYfH9wuj2/lFuVNbqanjttM4RRNja4vO/AAzhc4XW7boW2PtNmqZ7nUD3UKeOVrImkxvliEjcb94wd6y6dQbe+jV2nZfXCLoSznqY48pF6IOLfQg9Gdr+JWjyi6gLSPcttB69h/wDGspqbQtNaNOTV8FZNUVEEpjlbsBrGjaLc7954dGVoS3oVUy4qJ52/aespluzwv77zd9L63vFw1JRUFcyl5mYuDubYQfFJG/PWF05cM0g8M1raCc+OR52kLua09ZCMJpRWOB3NBdK+lTnzZBVyHiVbKrh8Y9i1HyN1F8KQoCkLGXKkREJJUhQpCgEoiIAiIgIKhEQBQpKhAUv3sd2IpdvBRXTwVksnF5JVYfKrDpCVTtKyR5nBktOTUlDqm2XSrjJ9yyF22weEAWlp7eK2b7IyZrqbTzWYc15neHA7sAR/WtI2l4tYXaprbfaaGch0VEJeaPTh5aSD5lsxvfhOt/A3tnv/ADJf3ka1D4/crysw+MexXlqvmeljyPo62sMei9MtJGfcTHbuosaQvZQeK/tUR05j0lp4syWR0UTMn823HqVVB8G7tWxqfM/h+xzKf5PSpChAtM2CUREBKlQFKAIiIDUuVUgaDuYJAJ5oDy/dWL58X0BysN29E1bRjJfHj6YXB/ckivF4Rlgm0epnijsXcOS8AaNpcAb3yZ+kVw8bgF3PkzaG6LoCM+EZCf2jh7FjM1/lNoREVjUIUFSqUIBVqboV0qzN8VSiGUBSFTnAyeAXi9+KEfL/ALjvqWWMJS8qyY5TjHzPBkV8iXGWqqNSVUDamUOkq3MB23HGXkL6qN5oQPhs/qO+pfPFRoa/m6y1kJpQ8zmZrhKRg7WQeC6GirnHeysGC6yDxxL9foeSClhlkqWCop2SSTyHaeJS1zsAEDccNI3lYxbPVUmsfc9VNW1FvFPzbudjA4twS4tAGA45dv47ytYWjKOojw1DTfsOhXOmfGkyFs8R/au4clxJ0uM9Ez/YuH234N3au38m+KfRzZnElu3JIQBvwDj2LW5zZsW8KkbkFy37I1xGhqIAkA3CMHy/c5FvQ1BSfg5/oj61qHKfRjWWn6e300hpnxVTZy+RuQQGPbjcfxluaeiyNsZSXA5dl9bi0mcR0BYIr5WTvmlMYpTE8As22vJeBhwznC3Co5P7fVTSTz1D6Z0s4AaxoEfhvLWhu843gcetW7XycXS3zOfSX4UznN2S6KM5Pk4r1Hk8ur4WRO1LIYmO22t5k4Ds5yPCWfU0amy1zrt3V7vmTTqtPCtRnDLMJFpOKh1vBbaelFwY+ASuinJHNZG8v2eryLVtZwU1LqavhoaeSnpmPwyORpDgMDoO/wAvYujx8mVWKg1P+k07ahww54pt57+cWSoeQ83Qe6qnUsji5xDs0fhHHl5xWr3tPNWX2ZWMdeffsRK2F0XXVHDzn4HUuSP+ziwfow9ZW5NWF0pZ2af09QWqOZ0zaWMRiRzcF3lx0KqvvDqSrdCIQ4AA52sdC48oO6yW5x5s3HONUE5mmfZFuA5NZQSATVRAZ6d5Xz3yeW6iud+kp7kxskXuaRzGF+wXPA8EA8M9q+jte0cOtLE211hkpoxM2bbicCd2RjeOolaAzkeszTltxuQPWHM/hXVorlHTSqb3W88expT1FfiqfNIou9osFU27Vda6kqHQsc3nHS/dIyyJuy3ccHJyNwWsa5tdho47S+xe5YayWcFojm2hzZDSC/JOCCSOwLco+R+w7J52vuziT8WWMf5Crg5G9OHjWXj9tH/7a19PoXTKLd0ml06cscs/36me3aELE1uJN9ev7Gkcq9RFNa7I18kTq1vOc60PjkeBuxlzN2OoLaPsV/6/vn6Kz/Gsv9qHTJ4ur/2w/hXQ+TjQNm0jE6ttPukz1kLBIZpNoY3HAGB0qbNzS6PwE8/Du8lPFepv8T+9jd0yiLim4c0+yA+8SP8ATI/8L184r6O+yA+8SP8ATI/8L184re0/kJNv5JP7RbL+cf8A9Ny+pyvlfkk/tFsv5x/+By+p1i1PmQIK5XedJx6x5WKy3zVT6VsdubPttZtE4c1uMZ/G9C6mVqWl/wC3G5//AEYf9SNbWy7ZVXb8HhpGvrIqVeJcjHjkJoum91H7AfWs3Y+S42akqaeiv9U2KcEOHMt8EkY2m79xx0rdaonn39qsA+EO1d2e1dXYt2c8r3L+Dnw0dcHmKwao/kwdLnntT3h+XFx8PG89PFGcldO1zSdQXsluSCKgjGePrPnW16jmtsUkAuVTUwuIOyInvbkeXZWENRpo8aivf/zJiqraGpa8z+SHgQfE8DeSW1hgY663gsDOaDfdJA2Pm9nkXnHIppccX3A/84fUsmZNLniyvf3zH2pnTB/7FXu/UlPtVltDVLlORD09b5pGp645JtPWnR93r6H3X7ppqd0rDJNluRv4YXo0T96Fn/RY/Utr1h7l+1XfPcMUkVP7hm2WyAgjcevetO0B95dp/MD1laGvvtvgpWybafU2NLCMJNRWDPFcbqdK3TU2v7/BaomPkhcJHh7w3AOMLshWtcl8oi5X9WGSQMjFK0uLjgcY958619HJxcmu3+xrao3V7kuTNTbyQapPGGmH/OC2Sm0XygQUlLTxVdNHHTua6PDxkbOcb+kDJ867FV3y300Rf7pjl342YnBx9C8NBqmlqJublY6Ek4BJyO/qS7alMJqqyayzTp2Luxc64yx7zmLtE8oEsxlfc6YOIYPH3DZcXNwMbsE5UHQGvHxMjdeog1j+cb91O52Sc+cldvByMjgpWx4jKeiQ7v5s+VuVbTV+s4oJ9Q3BlY6oL44yHE7OME8e1c49xnPHcu8/ZIV0NS2zQQkudBLLtu6MkN3ehcUWhK1Tk5Ref+Hf0tHh0xg/r7eJ4hR9ZXatMclV1uunbdWMvQiinijmbHgnZ8Hd3gblyJfWvJnKI+TmySSuw1tKCSTwAystFji2zW2hp4WwipLPE5/LyOXOeHmajULnxZzsFpIz18VZHIW7415HdF/Nb7ctbxU9Q1kQhY0nA55+C/sCz9kvUN1a4NaY5m7ywnO7rCpTtem6zwq58fdz93c0rdhxhHxLK+Hvf8nzxqPRTdE630uw1vun3VI452NnZwQB/iXQ14eXZrG6v0HIcBzqiVpOfxosesr3La1Lct1vt/syaauNcdyCwkQVXD43cqCq4vHWqzYL4UhQFIWMuVBFAUoSSEQIoBKlQmUBKgplQgCIiAFQiKQEREIOBbSbStbSbSynmi7tLB6gdmeIfi+1ZfaWFvhzUsH4ntKG7s9f50eKHiVdVqHpV1VfM9JHkfWlrpxUaYpact2dmnja0dWGjCw9ENmNwPEOIWyWlpZb2NcMOaAD5gtfgOecP45WTUP8cjmUcYplxERYDYJCKFKgBSoRATlMqEQGo8qZH+ijwTjMzMeXiuMrsXKv967P0hnqcuOobVPlPOu78nLdjRdtGc+C8+d7iuELvegWlmj7YDj4MnzuJUIm/wApsCFFBVjUCpUlQhBBVqboV1WpuIVkQyzJuidnqK0VbzP/AEeT8k+paMurs/lI5ut5xJUhQFIXQNI8V+cW2SvI/APHoK5Mur6g/qOu/Mu9S5QuXrvMjr7O8j9577b8G7tXbtEAs5P43HB2mTEfScFxK3/BH8pdv0Z/Z5T/AJuX/qOXNh+ajpaj8k8AVYVAVQXomeYLjVcarYVbVVkl1q2/TX9WD8srT2rb9NH/AGYPyytDaH5XxN3Q/mfAzLVq9+/rSTsb6ls7Vhrnaaqqr3yRta2MgAFzvIudo5xhY3J44G9q4SnBKKzxMK0q60r1yWaqiGfub/I131rxEOY4tcCCOgrqRshZ5Xk5k6p1+dYLzSrjSrDSqwVZooXwVtlp/quj/Ms/whaeCtvtJ/2VR/mWf4QudtDyI3tD5mezKZUZTK5R0jm32QH3ix/pkf8AhevnFfRvL/8AeLH+mR/4Xr5yW9p/IDauSx5j5QbI5uMmfZ3+VpHtX1WV8pcmH3/2P9IHqK+qyVi1HmRKIWp6W/txuf8A9GH/AFI1tZK1OwO5vlxnDQPutmw7P5xv8IWXQfmP3GDVeQ3+q+Hk7VZ6Qss+kie4ucDk7+Kp9xQ9R866Jqb6LdxNwDme97aUjftc8Xd2MLyZv/VbR9Ne2vt0FcWGczDYzjm5XM9RC8Z07bzxFSf/ADMn8SGNYIxfz8a2j9V/1qCy/n5a3D9R31odNWw8Y5z/AOZk/iUHS9pPGCU/+Yk/iU8BlGP11FVP5N9QMq3xOnFBO5xYCG4DCfUFomgPvLtP5gesrf8AWNHBQcneooKVhZE221RALi7jE7pJJXO+Thxfoi0lxyebI8ziFh1H5XxM1HmZsZWswU1NQ3S71Ldl1TUTAvfs4IbzbMNz1dPetlK5fW10FDyg6jNyfVCjdBHzbYNnLptiLGc9GztLWq09mpzXXz/6bUbo0tTmZ2a4bNY0sO/PDrXusdHLTS1zHCQtkqC+MudtFwLW+3KxmgLtpWS/wx3Y1nPyO2YXT7IhDicNzjeD27h6u4UlmoaWXnIoG7Y4E78LR2nsPUWSjGWI9+/PoZ6dp1wTayyyaW4vo6UU1c2mLYwHh0Ikye8hV0VJcoptqqubaiPBGwKcM39ecrKIuzFbsVE5MpZeT5t5aIZKeOkjmaQ8VDs57Fy9d++yVgj/ANH7TUbIEoqyzPWCwn2LgK5VGl9Fj4SeeL+p243+PFTxgL6d5OaapqeSyixO+TnICI4yANgNc4YBHHOOlfMS+ruR17X8m1kLTkbEg7xI8FbUIKalB8mjX1UnBRkujOd6qoKispzTQ0+ZDuLnFoA3jc7O/G7o37lveiKeV1wM2CI2Mw49BJW31Nsoql+3NTxuf14wSvRFDHAwMhY1jB0NGAuVpNiSpthKUsxg213+Jkv2nGytxjHizj/L7GDftCSb9pte5o6t7ovqWv631zbdHPo23SnrZfdQeWGnY1wGzjOdpw+cFsX2QseZ9Hy58W4bOO0s+pcl+yRptq1WSp/BzSR/SaD/AJF6ZQjOUIy5cTkpuMW0ZL7denf7heP2Mf8A7iss5brM12feq5+Zn8S4K3e0HyK4yGR7S5kb3AdIGVueg0mLx5I72OXGy/7qufmj/iVEnLnahjmrPcHde05jfaVwRFHoFPYnx5neBy62/wD3JW/tWqft62//AHJW/tWLhzqKqbDzzqeURcdstOPOvOi0ND5L6ku6xczubuXenDjs6fnLc7ialo/yp9viD/h6b/1Tf4Vw0Ak4AyVdkpp4mh0kMjWnpLSE9Bo7fUlW2tZR3uxctMF1vlut3vJLAKuoZBzpqQ7YLjgHAbv3kLri+KKOodR1cFTGMvgkbK0Zxvacj1L7VhkZNEyWJwdG9oc1w6QeBXP12nhS47i4Mz0WOeclSIi0DOEKKEAREUgIiIQfPG0m0rW0p2lmPNlzaWGu5zVD8ke1ZiCOSomZDAx0kryGtY0ZJJ6AvNrK1vs96NHM/amZEx0mOAcRnA68ZxlTh4yb+zl/l+Bh4eleiFnOSsZnG04Nz1ZViHgV7bawSXGlY7OHSsBx2hY+p6DOFk+uqI/6m49q1um8QnrcVsVIcW1x8jlrlL8CO0+tXv8APL3nNo8kfcXkRFhNgIiICcooRQCUUZTKA0nld+9um/S2/wCB65EeBXWOV7+pKP8ASP8AKVyZ3insQ26fKWAu/wCiGlukrWHDB5gHzr5/X0Jo8EaWtOQR/q0Z9ARFb+SMwoQopNUgqEQoCFTOBzTHdJcR6lja68wUO+rHMNJLWukcGh3ZleSTVVsfE1nuqnGySfh29OPL5EUkidyT5IyVSSKWYjiGH1LSNh/zXeZbCNS2z+9037Zv1qRqW2f3um/bN+tbdGsjSmsZya12kla0zXgx/wA13mVQY/5rvMtgGprZ/e6b9u361UNS2z+9037Zv1rP96L9P9+Rh+7ZdzS9S7TLDXbt/NEbx1rlK7Pr25W2v0/WOgqoDUiPDQ2Zp2hnhjzrjC17dR6Q97BvabT+BHDPfb/gj+Uu4aNBHJ5TgjB5uX/qOXDqH4LvXatF32gpdMUEE9TTskY0gtdK0EeEeglam+oT3mbd0HOrdRYDH/Nd5lVsuHEEdoWxDUtr/vlL+3b9arGpbX/faX9u361vPai/T/fkcr7sl3Ndja55wxpceoDKvNhl/BSfRKz41La/77S/t2/Wq26ktf8AfqX9uz61V7VXYstmS7mBbDL+Ck+iVtmnGubbQHAg7R3ELyt1HayQBXUpP59v1r20d2o6mZscM8L3nfhsgJ8wWtqNero7uDPRoJVS3jNRAMGTxSSReV04A4ryzVQGd652WzpqCRfqJgAVg7jI1wyeI6VVVVfHesJXVmcgFZq8xeUUs3ZLdfI90TXyMDmMc5p4EBVlr2nDmuB8oXo0ndoKekmhqp448P2m7bw3iOjPYs8L5b/75Tftm/WtuW09x7rRzfuzPFM12OOSTOxG92OOGkrb7UC22UjXAhwhYCD0eCF5Pfy3/wB8pv2zfrT38t/98pv2zfrWrqNdG5JcjPRopUtvmZVWK2oNNTulDdrGN2cLXptZUDa/3JTltTKSA0QytcXEjgAFlK2Z1RaBK6N8Rdgljxgt39KrTFSnFPky9mYxeDnPLfcTVaMZGYw3/W2HOc9DlwRb7rb3xlt9XJU3HnKYVTmindMS5uHuAy3yY9S0JdvW6NaOxVxfTJraO9317z7mx8nUvM63s8mM7M4OO4r6uByAetfJugvvxtX54eor6vafAHYuXqYrCZtRf4miSVzy53xmmOVcXWrobhU0rraIR7kh2ztF+ekgdHWugkqglU09vgy3sZK2w8SODCfbjtH+49R/+kZ/GrMnLNbg883p+/Ob0F0DQfNtFZ5xVBK2/TV+n6mt6Ku5gftz0P8Aw7ff2LfrUHlpoBx09fP2LfrWcJVJKt6Yv0/Uj0ZdzFDlhpnNDm6Y1CQRkEU43+lPtwU//C+ov/Tj61hOUjUNZp21U1RQCEySTc27nGkjGyT1jqXOzyn375lF+yP8S39PRbqIeJCKx7zSutppluSbz7jpupuVKK66cutuh01f2S1dJLTsc+nGGl7C0E7+G9WeT2KSDRlsinjfHI1jg5j2lpHhu4grm/2zr98yi/ZH+JQeU6+/Mov2R/iV7dnaicd3CXxKw19EHnL+R2oriOsZ3yakuTnHJExb3DcPQAq/tm335lF+yP8AEtXuF3qa6smqZhGJJXF7tkYGStvZmht01jlZjiimo19ViSWSioe7aXb9Mcr0tFp63Us+nbtWyQQtiNRG3LZNkYznG/guDvlc478LZ7Zr28W2ggo6dtKYoW7LS+Mk4863tfVK+CUFlp9eBr1aqtN5ydk+3P8A/lK9fR/kh5aMf/hK9fR/kuSfbKvnzKL9kf4k+2TfPmUf7I/WuX6Bd+lfMz+mU938jY+VnXv+ltjpKcWS428QVIk5yob4LvBcNnOOPT3FcyWXv+rrjf6NlLXNpxGyQSDm2EHIBHX5SsQuTrKpVW7slhnb0NkbKVKPILsGguUqs0/pOhtkOlLlcI4OcxUwl2w/akc7dhh4Zxx6Fx9Zy16zulmo2UVI2mMLCSNthJ3nPWraKqVtjjFZ4FdoWRrqUp9zsn247h/wNePO7/21B5Y7h/wNePO7/wBtcjPKHfSSQ+mHkESj7YV9/CU/7ILrfd936V82cX02nu/kbXyiarumt3WaBmlrnQtpKoSufIxzwQcD5gwsZ9kFBz2h4n7/ALjVsfuHkc3/ADLDfbCvv4Sn/ZBYHXGq7pe9N1VHWugMR2X+DGAchwPFStDcpRk0kl7SfTKmt1ZyzU9A2iK8XdkdRvhjbtub87yLsVJHAx0lPFSc0yLAB2AGu7FxDR94NlukVVguj8WRo6WldjprhHcmNqbZcIdlwwY3jIHdkEFYdUpb2XyPM7cha7U35ccOyZhtT6cpbzbZaqCldS1seSMtwXY6wrvIVpeir4am718LZ3RSc3CxwyAcZJx1r0X29wWW0zc/VtqKt4Oy0Y3k+ToC13kh1tBpytmorkS231JBDwM807fvPkK5204am3QWR0+c/XHXB2/spY1N+P5M8M/96HfI5xJbXTGhlbgH/V3MG2cdGM43rlXK3oejfZvf600vuSdgDp4A3ZyD04HAhdMEzq//AFi3XmEU7gC0MYx48+VpvK7q2hodOVFshqGT19S0MIYQdkdJPV2eVeK2PLUVayC0/NviuPLqnk97rFXKmXicsf3Boeg7VT09lbcTDz9RICW7skAbsDyraaiQGiD3Uj5A8DMWyMjPWPItE0FqWCjpxbq53NsBJjkPAZO8FbnHTteznm3GR0h3h4k8D6PBey1cJq5uffh7jtbItqnpIRoxy4rhwfX+8jSNfacgoYxX0TBHE44kjHAE8CF9C8nlabhoaxVDiXPNJGx5JzlzRsk+cFcI5Q73TPoRb4JGyyucC8t4Nwuo8gdb7p5Po4c/0Splh4YxkiTv+EWexTlpYynzT+h5fasaIa6So5Y445ZOjooRaBphERSAiIhAREQk+btpVRNfNII4mOe88GtGSe5bpauTO81E0ZuDoKSHI2xt7b8dOAMjPeunWLS9pstM6Kkpdpz27MksjyXvHlIIx3YWfDOHHTTl7Dl/Iy+jr7pdKkx7ctEI2xPdwBft5IH6o3+UrXOVaUy66uOQBsiIDH5tp9q7rp7S9j082dtotsdO2cgyDnpX7RGceM844lcG5UHNdry7lgAbzjRgHIGGNGFa3G89zynQ0dDrsbfY1uHxT2rKaez7/wBswMn3VFgfrhYyHxe9ZfSzjHqW1SNa1xZVRP2XcDhwOD5lh68Dqy8rPqCWr5iyMc3G0/Ix3lYmm+AaqK+rdU01KSxkYLNrZYMAbzwVyn+BZ2JJPH4uZoVrCS7IuZUqEVDKSiIhIREQBFjqo3BsrzCYhCN4LscFpEfKRSP38+9o8sKjJZRb5Ho5YCfey3jJxzzt36q5W7xT2LbNaalhv0NKyCXb5pziRsFvEDrWpv8AEd2KDarWI8TzBbxPfLpRMpaemrpo4WUlPstB3DMTD7Vo665Bpk3KlpauelLpJIIskSYyAwAbs9QC2tLbXVJuxZRztrUW31xjS8PPfBrMOpby6VoNwnx2hbDpa8XGrv1LDPWSPicXbTTwOGk+xWbvZLdY6ZtXcYnQQ7YYHbZdvOd2Bk9BS23rStuliqYql3ulgyMMkOMjHVjgVsXayhxajHj7jj6fZmt8SMnPgms8WdJULSncodnBIE0zh1iIrO2C7svtAauiLhEHln3RoByMdvWuWrPYz0Lpa4tmr8rriKS2s3YL3nzAfWuZ3zXlwsjKSGmp6d7Cwjwtrox1FdJ5XD/q9sBO/ak9TVwbXZ+7UY6dl3rCzU6arUXKNscr/glZKuhyg8P/AKZv7a93/ulJ53/Wn217v/dKTzv+tc7RdP7m0X/5r6mj6bf+o6H9ta7/AN0pPO/60+2tdv7nSfv/AFrniJ9zaL/819R6df8AqOhnlEuN3BoKimpmRTgtc5hdkdPSfIrC1Cy/1nB2n1FbetW/S1aaW7THCZtUWztjmbye6i+C71lIOVS6WGNtsp6Kikip/Ba+Ta2jnfvwfKsVR/Bd60+9HN1qc/OWGrR06ubhfHeS4mfUXTprTreGdXg1zdNUWN8dwgoo287u5hjgdwHW49ZXkC1/Rf8AVB/Ou9QWfC07NPXp5yhVHCybNM5TrjKTyy4CvVPSvgo4KmR7AyYkMGd+7j6wvGCs3c2g6ete0ATtSdHYsE5YlFd3/o2a93P4uRjo2sdTvl5+JpaQObJO07s3LN6Grm02oqc7QAkDmHzZHpAXipKeA6erZXQsMokaGvI3gZHBY6I83I2SPwXtIc0joIURkpN+xmz/APO4+tn4Hb31wxxXhqK4AcVqVJfRUwAnIePGb1KJa9z+Bws8YHLlPHBmYq6/iAd6xzpi45JXgM2eJVElQ2Nu084CypJGLLkyutjlrqmOCnAc9rS8jIG7cvBS0slRTVE8ZbsQAF+Tv39S9enJecvEsh4mN3myEs7sWe7eVjPWVyr7Xvyx7PqzsVquFe6s5/31/wCGNDlO0rIcp2lkwTks8nv39Wn9I9hX0Tdz/qL+0etfOvJ99/Fp/SPYV9D3U5on9o9a6MPzY/A4l3kZ846tmo2m/RyMe6tfXO5t27Za0PdteXPD0rS13Hlc+86T89H61w5djaWp9JtU8Y4Jc88jS0FXhVbuerM/oL78bV+eHqK+rGnwR2L5T0F9+Nq/PD1FfVLT4I7FydR5V8f9G2vMyolUkqCVQStbBcklUEoSqSVKRXIJVBKklUEqyIOd8tf9QUP6T/lcuMldq5aMnStPgHdWMJ8ngPXFV6/Y/wD5l72eZ2n+e/cgoKlQuoc8IiIQQVCkqFJIREQgkL2FeML1ryu2P/R8Ees2N/5viwvNP8IvSvNUfCdynY3/AKPg/wDRG2V/8/xRbREXqTyoVivZzlDUM643D0K+oc0OaWngRhGsrBKeHk5/T+KR5VfY9zDlji09YOFmxpuMZxUyD9ULadCcnFNqSrqoZ7lUQCFgeCxgOcnHSufOEoR3pLgdWN8JvdRzpzi45cST1lQu8HkKt4H9d1n7JqofyF0RaRHfKpruguhaR5shactZVB4bNqNMnyOHxVE0IIilkYDxDXEK24lxJcSSeJK36v5O46S7SURukjtmXm+c5oAccZxn2rcftEQ/8Qzf+lH8SmWqqhht8wq5y4LocPVbZZGt2WvcG9QK7d9oiH/iGb/0o/iU/aIh/wCIZv8A0g/iVPTqO/0LKmxcjhq7j9jbW5hvtC4gFrop2jPHIc13m2W+dWPtCyf8Tj/9P/8A9Ft/Jtybu0XdKqsdeHVwnh5nmxT80B4QO0fCdk7sdHErBqtVTbU4xfEvVVOMk2joaIi45uBERAERQUBLQXuDRxJwi91npzLUc4fFZv70VXLASIRbkLfSDhTx94VwUlM3hTwjsYFuGtvGkr5l5QH85rW8nGMVLm+bd7F9bzXCRj5BFFTggkAln81xvVGh7fX3ysr6+OdtRVSOmeYpMNJJycAg4WPfUuCM1b3HlnEovFWa0hBJU6ntsULHPkdM3Za0ZJxv4LpNPyc2NjQXGsfnfh0ox2bgFlrHpO1WS5QV9DDIKuB21G98hdsnGOHBY95J5Nh2JxwbDWRPgZTRStcyRsTQ5rhgg9RC9EPwTOwKxW1ElVI6aodtyHicK/FujZ2BTJ5RrRWGXEUIqFyUyiICcooRAWqv+iTfkO9S+X4vgwvpm8EC0VxJAAgeST+SVw3RejLlqqGZ9vkpYo4XBr3Tuc0ZOTuw09SnoZqmllswdJ8buV9/iHsXQRyRXmGPLK+2yPOMtDpBjs8Df6Fbl5LL62NxM9vAA/Cv/hVWzMrI9znK+kLSAy1UTWjAEDAPohcyh5LK/f7ouVE3q5pr3+sNXVaeFsNNFGDuYwN4dQUbyMdrUsYNE5aHlulacDHhVjAfoPPsXIl0rlcuJqrFRxc0GN91Ndnazwa4e1czVs5RepYXEqXZOSX71X/pL/U1cZXUeT+WZunWCOV7Rzj9zXEdKrnHEmyO9HBXyvf/ACn/AJ3+RcI11/S6X8g+tfQ13tcN3dEa4yPMedk7Z6cfUuI8sdthtd7oYacvLHU+2ds537RHsW3oHm9GrqVu04NAREXfOUERS1rnuDWAucTgADJJQHtsYzdYO/8AwlbcsbpvTN8FfHVyWW5to4iRLOaWQRsJaQNp2MDJIG/rW2G2SZ/o8v0CuPr5rxF7jp6OOYP3nipPgh2rTryf9q1P5a6BSWysqZTFRUdTO4HZ2YonPOerAHFYm6cnWrpKqSoFiqublcXM8UOx5W5yO8KmhnGNjcngvrU3WkirRn9UH8671BZ8L0cnOk5a/TfOmfmZGzyRvYY84LTjjlbSNDTf31v7I/WuZq7oK6ec8+z/AIN3TRfhR9xqAWbuR/2Da+1/sWT/ANB6nO6rix5WFXp9PzVNtip2zxtdSOeHOLXEEdYwM9C0bLob0ePJ/wCmbGGjD0h/+GK38632LEgrbaawzC2T0baiBzpHB+2CcDycM9HpXnOja4RmQVFLzQBJc4vGMcfiqKrYZks83/BK5GFoHYn443LKEu2gN+DxPUrNLRsgw5xD5OvoHYr7nL3mi+z7lQlqHuv2c0eU1Oql6W7qpZj26M9EEcDsc5U7Pkxj0rH3fZbVBsRywNGN+UmIcN6x07S120xx7CtfV/Zb16LW/Y8Y+iX7HQ0+2Ir8NlaXtWf95M1pl3+0Hfmz6wqrS7/ZN0/Jb7VOm6SYMFeQ33O8OjyHAkO6iOPQvbSWWvpqCshkiaXzhoZsvBBPbnA4rw2oXh2ThPg00vk+J3YzU1vR5M1vaU7SyzNMXh/iUgdjqmYf8yuDSd52Np1M1uOOZG+firy1FMec180ZeJgtAffvafz/ALCvoW5nNG7tHrXHNKaPuVvvdLcJXwYgk2w1uXZ79w9K6c+tqZm7ErIww8S0HPrXQpuhZZFxeeKOVfXJQk2uho3K5950n56P1rhy7pyrRmTSMjR+GZ61xb3G7PFdLUNKRq6VNwMloV4Zq+0k5+HaN3l3L6mjP3NvYF8uaSgMWq7OT01TB6V9E++szfB5hpA3cVp3yW4jMoNzeDNkqklYU3iX+7t+l/JPfiTppwex/wDJayki/hy7GYJVJKw5vLv7t+//ACUe/J6ac/S/kpUkR4cuxliVSSsUbx/3B+l/JR78N6YX+dWUkV3JdjW+WBm3pNjiSGR1LHOA4kYcPWQuKbUHVJ6F9D1lbR1sJhraJlRCTksla17c9hWPkodPPGDYqMfk07B6l29BtWvTVeHJZ4nK1mzLL7N9PBwnag/73zBU5g65PMPrW22ejojf6JtRSxyQl/hs2QQ4b+hdEktOmnjBs0I7IgPUV1Ltr1UtKUWc+vZVlibTOHAw/Ok+iPrQ8z0Pf9Fdt95NMH/5RGP1f5qiSw6XfjNqYMfNyPUViW3KP0v+/Ev9z3d0cUxF89/0f5qdmH8I76K7R/o5pX/dgH6z/rVL9M6UeADbsDyPkHqcrffmn7P6fyR90X91/fgcYxH88/RTZj/Cfursh0ppL+4H9rL/ABKh+ktKOxikezslk9pU/fen7P6fyV+6L/Z9f4OOkMA8F+T2L0jgt71npyw2+wTVNtje2pa5oaS953FwB4rQ2+KOxcbaGphqbd+HLB3tmUTop3J88kqzM1pfveG7uGCry3LR+mrTebXJUXGSZkzJiwbD8ZbstPUeklNn6iGnu358sE7SplfRuw55NE5tv4VvmKGNvRI30rq/+gmnf7xVftR/CtHuFlpIaioZE6XYY9wadoHcD2L0Ve06LXiJ5uWz7oczAc2PwjPSqooozKwSzBsZcNpzRtEDpIG7J8mQuhWPRNlr7VT1E9ZVsleDtNbIwAEEjpb5Fj9V6RobTcIoKWapdG+FsmZHNJOc8MAbtymO0aJScVzRD0FyWWa+aGz5Ozd5iOjNJj/Otm0Hc7Np24zzS3KWRksWxgwbIByDnc4rC2nT8FbeqajfNK1krw0uGMgLeX8lluI8CvqwfKGn2KLNRTKO7KTw/wC9i0NPbGW9FLK/vc2u3aks9zlbDQ18MszvFj3hx3Z3A7+AWUWmWLk+prNdaevhr53vhJIa5oAOQQfWtzC89ro1qa8N5WDsaVzcX4iwzkOqtmPU1UeDRNk+tdgC5BrYBuo6zHzgfQF11jg9jXDgRlRqvJB+z+C9XmkVqQqVK0jOSijKlCQiIhARFGUJJKjiUXrtkPPVTcjwW7yoIMzbYOYpWgjwjvKL1IsRYziLVaPVLqiYMa2F5PxQC0nzrLi6l4wYHs8rXsJHnXRawaWDDSHMjj1krz1UbHwP5xocA0+pZyKOmlJL5Hx/lCL2BeoU9vczZcYX5GDkgZ8y1/CfczeIjmbPFHYpXRfeazk7oIc+R5+tXGWi2DxYGdzz9anwvaPFXY5nO7m4S9wdsjqBKpN3po2gES5A+Zj1rqItFvPCEH9d31p7z0P4D9931q3hLGMkK1djlT79StG7a2upxA9qti/xHOGMP/NH1LrPvPQ/gP33fWp956AkE0rHEbvCyfWqun2llfHschN8eT4PMY6s59qofd6h58GRjPI0D2rsZtNvd41BSk+WFp9ipdZLU45dbaInywM+pR4L7lvSI/pOOOuFW9uDMceQAepQx9bIPAfUPHkLiuzCz2wDAt1GB+Yb9Sg2a2E59wUoPkjA9So6Jdyy1UOxxaWgnlY5klNK5rgWuBYd4Wf0JaobVRVMdPSima+QOwG4zuXSHWO2Ox/qUIx1DHqXnqLJGHD3E1kLMb279561HgzQlqYSWMGGVmr/AKNJ2LNGyz9EkR7SfqVmpsdVJC5jXRZPTtH6lO5LsUU49zVApO8Edaz40tU7IzPDnpG9ehulAWESVbgSPit4KvhSZfxoLqcwvWjhdoI4azZcxj9sbDyDnGOryrHQ8ntFDg+4OcIOcvmJ9GcLq7dA0Jc10tdcHuH47MHztJ9KvN0TQMdmOeox1PDHf5VXwbV1M61VRytmlaOlIHvfRsP4+xn0le6OgMbQ2MQNaOAbIwD1rpLtHUu7YnI7YWH2I3SbY3Zhqms/5A9hVXTb2JWpp7nNn05jxtFh/JeD6iuScr2kr5qC+0Utlt0tXHHTbDiwjcdpxxvK+p3aam3bFewdsGf8yodpyrz4NbAR5YCP8yyUePRPfjHiVssotjuuR8N/a51h/wAPXD9mrbtAatBIOnbpkbt1M4+xfc7tPVoxsVNOe2Nw9qpdYbgPFlpD5TtD2Le+8dV+hGt4Gm/Wz4VfofVTHFp03eSR1UUhHnDVt3I9pm+0HKfYpa+zXGljY97nPnpnxtA5t+8lwAX126x3IY2TRntkcP8AKqZLZXUzecnbT82PGLJSSO4tCrLaF8k4yr4Mej0LjGZaBIO5Ttu+cfOoRaRY8d1keWRtLnEZO7K8LSvXdfFj7SvNBTzTY5qJ7gekDcqtZMkeRp2hLFU2a0T09eI+dkq5pgGOzhrnkjPlwtmbA1e4yXXH9T1DujcwO9Tlad75DBdaawZ6BTZ9WVqWRtsk5tczoV2VQio5XD2nkqLdBVMDZ2BzQcjeRv7lMdqpGDDYt35RXofLWtaNu2V4z1UTj6grRqpGY5ykrmZ4bVJIP8qwSpm+cTMra+6PSyBgAAAwFqevLgaZkVBENkyt23uz8XOAPQtjNe1oG3HUNzw2qd49YXNNY1wqtQVDm7WwwNYNoEHcN+4+XK7v2c0ni61SsXCKz8ehobTvUaMQfPgY8vVp8isOlVl8q+kOR5bBckkXjnk4qmWZeGebjvWOUycG18ntQZr622yzFlPU5djAPhtaSOPDdkLqtPb6KKR2C+reN2zstIbk+QADvXB9OVDYNQW6SQB0YqGbYIyC0uAO7syvohlSzAaxzcAbgOhfM/tds9z1kboywpLjjq17fdg9HsiblU49mRDSkM2Y44qaPJOGgE+jcPSrgoodoOeDI4dLzn0cAo58dajnx1rzlWjrq4xXHv1Othl8xtVt8LXbLTwLgDhWzOOtVQTB0zBniQt2luE4y7MpbFuDTfQp1Hp+33y0G3ytlhYXh5kY4F27o3haieSezbJxW3DONx2mfwroiLrNt8WceMnFYRoVl5MLRb7tS101TW1Hud4kZHtNaC4cM7jkeTd2rYaySKS6S08ELYoo2545JO7p71nFrVQ7YvdSfJ9SpasweTLTN+KssvOharToWqozKgyrmrJ1ngodEFQYgqzIqDIrrJV4LZiCoMYV0vVBcFdZKPBaMYVBjCulypJUpsq0jQDRtotY01OzaLA5pBPlGVvBYofTU75xO6CJ0zeEhYC4d/FXCVt36jxt19UsGvTT4Wfay0WKksV0lUlYMmXBaLFBYrpUKckYLJarlPBz0zYwdna6VKvUO6si7VZMq+R59U6OuNy09UR0AjnlfsmNu1slxDgSN+7hniuXyaQ1FDhr7HcSeHgU7neoFfSYbs08AxghgyoWWPI1/GlHgfNR0tqANLjYrqGgZJNHJgehbzye6cuzrTUudb6lh57GzJGWk+CN+CF1xFL4kO9s53VUk9LJsVMMkL+p7S0+larcrDPJLK+nexwe4u2TuIyV0vWDctpT1Fw9S1rCmu6VMsxLOEbo/iMfZ6aSltsMMwAe3OcHPEkrD6qke+vh23F2zCGjPQMnctoXjrrdT1uDM120BgOacELJTfu278upWynMN2PQ0+zzOg1BRysALhIMZ8y6T771PVH9FalFp3ma+KoZU5ax4dslnQPLlZ7CzarU7zTrZioownvo90l2qHxubiNuRjLQQR6VaiuNVH8ptDqcMry4TC05WSlzZsKuK4JGq6lifW3erncA3xeHDOyF0ShutNJTQ7Rcwlg8YeRaVdx4c2OnHqCylGc0kBxxjafQt7Uv/DW/70NSmKdk0bhFPFJ8HIx3kBV5aer0VVPF4krwOrOQtLfNh1djakWAiu9Q3xwx48owfQvVFeYz8JE5v5Jyp3kVcGjK5ReSO4UsnCUA/jbl6mua4ZaQR1gqSrTRKIikgLYbTT8zT7Th4T95WGoYTPUsbjcDkrZgMDAVJPoSgiIqljRLEM3KLvW3rKsoqVjg5lNC1w4ERgFXuaj6WN8y35SyaqjgwiLNGCI/Js8ypNPCfk2quScGHRZf3JCfk/SVHuOH5uO8pkYMSpDiOBKyhoYT0OHeoNBF1vHehGDHCWQcHu86qFRMOEsn0ivd73x9DnqDbm9Eh8yZGDxiqnHy0n0iqhWVA+Wf516DbuqX91Qbc7okHmTIwWhX1I+VPmCn3xqvwv7o+pVm3SdD2qk2+XrYe8qckYRPvlU/PH0QqhdKgfMPcrfuCb8Xzqk0M/zB5wmRhF8XWoHxYz3H61ULtN0sj9K8po5x8mfOFBpZx8m5MjdR7Bd5Mb4medVe/DvwI+kseaeYfJP8yjmZfwb/AKJTI3UZMXgdMH738lIu7OmJ3nWJLHDi1w7lB3cUI3UZkXeLpjf6FULtB0sk8w+tYNEyN1Gd99afqf5lULnTH4zh+qsAinI3EbCLlSn5Qj9UqRcKU/KjzFa6iZG4jZBW0xHwzVJqaZwwZYyD0Eha0iZI3EbHtUbumnPeE2KN3xac9wWuIoJ3fabIKekJ2hDBkdOyFfaGgeCAB5FqiKckbvtNsRartO+cfOqhLIOEj/OUyNw2hWKqsp6QA1MzI87wHHeewLXxUTDhLIP1irU4FQQahrZSNwMgDsedUsc91+HjPt5EwhHP4uRkajUVO3dTsdIesnAXzxriZ1Rq26TOADnzEkDsC7h7kpv7vD9ALhms2Nj1TcmsAa0SnAHYt37NV6taqctRNNbvBJY6ojW+D4aVaec9TBuViRX3KxIvas5h5ZV4peK9kq8cvFY2D3aXjZLqW0xysa+N9XC1zXDIILxkEL65fpixvxm00Qx1QtHqXyNpd2xqW0uHFtXCf3wvrkXd/TE3zrz22cb0M+029PvYeCg6UsRH9V0w/Jbj1Kh2kLESD73sB/Fe5vqK9AvB6YR9L+SkXgdMJ+l/JcTdj2NjM+5436NsbsYpJGkfMqJB/mVt2j7ZCRLSMqGzM3t/1l5BPlBKyQu7OmJ3nU++8X4N/oUOEOxbfsXUxhtdWPkgf1h9apNtqwfgT5wsuLtB82Qdw+tVC60+fjjuVfCiPEl2MKbfVA/AuWLdpOqrKqeollkpw53gCPZLiMcTndhbeLnTH4zh+qqhcaU/KY/VKKqJPiSTykakzQ8jhvulSw/jRxuz5gEdoSbdsXmQdeadp9q2/wB30v4UeYqoVlOflmedR4FfYn0m7uaVJoWsx9zu7M/jU3/9lafoa5AeBdKVx6jTuH+Zb2KunPy0f0gqhUQnhNGf1gno9fYn0q3uc/doi7YGzXUJ7Ynj2q2/RV6HiVVvPbtj2LooljPCRh/WCq22/OHnUej19h6Vb3OaSaNvoHgOt7j1c44exWn6R1ABuhoneQTn2tXUUT0evsT6ZYcrfpXUAG6jp3eQVI+pW36X1A0ZFvY7yCoausIo9HgT6ZYchk09fmD+qpHHqbKw+1WnWS+NG+z1XcWn2rsaJ6NAemTOMutF4aMmz13cwH2qh9surG5dabhjyQkrtKKPRok+mT7HD309awZfbq4eTmHFV0TJxWQ7dJVsBcBl0LgPOQu2ono8e49Ml2NTqfiqytkqrZDUP2suYenZ4Lz+8sf4V/mCqqpJYKu2LeTBos37yN/Dn6Kp95P/ABH7n81PhyHiRNE1i5rIaUvc1vhEDJxncFgIaeSUZYG46y4D1rq79PslGJpWuxwyzK90FrpY4gx8UcoHDbjbu9Ch0N8cmSOpjFYwclitbn+PPC0eR2SvVFZ6fHhzuf8Ak4C6m62UDhh1DSkeWJv1K26zWxwwbfSd0TR7FR6af6i61sf0nORbKPG6PP65+tDaqQ/JEfrFdDdYrW4YNBT9zAFQdPWkjHuKMdhI9RVfRZ/qLemw/Sc7dZ6U8OcHY5U+8lN8+bzj6l0Q6btJGPcgHZI4e1UHTFqx4MEjfKJn/Wno1ncemV9jltw0qyqe4x1bowRwcza9oXppLBHDBHHJO95Y0Ny0BucDvXRzpi24Oy2dp6xM761QdLUJG6SrHZKfaskoXyiot8EVjfQm5JcWc/dZITwlkHbhWzYh0VB+h/NdCOlKMjdUVgPWJB9SpOk6bHg1laD5XNP+VYvAt7mT0qo597xf+I/c/mnvF/4j9z+a346Ujx4NdUg+UNPsVLtKH4txlB8sTSng3E+k0mhGxnoqP3P5qkWadhzHO0HvC306Ukx4NyOfLAD7VQdKVAHg3FhPUafH+ZPCuHpFPc0yOluUfCoicOpxJ9i9UQrB8K2nd+S4j2LZzpasA8GtgJ6jER7VQdMXDG6ppSeotcE3Ll0I8Sh9Ty2meGna7niQ89IGRhZeOohk8SRh8md68DtNXPHgzUZPlLh7FSdOXUDOaI+QSO/hTdt6ojep6SMtlFi22e9xD7nzO7oEx+pFOJ/pK/g6SRsyIi3DWCnCIpAREQgIikKAEREAREQBERCCQpVKlASijKlAERFAJRQiYGBstPFo8ygxRnixh7lOUyhBSaeE8Yo/ohUmlgPyTPMruUygLJo6c/JDzlUmhpj8TH6xXpymUyDym3056HDvUG2wHpkHevXlEyQeI2yLoe/0KDa2dErvMvemUyxxMcbUOib93+aj3qd+FH0VksplMscTFm1ydEjPSqTa5uh8fnP1LLZU5TLGWYc22f8AEPeqTbqj5rT+sFmsplMsZZgzQVI+S9IXz7rTa/0ruoeMObUOaR2HC+nsr5k119+V6/SpPWu7sJ5tl7jW1L/CjX3KxIr7lYlXpmaZ5JV4peK9sq8UvFY2Se7Tf3xWv9Ki/wAYX1MvlzSn302f9Mh/xhfYxjjPFjD3Lzm2nicPibmmfBmuIthMEJ4xR/RCg01OfkmeZcTeNnJr6LPGjpz8kPOVSaGm/B4/WKnIyYNFmjQU/wA0+dUm3Qdb/OmRkw6LLm2w9D5PQqTbGdEjvMmScmKRZM2wdEp+ioNsPRKPoplDJjUWQNsf0SNVJtsvQ+PzlMoHhRew2+b8TzqDQT/NB70yDyqQ9wO5x86vmiqB8n6QoNJOPkypyC2JpRwkeP1ipFROOE0g/WKk00w+Sf5lSYZRxif9EoCsVdQPlpPpFVCtqR8s5WTG8cWOHcqSCOIIQYR6RcKofKnzBVC41Q+Uz+qF40QjCPaLnUj4zT+qqhdaj8Q9y8CIMIyIu0/SyPzH61PvvL+DZ6VjUQbqMoLu/pib51ULwemEfS/ksSiDdRlxeB0wn6X8lULvH0xO86wyIRuozYu0PSyT0KRdoD8WQdw+tYNEG4jPC6U5+eO5VC5U3zyP1StfRBuI2H3xpfwv7p+pT7vpj8qPMVrqINxGyCspz8szzqRVQH5aP6QWtImRumziohPCWM/rBSJYyNz2+dauiZI3DatpvWPOpWqKQSOBwmRuG1ItWD3Dg5w71UJpRwkf9Ipkbhs6LWRUTjhNJ9Iqr3XUfhn+dMjdNkRa6K2pHyrlIr6kfKnzBSN1mwosALjUj5QH9UIhG6zJKQoRUMxKIikgIiIAiIgJRQigEomUQBERAEREAREQE5TKhEIJypVKICpFSpQEooymUBKKMplATlMqMplQCcplEQE5TKhEBOUyoRATlMqETAwTlfM2ufvxvP6VJ619ML5n1z9+N5/SpPWu7sL82XuNXVeVGAcrEqvuViVemZpHklXil4r2yrxS8VjZJkdKffRZ/wBMh/xhfY+V8caV++iz/pkP+ML7FXnNt+eHuZuabkyrKZVKLh4NrBVlRlQiYGCcplQiYGCcplQiAnKZUIgGUyoTKAnKZUZTKAlFGUypBKKMogJRUogJIB4gKksYeLGnuUogKDFEeMbPohUmnhPybPMrqICyaWA/JhUmjgPyfpK9CITg8xoYPmkd6g0EP43nXqRAeM2+Loc/zhQbczoe5e1EyDwG3DolP0VBtx6JR9FZDKjKcQY429/RI3zKk2+Tocz0rJopBi/cEvWzzqDRTdQPesqiAxBo5/mZ7woNLP8AgyswiAwxp5h8m7zKkwyjjG/6JWbUJkYMIY3jix3mVJaRxBWdRMjBgUWdIB4hQWNPFo8yZGDBos2YozxjZ5lTzEX4NnmTIwYZFmDTQn5MKDSQH4npKZGDEIsqaOH5p85RBg9KLE+7rhIPuVvLfy3f/ZM3eQcKaH0/WmCcmWTKxXuO4yD7rX7P5DP/ALJ70F4xPW1Mn62PrTh3IMqXAcSAobIxxw17SfIVjo7NRs4sc/8AKcfYvdDDFC3EUbWjyBOALqJlEAREQBERAFOVCICcooRQCUUImASijKnKAImUygCJlEAREQBERAEREAREQYCIiDAUqEQYJRQiDBOV8yayeX6uvROM+7JRu8jyPYvppfMervvsvX6bP/1HLu7C/Mn7jU1XJGGcrEivuXnkXpWaR5ZV4peK9sq8UvFY2SZHSv30Wf8ATIf8YX2JlfHelfvos/6ZD/jC+w15zbfnh7mbul5MnKZUIuIbWCUUIgwSihEGAiIgwEREGAiIgCIiAIiIAiZTKAImUygCKMogJRQiYBKZUIgJyoRFICIiAIiIAiZUZQklFGUUAnKhETICIiAIiIAiIgCIiAIijKAFFCKQVIiKAEREAREQBERAEyiIBlSoRMglFCIMEooTKkEooypygCJlEICIiAIiIAiIgCIiAJlEQDKnKhEBOUyoRQCcplQiAnKZUIgJyvmPV332Xr9Nn/6jl9Nr5v5Sqc0GuLpGWgNkkEzcdO2A4nzkrubDklbJd0auqX4UzW3LzyK66QKxI8L0zZonnlXil4r1TSALxSSAncsTZJlNJgu1TZg0Ek1sIAHT4YX2HlfKfJJS+7eUK0NI8CKR07jnAAY0kHzgedfT09zpIfGmBPU3evN7ZlvWRiuiN7TLEWz3ZTKwU2oIx8DE53lccLwTXuqk8QtjHkC5CgzZybWXADJIA8q88ldTRnD54we1adLUzTHMkr3dpVlW3CMm3yXmjYcc4XfkjK8lVfmAYpmknrcFraKdxEZMhLdqyQ/Clo6m7l55KqeQ+HNIf1lZYxzyA0ElZijsjpWh0zizPUp4IcWYoTSA7pH/AEivdR3Osa4NY8vHU7estDYqZhy8vf2lZCGlghH3KJre5VckTgmmfI+IGVuy7qV1EVCQiIgCIiAIiIAiJlAETKjKEkooymUBKKEUDBKZUImQMplETICIiAIiIAiIgCIiAIiIAiIgCIoygJUIoUgnKhEQBERAeaCrhIA55rivU1wcMtOQtFp5JGO+5g58gyVsVukrHAbULsdbzhWlDBCZmUVLNrA2sZ8iqVCQiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgGUyiIBlMoiAZTKImQTlMqETIJymVCJkE5TKhEyCcplQiZBK5Zy2aTfX0Pv8AW5hdV0rNmojb8eIZO0B0lufN2BdSUOaHNLXAFpGCD0rNRfKixWRKzgprDPjX3UC3IKtPqR1r6B11yR2y+F1VZHMtVaQSWMZ9xkPlaPFPlHmK45ceTLWFDLI02eWoYw45ync14d5QAc+hemp2lVaueH7TQlRKL5GrSTFx47lbL9y3G18lmsLhO1nvUaWMu2XS1MjWNb5SMlxHYCu1aB5LLTplrKmv2LldBkiZ7SGRgjBDWZI7zv7FS/aNVS55fsJhRKRpnJdpv3rtvvjVsxW1TQWgjfHHxA7TxPct5WZv1NTRkOgaGPPFrdw+pYYAngCuDZc7pOcuptqO6sIIvRDQ1E3iRO7SsjT2GV2+V4aOoLG2kWwYZVMY55wxpJ8gW0QWWlj3uBefKvfFBFEMRxtb2BUc0TumqwWqqmxiPZHW7csjT2EAgzy58gCzyKrmyd1FmnpooG4jaO3CvZRFXJIymURMgZTKIgGUyiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIoymASijKZQEqFCKQTlMqEQBERAEREAREQBERAUsjYweAxrewYVSIgClQiAnKZUIgJypVKICpFSpUAlFGUygJRRlMpgEooUoAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgIO8dSsvg5wEPe4jyK+iA8TbZSh20WbR/GOV6G08TeEbB3K6iZYIAA4DClEQBERAEREAREQBERAEREAREQBERAEREAREQBFCZTAJRRlMpgEooymUBKKFCAlMqEUgnKZUIgJyoREAREQBERAEREAREQBERAEREAREQBERCDVmvc3xXEdhV1tXUN4TP7zleAVDukBVCoHS0qitizCr4PqZNtyqW8Xh3a0K627SjxmMPZkLEidh6wqhIw/GCspRfUurIvkzMtu7fjQkdjsq826QHiHt7QsECDwIKlSWybC2vpncJQO0EK62eJ/iysPY4LWUTBOTagc8EWrNc5viuI7CrrKqdnizP7zlMDJsiLAMuNS3i8O7QFeZdph4zGEeTIQnJmUWLbdx8aE9zldbdYDxD29yDJ70XlbX0zvlQO0EK82ohd4ssZ/WCAuIgOeCICUyoRATlMqEQE5TKhEBOUyoRATlMqEQE5RQiAqRUogKkVKICpFSiAqRUooBUipRAVIqUQFSKlEBUipRAVIqUUgqRUogJTKhEBOUyoRATlMqEQE5TKhEBOUyoRATlMqEQEqERAEREAREQBERAEREAREQBERAEREAREQBERAEREGQiIgCIiEBERAEREAREQBERAaMiItE5AREQBSHEcCR3qEQJ4KxK8fGKqE7x1FWkVlOS6l1ZJcmXxUHpb6VUJ29IK8yKytkXV811PWJmHpwqg9p4OHnXiRWVzLrUy6o93FSvAqg9w4OPnVlf3RdapdUe1F5BM8dPoVQnd0gKyuiXWogz1AkcCR2K62qnbwmk+kvEKjrb6VUJ2HrCsrIvqXV0H1Mg24VLflM9oCutusw8ZjD3FYwSsPxlUHNPAjzqyaZdTT5Myzbv86HzOV5t1gPFsg7gsIiktk2BtwpnfKY7QVdbUQu8WWM/rBa0igZNqBBGQQR5EWqgkHIJB8iutqZm+LK8frJgZNlRa+24VLflM9oCvNus44tjPcUJyZpFim3f50PmcrrbrCfGY8dwQZMgi8jbhTO+Ux2gq82pgdwlZ9JAXUQEHgQexEAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREGQiIgCIiAIiIQEREAREQBERAEREAREQBERAEREAREQBERAEREBoyJlFonHCIiAIiIAiIgCIiAIiIAiIgCIiEhERAEREBIJHAkKoSPHxiqEUptEqTXJl0TvHUe5VCoPS0KwisrJLqXV011PSKhvSCpEzD047l5UVldIutTNHsEjD8YKoEHgV4UVle+qLrVPqj3ovEHuHBx86qErx0qyuXUutVHqj1ovKJ3dIBVQqOtvpVlbEutRB9T0A44K62omb4ssg/WK8gnb1EKoSsPxlZTi+pdWwfJnubcKlvyue0BXW3WccQx3cscHNPBw86qU8GXTzyMo27n40I7nK826wnxmPHmKwqKScmfZcaZ3F5b2gq6yqgf4szO84WtooGTaWua4ZaQR5CpWqg44K42eVniyvHY4pgZNmRa82vqW8JSe0Aq826TjiGO7QgyZtFiW3d3xoQex2Fdbdoj4zHjswUGTIovI240x4vLe1pV1tXTu4TM7zhAXkUNe13iuB7CpQkIiIQEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREBoqIi0TjhERAEyiIBlTlQiAlFCICUUIgJRQmUBKKMplASijKnKAImUygCIiAIiIAiIgCIiAIiIAiIgCIiAKQSOBwoRCSoSPHxiqhM8dIPcraKylJdSyskuTLwqD0tCqFQOlpXnRWVsl1Lq+a6nqEzD1juVQkYfjBeNFZXSLrUy6nuBB4EKV4FIc4cCR3qyv7outV3R7kXjErx8ZVCd3TgqyuiXWpgz1IvOKjrb6VUJ29IKsrIvqXV8H1LyuNnlZ4sjx2OK84mYelVB7TwcPOpUk+pdTi+TPWyuqW8JSe0Aq6y6VDeOw7tC8KKxYybbu748QPYcK827RHxo3jswVhkQGebcqZ3Fxb2hXW1dO7hMzvOFriKCTaWva7xXNPYVK1VVtmlb4sjx2OKYGTZ0WutrqlvCV3fvV5t0qBx2HdoQGcRYht3f8aJp7DhXW3aM+PG8dmCgMki8bblTO4uc3tarrayndwmZ3nCAvoqWyMd4r2nsKqQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERCQiZUZQEooRMA0ZERaJxgiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCZREAymURAMplEQDKZREAymURAMplEQDKZREAymURAMplEQDKZREAREQAEjgVUJHjg4+dUopTaJTa5FwTPHTnuVQqHdIBVlFZTkupdWzXU9AqB0tKqE7D1juXlRWVsi61E0e0SsPxgqg4HgQV4EUq59i61T6oyCLwBxHAkd6qErx8YqyuXYutUuqPai8gneOoqoVB6W+lWVsS61EGelFYFQ3pBVQmYenHcrKcX1Lq2D6l1Vtlkb4sjx2FWRIw8HDzqrOeCtlMumnyPS2tqW8JXd+9XW3OobxLXdoXiRSSZNt2ePHiaew4V1t2YfGicOw5WHRAZ1tzp3cS5vaFdbW07uEze/ctdRQSbQ2WN/iPa7sOVUtVVTZHs8R7m9hwmBk2hFrrayobwmd371dbc6kcXNd2tQGdRYdt2k+NGw9hwrrbsz40Th2HKAyaLxNudO7jtt7Qrra2mdwlb37kB6EVDZo3eLIw9hVeUJCJlRlASihEwCUyoRATlQiKSAiIgCIiAIiIDRkRFoHHCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiICoPcODj51UJnjp9CtopUmupZTkuTLwqHdICqFT1t9K86KyskupdXzXU9QqGeUKoSsPxl40VldIyLUzPcHNPBwPeqlj0BI4EhWV/dF1qu6Mgi8QlePjFVCd46j3KyuiXWpj1PWi8wqD0tCqFQ3paVZWxfUur4PqX0VoTsPSR3KoSMPBwVlJPqXU4vkytVNe9viucOwqgEHgVKsWL7auobwmf3nKutuVQOLmu7WrxogMi26yfGjYezIV1t2b8aJw7DlYlEBm23OnPHbb2hXW11O7hKB27lr6ISbK2aJ/iyMPYVcWrKWvc3xXFvYcIMm0ItcZVzt4Sv7zlXWXGpbxcHdoQGeRYZt1lHjMYezIV5t2b8aIjsOUBk0Xhbc4DxD29oRAf/Z","data:image/jpeg;base64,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","data:image/jpeg;base64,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3j9CjUl9lvM+1u6OiYfwcZ5u/nO8foWGXm7W19HWqXt/t/3zZ6m0tPExUqLbsvq/ogiItk64REygCJlQgJRQijJJOUyoRAMoiIAiIgCIiYAREUgIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIijACIiYAREQDKnKhEBOUUIgJRQiZIJRMplSMBERAFOVCICcq5BNJTzMlhe5kjCHNc04IPerSKU2nlGM4RnFxkspnYNG6pjvUIpqotZcGDiOQlHePHvH7jPVFBS1Em+elglfjG58YcfiVwWCaSCZksL3MkYQ5rmnBB710m09INKaFguscoqm8HOiYC13jzGPYubcWE3LxLZfFL6e79jhXNu7d+tvHs/ozmSZUIugegGUREAREQBERSAiIgCIiAImVGUBKKMogJRQiAlMqEQDKZREAymURAMplEQDKZREAymURAMplEQDKZREBOUUIgJRQiAlFCZUAlFGVOUAREQBERSAiIgCIijACIiAZU5UIgJRQiZBKJlMqSMEIiISERFACKMplASihEAymURSAiIgCIiAIoTKAlFGUygJRRlQgKkVKIMEooRBgnKZUIhOCcplQiDBOUyoRBgnKKEQjBKlUogwVIqVKAlFGUygJRRlMoCUUKUAREQBMoiAnKKEQEooTKgEomUQBERSAiIgCIijAP/2Q=="];(function(){var i=function(F){return document.getElementById(F)},t=matchMedia("(prefers-reduced-motion:reduce)").matches,e=matchMedia("(pointer:coarse)").matches;try{localStorage.getItem("gecc-motion")==="off"&&(t=!0)}catch{}var n=window.GeccFlow,s=function(){try{return n?n.role()==="staff":localStorage.getItem("gecc-role")==="staff"}catch{return!1}};function r(F){return String(F??"").replace(/[&<>"]/g,function(Z){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[Z]})}function a(F){try{var Z="11_"+(F+1),G=n&&n.labelOf(Z);return G&&G!==Z?r(G):""}catch{return""}}var o=document.createElement("style");o.textContent=$0,document.head.appendChild(o),document.body.insertAdjacentHTML("beforeend",'<main id="menu"><h1>โลกรถไฟ 3 มิติ</h1><div class="cds"><button class="cd" id="m1"><div><b>เดินตรวจสถานี</b><span>เดินหาจุดบกพร่อง 6 จุดที่ซ่อนอยู่ ฝึกก่อนลงพื้นที่จริง</span></div></button><button class="cd" id="m2"><div><b>ย้อนเวลาทั้งประเทศ</b><span>ดูผลประเมินจริงของแต่ละรอบบนแผนที่</span></div></button><button class="cd" id="m3"><div><b>หอเกียรติยศ</b><span>เดินชมถ้วยของสถานีที่ผ่านและรับรองแล้ว</span></div></button></div><a class="bt" id="hm" href="gecc-dashboard.html" style="margin-top:22px;text-decoration:none;color:#fff">กลับหน้าหลัก</a><p class="fine" id="er" hidden>เบราว์เซอร์นี้แสดงภาพ 3 มิติไม่ได้ ลองใช้ Chrome หรือ Edge รุ่นล่าสุด</p></main><div id="ui"></div><div class="joy" id="joy" hidden><i></i></div><div class="ld o" id="ld">กำลังสร้างฉาก</div><img id="mas" src="ai-h-wink.webp" alt="" style="display:none">'),eg.forEach(function(F,Z){i("m"+(Z+1)).style.backgroundImage="url("+F+")"}),s()&&(i("hm").href="gecc-station.html");var c=["มีป้ายบอกวันและเวลาให้บริการครบไหม","มีข้อมูลรถสาธารณะที่มาสถานีไหม","ป้ายบอกทางมองเห็นและอ่านได้ไหม","เส้นนำทางบนพื้นพาไปถึงจุดบริการไหม","ป้ายบอกชื่อผู้รับผิดชอบไหม","โต๊ะบริการใช้งานได้ ไม่มีของกีดขวางไหม","มีป้ายจุดรวมพลให้เห็นไหม","ที่นั่งพักและน้ำดื่มพร้อมใช้ไหม","ห้องน้ำเปิดให้ใช้ไหม","เครื่องกดบัตรคิวใช้งานได้ไหม","มีเจ้าหน้าที่ประจำจุดแรกรับไหม","แผนผังบอกขั้นตอนรับบริการไหม","จุดประเมินความพึงพอใจใช้งานได้ไหม","มีป้ายเขตปลอดบุหรี่ไหม","ช่องจอดรถผู้พิการว่างให้ใช้ไหม"],l=["ป้ายว่างเปล่า ไม่บอกวันและเวลา","ป้ายไม่มีข้อมูลสายรถเลย","ป้ายหลุดห้อยลงมา อ่านไม่ได้","เส้นนำทางลอกหายไปเกือบหมด","ป้ายว่าง ไม่มีชื่อผู้รับผิดชอบ","มีกล่องวางขวางหน้าโต๊ะ","เสามีแต่ไม่มีป้ายจุดรวมพล","ม้านั่งหัก และไม่มีถังน้ำดื่ม","ห้องน้ำปิดปรับปรุง","เครื่องกดบัตรคิวเสีย","ไม่มีเจ้าหน้าที่ มีแค่ป้ายพักกลางวัน","แผนผังว่างเปล่า ไม่มีขั้นตอน","หน้าจอประเมินดับ","ไม่มีป้าย และมีคนสูบบุหรี่","มีรถจอดขวางช่องผู้พิการ"],h=["ป้ายบอกวันและเวลาครบ","มีสายรถบอกชัดเจน","ป้ายติดแน่นและอ่านง่าย","เส้นนำทางต่อเนื่องถึงจุดบริการ","มีรูปและข้อมูลผู้รับผิดชอบ","โต๊ะโล่ง เข้าถึงได้","ป้ายจุดรวมพลเห็นชัด","ที่นั่งและน้ำดื่มพร้อมใช้","ห้องน้ำเปิดใช้ปกติ","เครื่องกดบัตรคิวทำงานปกติ","มีเจ้าหน้าที่ประจำจุด","ขั้นตอนครบ อ่านเข้าใจ","หน้าจอเปิดใช้งานอยู่","มีป้ายเขตปลอดบุหรี่","ช่องจอดว่างและมีสัญลักษณ์"],f=i("mas").src,u=null,d=null;function m(F){i("ui").innerHTML=F}function y(){if(i("ld").classList.add("o"),clearInterval(v),u){try{u.stop()}catch{}u=null}d&&(d.remove(),d=null),m(""),i("joy").hidden=!0,i("menu").hidden=!1}function p(F){i("menu").hidden=!0,i("ld").classList.remove("o"),d=document.createElement("div"),d.className="stage",document.body.appendChild(d),setTimeout(function(){try{F(d)}catch(Z){y(),i("er").hidden=!1,window.__e=Z}i("ld").classList.add("o")},80)}function g(){return e?"ใช้จอยเดิน ลากจอเพื่อมองรอบ":"ลากเมาส์เพื่อมอง กด W A S D หรือคลิกพื้นเพื่อเดิน"}var v=0;function R(){for(var F=[],Z=6;F.length<Z;){var G=1+Math.floor(Math.random()*15);F.indexOf(G)<0&&F.push(G)}return F}function w(F){var Z=new Set(F||R()),G={},st=-1,H=0,K=!0,ct=!0,ft=-1;p(function(vt){m('<div class="top"><button class="bt" id="ex">ออก</button><div class="pl" id="ps">ตรวจแล้ว 0 จาก 15</div><div class="pl" id="pt">0:00</div><div class="sp"></div><button class="bt" id="hi">ซ่อนหมุด</button><button class="bt am" id="fn">ส่งผลตรวจ</button></div><div class="cr"></div><div class="tip" id="tp" hidden></div><div class="ask" id="ak" hidden></div><div class="box" id="bx"><div><div class="hw"><img src="'+f+'" alt=""><div><h1>คุณคือผู้ตรวจสถานี</h1><p>เดินดูให้ครบ 15 จุด แล้วตัดสินว่าผ่านหรือไม่ผ่าน มีจุดบกพร่องซ่อนอยู่ 6 จุด</p></div></div><p>'+(e?"จอยซ้ายล่างใช้เดิน ลากจอเพื่อมองรอบ หรือแตะหมุดเพื่อเดินไปหา":"กด W A S D หรือลูกศรเพื่อเดิน ลากเมาส์เพื่อมองรอบ หรือคลิกหมุดเพื่อเดินไปหา")+'</p><button class="bt am" id="go">เริ่มตรวจ</button></div></div>');var tt=No.map(function(rt,xt){var et=document.createElement("button");return et.className="mk",et.textContent=xt+1,et.title=rt,et.tabIndex=-1,et.onclick=function(){K||It.to(xt)},vt.appendChild(et),et});function gt(rt){var xt=i("ak");if(rt<0||G[rt]!=null&&ft!==rt){xt.hidden=!0,i("tp").hidden=K,i("tp").textContent=rt>=0?"ข้อ "+(rt+1)+" ตรวจแล้ว":g();return}G[rt]==null&&(i("tp").hidden=!0,xt.hidden=!1,xt.className="ask",xt.innerHTML="<h2>ข้อ "+(rt+1)+" "+No[rt]+"</h2><p>"+c[rt]+'</p><div class="r"><button class="y">ผ่าน<kbd>กด 1</kbd></button><button class="n">ไม่ผ่าน<kbd>กด 2</kbd></button></div>',xt.querySelector(".y").onclick=function(){Mt(rt,!0)},xt.querySelector(".n").onclick=function(){Mt(rt,!1)})}function Mt(rt,xt){if(G[rt]==null){var et=Z.has(rt+1),j=xt!==et;G[rt]=j,ft=rt,tt[rt].classList.add("dn");var at=Object.keys(G).length;i("ps").textContent="ตรวจแล้ว "+at+" จาก 15";var lt=i("ak");lt.className="ask "+(j?"g":"w"),lt.innerHTML="<h2>"+(j?"ถูกต้อง":"พลาดไปนิด")+"</h2><p>"+(et?l[rt]+" จึงไม่ผ่าน":h[rt]+" จึงผ่าน")+'</p><div class="r"><button class="nx">'+(at===15?"ดูผลตรวจ":"ไปจุดถัดไป")+"</button></div>",lt.querySelector(".nx").onclick=wt}}function wt(){if(Object.keys(G).length===15){_t();return}ft=-1;var rt=It.w.p,xt=-1,et=1e9;It.pos.forEach(function(j,at){if(G[at]==null){var lt=Math.hypot(j[0]-rt.x,j[1]-rt.z);lt<et&&(et=lt,xt=at)}}),gt(-1),It.to(xt)}function _t(){K=!0,clearInterval(v);var rt=0,xt=0,et=[];No.forEach(function(at,lt){G[lt]&&rt++,Z.has(lt+1)&&G[lt]&&xt++,G[lt]||et.push(lt)});var j=Math.round((performance.now()-H)/1e3);i("ak").hidden=!0,i("tp").hidden=!0,i("bx").hidden=!1,i("bx").innerHTML="<div><h1>"+(rt===15?"ตาแหลมมาก ตรวจถูกครบทุกจุด":xt===6?"เจอจุดบกพร่องครบทุกจุด":"เจอจุดบกพร่อง "+xt+" จาก 6 จุด")+'</h1><p></p><div class="rs"><div><b>'+rt+" / 15</b>ตัดสินถูก</div><div><b>"+xt+" / 6</b>จุดบกพร่องที่เจอ</div><div><b>"+Ct(j)+"</b>เวลาที่ใช้</div></div>"+(et.length?"<p>ข้อที่ควรทบทวน</p><ul>"+et.map(function(at){return"<li><b>ข้อ "+(at+1)+" "+No[at]+"</b>"+(Z.has(at+1)?l[at]:h[at])+(G[at]==null?" (ยังไม่ได้ตรวจ)":"")+(a(at)?"<small>เกณฑ์: "+a(at)+"</small>":"")+"</li>"}).join("")+"</ul>":"")+'<div class="rr"><button class="bt am" id="ag">เล่นอีกครั้ง (จุดบกพร่องเปลี่ยนใหม่)</button><button class="bt" id="mn">กลับหน้าเลือกโหมด</button></div></div>',i("ag").onclick=function(){y(),w()},i("mn").onclick=y}function Ct(rt){return Math.floor(rt/60)+":"+("0"+rt%60).slice(-2)}var It=Fu(vt,{bad:Z,name:"สถานีฝึกตรวจ",en:"Training station",still:t,joy:i("joy"),lock:function(){return K},near:function(rt,xt){for(var et=0;et<15;et++){var j=xt[et],at=ct&&j[2]&&!K;tt[et].style.display=at?"":"none",at&&(tt[et].style.transform="translate("+j[0].toFixed(1)+"px,"+j[1].toFixed(1)+"px)",tt[et].classList.toggle("nr",et===rt),tt[et].style.opacity=G[et]!=null?"":Math.max(.55,1-j[3]/60))}if(rt!==st&&!K){if(st=rt,ft>=0&&(rt===ft||rt<0||Object.keys(G).length===15))return;ft=-1,gt(rt)}}});u=It,i("go").onclick=function(){K=!1,i("bx").hidden=!0,H=performance.now(),gt(-1),st=-2,It.w.kick(),i("joy").hidden=!e,v=setInterval(function(){i("pt").textContent=Ct(Math.round((performance.now()-H)/1e3))},500)},i("ex").onclick=y,i("fn").onclick=function(){K||_t()},i("hi").onclick=function(){ct=!ct,this.textContent=ct?"ซ่อนหมุด":"แสดงหมุด",It.w.kick()},u.key=function(rt){if(!K){if(rt.key==="1"||rt.key==="2"){var xt=i("ak");!xt.hidden&&xt.querySelector(rt.key==="1"?".y":".n")&&xt.querySelector(rt.key==="1"?".y":".n").click()}else if(rt.key==="Enter"){var et=i("ak").querySelector(".nx");et&&!i("ak").hidden&&document.activeElement!==et&&et.click()}}},window.__g={g:It,bad:Z}})}var C=null;function b(){return C||(C=(async function(){if(!n)throw new Error("ไม่พบไฟล์ gecc-flow.js");window.GeccDB&&GeccDB.enabled&&await GeccDB.ready,n.ready&&await(typeof n.ready=="function"?n.ready():n.ready);var F=(await n.listRounds()).slice(-24),Z=await Promise.all(F.map(function(st){return n.listSubs(st.id)})),G={};try{G=await(await fetch("station-coords.json",{cache:"no-cache"})).json()}catch{G={}}return{r:F.map(function(st,H){return{t:st.title,due:st.due,s:Z[H].filter(function(K){return K.score!=null&&K.status!=="returned"})}}),st:n.stations().map(function(st){return{c:st[0],n:String(st[1]).replace(/^สถานี/,""),l:st[5]||[],g:G[st[0]]||null}})}})().catch(function(F){throw C=null,F}))}function x(F,Z){m('<div class="box"><div><h1>'+F+"</h1><p>"+Z+'</p><div class="rr"><button class="bt am" id="ok">กลับหน้าเลือกโหมด</button></div></div></div>'),i("ok").onclick=y,i("ok").focus()}function _(F){i("menu").hidden=!0,i("ld").textContent="กำลังโหลดผลประเมิน",i("ld").classList.remove("o"),b().then(F,function(Z){i("ld").classList.add("o"),x("โหลดผลประเมินไม่สำเร็จ","ตรวจสอบอินเทอร์เน็ตแล้วลองอีกครั้ง ("+r(Z&&Z.message||Z)+")")}).finally(function(){i("ld").textContent="กำลังสร้างฉาก"})}var N="บัญชีสถานีเห็นเฉพาะผลของสถานีตัวเอง",P=["เชียงใหม่","พิษณุโลก","หนองคาย","อุบลราชธานี","นครราชสีมา","กรุงเทพ","ชุมทางหาดใหญ่","สุไหงโก-ลก"],B=["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."];function W(F){var Z=String(F||"").split("-");return Z.length>1?B[+Z[1]-1]+" "+String(+Z[0]+543).slice(-2):""}function k(){_(function(F){var Z=F.r.filter(function(G){return G.s.length});if(!Z.length){i("ld").classList.add("o"),x("ยังไม่มีผลประเมินให้ย้อนดู","เมื่อสถานีส่งผลในรอบประเมิน แท่งคะแนนของรอบนั้นจะขึ้นบนแผนที่นี้"+(s()?" "+N:""));return}p(function(G){var st=F.st,H={};st.forEach(function(rt,xt){H[rt.c]=xt});var K=Z.map(function(rt){var xt=st.map(function(){return null});return rt.s.forEach(function(et){H[et.code]!=null&&(xt[H[et.code]]={s:+et.score,ok:!!et.passed})}),xt}),ct=Z.length,ft=0,vt=ct>1;m('<div class="top"><button class="bt" id="ex">ออก</button><div class="sp"></div></div><div class="tm"><div class="m" id="mm" style="font-size:clamp(24px,3.4vw,42px);max-width:min(420px,80vw);line-height:1.2"></div><div class="y" id="yy"></div><div class="q">ผ่านแล้ว <b id="a1" style="color:#4EF0AE"></b> สถานี<br>ส่งผลแล้ว <b id="a2"></b> จาก '+st.length+'</div></div><div class="wmk">'+(s()?N+" ":"")+(ct===1?"ตอนนี้มีผลรอบเดียว จะเห็นการเปลี่ยนแปลงเมื่อมีรอบถัดไป ":"")+"แสงขบวนรถเป็นภาพประกอบ</div>"+(ct>1?'<div class="bar"><button class="bt am" id="pp"></button><input type="range" id="rg" min="0" max="'+(ct-1)+'" step="1" value="0" aria-label="เลือกรอบประเมิน"><div class="ms">'+Z.map(function(rt,xt){return"<span>"+(ct<=12||xt%2===0?W(rt.due):"")+"</span>"}).join("")+"</div></div>":""));var tt=document.createElement("div");tt.id="lb",G.appendChild(tt);var gt=document.createElement("div");gt.className="pl",gt.style.cssText="position:absolute;left:0;top:0;pointer-events:none;background:#fff;color:#161A3A;z-index:5",gt.hidden=!0,G.appendChild(gt);var Mt=P.map(function(rt){var xt=st.findIndex(function(j){return j.n===rt&&j.g});if(xt<0)return 0;var et=document.createElement("span");return et.textContent=rt,tt.appendChild(et),[xt,et]}).filter(Boolean),wt=st.map(function(rt){return{n:rt.n,l:rt.l,g:rt.g,s:null}}),_t=Bu(G,wt,tg,{off:function(){return innerWidth>760?[-150,46]:[0,20]},dist:68,still:t,urgent:[],place:function(rt){Mt.forEach(function(xt){var et=rt(xt[0]);xt[1].style.transform="translate("+(et[0]+11)+"px,"+(et[1]-18)+"px)"})},tip:function(rt,xt){if(gt.hidden=rt<0,!(rt<0)){var et=K[ft][rt];gt.textContent=st[rt].n+(et?" "+et.s.toFixed(1)+" คะแนน":" ยังไม่ส่งผล"),gt.style.transform="translate("+Math.max(6,Math.min(xt[0]-gt.offsetWidth/2,innerWidth-gt.offsetWidth-6))+"px,"+Math.max(70,xt[1]-48)+"px)"}},pick:function(){},touch:function(){}});u={stop:function(){clearInterval(v),_t.stop()}},_t.home(null,50);function Ct(rt){ft=rt,i("mm").textContent=Z[rt].t,i("yy").textContent=Z[rt].due?"กำหนดส่ง "+(n.thDate?n.thDate(Z[rt].due):Z[rt].due):"";var xt=0,et=0;K[rt].forEach(function(j){j&&(et++,j.ok&&xt++)}),i("a1").textContent=xt,i("a2").textContent=et,i("rg")&&(i("rg").value=rt),_t.vals(K[rt])}function It(rt){vt=rt,i("pp")&&(i("pp").textContent=rt?"หยุด":ft===ct-1?"เล่นใหม่":"เล่นต่อ")}Ct(0),It(vt),ct>1&&(v=setInterval(function(){vt&&(ft<ct-1&&Ct(ft+1),ft===ct-1&&It(!1))},2200),i("pp").onclick=function(){!vt&&ft===ct-1&&Ct(0),It(!vt)},i("rg").oninput=function(){Ct(+this.value),It(!1)}),i("ex").onclick=y})})}function Q(){_(function(F){var Z={},G={};F.st.forEach(function(K){Z[K.c]=K.n}),F.r.forEach(function(K){K.s.forEach(function(ct){ct.status==="approved"&&(G[ct.code]={n:Z[ct.code]||ct.code,s:+ct.score,ok:!!ct.passed,v:Math.max(0,Math.min(2,ct.level)),r:K.t})})});var st=Object.keys(G).map(function(K){return G[K]}).filter(function(K){return K.ok}).sort(function(K,ct){return ct.s-K.s||K.n.localeCompare(ct.n,"th")}),H=st.slice(0,40);if(!H.length){i("ld").classList.add("o"),x("หอเกียรติยศยังว่างอยู่","ถ้วยแรกจะตั้งที่นี่เมื่อมีสถานีผ่านมาตรฐานและเจ้าหน้าที่รับรองผลแล้ว"+(s()?" "+N:""));return}p(function(K){var ct=n.LEVELS&&n.LEVELS.length>2?n.LEVELS:["พื้นฐาน","ก้าวหน้า","เป็นเลิศ"],ft=st.filter(function(wt){return wt.s===H[0].s}).length>1;m('<div class="top"><button class="bt" id="ex">ออก</button><div class="pl wn">'+(s()?N:st.length>40?"แสดง 40 อันดับแรก จาก "+st.length+" สถานี":"ผ่านและรับรองแล้ว "+st.length+" สถานี")+'</div><div class="sp"></div>'+(H.length>1?'<button class="bt" id="pv">ถ้วยก่อนหน้า</button><button class="bt am" id="nv">ถ้วยถัดไป</button>':'<button class="bt am" id="nv">เดินไปที่ถ้วย</button>')+'</div><div class="tip" id="tp">'+g()+'</div><div class="hp" id="hp" role="status" hidden></div>'),i("joy").hidden=!e;var vt=0,tt=Ou(K,H,{still:t,joy:i("joy"),title:ft?"คะแนนสูงสุดร่วม":"คะแนนสูงสุด",pick:function(wt){i("hp").hidden=!wt,i("tp").hidden=!!wt,wt&&(i("hp").innerHTML="<b>สถานี"+r(wt.n)+"</b><span>"+wt.s.toFixed(1)+" จาก 300 ระดับ"+ct[wt.v]+"<br>"+r(wt.r)+"</span>")}});u=tt;var gt=tt.n;function Mt(wt){vt=(vt+wt+gt)%gt,tt.to(vt)}i("nv").onclick=function(){Mt(gt>1?1:0)},i("pv")&&(i("pv").onclick=function(){Mt(-1)}),i("ex").onclick=y,window.__h=tt})})}i("m1").onclick=function(){w()},i("m2").onclick=k,i("m3").onclick=Q,addEventListener("keydown",function(F){F.key==="Escape"&&(u||i("ok"))?y():u&&u.key&&u.key(F)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
