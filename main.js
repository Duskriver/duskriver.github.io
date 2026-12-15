(()=>{var ef=Object.defineProperty;var tf=(n,e,t)=>e in n?ef(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var eh=(n,e,t)=>tf(n,typeof e!="symbol"?e+"":e,t);var Eh=0,Nl=1,Ah=2;var Fl=1,Ch=2,bn=3,Bn=0,kt=1,Tn=2,rn=0,yi=1,Bl=2,Ol=3,zl=4,Vo=5,Mn=100,Rh=101,Ih=102,Ph=103,Dh=104,Lh=200,Go=201,Uh=202,Nh=203,go=204,os=205,Fh=206,Bh=207,Oh=208,zh=209,kh=210,Hh=211,Vh=212,Gh=213,Wh=214,Wo=0,Xo=1,qo=2,Mi=3,Yo=4,Zo=5,Jo=6,$o=7,kl=0,Xh=1,qh=2,Hn=0,Yh=1,Zh=2,Jh=3,$h=4,Kh=5,jh=6,Qh=7;var Hl=300,Ii=301,Pi=302,Ko=303,jo=304,br=306,xo=1e3,ii=1001,_o=1002,zt=1003,eu=1004;var Tr=1005;var Gt=1006,Qo=1007;var on=1008;var wn=1009,Vl=1010,Gl=1011,Ms=1012,ea=1013,ai=1014,En=1015,Vn=1016,ta=1017,na=1018,Ss=1020,Wl=35902,Xl=35899,ql=1021,Yl=1022,an=1023,as=1026,bs=1027,Zl=1028,ia=1029,Jl=1030,sa=1031;var ra=1033,wr=33776,Er=33777,Ar=33778,Cr=33779,oa=35840,aa=35841,la=35842,ca=35843,ha=36196,ua=37492,da=37496,fa=37808,pa=37809,ma=37810,ga=37811,xa=37812,_a=37813,va=37814,ya=37815,Ma=37816,Sa=37817,ba=37818,Ta=37819,wa=37820,Ea=37821,Aa=36492,Ca=36494,Ra=36495,Ia=36283,Pa=36284,Da=36285,La=36286;var Ks=2300,vo=2301,po=2302,Tl=2400,wl=2401,El=2402;var tu=3200,nu=3201;var iu=0,su=1,Gn="",Jt="srgb",Si="srgb-linear",js="linear",Ke="srgb";var vi=7680;var Al=519,ru=512,ou=513,au=514,$l=515,lu=516,cu=517,hu=518,uu=519,Cl=35044;var Kl="300 es",gn=2e3,Qs=2001;var On=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],th=1234567,Ys=Math.PI/180,ls=180/Math.PI;function Di(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[i&255]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]).toLowerCase()}function He(n,e,t){return Math.max(e,Math.min(t,n))}function jl(n,e){return(n%e+e)%e}function nf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function sf(n,e,t){return n!==e?(t-n)/(e-n):0}function Zs(n,e,t){return(1-t)*n+t*e}function rf(n,e,t,i){return Zs(n,e,1-Math.exp(-t*i))}function of(n,e=1){return e-Math.abs(jl(n,e*2)-e)}function af(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function lf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function cf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function hf(n,e){return n+Math.random()*(e-n)}function uf(n){return n*(.5-Math.random())}function df(n){n!==void 0&&(th=n);let e=th+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ff(n){return n*Ys}function pf(n){return n*ls}function mf(n){return(n&n-1)===0&&n!==0}function gf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function xf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _f(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function is(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ot(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Rr={DEG2RAD:Ys,RAD2DEG:ls,generateUUID:Di,clamp:He,euclideanModulo:jl,mapLinear:nf,inverseLerp:sf,lerp:Zs,damp:rf,pingpong:of,smoothstep:af,smootherstep:lf,randInt:cf,randFloat:hf,randFloatSpread:uf,seededRandom:df,degToRad:ff,radToDeg:pf,isPowerOfTwo:mf,ceilPowerOfTwo:gf,floorPowerOfTwo:xf,setQuaternionFromProperEuler:_f,normalize:Ot,denormalize:is},oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*x,T=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let C=Math.sqrt(y),w=Math.atan2(C,p*T);m=Math.sin(m*w)/C,a=Math.sin(a*w)/C}let v=a*T;if(c=c*m+d*v,l=l*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return el.copy(this).projectOnVector(e),this.sub(el)}reflect(e){return this.sub(el.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},el=new U,nh=new zn,Ne=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],T=s[1],y=s[4],v=s[7],C=s[2],w=s[5],A=s[8];return r[0]=o*x+a*T+c*C,r[3]=o*m+a*y+c*w,r[6]=o*p+a*v+c*A,r[1]=l*x+h*T+u*C,r[4]=l*m+h*y+u*w,r[7]=l*p+h*v+u*A,r[2]=d*x+f*T+g*C,r[5]=d*m+f*y+g*w,r[8]=d*p+f*v+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(tl.makeScale(e,t)),this}rotate(e){return this.premultiply(tl.makeRotation(-e)),this}translate(e,t){return this.premultiply(tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tl=new Ne;function Ql(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function cs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function du(){let n=cs("canvas");return n.style.display="block",n}var ih={};function hs(n){n in ih||(ih[n]=!0,console.warn(n))}function fu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var sh=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rh=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vf(){let n={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ke&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ke&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gn?js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return hs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return hs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Si]:{primaries:e,whitePoint:i,transfer:js,toXYZ:sh,fromXYZ:rh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:i,transfer:Ke,toXYZ:sh,fromXYZ:rh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),n}var qe=vf();function Fn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ss(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wi,yo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Wi===void 0&&(Wi=cs("canvas")),Wi.width=e.width,Wi.height=e.height;let s=Wi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Wi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fn(t[i]/255)*255):t[i]=Fn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yf=0,us=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nl(s[o].image)):r.push(nl(s[o]))}else r=nl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function nl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mf=0,il=new U,Rt=class n extends On{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ii,s=ii,r=Gt,o=on,a=an,c=wn,l=n.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Di(),this.name="",this.source=new us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(il).x}get height(){return this.source.getSize(il).y}get depth(){return this.source.getSize(il).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xo:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case _o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xo:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case _o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=Hl;Rt.DEFAULT_ANISOTROPY=1;var dt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(f+1)/2,C=(p+1)/2,w=(h+d)/4,A=(u+x)/4,D=(g+m)/4;return y>v&&y>C?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=w/i,r=A/i):v>C?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=D/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=A/r,s=D/r),this.set(i,s,r,t),this}let T=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-x)/T,this.z=(d-h)/T,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mo=class extends On{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Rt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new us(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ut=class extends Mo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},er=class extends Rt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var So=class extends Rt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fn):fn.fromBufferAttribute(r,o),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qr.copy(i.boundingBox)),qr.applyMatrix4(e.matrixWorld),this.union(qr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vs),Yr.subVectors(this.max,Vs),Xi.subVectors(e.a,Vs),qi.subVectors(e.b,Vs),Yi.subVectors(e.c,Vs),$n.subVectors(qi,Xi),Kn.subVectors(Yi,qi),mi.subVectors(Xi,Yi);let t=[0,-$n.z,$n.y,0,-Kn.z,Kn.y,0,-mi.z,mi.y,$n.z,0,-$n.x,Kn.z,0,-Kn.x,mi.z,0,-mi.x,-$n.y,$n.x,0,-Kn.y,Kn.x,0,-mi.y,mi.x,0];return!sl(t,Xi,qi,Yi,Yr)||(t=[1,0,0,0,1,0,0,0,1],!sl(t,Xi,qi,Yi,Yr))?!1:(Zr.crossVectors($n,Kn),t=[Zr.x,Zr.y,Zr.z],sl(t,Xi,qi,Yi,Yr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pn=[new U,new U,new U,new U,new U,new U,new U,new U],fn=new U,qr=new si,Xi=new U,qi=new U,Yi=new U,$n=new U,Kn=new U,mi=new U,Vs=new U,Yr=new U,Zr=new U,gi=new U;function sl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){gi.fromArray(n,r);let a=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),c=e.dot(gi),l=t.dot(gi),h=i.dot(gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Sf=new si,Gs=new U,rl=new U,ds=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Sf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);let t=Gs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Gs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(rl)),this.expandByPoint(Gs.copy(e.center).sub(rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dn=new U,ol=new U,Jr=new U,jn=new U,al=new U,$r=new U,ll=new U,tr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dn.copy(this.origin).addScaledVector(this.direction,t),Dn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ol.copy(e).add(t).multiplyScalar(.5),Jr.copy(t).sub(e).normalize(),jn.copy(this.origin).sub(ol);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Jr),a=jn.dot(this.direction),c=-jn.dot(Jr),l=jn.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ol).addScaledVector(Jr,d),f}intersectSphere(e,t){Dn.subVectors(e.center,this.origin);let i=Dn.dot(this.direction),s=Dn.dot(Dn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Dn)!==null}intersectTriangle(e,t,i,s,r){al.subVectors(t,e),$r.subVectors(i,e),ll.crossVectors(al,$r);let o=this.direction.dot(ll),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,e);let c=a*this.direction.dot($r.crossVectors(jn,$r));if(c<0)return null;let l=a*this.direction.dot(al.cross(jn));if(l<0||c+l>o)return null;let h=-a*jn.dot(ll);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,d,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,d,f,g,x,m)}set(e,t,i,s,r,o,a,c,l,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Zi.setFromMatrixColumn(e,0).length(),r=1/Zi.setFromMatrixColumn(e,1).length(),o=1/Zi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bf,e,Tf)}lookAt(e,t,i){let s=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),Qn.crossVectors(i,Yt),Qn.lengthSq()===0&&(Math.abs(i.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),Qn.crossVectors(i,Yt)),Qn.normalize(),Kr.crossVectors(Yt,Qn),s[0]=Qn.x,s[4]=Kr.x,s[8]=Yt.x,s[1]=Qn.y,s[5]=Kr.y,s[9]=Yt.y,s[2]=Qn.z,s[6]=Kr.z,s[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],T=i[3],y=i[7],v=i[11],C=i[15],w=s[0],A=s[4],D=s[8],b=s[12],S=s[1],I=s[5],N=s[9],z=s[13],H=s[2],X=s[6],P=s[10],W=s[14],O=s[3],J=s[7],Q=s[11],he=s[15];return r[0]=o*w+a*S+c*H+l*O,r[4]=o*A+a*I+c*X+l*J,r[8]=o*D+a*N+c*P+l*Q,r[12]=o*b+a*z+c*W+l*he,r[1]=h*w+u*S+d*H+f*O,r[5]=h*A+u*I+d*X+f*J,r[9]=h*D+u*N+d*P+f*Q,r[13]=h*b+u*z+d*W+f*he,r[2]=g*w+x*S+m*H+p*O,r[6]=g*A+x*I+m*X+p*J,r[10]=g*D+x*N+m*P+p*Q,r[14]=g*b+x*z+m*W+p*he,r[3]=T*w+y*S+v*H+C*O,r[7]=T*A+y*I+v*X+C*J,r[11]=T*D+y*N+v*P+C*Q,r[15]=T*b+y*z+v*W+C*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*f-i*c*f)+x*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+i*o*f+r*a*h-i*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],T=u*m*l-x*d*l+x*c*f-a*m*f-u*c*p+a*d*p,y=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,v=h*x*l-g*u*l+g*a*f-o*x*f-h*a*p+o*u*p,C=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,w=t*T+i*y+s*v+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=T*A,e[1]=(x*d*r-u*m*r-x*s*f+i*m*f+u*s*p-i*d*p)*A,e[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*p+i*c*p)*A,e[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*f-i*c*f)*A,e[4]=y*A,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*A,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*A,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*A,e[8]=v*A,e[9]=(g*u*r-h*x*r-g*i*f+t*x*f+h*i*p-t*u*p)*A,e[10]=(o*x*r-g*a*r+g*i*l-t*x*l-o*i*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*f-t*a*f)*A,e[12]=C*A,e[13]=(h*x*s-g*u*s+g*i*d-t*x*d-h*i*m+t*u*m)*A,e[14]=(g*a*s-o*x*s-g*i*c+t*x*c+o*i*m-t*a*m)*A,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*d+t*a*d)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,T=c*l,y=c*h,v=c*u,C=i.x,w=i.y,A=i.z;return s[0]=(1-(x+p))*C,s[1]=(f+v)*C,s[2]=(g-y)*C,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(d+p))*w,s[6]=(m+T)*w,s[7]=0,s[8]=(g+y)*A,s[9]=(m-T)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Zi.set(s[0],s[1],s[2]).length(),o=Zi.set(s[4],s[5],s[6]).length(),a=Zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],pn.copy(this);let l=1/r,h=1/o,u=1/a;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,t.setFromRotationMatrix(pn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=gn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===gn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Qs)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=gn,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===gn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Qs)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Zi=new U,pn=new pt,bf=new U(0,0,0),Tf=new U(1,1,1),Qn=new U,Kr=new U,Yt=new U,oh=new pt,ah=new zn,Sn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return oh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ah.setFromEuler(this),this.setFromQuaternion(ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var fs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wf=0,lh=new U,Ji=new zn,Ln=new pt,jr=new U,Ws=new U,Ef=new U,Af=new zn,ch=new U(1,0,0),hh=new U(0,1,0),uh=new U(0,0,1),dh={type:"added"},Cf={type:"removed"},$i={type:"childadded",child:null},cl={type:"childremoved",child:null},nn=class n extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new Sn,i=new zn,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new Ne}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.premultiply(Ji),this}rotateX(e){return this.rotateOnAxis(ch,e)}rotateY(e){return this.rotateOnAxis(hh,e)}rotateZ(e){return this.rotateOnAxis(uh,e)}translateOnAxis(e,t){return lh.copy(e).applyQuaternion(this.quaternion),this.position.add(lh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ch,e)}translateY(e){return this.translateOnAxis(hh,e)}translateZ(e){return this.translateOnAxis(uh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?jr.copy(e):jr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(Ws,jr,this.up):Ln.lookAt(jr,Ws,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(Ln),this.quaternion.premultiply(Ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dh),$i.child=e,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cf),cl.child=e,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dh),$i.child=e,this.dispatchEvent($i),$i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,e,Ef),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,Af,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};nn.DEFAULT_UP=new U(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=new U,Un=new U,hl=new U,Nn=new U,Ki=new U,ji=new U,fh=new U,ul=new U,dl=new U,fl=new U,pl=new dt,ml=new dt,gl=new dt,ni=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),mn.subVectors(e,t),s.cross(mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){mn.subVectors(s,t),Un.subVectors(i,t),hl.subVectors(e,t);let o=mn.dot(mn),a=mn.dot(Un),c=mn.dot(hl),l=Un.dot(Un),h=Un.dot(hl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Nn.x),c.addScaledVector(o,Nn.y),c.addScaledVector(a,Nn.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return pl.setScalar(0),ml.setScalar(0),gl.setScalar(0),pl.fromBufferAttribute(e,t),ml.fromBufferAttribute(e,i),gl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(pl,r.x),o.addScaledVector(ml,r.y),o.addScaledVector(gl,r.z),o}static isFrontFacing(e,t,i,s){return mn.subVectors(i,t),Un.subVectors(e,t),mn.cross(Un).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),mn.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ki.subVectors(s,i),ji.subVectors(r,i),ul.subVectors(e,i);let c=Ki.dot(ul),l=ji.dot(ul);if(c<=0&&l<=0)return t.copy(i);dl.subVectors(e,s);let h=Ki.dot(dl),u=ji.dot(dl);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Ki,o);fl.subVectors(e,r);let f=Ki.dot(fl),g=ji.dot(fl);if(g>=0&&f<=g)return t.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(ji,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return fh.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(fh,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(i).addScaledVector(Ki,o).addScaledVector(ji,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function xl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,qe.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=qe.workingColorSpace){if(e=jl(e,1),t=He(t,0,1),i=He(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=xl(o,r,e+1/3),this.g=xl(o,r,e),this.b=xl(o,r,e-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let i=pu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return qe.workingToColorSpace(Lt.copy(this),e),Math.round(He(Lt.r*255,0,255))*65536+Math.round(He(Lt.g*255,0,255))*256+Math.round(He(Lt.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Lt.copy(this),t);let i=Lt.r,s=Lt.g,r=Lt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=Jt){qe.workingToColorSpace(Lt.copy(this),e);let t=Lt.r,i=Lt.g,s=Lt.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(Qr);let i=Zs(ei.h,Qr.h,t),s=Zs(ei.s,Qr.s,t),r=Zs(ei.l,Qr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lt=new Ye;Ye.NAMES=pu;var Rf=0,bi=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=yi,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=go,this.blendDst=os,this.blendEquation=Mn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yi&&(i.blending=this.blending),this.side!==Bn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==go&&(i.blendSrc=this.blendSrc),this.blendDst!==os&&(i.blendDst=this.blendDst),this.blendEquation!==Mn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Mi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Al&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ti=class extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var xt=new U,eo=new oe,If=0,_t=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:If++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Cl,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=is(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ot(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=is(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=is(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=is(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=is(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),i=Ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),i=Ot(i,this.array),s=Ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),i=Ot(i,this.array),s=Ot(s,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cl&&(e.usage=this.usage),e}};var nr=class extends _t{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ir=class extends _t{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var at=class extends _t{constructor(e,t,i){super(new Float32Array(e),t,i)}},Pf=0,tn=new pt,_l=new nn,Qi=new U,Zt=new si,Xs=new si,At=new U,Nt=class n extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ql(e)?ir:nr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ne().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,i){return tn.makeTranslation(e,t,i),this.applyMatrix4(tn),this}scale(e,t,i){return tn.makeScale(e,t,i),this.applyMatrix4(tn),this}lookAt(e){return _l.lookAt(e),_l.updateMatrix(),this.applyMatrix4(_l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Zt.setFromBufferAttribute(r),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Xs.setFromBufferAttribute(a),this.morphTargetsRelative?(At.addVectors(Zt.min,Xs.min),Zt.expandByPoint(At),At.addVectors(Zt.max,Xs.max),Zt.expandByPoint(At)):(Zt.expandByPoint(Xs.min),Zt.expandByPoint(Xs.max))}Zt.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)At.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(At));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)At.fromBufferAttribute(a,l),c&&(Qi.fromBufferAttribute(e,l),At.add(Qi)),s=Math.max(s,i.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<i.count;D++)a[D]=new U,c[D]=new U;let l=new U,h=new U,u=new U,d=new oe,f=new oe,g=new oe,x=new U,m=new U;function p(D,b,S){l.fromBufferAttribute(i,D),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[D].add(x),a[b].add(x),a[S].add(x),c[D].add(m),c[b].add(m),c[S].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,b=T.length;D<b;++D){let S=T[D],I=S.start,N=S.count;for(let z=I,H=I+N;z<H;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let y=new U,v=new U,C=new U,w=new U;function A(D){C.fromBufferAttribute(s,D),w.copy(C);let b=a[D];y.copy(b),y.sub(C.multiplyScalar(C.dot(b))).normalize(),v.crossVectors(w,b);let I=v.dot(c[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,I)}for(let D=0,b=T.length;D<b;++D){let S=T[D],I=S.start,N=S.count;for(let z=I,H=I+N;z<H;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new _t(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ph=new pt,xi=new tr,to=new ds,mh=new U,no=new U,io=new U,so=new U,vl=new U,ro=new U,gh=new U,oo=new U,Je=class extends nn{constructor(e=new Nt,t=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ro.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(vl.fromBufferAttribute(u,e),o?ro.addScaledVector(vl,h):ro.addScaledVector(vl.sub(t),h))}t.add(ro)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),to.copy(i.boundingSphere),to.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(to.containsPoint(xi.origin)===!1&&(xi.intersectSphere(to,mh)===null||xi.origin.distanceToSquared(mh)>(e.far-e.near)**2))&&(ph.copy(r).invert(),xi.copy(e.ray).applyMatrix4(ph),!(i.boundingBox!==null&&xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],T=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=T,C=y;v<C;v+=3){let w=a.getX(v),A=a.getX(v+1),D=a.getX(v+2);s=ao(this,p,e,i,l,h,u,w,A,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let T=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=ao(this,o,e,i,l,h,u,T,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],T=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=T,C=y;v<C;v+=3){let w=v,A=v+1,D=v+2;s=ao(this,p,e,i,l,h,u,w,A,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let T=m,y=m+1,v=m+2;s=ao(this,o,e,i,l,h,u,T,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Df(n,e,t,i,s,r,o,a){let c;if(e.side===kt?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Bn,a),c===null)return null;oo.copy(a),oo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(oo);return l<t.near||l>t.far?null:{distance:l,point:oo.clone(),object:n}}function ao(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,no),n.getVertexPosition(c,io),n.getVertexPosition(l,so);let h=Df(n,e,t,i,no,io,so,gh);if(h){let u=new U;ni.getBarycoord(gh,no,io,so,u),s&&(h.uv=ni.getInterpolatedAttribute(s,a,c,l,u,new oe)),r&&(h.uv1=ni.getInterpolatedAttribute(r,a,c,l,u,new oe)),o&&(h.normal=ni.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new U,materialIndex:0};ni.getNormal(no,io,so,d.normal),h.face=d,h.barycoord=u}return h}var sn=class n extends Nt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function g(x,m,p,T,y,v,C,w,A,D,b){let S=v/A,I=C/D,N=v/2,z=C/2,H=w/2,X=A+1,P=D+1,W=0,O=0,J=new U;for(let Q=0;Q<P;Q++){let he=Q*I-z;for(let Me=0;Me<X;Me++){let Be=Me*S-N;J[x]=Be*T,J[m]=he*y,J[p]=H,l.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[p]=w>0?1:-1,h.push(J.x,J.y,J.z),u.push(Me/A),u.push(1-Q/D),W+=1}}for(let Q=0;Q<D;Q++)for(let he=0;he<A;he++){let Me=d+he+X*Q,Be=d+he+X*(Q+1),Xe=d+(he+1)+X*(Q+1),Ve=d+(he+1)+X*Q;c.push(Me,Be,Ve),c.push(Be,Xe,Ve),O+=6}a.addGroup(f,O,b),f+=O,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Li(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Ft(n){let e={};for(let t=0;t<n.length;t++){let i=Li(n[t]);for(let s in i)e[s]=i[s]}return e}function Lf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ec(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var mu={clone:Li,merge:Ft},Uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,st=class extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uf,this.fragmentShader=Nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Li(e.uniforms),this.uniformsGroups=Lf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},kn=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ti=new U,xh=new oe,_h=new oe,Ct=class extends kn{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ys*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(Ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,xh,_h),t.subVectors(_h,xh)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ys*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},es=-90,ts=1,bo=class extends nn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ct(es,ts,e,t);s.layers=this.layers,this.add(s);let r=new Ct(es,ts,e,t);r.layers=this.layers,this.add(r);let o=new Ct(es,ts,e,t);o.layers=this.layers,this.add(o);let a=new Ct(es,ts,e,t);a.layers=this.layers,this.add(a);let c=new Ct(es,ts,e,t);c.layers=this.layers,this.add(c);let l=new Ct(es,ts,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===gn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},sr=class extends Rt{constructor(e=[],t=Ii,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},To=class extends Ut{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new sr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sn(5,5,5),r=new st({name:"CubemapFromEquirect",uniforms:Li(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kt,blending:rn});r.uniforms.tEquirect.value=t;let o=new Je(s,r),a=t.minFilter;return t.minFilter===on&&(t.minFilter=Gt),new bo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},$t=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ff={type:"move"},ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ff)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new $t;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var xn=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ms=class extends _t{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var yl=new U,Bf=new U,Of=new Ne,yn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=yl.subVectors(i,t).cross(Bf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(yl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Of.getNormalMatrix(e),s=this.coplanarPoint(yl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_i=new ds,zf=new oe(.5,.5),lo=new U,rr=class{constructor(e=new yn,t=new yn,i=new yn,s=new yn,r=new yn,o=new yn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=gn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],T=r[12],y=r[13],v=r[14],C=r[15];if(s[0].setComponents(l-o,f-h,p-g,C-T).normalize(),s[1].setComponents(l+o,f+h,p+g,C+T).normalize(),s[2].setComponents(l+a,f+u,p+x,C+y).normalize(),s[3].setComponents(l-a,f-u,p-x,C-y).normalize(),i)s[4].setComponents(c,d,m,v).normalize(),s[5].setComponents(l-c,f-d,p-m,C-v).normalize();else if(s[4].setComponents(l-c,f-d,p-m,C-v).normalize(),t===gn)s[5].setComponents(l+c,f+d,p+m,C+v).normalize();else if(t===Qs)s[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){_i.center.set(0,0,0);let t=zf.distanceTo(e.center);return _i.radius=.7071067811865476+t,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(lo.x=s.normal.x>0?e.max.x:e.min.x,lo.y=s.normal.y>0?e.max.y:e.min.y,lo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(lo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var wi=class extends Rt{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ei=class extends Rt{constructor(e,t,i=ai,s,r,o,a=zt,c=zt,l,h=as,u=1){if(h!==as&&h!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new us(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},or=class extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ar=class n extends Nt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;T(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function T(){let v=new U,C=new U,w=0,A=(t-e)/i;for(let D=0;D<=r;D++){let b=[],S=D/r,I=S*(t-e)+e;for(let N=0;N<=s;N++){let z=N/s,H=z*c+a,X=Math.sin(H),P=Math.cos(H);C.x=I*X,C.y=-S*i+m,C.z=I*P,u.push(C.x,C.y,C.z),v.set(X,A,P).normalize(),d.push(v.x,v.y,v.z),f.push(z,1-S),b.push(g++)}x.push(b)}for(let D=0;D<s;D++)for(let b=0;b<r;b++){let S=x[b][D],I=x[b+1][D],N=x[b+1][D+1],z=x[b][D+1];(e>0||b!==0)&&(h.push(S,I,z),w+=3),(t>0||b!==r-1)&&(h.push(I,N,z),w+=3)}l.addGroup(p,w,0),p+=w}function y(v){let C=g,w=new oe,A=new U,D=0,b=v===!0?e:t,S=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;let I=g;for(let N=0;N<=s;N++){let H=N/s*c+a,X=Math.cos(H),P=Math.sin(H);A.x=b*P,A.y=m*S,A.z=b*X,u.push(A.x,A.y,A.z),d.push(0,S,0),w.x=X*.5+.5,w.y=P*.5*S+.5,f.push(w.x,w.y),g++}for(let N=0;N<s;N++){let z=C+N,H=I+N;v===!0?h.push(H,H+1,z):h.push(H+1,H,z),D+=3}l.addGroup(p,D,v===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Kt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new oe:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,s=[],r=[],o=[],a=new U,c=new pt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(He(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(He(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},gs=class extends Kt{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new oe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wo=class extends gs{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tc(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var co=new U,Ml=new tc,Sl=new tc,bl=new tc,xs=class extends Kt{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(co.subVectors(s[0],s[1]).add(s[0]),l=co);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(co.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=co),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ml.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),Sl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),bl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ml.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Sl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),bl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Ml.calc(c),Sl.calc(c),bl.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vh(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function kf(n,e){let t=1-n;return t*t*e}function Hf(n,e){return 2*(1-n)*n*e}function Vf(n,e){return n*n*e}function Js(n,e,t,i){return kf(n,e)+Hf(n,t)+Vf(n,i)}function Gf(n,e){let t=1-n;return t*t*t*e}function Wf(n,e){let t=1-n;return 3*t*t*n*e}function Xf(n,e){return 3*(1-n)*n*n*e}function qf(n,e){return n*n*n*e}function $s(n,e,t,i,s){return Gf(n,e)+Wf(n,t)+Xf(n,i)+qf(n,s)}var lr=class extends Kt{constructor(e=new oe,t=new oe,i=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new oe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set($s(e,s.x,r.x,o.x,a.x),$s(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eo=class extends Kt{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set($s(e,s.x,r.x,o.x,a.x),$s(e,s.y,r.y,o.y,a.y),$s(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cr=class extends Kt{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ao=class extends Kt{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hr=class extends Kt{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Js(e,s.x,r.x,o.x),Js(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ur=class extends Kt{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Js(e,s.x,r.x,o.x),Js(e,s.y,r.y,o.y),Js(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dr=class extends Kt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(vh(a,c.x,l.x,h.x,u.x),vh(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},Rl=Object.freeze({__proto__:null,ArcCurve:wo,CatmullRomCurve3:xs,CubicBezierCurve:lr,CubicBezierCurve3:Eo,EllipseCurve:gs,LineCurve:cr,LineCurve3:Ao,QuadraticBezierCurve:hr,QuadraticBezierCurve3:ur,SplineCurve:dr}),Co=class extends Kt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Rl[s.type]().fromJSON(s))}return this}},Ai=class extends Co{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new cr(this.currentPoint.clone(),new oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new hr(this.currentPoint.clone(),new oe(e,t),new oe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new lr(this.currentPoint.clone(),new oe(e,t),new oe(i,s),new oe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new dr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new gs(e,t,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_s=class extends Ai{constructor(e){super(e),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ai().fromJSON(s))}return this}};function Yf(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=gu(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=jf(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=n[d],g=n[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return fr(r,o,t,a,c,l,0),o}function gu(n,e,t,i,s){let r;if(s===cp(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=yh(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=yh(o/i|0,n[o],n[o+1],r);return r&&vs(r,r.next)&&(mr(r),r=r.next),r}function Ci(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(vs(t,t.next)||ht(t.prev,t,t.next)===0)){if(mr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function fr(n,e,t,i,s,r,o){if(!n)return;!o&&r&&ip(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Jf(n,i,s,r):Zf(n)){e.push(c.i,n.i,l.i),mr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=$f(Ci(n),e),fr(n,e,t,i,s,r,2)):o===2&&Kf(n,e,t,i,s,r):fr(Ci(n),e,t,i,s,r,1);break}}}function Zf(n){let e=n.prev,t=n,i=n.next;if(ht(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&qs(s,a,r,c,o,l,g.x,g.y)&&ht(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Jf(n,e,t,i){let s=n.prev,r=n,o=n.next;if(ht(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),g=Math.min(h,u,d),x=Math.max(a,c,l),m=Math.max(h,u,d),p=Il(f,g,e,t,i),T=Il(x,m,e,t,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=p&&v&&v.z<=T;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&qs(a,h,c,u,l,d,y.x,y.y)&&ht(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&qs(a,h,c,u,l,d,v.x,v.y)&&ht(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&qs(a,h,c,u,l,d,y.x,y.y)&&ht(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=T;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&qs(a,h,c,u,l,d,v.x,v.y)&&ht(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function $f(n,e){let t=n;do{let i=t.prev,s=t.next.next;!vs(i,s)&&_u(i,t,t.next,s)&&pr(i,s)&&pr(s,i)&&(e.push(i.i,t.i,s.i),mr(t),mr(t.next),t=n=s),t=t.next}while(t!==n);return Ci(t)}function Kf(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&op(o,a)){let c=vu(o,a);o=Ci(o,o.next),c=Ci(c,c.next),fr(o,e,t,i,s,r,0),fr(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function jf(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=gu(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(rp(l))}s.sort(Qf);for(let r=0;r<s.length;r++)t=ep(s[r],t);return t}function Qf(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function ep(n,e){let t=tp(n,e);if(!t)return e;let i=vu(t,n);return Ci(i,i.next),Ci(t,t.next)}function tp(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(vs(n,t))return t;do{if(vs(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&xu(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);pr(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&np(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function np(n,e){return ht(n.prev,n,e.prev)<0&&ht(e.next,n,n.next)<0}function ip(n,e,t,i){let s=n;do s.z===0&&(s.z=Il(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,sp(s)}function sp(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Il(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function rp(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function xu(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function qs(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&xu(n,e,t,i,s,r,o,a)}function op(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!ap(n,e)&&(pr(n,e)&&pr(e,n)&&lp(n,e)&&(ht(n.prev,n,e.prev)||ht(n,e.prev,e))||vs(n,e)&&ht(n.prev,n,n.next)>0&&ht(e.prev,e,e.next)>0)}function ht(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function vs(n,e){return n.x===e.x&&n.y===e.y}function _u(n,e,t,i){let s=uo(ht(n,e,t)),r=uo(ht(n,e,i)),o=uo(ht(t,i,n)),a=uo(ht(t,i,e));return!!(s!==r&&o!==a||s===0&&ho(n,t,e)||r===0&&ho(n,i,e)||o===0&&ho(t,n,i)||a===0&&ho(t,e,i))}function ho(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function uo(n){return n>0?1:n<0?-1:0}function ap(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&_u(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function pr(n,e){return ht(n.prev,n,n.next)<0?ht(n,e,n.next)>=0&&ht(n,n.prev,e)>=0:ht(n,e,n.prev)<0||ht(n,n.next,e)<0}function lp(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function vu(n,e){let t=Pl(n.i,n.x,n.y),i=Pl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function yh(n,e,t,i){let s=Pl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function mr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Pl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cp(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Dl=class{static triangulate(e,t,i=2){return Yf(e,t,i)}},rs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Mh(e),Sh(i,e);let o=e.length;t.forEach(Mh);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Sh(i,t[c]);let a=Dl.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Mh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Sh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Mt=class n extends Nt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let T=p*d-o;for(let y=0;y<l;y++){let v=y*u-r;g.push(v,-T,0),x.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let T=0;T<a;T++){let y=T+l*p,v=T+l*(p+1),C=T+1+l*(p+1),w=T+1+l*p;f.push(y,v,w),f.push(v,C,w)}this.setIndex(f),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var gr=class n extends Nt{constructor(e=new _s([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(r,3)),this.setAttribute("uv",new at(o,2));function l(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;rs.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let T=g[m];rs.isClockWise(T)===!0&&(g[m]=T.reverse())}let x=rs.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let T=g[m];f=f.concat(T)}for(let m=0,p=f.length;m<p;m++){let T=f[m];s.push(T.x,T.y,0),r.push(0,0,1),o.push(T.x,T.y)}for(let m=0,p=x.length;m<p;m++){let T=x[m],y=T[0]+u,v=T[1]+u,C=T[2]+u;i.push(y,v,C),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return hp(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function hp(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var xr=class n extends Nt{constructor(e=new ur(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,c=new U,l=new oe,h=new U,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),T(),p()}function m(y){h=e.getPointAt(y/t,h);let v=o.normals[y],C=o.binormals[y];for(let w=0;w<=s;w++){let A=w/s*Math.PI*2,D=Math.sin(A),b=-Math.cos(A);c.x=b*v.x+D*C.x,c.y=b*v.y+D*C.y,c.z=b*v.z+D*C.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let v=1;v<=s;v++){let C=(s+1)*(y-1)+(v-1),w=(s+1)*y+(v-1),A=(s+1)*y+v,D=(s+1)*(y-1)+v;g.push(C,w,D),g.push(w,A,D)}}function T(){for(let y=0;y<=t;y++)for(let v=0;v<=s;v++)l.x=y/t,l.y=v/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Rl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ro=class extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Io=class extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function up(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ri=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Po=class extends Ri{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tl,endingEnd:Tl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wl:r=e,a=2*t-i;break;case El:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case wl:o=e,c=2*i-t;break;case El:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,T=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+T*o[l+C]+y*o[c+C]+v*o[u+C];return r}},Do=class extends Ri{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Lo=class extends Ri{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jt=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fo(t,this.TimeBufferType),this.values=fo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:fo(e.times,Array),values:fo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Po(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ks:t=this.InterpolantFactoryMethodDiscrete;break;case vo:t=this.InterpolantFactoryMethodLinear;break;case po:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return po}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&up(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===po,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};jt.prototype.ValueTypeName="";jt.prototype.TimeBufferType=Float32Array;jt.prototype.ValueBufferType=Float32Array;jt.prototype.DefaultInterpolation=vo;var ri=class extends jt{constructor(e,t,i){super(e,t,i)}};ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=Ks;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends jt{constructor(e,t,i,s){super(e,t,i,s)}};Uo.prototype.ValueTypeName="color";var No=class extends jt{constructor(e,t,i,s){super(e,t,i,s)}};No.prototype.ValueTypeName="number";var Fo=class extends Ri{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)zn.slerpFlat(r,0,o,l-a,o,l,c);return r}},_r=class extends jt{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}};_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends jt{constructor(e,t,i){super(e,t,i)}};oi.prototype.ValueTypeName="string";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=Ks;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends jt{constructor(e,t,i,s){super(e,t,i,s)}};Bo.prototype.ValueTypeName="vector";var mo={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Oo=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},yu=new Oo,ys=class{constructor(e){this.manager=e!==void 0?e:yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ys.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns=new WeakMap,zo=class extends ys{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=mo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=ns.get(o);u===void 0&&(u=[],ns.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=cs("img");function c(){h(),t&&t(this);let u=ns.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}ns.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),mo.remove(`image:${e}`);let d=ns.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}ns.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),mo.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var vr=class extends ys{constructor(e){super(e)}load(e,t,i,s){let r=new Rt,o=new zo(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var ko=class extends kn{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var yr=class extends Nt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ho=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var nc="\\[\\]\\.:\\/",dp=new RegExp("["+nc+"]","g"),ic="[^"+nc+"]",fp="[^"+nc.replace("\\.","")+"]",pp=/((?:WC+[\/:])*)/.source.replace("WC",ic),mp=/(WCOD+)?/.source.replace("WCOD",fp),gp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ic),xp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ic),_p=new RegExp("^"+pp+mp+gp+xp+"$"),vp=["material","materials","bones","map"],Ll=class{constructor(e,t,i){let s=i||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ot=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dp,"")}static parseTrackName(e){let t=_p.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);vp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=Ll;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F_=new Float32Array(1);var bh=new pt,Mr=class{constructor(e,t,i=0,s=1/0){this.ray=new tr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new fs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bh),this}intersectObject(e,t=!0,i=[]){return Ul(e,this,i,t),i.sort(Th),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ul(e[s],this,i,t);return i.sort(Th),i}};function Th(n,e){return n.distance-e.distance}function Ul(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Ul(r[o],e,t,!0)}}var wh=new oe,Sr=class{constructor(e=new oe(1/0,1/0),t=new oe(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=wh.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wh).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};function sc(n,e,t,i){let s=yp(i);switch(t){case ql:return n*e;case Zl:return n*e/s.components*s.byteLength;case ia:return n*e/s.components*s.byteLength;case Jl:return n*e*2/s.components*s.byteLength;case sa:return n*e*2/s.components*s.byteLength;case Yl:return n*e*3/s.components*s.byteLength;case an:return n*e*4/s.components*s.byteLength;case ra:return n*e*4/s.components*s.byteLength;case wr:case Er:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ar:case Cr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case aa:case ca:return Math.max(n,16)*Math.max(e,8)/4;case oa:case la:return Math.max(n,8)*Math.max(e,8)/2;case ha:case ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ma:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ga:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case _a:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case va:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ya:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ma:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ba:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ta:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case wa:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ea:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Aa:case Ca:case Ra:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ia:case Pa:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Da:case La:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yp(n){switch(n){case wn:case Vl:return{byteLength:1,components:1};case Ms:case Gl:case Vn:return{byteLength:2,components:1};case ta:case na:return{byteLength:2,components:4};case ai:case ea:case En:return{byteLength:4,components:1};case Wl:case Xl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Wu(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Ap(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rp=`#ifdef USE_ALPHAHASH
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
#endif`,Ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Up=`#ifdef USE_AOMAP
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
#endif`,Np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fp=`#ifdef USE_BATCHING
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
#endif`,Bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hp=`#ifdef USE_IRIDESCENCE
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
#endif`,Vp=`#ifdef USE_BUMPMAP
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kp=`#define PI 3.141592653589793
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
} // validated`,jp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qp=`vec3 transformedNormal = objectNormal;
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
#endif`,em=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",rm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mm=`#ifdef USE_GRADIENTMAP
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
}`,gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vm=`uniform bool receiveShadow;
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
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,Mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wm=`PhysicalMaterial material;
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
#endif`,Em=`struct PhysicalMaterial {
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
}`,Am=`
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
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bm=`#if defined( USE_POINTS_UV )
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
#endif`,Om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`#ifdef USE_MORPHTARGETS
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
#endif`,Wm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$m=`#ifdef USE_NORMALMAP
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
#endif`,Km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d0=`float getShadowMask() {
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
}`,f0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,x0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C0=`uniform sampler2D t2D;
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`#include <common>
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
}`,U0=`#if DEPTH_PACKING == 3200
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
}`,N0=`#define DISTANCE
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
}`,F0=`#define DISTANCE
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`uniform float scale;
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
}`,k0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,V0=`uniform vec3 diffuse;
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
}`,G0=`#define LAMBERT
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
}`,W0=`#define LAMBERT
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
}`,X0=`#define MATCAP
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
}`,q0=`#define MATCAP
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
}`,Y0=`#define NORMAL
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
}`,Z0=`#define NORMAL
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
}`,J0=`#define PHONG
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
}`,$0=`#define PHONG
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
}`,K0=`#define STANDARD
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
}`,j0=`#define STANDARD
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
}`,Q0=`#define TOON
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
}`,eg=`#define TOON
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
}`,tg=`uniform float size;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 color;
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
}`,rg=`uniform float rotation;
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
}`,og=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:Cp,alphahash_pars_fragment:Rp,alphamap_fragment:Ip,alphamap_pars_fragment:Pp,alphatest_fragment:Dp,alphatest_pars_fragment:Lp,aomap_fragment:Up,aomap_pars_fragment:Np,batching_pars_vertex:Fp,batching_vertex:Bp,begin_vertex:Op,beginnormal_vertex:zp,bsdfs:kp,iridescence_fragment:Hp,bumpmap_pars_fragment:Vp,clipping_planes_fragment:Gp,clipping_planes_pars_fragment:Wp,clipping_planes_pars_vertex:Xp,clipping_planes_vertex:qp,color_fragment:Yp,color_pars_fragment:Zp,color_pars_vertex:Jp,color_vertex:$p,common:Kp,cube_uv_reflection_fragment:jp,defaultnormal_vertex:Qp,displacementmap_pars_vertex:em,displacementmap_vertex:tm,emissivemap_fragment:nm,emissivemap_pars_fragment:im,colorspace_fragment:sm,colorspace_pars_fragment:rm,envmap_fragment:om,envmap_common_pars_fragment:am,envmap_pars_fragment:lm,envmap_pars_vertex:cm,envmap_physical_pars_fragment:ym,envmap_vertex:hm,fog_vertex:um,fog_pars_vertex:dm,fog_fragment:fm,fog_pars_fragment:pm,gradientmap_pars_fragment:mm,lightmap_pars_fragment:gm,lights_lambert_fragment:xm,lights_lambert_pars_fragment:_m,lights_pars_begin:vm,lights_toon_fragment:Mm,lights_toon_pars_fragment:Sm,lights_phong_fragment:bm,lights_phong_pars_fragment:Tm,lights_physical_fragment:wm,lights_physical_pars_fragment:Em,lights_fragment_begin:Am,lights_fragment_maps:Cm,lights_fragment_end:Rm,logdepthbuf_fragment:Im,logdepthbuf_pars_fragment:Pm,logdepthbuf_pars_vertex:Dm,logdepthbuf_vertex:Lm,map_fragment:Um,map_pars_fragment:Nm,map_particle_fragment:Fm,map_particle_pars_fragment:Bm,metalnessmap_fragment:Om,metalnessmap_pars_fragment:zm,morphinstance_vertex:km,morphcolor_vertex:Hm,morphnormal_vertex:Vm,morphtarget_pars_vertex:Gm,morphtarget_vertex:Wm,normal_fragment_begin:Xm,normal_fragment_maps:qm,normal_pars_fragment:Ym,normal_pars_vertex:Zm,normal_vertex:Jm,normalmap_pars_fragment:$m,clearcoat_normal_fragment_begin:Km,clearcoat_normal_fragment_maps:jm,clearcoat_pars_fragment:Qm,iridescence_pars_fragment:e0,opaque_fragment:t0,packing:n0,premultiplied_alpha_fragment:i0,project_vertex:s0,dithering_fragment:r0,dithering_pars_fragment:o0,roughnessmap_fragment:a0,roughnessmap_pars_fragment:l0,shadowmap_pars_fragment:c0,shadowmap_pars_vertex:h0,shadowmap_vertex:u0,shadowmask_pars_fragment:d0,skinbase_vertex:f0,skinning_pars_vertex:p0,skinning_vertex:m0,skinnormal_vertex:g0,specularmap_fragment:x0,specularmap_pars_fragment:_0,tonemapping_fragment:v0,tonemapping_pars_fragment:y0,transmission_fragment:M0,transmission_pars_fragment:S0,uv_pars_fragment:b0,uv_pars_vertex:T0,uv_vertex:w0,worldpos_vertex:E0,background_vert:A0,background_frag:C0,backgroundCube_vert:R0,backgroundCube_frag:I0,cube_vert:P0,cube_frag:D0,depth_vert:L0,depth_frag:U0,distanceRGBA_vert:N0,distanceRGBA_frag:F0,equirect_vert:B0,equirect_frag:O0,linedashed_vert:z0,linedashed_frag:k0,meshbasic_vert:H0,meshbasic_frag:V0,meshlambert_vert:G0,meshlambert_frag:W0,meshmatcap_vert:X0,meshmatcap_frag:q0,meshnormal_vert:Y0,meshnormal_frag:Z0,meshphong_vert:J0,meshphong_frag:$0,meshphysical_vert:K0,meshphysical_frag:j0,meshtoon_vert:Q0,meshtoon_frag:eg,points_vert:tg,points_frag:ng,shadow_vert:ig,shadow_frag:sg,sprite_vert:rg,sprite_frag:og},ae={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},An={basic:{uniforms:Ft([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Ft([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Ft([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Ft([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Ft([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Ft([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Ft([ae.points,ae.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Ft([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Ft([ae.common,ae.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Ft([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Ft([ae.sprite,ae.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Ft([ae.common,ae.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Ft([ae.lights,ae.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};An.physical={uniforms:Ft([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var Ua={r:0,b:0,g:0},Ui=new Sn,ag=new pt;function lg(n,e,t,i,s,r,o){let a=new Ye(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,C=g(y);C===null?p(a,c):C&&C.isColor&&(p(C,1),v=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,v){let C=g(v);C&&(C.isCubeTexture||C.mapping===br)?(h===void 0&&(h=new Je(new sn(1,1,1),new st({name:"BackgroundCubeMaterial",uniforms:Li(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ui.copy(v.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ag.makeRotationFromEuler(Ui)),h.material.toneMapped=qe.getTransfer(C.colorSpace)!==Ke,(u!==C||d!==C.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Je(new Mt(2,2),new st({name:"BackgroundMaterial",uniforms:Li(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=qe.getTransfer(C.colorSpace)!==Ke,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=C,d=C.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(Ua,ec(n)),i.buffers.color.setClear(Ua.r,Ua.g,Ua.b,v,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:m,dispose:T}}function cg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(S,I,N,z,H){let X=!1,P=u(z,N,I);r!==P&&(r=P,l(r.object)),X=f(S,z,N,H),X&&g(S,z,N,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(S,I,N,z),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,I,N){let z=N.wireframe===!0,H=i[S.id];H===void 0&&(H={},i[S.id]=H);let X=H[I.id];X===void 0&&(X={},H[I.id]=X);let P=X[z];return P===void 0&&(P=d(c()),X[z]=P),P}function d(S){let I=[],N=[],z=[];for(let H=0;H<t;H++)I[H]=0,N[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:z,object:S,attributes:{},index:null}}function f(S,I,N,z){let H=r.attributes,X=I.attributes,P=0,W=N.getAttributes();for(let O in W)if(W[O].location>=0){let Q=H[O],he=X[O];if(he===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(he=S.instanceColor)),Q===void 0||Q.attribute!==he||he&&Q.data!==he.data)return!0;P++}return r.attributesNum!==P||r.index!==z}function g(S,I,N,z){let H={},X=I.attributes,P=0,W=N.getAttributes();for(let O in W)if(W[O].location>=0){let Q=X[O];Q===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor));let he={};he.attribute=Q,Q&&Q.data&&(he.data=Q.data),H[O]=he,P++}r.attributes=H,r.attributesNum=P,r.index=z}function x(){let S=r.newAttributes;for(let I=0,N=S.length;I<N;I++)S[I]=0}function m(S){p(S,0)}function p(S,I){let N=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;N[S]=1,z[S]===0&&(n.enableVertexAttribArray(S),z[S]=1),H[S]!==I&&(n.vertexAttribDivisor(S,I),H[S]=I)}function T(){let S=r.newAttributes,I=r.enabledAttributes;for(let N=0,z=I.length;N<z;N++)I[N]!==S[N]&&(n.disableVertexAttribArray(N),I[N]=0)}function y(S,I,N,z,H,X,P){P===!0?n.vertexAttribIPointer(S,I,N,H,X):n.vertexAttribPointer(S,I,N,z,H,X)}function v(S,I,N,z){x();let H=z.attributes,X=N.getAttributes(),P=I.defaultAttributeValues;for(let W in X){let O=X[W];if(O.location>=0){let J=H[W];if(J===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),J!==void 0){let Q=J.normalized,he=J.itemSize,Me=e.get(J);if(Me===void 0)continue;let Be=Me.buffer,Xe=Me.type,Ve=Me.bytesPerElement,Y=Xe===n.INT||Xe===n.UNSIGNED_INT||J.gpuType===ea;if(J.isInterleavedBufferAttribute){let K=J.data,me=K.stride,Pe=J.offset;if(K.isInstancedInterleavedBuffer){for(let ve=0;ve<O.locationSize;ve++)p(O.location+ve,K.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ve=0;ve<O.locationSize;ve++)m(O.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let ve=0;ve<O.locationSize;ve++)y(O.location+ve,he/O.locationSize,Xe,Q,me*Ve,(Pe+he/O.locationSize*ve)*Ve,Y)}else{if(J.isInstancedBufferAttribute){for(let K=0;K<O.locationSize;K++)p(O.location+K,J.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let K=0;K<O.locationSize;K++)m(O.location+K);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let K=0;K<O.locationSize;K++)y(O.location+K,he/O.locationSize,Xe,Q,he*Ve,he/O.locationSize*K*Ve,Y)}}else if(P!==void 0){let Q=P[W];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(O.location,Q);break;case 3:n.vertexAttrib3fv(O.location,Q);break;case 4:n.vertexAttrib4fv(O.location,Q);break;default:n.vertexAttrib1fv(O.location,Q)}}}}T()}function C(){D();for(let S in i){let I=i[S];for(let N in I){let z=I[N];for(let H in z)h(z[H].object),delete z[H];delete I[N]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;let I=i[S.id];for(let N in I){let z=I[N];for(let H in z)h(z[H].object),delete z[H];delete I[N]}delete i[S.id]}function A(S){for(let I in i){let N=i[I];if(N[S.id]===void 0)continue;let z=N[S.id];for(let H in z)h(z[H].object),delete z[H];delete N[S.id]}}function D(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function hg(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ug(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==an&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let D=A===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==wn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==En&&!D)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:C,maxSamples:w}}function dg(n){let e=this,t=null,i=0,s=!1,r=!1,o=new yn,a=new Ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let T=r?0:i,y=T*4,v=p.clippingState||null;c.value=v,v=h(g,d,y,f);for(let C=0;C!==y;++C)v[C]=t[C];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(T,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function fg(n){let e=new WeakMap;function t(o,a){return a===Ko?o.mapping=Ii:a===jo&&(o.mapping=Pi),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ko||a===jo)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new To(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var ws=4,Mu=[.125,.215,.35,.446,.526,.582],Bi=20,rc=new ko,Su=new Ye,oc=null,ac=0,lc=0,cc=!1,Fi=(1+Math.sqrt(5))/2,Ts=1/Fi,bu=[new U(-Fi,Ts,0),new U(Fi,Ts,0),new U(-Ts,0,Fi),new U(Ts,0,Fi),new U(0,Fi,-Ts),new U(0,Fi,Ts),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],pg=new U,Ba=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=pg}=r;oc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(oc,ac,lc),this._renderer.xr.enabled=cc,e.scissorTest=!1,Na(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ii||e.mapping===Pi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),oc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Gt,minFilter:Gt,generateMipmaps:!1,type:Vn,format:an,colorSpace:Si,depthBuffer:!1},s=Tu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tu(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mg(r)),this._blurMaterial=gg(r,e,t)}return s}_compileMaterial(e){let t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,rc)}_sceneToCubeUV(e,t,i,s,r){let c=new Ct(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Su),u.toneMapping=Hn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Ti({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),m=new Je(new sn,x),p=!1,T=e.background;T?T.isColor&&(x.color.copy(T),e.background=null,p=!0):(x.color.copy(Su),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let C=this._cubeSize;Na(s,v*C,y>2?C:0,C,C),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=T}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ii||e.mapping===Pi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Na(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,rc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bu[(s-r-1)%bu.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Je(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Bi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Bi;m>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bi}`);let p=[],T=0;for(let A=0;A<Bi;++A){let D=A/x,b=Math.exp(-D*D/2);p.push(b),A===0?T+=b:A<m&&(T+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/T;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let v=this._sizeLods[s],C=3*v*(s>y-ws?s-y+ws:0),w=4*(this._cubeSize-v);Na(t,C,w,3*v,2*v),c.setRenderTarget(t),c.render(u,rc)}};function mg(n){let e=[],t=[],i=[],s=n,r=n-ws+1+Mu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-ws?c=Mu[o-n+ws-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,T=new Float32Array(x*g*f),y=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let w=0;w<f;w++){let A=w%3*2/3-1,D=w>2?0:-1,b=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];T.set(b,x*g*w),y.set(d,m*g*w);let S=[w,w,w,w,w,w];v.set(S,p*g*w)}let C=new Nt;C.setAttribute("position",new _t(T,x)),C.setAttribute("uv",new _t(y,m)),C.setAttribute("faceIndex",new _t(v,p)),e.push(C),s>ws&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Tu(n,e,t){let i=new Ut(n,e,t);return i.texture.mapping=br,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Na(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function gg(n,e,t){let i=new Float32Array(Bi),s=new U(0,1,0);return new st({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vc(),fragmentShader:`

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
		`,blending:rn,depthTest:!1,depthWrite:!1})}function wu(){return new st({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:rn,depthTest:!1,depthWrite:!1})}function Eu(){return new st({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rn,depthTest:!1,depthWrite:!1})}function vc(){return`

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
	`}function xg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ko||c===jo,h=c===Ii||c===Pi;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ba(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Ba(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function _g(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&hs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function vg(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let T=f.array;x=f.version;for(let y=0,v=T.length;y<v;y+=3){let C=T[y+0],w=T[y+1],A=T[y+2];d.push(C,w,w,A,A,C)}}else if(g!==void 0){let T=g.array;x=g.version;for(let y=0,v=T.length/3-1;y<v;y+=3){let C=y+0,w=y+1,A=y+2;d.push(C,w,w,A,A,C)}}else return;let m=new(Ql(d)?ir:nr)(d,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function yg(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,g);let p=0;for(let T=0;T<g;T++)p+=f[T]*x[T];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Mg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Sg(n,e,t){let i=new WeakMap,s=new dt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,C=1;v>e.maxTextureSize&&(C=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*C*4*u),A=new er(w,v,C,u);A.type=En,A.needsUpdate=!0;let D=y*4;for(let S=0;S<u;S++){let I=m[S],N=p[S],z=T[S],H=v*C*4*S;for(let X=0;X<I.count;X++){let P=X*D;f===!0&&(s.fromBufferAttribute(I,X),w[H+P+0]=s.x,w[H+P+1]=s.y,w[H+P+2]=s.z,w[H+P+3]=0),g===!0&&(s.fromBufferAttribute(N,X),w[H+P+4]=s.x,w[H+P+5]=s.y,w[H+P+6]=s.z,w[H+P+7]=0),x===!0&&(s.fromBufferAttribute(z,X),w[H+P+8]=s.x,w[H+P+9]=s.y,w[H+P+10]=s.z,w[H+P+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new oe(v,C)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function bg(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Xu=new Rt,Au=new Ei(1,1),qu=new er,Yu=new So,Zu=new sr,Cu=[],Ru=[],Iu=new Float32Array(16),Pu=new Float32Array(9),Du=new Float32Array(4);function As(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Cu[s];if(r===void 0&&(r=new Float32Array(s),Cu[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function St(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function za(n,e){let t=Ru[e];t===void 0&&(t=new Int32Array(e),Ru[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Tg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function wg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2fv(this.addr,e),bt(t,e)}}function Eg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;n.uniform3fv(this.addr,e),bt(t,e)}}function Ag(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4fv(this.addr,e),bt(t,e)}}function Cg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(St(t,i))return;Du.set(i),n.uniformMatrix2fv(this.addr,!1,Du),bt(t,i)}}function Rg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(St(t,i))return;Pu.set(i),n.uniformMatrix3fv(this.addr,!1,Pu),bt(t,i)}}function Ig(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(St(t,i))return;Iu.set(i),n.uniformMatrix4fv(this.addr,!1,Iu),bt(t,i)}}function Pg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Dg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2iv(this.addr,e),bt(t,e)}}function Lg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;n.uniform3iv(this.addr,e),bt(t,e)}}function Ug(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4iv(this.addr,e),bt(t,e)}}function Ng(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Fg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2uiv(this.addr,e),bt(t,e)}}function Bg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;n.uniform3uiv(this.addr,e),bt(t,e)}}function Og(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4uiv(this.addr,e),bt(t,e)}}function zg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Au.compareFunction=$l,r=Au):r=Xu,t.setTexture2D(e||r,s)}function kg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Yu,s)}function Hg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Zu,s)}function Vg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||qu,s)}function Gg(n){switch(n){case 5126:return Tg;case 35664:return wg;case 35665:return Eg;case 35666:return Ag;case 35674:return Cg;case 35675:return Rg;case 35676:return Ig;case 5124:case 35670:return Pg;case 35667:case 35671:return Dg;case 35668:case 35672:return Lg;case 35669:case 35673:return Ug;case 5125:return Ng;case 36294:return Fg;case 36295:return Bg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Vg}}function Wg(n,e){n.uniform1fv(this.addr,e)}function Xg(n,e){let t=As(e,this.size,2);n.uniform2fv(this.addr,t)}function qg(n,e){let t=As(e,this.size,3);n.uniform3fv(this.addr,t)}function Yg(n,e){let t=As(e,this.size,4);n.uniform4fv(this.addr,t)}function Zg(n,e){let t=As(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Jg(n,e){let t=As(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function $g(n,e){let t=As(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Kg(n,e){n.uniform1iv(this.addr,e)}function jg(n,e){n.uniform2iv(this.addr,e)}function Qg(n,e){n.uniform3iv(this.addr,e)}function ex(n,e){n.uniform4iv(this.addr,e)}function tx(n,e){n.uniform1uiv(this.addr,e)}function nx(n,e){n.uniform2uiv(this.addr,e)}function ix(n,e){n.uniform3uiv(this.addr,e)}function sx(n,e){n.uniform4uiv(this.addr,e)}function rx(n,e,t){let i=this.cache,s=e.length,r=za(t,s);St(i,r)||(n.uniform1iv(this.addr,r),bt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Xu,r[o])}function ox(n,e,t){let i=this.cache,s=e.length,r=za(t,s);St(i,r)||(n.uniform1iv(this.addr,r),bt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Yu,r[o])}function ax(n,e,t){let i=this.cache,s=e.length,r=za(t,s);St(i,r)||(n.uniform1iv(this.addr,r),bt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Zu,r[o])}function lx(n,e,t){let i=this.cache,s=e.length,r=za(t,s);St(i,r)||(n.uniform1iv(this.addr,r),bt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||qu,r[o])}function cx(n){switch(n){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return Zg;case 35675:return Jg;case 35676:return $g;case 5124:case 35670:return Kg;case 35667:case 35671:return jg;case 35668:case 35672:return Qg;case 35669:case 35673:return ex;case 5125:return tx;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return lx}}var uc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Gg(t.type)}},dc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cx(t.type)}},fc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},hc=/(\w+)(\])?(\[|\.)?/g;function Lu(n,e){n.seq.push(e),n.map[e.id]=e}function hx(n,e,t){let i=n.name,s=i.length;for(hc.lastIndex=0;;){let r=hc.exec(i),o=hc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Lu(t,l===void 0?new uc(a,n,e):new dc(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new fc(a),Lu(t,u)),t=u}}}var Es=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);hx(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Uu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ux=37297,dx=0;function fx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Nu=new Ne;function px(n){qe._getMatrix(Nu,qe.workingColorSpace,n);let e=`mat3( ${Nu.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(n)){case js:return[e,"LinearTransferOETF"];case Ke:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Fu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+fx(n.getShaderSource(e),a)}else return r}function mx(n,e){let t=px(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function gx(n,e){let t;switch(e){case Yh:t="Linear";break;case Zh:t="Reinhard";break;case Jh:t="Cineon";break;case $h:t="ACESFilmic";break;case jh:t="AgX";break;case Qh:t="Neutral";break;case Kh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fa=new U;function xx(){qe.getLuminanceCoefficients(Fa);let n=Fa.x.toFixed(4),e=Fa.y.toFixed(4),t=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function vx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function yx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ir(n){return n!==""}function Bu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ou(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function pc(n){return n.replace(Mx,bx)}var Sx=new Map;function bx(n,e){let t=ze[e];if(t===void 0){let i=Sx.get(e);if(i!==void 0)t=ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return pc(t)}var Tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zu(n){return n.replace(Tx,wx)}function wx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ku(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ex(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Fl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ch?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bn&&(e="SHADOWMAP_TYPE_VSM"),e}function Ax(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ii:case Pi:e="ENVMAP_TYPE_CUBE";break;case br:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cx(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Pi:e="ENVMAP_MODE_REFRACTION";break}return e}function Rx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case kl:e="ENVMAP_BLENDING_MULTIPLY";break;case Xh:e="ENVMAP_BLENDING_MIX";break;case qh:e="ENVMAP_BLENDING_ADD";break}return e}function Ix(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Px(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Ex(t),l=Ax(t),h=Cx(t),u=Rx(t),d=Ix(t),f=_x(t),g=vx(r),x=s.createProgram(),m,p,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ir).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ir).join(`
`),p.length>0&&(p+=`
`)):(m=[ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),p=[ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?ze.tonemapping_pars_fragment:"",t.toneMapping!==Hn?gx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,mx("linearToOutputTexel",t.outputColorSpace),xx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ir).join(`
`)),o=pc(o),o=Bu(o,t),o=Ou(o,t),a=pc(a),a=Bu(a,t),a=Ou(a,t),o=zu(o),a=zu(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=T+m+o,v=T+p+a,C=Uu(s,s.VERTEX_SHADER,y),w=Uu(s,s.FRAGMENT_SHADER,v);s.attachShader(x,C),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(I){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(C)||"",H=s.getShaderInfoLog(w)||"",X=N.trim(),P=z.trim(),W=H.trim(),O=!0,J=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,C,w);else{let Q=Fu(s,C,"vertex"),he=Fu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+Q+`
`+he)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(P===""||W==="")&&(J=!1);J&&(I.diagnostics={runnable:O,programLog:X,vertexShader:{log:P,prefix:m},fragmentShader:{log:W,prefix:p}})}s.deleteShader(C),s.deleteShader(w),D=new Es(s,x),b=yx(s,x)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,ux)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=w,this}var Dx=0,mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new gc(e),t.set(e,i)),i}},gc=class{constructor(e){this.id=Dx++,this.code=e,this.usedTimes=0}};function Lx(n,e,t,i,s,r,o){let a=new fs,c=new mc,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,I,N,z){let H=N.fog,X=z.geometry,P=b.isMeshStandardMaterial?N.environment:null,W=(b.isMeshStandardMaterial?t:e).get(b.envMap||P),O=W&&W.mapping===br?W.image.height:null,J=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let Q=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,he=Q!==void 0?Q.length:0,Me=0;X.morphAttributes.position!==void 0&&(Me=1),X.morphAttributes.normal!==void 0&&(Me=2),X.morphAttributes.color!==void 0&&(Me=3);let Be,Xe,Ve,Y;if(J){let $e=An[J];Be=$e.vertexShader,Xe=$e.fragmentShader}else Be=b.vertexShader,Xe=b.fragmentShader,c.update(b),Ve=c.getVertexShaderID(b),Y=c.getFragmentShaderID(b);let K=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Pe=z.isInstancedMesh===!0,ve=z.isBatchedMesh===!0,Ge=!!b.map,yt=!!b.matcap,R=!!W,tt=!!b.aoMap,Le=!!b.lightMap,Ce=!!b.bumpMap,pe=!!b.normalMap,nt=!!b.displacementMap,xe=!!b.emissiveMap,Oe=!!b.metalnessMap,Et=!!b.roughnessMap,ft=b.anisotropy>0,E=b.clearcoat>0,_=b.dispersion>0,k=b.iridescence>0,Z=b.sheen>0,j=b.transmission>0,q=ft&&!!b.anisotropyMap,we=E&&!!b.clearcoatMap,se=E&&!!b.clearcoatNormalMap,Se=E&&!!b.clearcoatRoughnessMap,be=k&&!!b.iridescenceMap,ne=k&&!!b.iridescenceThicknessMap,ue=Z&&!!b.sheenColorMap,Ie=Z&&!!b.sheenRoughnessMap,Te=!!b.specularMap,le=!!b.specularColorMap,Fe=!!b.specularIntensityMap,L=j&&!!b.transmissionMap,ie=j&&!!b.thicknessMap,re=!!b.gradientMap,ge=!!b.alphaMap,ee=b.alphaTest>0,$=!!b.alphaHash,ye=!!b.extensions,Ue=Hn;b.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ue=n.toneMapping);let it={shaderID:J,shaderType:b.type,shaderName:b.name,vertexShader:Be,fragmentShader:Xe,defines:b.defines,customVertexShaderID:Ve,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:ve,batchingColor:ve&&z._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&z.instanceColor!==null,instancingMorph:Pe&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Si,alphaToCoverage:!!b.alphaToCoverage,map:Ge,matcap:yt,envMap:R,envMapMode:R&&W.mapping,envMapCubeUVHeight:O,aoMap:tt,lightMap:Le,bumpMap:Ce,normalMap:pe,displacementMap:d&&nt,emissiveMap:xe,normalMapObjectSpace:pe&&b.normalMapType===su,normalMapTangentSpace:pe&&b.normalMapType===iu,metalnessMap:Oe,roughnessMap:Et,anisotropy:ft,anisotropyMap:q,clearcoat:E,clearcoatMap:we,clearcoatNormalMap:se,clearcoatRoughnessMap:Se,dispersion:_,iridescence:k,iridescenceMap:be,iridescenceThicknessMap:ne,sheen:Z,sheenColorMap:ue,sheenRoughnessMap:Ie,specularMap:Te,specularColorMap:le,specularIntensityMap:Fe,transmission:j,transmissionMap:L,thicknessMap:ie,gradientMap:re,opaque:b.transparent===!1&&b.blending===yi&&b.alphaToCoverage===!1,alphaMap:ge,alphaTest:ee,alphaHash:$,combine:b.combine,mapUv:Ge&&x(b.map.channel),aoMapUv:tt&&x(b.aoMap.channel),lightMapUv:Le&&x(b.lightMap.channel),bumpMapUv:Ce&&x(b.bumpMap.channel),normalMapUv:pe&&x(b.normalMap.channel),displacementMapUv:nt&&x(b.displacementMap.channel),emissiveMapUv:xe&&x(b.emissiveMap.channel),metalnessMapUv:Oe&&x(b.metalnessMap.channel),roughnessMapUv:Et&&x(b.roughnessMap.channel),anisotropyMapUv:q&&x(b.anisotropyMap.channel),clearcoatMapUv:we&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:se&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&x(b.sheenRoughnessMap.channel),specularMapUv:Te&&x(b.specularMap.channel),specularColorMapUv:le&&x(b.specularColorMap.channel),specularIntensityMapUv:Fe&&x(b.specularIntensityMap.channel),transmissionMapUv:L&&x(b.transmissionMap.channel),thicknessMapUv:ie&&x(b.thicknessMap.channel),alphaMapUv:ge&&x(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(pe||ft),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(Ge||ge),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:z.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Me,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Ge&&b.map.isVideoTexture===!0&&qe.getTransfer(b.map.colorSpace)===Ke,decodeVideoTextureEmissive:xe&&b.emissiveMap.isVideoTexture===!0&&qe.getTransfer(b.emissiveMap.colorSpace)===Ke,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Tn,flipSided:b.side===kt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ye&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&b.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)S.push(I),S.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(T(S,b),y(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function T(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let S=g[b.type],I;if(S){let N=An[S];I=mu.clone(N.uniforms)}else I=b.uniforms;return I}function C(b,S){let I;for(let N=0,z=h.length;N<z;N++){let H=h[N];if(H.cacheKey===S){I=H,++I.usedTimes;break}}return I===void 0&&(I=new Px(n,S,b,r),h.push(I)),I}function w(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:D}}function Ux(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Nx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Hu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Vu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,g,x,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Nx),i.length>1&&i.sort(d||Hu),s.length>1&&s.sort(d||Hu)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Fx(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Vu,n.set(i,[o])):s>=r.length?(o=new Vu,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Bx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ye};break;case"SpotLight":t={position:new U,direction:new U,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function Ox(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var zx=0;function kx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Hx(n){let e=new Bx,t=Ox(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let s=new U,r=new pt,o=new pt;function a(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,T=0,y=0,v=0,C=0,w=0,A=0;l.sort(kx);for(let b=0,S=l.length;b<S;b++){let I=l[b],N=I.color,z=I.intensity,H=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=N.r*z,u+=N.g*z,d+=N.b*z;else if(I.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(I.sh.coefficients[P],z);A++}else if(I.isDirectionalLight){let P=e.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,O=t.get(I);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,i.directionalShadow[f]=O,i.directionalShadowMap[f]=X,i.directionalShadowMatrix[f]=I.shadow.matrix,T++}i.directional[f]=P,f++}else if(I.isSpotLight){let P=e.get(I);P.position.setFromMatrixPosition(I.matrixWorld),P.color.copy(N).multiplyScalar(z),P.distance=H,P.coneCos=Math.cos(I.angle),P.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),P.decay=I.decay,i.spot[x]=P;let W=I.shadow;if(I.map&&(i.spotLightMap[C]=I.map,C++,W.updateMatrices(I),I.castShadow&&w++),i.spotLightMatrix[x]=W.matrix,I.castShadow){let O=t.get(I);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,i.spotShadow[x]=O,i.spotShadowMap[x]=X,v++}x++}else if(I.isRectAreaLight){let P=e.get(I);P.color.copy(N).multiplyScalar(z),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=P,m++}else if(I.isPointLight){let P=e.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),P.distance=I.distance,P.decay=I.decay,I.castShadow){let W=I.shadow,O=t.get(I);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,O.shadowCameraNear=W.camera.near,O.shadowCameraFar=W.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=I.shadow.matrix,y++}i.point[g]=P,g++}else if(I.isHemisphereLight){let P=e.get(I);P.skyColor.copy(I.color).multiplyScalar(z),P.groundColor.copy(I.groundColor).multiplyScalar(z),i.hemi[p]=P,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==T||D.numPointShadows!==y||D.numSpotShadows!==v||D.numSpotMaps!==C||D.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+C-w,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,D.directionalLength=f,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=T,D.numPointShadows=y,D.numSpotShadows=v,D.numSpotMaps=C,D.numLightProbes=A,i.version=zx++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,T=l.length;p<T;p++){let y=l[p];if(y.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function Gu(n){let e=new Hx(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Vx(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Gu(n),e.set(s,[a])):r>=o.length?(a=new Gu(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wx=`uniform sampler2D shadow_pass;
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
}`;function Xx(n,e,t){let i=new rr,s=new oe,r=new oe,o=new dt,a=new Ro({depthPacking:nu}),c=new Io,l={},h=t.maxTextureSize,u={[Bn]:kt,[kt]:Bn,[Tn]:Tn},d=new st({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:Gx,fragmentShader:Wx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Nt;g.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Je(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fl;let p=this.type;this.render=function(w,A,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let b=n.getRenderTarget(),S=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),N=n.state;N.setBlending(rn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=p!==bn&&this.type===bn,H=p===bn&&this.type!==bn;for(let X=0,P=w.length;X<P;X++){let W=w[X],O=W.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let J=O.getFrameExtents();if(s.multiply(J),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,O.mapSize.y=r.y)),O.map===null||z===!0||H===!0){let he=this.type!==bn?{minFilter:zt,magFilter:zt}:{};O.map!==null&&O.map.dispose(),O.map=new Ut(s.x,s.y,he),O.map.texture.name=W.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let Q=O.getViewportCount();for(let he=0;he<Q;he++){let Me=O.getViewport(he);o.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),N.viewport(o),O.updateMatrices(W,he),i=O.getFrustum(),v(A,D,O.camera,W,this.type)}O.isPointLightShadow!==!0&&this.type===bn&&T(O,D),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,S,I)};function T(w,A){let D=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ut(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,D,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,D,f,x,null)}function y(w,A,D,b){let S=null,I=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)S=I;else if(S=D.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let N=S.uuid,z=A.uuid,H=l[N];H===void 0&&(H={},l[N]=H);let X=H[z];X===void 0&&(X=S.clone(),H[z]=X,A.addEventListener("dispose",C)),S=X}if(S.visible=A.visible,S.wireframe=A.wireframe,b===bn?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let N=n.properties.get(S);N.light=D}return S}function v(w,A,D,b,S){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===bn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let z=e.update(w),H=w.material;if(Array.isArray(H)){let X=z.groups;for(let P=0,W=X.length;P<W;P++){let O=X[P],J=H[O.materialIndex];if(J&&J.visible){let Q=y(w,J,b,S);w.onBeforeShadow(n,w,A,D,z,Q,O),n.renderBufferDirect(D,null,z,Q,w,O),w.onAfterShadow(n,w,A,D,z,Q,O)}}}else if(H.visible){let X=y(w,H,b,S);w.onBeforeShadow(n,w,A,D,z,X,null),n.renderBufferDirect(D,null,z,X,w,null),w.onAfterShadow(n,w,A,D,z,X,null)}}let N=w.children;for(let z=0,H=N.length;z<H;z++)v(N[z],A,D,b,S)}function C(w){w.target.removeEventListener("dispose",C);for(let D in l){let b=l[D],S=w.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var qx={[Wo]:Xo,[qo]:Jo,[Yo]:$o,[Mi]:Zo,[Xo]:Wo,[Jo]:qo,[$o]:Yo,[Zo]:Mi};function Yx(n,e){function t(){let L=!1,ie=new dt,re=null,ge=new dt(0,0,0,0);return{setMask:function(ee){re!==ee&&!L&&(n.colorMask(ee,ee,ee,ee),re=ee)},setLocked:function(ee){L=ee},setClear:function(ee,$,ye,Ue,it){it===!0&&(ee*=Ue,$*=Ue,ye*=Ue),ie.set(ee,$,ye,Ue),ge.equals(ie)===!1&&(n.clearColor(ee,$,ye,Ue),ge.copy(ie))},reset:function(){L=!1,re=null,ge.set(-1,0,0,0)}}}function i(){let L=!1,ie=!1,re=null,ge=null,ee=null;return{setReversed:function($){if(ie!==$){let ye=e.get("EXT_clip_control");$?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),ie=$;let Ue=ee;ee=null,this.setClear(Ue)}},getReversed:function(){return ie},setTest:function($){$?K(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function($){re!==$&&!L&&(n.depthMask($),re=$)},setFunc:function($){if(ie&&($=qx[$]),ge!==$){switch($){case Wo:n.depthFunc(n.NEVER);break;case Xo:n.depthFunc(n.ALWAYS);break;case qo:n.depthFunc(n.LESS);break;case Mi:n.depthFunc(n.LEQUAL);break;case Yo:n.depthFunc(n.EQUAL);break;case Zo:n.depthFunc(n.GEQUAL);break;case Jo:n.depthFunc(n.GREATER);break;case $o:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=$}},setLocked:function($){L=$},setClear:function($){ee!==$&&(ie&&($=1-$),n.clearDepth($),ee=$)},reset:function(){L=!1,re=null,ge=null,ee=null,ie=!1}}}function s(){let L=!1,ie=null,re=null,ge=null,ee=null,$=null,ye=null,Ue=null,it=null;return{setTest:function($e){L||($e?K(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function($e){ie!==$e&&!L&&(n.stencilMask($e),ie=$e)},setFunc:function($e,In,vn){(re!==$e||ge!==In||ee!==vn)&&(n.stencilFunc($e,In,vn),re=$e,ge=In,ee=vn)},setOp:function($e,In,vn){($!==$e||ye!==In||Ue!==vn)&&(n.stencilOp($e,In,vn),$=$e,ye=In,Ue=vn)},setLocked:function($e){L=$e},setClear:function($e){it!==$e&&(n.clearStencil($e),it=$e)},reset:function(){L=!1,ie=null,re=null,ge=null,ee=null,$=null,ye=null,Ue=null,it=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,T=null,y=null,v=null,C=null,w=null,A=new Ye(0,0,0),D=0,b=!1,S=null,I=null,N=null,z=null,H=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,W=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(O)[1]),P=W>=1):O.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),P=W>=2);let J=null,Q={},he=n.getParameter(n.SCISSOR_BOX),Me=n.getParameter(n.VIEWPORT),Be=new dt().fromArray(he),Xe=new dt().fromArray(Me);function Ve(L,ie,re,ge){let ee=new Uint8Array(4),$=n.createTexture();n.bindTexture(L,$),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ye=0;ye<re;ye++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,ee):n.texImage2D(ie+ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ee);return $}let Y={};Y[n.TEXTURE_2D]=Ve(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(Mi),Ce(!1),pe(Nl),K(n.CULL_FACE),tt(rn);function K(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function me(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function Pe(L,ie){return u[L]!==ie?(n.bindFramebuffer(L,ie),u[L]=ie,L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ie),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ie),!0):!1}function ve(L,ie){let re=f,ge=!1;if(L){re=d.get(ie),re===void 0&&(re=[],d.set(ie,re));let ee=L.textures;if(re.length!==ee.length||re[0]!==n.COLOR_ATTACHMENT0){for(let $=0,ye=ee.length;$<ye;$++)re[$]=n.COLOR_ATTACHMENT0+$;re.length=ee.length,ge=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,ge=!0);ge&&n.drawBuffers(re)}function Ge(L){return g!==L?(n.useProgram(L),g=L,!0):!1}let yt={[Mn]:n.FUNC_ADD,[Rh]:n.FUNC_SUBTRACT,[Ih]:n.FUNC_REVERSE_SUBTRACT};yt[Ph]=n.MIN,yt[Dh]=n.MAX;let R={[Lh]:n.ZERO,[Go]:n.ONE,[Uh]:n.SRC_COLOR,[go]:n.SRC_ALPHA,[kh]:n.SRC_ALPHA_SATURATE,[Oh]:n.DST_COLOR,[Fh]:n.DST_ALPHA,[Nh]:n.ONE_MINUS_SRC_COLOR,[os]:n.ONE_MINUS_SRC_ALPHA,[zh]:n.ONE_MINUS_DST_COLOR,[Bh]:n.ONE_MINUS_DST_ALPHA,[Hh]:n.CONSTANT_COLOR,[Vh]:n.ONE_MINUS_CONSTANT_COLOR,[Gh]:n.CONSTANT_ALPHA,[Wh]:n.ONE_MINUS_CONSTANT_ALPHA};function tt(L,ie,re,ge,ee,$,ye,Ue,it,$e){if(L===rn){x===!0&&(me(n.BLEND),x=!1);return}if(x===!1&&(K(n.BLEND),x=!0),L!==Vo){if(L!==m||$e!==b){if((p!==Mn||v!==Mn)&&(n.blendEquation(n.FUNC_ADD),p=Mn,v=Mn),$e)switch(L){case yi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bl:n.blendFunc(n.ONE,n.ONE);break;case Ol:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case yi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ol:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}T=null,y=null,C=null,w=null,A.set(0,0,0),D=0,m=L,b=$e}return}ee=ee||ie,$=$||re,ye=ye||ge,(ie!==p||ee!==v)&&(n.blendEquationSeparate(yt[ie],yt[ee]),p=ie,v=ee),(re!==T||ge!==y||$!==C||ye!==w)&&(n.blendFuncSeparate(R[re],R[ge],R[$],R[ye]),T=re,y=ge,C=$,w=ye),(Ue.equals(A)===!1||it!==D)&&(n.blendColor(Ue.r,Ue.g,Ue.b,it),A.copy(Ue),D=it),m=L,b=!1}function Le(L,ie){L.side===Tn?me(n.CULL_FACE):K(n.CULL_FACE);let re=L.side===kt;ie&&(re=!re),Ce(re),L.blending===yi&&L.transparent===!1?tt(rn):tt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ge=L.stencilWrite;a.setTest(ge),ge&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),xe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(L){S!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),S=L)}function pe(L){L!==Eh?(K(n.CULL_FACE),L!==I&&(L===Nl?n.cullFace(n.BACK):L===Ah?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),I=L}function nt(L){L!==N&&(P&&n.lineWidth(L),N=L)}function xe(L,ie,re){L?(K(n.POLYGON_OFFSET_FILL),(z!==ie||H!==re)&&(n.polygonOffset(ie,re),z=ie,H=re)):me(n.POLYGON_OFFSET_FILL)}function Oe(L){L?K(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function Et(L){L===void 0&&(L=n.TEXTURE0+X-1),J!==L&&(n.activeTexture(L),J=L)}function ft(L,ie,re){re===void 0&&(J===null?re=n.TEXTURE0+X-1:re=J);let ge=Q[re];ge===void 0&&(ge={type:void 0,texture:void 0},Q[re]=ge),(ge.type!==L||ge.texture!==ie)&&(J!==re&&(n.activeTexture(re),J=re),n.bindTexture(L,ie||Y[L]),ge.type=L,ge.texture=ie)}function E(){let L=Q[J];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Se(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ue(L){Be.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),Be.copy(L))}function Ie(L){Xe.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Xe.copy(L))}function Te(L,ie){let re=l.get(ie);re===void 0&&(re=new WeakMap,l.set(ie,re));let ge=re.get(L);ge===void 0&&(ge=n.getUniformBlockIndex(ie,L.name),re.set(L,ge))}function le(L,ie){let ge=l.get(ie).get(L);c.get(ie)!==ge&&(n.uniformBlockBinding(ie,ge,L.__bindingPointIndex),c.set(ie,ge))}function Fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},J=null,Q={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,T=null,y=null,v=null,C=null,w=null,A=new Ye(0,0,0),D=0,b=!1,S=null,I=null,N=null,z=null,H=null,Be.set(0,0,n.canvas.width,n.canvas.height),Xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:me,bindFramebuffer:Pe,drawBuffers:ve,useProgram:Ge,setBlending:tt,setMaterial:Le,setFlipSided:Ce,setCullFace:pe,setLineWidth:nt,setPolygonOffset:xe,setScissorTest:Oe,activeTexture:Et,bindTexture:ft,unbindTexture:E,compressedTexImage2D:_,compressedTexImage3D:k,texImage2D:be,texImage3D:ne,updateUBOMapping:Te,uniformBlockBinding:le,texStorage2D:se,texStorage3D:Se,texSubImage2D:Z,texSubImage3D:j,compressedTexSubImage2D:q,compressedTexSubImage3D:we,scissor:ue,viewport:Ie,reset:Fe}}function Zx(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new oe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return f?new OffscreenCanvas(E,_):cs("canvas")}function x(E,_,k){let Z=1,j=ft(E);if((j.width>k||j.height>k)&&(Z=k/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let q=Math.floor(Z*j.width),we=Math.floor(Z*j.height);u===void 0&&(u=g(q,we));let se=_?g(q,we):u;return se.width=q,se.height=we,se.getContext("2d").drawImage(E,0,0,q,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+q+"x"+we+")."),se}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(E,_,k,Z,j=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let q=_;if(_===n.RED&&(k===n.FLOAT&&(q=n.R32F),k===n.HALF_FLOAT&&(q=n.R16F),k===n.UNSIGNED_BYTE&&(q=n.R8)),_===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.R8UI),k===n.UNSIGNED_SHORT&&(q=n.R16UI),k===n.UNSIGNED_INT&&(q=n.R32UI),k===n.BYTE&&(q=n.R8I),k===n.SHORT&&(q=n.R16I),k===n.INT&&(q=n.R32I)),_===n.RG&&(k===n.FLOAT&&(q=n.RG32F),k===n.HALF_FLOAT&&(q=n.RG16F),k===n.UNSIGNED_BYTE&&(q=n.RG8)),_===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RG8UI),k===n.UNSIGNED_SHORT&&(q=n.RG16UI),k===n.UNSIGNED_INT&&(q=n.RG32UI),k===n.BYTE&&(q=n.RG8I),k===n.SHORT&&(q=n.RG16I),k===n.INT&&(q=n.RG32I)),_===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RGB8UI),k===n.UNSIGNED_SHORT&&(q=n.RGB16UI),k===n.UNSIGNED_INT&&(q=n.RGB32UI),k===n.BYTE&&(q=n.RGB8I),k===n.SHORT&&(q=n.RGB16I),k===n.INT&&(q=n.RGB32I)),_===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),k===n.UNSIGNED_INT&&(q=n.RGBA32UI),k===n.BYTE&&(q=n.RGBA8I),k===n.SHORT&&(q=n.RGBA16I),k===n.INT&&(q=n.RGBA32I)),_===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),_===n.RGBA){let we=j?js:qe.getTransfer(Z);k===n.FLOAT&&(q=n.RGBA32F),k===n.HALF_FLOAT&&(q=n.RGBA16F),k===n.UNSIGNED_BYTE&&(q=we===Ke?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(E,_){let k;return E?_===null||_===ai||_===Ss?k=n.DEPTH24_STENCIL8:_===En?k=n.DEPTH32F_STENCIL8:_===Ms&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ai||_===Ss?k=n.DEPTH_COMPONENT24:_===En?k=n.DEPTH_COMPONENT32F:_===Ms&&(k=n.DEPTH_COMPONENT16),k}function C(E,_){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==zt&&E.minFilter!==Gt?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function w(E){let _=E.target;_.removeEventListener("dispose",w),D(_),_.isVideoTexture&&h.delete(_)}function A(E){let _=E.target;_.removeEventListener("dispose",A),S(_)}function D(E){let _=i.get(E);if(_.__webglInit===void 0)return;let k=E.source,Z=d.get(k);if(Z){let j=Z[_.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(E),Object.keys(Z).length===0&&d.delete(k)}i.remove(E)}function b(E){let _=i.get(E);n.deleteTexture(_.__webglTexture);let k=E.source,Z=d.get(k);delete Z[_.__cacheKey],o.memory.textures--}function S(E){let _=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(_.__webglFramebuffer[Z]))for(let j=0;j<_.__webglFramebuffer[Z].length;j++)n.deleteFramebuffer(_.__webglFramebuffer[Z][j]);else n.deleteFramebuffer(_.__webglFramebuffer[Z]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[Z])}else{if(Array.isArray(_.__webglFramebuffer))for(let Z=0;Z<_.__webglFramebuffer.length;Z++)n.deleteFramebuffer(_.__webglFramebuffer[Z]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Z=0;Z<_.__webglColorRenderbuffer.length;Z++)_.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[Z]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let k=E.textures;for(let Z=0,j=k.length;Z<j;Z++){let q=i.get(k[Z]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(k[Z])}i.remove(E)}let I=0;function N(){I=0}function z(){let E=I;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),I+=1,E}function H(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function X(E,_){let k=i.get(E);if(E.isVideoTexture&&Oe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let Z=E.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(k,E,_);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+_)}function P(E,_){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){Y(k,E,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+_)}function W(E,_){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){Y(k,E,_);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+_)}function O(E,_){let k=i.get(E);if(E.version>0&&k.__version!==E.version){K(k,E,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+_)}let J={[xo]:n.REPEAT,[ii]:n.CLAMP_TO_EDGE,[_o]:n.MIRRORED_REPEAT},Q={[zt]:n.NEAREST,[eu]:n.NEAREST_MIPMAP_NEAREST,[Tr]:n.NEAREST_MIPMAP_LINEAR,[Gt]:n.LINEAR,[Qo]:n.LINEAR_MIPMAP_NEAREST,[on]:n.LINEAR_MIPMAP_LINEAR},he={[ru]:n.NEVER,[uu]:n.ALWAYS,[ou]:n.LESS,[$l]:n.LEQUAL,[au]:n.EQUAL,[hu]:n.GEQUAL,[lu]:n.GREATER,[cu]:n.NOTEQUAL};function Me(E,_){if(_.type===En&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Gt||_.magFilter===Qo||_.magFilter===Tr||_.magFilter===on||_.minFilter===Gt||_.minFilter===Qo||_.minFilter===Tr||_.minFilter===on)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,J[_.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,J[_.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,J[_.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Q[_.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Q[_.minFilter]),_.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,he[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===zt||_.minFilter!==Tr&&_.minFilter!==on||_.type===En&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Be(E,_){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",w));let Z=_.source,j=d.get(Z);j===void 0&&(j={},d.set(Z,j));let q=H(_);if(q!==E.__cacheKey){j[q]===void 0&&(j[q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),j[q].usedTimes++;let we=j[E.__cacheKey];we!==void 0&&(j[E.__cacheKey].usedTimes--,we.usedTimes===0&&b(_)),E.__cacheKey=q,E.__webglTexture=j[q].texture}return k}function Xe(E,_,k){return Math.floor(Math.floor(E/k)/_)}function Ve(E,_,k,Z){let q=E.updateRanges;if(q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,k,Z,_.data);else{q.sort((ne,ue)=>ne.start-ue.start);let we=0;for(let ne=1;ne<q.length;ne++){let ue=q[we],Ie=q[ne],Te=ue.start+ue.count,le=Xe(Ie.start,_.width,4),Fe=Xe(ue.start,_.width,4);Ie.start<=Te+1&&le===Fe&&Xe(Ie.start+Ie.count-1,_.width,4)===le?ue.count=Math.max(ue.count,Ie.start+Ie.count-ue.start):(++we,q[we]=Ie)}q.length=we+1;let se=n.getParameter(n.UNPACK_ROW_LENGTH),Se=n.getParameter(n.UNPACK_SKIP_PIXELS),be=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let ne=0,ue=q.length;ne<ue;ne++){let Ie=q[ne],Te=Math.floor(Ie.start/4),le=Math.ceil(Ie.count/4),Fe=Te%_.width,L=Math.floor(Te/_.width),ie=le,re=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Fe),n.pixelStorei(n.UNPACK_SKIP_ROWS,L),t.texSubImage2D(n.TEXTURE_2D,0,Fe,L,ie,re,k,Z,_.data)}E.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,se),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),n.pixelStorei(n.UNPACK_SKIP_ROWS,be)}}function Y(E,_,k){let Z=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Z=n.TEXTURE_3D);let j=Be(E,_),q=_.source;t.bindTexture(Z,E.__webglTexture,n.TEXTURE0+k);let we=i.get(q);if(q.version!==we.__version||j===!0){t.activeTexture(n.TEXTURE0+k);let se=qe.getPrimaries(qe.workingColorSpace),Se=_.colorSpace===Gn?null:qe.getPrimaries(_.colorSpace),be=_.colorSpace===Gn||se===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ne=x(_.image,!1,s.maxTextureSize);ne=Et(_,ne);let ue=r.convert(_.format,_.colorSpace),Ie=r.convert(_.type),Te=y(_.internalFormat,ue,Ie,_.colorSpace,_.isVideoTexture);Me(Z,_);let le,Fe=_.mipmaps,L=_.isVideoTexture!==!0,ie=we.__version===void 0||j===!0,re=q.dataReady,ge=C(_,ne);if(_.isDepthTexture)Te=v(_.format===bs,_.type),ie&&(L?t.texStorage2D(n.TEXTURE_2D,1,Te,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,Te,ne.width,ne.height,0,ue,Ie,null));else if(_.isDataTexture)if(Fe.length>0){L&&ie&&t.texStorage2D(n.TEXTURE_2D,ge,Te,Fe[0].width,Fe[0].height);for(let ee=0,$=Fe.length;ee<$;ee++)le=Fe[ee],L?re&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,le.width,le.height,ue,Ie,le.data):t.texImage2D(n.TEXTURE_2D,ee,Te,le.width,le.height,0,ue,Ie,le.data);_.generateMipmaps=!1}else L?(ie&&t.texStorage2D(n.TEXTURE_2D,ge,Te,ne.width,ne.height),re&&Ve(_,ne,ue,Ie)):t.texImage2D(n.TEXTURE_2D,0,Te,ne.width,ne.height,0,ue,Ie,ne.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){L&&ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Te,Fe[0].width,Fe[0].height,ne.depth);for(let ee=0,$=Fe.length;ee<$;ee++)if(le=Fe[ee],_.format!==an)if(ue!==null)if(L){if(re)if(_.layerUpdates.size>0){let ye=sc(le.width,le.height,_.format,_.type);for(let Ue of _.layerUpdates){let it=le.data.subarray(Ue*ye/le.data.BYTES_PER_ELEMENT,(Ue+1)*ye/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,Ue,le.width,le.height,1,ue,it)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,le.width,le.height,ne.depth,ue,le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,Te,le.width,le.height,ne.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,le.width,le.height,ne.depth,ue,Ie,le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,Te,le.width,le.height,ne.depth,0,ue,Ie,le.data)}else{L&&ie&&t.texStorage2D(n.TEXTURE_2D,ge,Te,Fe[0].width,Fe[0].height);for(let ee=0,$=Fe.length;ee<$;ee++)le=Fe[ee],_.format!==an?ue!==null?L?re&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,le.width,le.height,ue,le.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,Te,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?re&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,le.width,le.height,ue,Ie,le.data):t.texImage2D(n.TEXTURE_2D,ee,Te,le.width,le.height,0,ue,Ie,le.data)}else if(_.isDataArrayTexture)if(L){if(ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Te,ne.width,ne.height,ne.depth),re)if(_.layerUpdates.size>0){let ee=sc(ne.width,ne.height,_.format,_.type);for(let $ of _.layerUpdates){let ye=ne.data.subarray($*ee/ne.data.BYTES_PER_ELEMENT,($+1)*ee/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,ne.width,ne.height,1,ue,Ie,ye)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ue,Ie,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Te,ne.width,ne.height,ne.depth,0,ue,Ie,ne.data);else if(_.isData3DTexture)L?(ie&&t.texStorage3D(n.TEXTURE_3D,ge,Te,ne.width,ne.height,ne.depth),re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ue,Ie,ne.data)):t.texImage3D(n.TEXTURE_3D,0,Te,ne.width,ne.height,ne.depth,0,ue,Ie,ne.data);else if(_.isFramebufferTexture){if(ie)if(L)t.texStorage2D(n.TEXTURE_2D,ge,Te,ne.width,ne.height);else{let ee=ne.width,$=ne.height;for(let ye=0;ye<ge;ye++)t.texImage2D(n.TEXTURE_2D,ye,Te,ee,$,0,ue,Ie,null),ee>>=1,$>>=1}}else if(Fe.length>0){if(L&&ie){let ee=ft(Fe[0]);t.texStorage2D(n.TEXTURE_2D,ge,Te,ee.width,ee.height)}for(let ee=0,$=Fe.length;ee<$;ee++)le=Fe[ee],L?re&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,ue,Ie,le):t.texImage2D(n.TEXTURE_2D,ee,Te,ue,Ie,le);_.generateMipmaps=!1}else if(L){if(ie){let ee=ft(ne);t.texStorage2D(n.TEXTURE_2D,ge,Te,ee.width,ee.height)}re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,Ie,ne)}else t.texImage2D(n.TEXTURE_2D,0,Te,ue,Ie,ne);m(_)&&p(Z),we.__version=q.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function K(E,_,k){if(_.image.length!==6)return;let Z=Be(E,_),j=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+k);let q=i.get(j);if(j.version!==q.__version||Z===!0){t.activeTexture(n.TEXTURE0+k);let we=qe.getPrimaries(qe.workingColorSpace),se=_.colorSpace===Gn?null:qe.getPrimaries(_.colorSpace),Se=_.colorSpace===Gn||we===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let be=_.isCompressedTexture||_.image[0].isCompressedTexture,ne=_.image[0]&&_.image[0].isDataTexture,ue=[];for(let $=0;$<6;$++)!be&&!ne?ue[$]=x(_.image[$],!0,s.maxCubemapSize):ue[$]=ne?_.image[$].image:_.image[$],ue[$]=Et(_,ue[$]);let Ie=ue[0],Te=r.convert(_.format,_.colorSpace),le=r.convert(_.type),Fe=y(_.internalFormat,Te,le,_.colorSpace),L=_.isVideoTexture!==!0,ie=q.__version===void 0||Z===!0,re=j.dataReady,ge=C(_,Ie);Me(n.TEXTURE_CUBE_MAP,_);let ee;if(be){L&&ie&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Fe,Ie.width,Ie.height);for(let $=0;$<6;$++){ee=ue[$].mipmaps;for(let ye=0;ye<ee.length;ye++){let Ue=ee[ye];_.format!==an?Te!==null?L?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,0,0,Ue.width,Ue.height,Te,Ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,Fe,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,0,0,Ue.width,Ue.height,Te,le,Ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,Fe,Ue.width,Ue.height,0,Te,le,Ue.data)}}}else{if(ee=_.mipmaps,L&&ie){ee.length>0&&ge++;let $=ft(ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Fe,$.width,$.height)}for(let $=0;$<6;$++)if(ne){L?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ue[$].width,ue[$].height,Te,le,ue[$].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Fe,ue[$].width,ue[$].height,0,Te,le,ue[$].data);for(let ye=0;ye<ee.length;ye++){let it=ee[ye].image[$].image;L?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,0,0,it.width,it.height,Te,le,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,Fe,it.width,it.height,0,Te,le,it.data)}}else{L?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Te,le,ue[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Fe,Te,le,ue[$]);for(let ye=0;ye<ee.length;ye++){let Ue=ee[ye];L?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,0,0,Te,le,Ue.image[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,Fe,Te,le,Ue.image[$])}}}m(_)&&p(n.TEXTURE_CUBE_MAP),q.__version=j.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function me(E,_,k,Z,j,q){let we=r.convert(k.format,k.colorSpace),se=r.convert(k.type),Se=y(k.internalFormat,we,se,k.colorSpace),be=i.get(_),ne=i.get(k);if(ne.__renderTarget=_,!be.__hasExternalTextures){let ue=Math.max(1,_.width>>q),Ie=Math.max(1,_.height>>q);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,q,Se,ue,Ie,_.depth,0,we,se,null):t.texImage2D(j,q,Se,ue,Ie,0,we,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),xe(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,j,ne.__webglTexture,0,nt(_)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,j,ne.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(E,_,k){if(n.bindRenderbuffer(n.RENDERBUFFER,E),_.depthBuffer){let Z=_.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,q=v(_.stencilBuffer,j),we=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=nt(_);xe(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,q,_.width,_.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,q,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,q,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,E)}else{let Z=_.textures;for(let j=0;j<Z.length;j++){let q=Z[j],we=r.convert(q.format,q.colorSpace),se=r.convert(q.type),Se=y(q.internalFormat,we,se,q.colorSpace),be=nt(_);k&&xe(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,Se,_.width,_.height):xe(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,Se,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Se,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ve(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(_.depthTexture);Z.__renderTarget=_,(!Z.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),X(_.depthTexture,0);let j=Z.__webglTexture,q=nt(_);if(_.depthTexture.format===as)xe(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(_.depthTexture.format===bs)xe(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ge(E){let _=i.get(E),k=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let Z=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Z){let j=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),_.__depthDisposeCallback=j}_.__boundDepthTexture=Z}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let Z=E.texture.mipmaps;Z&&Z.length>0?ve(_.__webglFramebuffer[0],E):ve(_.__webglFramebuffer,E)}else if(k){_.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[Z]),_.__webglDepthbuffer[Z]===void 0)_.__webglDepthbuffer[Z]=n.createRenderbuffer(),Pe(_.__webglDepthbuffer[Z],E,!1);else{let j=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,q)}}else{let Z=E.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Pe(_.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(E,_,k){let Z=i.get(E);_!==void 0&&me(Z.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Ge(E)}function R(E){let _=E.texture,k=i.get(E),Z=i.get(_);E.addEventListener("dispose",A);let j=E.textures,q=E.isWebGLCubeRenderTarget===!0,we=j.length>1;if(we||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=_.version,o.memory.textures++),q){k.__webglFramebuffer=[];for(let se=0;se<6;se++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[se]=[];for(let Se=0;Se<_.mipmaps.length;Se++)k.__webglFramebuffer[se][Se]=n.createFramebuffer()}else k.__webglFramebuffer[se]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let se=0;se<_.mipmaps.length;se++)k.__webglFramebuffer[se]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(we)for(let se=0,Se=j.length;se<Se;se++){let be=i.get(j[se]);be.__webglTexture===void 0&&(be.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&xe(E)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let se=0;se<j.length;se++){let Se=j[se];k.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[se]);let be=r.convert(Se.format,Se.colorSpace),ne=r.convert(Se.type),ue=y(Se.internalFormat,be,ne,Se.colorSpace,E.isXRRenderTarget===!0),Ie=nt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,ue,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,k.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Pe(k.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Me(n.TEXTURE_CUBE_MAP,_);for(let se=0;se<6;se++)if(_.mipmaps&&_.mipmaps.length>0)for(let Se=0;Se<_.mipmaps.length;Se++)me(k.__webglFramebuffer[se][Se],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se);else me(k.__webglFramebuffer[se],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(_)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let se=0,Se=j.length;se<Se;se++){let be=j[se],ne=i.get(be),ue=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ue=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,ne.__webglTexture),Me(ue,be),me(k.__webglFramebuffer,E,be,n.COLOR_ATTACHMENT0+se,ue,0),m(be)&&p(ue)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(se=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,Z.__webglTexture),Me(se,_),_.mipmaps&&_.mipmaps.length>0)for(let Se=0;Se<_.mipmaps.length;Se++)me(k.__webglFramebuffer[Se],E,_,n.COLOR_ATTACHMENT0,se,Se);else me(k.__webglFramebuffer,E,_,n.COLOR_ATTACHMENT0,se,0);m(_)&&p(se),t.unbindTexture()}E.depthBuffer&&Ge(E)}function tt(E){let _=E.textures;for(let k=0,Z=_.length;k<Z;k++){let j=_[k];if(m(j)){let q=T(E),we=i.get(j).__webglTexture;t.bindTexture(q,we),p(q),t.unbindTexture()}}}let Le=[],Ce=[];function pe(E){if(E.samples>0){if(xe(E)===!1){let _=E.textures,k=E.width,Z=E.height,j=n.COLOR_BUFFER_BIT,q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(E),se=_.length>1;if(se)for(let be=0;be<_.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let Se=E.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let be=0;be<_.length;be++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[be]);let ne=i.get(_[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,k,Z,0,0,k,Z,j,n.NEAREST),c===!0&&(Le.length=0,Ce.length=0,Le.push(n.COLOR_ATTACHMENT0+be),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Le.push(q),Ce.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ce)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let be=0;be<_.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,we.__webglColorRenderbuffer[be]);let ne=i.get(_[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let _=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function nt(E){return Math.min(s.maxSamples,E.samples)}function xe(E){let _=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Oe(E){let _=o.render.frame;h.get(E)!==_&&(h.set(E,_),E.update())}function Et(E,_){let k=E.colorSpace,Z=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==Si&&k!==Gn&&(qe.getTransfer(k)===Ke?(Z!==an||j!==wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),_}function ft(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=X,this.setTexture2DArray=P,this.setTexture3D=W,this.setTextureCube=O,this.rebindTextures=yt,this.setupRenderTarget=R,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=me,this.useMultisampledRTT=xe}function Jx(n,e){function t(i,s=Gn){let r,o=qe.getTransfer(s);if(i===wn)return n.UNSIGNED_BYTE;if(i===ta)return n.UNSIGNED_SHORT_4_4_4_4;if(i===na)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vl)return n.BYTE;if(i===Gl)return n.SHORT;if(i===Ms)return n.UNSIGNED_SHORT;if(i===ea)return n.INT;if(i===ai)return n.UNSIGNED_INT;if(i===En)return n.FLOAT;if(i===Vn)return n.HALF_FLOAT;if(i===ql)return n.ALPHA;if(i===Yl)return n.RGB;if(i===an)return n.RGBA;if(i===as)return n.DEPTH_COMPONENT;if(i===bs)return n.DEPTH_STENCIL;if(i===Zl)return n.RED;if(i===ia)return n.RED_INTEGER;if(i===Jl)return n.RG;if(i===sa)return n.RG_INTEGER;if(i===ra)return n.RGBA_INTEGER;if(i===wr||i===Er||i===Ar||i===Cr)if(o===Ke)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oa||i===aa||i===la||i===ca)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===la)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ha||i===ua||i===da)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ha||i===ua)return o===Ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===da)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fa||i===pa||i===ma||i===ga||i===xa||i===_a||i===va||i===ya||i===Ma||i===Sa||i===ba||i===Ta||i===wa||i===Ea)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fa)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pa)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ma)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ga)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xa)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_a)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===va)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ya)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ma)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sa)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ba)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ta)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wa)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ea)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Aa||i===Ca||i===Ra)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Aa)return o===Ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ra)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ia||i===Pa||i===Da||i===La)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ia)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===La)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ss?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var $x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kx=`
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

}`,xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new or(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new st({vertexShader:$x,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Mt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_c=class extends On{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new xc,p={},T=t.getContextAttributes(),y=null,v=null,C=[],w=[],A=new oe,D=null,b=new Ct;b.viewport=new dt;let S=new Ct;S.viewport=new dt;let I=[b,S],N=new Ho,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=C[Y];return K===void 0&&(K=new ps,C[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=C[Y];return K===void 0&&(K=new ps,C[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=C[Y];return K===void 0&&(K=new ps,C[Y]=K),K.getHandSpace()};function X(Y){let K=w.indexOf(Y.inputSource);if(K===-1)return;let me=C[K];me!==void 0&&(me.update(Y.inputSource,Y.frame,l||o),me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function P(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",W);for(let Y=0;Y<C.length;Y++){let K=w[Y];K!==null&&(w[Y]=null,C[Y].disconnect(K))}z=null,H=null,m.reset();for(let Y in p)delete p[Y];e.setRenderTarget(y),f=null,d=null,u=null,s=null,v=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",P),s.addEventListener("inputsourceschange",W),T.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Pe=null,ve=null;T.depth&&(ve=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=T.stencil?bs:as,Pe=T.stencil?Ss:ai);let Ge={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Ut(d.textureWidth,d.textureHeight,{format:an,type:wn,depthTexture:new Ei(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ut(f.framebufferWidth,f.framebufferHeight,{format:an,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ve.setContext(s),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(Y){for(let K=0;K<Y.removed.length;K++){let me=Y.removed[K],Pe=w.indexOf(me);Pe>=0&&(w[Pe]=null,C[Pe].disconnect(me))}for(let K=0;K<Y.added.length;K++){let me=Y.added[K],Pe=w.indexOf(me);if(Pe===-1){for(let Ge=0;Ge<C.length;Ge++)if(Ge>=w.length){w.push(me),Pe=Ge;break}else if(w[Ge]===null){w[Ge]=me,Pe=Ge;break}if(Pe===-1)break}let ve=C[Pe];ve&&ve.connect(me)}}let O=new U,J=new U;function Q(Y,K,me){O.setFromMatrixPosition(K.matrixWorld),J.setFromMatrixPosition(me.matrixWorld);let Pe=O.distanceTo(J),ve=K.projectionMatrix.elements,Ge=me.projectionMatrix.elements,yt=ve[14]/(ve[10]-1),R=ve[14]/(ve[10]+1),tt=(ve[9]+1)/ve[5],Le=(ve[9]-1)/ve[5],Ce=(ve[8]-1)/ve[0],pe=(Ge[8]+1)/Ge[0],nt=yt*Ce,xe=yt*pe,Oe=Pe/(-Ce+pe),Et=Oe*-Ce;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Et),Y.translateZ(Oe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ve[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let ft=yt+Oe,E=R+Oe,_=nt-Et,k=xe+(Pe-Et),Z=tt*R/E*ft,j=Le*R/E*ft;Y.projectionMatrix.makePerspective(_,k,Z,j,ft,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function he(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let K=Y.near,me=Y.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(me=m.depthFar)),N.near=S.near=b.near=K,N.far=S.far=b.far=me,(z!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,H=N.far),N.layers.mask=Y.layers.mask|6,b.layers.mask=N.layers.mask&3,S.layers.mask=N.layers.mask&5;let Pe=Y.parent,ve=N.cameras;he(N,Pe);for(let Ge=0;Ge<ve.length;Ge++)he(ve[Ge],Pe);ve.length===2?Q(N,b,S):N.projectionMatrix.copy(b.projectionMatrix),Me(Y,N,Pe)};function Me(Y,K,me){me===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ls*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Y){return p[Y]};let Be=null;function Xe(Y,K){if(h=K.getViewerPose(l||o),g=K,h!==null){let me=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Pe=!1;me.length!==N.cameras.length&&(N.cameras.length=0,Pe=!0);for(let R=0;R<me.length;R++){let tt=me[R],Le=null;if(f!==null)Le=f.getViewport(tt);else{let pe=u.getViewSubImage(d,tt);Le=pe.viewport,R===0&&(e.setRenderTargetTextures(v,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(v))}let Ce=I[R];Ce===void 0&&(Ce=new Ct,Ce.layers.enable(R),Ce.viewport=new dt,I[R]=Ce),Ce.matrix.fromArray(tt.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(tt.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Le.x,Le.y,Le.width,Le.height),R===0&&(N.matrix.copy(Ce.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Pe===!0&&N.cameras.push(Ce)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let R=u.getDepthInformation(me[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let R=0;R<me.length;R++){let tt=me[R].camera;if(tt){let Le=p[tt];Le||(Le=new or,p[tt]=Le);let Ce=u.getCameraImage(tt);Le.sourceTexture=Ce}}}}for(let me=0;me<C.length;me++){let Pe=w[me],ve=C[me];Pe!==null&&ve!==void 0&&ve.update(Pe,K,l||o)}Be&&Be(Y,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let Ve=new Wu;Ve.setAnimationLoop(Xe),this.setAnimationLoop=function(Y){Be=Y},this.dispose=function(){}}},Ni=new Sn,jx=new pt;function Qx(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ec(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,T,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=e.get(p),y=T.envMap,v=T.envMapRotation;y&&(m.envMap.value=y,Ni.copy(v),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),m.envMapRotation.value.setFromMatrix4(jx.makeRotationFromEuler(Ni)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,T,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let T=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function e_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,y){let v=y.program;i.uniformBlockBinding(T,v)}function l(T,y){let v=s[T.id];v===void 0&&(g(T),v=h(T),s[T.id]=v,T.addEventListener("dispose",m));let C=y.program;i.updateUBOMapping(T,C);let w=e.render.frame;r[T.id]!==w&&(d(T),r[T.id]=w)}function h(T){let y=u();T.__bindingPointIndex=y;let v=n.createBuffer(),C=T.__size,w=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,C,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let y=s[T.id],v=T.uniforms,C=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,A=v.length;w<A;w++){let D=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,S=D.length;b<S;b++){let I=D[b];if(f(I,w,b,C)===!0){let N=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],H=0;for(let X=0;X<z.length;X++){let P=z[X],W=x(P);typeof P=="number"||typeof P=="boolean"?(I.__data[0]=P,n.bufferSubData(n.UNIFORM_BUFFER,N+H,I.__data)):P.isMatrix3?(I.__data[0]=P.elements[0],I.__data[1]=P.elements[1],I.__data[2]=P.elements[2],I.__data[3]=0,I.__data[4]=P.elements[3],I.__data[5]=P.elements[4],I.__data[6]=P.elements[5],I.__data[7]=0,I.__data[8]=P.elements[6],I.__data[9]=P.elements[7],I.__data[10]=P.elements[8],I.__data[11]=0):(P.toArray(I.__data,H),H+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(T,y,v,C){let w=T.value,A=y+"_"+v;if(C[A]===void 0)return typeof w=="number"||typeof w=="boolean"?C[A]=w:C[A]=w.clone(),!0;{let D=C[A];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return C[A]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function g(T){let y=T.uniforms,v=0,C=16;for(let A=0,D=y.length;A<D;A++){let b=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,I=b.length;S<I;S++){let N=b[S],z=Array.isArray(N.value)?N.value:[N.value];for(let H=0,X=z.length;H<X;H++){let P=z[H],W=x(P),O=v%C,J=O%W.boundary,Q=O+J;v+=J,Q!==0&&C-Q<W.storage&&(v+=C-Q),N.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=W.storage}}}let w=v%C;return w>0&&(v+=C-w),T.__size=v,T.__cache={},this}function x(T){let y={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(y.boundary=4,y.storage=4):T.isVector2?(y.boundary=8,y.storage=8):T.isVector3||T.isColor?(y.boundary=16,y.storage=12):T.isVector4?(y.boundary=16,y.storage=16):T.isMatrix3?(y.boundary=48,y.storage=48):T.isMatrix4?(y.boundary=64,y.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),y}function m(T){let y=T.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let T in s)n.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Oa=class{constructor(e={}){let{canvas:t=du(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,T=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,C=!1;this._outputColorSpace=Jt;let w=0,A=0,D=null,b=-1,S=null,I=new dt,N=new dt,z=null,H=new Ye(0),X=0,P=t.width,W=t.height,O=1,J=null,Q=null,he=new dt(0,0,P,W),Me=new dt(0,0,P,W),Be=!1,Xe=new rr,Ve=!1,Y=!1,K=new pt,me=new U,Pe=new dt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function yt(){return D===null?O:1}let R=i;function tt(M,F){return t.getContext(M,F)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",ee,!1),R===null){let F="webgl2";if(R=tt(F,M),R===null)throw tt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Le,Ce,pe,nt,xe,Oe,Et,ft,E,_,k,Z,j,q,we,se,Se,be,ne,ue,Ie,Te,le,Fe;function L(){Le=new _g(R),Le.init(),Te=new Jx(R,Le),Ce=new ug(R,Le,e,Te),pe=new Yx(R,Le),Ce.reversedDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),nt=new Mg(R),xe=new Ux,Oe=new Zx(R,Le,pe,xe,Ce,Te,nt),Et=new fg(v),ft=new xg(v),E=new Ap(R),le=new cg(R,E),_=new vg(R,E,nt,le),k=new bg(R,_,E,nt),ne=new Sg(R,Ce,Oe),se=new dg(xe),Z=new Lx(v,Et,ft,Le,Ce,le,se),j=new Qx(v,xe),q=new Fx,we=new Vx(Le),be=new lg(v,Et,ft,pe,k,f,c),Se=new Xx(v,k,Ce),Fe=new e_(R,nt,Ce,pe),ue=new hg(R,Le,nt),Ie=new yg(R,Le,nt),nt.programs=Z.programs,v.capabilities=Ce,v.extensions=Le,v.properties=xe,v.renderLists=q,v.shadowMap=Se,v.state=pe,v.info=nt}L();let ie=new _c(v,R);this.xr=ie,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let M=Le.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Le.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(M){M!==void 0&&(O=M,this.setSize(P,W,!1))},this.getSize=function(M){return M.set(P,W)},this.setSize=function(M,F,V=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=M,W=F,t.width=Math.floor(M*O),t.height=Math.floor(F*O),V===!0&&(t.style.width=M+"px",t.style.height=F+"px"),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(P*O,W*O).floor()},this.setDrawingBufferSize=function(M,F,V){P=M,W=F,O=V,t.width=Math.floor(M*V),t.height=Math.floor(F*V),this.setViewport(0,0,M,F)},this.getCurrentViewport=function(M){return M.copy(I)},this.getViewport=function(M){return M.copy(he)},this.setViewport=function(M,F,V,G){M.isVector4?he.set(M.x,M.y,M.z,M.w):he.set(M,F,V,G),pe.viewport(I.copy(he).multiplyScalar(O).round())},this.getScissor=function(M){return M.copy(Me)},this.setScissor=function(M,F,V,G){M.isVector4?Me.set(M.x,M.y,M.z,M.w):Me.set(M,F,V,G),pe.scissor(N.copy(Me).multiplyScalar(O).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(M){pe.setScissorTest(Be=M)},this.setOpaqueSort=function(M){J=M},this.setTransparentSort=function(M){Q=M},this.getClearColor=function(M){return M.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,V=!0){let G=0;if(M){let B=!1;if(D!==null){let te=D.texture.format;B=te===ra||te===sa||te===ia}if(B){let te=D.texture.type,ce=te===wn||te===ai||te===Ms||te===Ss||te===ta||te===na,_e=be.getClearColor(),fe=be.getClearAlpha(),Re=_e.r,De=_e.g,Ee=_e.b;ce?(g[0]=Re,g[1]=De,g[2]=Ee,g[3]=fe,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Re,x[1]=De,x[2]=Ee,x[3]=fe,R.clearBufferiv(R.COLOR,0,x))}else G|=R.COLOR_BUFFER_BIT}F&&(G|=R.DEPTH_BUFFER_BIT),V&&(G|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),be.dispose(),q.dispose(),we.dispose(),xe.dispose(),Et.dispose(),ft.dispose(),k.dispose(),le.dispose(),Fe.dispose(),Z.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",vn),ie.removeEventListener("sessionend",Zc),fi.stop()};function re(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let M=nt.autoReset,F=Se.enabled,V=Se.autoUpdate,G=Se.needsUpdate,B=Se.type;L(),nt.autoReset=M,Se.enabled=F,Se.autoUpdate=V,Se.needsUpdate=G,Se.type=B}function ee(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function $(M){let F=M.target;F.removeEventListener("dispose",$),ye(F)}function ye(M){Ue(M),xe.remove(M)}function Ue(M){let F=xe.get(M).programs;F!==void 0&&(F.forEach(function(V){Z.releaseProgram(V)}),M.isShaderMaterial&&Z.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,V,G,B,te){F===null&&(F=ve);let ce=B.isMesh&&B.matrixWorld.determinant()<0,_e=Zd(M,F,V,G,B);pe.setMaterial(G,ce);let fe=V.index,Re=1;if(G.wireframe===!0){if(fe=_.getWireframeAttribute(V),fe===void 0)return;Re=2}let De=V.drawRange,Ee=V.attributes.position,We=De.start*Re,Qe=(De.start+De.count)*Re;te!==null&&(We=Math.max(We,te.start*Re),Qe=Math.min(Qe,(te.start+te.count)*Re)),fe!==null?(We=Math.max(We,0),Qe=Math.min(Qe,fe.count)):Ee!=null&&(We=Math.max(We,0),Qe=Math.min(Qe,Ee.count));let ut=Qe-We;if(ut<0||ut===1/0)return;le.setup(B,G,_e,V,fe);let rt,et=ue;if(fe!==null&&(rt=E.get(fe),et=Ie,et.setIndex(rt)),B.isMesh)G.wireframe===!0?(pe.setLineWidth(G.wireframeLinewidth*yt()),et.setMode(R.LINES)):et.setMode(R.TRIANGLES);else if(B.isLine){let Ae=G.linewidth;Ae===void 0&&(Ae=1),pe.setLineWidth(Ae*yt()),B.isLineSegments?et.setMode(R.LINES):B.isLineLoop?et.setMode(R.LINE_LOOP):et.setMode(R.LINE_STRIP)}else B.isPoints?et.setMode(R.POINTS):B.isSprite&&et.setMode(R.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)hs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),et.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))et.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ae=B._multiDrawStarts,lt=B._multiDrawCounts,Ze=B._multiDrawCount,Xt=fe?E.get(fe).bytesPerElement:1,Gi=xe.get(G).currentProgram.getUniforms();for(let qt=0;qt<Ze;qt++)Gi.setValue(R,"_gl_DrawID",qt),et.render(Ae[qt]/Xt,lt[qt])}else if(B.isInstancedMesh)et.renderInstances(We,ut,B.count);else if(V.isInstancedBufferGeometry){let Ae=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,lt=Math.min(V.instanceCount,Ae);et.renderInstances(We,ut,lt)}else et.render(We,ut)};function it(M,F,V){M.transparent===!0&&M.side===Tn&&M.forceSinglePass===!1?(M.side=kt,M.needsUpdate=!0,Xr(M,F,V),M.side=Bn,M.needsUpdate=!0,Xr(M,F,V),M.side=Tn):Xr(M,F,V)}this.compile=function(M,F,V=null){V===null&&(V=M),p=we.get(V),p.init(F),y.push(p),V.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),M!==V&&M.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let G=new Set;return M.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let te=B.material;if(te)if(Array.isArray(te))for(let ce=0;ce<te.length;ce++){let _e=te[ce];it(_e,V,B),G.add(_e)}else it(te,V,B),G.add(te)}),p=y.pop(),G},this.compileAsync=function(M,F,V=null){let G=this.compile(M,F,V);return new Promise(B=>{function te(){if(G.forEach(function(ce){xe.get(ce).currentProgram.isReady()&&G.delete(ce)}),G.size===0){B(M);return}setTimeout(te,10)}Le.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let $e=null;function In(M){$e&&$e(M)}function vn(){fi.stop()}function Zc(){fi.start()}let fi=new Wu;fi.setAnimationLoop(In),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(M){$e=M,ie.setAnimationLoop(M),M===null?fi.stop():fi.start()},ie.addEventListener("sessionstart",vn),ie.addEventListener("sessionend",Zc),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(F),F=ie.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,F,D),p=we.get(M,y.length),p.init(F),y.push(p),K.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Xe.setFromProjectionMatrix(K,gn,F.reversedDepth),Y=this.localClippingEnabled,Ve=se.init(this.clippingPlanes,Y),m=q.get(M,T.length),m.init(),T.push(m),ie.enabled===!0&&ie.isPresenting===!0){let te=v.xr.getDepthSensingMesh();te!==null&&ja(te,F,-1/0,v.sortObjects)}ja(M,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(J,Q),Ge=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Ge&&be.addToRenderList(m,M),this.info.render.frame++,Ve===!0&&se.beginShadows();let V=p.state.shadowsArray;Se.render(V,M,F),Ve===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,B=m.transmissive;if(p.setupLights(),F.isArrayCamera){let te=F.cameras;if(B.length>0)for(let ce=0,_e=te.length;ce<_e;ce++){let fe=te[ce];$c(G,B,M,fe)}Ge&&be.render(M);for(let ce=0,_e=te.length;ce<_e;ce++){let fe=te[ce];Jc(m,M,fe,fe.viewport)}}else B.length>0&&$c(G,B,M,F),Ge&&be.render(M),Jc(m,M,F);D!==null&&A===0&&(Oe.updateMultisampleRenderTarget(D),Oe.updateRenderTargetMipmap(D)),M.isScene===!0&&M.onAfterRender(v,M,F),le.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],Ve===!0&&se.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function ja(M,F,V,G){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Xe.intersectsSprite(M)){G&&Pe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(K);let ce=k.update(M),_e=M.material;_e.visible&&m.push(M,ce,_e,V,Pe.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Xe.intersectsObject(M))){let ce=k.update(M),_e=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Pe.copy(M.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Pe.copy(ce.boundingSphere.center)),Pe.applyMatrix4(M.matrixWorld).applyMatrix4(K)),Array.isArray(_e)){let fe=ce.groups;for(let Re=0,De=fe.length;Re<De;Re++){let Ee=fe[Re],We=_e[Ee.materialIndex];We&&We.visible&&m.push(M,ce,We,V,Pe.z,Ee)}}else _e.visible&&m.push(M,ce,_e,V,Pe.z,null)}}let te=M.children;for(let ce=0,_e=te.length;ce<_e;ce++)ja(te[ce],F,V,G)}function Jc(M,F,V,G){let B=M.opaque,te=M.transmissive,ce=M.transparent;p.setupLightsView(V),Ve===!0&&se.setGlobalState(v.clippingPlanes,V),G&&pe.viewport(I.copy(G)),B.length>0&&Wr(B,F,V),te.length>0&&Wr(te,F,V),ce.length>0&&Wr(ce,F,V),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function $c(M,F,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Ut(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?Vn:wn,minFilter:on,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let te=p.state.transmissionRenderTarget[G.id],ce=G.viewport||I;te.setSize(ce.z*v.transmissionResolutionScale,ce.w*v.transmissionResolutionScale);let _e=v.getRenderTarget(),fe=v.getActiveCubeFace(),Re=v.getActiveMipmapLevel();v.setRenderTarget(te),v.getClearColor(H),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),Ge&&be.render(V);let De=v.toneMapping;v.toneMapping=Hn;let Ee=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),Ve===!0&&se.setGlobalState(v.clippingPlanes,G),Wr(M,V,G),Oe.updateMultisampleRenderTarget(te),Oe.updateRenderTargetMipmap(te),Le.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Qe=0,ut=F.length;Qe<ut;Qe++){let rt=F[Qe],et=rt.object,Ae=rt.geometry,lt=rt.material,Ze=rt.group;if(lt.side===Tn&&et.layers.test(G.layers)){let Xt=lt.side;lt.side=kt,lt.needsUpdate=!0,Kc(et,V,G,Ae,lt,Ze),lt.side=Xt,lt.needsUpdate=!0,We=!0}}We===!0&&(Oe.updateMultisampleRenderTarget(te),Oe.updateRenderTargetMipmap(te))}v.setRenderTarget(_e,fe,Re),v.setClearColor(H,X),Ee!==void 0&&(G.viewport=Ee),v.toneMapping=De}function Wr(M,F,V){let G=F.isScene===!0?F.overrideMaterial:null;for(let B=0,te=M.length;B<te;B++){let ce=M[B],_e=ce.object,fe=ce.geometry,Re=ce.group,De=ce.material;De.allowOverride===!0&&G!==null&&(De=G),_e.layers.test(V.layers)&&Kc(_e,F,V,fe,De,Re)}}function Kc(M,F,V,G,B,te){M.onBeforeRender(v,F,V,G,B,te),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),B.onBeforeRender(v,F,V,G,M,te),B.transparent===!0&&B.side===Tn&&B.forceSinglePass===!1?(B.side=kt,B.needsUpdate=!0,v.renderBufferDirect(V,F,G,B,M,te),B.side=Bn,B.needsUpdate=!0,v.renderBufferDirect(V,F,G,B,M,te),B.side=Tn):v.renderBufferDirect(V,F,G,B,M,te),M.onAfterRender(v,F,V,G,B,te)}function Xr(M,F,V){F.isScene!==!0&&(F=ve);let G=xe.get(M),B=p.state.lights,te=p.state.shadowsArray,ce=B.state.version,_e=Z.getParameters(M,B.state,te,F,V),fe=Z.getProgramCacheKey(_e),Re=G.programs;G.environment=M.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(M.isMeshStandardMaterial?ft:Et).get(M.envMap||G.environment),G.envMapRotation=G.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,Re===void 0&&(M.addEventListener("dispose",$),Re=new Map,G.programs=Re);let De=Re.get(fe);if(De!==void 0){if(G.currentProgram===De&&G.lightsStateVersion===ce)return Qc(M,_e),De}else _e.uniforms=Z.getUniforms(M),M.onBeforeCompile(_e,v),De=Z.acquireProgram(_e,fe),Re.set(fe,De),G.uniforms=_e.uniforms;let Ee=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ee.clippingPlanes=se.uniform),Qc(M,_e),G.needsLights=$d(M),G.lightsStateVersion=ce,G.needsLights&&(Ee.ambientLightColor.value=B.state.ambient,Ee.lightProbe.value=B.state.probe,Ee.directionalLights.value=B.state.directional,Ee.directionalLightShadows.value=B.state.directionalShadow,Ee.spotLights.value=B.state.spot,Ee.spotLightShadows.value=B.state.spotShadow,Ee.rectAreaLights.value=B.state.rectArea,Ee.ltc_1.value=B.state.rectAreaLTC1,Ee.ltc_2.value=B.state.rectAreaLTC2,Ee.pointLights.value=B.state.point,Ee.pointLightShadows.value=B.state.pointShadow,Ee.hemisphereLights.value=B.state.hemi,Ee.directionalShadowMap.value=B.state.directionalShadowMap,Ee.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ee.spotShadowMap.value=B.state.spotShadowMap,Ee.spotLightMatrix.value=B.state.spotLightMatrix,Ee.spotLightMap.value=B.state.spotLightMap,Ee.pointShadowMap.value=B.state.pointShadowMap,Ee.pointShadowMatrix.value=B.state.pointShadowMatrix),G.currentProgram=De,G.uniformsList=null,De}function jc(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=Es.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function Qc(M,F){let V=xe.get(M);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Zd(M,F,V,G,B){F.isScene!==!0&&(F=ve),Oe.resetTextureUnits();let te=F.fog,ce=G.isMeshStandardMaterial?F.environment:null,_e=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Si,fe=(G.isMeshStandardMaterial?ft:Et).get(G.envMap||ce),Re=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,De=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ee=!!V.morphAttributes.position,We=!!V.morphAttributes.normal,Qe=!!V.morphAttributes.color,ut=Hn;G.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ut=v.toneMapping);let rt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,et=rt!==void 0?rt.length:0,Ae=xe.get(G),lt=p.state.lights;if(Ve===!0&&(Y===!0||M!==S)){let Bt=M===S&&G.id===b;se.setState(G,M,Bt)}let Ze=!1;G.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==lt.state.version||Ae.outputColorSpace!==_e||B.isBatchedMesh&&Ae.batching===!1||!B.isBatchedMesh&&Ae.batching===!0||B.isBatchedMesh&&Ae.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ae.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ae.instancing===!1||!B.isInstancedMesh&&Ae.instancing===!0||B.isSkinnedMesh&&Ae.skinning===!1||!B.isSkinnedMesh&&Ae.skinning===!0||B.isInstancedMesh&&Ae.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ae.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ae.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ae.instancingMorph===!1&&B.morphTexture!==null||Ae.envMap!==fe||G.fog===!0&&Ae.fog!==te||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==se.numPlanes||Ae.numIntersection!==se.numIntersection)||Ae.vertexAlphas!==Re||Ae.vertexTangents!==De||Ae.morphTargets!==Ee||Ae.morphNormals!==We||Ae.morphColors!==Qe||Ae.toneMapping!==ut||Ae.morphTargetsCount!==et)&&(Ze=!0):(Ze=!0,Ae.__version=G.version);let Xt=Ae.currentProgram;Ze===!0&&(Xt=Xr(G,F,B));let Gi=!1,qt=!1,Hs=!1,ct=Xt.getUniforms(),Qt=Ae.uniforms;if(pe.useProgram(Xt.program)&&(Gi=!0,qt=!0,Hs=!0),G.id!==b&&(b=G.id,qt=!0),Gi||S!==M){pe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ct.setValue(R,"projectionMatrix",M.projectionMatrix),ct.setValue(R,"viewMatrix",M.matrixWorldInverse);let Vt=ct.map.cameraPosition;Vt!==void 0&&Vt.setValue(R,me.setFromMatrixPosition(M.matrixWorld)),Ce.logarithmicDepthBuffer&&ct.setValue(R,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ct.setValue(R,"isOrthographic",M.isOrthographicCamera===!0),S!==M&&(S=M,qt=!0,Hs=!0)}if(B.isSkinnedMesh){ct.setOptional(R,B,"bindMatrix"),ct.setOptional(R,B,"bindMatrixInverse");let Bt=B.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),ct.setValue(R,"boneTexture",Bt.boneTexture,Oe))}B.isBatchedMesh&&(ct.setOptional(R,B,"batchingTexture"),ct.setValue(R,"batchingTexture",B._matricesTexture,Oe),ct.setOptional(R,B,"batchingIdTexture"),ct.setValue(R,"batchingIdTexture",B._indirectTexture,Oe),ct.setOptional(R,B,"batchingColorTexture"),B._colorsTexture!==null&&ct.setValue(R,"batchingColorTexture",B._colorsTexture,Oe));let en=V.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&ne.update(B,V,Xt),(qt||Ae.receiveShadow!==B.receiveShadow)&&(Ae.receiveShadow=B.receiveShadow,ct.setValue(R,"receiveShadow",B.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Qt.envMap.value=fe,Qt.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(Qt.envMapIntensity.value=F.environmentIntensity),qt&&(ct.setValue(R,"toneMappingExposure",v.toneMappingExposure),Ae.needsLights&&Jd(Qt,Hs),te&&G.fog===!0&&j.refreshFogUniforms(Qt,te),j.refreshMaterialUniforms(Qt,G,O,W,p.state.transmissionRenderTarget[M.id]),Es.upload(R,jc(Ae),Qt,Oe)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Es.upload(R,jc(Ae),Qt,Oe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ct.setValue(R,"center",B.center),ct.setValue(R,"modelViewMatrix",B.modelViewMatrix),ct.setValue(R,"normalMatrix",B.normalMatrix),ct.setValue(R,"modelMatrix",B.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Bt=G.uniformsGroups;for(let Vt=0,Qa=Bt.length;Vt<Qa;Vt++){let pi=Bt[Vt];Fe.update(pi,Xt),Fe.bind(pi,Xt)}}return Xt}function Jd(M,F){M.ambientLightColor.needsUpdate=F,M.lightProbe.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function $d(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(M,F,V){let G=xe.get(M);G.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),xe.get(M.texture).__webglTexture=F,xe.get(M.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){let V=xe.get(M);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0};let Kd=R.createFramebuffer();this.setRenderTarget=function(M,F=0,V=0){D=M,w=F,A=V;let G=!0,B=null,te=!1,ce=!1;if(M){let fe=xe.get(M);if(fe.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(R.FRAMEBUFFER,null),G=!1;else if(fe.__webglFramebuffer===void 0)Oe.setupRenderTarget(M);else if(fe.__hasExternalTextures)Oe.rebindTextures(M,xe.get(M.texture).__webglTexture,xe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ee=M.depthTexture;if(fe.__boundDepthTexture!==Ee){if(Ee!==null&&xe.has(Ee)&&(M.width!==Ee.image.width||M.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(M)}}let Re=M.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ce=!0);let De=xe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(De[F])?B=De[F][V]:B=De[F],te=!0):M.samples>0&&Oe.useMultisampledRTT(M)===!1?B=xe.get(M).__webglMultisampledFramebuffer:Array.isArray(De)?B=De[V]:B=De,I.copy(M.viewport),N.copy(M.scissor),z=M.scissorTest}else I.copy(he).multiplyScalar(O).floor(),N.copy(Me).multiplyScalar(O).floor(),z=Be;if(V!==0&&(B=Kd),pe.bindFramebuffer(R.FRAMEBUFFER,B)&&G&&pe.drawBuffers(M,B),pe.viewport(I),pe.scissor(N),pe.setScissorTest(z),te){let fe=xe.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+F,fe.__webglTexture,V)}else if(ce){let fe=F;for(let Re=0;Re<M.textures.length;Re++){let De=xe.get(M.textures[Re]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Re,De.__webglTexture,V,fe)}}else if(M!==null&&V!==0){let fe=xe.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,fe.__webglTexture,V)}b=-1},this.readRenderTargetPixels=function(M,F,V,G,B,te,ce,_e=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=xe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ce!==void 0&&(fe=fe[ce]),fe){pe.bindFramebuffer(R.FRAMEBUFFER,fe);try{let Re=M.textures[_e],De=Re.format,Ee=Re.type;if(!Ce.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(Ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-G&&V>=0&&V<=M.height-B&&(M.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+_e),R.readPixels(F,V,G,B,Te.convert(De),Te.convert(Ee),te))}finally{let Re=D!==null?xe.get(D).__webglFramebuffer:null;pe.bindFramebuffer(R.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(M,F,V,G,B,te,ce,_e=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=xe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ce!==void 0&&(fe=fe[ce]),fe)if(F>=0&&F<=M.width-G&&V>=0&&V<=M.height-B){pe.bindFramebuffer(R.FRAMEBUFFER,fe);let Re=M.textures[_e],De=Re.format,Ee=Re.type;if(!Ce.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,We),R.bufferData(R.PIXEL_PACK_BUFFER,te.byteLength,R.STREAM_READ),M.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+_e),R.readPixels(F,V,G,B,Te.convert(De),Te.convert(Ee),0);let Qe=D!==null?xe.get(D).__webglFramebuffer:null;pe.bindFramebuffer(R.FRAMEBUFFER,Qe);let ut=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await fu(R,ut,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,We),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,te),R.deleteBuffer(We),R.deleteSync(ut),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,V=0){let G=Math.pow(2,-V),B=Math.floor(M.image.width*G),te=Math.floor(M.image.height*G),ce=F!==null?F.x:0,_e=F!==null?F.y:0;Oe.setTexture2D(M,0),R.copyTexSubImage2D(R.TEXTURE_2D,V,0,0,ce,_e,B,te),pe.unbindTexture()};let jd=R.createFramebuffer(),Qd=R.createFramebuffer();this.copyTextureToTexture=function(M,F,V=null,G=null,B=0,te=null){te===null&&(B!==0?(hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=B,B=0):te=0);let ce,_e,fe,Re,De,Ee,We,Qe,ut,rt=M.isCompressedTexture?M.mipmaps[te]:M.image;if(V!==null)ce=V.max.x-V.min.x,_e=V.max.y-V.min.y,fe=V.isBox3?V.max.z-V.min.z:1,Re=V.min.x,De=V.min.y,Ee=V.isBox3?V.min.z:0;else{let en=Math.pow(2,-B);ce=Math.floor(rt.width*en),_e=Math.floor(rt.height*en),M.isDataArrayTexture?fe=rt.depth:M.isData3DTexture?fe=Math.floor(rt.depth*en):fe=1,Re=0,De=0,Ee=0}G!==null?(We=G.x,Qe=G.y,ut=G.z):(We=0,Qe=0,ut=0);let et=Te.convert(F.format),Ae=Te.convert(F.type),lt;F.isData3DTexture?(Oe.setTexture3D(F,0),lt=R.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Oe.setTexture2DArray(F,0),lt=R.TEXTURE_2D_ARRAY):(Oe.setTexture2D(F,0),lt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,F.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,F.unpackAlignment);let Ze=R.getParameter(R.UNPACK_ROW_LENGTH),Xt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Gi=R.getParameter(R.UNPACK_SKIP_PIXELS),qt=R.getParameter(R.UNPACK_SKIP_ROWS),Hs=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,rt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,rt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Re),R.pixelStorei(R.UNPACK_SKIP_ROWS,De),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ee);let ct=M.isDataArrayTexture||M.isData3DTexture,Qt=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){let en=xe.get(M),Bt=xe.get(F),Vt=xe.get(en.__renderTarget),Qa=xe.get(Bt.__renderTarget);pe.bindFramebuffer(R.READ_FRAMEBUFFER,Vt.__webglFramebuffer),pe.bindFramebuffer(R.DRAW_FRAMEBUFFER,Qa.__webglFramebuffer);for(let pi=0;pi<fe;pi++)ct&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,xe.get(M).__webglTexture,B,Ee+pi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,xe.get(F).__webglTexture,te,ut+pi)),R.blitFramebuffer(Re,De,ce,_e,We,Qe,ce,_e,R.DEPTH_BUFFER_BIT,R.NEAREST);pe.bindFramebuffer(R.READ_FRAMEBUFFER,null),pe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(B!==0||M.isRenderTargetTexture||xe.has(M)){let en=xe.get(M),Bt=xe.get(F);pe.bindFramebuffer(R.READ_FRAMEBUFFER,jd),pe.bindFramebuffer(R.DRAW_FRAMEBUFFER,Qd);for(let Vt=0;Vt<fe;Vt++)ct?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,en.__webglTexture,B,Ee+Vt):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,en.__webglTexture,B),Qt?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Bt.__webglTexture,te,ut+Vt):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Bt.__webglTexture,te),B!==0?R.blitFramebuffer(Re,De,ce,_e,We,Qe,ce,_e,R.COLOR_BUFFER_BIT,R.NEAREST):Qt?R.copyTexSubImage3D(lt,te,We,Qe,ut+Vt,Re,De,ce,_e):R.copyTexSubImage2D(lt,te,We,Qe,Re,De,ce,_e);pe.bindFramebuffer(R.READ_FRAMEBUFFER,null),pe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Qt?M.isDataTexture||M.isData3DTexture?R.texSubImage3D(lt,te,We,Qe,ut,ce,_e,fe,et,Ae,rt.data):F.isCompressedArrayTexture?R.compressedTexSubImage3D(lt,te,We,Qe,ut,ce,_e,fe,et,rt.data):R.texSubImage3D(lt,te,We,Qe,ut,ce,_e,fe,et,Ae,rt):M.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,te,We,Qe,ce,_e,et,Ae,rt.data):M.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,te,We,Qe,rt.width,rt.height,et,rt.data):R.texSubImage2D(R.TEXTURE_2D,te,We,Qe,ce,_e,et,Ae,rt);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ze),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Xt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Gi),R.pixelStorei(R.UNPACK_SKIP_ROWS,qt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Hs),te===0&&F.generateMipmaps&&R.generateMipmap(lt),pe.unbindTexture()},this.initRenderTarget=function(M){xe.get(M).__webglFramebuffer===void 0&&Oe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Oe.setTextureCube(M,0):M.isData3DTexture?Oe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Oe.setTexture2DArray(M,0):Oe.setTexture2D(M,0),pe.unbindTexture()},this.resetState=function(){w=0,A=0,D=null,pe.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var yc=`
float hash(vec2 p){
 vec3 p3 = fract(vec3(p.xyx) * .1031);
 p3 += dot(p3, p3.yzx + 33.33);
 return fract((p3.x + p3.y) * p3.z);
}
`,ka=`
varying vec3 N, P;
varying vec2 texCoord;
void main() {
  P = (modelMatrix * vec4(position,1.)).xyz;
  N = mat3(modelMatrix)*normal;
  texCoord = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(P,1.);
}`,It={intensity:{value:1},warmth:{value:1},spill:{value:0},quiet:{value:0},disk:{value:new U(4,0,3)}};function Mc(n){return new st({uniforms:{...It,art:{value:n||null}},vertexColors:!0,defines:n?{PRINTED:1}:{},vertexShader:`varying vec3 base;
`+ka.replace("texCoord = uv;","base=color; texCoord = uv;"),fragmentShader:yc+`
    varying vec3 N, P, base;
    varying vec2 texCoord;
    uniform sampler2D art;
    uniform float intensity, warmth, spill, quiet;
    uniform vec3 disk;
    void main(){
      vec3 ink = base;
      #ifdef PRINTED
        vec4 print = texture2D(art,texCoord);
        if(print.a < .25) discard;
        ink *= print.rgb;
      #endif
      vec3 viewDir=normalize(cameraPosition-P);
      vec3 n=normalize(N);
      if(!gl_FrontFacing) n=-n;
      vec3 k=normalize(vec3(-3.7,6.8,6.4)-P);
      float key=max(0.,dot(n,k));
      vec3 rim=normalize(vec3(3.8,5.2,-2.6)-P);
      float edge=max(0.,dot(n,rim));
      float fresnel=pow(1.-max(0.,dot(n,viewDir)),3.);
      float fleck=hash(floor(gl_FragCoord.xy))-.5;
      float occl = smoothstep(-.18,.32,P.y);
      vec3 lightColor = mix(vec3(.95,.98,1.),vec3(1.,.941,.855),warmth);
      vec3 rimColor=mix(vec3(.56,.73,1.),vec3(1.,.85,.63),warmth);
      vec3 fill=vec3(.216,.223,.226) + .072*n.y + .079*n.z;
      vec3 diffuse=fill + key*lightColor*(.59+.21*smoothstep(0.,3.6,P.y)) + edge*rimColor*.52;
      float sideLight=pow(max(0.,dot(n,normalize(vec3(.65,.1,-1.)))),3.);
      vec3 outColor = ink*diffuse;
      outColor += (.02 + .075*key) * pow(max(0.,dot(n,normalize(k+viewDir))),16.)*lightColor;
      outColor += rimColor*(.36*pow(max(0.,dot(n,normalize(viewDir+rim))),23.)+.14*sideLight);
      outColor += fresnel*(.125*lightColor+.17*rimColor*edge);
      #ifdef DESK
        outColor*=1.-quiet;
      #endif
      outColor *= mix(.29,1.,occl);
      outColor += vec3(.6,.82,1.) * spill * .21 * exp(-2.*length(P-vec3(0.,2.32,1.45)));
      // The overhang and the crease at the base catch very little bounce light.
      if(P.z < 1.3 && P.y<.5 && abs(P.x)<1.34)
        outColor*=1.-.53*smoothstep(.17,.465,P.y);
      #ifdef FLOPPY
        // The lip shades the disk and its label as they enter the drive.
        outColor *= smoothstep(1.26,1.57,P.z);
      #else
        if(P.z<1.5 && P.z>1.43) {
          vec2 offset=(P.xy-disk.xy)*vec2(1.6,5.);
          float shadow=exp(-dot(offset,offset)-2.*abs(disk.z-1.68));
          outColor *= 1.-.53*shadow*smoothstep(1.43,1.48,P.z)*smoothstep(.78,1.1,disk.z);
        }
      #endif
      outColor *= intensity;
      outColor += fleck * (.016+.012*length(ink)) * min(1.,length(outColor)*2.1);
      gl_FragColor = vec4(outColor,1.);
    }`})}var Ju=yc+`
  uniform float intensity, warmth, quiet;
  varying vec3 P;
  float field(vec2 p) {
    vec2 i=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
               mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);
  }
  float poolLight(vec2 p) { return exp(-dot(p,p)); }
  vec3 finish(vec3 c) {
    c=mix(c*vec3(.69,.89,1.11),c,warmth);
    return (c+.019*(hash(gl_FragCoord.xy)-.5))*intensity*(1.-.5*quiet);
  }
`,Cs=-3.35;function $u(n,e){let t=new Je(new Mt(72,36),new st({uniforms:It,vertexShader:ka,fragmentShader:Ju+`
        void main(){
          vec2 p=P.xy;
          float mottling=field(p*1.25)*.44+field(p*4.)*.25+field(p*21.)*.15+field(p*95.)*.16;
          vec3 plaster=vec3(.145,.224,.253)*(.83+.31*mottling);
          // Diffuse, oblique slats broken up by the shadows of the window frame.
          vec2 uv=vec2(p.x-.25*p.y,p.y-.32*p.x);
          float slat=.5+.5*sin(uv.y*9.8+.8);
          float frame=smoothstep(.025,.32,abs(uv.x+1.6));
          float window=smoothstep(-5.2,-2.1,uv.x)*smoothstep(-.9,.92,uv.y)*frame;
          float sky=poolLight((p-vec2(2.6,3.4))*vec2(.16,.30));
          float leaves=field(p*.98)+.42*field(p*3.15);
          vec3 c=plaster*(.72+.66*sky);
          c+=vec3(.39,.38,.29)*window*(.15+.78*slat)*sky*smoothstep(.14,.84,leaves);
          c*=1.-.58*poolLight((p-vec2(-.85,.74))*vec2(.43,.63));
          c*=.47+.53*smoothstep(-.1,1.4,p.y);
          c*=1.-.54*exp(-p.y*11.);
          gl_FragColor=vec4(finish(c),1.);
        }`}));t.position.set(0,18,Cs),n.add(t);let i=new Je(new Mt(72,52),new st({uniforms:{...It,shadows:e},vertexShader:ka,fragmentShader:Ju+`
        uniform sampler2D shadows;
        void main() {
          vec2 p=P.xz;
          float slow=field(p*vec2(.42,1.38));
          float v=p.y+.085*slow+.035*sin(.83*p.x+1.85*p.y);
          float board=floor((p.y+.24)*.93);
          float band=field(vec2(p.x*.68,v*6.));
          float px=fwidth(v);
          float fibres=mix(field(vec2(p.x*2.2,v*58.)),.5,smoothstep(.009,.039,px));
          float pores=mix(field(vec2(p.x*9.,v*183.)),.5,smoothstep(.003,.019,px));
          float rings=sin(92.*v+9.*band+3.*fibres);
          float grain=.17*slow+.3*band+.23*fibres+.19*pores+.14*hash(vec2(board,7.))+.052*rings;
          vec3 wood=mix(vec3(.265,.12,.067),vec3(.599,.373,.215),grain);
          float sky=poolLight((p-vec2(3.,.3))*vec2(.26,.47));
          vec3 c=wood*(vec3(.67,.72,.78)+.43*sky);
          c+=vec3(.117,.15,.17)*sky*(.5+.3*fibres);
          c*=.52+.48*smoothstep(-3.35,-1.25,p.y);
          c*=texture2D(shadows,vec2(p.x,-p.y)/14.+.5).rgb;
          gl_FragColor=vec4(finish(c),1.);
        }`}));i.rotation.x=-Math.PI/2,i.position.y=-.003,n.add(i)}function Ku(n){return new st({uniforms:{...It,art:{value:n},signal:{value:0},live:{value:0}},vertexShader:ka,fragmentShader:yc+`
    varying vec3 N,P;
    varying vec2 texCoord;
    uniform sampler2D art;
    uniform float signal, live;
    void main(){
      vec2 uv=texCoord;
      vec2 off=uv*2.-1.;
      vec3 n=normalize(N);
      vec3 v=normalize(cameraPosition-P);
      vec3 r=reflect(-v,n);
      float f=pow(1.-max(0.,dot(n,v)),2.);
      float curve=dot(off,off);
      // A faint RGB fringe at the outer edges of the phosphor.
      vec2 tc=uv+off*(.0029*curve);
      vec2 bleed=vec2(.00062,0.)*(.3+curve);
      vec3 rgb=vec3(texture2D(art,tc+bleed).r,texture2D(art,tc).g,texture2D(art,tc-bleed).b);
      float density=1.-smoothstep(.0013,.0042,fwidth(tc.y));
      float lines=cos(tc.y*6.28318*292.);
      rgb*=1.-density*.070*(1.+lines);
      // The beam contracts into a bright horizontal line as the program changes.
      // Keep it on the GPU so scrubbing never uploads a canvas for each frame.
      float scan=abs(off.y)-(1.-signal);
      rgb*=1.-smoothstep(-.002,.002,scan);
      rgb+=vec3(.94,.97,.92)*smoothstep(0.,.05,signal)*
        (exp(-abs(scan)*320.)+.24*exp(-abs(scan)*66.));
      float edge=1.-.23*pow(abs(off.y),5.)-.21*pow(abs(off.x),5.)-.082*curve;
      float soft=exp(-2.3*length(off-vec2(-.36,.48)));
      vec3 dark=vec3(.051,.073,.069)+vec3(.056,.062,.061)*soft;
      vec3 color=(dark*(1.-live*.65)+rgb*(1.-signal*.54))*edge;
      // Long reflection of the studio softbox in the convex glass.
      float box=smoothstep(.035,.26,r.y-r.x*.14)*(1.-smoothstep(.41,.73,r.y));
      float band=1.-smoothstep(-.31,.74,r.x);
      float spec=box*band*(.17+.14*smoothstep(.18,.72,-r.x));
      float window=1.-smoothstep(.018,.083,abs(r.x+.78+r.y*.1));
      color+=vec3(.91,.93,.93)*(spec+.057*window+.37*f)*(1.-.76*live);
      color+=vec3(.032,.017,.012)*smoothstep(.6,1.,r.x);
      color+=.018*(hash(gl_FragCoord.xy)-.5);
      gl_FragColor=vec4(color,1.);
    }`})}var Pr=new U;function ln(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Pr.copy(e),Pr[i]=0,Pr.normalize();let l=.5*o/(o+a),h=1-Pr.angleTo(n)/c;return Math.sign(Pr[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Rs=class n extends sn{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new U,l=new U,h=new U(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new U,m=.5/o;for(let p=0,T=0;p<u.length;p+=3,T+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[T+0]=ln(x,l,"z","y",r,i),f[T+1]=1-ln(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),f[T+0]=1-ln(x,l,"z","y",r,i),f[T+1]=1-ln(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),f[T+0]=1-ln(x,l,"x","z",r,e),f[T+1]=ln(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),f[T+0]=1-ln(x,l,"x","z",r,e),f[T+1]=1-ln(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),f[T+0]=1-ln(x,l,"x","y",r,e),f[T+1]=1-ln(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),f[T+0]=ln(x,l,"x","y",r,e),f[T+1]=1-ln(x,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function Qu(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Nt,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=ju(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=ju(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function ju(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new _t(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Xn=Math.PI,ci=15918801,Oi=14207412,ed=4341048,td=(n,e=1)=>new Ye(n).convertLinearToSRGB().multiplyScalar(e).toArray();function Sc([n,e,t,i,s=0,r=0],o=8){let a=[];for(let c=0;c<4;c++){let l=s+(c===0||c===3?1:-1)*(n/2-t),h=r+(c<2?1:-1)*(e/2-t);for(let u=0;u<=o;u++){let d=(c+u/o)*Xn/2;a.push(new oe(l+t*Math.cos(d),h+t*Math.sin(d)))}}return a}function li(n,e,t){let i=[],s=[],r=[],o=[];n.forEach((c,l)=>{let h=Sc(c,t),u=h.length;h.forEach((d,f)=>{if(i.push(d.x,d.y,c[3]),s.push(...td(e,c[6])),o.push(f/u,l/(n.length-1)),l){let g=(l-1)*u+f,x=(l-1)*u+(f+1)%u;r.push(g,x,g+u,g+u,x,x+u)}})});let a=new Nt;return a.setAttribute("position",new at(i,3)),a.setAttribute("color",new at(s,3)),a.setAttribute("uv",new at(o,2)),a.setIndex(r),a.computeVertexNormals(),a}function Tc(n,e=[]){let t=new _s(Sc(n));return t.holes=e.map(i=>new Ai(Sc(i))),new gr(t,8).translate(0,0,n[3])}function hi(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"));let s=new wi(i);return s.anisotropy=4,s}function bc(n,e,t,i,s,r,o=0,a=0,c=0){let l=new Je(new Mt(n,e),Mc(t));return l.position.set(i,s,r),l.rotation.set(o,a,c),l}var qn=class{constructor(){eh(this,"pieces",[])}add(e,t){if(t!==void 0){let i=td(t),s=new Float32Array(e.attributes.position.count*3);for(let r=0;r<s.length;r+=3)s.set(i,r);e.setAttribute("color",new _t(s,3))}this.pieces.push(e.index?e.toNonIndexed():e)}box(e,t,i,s,r,o,a,c=ci,l=0,h=0){let u=s?new Rs(e,t,i,2,s):new sn(e,t,i);this.add(u.rotateX(l).rotateY(h).translate(r,o,a),c)}cable(e,t,i,s=96){let r=new xs(e.map(o=>new U(...o)));this.add(new xr(r,s,t,9,!1),i)}mesh(e){let t=Qu(this.pieces);for(let i of this.pieces)i.dispose();return new Je(t,Mc(e))}};function t_(n,e){n.add(li([[2.31,2.85,.06,-1.39,0,1.934,.74],[2.493,2.987,.094,-1.34,0,1.934],[2.52,3.006,.091,-1.31,0,1.934],[2.603,3.055,.069,.914,0,1.949],[2.602,3.052,.067,.939,0,1.949,.83],[2.59,3.036,.066,.95,0,1.949,.5]],Oi)),n.box(2.34,2.89,.08,.03,0,1.93,-1.37,Oi),n.box(2.58,3,.07,.023,0,1.95,.966,ed),n.box(2.51,.43,2.59,.055,0,.245,-.065,13220775),n.box(2.45,.062,2.5,.028,0,.036,-.056,5852482),n.box(2.55,.045,2.55,.016,0,.45,-.033,6838602);for(let c of[-1,1]){for(let l=0;l<6;l++){let h=.205+l*.063;n.box(.006,.032,1.94,0,c*1.257,h,-.096,3945520),n.box(.008,.009,1.94,0,c*1.257,h-.016,-.096,14734269)}for(let l=0;l<30;l++){let h=-1.192+l*.058,u=3.437+(h+1.31)*.0177,d=1.26+(h+1.31)*.0186;n.box(.489,.014,.034,.003,c*.925,u,h,4866617,.018),n.box(.49,.008,.01,0,c*.926,u+.004,h+.018,14734013),l<23&&(n.box(.006,.19,.032,.003,c*d,u-.193,h,4340533),n.box(.006,.19,.007,0,c*(d+5e-4),u-.193,h+.019,14799805))}n.box(.561,.017,.031,.003,c*.934,3.475,.77,Oi)}n.box(1.03,.013,.53,.006,0,3.453,-.82,3484965,.017),n.box(1.08,.048,.115,.018,0,3.474,-.545,Oi,.017);let t=[2.54,2.793,.043,1.481,0,1.955];n.add(li([[2.6,3.036,.062,.959,0,1.954,.62],[2.652,3.066,.074,.977,0,1.954,1],[2.655,3.066,.074,.999,0,1.954,1],[2.655,3.066,.074,1.349,0,1.954,1],[2.654,3.063,.073,1.38,0,1.954,1],[2.65,3.046,.07,1.397,0,1.954,1],[2.567,2.837,.047,1.473,0,1.955],[2.56,2.819,.045,1.479,0,1.955],t],ci));let i=[2.319,1.882,.051,1.481,0,2.301],s=[1.132,.134,.033,1.481,.525,.942],r=[.215,.217,.012,1.481,-.967,.841];n.add(Tc(t,[i,s,r]),ci),n.add(li([i,[2.298,1.86,.055,1.477,0,2.301,.99],[2.28,1.842,.068,1.465,0,2.301,.97],[2.165,1.697,.147,1.332,0,2.301,.87],[2.16,1.687,.153,1.315,0,2.301,.74],[2.151,1.68,.158,1.266,0,2.301,.41],[2.132,1.656,.17,1.234,0,2.301,.14],[2.02,1.542,.14,1.225,0,2.301,.055]],ci,12)),n.add(li([s,[1.098,.113,.029,1.477,.525,.942,.88],[1.015,.066,.009,1.442,.525,.942,.72],[1.008,.064,.008,1.431,.525,.942,.24],[1.008,.064,.007,1.26,.525,.942,.13]],ci)),n.box(1.048,.152,.017,.008,.525,.942,1.254,854794),n.add(new ar(.013,.013,.006,24).rotateX(Xn/2).translate(1.124,.911,1.482),3223083),n.add(li([r,[.207,.207,.014,1.468,-.967,.841,.47]],Oi)),n.box(.202,.202,.017,.007,-.967,.841,1.47,14734271);let o=hi(240,256,c=>{let l=new Path2D("M122 58C120 32 143 4 171 3C173 32 148 59 122 58 M209 85C193 65 168 57 146 65C131 70 123 77 106 70C72 54 46 65 29 86C-4 125 30 206 65 240C79 253 94 246 109 240C125 234 136 237 149 243C164 250 177 247 187 237C203 221 218 194 221 179C177 159 171 116 209 85Z");c.clip(l),["#6ab446","#ffbb23","#ff7416","#e73e3a","#a44293","#00a6de"].forEach((h,u)=>{c.fillStyle=h,c.fillRect(0,u?91+(u-1)*32:0,240,u?32:91)})});e.add(bc(.138,.15,o,-.966,.844,1.4798));let a=hi(768,140,c=>{c.fillStyle="#423e39",c.font='120px "Times New Roman",serif',c.fillText("Macintosh",1,106),c.font='66px "Times New Roman",serif',c.fillText("Plus",529,105)});e.add(bc(.748,.116,a,-.435,.83,1.482)),n.box(.34,.161,.021,.009,.857,.245,1.235,4537136),n.box(.22,.135,.083,.014,.846,.243,1.254,8549218),n.box(.115,.105,.142,.009,.864,.245,1.322,Oi);for(let c=0;c<4;c++)n.box(.114,.105,.009,0,.864,.245,1.333+c*.017,9404785)}function n_(n){let e=new qn,t=new qn,i=new qn,s=.11,r=.2;e.box(3.33,.136,1.298,.032,0,-.047,0,12102039),e.box(3.324,.024,1.303,.011,0,.013,0,5852227),e.box(3.352,.13,1.332,.037,0,.081,0,ci),e.box(3.046,.031,1.055,.014,0,.15,-.019,7694937),e.box(2.979,.033,1.022,.012,0,.16,-.019,4143152);let o=["\xA7 1 2 3 4 5 6 7 8 9 0 - = delete:1.5","tab:1.5 Q W E R T Y U I O P [ ] |","caps:1.75 A S D F G H J K L ; \u2019 return:1.75","shift:2.25 Z X C V B N M , . / shift:2.25","option:1.25 \u2318:1.25 _:9.5 \u2318:1.25 option:1.25"],a=[];o.forEach((h,u)=>{let d=-1.45;h.split(" ").forEach(f=>{let[g,x="1"]=f.split(":"),m=Number(x)*r,p=d+m/2,T=(u-2)*r-.02,y=.293+Math.pow(u-2.7,2)*.0045,v=g.length>1||g==="\u2318",C=[[m-.002,.2,.012,.136,0,0,.38],[m-.004,.197,.014,.207,0,0,.7],[m-.035,.159,.018,y-.025,0,0,.96],[m-.043,.154,.02,y-.008,0,0,1],[m-.053,.14,.022,y,0,0,1],[m-.066,.127,.015,y+.002,0,0,1]],w=v?12694690:g==="_"?13746856:14865342;if(t.add(li(C,w,4).rotateX(-Xn/2).translate(p,0,T)),t.add(Tc(C.at(-1)).rotateX(-Xn/2).translate(p,0,T),w),g!=="_"){let A=a.length,D=A%8,b=Math.floor(A/8),S=g.length>1?.17:.095,I=new Mt(S,.0835),N=I.attributes.uv;for(let z=0;z<N.count;z++)N.setXY(z,(D+N.getX(z))/8,1-(b+1-N.getY(z))/8);a.push([g,D,b]),i.add(I.rotateX(-Xn/2).translate(p,y+.0029,T),16777215)}d+=m})});let c=hi(1536,768,h=>{h.fillStyle="#392f26",h.textAlign="center",h.textBaseline="middle";for(let[u,d,f]of a)h.font=u.length>1?"500 46px Arial":"600 55px Arial",h.save(),h.translate(d*192+96,f*96+47),h.scale(u.length>1?1:1.75,1),h.fillText(u,0,0,185),h.restore()}),l=new $t;l.add(e.mesh(),t.mesh(),i.mesh(c)),l.position.set(-.09,.18,2.65),l.rotation.x=s,n.add(l)}function i_(n){let e=[[.538,.785,.048,.017,0,0,.6],[.578,.836,.056,.054],[.58,.841,.057,.125],[.56,.831,.053,.202],[.509,.777,.045,.261],[.471,.735,.036,.279]],t=(r,o)=>n.add(r.rotateX(-Xn/2).rotateY(-.116).translate(2.12,0,2.56),o);t(li(e,ci)),t(Tc(e.at(-1)),ci),t(li([[.581,.842,.058,.111,0,0,.55],[.582,.844,.058,.122,0,0,.55]],ed)),n.box(.397,.025,.246,.012,2.143,.277,2.35,5129534,0,-.116),n.box(.369,.04,.219,.018,2.143,.293,2.35,12233881,0,-.116);let i=[[2.16,.133,2.15],[2.22,.086,1.91],[2.47,.028,1.53],[2.97,.025,1.08],[3.04,.025,.55],[2.76,.025,.2],[1.88,.025,-.14],[1.65,.03,-.88],[1.41,.06,-1.43],[.87,.22,-1.56],[.73,.23,-1.32]];n.cable(i,.024,12167572),n.cable(i.map(([r,o,a])=>[r,.001,a]),.03,1446418);let s=[];for(let r=0;r<=168;r++){let o=r/168,a=o*Xn*2*19;s.push([.864-o*.29+.058*Math.sin(a),.205-.025*Math.sin(o*Xn)+.055*Math.cos(a),1.43+o*.59])}n.cable(s,.017,Oi,340)}function nd(n){let e=new $t,t=new qn;t_(t,e),n_(e),i_(t),e.add(t.mesh());let i=new Mt(2.175,1.702,80,64),s=i.attributes.position;for(let o=0;o<s.count;o++){let a=s.getX(o),c=s.getY(o),l=a*a,h=c*c;s.setZ(o,.138-.061*l-.078*h-.013*l*l-.017*h*h)}i.computeVertexNormals();let r=new Je(i,Ku(n));return r.position.set(0,2.301,1.253),e.add(r),{group:e,crt:r}}function id(){let n=new $t,e=new qn;e.box(.933,.04,.958,.012,0,0,0,2696996),e.box(.93,.007,.95,.003,0,-.007,0,5261370),e.box(.48,.043,.335,.009,.056,0,-.312,13157563),e.box(.14,.007,.266,.003,.182,.023,-.331,1513240),e.box(.085,.005,.073,.001,.356,.021,.391,1184531),e.box(.085,.005,.073,.001,-.356,.021,.391,526603);let t=hi(896,512,i=>{i.fillStyle="#efdfbe",i.fillRect(0,0,896,512),i.fillStyle="#ed4c1a",i.fillRect(0,0,896,104),i.fillStyle="#191813",i.font="bold 51px monospace",i.fillText("DUSKRIVER",38,69),i.font="42px monospace",i.fillText("HD",784,67),i.font="italic 120px Georgia",i.fillText("Portfolio",35,290),i.lineWidth=3,i.beginPath(),i.moveTo(40,346),i.lineTo(846,346),i.stroke(),i.font="34px monospace",i.fillText("TANG LEI     /     PERSONAL ARCHIVE",40,433)});n.add(e.mesh(),bc(.669,.441,t,0,.0213,.126,-Xn/2));for(let i of n.children)i.material.defines.FLOPPY=1;return n}function s_(){let n=new qn;n.box(.82,.024,.368,.01,0,.014,0,5452062),n.box(.848,.069,.393,.013,0,.053,0,9982511),n.box(.849,.012,.394,.003,0,.056,0,15643229);for(let t of[-1,1])n.box(.846,.053,.168,.01,0,.107,.112*t,12219463);n.box(.814,.006,.062,0,0,.088,0,2168855);let e=n.mesh();return e.position.set(3.92,0,1.42),e.rotation.y=-.12,e}function r_(){let n=new $t,e=new Je(new Mt(1,1),new Ti({color:1051659,transparent:!0,opacity:.62}));return e.position.set(-.031,0,.014),n.add(e),n.rotation.z=.105,{mount:n,shadow:e}}function o_(n){let{x:e,z:t}=n.position;return hi(1024,1024,i=>{i.fillStyle="#fff",i.fillRect(0,0,1024,1024),i.translate(512,512),i.scale(1024/14,1024/14);function s(r,o,a,c,l,h,u,d=0){i.save(),i.translate(r,o),i.rotate(-d),i.fillStyle="#000",i.globalAlpha=1-(1-u)**(1/24);for(let f=0;f<24;f++){let g=(f/24-.28)*h;i.beginPath(),i.roundRect(-a/2-g,-c/2-g,a+2*g,c+2*g,Math.max(.001,l+g)),i.fill()}i.restore()}s(.17,-.25,2.7,2.72,.39,1.84,.72),s(0,-.04,2.53,2.55,.075,.27,.94),s(-.09,2.61,3.38,1.38,.11,.47,.69),s(-.09,2.65,3.33,1.35,.053,.12,.94),s(2.12,2.52,.64,.86,.1,.41,.67,-.116),s(2.12,2.56,.58,.84,.07,.08,.94,-.116),s(e,t,1.01,.51,.07,.42,.73,n.rotation.y),s(e,t,.85,.393,.02,.09,.98,n.rotation.y)})}function sd(n){let e=s_(),{mount:t,shadow:i}=r_();n.add(e,t),e.traverse(r=>{r.isMesh&&(r.material.defines.DESK=1)});function s(r){if(r<.64)t.position.set(-3.02,4.02,Cs);else if(r<.95)t.position.set(-3.35,3.88,Cs);else if(r<=1.08)t.position.set(-5.13,3.55,Cs);else{let o=Rr.smoothstep(r,1.13,1.6);t.position.set(-5.12-.68*o,2.81-.66*o,Cs)}}return{shadows:{value:o_(e)},arrange:s,stand:e,mount:t,shadow:i}}var cn=n=>Math.min(1,Math.max(0,n));function de(n,e,t){let i=cn((t-n)/(e-n));return i*i*(3-2*i)}var je=(n,e,t)=>n+(e-n)*t;function od(n,e){let r=e?2480:n%5800,o=(a,c)=>je(cn((r-a)/(c-a)),de(a,c,r),.4);return{pen:o(0,650)+o(690,1840)+o(1890,2210),dot:de(2330,2480,r),opacity:de(5800,5150,r),wait:r>=2480&&r<5150?5150-r:0}}var hn=[1.55,2.04,3.88,5.94,7.92],a_=[[.14,.935],[1.37,1.89],[1.91,2.5],[3.45,4.4],[5.58,6.49],[7.56,8.61]];function ad(n,e){for(let[t,i]of a_)if(!(n<t||n>i))return e?i+.006:t-.006;return n}function ld(n,e){if(e)return 0;let t=0;for(let i of hn)t=Math.max(t,de(.13,.011,Math.abs(n-i)));return t}var zi=[[0,.9,1.59,.85,16,15,0,29,6.32,.5,.448,8.25,.5,.455],[.37,.08,1.5,1.1,28,17,-3,33,4.96,.52,.442,5.16,.5,.48],[.95,.48,.96,2.08,35,24,-7,39,2.36,.495,.48,3.25,.51,.48],[1.36,.5,.97,1.84,12,18,-4,41,1.35,.49,.49,1.99,.5,.46],[1.62,.41,.97,1.42,-12,5,0,36,1.07,.56,.54,1.78,.5,.51],[1.96,.07,2.14,1.32,-21,0,3,34,2.71,.476,.59,3.15,.5,.51],[2.35,0,2.3,1.38,-11,4,1.2,30,2.84,.334,.51,2.62,.5,.35],[2.82,0,2.3,1.38,-5,2,0,28,2.6,.312,.488,2.53,.5,.327],[3.46,0,2.3,1.38,-2,1,0,27,2.52,.312,.488,2.5,.5,.324],[3.88,0,2.28,1.36,0,0,-2,36,1.7,.5,.5,2.09,.5,.5],[4.34,0,2.3,1.38,10,-4,-1,30,2.74,.676,.47,2.63,.5,.332],[4.91,0,2.3,1.38,5,-1,0,28,2.6,.69,.488,2.53,.5,.327],[5.63,0,2.3,1.38,2,2,0,27,2.52,.69,.488,2.51,.5,.324],[5.94,0,2.3,1.38,0,6,1,30,2.17,.5,.5,2.3,.5,.48],[6.45,0,2.3,1.38,-10,5,0,28,2.8,.324,.492,2.56,.5,.33],[6.84,0,2.3,1.38,-5,1,0,27,2.65,.312,.49,2.55,.5,.324],[7.58,0,2.3,1.38,-3,0,0,27,2.61,.312,.49,2.55,.5,.325],[7.92,0,2.12,1.25,-19,7,2,33,3.57,.44,.48,3.72,.5,.415],[8.44,.9,1.8,.93,-34,14,1,32,5.44,.29,.47,7.96,.5,.413],[8.83,.9,1.73,.94,-27,9,0,29,5.94,.29,.456,8.25,.5,.344]];function l_(n,e){if(!n||n===zi.length-1)return 0;let[t,i,s]=zi.slice(n-1,n+2),r=(i[e]-t[e])/(i[0]-t[0]),o=(s[e]-i[e])/(s[0]-i[0]);return r*o>0?2*r*o/(r+o):0}var rd=zi.map((n,e)=>n.map((t,i)=>l_(e,i)));function c_(n){let e=0;for(;e<zi.length-2&&zi[e+1][0]<n;)e++;let t=zi[e],i=zi[e+1],s=i[0]-t[0],r=cn((n-t[0])/s);return t.map((o,a)=>je(o,i[a],r*r*(3-2*r))+s*r*(1-r)*((1-r)*rd[e][a]-r*rd[e+1][a]))}function cd(n,e,t,i,s){let[,r,o,a,c,l,h,u,d,f,g,x,m,p]=c_(n);if(t){d=x/Math.min(.68,e),f=m,g=p,e>.7&&(g+=.018*de(.7,1,e)*de(1.25,2.25,n)*de(8.5,7.6,n));let y=de(.96,.48,e)*de(.73,0,n);l+=15*y,c-=6*y,h*=.6}else{let y=de(1.1,0,n),v=de(1.94,2.5,n)*de(7.92,7.58,n),C=de(7.94,8.56,n),w=1.47+.07*y+.236*v+.63*C;d*=Math.max(1,w/e),e>2.12&&(d*=Math.max(.906,2.12/e))}let T=1-.8*de(.4,1,n)*de(8.44,7.86,n);return{x:r,y:o,z:a,az:c+i*T*3,el:l+s*T*1.95,roll:h,fov:u,h:d,u:f,v:g}}var Ha=location.protocol!=="file:"?Promise.resolve(null):new Promise(n=>{let e=document.createElement("script");e.src="offline.js",e.onload=()=>n(window.portfolioImages),e.onerror=()=>n(null),document.head.append(e)});var Is=Array.from({length:9},(n,e)=>"photos/"+(e+1)+".jpg"),Pt=[{id:"home",at:0,name:["\u9996\u9875","Home"]},{id:"music",at:2.82,name:["nsh-music","nsh-music"]},{id:"game",at:4.91,name:["\u957F\u591C\u5B88\u671B\u8005","The Long Watch"]},{id:"source",at:6.84,name:["\u5F00\u6E90\u8D21\u732E","Open source"]},{id:"about",at:8.83,name:["\u5173\u4E8E\u6211","About"]}],ki=[{...Pt[1],url:"https://github.com/Duskriver/nsh-music",shots:[["music-0","\u97F3\u4E50\u5E93","Library"],["music-1","\u6B63\u5728\u64AD\u653E","Now playing"]]},{...Pt[2],url:"https://github.com/eiddiedev/gamejam_mj",shots:[["the-long-watch","\u6807\u9898\u753B\u9762","Title screen"],["watermill-day","\u767D\u5929\u6574\u5907","Daybreak"],["charcoal-kilns-night","\u591C\u91CC\u5B88\u706B","Night watch"]]}],Ps=[{name:"nsh",owner:"longbridge",description:["\u4E3A macOS \u6D6E\u7A97\u4FEE\u590D\u952E\u76D8\u7126\u70B9\u987A\u5E8F\uFF0C\u5E76\u7ED9 nsh check \u589E\u52A0\u6F0F\u8BD1\u548C\u5360\u4F4D\u7B26\u68C0\u67E5\u3002","I fixed keyboard navigation in macOS popovers and added translation checks to nsh check."],links:[["PR #5774","https://github.com/longbridge/nsh/pull/5774"],["PR #3521","https://github.com/longbridge/nsh/pull/3521"]],notes:["macOS \xB7 Tab order","i18n \xB7 Missing keys"]},{name:"mygo",slug:"mygo-music",owner:"egoist",related:["MyGo","https://github.com/egoist/mygo"],description:["\u5728 MyGo Music \u4E2D\u590D\u73B0\u5C01\u9762\u91CD\u590D\u4E0B\u8F7D\u548C\u957F\u97F3\u9891\u9891\u8C31\u5360\u7528\u8FC7\u591A\u5185\u5B58\u7684\u95EE\u9898\uFF0C\u5E76\u63D0\u4EA4\u6D4B\u8BD5\u65B9\u6CD5\u3002","I documented duplicate artwork downloads and excessive memory use for long audio in MyGo Music."],links:[["Issue #18","https://github.com/egoist/mygo-music/issues/18"],["Issue #19","https://github.com/egoist/mygo-music/issues/19"]],notes:["Artwork \xB7 Cache reuse","Audio \xB7 Spectrum history"]},{name:"dsh-opencode-go",owner:"Duskriver",description:["\u628A OpenCode Go \u63A5\u5165 DeepSeek Harness\u3002\u5728\u4F1A\u8BDD\u91CC\u770B\u5269\u4F59\u989D\u5EA6\uFF0C\u5728\u4FA7\u8FB9\u680F\u5207\u6362\u8D26\u53F7\u3001\u56DE\u987E\u7528\u91CF\u3002","My DeepSeek Harness plugin connects OpenCode Go and puts quota estimates and account switching inside the editor."],links:[["GitHub","https://github.com/Duskriver/dsh-opencode-go"],["PR #31","https://github.com/Duskriver/dsh-opencode-go/pull/31"]],notes:["OpenCode Go \xB7 Models","DSH \xB7 Usage & accounts"]}];var Ds=1440,Va=1080;function mt(n,e,t,i,s,r){n.fillStyle=r,n.fillRect(e,t,i,s)}var ud=["  1111111111111111  ","  1              1  ","  1 111111111111 1  ","  1 1          1 1  ","  1 1  1    1  1 1  ","  1 1  1    1  1 1  ","  1 1          1 1  ","  1 1  1    1  1 1  ","  1 1   1111   1 1  ","  1 111111111111 1  ","  1              1  ","  1 11     11111 1  ","  1              1  ","  1111111111111111  ","   1            1   ","   11111111111111   "];function wc(n,e,t,i,s,r){e.forEach((o,a)=>[...o].forEach((c,l)=>{c==="1"&&mt(n,t+(l-o.length/2)*s,i+(a-e.length/2)*s,s+.25,s+.25,r)}))}var hd=["M8 158 C71 133 145 52 119 24 C93 -4 48 115 32 214 C42 178 97 97 120 125 C137 145 90 201 120 211 C145 221 181 173 191 151","M166 179 C233 165 245 115 213 118 C167 120 136 216 196 216 C262 216 373 35 331 18 C298 3 233 216 288 216 C351 217 463 30 423 18 C384 4 330 216 384 216 C412 216 436 179 461 144","M504 123 C459 107 423 211 471 214 C515 218 546 119 505 119 C482 119 511 173 559 144"].map((n,e,t)=>{let i=document.createElementNS("http://www.w3.org/2000/svg","path");i.setAttribute("d",n);let s=new Path2D(t.slice(0,e+1).join(" "));return{path:new Path2D(n),curve:i,length:i.getTotalLength(),complete:s}});function h_(n,{pen:e,dot:t,opacity:i}){n.save(),n.globalAlpha=i,n.translate(710,552),n.rotate(-.066),n.scale(1.62,1.62),n.translate(-311,-127),n.strokeStyle=n.fillStyle="#fffbed",n.lineWidth=16.5,n.lineCap=n.lineJoin="round",n.shadowColor="rgba(240,255,239,.65)",n.shadowBlur=18;let s=Math.floor(e);if(s&&n.stroke(hd[s-1].complete),e>s){let{path:r,curve:o,length:a}=hd[s],c=(e-s)*a;n.setLineDash([c,a]),n.stroke(r);let l=o.getPointAtLength(c);n.shadowColor="#fff6dc",n.shadowBlur=30,n.beginPath(),n.arc(l.x,l.y,8.5,0,Math.PI*2),n.fill()}t>0&&(n.beginPath(),n.arc(563,212,13*t,0,Math.PI*2),n.fill()),n.restore()}function ui(n,e,t,i,s,r={}){n.textAlign=r.align||"left",n.textBaseline="middle",n.font=(r.weight||"500")+" "+s+"px "+(r.font||"Outfit, Arial, sans-serif"),n.fillStyle=r.color||"#11110f",n.fillText(e,t,i)}function dd(n,e){let t="#efede4",i="#141311";mt(n,0,0,Ds,Va,t),n.fillStyle="#46433f";let s=document.createElement("canvas");s.width=s.height=8;let r=s.getContext("2d");mt(r,0,0,4,4,i),mt(r,4,4,4,4,i),n.fillStyle=n.createPattern(s,"repeat"),n.fillRect(0,0,Ds,Va),mt(n,0,0,Ds,94,i),mt(n,0,0,Ds,88,t),wc(n,ud,113,48,4,i),ui(n,"File     Edit     View     Special",193,49,46,{weight:"600"}),ui(n,"duskriver",1340,49,45,{align:"right",weight:"600"}),mt(n,74,129,1320,891,i),mt(n,60,116,1320,891,i),mt(n,67,123,1306,877,t);for(let a=0;a<6;a++)mt(n,150,134+10*a,1200,4,i);mt(n,86,136,48,47,i),mt(n,92,142,36,35,t),n.font="600 44px Outfit,Arial,sans-serif";let o=n.measureText(e).width;mt(n,720-o/2-22,125,o+44,66,t),ui(n,e,720,158,44,{align:"center",weight:"600"}),mt(n,62,195,1315,6,i)}function u_(n,e,t){dd(n,t),mt(n,68,201,1304,799,"#0b0c0c"),e?.naturalWidth&&n.drawImage(e,68,201,1304,799)}function d_(n,e){let t=Ps[e];dd(n,"Open Source"),ui(n,t.owner+" / "+(t.slug||t.name),130,320,69,{weight:"600"}),mt(n,130,386,1180,5,"#211f1c"),t.notes.forEach((i,s)=>{let r=518+s*178;mt(n,129,r-30,78,56,"#22201e"),mt(n,129,r-44,35,16,"#22201e"),mt(n,135,r-24,66,44,"#e8e5dc"),ui(n,i,250,r,54),ui(n,t.links[s][0],1290,r,38,{font:"Mono,monospace",align:"right"})}),mt(n,130,823,1180,4,"#211f1c"),ui(n,"github.com / "+t.owner+" / "+(t.slug||t.name),130,902,41,{font:"Mono,monospace"})}function f_(n){let e=["1111111111111111111","1100000000000000011","1010000000000000101","1001000000000001001","1000100000000010001","1000010000000100001","1000001000001000001","1000000111110000001","1000000000000000001","1000000000000000001","1000000000000000001","1000000000000000001","1111111111111111111"];n.save(),n.shadowColor="rgba(255,237,204,.54)",n.shadowBlur=14,wc(n,e,720,470,18,"#fff3da"),ui(n,"Say hello.",720,747,105,{align:"center",color:"#fff5e3",font:'"Times New Roman",serif',weight:"400"}),n.restore()}function Ga(n){let e=document.createElement("canvas");e.width=Ds,e.height=Va;let t=e.getContext("2d",{alpha:!1}),i={},s="";function r(){s="",n()}function o(c){for(let[l]of ki.flatMap(h=>h.shots)){let h=new Image;h.onload=r,i[l]=h,h.src=c?.[l]||"assets/"+l+".webp"}}Ha.then(o),document.fonts.ready.then(r);function a({mode:c,frame:l,repo:h,language:u,greeting:d}){let f=d?[c,d.pen,d.dot,d.opacity].join("|"):[c,l,h,u].join("|");if(f===s)return!1;if(s=f,mt(t,0,0,Ds,Va,"#000"),c==="hello"&&h_(t,d),c==="boot"&&wc(t,ud,720,540,22,"#f9f4de"),c==="music"||c==="game"){let x=ki[c==="music"?0:1].shots[l][0];u_(t,i[x],c==="music"?"nsh-music":"The Long Watch")}return c==="source"&&d_(t,h),c==="about"&&f_(t),!0}return{canvas:e,draw:a}}function fd(n,e=!1){let t=de(0,.33,n),i=de(.09,.9,n),s=Math.sin(Math.PI*de(0,.93,n)),r=Math.sin(Math.PI*de(.05,.74,n)),o=Math.sin(Math.PI*de(.52,1,n));return{lift:t,sweep:i,pan:de(.015,.98,n),align:de(0,.82,n),focus:de(.13,.88,n),dx:(e?-1:1)*(.037*r-.032*o),dy:e?-.095*s:.12*t*(1-i)+.188*s,pitch:-.125*r+.045*o,yaw:(e?-1:1)*(-.248*r+.078*o),roll:(e?-1:1)*(-.139*r+.048*o),push:.022*o}}function pd(n,e,t,i,s=!1){let{pan:r,roll:o,focus:a}=e;n.x+=(s?-.72:.72)*r+.13*t*a,n.y-=(s?-.25:.17)*r+.083*i*a,n.h*=1-.15*r,n.el+=2.2*r+1.52*i*a,n.az+=(s?-5.2:5.2)*r+3.35*t*a,n.roll+=o*14-.64*t*a,n.fov+=5*r,n.u=je(n.u,.5,r),n.v=je(n.v,.5,r)}function md(n,e){let t=e>1.08,i=.023,s=n*(1-2*i)+2*i,r=Math.min(t?.83:.78,(t?.8:.9)*e/s);return{width:s,height:r,border:i}}var Wa=320,Dr=760;function gd(n,e){let t=-.72*de(0,112,n)+1.72*de(112,240,n)-2*de(240,400,n)+1.42*de(400,534,n)-.53*de(534,640,n)+.11*de(640,Dr,n),i=de(Wa-76,Wa+76,n),s=i<.5?i:i-1,r=de(0,200,n)*de(Dr,405,n),o=Math.sin(Math.PI*Math.abs(s));return{x:e*t*.045,y:.014*r-.008*t*t,roll:-e*t*.155,yaw:e*(.2*t+Math.PI*s),pitch:-.075*r,follow:1-r,scale:1-.12*r-.12*o,glint:e*(i*2-1),speed:o}}function Ec(n){let e=de(.58,1,n.progress)*(n.album.shake?.follow??1);return{yaw:.105*n.lookX*e,pitch:.074*n.lookY*e}}var _n=new U,Ls=new Sr;function Xa(n,e,t,i,s,r=0,o=0){let{motion:a,progress:c}=t,l=e.projectionMatrix.elements,h=-_n.copy(n.position).applyMatrix4(e.matrixWorldInverse).z;if(!c)return h;_n.copy(n.position).project(e);let u=je(i*l[5]/h*(1+.045*a.lift),s,a.sweep)+a.push,d=i*l[5]/u;return _n.x=_n.x*(1-a.sweep)+a.dx/e.aspect,_n.y=_n.y*(1-a.sweep)+a.dy,n.position.set((_n.x+l[8])*d/l[0],(_n.y+l[9])*d/l[5],-d).applyMatrix4(e.matrixWorld),n.quaternion.slerp(e.quaternion,a.align),n.rotateY(a.yaw+.27*r),n.rotateX(a.pitch+.19*o),n.rotateZ(a.roll-.028*r),d}function qa(n,e,t,i,s,r,o){if(!(!i.available&&!i.progress)){n.updateMatrixWorld(),Ls.makeEmpty();for(let a of[-1,1])for(let c of[-1,1])_n.set(a*s/2,c*r/2,o).applyMatrix4(n.matrixWorld).project(e),Ls.expandByPoint({x:(_n.x+1)*.5*t.clientWidth,y:(1-_n.y)*.5*t.clientHeight});i.updateBounds(Ls.min.x,Ls.min.y,Ls.max.x,Ls.max.y)}}var Ya=1.78,p_=1080/1617,xd=(n,e)=>md(n?n.naturalWidth/n.naturalHeight:p_,e);function _d(n,e){let t=xd(n.images[n.index],e);if(n.shake){let i=n.index===n.source?n.target:n.source,{height:s}=xd(n.images[i],e);t.height=je(t.height,Math.min(s,t.height),n.shake.speed)}return t.wallHeight=Math.min(Ya,1.7/t.width),t}function m_(n){return new st({uniforms:n,transparent:!0,vertexShader:`
      varying vec2 st;
      varying float front;
      void main(){
        st=uv;
        front=normal.z;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D picture;
      uniform float width, border, focus, over, quiet, intensity, glint, speed;
      varying vec2 st;
      varying float front;
      float hash(vec2 p){
        vec3 q = fract(vec3(p.xyx)*.1031);
        q += dot(q, q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      void main() {
        if(front<.5) {
          gl_FragColor=vec4(.92,.84,.71,1.);
          return;
        }
        vec2 size=vec2(width,1.);
        vec2 uv=(st*size-border)/(size-2.*border);
        vec2 edge=min(st,1.-st)*size;
        float d=min(edge.x,edge.y)-border;
        float aa=fwidth(d);
        vec3 paper=mix(vec3(.91,.825,.684),vec3(1.,.969,.893),focus);
        paper+=.046*(hash(floor(st*1800.))-.5);
        vec3 ink=texture2D(picture,uv).rgb;
        if(speed>0.) {
          vec2 drag=vec2(.015,-.002)*speed;
          ink=(ink*2.+texture2D(picture,uv+drag).rgb+texture2D(picture,uv-drag).rgb+
              texture2D(picture,uv+2.*drag).rgb+texture2D(picture,uv-2.*drag).rgb)/6.;
        }
        vec3 c=mix(paper,ink,smoothstep(-aa*.5,aa*.5,d));
        c*=mix(vec3(1.,.949,.865)*intensity*(1.-quiet),vec3(1.),focus);
        c+=.075*over;
        // A narrow reflection crosses the glossy paper on the fast stroke.
        float beam=st.x-.5+.22*(st.y-.5)-glint*.87;
        c+=vec3(1.,.91,.73)*speed*(.08+.33*exp(-beam*beam*40.));
        gl_FragColor=vec4(c,1.);
      }`})}function vd(n,e,t,{mount:i,shadow:s}){let r={picture:{value:null},width:{value:1},border:{value:0},focus:{value:0},over:{value:0},speed:{value:0},glint:{value:0},quiet:It.quiet,intensity:It.intensity},o=new Je(new sn(1,1,.006),m_(r));e.add(o);let a=new Map;function c(l){if(!l)return null;if(!a.has(l)){let h=new Rt(l);h.anisotropy=4,h.needsUpdate=!0,a.set(l,h)}return a.get(l)}return function(h){let{album:u,hover:d,motion:f,progress:g}=h,{images:x,index:m,shake:p}=u,{width:T,height:y,border:v,wallHeight:C}=_d(u,t.aspect),w=(Ya-C)/2,A=je(C,Ya,f.sweep),{yaw:D,pitch:b}=Ec(h),S=r;S.picture.value=c(x[m]),S.width.value=T,S.border.value=v,S.focus.value=f.focus,S.over.value=d,S.speed.value=p?.speed??0,S.glint.value=p?.glint??0,s.scale.set(C*T+.016,C+.016,1),s.position.y=w-.044,s.material.opacity=.62*(1-de(0,.18,g)),o.visible=!!x[m],s.visible=o.visible,o.layers.set(f.focus?1:0),o.position.set(0,w,0).applyQuaternion(i.quaternion).add(i.position),o.position.z+=.049+.082*d+.26*f.lift,o.quaternion.copy(i.quaternion),o.rotateX(-.052*d),o.scale.set(A*T,A,1);let I=Xa(o,t,h,A/2,y);return p&&(m!==u.target&&!a.has(x[u.target])&&n.initTexture(c(x[u.target])),o.translateX(p.x*A*T),o.translateY(p.y*A),o.scale.multiplyScalar(p.scale),o.rotateZ(p.roll*Math.min(1,T)),o.rotateX(p.pitch),o.rotateY(p.yaw)),o.rotateY(D),o.rotateX(b),p||qa(o,t,n.domElement,h,1,1,.003),{print:o,distance:I}}}function yd(n,e){if(!e.available)return;let{album:t,motion:i}=e,{shake:s}=t,r=t.images[t.index];if(!r)return;let{width:o,height:a,border:c,wallHeight:l}=_d(t,innerWidth/innerHeight),{yaw:h,pitch:u}=Ec(e),d=je(Math.min(innerWidth*.22,innerHeight*.21)*l/Ya,a*innerHeight,i.sweep),f=d*o,g=innerWidth*je(.2,.5,i.sweep)-f/2+(s?.x??0)*f,x=innerHeight*je(.24,.5,i.sweep)-d/2-(s?.y??0)*d;s||e.updateBounds(g,x,g+f,x+d);let m=s?`scale(${s.scale}) rotate(${-s.roll*Math.min(1,o)}rad) rotateX(${-s.pitch}rad) rotateY(${s.yaw}rad)`:`rotate(${-.105*(1-i.align)+i.roll}rad)`;Object.assign(n.style,{width:f+"px",height:d+"px",borderWidth:d*c+"px",backgroundImage:"url("+r.src+")",transform:`translate3d(${g}px,${x}px,0) perspective(${Math.max(900,d*2)}px) ${m} rotateY(${h}rad) rotateX(${-u}rad)`})}function Md(n,e,t){let i=new Ut(1,1,{depthTexture:new Ei(1,1),generateMipmaps:!0,minFilter:on}),s={room:{value:i.texture},depth:{value:i.depthTexture},clip:{value:new oe(t.near,t.far)},pixels:{value:new oe},tilt:{value:new oe},distanceToPrint:{value:1},iris:{value:0}},r=new xn,o=new kn,a=new Je(new Mt(2,2),new st({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:`
        varying vec2 vUv;
        void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D room,depth;
        uniform vec2 clip, pixels, tilt;
        uniform float iris, distanceToPrint;
        void main() {
          float z=texture2D(depth,vUv).x;
          float d=clip.x*clip.y / (clip.y-z*(clip.y-clip.x));
          vec2 uv=vUv-.5;
          float plane=distanceToPrint*(1.+.37*dot(tilt,uv));
          float coc=clamp(abs(1.-plane/d),0.,1.);
          float radius=iris*min(pixels.x,pixels.y)*(.009+.034*coc);
          float level=max(0.,log2(max(1.,radius*.48)));
          vec2 delta=radius/pixels;
          vec2 spin=vec2(1.,0.);
          vec3 sum=vec3(0.);
          // Give bright points extra weight across the soft circular aperture.
          for(int i=0;i<12;i++){
            vec2 pos=spin*sqrt((float(i)+.5)/12.);
            vec3 color=textureLod(room,vUv+pos*delta,level).rgb;
            sum+=color*color;
            spin=mat2(-.73737,.67549,-.67549,-.73737)*spin;
          }
          vec3 c=sqrt(sum/12.);
          vec3 dusk=c*vec3(.48,.52,.66)+vec3(.011,.017,.041);
          dusk*=1.-.71*dot(uv,uv);
          gl_FragColor=vec4(mix(c,dusk,iris),1.);
        }`}));a.frustumCulled=!1,r.add(a);let c="";return function(h,u,d){let{motion:f,lookX:g,lookY:x,progress:m}=u;if(h.layers.set(f.focus?1:0),!f.focus){c="",n.render(e,t);return}let{width:p,height:T}=n.domElement,y=Math.min(1,Math.sqrt(155e4/(p*T))),v=Math.round(p*y),C=Math.round(T*y);i.setSize(v,C),s.pixels.value.set(v,C),s.tilt.value.set(g,-x),s.iris.value=f.focus,s.distanceToPrint.value=d;let w=[v,C,g,x].join("|");(m<1||c!==w)&&(n.setRenderTarget(i),n.render(e,t),n.setRenderTarget(null),c=m===1?w:""),n.render(r,o),n.autoClear=!1,t.layers.set(1),n.render(e,t),t.layers.set(0),n.autoClear=!0}}var di=1900,bd=1950,g_=824,x_=2470,__=1454,Ac=.74;function Td(){return new Promise((n,e)=>{let t=document.createElement("script");t.src="assets/night-data.js",t.onload=()=>{let i=window.duskriverNight;delete window.duskriverNight,t.remove(),i?n(i):e(Error("Missing star field"))},t.onerror=()=>{t.remove(),e(Error("Could not load star field"))},document.head.append(t)})}async function v_(n){let e;if(Uint8Array.fromBase64)e=Uint8Array.fromBase64(n);else{let d=atob(n);e=new Uint8Array(d.length);for(let f=0;f<d.length;f++)e[f]=d.charCodeAt(f)}if(!e.length||e.length%16)throw Error("Invalid star field");let t=e.length/16,i=new DataView(e.buffer,e.byteOffset,e.byteLength),{sin:s,cos:r}=Math,o=Float32Array.from({length:256},(d,f)=>2**((f-48)/24)),a=new Float32Array(t*3),c=new Float32Array(t*2),l=new Float32Array(t*3),h=new Float32Array(t*3),u=new Float32Array(t*4);for(let d=0;d<t;d++){d%32768===0&&await new Promise(requestAnimationFrame);let f=d*16,g=d*3,x=f+12,m=i.getUint16(f,!0)/16-1200+.5-g_,p=bd-(i.getUint16(f+2,!0)/16-512+.5),T=i.getUint16(f+4,!0),y=T<=48e3?T/32e3:1.5+(T-48e3)/913;a[g]=m*y,a[g+1]=p*y,a[g+2]=di*(1-y);let v=o[e[f+6]]*y,C=o[e[f+7]]*y,w=o[e[f+11]]*y,A=e[f+8]*Math.PI/256,D=r(A),b=s(A),S=(e[f+9]-128)/27,I=(e[f+10]-128)/27,N=-(S*D+I*b)*v,z=-(-S*b+I*D)*C,H=-w,X=D*v-m/di*N,P=-b*C-m/di*z,W=-m/di*H,O=-b*v-p/di*N,J=-D*C-p/di*z,Q=-p/di*H;l[g]=X*X+P*P+W*W,l[g+1]=X*O+P*J+W*Q,l[g+2]=X*N+P*z+W*H,h[g]=O*O+J*J+Q*Q,h[g+1]=O*N+J*z+Q*H,h[g+2]=N*N+z*z+H*H;let he=e[f+15],Me=he&15,Be=he>>4,Xe=Me>7?(Me-7)*(.961/8):0,Ve=Xe?Xe/(.88*255):2**(Me-5)/255,Y=Xe?0:128;u[4*d]=(e[x]-Y)*Ve,u[4*d+1]=(e[x+1]-Y)*Ve,u[4*d+2]=(e[x+2]-Y)*Ve,u[4*d+3]=Xe,c[2*d]=Be,c[2*d+1]=(Math.imul(d,1655298541)>>>0)/4294967296}return{pos:a,ca:l,cb:h,rgba:u,meta:c}}var y_=`
attribute vec3 center;
attribute vec3 covA;
attribute vec3 covB;
attribute vec4 radiance;
attribute vec2 detail;
uniform float seconds, aperture;
uniform vec2 viewportPx;
varying vec2 offset;
varying vec4 color;
const float PI = 3.14159265359;
float ribbon(float u){
  return 930.-97.*u-203.*sin(6.2831853*u+.12)*sin(PI*u)-58.*sin(PI*u);
}
float twinkle(float t,float seed){
  float phase=seed*319.4;
  float breath=.82+.54*sin(t*(1.6+seed*2.65)+phase)+.26*sin(t*5.4+seed*73.);
  float glint=pow(.5+.5*sin(t*(.91+seed*.81)+seed*167.3),18.);
  return max(.14,breath)+1.82*glint;
}
void main() {
  float kind=detail.x, seed=detail.y;
  float t=seconds, wave=seed*6.2831853;
  vec3 p=center;
  float depthFactor=1.0-p.z/1900.;
  float gain=1.0, turn=0.0;
  vec4 pigment=radiance;
  mat3 R=mat3(1.);
  if (kind<2.5 || (kind>13.5&&kind<14.5)) {
    // Orbital motion. The disc drifts through a more distant shell.
    // The time-dependent shear is bounded to keep the arms intact.
    vec2 axis=vec2(9.5,863.5)*depthFactor;
    vec2 r=p.xy-axis;
    float dist=length(r)/depthFactor;
    float inner=1.-smoothstep(40.,870.,dist);
    turn=t*.022+inner*(.115*sin(.114*t)+.051*sin(.185*t));
    if(kind>13.5){
      turn=.075*sin(.077*t)+.038*sin(.093*t);
      float footprint=(covA.x+covB.x)/(depthFactor*depthFactor);
      float point=(1.-smoothstep(18.,68.,footprint))*smoothstep(.058,.20,max(max(pigment.r,pigment.g),pigment.b));
      gain=mix(1.,twinkle(t,seed),point);
    }else if(kind>1.5){
      // Dust flows faster through each arm. Fade at the end of each orbit segment.
      float k=fract(seed*73.4+t*(.069+.073*seed));
      turn+=(k-.5)*(.36+inner*.47);
      r*=1.+.095*(.5-k);
      gain=pow(max(0.,sin(PI*k)),1.45)*(.86+twinkle(t,seed)*.73);
    }else if(kind>.5){
      gain=twinkle(t,seed);
    }
    float c=cos(turn),s=sin(turn);
    R=mat3(c,s,0.,-s,c,0.,0.,0.,1.);
    p.xy=axis+(R*vec3(r,0.)).xy;
  } else if(kind<3.5) {
    gain+=.115*sin(t*.95+p.y*.006);
  } else if(kind>8.5 && kind<9.5) {
    gain=1.12+.58*sin(t*2.31+p.y*.163)+.30*cos(t*3.1+p.x*.35);
  } else if(kind>10.5 && kind<11.5) {
    float k=fract(seed*83.+t*(.057+.079*seed));
    p.y+=(k-.5)*107.;
    p.x+=sin(wave*97.+k*4.2)*13.+k*11.;
    gain=pow(max(0.,sin(PI*k)),1.45)*(.56+.25*sin(t*2.9+wave)+twinkle(t,seed)*.41);
  } else if(kind>11.5 && kind<12.5) {
    gain=.34+2.*pow(max(0.,sin(wave*19.+t*(1.36+1.46*seed))),4.);
  } else if(kind>12.5 && kind<13.5) {
    float k=fract(seed*125.+t*(.042+seed*.062));
    p.y-=(k-.5)*320.*depthFactor;
    p.x+=(sin(k*5.6+wave)*37.+k*41.)*depthFactor;
    gain=pow(max(0.,sin(k*PI)),1.8)*(.61+.33*sin(wave+t*1.88));
  } else if(kind>14.5 && depthFactor>9.5){
    // Each meteor appears briefly, with a trail that fades from the head back.
    float id=floor(depthFactor+.5)-10.;
    vec2 start=id<.5?vec2(540,794):id<1.5?vec2(1647,1004):vec2(1390,677);
    vec2 run=id<.5?vec2(-541,375):id<1.5?vec2(-617,277):vec2(-570,395);
    float lag=clamp((p.x/depthFactor+823.5)/1000.,0.,1.);
    float f=(mod(t+37.-(id<.5?2.9:id<1.5?15.1:29.4),37.)-lag*.56)/1.55;
    if(f<=0.||f>=1.){
      gl_Position=vec4(2.,2.,2.,1.);color=vec4(0.);offset=vec2(0.);return;
    }
    vec2 trail=start+run*f;
    p.xy=vec2(trail.x-823.5,1949.5-trail.y)*depthFactor;
    gain=pow(max(sin(f*PI),0.),1.4)*(1.-smoothstep(.61,.99,f+lag*.30));
  } else if(kind>14.5) {
    // The path starts at the tree's star and curves up into the galaxy.
    float u0=clamp((p.y/depthFactor-209.5)/654.,0.,1.);
    float u=fract(u0+t*(.034+.057*seed));
    float d=1./mix(.907,.124,u);
    float spread0=4.+46.*pow(u0,.64);
    float spread=4.+46.*pow(u,.64);
    float across=(p.x/depthFactor+823.5-ribbon(u0))/spread0;
    float dx=across*(spread*.94)+sin(u*15.+seed*131.+t*.43)*spread*.47;
    float x=ribbon(u)-823.5+dx+sin(t*.53+u*11.)*22.*sin(PI*u);
    float y=209.5+u*654.+sin(u*9.+wave*3.)*spread*.42;
    p=vec3(vec2(x,y)*d,1900.*(1.-d));
    R*=d/depthFactor;
    gain=(.72+.84*twinkle(t,seed))*smoothstep(0.,.077,u)*(1.-smoothstep(.41,1.,u));
    vec3 hue=mix(mix(vec3(1.,.55,.20),vec3(1.,.93,.73),fract(seed*19.)),
                 mix(vec3(.52,.82,1.),vec3(1.,.68,.95),fract(seed*37.)),smoothstep(.25,.85,u));
    pigment.rgb=hue*max(max(pigment.r,pigment.g),pigment.b);
  }
  vec3 eye=(modelViewMatrix*vec4(p,1.)).xyz;
  float z=-eye.z;
  vec4 clip=projectionMatrix*vec4(eye,1.);
  float reach=4.6*max(projectionMatrix[0][0],projectionMatrix[1][1])*sqrt(covA.x+covB.x+covB.z);
  if(z<1.||any(greaterThan(abs(clip.xy),vec2(1.012*z+reach)))){
    gl_Position=vec4(2.,2.,2.,1.); color=vec4(0.); offset=vec2(0.); return;
  }
  mat3 C=mat3(covA.x,covA.y,covA.z,
              covA.y,covB.x,covB.y,
              covA.z,covB.y,covB.z);
  // Project a general 3D covariance with the perspective Jacobian.
  float scale=.5*viewportPx.y*projectionMatrix[1][1]/z;
  mat3 viewR=mat3(modelViewMatrix)*R;
  vec3 jx=(vec3(1.,0.,eye.x/z)*scale)*viewR;
  vec3 jy=(vec3(0.,1.,eye.y/z)*scale)*viewR;
  float a=dot(jx,C*jx);
  float b=dot(jx,C*jy);
  float d=dot(jy,C*jy);
  float determinant=max(1.e-11,a*d-b*b);
  // Pixel footprint, compensated so subpixel stars retain their energy.
  float blur=radiance.a>0.?.083:.124;
  // Keep the deer, tree and bright galactic core in focus. Far light
  // and nearby snow soften towards the receding edge as the card banks.
  float coc = abs(1. - 1. / max(depthFactor,.35)) * aperture * viewportPx.y * .00078;
  blur += coc*coc*smoothstep(.16,.96,length(clip.xy/z));
  a+=blur; d+=blur;
  gain*=sqrt(determinant/max(1.e-10,a*d-b*b));
  float mid=.5*(a+d), leg=length(vec2(.5*(a-d),b));
  float lambda=mid+leg, minor=max(blur,mid-leg);
  vec2 major=abs(b)>.000001?normalize(a>d?vec2(lambda-d,b):vec2(b,lambda-a)):(a>d?vec2(1,0):vec2(0,1));
  offset=position.xy*3.16;
  vec2 px=major*(sqrt(lambda)*offset.x)+vec2(-major.y,major.x)*(sqrt(minor)*offset.y);
  color=pigment*gain;
  gl_Position=clip;
  gl_Position.xy+=px*2.*clip.w/viewportPx;
}`,M_=`
varying vec2 offset;
varying vec4 color;
void main(){
  float d=dot(offset,offset);
  if(d>10.)discard;
  gl_FragColor=color*exp(-.5*d);
}`,Sd=`
varying vec2 vUv;
void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}`,S_=`
uniform sampler2D from;
uniform vec2 stepPx;
uniform float first;
varying vec2 vUv;
vec3 tap(vec2 dx){
  vec3 c=texture2D(from,vUv+dx*stepPx).rgb;
  if(first>.5){
    float brightness=max(c.r,max(c.g,c.b));
    c=max(c,0.)*smoothstep(.20,.78,brightness);
    c/=1.+1.52*max(0.,brightness-.80);
  }
  return c;
}
void main(){
  vec3 s=tap(vec2(-1.,-1.))+tap(vec2(1.,-1.))+tap(vec2(1.,1.))+tap(vec2(-1.,1.));
  gl_FragColor=vec4(s*.25,1.);
}`,b_=`
uniform sampler2D picture;
uniform sampler2D tight;
uniform sampler2D mediumGlow;
uniform sampler2D wide;
uniform vec2 viewportPx;
uniform float grain;
varying vec2 vUv;
float noise(vec2 p) {
  vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
  p3+=dot(p3,p3.yzx+19.19);
  return fract((p3.x+p3.y)*p3.z);
}
vec3 scene(vec2 uv) {
  vec4 layer=texture2D(picture,uv);
  return layer.rgb+(1.-layer.a)*vec3(10.,12.,32.)/255.;
}
vec3 soft(sampler2D img,vec2 delta){
  return .25*(texture2D(img,vUv+delta).rgb+texture2D(img,vUv-delta).rgb+
              texture2D(img,vUv+vec2(-delta.x,delta.y)).rgb+
              texture2D(img,vUv+vec2(delta.x,-delta.y)).rgb);
}
void main(){
  vec2 texel=1./viewportPx;
  vec3 c=scene(vUv);
  vec3 mist=soft(tight,2.41*texel)*.26+soft(mediumGlow,8.2*texel)*.32+
            soft(wide,27.5*texel)*.42;
  float m=max(mist.r,max(mist.g,mist.b));
  vec3 flash=mist*(1.32/(1.+m*3.8));
  vec3 scatter=mix(vec3(.74,.97,1.35),vec3(1.24,.77,.52),smoothstep(-.03,.071,mist.r-mist.b));
  c+=max(vec3(0.),1.-c*1.08)*flash*scatter;
  c=max(vec3(0.),c);
  // Retain warm highlight detail and a few clear diamond-white points.
  vec3 excess=max(c-.87,0.);
  c=min(c,.87)+.147*(1.-exp(-excess*11.0));
  vec2 p=gl_FragCoord.xy;
  float n=noise(p)+noise(p+117.49)-1.;
  vec3 tint=vec3(noise(p+32.71),noise(p+63.21),noise(p+7.72))-.5;
  c+=(n*.021+tint*.018)*grain;
  c*=1.-.16*smoothstep(.60,1.39,length(2.*vUv-1.));
  gl_FragColor=vec4(c,1.);
}`;async function wd(n,e){let t=await v_(e),i=t.pos.length/3,s=new xn,r=new Ct(45,1,1,6e4),o=new oe,a={viewportPx:{value:o},seconds:{value:0},aperture:{value:0}},c=new yr;c.setAttribute("position",new _t(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),c.setIndex([0,1,2,0,2,3]),c.instanceCount=i;for(let[A,D,b]of[["center","pos",3],["covA","ca",3],["covB","cb",3],["radiance","rgba",4],["detail","meta",2]])c.setAttribute(A,new ms(t[D],b));let l=new st({uniforms:a,vertexShader:y_,fragmentShader:M_,transparent:!0,blending:Vo,blendEquation:Mn,blendSrc:Go,blendDst:os,depthTest:!1,depthWrite:!1,toneMapped:!1}),h=new Je(c,l);h.frustumCulled=!1,s.add(h);let u=new Ut(1,1,{type:Vn,depthBuffer:!1,stencilBuffer:!1,minFilter:zt,magFilter:zt,generateMipmaps:!1}),d=new xn,f=new kn,g=Array.from({length:6},()=>new Ut(1,1,{type:Vn,depthBuffer:!1,stencilBuffer:!1,minFilter:Gt,magFilter:Gt,generateMipmaps:!1})),x=new xn,m={from:{value:u.texture},stepPx:{value:new oe},first:{value:1}},p=new Je(new Mt(2,2),new st({uniforms:m,vertexShader:Sd,fragmentShader:S_,blending:rn,depthWrite:!1,depthTest:!1,toneMapped:!1}));p.frustumCulled=!1,x.add(p);let T={picture:{value:u.texture},viewportPx:{value:o},grain:{value:1},tight:{value:g[1].texture},mediumGlow:{value:g[3].texture},wide:{value:g[5].texture}},y=new Je(new Mt(2,2),new st({uniforms:T,vertexShader:Sd,fragmentShader:b_,depthTest:!1,depthWrite:!1,blending:rn,toneMapped:!1}));y.frustumCulled=!1,d.add(y);let v=new Ut(1,1,{depthBuffer:!1,generateMipmaps:!0,minFilter:on});function C(A){if(A===v.height)return;let D=Math.round(A*Ac);o.set(D,A),v.setSize(D,A),u.setSize(D,A);for(let b=0;b<g.length;b++){let S=2**(b+1);g[b].setSize(Math.max(1,Math.round(D/S)),Math.max(1,Math.round(A/S)))}T.grain.value=Rr.clamp(D/1120,.74,1.19)}function w(A,D,b,S,I){C(A);let N=A/x_*I,z=(b*166+Math.sin(.138*D)*7.8+Math.sin(.258*D)*2.15)/I,H=(-S*87+Math.sin(.114*D)*3.7)/I,X=di*(1-.138*(1-1/I)),P=z*N,W=((__-bd)/I-56*(1-1/I)+H)*N,O=X*N;a.aperture.value=Math.hypot(b,S);let{x:J,y:Q}=o;r.position.set(z,H,X),r.aspect=J/Q,r.fov=2*Math.atan(Q/(2*O))*180/Math.PI,r.updateProjectionMatrix(),r.projectionMatrix.elements[8]=-2*P/J,r.projectionMatrix.elements[9]=-2*W/Q,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),a.seconds.value=D,n.setRenderTarget(u),n.render(s,r);let he=u;for(let Me=0;Me<g.length;Me++){m.from.value=he.texture,m.first.value=Me===0?1:0;let Be=Me===0?.5:.731;m.stepPx.value.set(Be/he.width,Be/he.height),n.setRenderTarget(g[Me]),n.render(x,f),he=g[Me]}n.setRenderTarget(v),n.render(d,f),n.setRenderTarget(null)}return{texture:v.texture,draw:w}}var Za="data:image/webp;base64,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";var Ur=1.12,Rc=.037,Ad=.118,Lr=Ur*((1-Rc*2)/Ac+Rc+Ad),Cc=-.245;function Ed(n){return hi(1440,170,e=>{e.textAlign="center",e.textBaseline="middle",e.fillStyle=e.strokeStyle="#fff",e.lineWidth=2,e.font=n?'italic 63px Georgia, "Times New Roman", serif':'65px "Songti SC", "STSong", "Noto Serif CJK SC", serif',n?e.fillText("Under the Stars",720,86):[..."\u661F\u6CB3\u4E4B\u4E0B"].forEach((t,i)=>e.fillText(t,720+108*(i-1.5),89));for(let t of[-1,1]){e.save(),e.translate(720,85),e.scale(t,1),e.beginPath(),e.moveTo(268,0),e.lineTo(462,0),e.stroke(),e.beginPath(),e.arc(480,0,3.3,0,2*Math.PI),e.fill(),e.translate(525,0),e.beginPath(),e.moveTo(0,-32);for(let i=0;i<4;i++)e.quadraticCurveTo(2,-2,32,0),e.rotate(Math.PI/2);e.fill(),e.restore()}})}function w_(n){let e=new vr().load(Za,n);return e.anisotropy=4,new st({uniforms:{cover:{value:e},live:{value:e},ink:{value:null},reveal:{value:0},focus:{value:0},over:{value:0},seconds:{value:0},turn:{value:new oe},extent:{value:new oe(Ur,Lr)},margins:{value:new oe(Rc,Ad)},quiet:It.quiet,intensity:It.intensity},vertexShader:`
      varying vec3 n, local;
      void main() {
        n=normalMatrix*normal;
        local=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D cover,live,ink;
      uniform vec2 extent, margins, turn;
      uniform float reveal,focus,over,seconds,quiet,intensity;
      varying vec3 n,local;
      float grain(vec2 p) {
        vec3 p3=fract(vec3(p.xyx)*.1031);
        p3+=dot(p3,p3.yzx+33.33);
        return fract((p3.x+p3.y)*p3.z)-.5;
      }
      float glint(vec2 p) {
        vec2 rays=abs(p);
        return exp(-18.*length(p))*.42+exp(-min(rays.x,rays.y)*295.-max(rays.x,rays.y)*23.);
      }
      void main() {
        vec2 uv=local.xy/extent.x+vec2(.5,.5*extent.y/extent.x);
        float border=margins.x, foot=margins.y;
        vec2 size=vec2(1.-2.*border,extent.y/extent.x-foot-border);
        vec2 st=(uv-vec2(border,foot))/size;
        vec2 edge=min(st,1.-st)*size;
        float d=min(edge.x,edge.y);
        float aa=max(fwidth(d),.0001);
        float printed=smoothstep(-.48*aa,.48*aa,d);
        vec3 normalEye=normalize(n);
        float light=.89+.18*dot(normalEye,normalize(vec3(-.62,.84,.64)));
        float fiber=grain(floor(uv*1600.))+.36*grain(floor(uv*520.));
        float gleam=uv.x+.38*uv.y-.75+.94*turn.x+.24*turn.y+1.75*(.5-focus);
        float shine=exp(-gleam*gleam*21.);
        vec3 paper=mix(vec3(.96,.884,.742),vec3(1.,.962,.876),focus);
        paper*=light*(.79+.21*smoothstep(.0,.14,uv.y)+.21*focus*(1.-smoothstep(.0,.14,uv.y)));
        paper+=.055*fiber+.043*shine;
        float stamp=texture2D(ink,vec2(uv.x,uv.y/foot)).a;
        vec3 foil=mix(vec3(.36,.21,.106),vec3(.79,.53,.21),.09+shine*.83);
        paper=mix(paper,foil,stamp);
        paper=mix(paper,foil,.52*(1.-smoothstep(.0005,.0016+aa,abs(d+.0055))));
        vec3 picture=mix(texture2D(cover,st).rgb,texture2D(live,st).rgb,reveal);
        picture*=1.+.28*(1.-focus)+.17*over;
        float sparkle=pow(.5+.5*sin(seconds*2.58),4.);
        float star=glint((st-vec2(.558,.384))*size);
        picture+=vec3(1.,.8,.51)*star*(.36+.96*sparkle+over)*(1.-focus);
        vec3 color=mix(paper,picture,printed);
        color+=vec3(1.,.936,.76)*(.048+.088*over)*shine*(.47+.53*st.y);
        color+=.16*pow(1.-max(0.,normalEye.z),3.);
        gl_FragColor=vec4(color*mix(intensity*(1.-quiet*(1.-.64*over)),1.,focus),1.);
      }`})}function Cd(n,e,t,i,s){let r=new Je(new Rs(Ur,Lr,.034,4,.017),w_(s)),o=[Ed(!1),Ed(!0)],a=r.material.uniforms;e.add(r);let c=!1,l,h=0,u,d,f=!1,g=n.extensions.has("EXT_color_buffer_float")||n.extensions.has("EXT_color_buffer_half_float");function x(){!g||c||l||f||(c=!0,Td().then(p=>wd(n,p)).then(p=>{l=p,a.live.value=l.texture,s()}).catch(p=>{console.warn("Keeping the printed cover.",p),c=!1}))}function m(p,T){let{progress:y,motion:v,lookX:C,lookY:w,hover:A,time:D,zoom:b,now:S,reduced:I}=p,N=Math.min(.838,.806*t.aspect*Lr/Ur),z=i.scale.x,H=Lr*.5*z;r.scale.setScalar(z),r.position.set(0,.092*z+H*Math.cos(Cc)+.04*A,H*Math.sin(Cc)),r.position.applyQuaternion(i.quaternion).add(i.position),r.quaternion.copy(i.quaternion),r.rotateX(Cc+.04*A),r.rotateY(.084*A);let X=de(.35,.91,y),P=C*X,W=w*X,O=Xa(r,t,p,H,N,P,W);if(a.ink.value=o[T],a.focus.value=v.focus,a.over.value=A,a.seconds.value=D,a.turn.value.set(P,W),y&&l&&!f){let Q=Math.max(720,Math.min(1800,Math.ceil(n.domElement.height*N))),he=P+1.33*v.yaw,Me=W+1.62*v.pitch,Be=[Q,he,Me,b].join("|");if(Be!==d||D-u>=1/48)try{l.draw(Q,D,he,Me,b),d=Be,u=D,h||(h=S)}catch(Xe){f=!0,console.warn("Keeping the printed cover.",Xe),n.setRenderTarget(null),a.live.value=a.cover.value}}let J=I?1:de(0,230,S-h);return y&&h&&J<1&&s(),a.reveal.value=h&&!f?J*de(0,.36,y):0,qa(r,t,n.domElement,p,Ur,Lr,.017),{print:r,distance:O,live:!!(h&&!f)}}return{compose:m,prepare:x}}function Rd(n,e){let t=n.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"});if(!t)throw Error("WebGL 2 unavailable");let i=Ga(e),s=new Oa({canvas:n,context:t,antialias:!0,alpha:!1});s.setClearColor(0,0);let r=new wi(i.canvas);r.generateMipmaps=!0,r.anisotropy=4;let o=new xn,a=new Ct(30,1,.12,85),{group:c,crt:l}=nd(r),h=id(),u=sd(o);$u(o,u.shadows),o.add(c,h);let d=Cd(s,o,a,u.stand,e),f=vd(s,o,a,u),g=Md(s,o,a),x=Math.PI/180,m=0,p=0,T=new oe,y=new Mr;function v(w,A){return T.set(2*w/m-1,1-2*A/p),y.setFromCamera(T,a),y.intersectObject(l).length>0}function C(w){let{t:A,px:D,py:b,portrait:S,reduced:I,intro:N}=w;if(!n.clientWidth||!n.clientHeight)return;(n.clientWidth!==m||n.clientHeight!==p)&&(m=n.clientWidth,p=n.clientHeight,s.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(37e5/(m*p)))),s.setSize(m,p,!1),a.aspect=m/p,u.arrange(a.aspect));let z=w.photo.progress>0,H=z?{...w.photo,lookX:0,lookY:0}:w.card,{motion:X,lookX:P,lookY:W}=H,O=cd(A,a.aspect,S,D,b);pd(O,X,P,W,z);let{x:J,y:Q,z:he,az:Me,el:Be,roll:Xe,fov:Ve,h:Y,u:K,v:me}=O;a.fov=Ve;let Pe=Y*(1+.085*N)/2/Math.tan(Ve*x/2);a.position.setFromSphericalCoords(Pe,Math.PI/2-(Be-4*N)*x,(Me+10*N)*x),a.position.x+=J,a.position.y+=Q,a.position.z+=he,a.lookAt(J,Q,he),a.rotateZ(Xe*x),a.updateProjectionMatrix(),a.projectionMatrix.elements[8]=1-2*K,a.projectionMatrix.elements[9]=2*me-1,a.projectionMatrixInverse.copy(a.projectionMatrix).invert();let ve=de(1.78,2.53,A)*de(8.38,7.66,A);if(It.intensity.value=1-.53*ve,It.spill.value=ve,It.quiet.value=.64*ve+.73*de(8.01,8.59,A),It.warmth.value=1-.66*de(1.97,2.74,A)*de(4.39,3.6,A)-.65*de(5.68,6.67,A),h.visible=A>.14&&A<1.57,h.visible){let Ce=de(.25,.98,A),pe=de(.46,1.1,A),nt=de(1.04,1.57,A),xe=de(.55,.14,A)*Math.max(2.3,Y-3.2);h.position.set(je(.86,.525,pe),je(.52,.942,Ce),je(4.75,2.02,Ce)+xe-nt*1.28),h.rotation.set(je(.82,0,pe),je(-.5,0,pe),je(.2,0,pe))}h.visible?It.disk.value.copy(h.position):It.disk.value.set(4,0,3);let Ge=ld(A,I),yt=l.material.uniforms;yt.live.value=ve,yt.signal.value=Ge,i.draw(w)&&(r.needsUpdate=!0),a.updateMatrixWorld();let R=d.compose(w.card,w.language),tt=f(w.photo),Le=z?tt:R;return g(Le.print,H,Le.distance),R.live}return{render:C,onScreen:v,prepareCard:d.prepare}}function Ic(n,e,t,i,s){let r=document.querySelector(s?"#photo-open":"#night-open"),o=document.querySelector(s?"#photo-view":"#night-view"),a=o.querySelector(".card-gesture"),c=o.querySelector(".put-back"),l=new Map,h={progress:0,hover:0,lookX:0,lookY:0,time:0,zoom:1,updateBounds:w},u=!1,d=!1,f=!1,g=0,x=0,m=1,p=0,T,y,v,C;function w(P,W,O,J){T={left:P,top:W,right:O,bottom:J},!o.open&&(r.hidden=P>=innerWidth-8||O<8||W>=innerHeight-8||J<8,!r.hidden&&(r.style.transform="translate3d("+P+"px,"+W+"px,0)",r.style.width=O-P+"px",r.style.height=J-W+"px"))}function A(P,W){return T&&P>=T.left&&P<=T.right&&W>=T.top&&W<=T.bottom}function D(P){f=P,P&&e(),i()}r.addEventListener("pointerenter",()=>D(!0)),r.addEventListener("pointerleave",()=>D(!1)),r.addEventListener("focus",e),r.addEventListener("click",P=>{o.open||!h.available||(v=P.detail===0,C=h.hover,t(),e(),p=performance.now(),u=!0,d=f=!1,a.style.cursor="default",o.showModal(),s?.open(),i())});function b(){u&&(s?.close(),u=!1,g=x=0,m=1,y=null,l.clear(),i())}o.addEventListener("cancel",P=>{P.preventDefault(),b()}),c.addEventListener("click",b);function S(P,W){g=2*cn(.5+(P-innerWidth*.5)/Math.min(.84*innerWidth,.72*innerHeight))-1,x=2*cn(.5+(W-innerHeight*.5)/(.86*innerHeight))-1,i()}function I(P){m=Math.max(1,Math.min(4,m*P)),i()}function N(){let[P,W]=l.values();return Math.max(1,Math.hypot(P.x-W.x,P.y-W.y))}a.addEventListener("pointerdown",P=>{if(!(!u||P.button!==0)&&(a.setPointerCapture(P.pointerId),l.set(P.pointerId,{x:P.clientX,y:P.clientY,startX:P.clientX,startY:P.clientY,started:performance.now(),drag:!1,onCard:A(P.clientX,P.clientY)}),l.size>1))for(let W of l.values())W.drag=!0}),a.addEventListener("pointermove",P=>{if(!u)return;let W=P.clientX,O=P.clientY,J=l.get(P.pointerId);if(a.style.cursor=A(W,O)?s?"pointer":"default":"zoom-out",s){P.pointerType==="mouse"&&!n.matches&&S(W,O);return}if(!J){P.pointerType!=="touch"&&S(W,O);return}let Q=l.size===2?N():0;Math.hypot(W-J.startX,O-J.startY)>6&&(J.drag=!0),J.x=W,J.y=O,Q?I(N()/Q):S(W,O)});function z(P){let W=l.get(P.pointerId);if(!W)return;if(l.delete(P.pointerId),s&&P.type==="pointerup"&&!l.size){let J=P.clientX-W.startX,Q=P.clientY-W.startY;if(Math.abs(J)>Math.max(36,Math.abs(Q)*1.25)){s.turn(J<0?1:-1);return}if(Math.hypot(J,Q)>8)return}P.pointerType==="touch"&&!l.size&&H();let O=performance.now();if(P.type!=="pointerup"||W.drag||O-W.started>510){y=null;return}if(!W.onCard&&!A(P.clientX,P.clientY)){b();return}if(s){s.turn(1);return}y&&O-y.time<360&&Math.hypot(y.x-P.clientX,y.y-P.clientY)<34?(m=m>1.08?1:2.65,y=null,i()):y={time:O,x:P.clientX,y:P.clientY}}for(let P of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(P,z);function H(){g=x=0,i()}o.addEventListener("pointerleave",H),a.addEventListener("wheel",P=>{if(P.preventDefault(),!u||s)return;let W=P.deltaY*(P.deltaMode===1?16:P.deltaMode===2?innerHeight:1);I(Math.exp(-W*(P.ctrlKey?.008:.00148)))},{passive:!1}),o.addEventListener("keydown",P=>{if(!(!u||P.ctrlKey||P.metaKey||P.altKey)){if(s){P.key==="ArrowLeft"||P.key==="ArrowRight"?(P.preventDefault(),P.repeat||s.turn(P.key==="ArrowRight"?1:-1)):P.target===a&&(P.key===" "||P.key==="Enter")&&(P.preventDefault(),P.repeat||s.turn(1));return}if(P.target!==c){switch(P.key.toLowerCase()){case" ":d=!d;break;case"enter":m=m>1.08?1:2.65;break;case"r":case"home":case"0":m=1,H();break;case"+":case"=":I(1.22);break;case"-":I(1/1.22);break;case"arrowleft":g=-.9;break;case"arrowright":g=.9;break;case"arrowup":x=-.9;break;case"arrowdown":x=.9;break;default:return}P.preventDefault(),i()}}});function X(P,W,O){let J=n.matches,Q=(Me,Be,Xe)=>J||Math.abs(Be-Me)<3e-4?Be:je(Me,Be,1-Math.exp(-Xe*W));h.now=P,h.reduced=J,h.available=O,O||(r.hidden=!0);let he=O&&!o.open&&f&&!J?1:0;if(o.open||(h.hover=Q(h.hover,he,13)),!d&&!J&&(h.time+=W),o.open){let Me=Math.min(64,Math.max(0,P-p));p=P,s?.switching||(h.progress=J?Number(u):cn(h.progress+Me/(u?1470:-1120))),h.hover=u?C*de(.27,0,h.progress):Q(h.hover,0,17),h.lookX=Q(h.lookX,J?0:g,9.4),h.lookY=Q(h.lookY,J?0:x,9.4),h.zoom=Q(h.zoom,m,8.4),(h.progress!==1||!h.settled)&&(document.body.style.setProperty("--picked",de(.025,.245,h.progress)),document.body.style.setProperty("--rack",de(.1,.75,h.progress)),c.style.opacity=de(.32,.68,h.progress),s&&o.style.setProperty("--controls",de(.54,.88,h.progress))),h.settled=h.progress===1,!u&&!h.progress&&(h.lookX=h.lookY=0,h.zoom=1,d=!1,o.close(),i(),v||r.blur(),h.hover=0)}return h.motion=fd(h.progress,!!s),h.playing=!s&&o.open&&u&&!d&&!J,h.animating=h.hover!==he||o.open&&(h.progress!==Number(u)||!J&&(h.lookX!==g||h.lookY!==x)||h.zoom!==m),s?.frame(h),h}return{frame:X,get active(){return o.open}}}var Pc=n=>(n+Is.length)%Is.length;function Id(n,e){let t=document.querySelector("#photo-view"),i=t.querySelector("output"),s=new Set,r=0,o=0,a=0,c=1,l,h,u=!1,d,f={index:0,images:[]},g=w=>String(w).padStart(2,"0");function x(){i.textContent=g(r+1)+" / "+g(Is.length)}function m(w){if(f.images[w]||s.has(w))return;let A=new Image;s.add(w),A.onload=()=>{s.delete(w),f.images[w]=A,n()},A.onerror=()=>{s.delete(w),a===w&&(a=o,i.textContent=document.documentElement.lang==="en"?"Retry":"\u8BF7\u91CD\u8BD5",n())},Ha.then(D=>{A.src=D?.[Is[w]]||"assets/"+Is[w]})}function p(){m(0),m(Pc(r-1)),m(Pc(r+1))}function T(w){u||(c=w,a=Pc(a+w),m(a),n())}t.querySelector(".prev").onclick=()=>T(-1),t.querySelector(".next").onclick=()=>T(1);function y(){u=!1,x(),e("lift")}function v(){u=!0,a=r,l===void 0&&e("land")}function C(w){let{now:A,reduced:D,progress:b}=w;if(b||(u=!1),b===1&&l===void 0&&a!==r&&f.images[a]&&(f.source=r,o=a,d=c,l=0,h=A,D||e("flutter")),l!==void 0){let S=Math.max(0,A-h)*(u?3:1),I=u&&r!==o,N=Math.min(48,S);l=D?I?0:Dr:l+(I?-N:N),h=A,l>=Wa&&r!==o&&(r=o,e("snap"),x(),p()),(I&&l<=0||l>=Dr)&&(o=r,l=void 0)}f.shake=l===void 0?null:gd(l,d),f.target=o,f.index=r,w.album=f,w.animating||(w.animating=l!==void 0||a!==r&&!!f.images[a]),t.open&&t.setAttribute("aria-busy",String(a!==o&&!f.images[a]))}return m(0),x(),{frame:C,prepare:p,open:y,close:v,turn:T,get switching(){return l!==void 0}}}function Pd(n){let e,t;return function(s){let r=n();if(!r||s==="mute"){t&&(t.gain.setTargetAtTime(0,t.context.currentTime,.009),t=null);return}t||(t=r.createGain(),t.connect(r.destination));let o=r.currentTime;if(!e){e=r.createBuffer(1,r.sampleRate,r.sampleRate);let h=e.getChannelData(0);for(let u=0;u<h.length;u++)h[u]=Math.random()*2-1}function a(h,u,d,f,g,x,m,p,T){let y=o+u,v=r.createGain();v.gain.setValueAtTime(0,y),v.gain.linearRampToValueAtTime(g,y+d),v.gain.exponentialRampToValueAtTime(1e-4,y+f);let C;if(T){h.buffer=e;let w=r.createBiquadFilter();w.type="bandpass",w.Q.value=T,C=w.frequency,h.connect(w).connect(v)}else C=h.frequency,h.connect(v);C.setValueAtTime(x,y),C.exponentialRampToValueAtTime(m,y+p),v.connect(t),h.start(y),h.stop(y+f)}if(s==="flutter"){a(r.createBufferSource(),0,.05,.21,.081,690,2570,.13,1.05),a(r.createBufferSource(),.115,.064,.23,.093,2150,670,.16,1.18);return}if(s==="snap"){a(r.createOscillator(),0,.003,.19,.117,370,108,.069),a(r.createBufferSource(),0,.002,.107,.19,2950,760,.065,.95),a(r.createBufferSource(),.005,.014,.235,.24,1260,430,.1,1.55),a(r.createOscillator(),.02,.007,.68,.034,1056,1046.5,.045),a(r.createOscillator(),.042,.009,.44,.014,1575,1568,.05);return}let c=s==="lift";a(r.createBufferSource(),0,.157,.45,.075,c?380:2300,c?3200:260,.45,1.8),(c?[261.625,392]:[440,329.625]).forEach((h,u)=>a(r.createOscillator(),.045+u*.082,.021,c?1.45:.76,.024/(1+u*.45),h,h,.01))}}var ke=(n,e=document)=>e.querySelector(n),Hr=(n,e=document)=>Array.from(e.querySelectorAll(n)),Vi=ke("#world"),Dc=ke("#stage"),Wt=ke("dialog"),Zn=ke("audio"),Bd=matchMedia("(max-aspect-ratio:1.08)"),dn=matchMedia("(prefers-reduced-motion:reduce)");function Od(){ks(),Gr(Tt)}var Lc=ke("#photo-view .sound"),Uc=ke("footer .sound"),Hi=!0,zd=Pd(()=>Hi?kr:null),Dd=Id(vt,zd),Nc=Ic(dn,()=>zs?.prepareCard?.(),Od,vt),Ja=Ic(dn,Dd.prepare,Od,vt,Dd),Br=()=>Nc.active||Ja.active,E_=Hr(".panel"),A_=Hr("[data-en]").map(n=>[n,n.textContent.trim(),n.dataset.en]),C_=Hr("[data-label]").map(n=>[n,n.getAttribute("aria-label"),n.dataset.label]),Jn=0,zs,Fc,Ht=0,Tt=0,Or=0,zr=0,Nr=0,Fr=0,Ld=0,un,kc,Yn=-1,gt="hello",Fs=0,Bs=null,Rn=0,Ns,Ud,kr,Nd,Us,Bc,Ka=null,wt=(n,e)=>Jn?e:n,R_=n=>Pt[n].name[Jn],Hc=()=>Math.max(1,document.documentElement.scrollHeight-innerHeight),Vc=()=>cn(scrollY/Hc())*8.83,Gc=n=>Pt.reduce((e,t,i)=>Math.abs(n-t.at)<Math.abs(n-Pt[e].at)?i:e,0);function Oc(n){let e=ke(".toast");e.textContent=n,e.classList.add("show"),clearTimeout(Ud),Ud=setTimeout(()=>e.classList.remove("show"),2e3)}function Wc(n,e,t){let i=document.createElement("button");return i.type="button",i.textContent=e,i.addEventListener("click",t),n.append(i),i}function Os(n,e){Hr("button",n).forEach((t,i)=>t.setAttribute("aria-pressed",String(i===e)))}var zc=Pt.map((n,e)=>Wc(ke(".chapters"),"",()=>Cn(e)));function kd(n){Jn=n,document.documentElement.lang=wt("zh-CN","en"),document.title=wt("duskriver \u2014 \u5510\u78CA","duskriver \u2014 Tang Lei"),ke(".language").textContent=wt("EN","\u4E2D"),ke(".language").setAttribute("aria-label",wt("Switch to English","\u5207\u6362\u5230\u4E2D\u6587"));for(let[e,t,i]of A_)e.textContent=wt(t,i);for(let[e,t,i]of C_)e.setAttribute("aria-label",wt(t,i));for(let[e,t]of zc.entries())t.setAttribute("aria-label",R_(e));for(let e of ki)Vd(ke("#"+e.id+" .shots"),e);Xc(Fs),Vr(),Yn=-1,vt()}ke(".language").addEventListener("click",()=>{kd(1-Jn);try{localStorage.setItem("duskriver.lang",wt("zh-CN","en"))}catch{}});function Xc(n){Fs=n,Os(ke(".repos"),n);let e=Ps[Fs];ke("#source .desc").textContent=e.description[Jn];let t=ke("#source .actions");t.replaceChildren();for(let[i,s]of e.related?[...e.links,e.related]:e.links){let r=document.createElement("a");r.href=s,r.target="_blank",r.rel="noopener",r.textContent=i,t.append(r)}vt()}function Hd(n){Ka=n,Xc(n)}Ps.forEach((n,e)=>Wc(ke(".repos"),n.name,()=>Hd(e)));function Vd(n,e){n.replaceChildren(),e.shots.forEach((t,i)=>Wc(n,t[1+Jn],()=>{Bs=Rn=i,Os(ke("#"+e.id+" .shots"),i),Wt.open&&qc(),vt()})),Os(n,Rn)}function qc(){let[n,e,t]=Ns.shots[Rn],i=ke("img",Wt);ke("#shot-title").textContent=Ns.name[Jn],i.src="assets/"+n+".webp",i.alt=Ns.name[Jn]+" \xB7 "+wt(e,t),Os(ke(".shots",Wt),Rn)}function Gd(n){ks(),Gr(Tt),Ns=n,Vd(ke(".shots",Wt),n),qc(),Wt.showModal()}for(let n of ki)ke("#"+n.id+" .preview").addEventListener("click",()=>Gd(n));ke(".close").addEventListener("click",()=>Wt.close());Wt.addEventListener("click",n=>{n.target===Wt&&Wt.close()});ke(".copy").addEventListener("click",async()=>{let n="duskriverdev@gmail.com";try{await navigator.clipboard.writeText(n),ke(".copy use").setAttribute("href","#check"),setTimeout(()=>ke(".copy use").setAttribute("href","#copy"),1800),Oc(wt("\u5DF2\u590D\u5236\u90AE\u7BB1","Email copied"))}catch{let e=document.createRange();e.selectNodeContents(ke(".email a"));let t=getSelection();t.removeAllRanges(),t.addRange(e),Oc(wt("\u5DF2\u9009\u4E2D\u90AE\u7BB1\uFF0C\u8BF7\u624B\u52A8\u590D\u5236","Email selected. Copy it to continue."))}});function Vr(){Uc.setAttribute("aria-pressed",String(!Zn.paused)),ke(".audio-label",Uc).textContent=Zn.paused?wt("\u97F3\u4E50 \u5173","Music off"):wt("\u97F3\u4E50 \u5F00","Music on"),Lc.setAttribute("aria-pressed",String(Hi)),ke(".audio-label",Lc).textContent=Hi?wt("\u97F3\u6548 \u5F00","Effects on"):wt("\u97F3\u6548 \u5173","Effects off")}function Yc(){if(window.AudioContext)try{kr||(kr=new AudioContext),kr.resume().catch(()=>{})}catch{}}ke("#photo-open").addEventListener("click",()=>{Hi&&Yc()},{capture:!0});Lc.addEventListener("click",()=>{Hi=!Hi,Hi?Yc():zd("mute"),Vr()});Zn.volume=.35;Uc.addEventListener("click",async()=>{if(!Zn.paused){Zn.pause();return}try{Yc(),await Zn.play()}catch{Oc(wt("\u97F3\u9891\u65E0\u6CD5\u64AD\u653E","Audio unavailable"))}Vr()});Zn.addEventListener("playing",Vr);Zn.addEventListener("pause",Vr);function I_(){if(Zn.paused||!kr)return;let n=kr,e=n.currentTime;for(let[t,i]of[112,68,261.63,329.63,392].entries()){let s=n.createOscillator(),r=n.createGain(),o=e+[0,.048,.1,.12,.13][t];s.type=t<2?"triangle":"sine",s.frequency.value=i,r.gain.setValueAtTime(1e-4,o),r.gain.exponentialRampToValueAtTime(t<2?.16:.045,o+.006),r.gain.exponentialRampToValueAtTime(1e-4,o+(t<2?.083:1.3)),s.connect(r),r.connect(n.destination),s.start(o),s.stop(o+1.35)}}function P_(n){return n<hn[0]?"hello":n<hn[1]?"boot":n<hn[2]?"music":n<hn[3]?"game":n<hn[4]?"source":"about"}function D_(n,e){let t=[de(.58,.13,n),de(2.19,2.48,n)*de(3.65,3.46,n),de(4.17,4.39,n)*de(5.78,5.59,n),de(6.21,6.48,n)*de(7.82,7.57,n),de(8.02,8.58,n)];for(let s=0;s<t.length;s++){let r=E_[s],o=t[s]*de(.245,.025,e.progress);r.style.opacity=o,r.style.setProperty("--dy",(1-o)*(n<Pt[s].at?25:-25)+"px"),r.inert=o<.35}Dc.style.setProperty("--right",Math.max(t[1],t[3],t[4])),Dc.style.setProperty("--left",t[2]),Dc.style.setProperty("--transition",1-Math.max(...t));let i=n<.73?0:n<hn[2]?1:n<hn[3]?2:n<hn[4]?3:4;if(i!==Yn){Yn=i;for(let[r,o]of zc.entries())r===Yn?o.setAttribute("aria-current","step"):o.removeAttribute("aria-current");let s=ke(".continue span");s.textContent=Yn===4?wt("\u56DE\u5230\u5F00\u5934","Back to start"):Yn===0?Bd.matches?wt("\u4E0A\u6ED1\u63A2\u7D22","Swipe up"):wt("\u6EDA\u52A8\u63A2\u7D22","Scroll to explore"):wt("\u7EE7\u7EED\u63A2\u7D22","Continue")}for(let[s,r]of zc.entries()){let o=s===1?.73:hn[s],a=s===4?8.83:hn[s+1],c=s===0?1:cn((n-o)/(a-o));r.style.setProperty("--part",100*c+"%")}}function vt(){clearTimeout(Bc),Fc||(Fc=requestAnimationFrame(L_))}function L_(n){Fc=null;let e=n-Ld,t=Math.min(.05,e/1e3||.016);Ld=n;let i=Tt;if(un){let g=cn((n-un.start)/un.duration);Tt=je(un.from,un.to,g*g*(3-2*g)),Gr(Tt),g>=1&&(un=null)}else if(dn.matches)Tt=Ht;else{let g=(Ht-Tt)*(1-Math.exp(-t*11.7));Tt+=Math.max(-4.9*t,Math.min(4.9*t,g)),Math.abs(Ht-Tt)<3e-4&&(Tt=Ht)}Nr=je(Nr,Or,1-Math.exp(-t*5)),Fr=je(Fr,zr,1-Math.exp(-t*5)),i<1.51&&Tt>=1.51&&I_();let s=dn.matches?Pt[Gc(Tt)].at:Tt,r=Vi.hidden?s<.36:s<1.15||s>8.38,o=Nc.frame(n,t,r&&!Wt.open&&!Ja.active),a=Ja.frame(n,t,r&&!Wt.open&&!Nc.active),c=gt;gt=P_(s),gt!==c&&(Bs=null);let l=gt==="music"?+(s>3.02):gt==="game"?s>5.39?2:+(s>5.02):0;if(gt==="source"){let g=Ka??(s>7.32?2:+(s>6.99));g!==Fs&&Xc(g)}let h=Bs??l;(Rn!==h||gt!==c)&&(Rn=h,(gt==="music"||gt==="game")&&Os(ke("#"+gt+" .shots"),Rn)),D_(s,Ja.active?a:o),Nd??(Nd=n);let u=dn.matches?0:Math.pow(1-cn((n-Nd)/1600),3)*de(.48,0,s),d;gt==="hello"?(Us===void 0?Us=n:Br()&&(Us+=e),d=od(Math.max(0,n-Us),dn.matches)):Us=void 0;let f=zs.render({card:o,photo:a,mode:gt,greeting:d,frame:h,repo:Fs,language:Jn,t:s,px:Nr,py:Fr,portrait:Bd.matches,reduced:dn.matches,intro:u});o.animating||a.animating||un||u>0||Math.abs(Ht-Tt)>1e-5||Math.abs(Nr-Or)+Math.abs(Fr-zr)>.001?vt():o.playing&&f?Bc=setTimeout(vt,22):d&&!dn.matches&&!Br()&&(d.wait?Bc=setTimeout(vt,d.wait):vt())}function Gr(n){scrollTo({top:n/8.83*Hc(),behavior:"instant"}),Ht=Vc()}function Wd(n,e){clearTimeout(kc),Ka=Bs=null,dn.matches||Math.abs(Tt-n)<.01?(un=null,Gr(n)):un={from:Tt,to:n,start:performance.now(),duration:e},vt()}function Cn(n){let e=Pt[n];Wd(e.at,Math.min(2600,590+375*Math.abs(Tt-e.at))),history.replaceState(null,"","#"+e.id)}for(let n of Hr('a[href^="#"]'))n.addEventListener("click",e=>{e.preventDefault(),Cn(Pt.findIndex(t=>"#"+t.id===n.hash))});function U_(){Cn(gt==="hello"||gt==="boot"?1:(Yn+1)%Pt.length)}ke(".continue").addEventListener("click",U_);window.addEventListener("keydown",n=>{if(!(Br()||n.metaKey||n.ctrlKey||n.altKey)){if(Wt.open){if(n.key==="ArrowLeft"||n.key==="ArrowRight"){let e=Ns.shots.length;Bs=Rn=(Rn+e+(n.key==="ArrowRight"?1:-1))%e,qc(),Os(ke("#"+Ns.id+" .shots"),Rn),vt()}return}if(["ArrowLeft","ArrowRight","PageDown","PageUp","Home","End"].includes(n.key)){n.preventDefault();let e=un?Gc(un.to):gt==="hello"||gt==="boot"?0:Yn;n.key==="Home"?Cn(0):n.key==="End"?Cn(Pt.length-1):n.key==="ArrowLeft"||n.key==="PageUp"?Cn(Math.max(0,e-1)):Cn(Math.min(Pt.length-1,e+1))}}});function ks(){un=null,clearTimeout(kc)}window.addEventListener("wheel",ks,{passive:!0});window.addEventListener("touchstart",ks,{passive:!0});window.addEventListener("scroll",()=>{let n=Vc();if(Math.abs(Ht-n)<1e-5)return;let e=n>Ht;ks(),Math.abs(n-Ht)>.002&&(Ka=Bs=null),Ht=n,kc=setTimeout(()=>{if(Wt.open||Br())return;let t=dn.matches?Ht:ad(Ht,e);t!==Ht&&Wd(t,300+340*Math.abs(t-Tt)),location.hash&&history.replaceState(null,"","#"+Pt[Gc(t)].id)},500),vt()},{passive:!0});window.addEventListener("resize",()=>{Yn=-1,Gr(Ht),vt()});dn.addEventListener("change",()=>{ks(),Us=void 0,Or=zr=Nr=Fr=0,vt()});window.addEventListener("pointermove",n=>{n.pointerType!=="mouse"||Wt.open||Br()||(dn.matches||(Or=(n.clientX/innerWidth-.5)*2,zr=(n.clientY/innerHeight-.5)*2,vt()),n.target===Vi&&(Vi.style.cursor=zs.onScreen(n.clientX,n.clientY)?"pointer":"default"))});document.documentElement.addEventListener("pointerleave",()=>{Or=zr=0,vt()});function Xd(){gt==="music"||gt==="game"?Gd(ki[gt==="music"?0:1]):gt==="source"?Hd((Fs+1)%Ps.length):gt==="about"?ke(".email a").click():Cn(1)}Vi.addEventListener("click",n=>{zs.onScreen(n.clientX,n.clientY)&&Xd()});function qd(){Vi.hidden=!0;let n=ke("#night-open");n.style.backgroundImage="url("+Za+")";let e=ke(".fallback");e.hidden=!1;let t=Ga(vt);ke(".display").replaceChildren(t.canvas),e.onclick=Xd,zs={render(i){e.dataset.mode=i.mode,t.draw(i);let{motion:s,lookX:r,lookY:o,zoom:a,updateBounds:c}=i.card,l=je(Math.min(innerWidth*.19,innerHeight*.18),Math.min(innerWidth*.76,innerHeight*.61),s.sweep),h=innerWidth*je(.76,.5,s.sweep),u=innerHeight*je(.67,.5,s.sweep)-innerHeight*.5*s.dy,d=h-l/2,f=u-l*.69;i.card.available&&c(d,f,h+l/2,u+l*.69),n.style.width=l+"px",n.style.height=l*1.38+"px",n.style.transform=`translate3d(${d}px,${f}px,0) perspective(900px) rotateY(${r*12}deg) rotateX(${-o*9}deg) rotate(${s.roll*57}deg)`,n.style.backgroundSize=a*100+"% "+a*100+"%",yd(ke("#photo-open"),i.photo);let g=Math.max(i.photo.motion.focus,s.focus);e.style.filter=`blur(${g*12}px) brightness(${1-g*.53})`},onScreen:()=>!1},vt()}try{zs=Rd(Vi,vt)}catch(n){console.warn("Displaying the flat portfolio:",n),qd()}Vi.addEventListener("webglcontextlost",n=>{n.preventDefault(),qd()});var Fd=Pt.find(n=>location.hash==="#"+n.id);window.addEventListener("hashchange",()=>{let n=Pt.findIndex(e=>location.hash==="#"+e.id);Cn(n<0?0:n)});Fd&&scrollTo(0,Hc()*Fd.at/8.83);Tt=Ht=Vc();var Yd=0;try{Yd=+(localStorage.getItem("duskriver.lang")==="en")}catch{}kd(Yd);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
