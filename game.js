var Im=Object.defineProperty;var Nm=(s,t)=>{for(var e in t)Im(s,e,{get:t[e],enumerable:!0})};var ap=0,Ju=1,lp=2;var Qu=1,ic=2,Ki=3,gs=0,Nn=1,We=2,dn=0,xo=1,To=2,$u=3,td=4,sc=5,di=100,cp=101,hp=102,up=103,dp=104,Ao=200,fp=201,pp=202,mp=203,Rl=204,Cl=205,ba=206,gp=207,Ma=208,xp=209,vp=210,yp=211,bp=212,Mp=213,wp=214,oc=0,rc=1,ac=2,vo=3,lc=4,cc=5,hc=6,uc=7,dc=0,_p=1,Sp=2,ys=0,fc=1,pc=2,mc=3,ur=4,gc=5,xc=6,vc=7;var ed=300,Ro=301,Co=302,yc=303,bc=304,wa=306,In=1e3,Os=1001,Pl=1002,un=1003,Ep=1004;var _a=1005;var fi=1006,Mc=1007;var Ji=1008;var mi=1009,nd=1010,id=1011,dr=1012,wc=1013,js=1014,ki=1015,fn=1016,_c=1017,Sc=1018,Zs=1020,sd=35902,od=35899,rd=1021,ad=1022,Qn=1023,or=1026,Ks=1027,Ec=1028,Tc=1029,ld=1030,Ac=1031;var Rc=1033,Sa=33776,Ea=33777,Ta=33778,Aa=33779,Cc=35840,Pc=35841,Ic=35842,Nc=35843,Lc=36196,Dc=37492,zc=37496,Bc=37808,Fc=37809,Uc=37810,Oc=37811,kc=37812,Hc=37813,Vc=37814,Gc=37815,Wc=37816,qc=37817,Xc=37818,Yc=37819,jc=37820,Zc=37821,Kc=36492,Jc=36494,Qc=36495,$c=36283,th=36284,eh=36285,nh=36286;var jr=2300,Il=2301,Al=2302,Hu=2400,Vu=2401,Gu=2402;var Tp=3200,Ap=3201;var Ra=0,Rp=1,bs="",Ce="srgb",yo="srgb-linear",Zr="linear",Re="srgb";var go=7680;var Wu=519,Cp=512,Pp=513,Ip=514,cd=515,Np=516,Lp=517,Dp=518,zp=519,qu=35044;var hd="300 es",Oi=2e3,Kr=2001;var xs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fu=Math.PI/180,Jr=180/Math.PI;function Ca(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fn[s&255]+Fn[s>>8&255]+Fn[s>>16&255]+Fn[s>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[e&63|128]+Fn[e>>8&255]+"-"+Fn[e>>16&255]+Fn[e>>24&255]+Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]).toLowerCase()}function ue(s,t,e){return Math.max(t,Math.min(e,s))}function Lm(s,t){return(s%t+t)%t}function pu(s,t,e){return(1-e)*s+e*t}function Ur(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Jn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Et=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=o[r+0],f=o[r+1],p=o[r+2],x=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==p){let g=1-a,m=l*u+c*f+h*p+d*x,v=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let w=Math.sqrt(b),S=Math.atan2(w,m*v);g=Math.sin(g*S)/w,a=Math.sin(a*S)/w}let y=a*v;if(l=l*g+u*y,c=c*g+f*y,h=h*g+p*y,d=d*g+x*y,g===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,o,r){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=o[r],u=o[r+1],f=o[r+2],p=o[r+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(o/2),u=l(n/2),f=l(i/2),p=l(o/2);switch(r){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(r-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(o+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(o-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(r-i)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+i*c-o*l,this._y=i*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,o=this._z,r=this._w,a=r*t._w+n*t._x+i*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=r*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=o*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),h=2*(a*e-o*i),d=2*(o*n-r*e);return this.x=e+l*c+r*d-a*h,this.y=n+l*h+a*c-o*d,this.z=i+l*d+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-o*a,this.y=o*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mu.copy(this).projectOnVector(t),this.sub(mu)}reflect(t){return this.sub(mu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mu=new O,Bf=new xn,le=class s{constructor(t,e,n,i,o,r,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c)}set(t,e,n,i,o,r,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],v=i[1],b=i[4],y=i[7],w=i[2],S=i[5],A=i[8];return o[0]=r*x+a*v+l*w,o[3]=r*g+a*b+l*S,o[6]=r*m+a*y+l*A,o[1]=c*x+h*v+d*w,o[4]=c*g+h*b+d*S,o[7]=c*m+h*y+d*A,o[2]=u*x+f*v+p*w,o[5]=u*g+f*b+p*S,o[8]=u*m+f*y+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+i*o*c-i*r*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*r-a*c,u=a*l-h*o,f=c*o-r*l,p=e*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*r)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*o-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){let l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(gu.makeScale(t,e)),this}rotate(t){return this.premultiply(gu.makeRotation(-t)),this}translate(t,e){return this.premultiply(gu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gu=new le;function ud(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Qr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Bp(){let s=Qr("canvas");return s.style.display="block",s}var Ff={};function rr(s){s in Ff||(Ff[s]=!0,console.warn(s))}function Fp(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}var Uf=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Of=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dm(){let s={enabled:!0,workingColorSpace:yo,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Re&&(i.r=ms(i.r),i.g=ms(i.g),i.b=ms(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Re&&(i.r=sr(i.r),i.g=sr(i.g),i.b=sr(i.b))),i},workingToColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},colorSpaceToWorking:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bs?Zr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,o){return rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,o)},toWorkingColorSpace:function(i,o){return rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[yo]:{primaries:t,whitePoint:n,transfer:Zr,toXYZ:Uf,fromXYZ:Of,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:Uf,fromXYZ:Of,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),s}var me=Dm();function ms(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function sr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var qo,Nl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qo===void 0&&(qo=Qr("canvas")),qo.width=t.width,qo.height=t.height;let i=qo.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=qo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=ms(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ms(e[n]/255)*255):e[n]=ms(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zm=0,ar=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Ca(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(xu(i[r].image)):o.push(xu(i[r]))}else o=xu(i);n.url=o}return e||(t.images[this.uuid]=n),n}};function xu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Nl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bm=0,vu=new O,Rn=class s extends xs{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Os,i=Os,o=fi,r=Ji,a=Qn,l=mi,c=s.DEFAULT_ANISOTROPY,h=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Ca(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vu).x}get height(){return this.source.getSize(vu).y}get depth(){return this.source.getSize(vu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ed)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case In:t.x=t.x-Math.floor(t.x);break;case Os:t.x=t.x<0?0:1;break;case Pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case In:t.y=t.y-Math.floor(t.y);break;case Os:t.y=t.y<0?0:1;break;case Pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=ed;Rn.DEFAULT_ANISOTROPY=1;var Ne=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(f+1)/2,w=(m+1)/2,S=(h+u)/4,A=(d+x)/4,P=(p+g)/4;return b>y&&b>w?b<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(b),i=S/n,o=A/n):y>w?y<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(y),n=S/i,o=P/i):w<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(w),n=A/o,i=P/o),this.set(n,i,o,e),this}let v=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ll=class extends xs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);let i={width:t,height:e,depth:n.depth},o=new Rn(i);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:fi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ar(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends Ll{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$r=class extends Rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dl=class extends Rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ti=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Bi):Bi.fromBufferAttribute(o,r),Bi.applyMatrix4(t.matrixWorld),this.expandByPoint(Bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),al.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),al.copy(n.boundingBox)),al.applyMatrix4(t.matrixWorld),this.union(al)}let i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bi),Bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Or),ll.subVectors(this.max,Or),Xo.subVectors(t.a,Or),Yo.subVectors(t.b,Or),jo.subVectors(t.c,Or),Ns.subVectors(Yo,Xo),Ls.subVectors(jo,Yo),uo.subVectors(Xo,jo);let e=[0,-Ns.z,Ns.y,0,-Ls.z,Ls.y,0,-uo.z,uo.y,Ns.z,0,-Ns.x,Ls.z,0,-Ls.x,uo.z,0,-uo.x,-Ns.y,Ns.x,0,-Ls.y,Ls.x,0,-uo.y,uo.x,0];return!yu(e,Xo,Yo,jo,ll)||(e=[1,0,0,0,1,0,0,0,1],!yu(e,Xo,Yo,jo,ll))?!1:(cl.crossVectors(Ns,Ls),e=[cl.x,cl.y,cl.z],yu(e,Xo,Yo,jo,ll))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hs=[new O,new O,new O,new O,new O,new O,new O,new O],Bi=new O,al=new Ti,Xo=new O,Yo=new O,jo=new O,Ns=new O,Ls=new O,uo=new O,Or=new O,ll=new O,cl=new O,fo=new O;function yu(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){fo.fromArray(s,o);let a=i.x*Math.abs(fo.x)+i.y*Math.abs(fo.y)+i.z*Math.abs(fo.z),l=t.dot(fo),c=e.dot(fo),h=n.dot(fo);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Fm=new Ti,kr=new O,bu=new O,ks=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Fm.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(kr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(bu)),this.expandByPoint(kr.copy(t.center).sub(bu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},us=new O,Mu=new O,hl=new O,Ds=new O,wu=new O,ul=new O,_u=new O,ta=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Mu.copy(t).add(e).multiplyScalar(.5),hl.copy(e).sub(t).normalize(),Ds.copy(this.origin).sub(Mu);let o=t.distanceTo(e)*.5,r=-this.direction.dot(hl),a=Ds.dot(this.direction),l=-Ds.dot(hl),c=Ds.lengthSq(),h=Math.abs(1-r*r),d,u,f,p;if(h>0)if(d=r*l-a,u=r*a-l,p=o*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+r*u+2*a)+u*(r*d+u+2*l)+c}else u=o,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;else u=-o,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-r*o+a)),u=d>0?-o:Math.min(Math.max(-o,-l),o),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-o,-l),o),f=u*(u+2*l)+c):(d=Math.max(0,-(r*o+a)),u=d>0?o:Math.min(Math.max(-o,-l),o),f=-d*d+u*(u+2*l)+c);else u=r>0?-o:o,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Mu).addScaledVector(hl,u),f}intersectSphere(t,e){us.subVectors(t.center,this.origin);let n=us.dot(this.direction),i=us.dot(us)-n*n,o=t.radius*t.radius;if(i>o)return null;let r=Math.sqrt(o-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(o=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(o=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,n,i,o){wu.subVectors(e,t),ul.subVectors(n,t),_u.crossVectors(wu,ul);let r=this.direction.dot(_u),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Ds.subVectors(this.origin,t);let l=a*this.direction.dot(ul.crossVectors(Ds,ul));if(l<0)return null;let c=a*this.direction.dot(wu.cross(Ds));if(c<0||l+c>r)return null;let h=-a*Ds.dot(_u);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class s{constructor(t,e,n,i,o,r,a,l,c,h,d,u,f,p,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c,h,d,u,f,p,x,g)}set(t,e,n,i,o,r,a,l,c,h,d,u,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=o,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Zo.setFromMatrixColumn(t,0).length(),o=1/Zo.setFromMatrixColumn(t,1).length(),r=1/Zo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){let u=r*h,f=r*d,p=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=r*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=r*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*a,e[4]=-r*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=r*h,e[9]=x-u*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){let u=r*h,f=r*d,p=a*h,x=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){let u=r*l,f=r*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=r*l,f=r*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=r*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Um,t,Om)}lookAt(t,e,n){let i=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),zs.crossVectors(n,hi),zs.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),zs.crossVectors(n,hi)),zs.normalize(),dl.crossVectors(hi,zs),i[0]=zs.x,i[4]=dl.x,i[8]=hi.x,i[1]=zs.y,i[5]=dl.y,i[9]=hi.y,i[2]=zs.z,i[6]=dl.z,i[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],b=n[7],y=n[11],w=n[15],S=i[0],A=i[4],P=i[8],_=i[12],M=i[1],R=i[5],N=i[9],I=i[13],U=i[2],z=i[6],L=i[10],K=i[14],V=i[3],$=i[7],dt=i[11],yt=i[15];return o[0]=r*S+a*M+l*U+c*V,o[4]=r*A+a*R+l*z+c*$,o[8]=r*P+a*N+l*L+c*dt,o[12]=r*_+a*I+l*K+c*yt,o[1]=h*S+d*M+u*U+f*V,o[5]=h*A+d*R+u*z+f*$,o[9]=h*P+d*N+u*L+f*dt,o[13]=h*_+d*I+u*K+f*yt,o[2]=p*S+x*M+g*U+m*V,o[6]=p*A+x*R+g*z+m*$,o[10]=p*P+x*N+g*L+m*dt,o[14]=p*_+x*I+g*K+m*yt,o[3]=v*S+b*M+y*U+w*V,o[7]=v*A+b*R+y*z+w*$,o[11]=v*P+b*N+y*L+w*dt,o[15]=v*_+b*I+y*K+w*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+o*l*d-i*c*d-o*a*u+n*c*u+i*a*f-n*l*f)+x*(+e*l*f-e*c*u+o*r*u-i*r*f+i*c*h-o*l*h)+g*(+e*c*d-e*a*f-o*r*d+n*r*f+o*a*h-n*c*h)+m*(-i*a*h-e*l*d+e*a*u+i*r*d-n*r*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=d*g*c-x*u*c+x*l*f-a*g*f-d*l*m+a*u*m,b=p*u*c-h*g*c-p*l*f+r*g*f+h*l*m-r*u*m,y=h*x*c-p*d*c+p*a*f-r*x*f-h*a*m+r*d*m,w=p*d*l-h*x*l-p*a*u+r*x*u+h*a*g-r*d*g,S=e*v+n*b+i*y+o*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return t[0]=v*A,t[1]=(x*u*o-d*g*o-x*i*f+n*g*f+d*i*m-n*u*m)*A,t[2]=(a*g*o-x*l*o+x*i*c-n*g*c-a*i*m+n*l*m)*A,t[3]=(d*l*o-a*u*o-d*i*c+n*u*c+a*i*f-n*l*f)*A,t[4]=b*A,t[5]=(h*g*o-p*u*o+p*i*f-e*g*f-h*i*m+e*u*m)*A,t[6]=(p*l*o-r*g*o-p*i*c+e*g*c+r*i*m-e*l*m)*A,t[7]=(r*u*o-h*l*o+h*i*c-e*u*c-r*i*f+e*l*f)*A,t[8]=y*A,t[9]=(p*d*o-h*x*o-p*n*f+e*x*f+h*n*m-e*d*m)*A,t[10]=(r*x*o-p*a*o+p*n*c-e*x*c-r*n*m+e*a*m)*A,t[11]=(h*a*o-r*d*o-h*n*c+e*d*c+r*n*f-e*a*f)*A,t[12]=w*A,t[13]=(h*x*i-p*d*i+p*n*u-e*x*u-h*n*g+e*d*g)*A,t[14]=(p*a*i-r*x*i-p*n*l+e*x*l+r*n*g-e*a*g)*A,t[15]=(r*d*i-h*a*i+h*n*l-e*d*l-r*n*u+e*a*u)*A,this}scale(t){let e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,d=a+a,u=o*c,f=o*h,p=o*d,x=r*h,g=r*d,m=a*d,v=l*c,b=l*h,y=l*d,w=n.x,S=n.y,A=n.z;return i[0]=(1-(x+m))*w,i[1]=(f+y)*w,i[2]=(p-b)*w,i[3]=0,i[4]=(f-y)*S,i[5]=(1-(u+m))*S,i[6]=(g+v)*S,i[7]=0,i[8]=(p+b)*A,i[9]=(g-v)*A,i[10]=(1-(u+x))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,o=Zo.set(i[0],i[1],i[2]).length(),r=Zo.set(i[4],i[5],i[6]).length(),a=Zo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],Fi.copy(this);let c=1/o,h=1/r,d=1/a;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=d,Fi.elements[9]*=d,Fi.elements[10]*=d,e.setFromRotationMatrix(Fi),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,i,o,r,a=Oi,l=!1){let c=this.elements,h=2*o/(e-t),d=2*o/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(l)p=o/(r-o),x=r*o/(r-o);else if(a===Oi)p=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===Kr)p=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=Oi,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(l)p=1/(r-o),x=r/(r-o);else if(a===Oi)p=-2/(r-o),x=-(r+o)/(r-o);else if(a===Kr)p=-1/(r-o),x=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Zo=new O,Fi=new de,Um=new O(0,0,0),Om=new O(1,1,1),zs=new O,dl=new O,hi=new O,kf=new de,Hf=new xn,vn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,o=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ue(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hf.setFromEuler(this),this.setFromQuaternion(Hf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},km=0,Vf=new O,Ko=new xn,ds=new de,fl=new O,Hr=new O,Hm=new O,Vm=new xn,Gf=new O(1,0,0),Wf=new O(0,1,0),qf=new O(0,0,1),Xf={type:"added"},Gm={type:"removed"},Jo={type:"childadded",child:null},Su={type:"childremoved",child:null},ee=class s extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new O,e=new vn,n=new xn,i=new O(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new de},normalMatrix:{value:new le}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ko.setFromAxisAngle(t,e),this.quaternion.multiply(Ko),this}rotateOnWorldAxis(t,e){return Ko.setFromAxisAngle(t,e),this.quaternion.premultiply(Ko),this}rotateX(t){return this.rotateOnAxis(Gf,t)}rotateY(t){return this.rotateOnAxis(Wf,t)}rotateZ(t){return this.rotateOnAxis(qf,t)}translateOnAxis(t,e){return Vf.copy(t).applyQuaternion(this.quaternion),this.position.add(Vf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gf,t)}translateY(t){return this.translateOnAxis(Wf,t)}translateZ(t){return this.translateOnAxis(qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fl.copy(t):fl.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(Hr,fl,this.up):ds.lookAt(fl,Hr,this.up),this.quaternion.setFromRotationMatrix(ds),i&&(ds.extractRotation(i.matrixWorld),Ko.setFromRotationMatrix(ds),this.quaternion.premultiply(Ko.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xf),Jo.child=t,this.dispatchEvent(Jo),Jo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gm),Su.child=t,this.dispatchEvent(Su),Su.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xf),Jo.child=t,this.dispatchEvent(Jo),Jo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,Hm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Vm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(o(t.animations,l))}}if(e){let a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),f=r(t.animations),p=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ee.DEFAULT_UP=new O(0,1,0);ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ui=new O,fs=new O,Eu=new O,ps=new O,Qo=new O,$o=new O,Yf=new O,Tu=new O,Au=new O,Ru=new O,Cu=new Ne,Pu=new Ne,Iu=new Ne,Us=class s{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ui.subVectors(t,e),i.cross(Ui);let o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){Ui.subVectors(i,e),fs.subVectors(n,e),Eu.subVectors(t,e);let r=Ui.dot(Ui),a=Ui.dot(fs),l=Ui.dot(Eu),c=fs.dot(fs),h=fs.dot(Eu),d=r*c-a*a;if(d===0)return o.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(r*h-a*l)*u;return o.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(t,e,n,i,o,r,a,l){return this.getBarycoord(t,e,n,i,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,ps.x),l.addScaledVector(r,ps.y),l.addScaledVector(a,ps.z),l)}static getInterpolatedAttribute(t,e,n,i,o,r){return Cu.setScalar(0),Pu.setScalar(0),Iu.setScalar(0),Cu.fromBufferAttribute(t,e),Pu.fromBufferAttribute(t,n),Iu.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Cu,o.x),r.addScaledVector(Pu,o.y),r.addScaledVector(Iu,o.z),r}static isFrontFacing(t,e,n,i){return Ui.subVectors(n,e),fs.subVectors(t,e),Ui.cross(fs).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),Ui.cross(fs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,o=this.c,r,a;Qo.subVectors(i,n),$o.subVectors(o,n),Tu.subVectors(t,n);let l=Qo.dot(Tu),c=$o.dot(Tu);if(l<=0&&c<=0)return e.copy(n);Au.subVectors(t,i);let h=Qo.dot(Au),d=$o.dot(Au);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Qo,r);Ru.subVectors(t,o);let f=Qo.dot(Ru),p=$o.dot(Ru);if(p>=0&&f<=p)return e.copy(o);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector($o,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Yf.subVectors(o,i),a=(d-h)/(d-h+(f-p)),e.copy(i).addScaledVector(Yf,a);let m=1/(g+x+u);return r=x*m,a=u*m,e.copy(n).addScaledVector(Qo,r).addScaledVector($o,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bs={h:0,s:0,l:0},pl={h:0,s:0,l:0};function Nu(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=me.workingColorSpace){if(t=Lm(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Nu(r,o,t+1/3),this.g=Nu(r,o,t),this.b=Nu(r,o,t-1/3)}return me.colorSpaceToWorking(this,i),this}setStyle(t,e=Ce){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=Up[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}copyLinearToSRGB(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return me.workingToColorSpace(Un.copy(this),t),Math.round(ue(Un.r*255,0,255))*65536+Math.round(ue(Un.g*255,0,255))*256+Math.round(ue(Un.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(Un.copy(this),e);let n=Un.r,i=Un.g,o=Un.b,r=Math.max(n,i,o),a=Math.min(n,i,o),l,c,h=(a+r)/2;if(a===r)l=0,c=0;else{let d=r-a;switch(c=h<=.5?d/(r+a):d/(2-r-a),r){case n:l=(i-o)/d+(i<o?6:0);break;case i:l=(o-n)/d+2;break;case o:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(Un.copy(this),e),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=Ce){me.workingToColorSpace(Un.copy(this),t);let e=Un.r,n=Un.g,i=Un.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Bs),this.setHSL(Bs.h+t,Bs.s+e,Bs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bs),t.getHSL(pl);let n=pu(Bs.h,pl.h,e),i=pu(Bs.s,pl.s,e),o=pu(Bs.l,pl.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Pt;Pt.NAMES=Up;var Wm=0,Yi=class extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Ca(),this.name="",this.type="Material",this.blending=xo,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rl,this.blendDst=Cl,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xo&&(n.blending=this.blending),this.side!==gs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rl&&(n.blendSrc=this.blendSrc),this.blendDst!==Cl&&(n.blendDst=this.blendDst),this.blendEquation!==di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==go&&(n.stencilFail=this.stencilFail),this.stencilZFail!==go&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==go&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){let r=[];for(let a in o){let l=o[a];delete l.metadata,r.push(l)}return r}if(e){let o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},On=class extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var hn=new O,ml=new Et,qm=0,Qe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qu,this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ml.fromBufferAttribute(this,e),ml.applyMatrix3(t),this.setXY(e,ml.x,ml.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ur(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Jn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ur(e,this.array)),e}setX(t,e){return this.normalized&&(e=Jn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ur(e,this.array)),e}setY(t,e){return this.normalized&&(e=Jn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ur(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Jn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ur(e,this.array)),e}setW(t,e){return this.normalized&&(e=Jn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Jn(e,this.array),n=Jn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Jn(e,this.array),n=Jn(n,this.array),i=Jn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=Jn(e,this.array),n=Jn(n,this.array),i=Jn(i,this.array),o=Jn(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qu&&(t.usage=this.usage),t}};var ea=class extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var na=class extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xm=0,Ei=new de,Lu=new ee,tr=new O,ui=new Ti,Vr=new Ti,An=new O,Ge=class s extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ud(t)?na:ea)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new le().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,e,n){return Ei.makeTranslation(t,e,n),this.applyMatrix4(Ei),this}scale(t,e,n){return Ei.makeScale(t,e,n),this.applyMatrix4(Ei),this}lookAt(t){return Lu.lookAt(t),Lu.updateMatrix(),this.applyMatrix4(Lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,o=t.length;i<o;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let o=e[n];ui.setFromBufferAttribute(o),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){let a=e[o];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(ui.min,Vr.min),ui.expandByPoint(An),An.addVectors(ui.max,Vr.max),ui.expandByPoint(An)):(ui.expandByPoint(Vr.min),ui.expandByPoint(Vr.max))}ui.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)An.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(An));if(e)for(let o=0,r=e.length;o<r;o++){let a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)An.fromBufferAttribute(a,c),l&&(tr.fromBufferAttribute(t,c),An.add(tr)),i=Math.max(i,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new O,l[P]=new O;let c=new O,h=new O,d=new O,u=new Et,f=new Et,p=new Et,x=new O,g=new O;function m(P,_,M){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,_),d.fromBufferAttribute(n,M),u.fromBufferAttribute(o,P),f.fromBufferAttribute(o,_),p.fromBufferAttribute(o,M),h.sub(c),d.sub(c),f.sub(u),p.sub(u);let R=1/(f.x*p.y-p.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(R),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(R),a[P].add(x),a[_].add(x),a[M].add(x),l[P].add(g),l[_].add(g),l[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,_=v.length;P<_;++P){let M=v[P],R=M.start,N=M.count;for(let I=R,U=R+N;I<U;I+=3)m(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let b=new O,y=new O,w=new O,S=new O;function A(P){w.fromBufferAttribute(i,P),S.copy(w);let _=a[P];b.copy(_),b.sub(w.multiplyScalar(w.dot(_))).normalize(),y.crossVectors(S,_);let R=y.dot(l[P])<0?-1:1;r.setXYZW(P,b.x,b.y,b.z,R)}for(let P=0,_=v.length;P<_;++P){let M=v[P],R=M.start,N=M.count;for(let I=R,U=R+N;I<U;I+=3)A(t.getX(I+0)),A(t.getX(I+1)),A(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new O,o=new O,r=new O,a=new O,l=new O,c=new O,h=new O,d=new O;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,p),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),h.subVectors(r,o),d.subVectors(i,o),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,o),d.subVectors(i,o),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)An.fromBufferAttribute(t,e),An.normalize(),t.setXYZ(e,An.x,An.y,An.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new Qe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let o=t.morphAttributes;for(let c in o){let h=[],d=o[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jf=new de,po=new ta,gl=new ks,Zf=new O,xl=new O,vl=new O,yl=new O,Du=new O,bl=new O,Kf=new O,Ml=new O,tt=class extends ee{constructor(t=new Ge,e=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){let a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(o&&a){bl.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let h=a[l],d=o[l];h!==0&&(Du.fromBufferAttribute(d,t),r?bl.addScaledVector(Du,h):bl.addScaledVector(Du.sub(e),h))}e.add(bl)}return e}raycast(t,e){let n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(o),po.copy(t.ray).recast(t.near),!(gl.containsPoint(po.origin)===!1&&(po.intersectSphere(gl,Zf)===null||po.origin.distanceToSquared(Zf)>(t.far-t.near)**2))&&(jf.copy(o).invert(),po.copy(t.ray).applyMatrix4(jf),!(n.boundingBox!==null&&po.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,po)))}_computeIntersections(t,e,n){let i,o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=r[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,w=b;y<w;y+=3){let S=a.getX(y),A=a.getX(y+1),P=a.getX(y+2);i=wl(this,m,t,n,c,h,d,S,A,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),b=a.getX(g+1),y=a.getX(g+2);i=wl(this,r,t,n,c,h,d,v,b,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=r[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,w=b;y<w;y+=3){let S=y,A=y+1,P=y+2;i=wl(this,m,t,n,c,h,d,S,A,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=g,b=g+1,y=g+2;i=wl(this,r,t,n,c,h,d,v,b,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Ym(s,t,e,n,i,o,r,a){let l;if(t.side===Nn?l=n.intersectTriangle(r,o,i,!0,a):l=n.intersectTriangle(i,o,r,t.side===gs,a),l===null)return null;Ml.copy(a),Ml.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ml);return c<e.near||c>e.far?null:{distance:c,point:Ml.clone(),object:s}}function wl(s,t,e,n,i,o,r,a,l,c){s.getVertexPosition(a,xl),s.getVertexPosition(l,vl),s.getVertexPosition(c,yl);let h=Ym(s,t,e,n,xl,vl,yl,Kf);if(h){let d=new O;Us.getBarycoord(Kf,xl,vl,yl,d),i&&(h.uv=Us.getInterpolatedAttribute(i,a,l,c,d,new Et)),o&&(h.uv1=Us.getInterpolatedAttribute(o,a,l,c,d,new Et)),r&&(h.normal=Us.getInterpolatedAttribute(r,a,l,c,d,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new O,materialIndex:0};Us.getNormal(xl,vl,yl,u.normal),h.face=u,h.barycoord=d}return h}var ze=class s extends Ge{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};let a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,r,o,0),p("z","y","x",1,-1,n,e,-t,r,o,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,o,4),p("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2));function p(x,g,m,v,b,y,w,S,A,P,_){let M=y/A,R=w/P,N=y/2,I=w/2,U=S/2,z=A+1,L=P+1,K=0,V=0,$=new O;for(let dt=0;dt<L;dt++){let yt=dt*R-I;for(let rt=0;rt<z;rt++){let Xt=rt*M-N;$[x]=Xt*v,$[g]=yt*b,$[m]=U,c.push($.x,$.y,$.z),$[x]=0,$[g]=0,$[m]=S>0?1:-1,h.push($.x,$.y,$.z),d.push(rt/A),d.push(1-dt/P),K+=1}}for(let dt=0;dt<P;dt++)for(let yt=0;yt<A;yt++){let rt=u+yt+z*dt,Xt=u+yt+z*(dt+1),Yt=u+(yt+1)+z*(dt+1),jt=u+(yt+1)+z*dt;l.push(rt,Xt,jt),l.push(Xt,Yt,jt),V+=6}a.addGroup(f,V,_),f+=V,u+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Po(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function kn(s){let t={};for(let e=0;e<s.length;e++){let n=Po(s[e]);for(let i in n)t[i]=n[i]}return t}function jm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function dd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var yn={clone:Po,merge:kn},Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pe=class extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zm,this.fragmentShader=Km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Po(t.uniforms),this.uniformsGroups=jm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ia=class extends ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fs=new O,Jf=new Et,Qf=new Et,gn=class extends ia{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(fu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,Jf,Qf),e.subVectors(Qf,Jf)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fu*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}let a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},er=-90,nr=1,zl=class extends ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new gn(er,nr,t,e);i.layers=this.layers,this.add(i);let o=new gn(er,nr,t,e);o.layers=this.layers,this.add(o);let r=new gn(er,nr,t,e);r.layers=this.layers,this.add(r);let a=new gn(er,nr,t,e);a.layers=this.layers,this.add(a);let l=new gn(er,nr,t,e);l.layers=this.layers,this.add(l);let c=new gn(er,nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,l]=e;for(let c of e)this.remove(c);if(t===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sa=class extends Rn{constructor(t=[],e=Ro,n,i,o,r,a,l,c,h){super(t,e,n,i,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bl=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new sa(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ze(5,5,5),o=new Pe({name:"CubemapFromEquirect",uniforms:Po(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:dn});o.uniforms.tEquirect.value=e;let r=new tt(i,o),a=e.minFilter;return e.minFilter===Ji&&(e.minFilter=fi),new zl(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}},ae=class extends ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jm={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jm)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var bo=class extends ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Hs=class extends Rn{constructor(t=null,e=1,n=1,i,o,r,a,l,c=un,h=un,d,u){super(null,r,a,l,c,h,i,o,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vs=class extends Qe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ir=new de,$f=new de,_l=[],tp=new Ti,Qm=new de,Gr=new tt,Wr=new ks,vs=class extends tt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Qm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),tp.copy(t.boundingBox).applyMatrix4(ir),this.boundingBox.union(tp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ks),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),Wr.copy(t.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),t.ray.intersectsSphere(Wr)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,ir),$f.multiplyMatrices(n,ir),Gr.matrixWorld=$f,Gr.raycast(t,_l);for(let r=0,a=_l.length;r<a;r++){let l=_l[r];l.instanceId=o,l.object=this,e.push(l)}_l.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hs(new Float32Array(i*this.count),i,this.count,Ec,ki));let o=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let a=this.geometry.morphTargetsRelative?1:1-r,l=i*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zu=new O,$m=new O,tg=new le,Xi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=zu.subVectors(n,e).cross($m.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(zu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tg.getNormalMatrix(t),i=this.coplanarPoint(zu).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},mo=new ks,eg=new Et(.5,.5),Sl=new O,hr=class{constructor(t=new Xi,e=new Xi,n=new Xi,i=new Xi,o=new Xi,r=new Xi){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Oi,n=!1){let i=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],c=o[3],h=o[4],d=o[5],u=o[6],f=o[7],p=o[8],x=o[9],g=o[10],m=o[11],v=o[12],b=o[13],y=o[14],w=o[15];if(i[0].setComponents(c-r,f-h,m-p,w-v).normalize(),i[1].setComponents(c+r,f+h,m+p,w+v).normalize(),i[2].setComponents(c+a,f+d,m+x,w+b).normalize(),i[3].setComponents(c-a,f-d,m-x,w-b).normalize(),n)i[4].setComponents(l,u,g,y).normalize(),i[5].setComponents(c-l,f-u,m-g,w-y).normalize();else if(i[4].setComponents(c-l,f-u,m-g,w-y).normalize(),e===Oi)i[5].setComponents(c+l,f+u,m+g,w+y).normalize();else if(e===Kr)i[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mo)}intersectsSprite(t){mo.center.set(0,0,0);let e=eg.distanceTo(t.center);return mo.radius=.7071067811865476+e,mo.applyMatrix4(t.matrixWorld),this.intersectsSphere(mo)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Sl.x=i.normal.x>0?t.max.x:t.min.x,Sl.y=i.normal.y>0?t.max.y:t.min.y,Sl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cn=class extends Rn{constructor(t,e,n,i,o,r,a,l,c){super(t,e,n,i,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mo=class extends Rn{constructor(t,e,n=js,i,o,r,a=un,l=un,c,h=or,d=1){if(h!==or&&h!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},oa=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gs=class s extends Ge{constructor(t=1,e=1,n=4,i=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:o},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),o=Math.max(1,Math.floor(o));let r=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=n*2+o,x=i+1,g=new O,m=new O;for(let v=0;v<=p;v++){let b=0,y=0,w=0,S=0;if(v<=n){let _=v/n,M=_*Math.PI/2;y=-h-t*Math.cos(M),w=t*Math.sin(M),S=-t*Math.cos(M),b=_*d}else if(v<=n+o){let _=(v-n)/o;y=-h+_*e,w=t,S=0,b=d+_*u}else{let _=(v-n-o)/n,M=_*Math.PI/2;y=h+t*Math.sin(M),w=t*Math.cos(M),S=t*Math.sin(M),b=d+u+_*d}let A=Math.max(0,Math.min(1,b/f)),P=0;v===0?P=.5/i:v===p&&(P=-.5/i);for(let _=0;_<=i;_++){let M=_/i,R=M*Math.PI*2,N=Math.sin(R),I=Math.cos(R);m.x=-w*I,m.y=y,m.z=w*N,a.push(m.x,m.y,m.z),g.set(-w*I,S,w*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(M+P,A)}if(v>0){let _=(v-1)*x;for(let M=0;M<i;M++){let R=_+M,N=_+M+1,I=v*x+M,U=v*x+M+1;r.push(R,N,I),r.push(N,U,I)}}}this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ra=class s extends Ge{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let o=[],r=[],a=[],l=[],c=new O,h=new Et;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ve=class s extends Ge{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),o=Math.floor(o);let h=[],d=[],u=[],f=[],p=0,x=[],g=n/2,m=0;v(),r===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(f,2));function v(){let y=new O,w=new O,S=0,A=(e-t)/n;for(let P=0;P<=o;P++){let _=[],M=P/o,R=M*(e-t)+t;for(let N=0;N<=i;N++){let I=N/i,U=I*l+a,z=Math.sin(U),L=Math.cos(U);w.x=R*z,w.y=-M*n+g,w.z=R*L,d.push(w.x,w.y,w.z),y.set(z,A,L).normalize(),u.push(y.x,y.y,y.z),f.push(I,1-M),_.push(p++)}x.push(_)}for(let P=0;P<i;P++)for(let _=0;_<o;_++){let M=x[_][P],R=x[_+1][P],N=x[_+1][P+1],I=x[_][P+1];(t>0||_!==0)&&(h.push(M,R,I),S+=3),(e>0||_!==o-1)&&(h.push(R,N,I),S+=3)}c.addGroup(m,S,0),m+=S}function b(y){let w=p,S=new Et,A=new O,P=0,_=y===!0?t:e,M=y===!0?1:-1;for(let N=1;N<=i;N++)d.push(0,g*M,0),u.push(0,M,0),f.push(.5,.5),p++;let R=p;for(let N=0;N<=i;N++){let U=N/i*l+a,z=Math.cos(U),L=Math.sin(U);A.x=_*L,A.y=g*M,A.z=_*z,d.push(A.x,A.y,A.z),u.push(0,M,0),S.x=z*.5+.5,S.y=L*.5*M+.5,f.push(S.x,S.y),p++}for(let N=0;N<i;N++){let I=w+N,U=R+N;y===!0?h.push(U,U+1,I):h.push(U+1,U,I),P+=3}c.addGroup(m,P,y===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ji=class s extends ve{constructor(t=1,e=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fl=class s extends Ge{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let o=[],r=[];a(i),c(n),h(),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(o.slice(),3)),this.setAttribute("uv",new oe(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new O,y=new O,w=new O;for(let S=0;S<e.length;S+=3)f(e[S+0],b),f(e[S+1],y),f(e[S+2],w),l(b,y,w,v)}function l(v,b,y,w){let S=w+1,A=[];for(let P=0;P<=S;P++){A[P]=[];let _=v.clone().lerp(y,P/S),M=b.clone().lerp(y,P/S),R=S-P;for(let N=0;N<=R;N++)N===0&&P===S?A[P][N]=_:A[P][N]=_.clone().lerp(M,N/R)}for(let P=0;P<S;P++)for(let _=0;_<2*(S-P)-1;_++){let M=Math.floor(_/2);_%2===0?(u(A[P][M+1]),u(A[P+1][M]),u(A[P][M])):(u(A[P][M+1]),u(A[P+1][M+1]),u(A[P+1][M]))}}function c(v){let b=new O;for(let y=0;y<o.length;y+=3)b.x=o[y+0],b.y=o[y+1],b.z=o[y+2],b.normalize().multiplyScalar(v),o[y+0]=b.x,o[y+1]=b.y,o[y+2]=b.z}function h(){let v=new O;for(let b=0;b<o.length;b+=3){v.x=o[b+0],v.y=o[b+1],v.z=o[b+2];let y=g(v)/2/Math.PI+.5,w=m(v)/Math.PI+.5;r.push(y,1-w)}p(),d()}function d(){for(let v=0;v<r.length;v+=6){let b=r[v+0],y=r[v+2],w=r[v+4],S=Math.max(b,y,w),A=Math.min(b,y,w);S>.9&&A<.1&&(b<.2&&(r[v+0]+=1),y<.2&&(r[v+2]+=1),w<.2&&(r[v+4]+=1))}}function u(v){o.push(v.x,v.y,v.z)}function f(v,b){let y=v*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function p(){let v=new O,b=new O,y=new O,w=new O,S=new Et,A=new Et,P=new Et;for(let _=0,M=0;_<o.length;_+=9,M+=6){v.set(o[_+0],o[_+1],o[_+2]),b.set(o[_+3],o[_+4],o[_+5]),y.set(o[_+6],o[_+7],o[_+8]),S.set(r[M+0],r[M+1]),A.set(r[M+2],r[M+3]),P.set(r[M+4],r[M+5]),w.copy(v).add(b).add(y).divideScalar(3);let R=g(w);x(S,M+0,v,R),x(A,M+2,b,R),x(P,M+4,y,R)}}function x(v,b,y,w){w<0&&v.x===1&&(r[b]=v.x-1),y.x===0&&y.z===0&&(r[b]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,o=n.length,r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(o-1);let h=n[i],u=n[i+1]-h,f=(r-h)/u;return(i+f)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);let r=this.getPoint(i),a=this.getPoint(o),l=e||(r.isVector2?new Et:new O);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,i=[],o=[],r=[],a=new O,l=new de;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new O)}o[0]=new O,r[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ue(i[f-1].dot(i[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,p))}r[f].crossVectors(i[f],o[f])}if(e===!0){let f=Math.acos(ue(o[0].dot(o[t]),-1,1));f/=t,i[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let p=1;p<=t;p++)o[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),r[p].crossVectors(i[p],o[p])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},aa=class extends Ai{constructor(t=0,e=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){let n=e,i=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);let a=this.aStartAngle+t*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ul=class extends aa{constructor(t,e,n,i,o,r){super(t,e,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};function fd(){let s=0,t=0,e=0,n=0;function i(o,r,a,l){s=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){i(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,d){let u=(r-o)/c-(a-o)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+d)+(l-a)/d;u*=h,f*=h,i(r,a,u,f)},calc:function(o){let r=o*o,a=r*o;return s+t*o+e*r+n*a}}}var El=new O,Bu=new fd,Fu=new fd,Uu=new fd,Ws=class extends Ai{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new O){let n=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%o]:(El.subVectors(i[0],i[1]).add(i[0]),c=El);let d=i[a%o],u=i[(a+1)%o];if(this.closed||a+2<o?h=i[(a+2)%o]:(El.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=El),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Bu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,g),Fu.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,g),Uu.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Bu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Fu.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Uu.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Bu.calc(l),Fu.calc(l),Uu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new O().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ep(s,t,e,n,i){let o=(n-t)*.5,r=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*s+e}function ng(s,t){let e=1-s;return e*e*t}function ig(s,t){return 2*(1-s)*s*t}function sg(s,t){return s*s*t}function Xr(s,t,e,n){return ng(s,t)+ig(s,e)+sg(s,n)}function og(s,t){let e=1-s;return e*e*e*t}function rg(s,t){let e=1-s;return 3*e*e*s*t}function ag(s,t){return 3*(1-s)*s*s*t}function lg(s,t){return s*s*s*t}function Yr(s,t,e,n,i){return og(s,t)+rg(s,e)+ag(s,n)+lg(s,i)}var Ol=class extends Ai{constructor(t=new Et,e=new Et,n=new Et,i=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Et){let n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Yr(t,i.x,o.x,r.x,a.x),Yr(t,i.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kl=class extends Ai{constructor(t=new O,e=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new O){let n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Yr(t,i.x,o.x,r.x,a.x),Yr(t,i.y,o.y,r.y,a.y),Yr(t,i.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hl=class extends Ai{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vl=class extends Ai{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gl=class extends Ai{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Xr(t,i.x,o.x,r.x),Xr(t,i.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends Ai{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Xr(t,i.x,o.x,r.x),Xr(t,i.y,o.y,r.y),Xr(t,i.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wl=class extends Ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),a=o-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],d=i[r>i.length-3?i.length-1:r+2];return n.set(ep(a,l.x,c.x,h.x,d.x),ep(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Et().fromArray(i))}return this}},cg=Object.freeze({__proto__:null,ArcCurve:Ul,CatmullRomCurve3:Ws,CubicBezierCurve:Ol,CubicBezierCurve3:kl,EllipseCurve:aa,LineCurve:Hl,LineCurve3:Vl,QuadraticBezierCurve:Gl,QuadraticBezierCurve3:la,SplineCurve:Wl});var ca=class s extends Fl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ri=class s extends Ge{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ue(i,0,Math.PI*2);let o=[],r=[],a=[],l=[],c=[],h=1/e,d=new O,u=new Et,f=new O,p=new O,x=new O,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=e;v++){let b=n+v*h*i,y=Math.sin(b),w=Math.cos(b);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*y,d.y=t[S].y,d.z=t[S].x*w,r.push(d.x,d.y,d.z),u.x=v/e,u.y=S/(t.length-1),a.push(u.x,u.y);let A=l[3*S+0]*y,P=l[3*S+1],_=l[3*S+0]*w;c.push(A,P,_)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let y=b+v*t.length,w=y,S=y+t.length,A=y+t.length+1,P=y+1;o.push(w,S,P),o.push(A,P,S)}this.setIndex(o),this.setAttribute("position",new oe(r,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Le=class s extends Ge{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*u-r;for(let b=0;b<c;b++){let y=b*d-o;p.push(y,-v,0),x.push(0,0,1),g.push(b/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let b=v+c*m,y=v+c*(m+1),w=v+1+c*(m+1),S=v+1+c*m;f.push(b,y,S),f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ae=class s extends Ge{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(r+a,Math.PI),c=0,h=[],d=new O,u=new O,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],b=m/n,y=0;m===0&&r===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let S=w/e;d.x=-t*Math.cos(i+S*o)*Math.sin(r+b*a),d.y=t*Math.cos(r+b*a),d.z=t*Math.sin(i+S*o)*Math.sin(r+b*a),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(S+y,1-b),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let b=h[m][v+1],y=h[m][v],w=h[m+1][v],S=h[m+1][v+1];(m!==0||r>0)&&f.push(b,y,S),(m!==n-1||l<Math.PI)&&f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ze=class s extends Ge{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);let r=[],a=[],l=[],c=[],h=new O,d=new O,u=new O;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let x=p/i*o,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let x=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,v=(i+1)*f+p;r.push(x,g,v),r.push(g,m,v)}this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ha=class s extends Ge{constructor(t=new la(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,i=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:o};let r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new O,l=new O,c=new Et,h=new O,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(f,2));function x(){for(let b=0;b<e;b++)g(b);g(o===!1?e:0),v(),m()}function g(b){h=t.getPointAt(b/e,h);let y=r.normals[b],w=r.binormals[b];for(let S=0;S<=i;S++){let A=S/i*Math.PI*2,P=Math.sin(A),_=-Math.cos(A);l.x=_*y.x+P*w.x,l.y=_*y.y+P*w.y,l.z=_*y.z+P*w.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=e;b++)for(let y=1;y<=i;y++){let w=(i+1)*(b-1)+(y-1),S=(i+1)*b+(y-1),A=(i+1)*b+y,P=(i+1)*(b-1)+y;p.push(w,S,P),p.push(S,A,P)}}function v(){for(let b=0;b<=e;b++)for(let y=0;y<=i;y++)c.x=b/e,c.y=y/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new cg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ua=class extends Pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},St=class extends Yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qt=class extends St{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var da=class extends Yi{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},fa=class extends Yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ql=class extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xl=class extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Tl(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function hg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var wo=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],o=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=o)){let a=e[1];t<a&&(n=2,o=a);for(let l=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=o,o=e[--n-1],t>=o)break t}r=n,n=0;break e}break n}for(;n<r;){let a=n+r>>>1;t<e[a]?r=a:n=a+1}if(i=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,i)}return this.interpolate_(n,o,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,o=t*i;for(let r=0;r!==i;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yl=class extends wo{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hu,endingEnd:Hu}}intervalChanged_(t,e,n){let i=this.parameterPositions,o=t-2,r=t+1,a=i[o],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case Vu:o=t,a=2*e-n;break;case Gu:o=i.length-2,a=e+i[o]-i[o+1];break;default:o=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vu:r=t,l=2*n-e;break;case Gu:r=1,l=n+i[1]-i[0];break;default:r=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(t,e,n,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,v=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,b=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let w=0;w!==a;++w)o[w]=m*r[h+w]+v*r[c+w]+b*r[l+w]+y*r[d+w];return o}},jl=class extends wo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)o[u]=r[c+u]*d+r[l+u]*h;return o}},Zl=class extends wo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},pi=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tl(e,this.TimeBufferType),this.values=Tl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Tl(t.times,Array),values:Tl(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case Il:e=this.InterpolantFactoryMethodLinear;break;case Al:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Il;case this.InterpolantFactoryMethodSmooth:return Al}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,o=0,r=i-1;for(;o!==i&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==i){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(i!==void 0&&hg(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Al,o=t.length-1,r=1;for(let a=1;a<o;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];let d=a*n,u=r*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,l=r*n,c=0;c!==n;++c)e[l+c]=e[a+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Il;var qs=class extends pi{constructor(t,e,n){super(t,e,n)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=jr;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends pi{constructor(t,e,n,i){super(t,e,n,i)}};Kl.prototype.ValueTypeName="color";var Jl=class extends pi{constructor(t,e,n,i){super(t,e,n,i)}};Jl.prototype.ValueTypeName="number";var Ql=class extends wo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)xn.slerpFlat(o,0,r,c-a,r,c,l);return o}},pa=class extends pi{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends pi{constructor(t,e,n){super(t,e,n)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=jr;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends pi{constructor(t,e,n,i){super(t,e,n,i)}};$l.prototype.ValueTypeName="vector";var tc=class{constructor(t,e,n){let i=this,o=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,o===!1&&i.onStart!==void 0&&i.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Op=new tc,ec=class{constructor(t){this.manager=t!==void 0?t:Op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,o){n.load(t,i,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ec.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=class extends ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ma=class extends Ys{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ou=new de,np=new O,ip=new O,ga=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;np.setFromMatrixPosition(t.matrixWorld),e.position.copy(np),ip.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ip),e.updateMatrixWorld(),Ou.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ou,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ou)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xu=class extends ga{constructor(){super(new gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Jr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,o=t.distance||e.far;(n!==e.fov||i!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=i,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},xa=class extends Ys{constructor(t,e,n=0,i=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ee.DEFAULT_UP),this.updateMatrix(),this.target=new ee,this.distance=n,this.angle=i,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Xu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},sp=new de,qr=new O,ku=new O,Yu=class extends ga{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Et(4,2),this._viewportCount=6,this._viewports=[new Ne(2,1,1,1),new Ne(0,1,1,1),new Ne(3,1,1,1),new Ne(1,1,1,1),new Ne(3,0,1,1),new Ne(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),qr.setFromMatrixPosition(t.matrixWorld),n.position.copy(qr),ku.copy(n.position),ku.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ku),n.updateMatrixWorld(),i.makeTranslation(-qr.x,-qr.y,-qr.z),sp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sp,n.coordinateSystem,n.reversedDepth)}},Zi=class extends Ys{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Yu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},_o=class extends ia{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,o=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ju=class extends ga{constructor(){super(new _o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},va=class extends Ys{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ee.DEFAULT_UP),this.updateMatrix(),this.target=new ee,this.shadow=new ju}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ya=class extends Ys{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}};var nc=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},So=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var pd="\\[\\]\\.:\\/",ug=new RegExp("["+pd+"]","g"),md="[^"+pd+"]",dg="[^"+pd.replace("\\.","")+"]",fg=/((?:WC+[\/:])*)/.source.replace("WC",md),pg=/(WCOD+)?/.source.replace("WCOD",dg),mg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",md),gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",md),xg=new RegExp("^"+fg+pg+mg+gg+"$"),vg=["material","materials","bones","map"],Zu=class{constructor(t,e,n){let i=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,o=n.length;i!==o;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ug,"")}static parseTrackName(t){let e=xg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let o=n.nodeName.substring(i+1);vg.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,o=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[i];if(r===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Zu;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b_=new Float32Array(1);var op=new de,Eo=class{constructor(t,e,n=0,i=1/0){this.ray=new ta(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return op.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(op),this}intersectObject(t,e=!0,n=[]){return Ku(t,this,n,e),n.sort(rp),n}intersectObjects(t,e=!0,n=[]){for(let i=0,o=t.length;i<o;i++)Ku(t[i],this,n,e);return n.sort(rp),n}};function rp(s,t){return s.distance-t.distance}function Ku(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let o=s.children;for(let r=0,a=o.length;r<a;r++)Ku(o[r],t,e,!0)}}function gd(s,t,e,n){let i=yg(n);switch(e){case rd:return s*t;case Ec:return s*t/i.components*i.byteLength;case Tc:return s*t/i.components*i.byteLength;case ld:return s*t*2/i.components*i.byteLength;case Ac:return s*t*2/i.components*i.byteLength;case ad:return s*t*3/i.components*i.byteLength;case Qn:return s*t*4/i.components*i.byteLength;case Rc:return s*t*4/i.components*i.byteLength;case Sa:case Ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Aa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Pc:case Nc:return Math.max(s,16)*Math.max(t,8)/4;case Cc:case Ic:return Math.max(s,8)*Math.max(t,8)/2;case Lc:case Dc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case zc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case kc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case qc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case jc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Kc:case Jc:case Qc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case $c:case th:return Math.ceil(s/4)*Math.ceil(t/4)*8;case eh:case nh:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yg(s){switch(s){case mi:case nd:return{byteLength:1,components:1};case dr:case id:case fn:return{byteLength:2,components:1};case _c:case Sc:return{byteLength:2,components:4};case js:case wc:case ki:return{byteLength:4,components:1};case sd:case od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function c0(){let s=null,t=!1,e=null,n=null;function i(o,r){e(o,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function Tg(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:o,update:r}}var Ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rg=`#ifdef USE_ALPHAHASH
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
#endif`,Cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lg=`#ifdef USE_AOMAP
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
#endif`,Dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zg=`#ifdef USE_BATCHING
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
#endif`,Bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kg=`#ifdef USE_IRIDESCENCE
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
#endif`,Hg=`#ifdef USE_BUMPMAP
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kg=`#define PI 3.141592653589793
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
} // validated`,Jg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qg=`vec3 transformedNormal = objectNormal;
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
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",sx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ox=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,px=`#ifdef USE_GRADIENTMAP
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
}`,mx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vx=`uniform bool receiveShadow;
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
#endif`,yx=`#ifdef USE_ENVMAP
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
#endif`,bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sx=`PhysicalMaterial material;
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
#endif`,Ex=`struct PhysicalMaterial {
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
}`,Tx=`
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
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bx=`#if defined( USE_POINTS_UV )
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
#endif`,Fx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`#ifdef USE_MORPHTARGETS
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
#endif`,Gx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zx=`#ifdef USE_NORMALMAP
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
#endif`,Kx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ev=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ov=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,av=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uv=`float getShadowMask() {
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
}`,dv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fv=`#ifdef USE_SKINNING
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
#endif`,pv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mv=`#ifdef USE_SKINNING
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
#endif`,gv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bv=`#ifdef USE_TRANSMISSION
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
#endif`,Mv=`#ifdef USE_TRANSMISSION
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Av=`uniform sampler2D t2D;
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nv=`#include <common>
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
}`,Lv=`#if DEPTH_PACKING == 3200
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
}`,Dv=`#define DISTANCE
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
}`,zv=`#define DISTANCE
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uv=`uniform float scale;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,kv=`#include <common>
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Vv=`#define LAMBERT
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
}`,Gv=`#define LAMBERT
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
}`,Wv=`#define MATCAP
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
}`,qv=`#define MATCAP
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
}`,Xv=`#define NORMAL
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
}`,Yv=`#define NORMAL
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
}`,jv=`#define PHONG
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
}`,Zv=`#define PHONG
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
}`,Kv=`#define STANDARD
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
}`,Jv=`#define STANDARD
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
}`,Qv=`#define TOON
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
}`,$v=`#define TOON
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
}`,ty=`uniform float size;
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
}`,ey=`uniform vec3 diffuse;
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
}`,ny=`#include <common>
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
}`,iy=`uniform vec3 color;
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
}`,sy=`uniform float rotation;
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
}`,oy=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:Ag,alphahash_pars_fragment:Rg,alphamap_fragment:Cg,alphamap_pars_fragment:Pg,alphatest_fragment:Ig,alphatest_pars_fragment:Ng,aomap_fragment:Lg,aomap_pars_fragment:Dg,batching_pars_vertex:zg,batching_vertex:Bg,begin_vertex:Fg,beginnormal_vertex:Ug,bsdfs:Og,iridescence_fragment:kg,bumpmap_pars_fragment:Hg,clipping_planes_fragment:Vg,clipping_planes_pars_fragment:Gg,clipping_planes_pars_vertex:Wg,clipping_planes_vertex:qg,color_fragment:Xg,color_pars_fragment:Yg,color_pars_vertex:jg,color_vertex:Zg,common:Kg,cube_uv_reflection_fragment:Jg,defaultnormal_vertex:Qg,displacementmap_pars_vertex:$g,displacementmap_vertex:tx,emissivemap_fragment:ex,emissivemap_pars_fragment:nx,colorspace_fragment:ix,colorspace_pars_fragment:sx,envmap_fragment:ox,envmap_common_pars_fragment:rx,envmap_pars_fragment:ax,envmap_pars_vertex:lx,envmap_physical_pars_fragment:yx,envmap_vertex:cx,fog_vertex:hx,fog_pars_vertex:ux,fog_fragment:dx,fog_pars_fragment:fx,gradientmap_pars_fragment:px,lightmap_pars_fragment:mx,lights_lambert_fragment:gx,lights_lambert_pars_fragment:xx,lights_pars_begin:vx,lights_toon_fragment:bx,lights_toon_pars_fragment:Mx,lights_phong_fragment:wx,lights_phong_pars_fragment:_x,lights_physical_fragment:Sx,lights_physical_pars_fragment:Ex,lights_fragment_begin:Tx,lights_fragment_maps:Ax,lights_fragment_end:Rx,logdepthbuf_fragment:Cx,logdepthbuf_pars_fragment:Px,logdepthbuf_pars_vertex:Ix,logdepthbuf_vertex:Nx,map_fragment:Lx,map_pars_fragment:Dx,map_particle_fragment:zx,map_particle_pars_fragment:Bx,metalnessmap_fragment:Fx,metalnessmap_pars_fragment:Ux,morphinstance_vertex:Ox,morphcolor_vertex:kx,morphnormal_vertex:Hx,morphtarget_pars_vertex:Vx,morphtarget_vertex:Gx,normal_fragment_begin:Wx,normal_fragment_maps:qx,normal_pars_fragment:Xx,normal_pars_vertex:Yx,normal_vertex:jx,normalmap_pars_fragment:Zx,clearcoat_normal_fragment_begin:Kx,clearcoat_normal_fragment_maps:Jx,clearcoat_pars_fragment:Qx,iridescence_pars_fragment:$x,opaque_fragment:tv,packing:ev,premultiplied_alpha_fragment:nv,project_vertex:iv,dithering_fragment:sv,dithering_pars_fragment:ov,roughnessmap_fragment:rv,roughnessmap_pars_fragment:av,shadowmap_pars_fragment:lv,shadowmap_pars_vertex:cv,shadowmap_vertex:hv,shadowmask_pars_fragment:uv,skinbase_vertex:dv,skinning_pars_vertex:fv,skinning_vertex:pv,skinnormal_vertex:mv,specularmap_fragment:gv,specularmap_pars_fragment:xv,tonemapping_fragment:vv,tonemapping_pars_fragment:yv,transmission_fragment:bv,transmission_pars_fragment:Mv,uv_pars_fragment:wv,uv_pars_vertex:_v,uv_vertex:Sv,worldpos_vertex:Ev,background_vert:Tv,background_frag:Av,backgroundCube_vert:Rv,backgroundCube_frag:Cv,cube_vert:Pv,cube_frag:Iv,depth_vert:Nv,depth_frag:Lv,distanceRGBA_vert:Dv,distanceRGBA_frag:zv,equirect_vert:Bv,equirect_frag:Fv,linedashed_vert:Uv,linedashed_frag:Ov,meshbasic_vert:kv,meshbasic_frag:Hv,meshlambert_vert:Vv,meshlambert_frag:Gv,meshmatcap_vert:Wv,meshmatcap_frag:qv,meshnormal_vert:Xv,meshnormal_frag:Yv,meshphong_vert:jv,meshphong_frag:Zv,meshphysical_vert:Kv,meshphysical_frag:Jv,meshtoon_vert:Qv,meshtoon_frag:$v,points_vert:ty,points_frag:ey,shadow_vert:ny,shadow_frag:iy,sprite_vert:sy,sprite_frag:oy},Nt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Qi={basic:{uniforms:kn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:kn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:kn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:kn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:kn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:kn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:kn([Nt.points,Nt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:kn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:kn([Nt.common,Nt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:kn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:kn([Nt.sprite,Nt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:kn([Nt.common,Nt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:kn([Nt.lights,Nt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Qi.physical={uniforms:kn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var ih={r:0,b:0,g:0},Io=new vn,ry=new de;function ay(s,t,e,n,i,o,r){let a=new Pt(0),l=o===!0?0:1,c,h,d=null,u=0,f=null;function p(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function x(b){let y=!1,w=p(b);w===null?m(a,l):w&&w.isColor&&(m(w,1),y=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(b,y){let w=p(y);w&&(w.isCubeTexture||w.mapping===wa)?(h===void 0&&(h=new tt(new ze(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:Po(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Io.copy(y.backgroundRotation),Io.x*=-1,Io.y*=-1,Io.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Io.y*=-1,Io.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ry.makeRotationFromEuler(Io)),h.material.toneMapped=me.getTransfer(w.colorSpace)!==Re,(d!==w||u!==w.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=w,u=w.version,f=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new tt(new Le(2,2),new Pe({name:"BackgroundMaterial",uniforms:Po(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=me.getTransfer(w.colorSpace)!==Re,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||u!==w.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=w,u=w.version,f=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,y){b.getRGB(ih,dd(s)),n.buffers.color.setClear(ih.r,ih.g,ih.b,y,r)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:x,addToRenderList:g,dispose:v}}function ly(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),o=i,r=!1;function a(M,R,N,I,U){let z=!1,L=d(I,N,R);o!==L&&(o=L,c(o.object)),z=f(M,I,N,U),z&&p(M,I,N,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(z||r)&&(r=!1,y(M,R,N,I),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function d(M,R,N){let I=N.wireframe===!0,U=n[M.id];U===void 0&&(U={},n[M.id]=U);let z=U[R.id];z===void 0&&(z={},U[R.id]=z);let L=z[I];return L===void 0&&(L=u(l()),z[I]=L),L}function u(M){let R=[],N=[],I=[];for(let U=0;U<e;U++)R[U]=0,N[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:I,object:M,attributes:{},index:null}}function f(M,R,N,I){let U=o.attributes,z=R.attributes,L=0,K=N.getAttributes();for(let V in K)if(K[V].location>=0){let dt=U[V],yt=z[V];if(yt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(yt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(yt=M.instanceColor)),dt===void 0||dt.attribute!==yt||yt&&dt.data!==yt.data)return!0;L++}return o.attributesNum!==L||o.index!==I}function p(M,R,N,I){let U={},z=R.attributes,L=0,K=N.getAttributes();for(let V in K)if(K[V].location>=0){let dt=z[V];dt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor));let yt={};yt.attribute=dt,dt&&dt.data&&(yt.data=dt.data),U[V]=yt,L++}o.attributes=U,o.attributesNum=L,o.index=I}function x(){let M=o.newAttributes;for(let R=0,N=M.length;R<N;R++)M[R]=0}function g(M){m(M,0)}function m(M,R){let N=o.newAttributes,I=o.enabledAttributes,U=o.attributeDivisors;N[M]=1,I[M]===0&&(s.enableVertexAttribArray(M),I[M]=1),U[M]!==R&&(s.vertexAttribDivisor(M,R),U[M]=R)}function v(){let M=o.newAttributes,R=o.enabledAttributes;for(let N=0,I=R.length;N<I;N++)R[N]!==M[N]&&(s.disableVertexAttribArray(N),R[N]=0)}function b(M,R,N,I,U,z,L){L===!0?s.vertexAttribIPointer(M,R,N,U,z):s.vertexAttribPointer(M,R,N,I,U,z)}function y(M,R,N,I){x();let U=I.attributes,z=N.getAttributes(),L=R.defaultAttributeValues;for(let K in z){let V=z[K];if(V.location>=0){let $=U[K];if($===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),$!==void 0){let dt=$.normalized,yt=$.itemSize,rt=t.get($);if(rt===void 0)continue;let Xt=rt.buffer,Yt=rt.type,jt=rt.bytesPerElement,nt=Yt===s.INT||Yt===s.UNSIGNED_INT||$.gpuType===wc;if($.isInterleavedBufferAttribute){let at=$.data,pt=at.stride,mt=$.offset;if(at.isInstancedInterleavedBuffer){for(let wt=0;wt<V.locationSize;wt++)m(V.location+wt,at.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let wt=0;wt<V.locationSize;wt++)g(V.location+wt);s.bindBuffer(s.ARRAY_BUFFER,Xt);for(let wt=0;wt<V.locationSize;wt++)b(V.location+wt,yt/V.locationSize,Yt,dt,pt*jt,(mt+yt/V.locationSize*wt)*jt,nt)}else{if($.isInstancedBufferAttribute){for(let at=0;at<V.locationSize;at++)m(V.location+at,$.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let at=0;at<V.locationSize;at++)g(V.location+at);s.bindBuffer(s.ARRAY_BUFFER,Xt);for(let at=0;at<V.locationSize;at++)b(V.location+at,yt/V.locationSize,Yt,dt,yt*jt,yt/V.locationSize*at*jt,nt)}}else if(L!==void 0){let dt=L[K];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(V.location,dt);break;case 3:s.vertexAttrib3fv(V.location,dt);break;case 4:s.vertexAttrib4fv(V.location,dt);break;default:s.vertexAttrib1fv(V.location,dt)}}}}v()}function w(){P();for(let M in n){let R=n[M];for(let N in R){let I=R[N];for(let U in I)h(I[U].object),delete I[U];delete R[N]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let N in R){let I=R[N];for(let U in I)h(I[U].object),delete I[U];delete R[N]}delete n[M.id]}function A(M){for(let R in n){let N=n[R];if(N[M.id]===void 0)continue;let I=N[M.id];for(let U in I)h(I[U].object),delete I[U];delete N[M.id]}}function P(){_(),r=!0,o!==i&&(o=i,c(o.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:_,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function cy(s,t,e){let n;function i(c){n=c}function o(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let p=0;p<d;p++)f+=h[p];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)r(c[p],h[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let p=0;for(let x=0;x<d;x++)p+=h[x]*u[x];e.update(p,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function hy(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){return!(A!==Qn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let P=A===fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==mi&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ki&&!P)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:w,maxSamples:S}}function uy(s){let t=this,e=null,n=0,i=!1,o=!1,r=new Xi,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!i||p===null||p.length===0||o&&!g)o?h(null):c();else{let v=o?0:n,b=v*4,y=m.clippingState||null;l.value=y,y=h(p,u,b,f);for(let w=0;w!==b;++w)y[w]=e[w];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,y=f;b!==x;++b,y+=4)r.copy(d[b]).applyMatrix4(v,a),r.normal.toArray(g,y),g[y+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function dy(s){let t=new WeakMap;function e(r,a){return a===yc?r.mapping=Ro:a===bc&&(r.mapping=Co),r}function n(r){if(r&&r.isTexture){let a=r.mapping;if(a===yc||a===bc)if(t.has(r)){let l=t.get(r).texture;return e(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new Bl(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}var pr=4,kp=[.125,.215,.35,.446,.526,.582],Do=20,xd=new _o,Hp=new Pt,vd=null,yd=0,bd=0,Md=!1,Lo=(1+Math.sqrt(5))/2,fr=1/Lo,Vp=[new O(-Lo,fr,0),new O(Lo,fr,0),new O(-fr,0,Lo),new O(fr,0,Lo),new O(0,Lo,-fr),new O(0,Lo,fr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],fy=new O,gr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,o={}){let{size:r=256,position:a=fy}=o;vd=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),bd=this._renderer.getActiveMipmapLevel(),Md=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vd,yd,bd),this._renderer.xr.enabled=Md,t.scissorTest=!1,sh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ro||t.mapping===Co?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vd=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),bd=this._renderer.getActiveMipmapLevel(),Md=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:fn,format:Qn,colorSpace:yo,depthBuffer:!1},i=Gp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gp(t,e,n);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=py(o)),this._blurMaterial=my(o,t,e)}return i}_compileMaterial(t){let e=new tt(this._lodPlanes[0],t);this._renderer.compile(e,xd)}_sceneToCubeUV(t,e,n,i,o){let l=new gn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Hp),d.toneMapping=ys,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));let x=new On({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),g=new tt(new ze,x),m=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,m=!0):(x.color.copy(Hp),m=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+h[b],o.y,o.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+h[b],o.z)):(l.up.set(0,c[b],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+h[b]));let w=this._cubeSize;sh(i,y*w,b>2?w:0,w,w),d.setRenderTarget(i),m&&d.render(g,l),d.render(t,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ro||t.mapping===Co;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=qp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wp());let o=i?this._cubemapMaterial:this._equirectMaterial,r=new tt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;let l=this._cubeSize;sh(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,xd)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let o=1;o<i;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Vp[(i-o-1)%Vp.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,i,o){let r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",o),this._halfBlur(r,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,r,a){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new tt(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Do-1),x=o/p,g=isFinite(o)?1+Math.floor(h*x):Do;g>Do&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Do}`);let m=[],v=0;for(let A=0;A<Do;++A){let P=A/x,_=Math.exp(-P*P/2);m.push(_),A===0?v+=_:A<g&&(v+=2*_)}for(let A=0;A<m.length;A++)m[A]=m[A]/v;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:b}=this;u.dTheta.value=p,u.mipInt.value=b-n;let y=this._sizeLods[i],w=3*y*(i>b-pr?i-b+pr:0),S=4*(this._cubeSize-y);sh(e,w,S,3*y,2*y),l.setRenderTarget(e),l.render(d,xd)}};function py(s){let t=[],e=[],n=[],i=s,o=s-pr+1+kp.length;for(let r=0;r<o;r++){let a=Math.pow(2,i);e.push(a);let l=1/a;r>s-pr?l=kp[r-s+pr-1]:r===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*f),b=new Float32Array(g*p*f),y=new Float32Array(m*p*f);for(let S=0;S<f;S++){let A=S%3*2/3-1,P=S>2?0:-1,_=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];v.set(_,x*p*S),b.set(u,g*p*S);let M=[S,S,S,S,S,S];y.set(M,m*p*S)}let w=new Ge;w.setAttribute("position",new Qe(v,x)),w.setAttribute("uv",new Qe(b,g)),w.setAttribute("faceIndex",new Qe(y,m)),t.push(w),i>pr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gp(s,t,e){let n=new je(s,t,e);return n.texture.mapping=wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sh(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function my(s,t,e){let n=new Float32Array(Do),i=new O(0,1,0);return new Pe({name:"SphericalGaussianBlur",defines:{n:Do,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Id(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Wp(){return new Pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Id(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function qp(){return new Pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Id(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Id(){return`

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
	`}function gy(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===yc||l===bc,h=l===Ro||l===Co;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new gr(s)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new gr(s)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){let l=a.target;l.removeEventListener("dispose",o);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function xy(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&rr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function vy(s,t,e,n){let i={},o=new WeakMap;function r(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",r),delete i[u.id];let f=o.get(u);f&&(t.remove(f),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)t.update(u[f],s.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,p=d.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let b=0,y=v.length;b<y;b+=3){let w=v[b+0],S=v[b+1],A=v[b+2];u.push(w,S,S,A,A,w)}}else if(p!==void 0){let v=p.array;x=p.version;for(let b=0,y=v.length/3-1;b<y;b+=3){let w=b+0,S=b+1,A=b+2;u.push(w,S,S,A,A,w)}}else return;let g=new(ud(u)?na:ea)(u,1);g.version=x;let m=o.get(d);m&&t.remove(m),o.set(d,g)}function h(d){let u=o.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function yy(s,t,e){let n;function i(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,f){s.drawElements(n,f,o,u*r),e.update(f,n,1)}function c(u,f,p){p!==0&&(s.drawElementsInstanced(n,f,o,u*r,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,u,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function d(u,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/r,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,o,u,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=f[v]*x[v];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function by(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function My(s,t,e){let n=new WeakMap,i=new Ne;function o(r,a,l){let c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let _=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let y=a.attributes.position.count*b,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*w*4*d),A=new $r(S,y,w,d);A.type=ki,A.needsUpdate=!0;let P=b*4;for(let M=0;M<d;M++){let R=g[M],N=m[M],I=v[M],U=y*w*4*M;for(let z=0;z<R.count;z++){let L=z*P;f===!0&&(i.fromBufferAttribute(R,z),S[U+L+0]=i.x,S[U+L+1]=i.y,S[U+L+2]=i.z,S[U+L+3]=0),p===!0&&(i.fromBufferAttribute(N,z),S[U+L+4]=i.x,S[U+L+5]=i.y,S[U+L+6]=i.z,S[U+L+7]=0),x===!0&&(i.fromBufferAttribute(I,z),S[U+L+8]=i.x,S[U+L+9]=i.y,S[U+L+10]=i.z,S[U+L+11]=I.itemSize===4?i.w:1)}}u={count:d,texture:A,size:new Et(y,w)},n.set(a,u),a.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:o}}function wy(s,t,e,n){let i=new WeakMap;function o(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function r(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}var h0=new Rn,Xp=new Mo(1,1),u0=new $r,d0=new Dl,f0=new sa,Yp=[],jp=[],Zp=new Float32Array(16),Kp=new Float32Array(9),Jp=new Float32Array(4);function xr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,o=Yp[i];if(o===void 0&&(o=new Float32Array(i),Yp[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function bn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Mn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ah(s,t){let e=jp[t];e===void 0&&(e=new Int32Array(t),jp[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function _y(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Sy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;s.uniform2fv(this.addr,t),Mn(e,t)}}function Ey(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(bn(e,t))return;s.uniform3fv(this.addr,t),Mn(e,t)}}function Ty(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;s.uniform4fv(this.addr,t),Mn(e,t)}}function Ay(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(bn(e,n))return;Jp.set(n),s.uniformMatrix2fv(this.addr,!1,Jp),Mn(e,n)}}function Ry(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(bn(e,n))return;Kp.set(n),s.uniformMatrix3fv(this.addr,!1,Kp),Mn(e,n)}}function Cy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(bn(e,n))return;Zp.set(n),s.uniformMatrix4fv(this.addr,!1,Zp),Mn(e,n)}}function Py(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Iy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;s.uniform2iv(this.addr,t),Mn(e,t)}}function Ny(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;s.uniform3iv(this.addr,t),Mn(e,t)}}function Ly(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;s.uniform4iv(this.addr,t),Mn(e,t)}}function Dy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function zy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;s.uniform2uiv(this.addr,t),Mn(e,t)}}function By(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;s.uniform3uiv(this.addr,t),Mn(e,t)}}function Fy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;s.uniform4uiv(this.addr,t),Mn(e,t)}}function Uy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(Xp.compareFunction=cd,o=Xp):o=h0,e.setTexture2D(t||o,i)}function Oy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||d0,i)}function ky(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||f0,i)}function Hy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||u0,i)}function Vy(s){switch(s){case 5126:return _y;case 35664:return Sy;case 35665:return Ey;case 35666:return Ty;case 35674:return Ay;case 35675:return Ry;case 35676:return Cy;case 5124:case 35670:return Py;case 35667:case 35671:return Iy;case 35668:case 35672:return Ny;case 35669:case 35673:return Ly;case 5125:return Dy;case 36294:return zy;case 36295:return By;case 36296:return Fy;case 35678:case 36198:case 36298:case 36306:case 35682:return Uy;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return ky;case 36289:case 36303:case 36311:case 36292:return Hy}}function Gy(s,t){s.uniform1fv(this.addr,t)}function Wy(s,t){let e=xr(t,this.size,2);s.uniform2fv(this.addr,e)}function qy(s,t){let e=xr(t,this.size,3);s.uniform3fv(this.addr,e)}function Xy(s,t){let e=xr(t,this.size,4);s.uniform4fv(this.addr,e)}function Yy(s,t){let e=xr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function jy(s,t){let e=xr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Zy(s,t){let e=xr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Ky(s,t){s.uniform1iv(this.addr,t)}function Jy(s,t){s.uniform2iv(this.addr,t)}function Qy(s,t){s.uniform3iv(this.addr,t)}function $y(s,t){s.uniform4iv(this.addr,t)}function t1(s,t){s.uniform1uiv(this.addr,t)}function e1(s,t){s.uniform2uiv(this.addr,t)}function n1(s,t){s.uniform3uiv(this.addr,t)}function i1(s,t){s.uniform4uiv(this.addr,t)}function s1(s,t,e){let n=this.cache,i=t.length,o=ah(e,i);bn(n,o)||(s.uniform1iv(this.addr,o),Mn(n,o));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||h0,o[r])}function o1(s,t,e){let n=this.cache,i=t.length,o=ah(e,i);bn(n,o)||(s.uniform1iv(this.addr,o),Mn(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||d0,o[r])}function r1(s,t,e){let n=this.cache,i=t.length,o=ah(e,i);bn(n,o)||(s.uniform1iv(this.addr,o),Mn(n,o));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||f0,o[r])}function a1(s,t,e){let n=this.cache,i=t.length,o=ah(e,i);bn(n,o)||(s.uniform1iv(this.addr,o),Mn(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||u0,o[r])}function l1(s){switch(s){case 5126:return Gy;case 35664:return Wy;case 35665:return qy;case 35666:return Xy;case 35674:return Yy;case 35675:return jy;case 35676:return Zy;case 5124:case 35670:return Ky;case 35667:case 35671:return Jy;case 35668:case 35672:return Qy;case 35669:case 35673:return $y;case 5125:return t1;case 36294:return e1;case 36295:return n1;case 36296:return i1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return a1}}var _d=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vy(e.type)}},Sd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=l1(e.type)}},Ed=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let o=0,r=i.length;o!==r;++o){let a=i[o];a.setValue(t,e[a.id],n)}}},wd=/(\w+)(\])?(\[|\.)?/g;function Qp(s,t){s.seq.push(t),s.map[t.id]=t}function c1(s,t,e){let n=s.name,i=n.length;for(wd.lastIndex=0;;){let o=wd.exec(n),r=wd.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Qp(e,c===void 0?new _d(a,s,t):new Sd(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Ed(a),Qp(e,d)),e=d}}}var mr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let o=t.getActiveUniform(e,i),r=t.getUniformLocation(e,o.name);c1(o,r,this)}}setValue(t,e,n,i){let o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){let a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,o=t.length;i!==o;++i){let r=t[i];r.id in e&&n.push(r)}return n}};function $p(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var h1=37297,u1=0;function d1(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){let a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}var t0=new le;function f1(s){me._getMatrix(t0,me.workingColorSpace,s);let t=`mat3( ${t0.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(s)){case Zr:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function e0(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),o=(s.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";let r=/ERROR: 0:(\d+)/.exec(o);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+d1(s.getShaderSource(t),a)}else return o}function p1(s,t){let e=f1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function m1(s,t){let e;switch(t){case fc:e="Linear";break;case pc:e="Reinhard";break;case mc:e="Cineon";break;case ur:e="ACESFilmic";break;case xc:e="AgX";break;case vc:e="Neutral";break;case gc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var oh=new O;function g1(){me.getLuminanceCoefficients(oh);let s=oh.x.toFixed(4),t=oh.y.toFixed(4),e=oh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function v1(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function y1(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let o=s.getActiveAttrib(t,i),r=o.name,a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function Pa(s){return s!==""}function n0(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function i0(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Td(s){return s.replace(b1,w1)}var M1=new Map;function w1(s,t){let e=ce[t];if(e===void 0){let n=M1.get(t);if(n!==void 0)e=ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Td(e)}var _1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s0(s){return s.replace(_1,S1)}function S1(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function o0(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function E1(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Qu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ic?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ki&&(t="SHADOWMAP_TYPE_VSM"),t}function T1(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ro:case Co:t="ENVMAP_TYPE_CUBE";break;case wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function A1(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Co&&(t="ENVMAP_MODE_REFRACTION"),t}function R1(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case dc:t="ENVMAP_BLENDING_MULTIPLY";break;case _p:t="ENVMAP_BLENDING_MIX";break;case Sp:t="ENVMAP_BLENDING_ADD";break}return t}function C1(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function P1(s,t,e,n){let i=s.getContext(),o=e.defines,r=e.vertexShader,a=e.fragmentShader,l=E1(e),c=T1(e),h=A1(e),d=R1(e),u=C1(e),f=x1(e),p=v1(o),x=i.createProgram(),g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Pa).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Pa).join(`
`),m.length>0&&(m+=`
`)):(g=[o0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),m=[o0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ys?"#define TONE_MAPPING":"",e.toneMapping!==ys?ce.tonemapping_pars_fragment:"",e.toneMapping!==ys?m1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,p1("linearToOutputTexel",e.outputColorSpace),g1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pa).join(`
`)),r=Td(r),r=n0(r,e),r=i0(r,e),a=Td(a),a=n0(a,e),a=i0(a,e),r=s0(r),a=s0(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=v+g+r,y=v+m+a,w=$p(i,i.VERTEX_SHADER,b),S=$p(i,i.FRAGMENT_SHADER,y);i.attachShader(x,w),i.attachShader(x,S),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(R){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(x)||"",I=i.getShaderInfoLog(w)||"",U=i.getShaderInfoLog(S)||"",z=N.trim(),L=I.trim(),K=U.trim(),V=!0,$=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,w,S);else{let dt=e0(i,w,"vertex"),yt=e0(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+dt+`
`+yt)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(L===""||K==="")&&($=!1);$&&(R.diagnostics={runnable:V,programLog:z,vertexShader:{log:L,prefix:g},fragmentShader:{log:K,prefix:m}})}i.deleteShader(w),i.deleteShader(S),P=new mr(i,x),_=y1(i,x)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,h1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=u1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=S,this}var I1=0,Ad=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Rd(t),e.set(t,n)),n}},Rd=class{constructor(t){this.id=I1++,this.code=t,this.usedTimes=0}};function N1(s,t,e,n,i,o,r){let a=new lr,l=new Ad,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,M,R,N,I){let U=N.fog,z=I.geometry,L=_.isMeshStandardMaterial?N.environment:null,K=(_.isMeshStandardMaterial?e:t).get(_.envMap||L),V=K&&K.mapping===wa?K.image.height:null,$=p[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let dt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,yt=dt!==void 0?dt.length:0,rt=0;z.morphAttributes.position!==void 0&&(rt=1),z.morphAttributes.normal!==void 0&&(rt=2),z.morphAttributes.color!==void 0&&(rt=3);let Xt,Yt,jt,nt;if($){let fe=Qi[$];Xt=fe.vertexShader,Yt=fe.fragmentShader}else Xt=_.vertexShader,Yt=_.fragmentShader,l.update(_),jt=l.getVertexShaderID(_),nt=l.getFragmentShaderID(_);let at=s.getRenderTarget(),pt=s.state.buffers.depth.getReversed(),mt=I.isInstancedMesh===!0,wt=I.isBatchedMesh===!0,Y=!!_.map,he=!!_.matcap,k=!!K,Wt=!!_.aoMap,Bt=!!_.lightMap,zt=!!_.bumpMap,Ct=!!_.normalMap,xe=!!_.displacementMap,Ut=!!_.emissiveMap,Zt=!!_.metalnessMap,be=!!_.roughnessMap,Se=_.anisotropy>0,D=_.clearcoat>0,T=_.dispersion>0,F=_.iridescence>0,q=_.sheen>0,it=_.transmission>0,B=Se&&!!_.anisotropyMap,J=D&&!!_.clearcoatMap,X=D&&!!_.clearcoatNormalMap,Q=D&&!!_.clearcoatRoughnessMap,ht=F&&!!_.iridescenceMap,et=F&&!!_.iridescenceThicknessMap,ut=q&&!!_.sheenColorMap,At=q&&!!_.sheenRoughnessMap,Tt=!!_.specularMap,ft=!!_.specularColorMap,Ot=!!_.specularIntensityMap,G=it&&!!_.transmissionMap,xt=it&&!!_.thicknessMap,Mt=!!_.gradientMap,It=!!_.alphaMap,gt=_.alphaTest>0,lt=!!_.alphaHash,Lt=!!_.extensions,$t=ys;_.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&($t=s.toneMapping);let Ee={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:Xt,fragmentShader:Yt,defines:_.defines,customVertexShaderID:jt,customFragmentShaderID:nt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:wt,batchingColor:wt&&I._colorsTexture!==null,instancing:mt,instancingColor:mt&&I.instanceColor!==null,instancingMorph:mt&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:at===null?s.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:yo,alphaToCoverage:!!_.alphaToCoverage,map:Y,matcap:he,envMap:k,envMapMode:k&&K.mapping,envMapCubeUVHeight:V,aoMap:Wt,lightMap:Bt,bumpMap:zt,normalMap:Ct,displacementMap:u&&xe,emissiveMap:Ut,normalMapObjectSpace:Ct&&_.normalMapType===Rp,normalMapTangentSpace:Ct&&_.normalMapType===Ra,metalnessMap:Zt,roughnessMap:be,anisotropy:Se,anisotropyMap:B,clearcoat:D,clearcoatMap:J,clearcoatNormalMap:X,clearcoatRoughnessMap:Q,dispersion:T,iridescence:F,iridescenceMap:ht,iridescenceThicknessMap:et,sheen:q,sheenColorMap:ut,sheenRoughnessMap:At,specularMap:Tt,specularColorMap:ft,specularIntensityMap:Ot,transmission:it,transmissionMap:G,thicknessMap:xt,gradientMap:Mt,opaque:_.transparent===!1&&_.blending===xo&&_.alphaToCoverage===!1,alphaMap:It,alphaTest:gt,alphaHash:lt,combine:_.combine,mapUv:Y&&x(_.map.channel),aoMapUv:Wt&&x(_.aoMap.channel),lightMapUv:Bt&&x(_.lightMap.channel),bumpMapUv:zt&&x(_.bumpMap.channel),normalMapUv:Ct&&x(_.normalMap.channel),displacementMapUv:xe&&x(_.displacementMap.channel),emissiveMapUv:Ut&&x(_.emissiveMap.channel),metalnessMapUv:Zt&&x(_.metalnessMap.channel),roughnessMapUv:be&&x(_.roughnessMap.channel),anisotropyMapUv:B&&x(_.anisotropyMap.channel),clearcoatMapUv:J&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:X&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:et&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(_.sheenRoughnessMap.channel),specularMapUv:Tt&&x(_.specularMap.channel),specularColorMapUv:ft&&x(_.specularColorMap.channel),specularIntensityMapUv:Ot&&x(_.specularIntensityMap.channel),transmissionMapUv:G&&x(_.transmissionMap.channel),thicknessMapUv:xt&&x(_.thicknessMap.channel),alphaMapUv:It&&x(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ct||Se),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(Y||It),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pt,skinning:I.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:rt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:$t,decodeVideoTexture:Y&&_.map.isVideoTexture===!0&&me.getTransfer(_.map.colorSpace)===Re,decodeVideoTextureEmissive:Ut&&_.emissiveMap.isVideoTexture===!0&&me.getTransfer(_.emissiveMap.colorSpace)===Re,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===We,flipSided:_.side===Nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Lt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&_.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function m(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)M.push(R),M.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(v(M,_),b(M,_),M.push(s.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function v(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function b(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let M=p[_.type],R;if(M){let N=Qi[M];R=yn.clone(N.uniforms)}else R=_.uniforms;return R}function w(_,M){let R;for(let N=0,I=h.length;N<I;N++){let U=h[N];if(U.cacheKey===M){R=U,++R.usedTimes;break}}return R===void 0&&(R=new P1(s,M,_,o),h.push(R)),R}function S(_){if(--_.usedTimes===0){let M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),_.destroy()}}function A(_){l.remove(_)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:P}}function L1(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,l){s.get(r)[a]=l}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function D1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function r0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function a0(){let s=[],t=0,e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(d,u,f,p,x,g){let m=s[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:p,renderOrder:d.renderOrder,z:x,group:g},s[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=x,m.group=g),t++,m}function a(d,u,f,p,x,g){let m=r(d,u,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(d,u,f,p,x,g){let m=r(d,u,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(d,u){e.length>1&&e.sort(d||D1),n.length>1&&n.sort(u||r0),i.length>1&&i.sort(u||r0)}function h(){for(let d=t,u=s.length;d<u;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:a,unshift:l,finish:h,sort:c}}function z1(){let s=new WeakMap;function t(n,i){let o=s.get(n),r;return o===void 0?(r=new a0,s.set(n,[r])):i>=o.length?(r=new a0,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function B1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Pt};break;case"SpotLight":e={position:new O,direction:new O,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[t.id]=e,e}}}function F1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var U1=0;function O1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function k1(s){let t=new B1,e=F1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let i=new O,o=new de,r=new de;function a(c){let h=0,d=0,u=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,v=0,b=0,y=0,w=0,S=0,A=0;c.sort(O1);for(let _=0,M=c.length;_<M;_++){let R=c[_],N=R.color,I=R.intensity,U=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=N.r*I,d+=N.g*I,u+=N.b*I;else if(R.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(R.sh.coefficients[L],I);A++}else if(R.isDirectionalLight){let L=t.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,V=e.get(R);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=R.shadow.matrix,v++}n.directional[f]=L,f++}else if(R.isSpotLight){let L=t.get(R);L.position.setFromMatrixPosition(R.matrixWorld),L.color.copy(N).multiplyScalar(I),L.distance=U,L.coneCos=Math.cos(R.angle),L.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),L.decay=R.decay,n.spot[x]=L;let K=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,K.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[x]=K.matrix,R.castShadow){let V=e.get(R);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=z,y++}x++}else if(R.isRectAreaLight){let L=t.get(R);L.color.copy(N).multiplyScalar(I),L.halfWidth.set(R.width*.5,0,0),L.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=L,g++}else if(R.isPointLight){let L=t.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),L.distance=R.distance,L.decay=R.decay,R.castShadow){let K=R.shadow,V=e.get(R);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=R.shadow.matrix,b++}n.point[p]=L,p++}else if(R.isHemisphereLight){let L=t.get(R);L.skyColor.copy(R.color).multiplyScalar(I),L.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[m]=L,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let P=n.hash;(P.directionalLength!==f||P.pointLength!==p||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==m||P.numDirectionalShadows!==v||P.numPointShadows!==b||P.numSpotShadows!==y||P.numSpotMaps!==w||P.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,P.directionalLength=f,P.pointLength=p,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=m,P.numDirectionalShadows=v,P.numPointShadows=b,P.numSpotShadows=y,P.numSpotMaps=w,P.numLightProbes=A,n.version=U1++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let b=c[m];if(b.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(b.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),r.identity(),o.copy(b.matrixWorld),o.premultiply(g),r.extractRotation(o),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),p++}else if(b.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function l0(s){let t=new k1(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function H1(s){let t=new WeakMap;function e(i,o=0){let r=t.get(i),a;return r===void 0?(a=new l0(s),t.set(i,[a])):o>=r.length?(a=new l0(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var V1=`void main() {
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
}`;function W1(s,t,e){let n=new hr,i=new Et,o=new Et,r=new Ne,a=new ql({depthPacking:Ap}),l=new Xl,c={},h=e.maxTextureSize,d={[gs]:Nn,[Nn]:gs,[We]:We},u=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:V1,fragmentShader:G1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ge;p.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qu;let m=this.type;this.render=function(S,A,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let _=s.getRenderTarget(),M=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),N=s.state;N.setBlending(dn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=m!==Ki&&this.type===Ki,U=m===Ki&&this.type!==Ki;for(let z=0,L=S.length;z<L;z++){let K=S[z],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let $=V.getFrameExtents();if(i.multiply($),o.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/$.x),i.x=o.x*$.x,V.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/$.y),i.y=o.y*$.y,V.mapSize.y=o.y)),V.map===null||I===!0||U===!0){let yt=this.type!==Ki?{minFilter:un,magFilter:un}:{};V.map!==null&&V.map.dispose(),V.map=new je(i.x,i.y,yt),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let dt=V.getViewportCount();for(let yt=0;yt<dt;yt++){let rt=V.getViewport(yt);r.set(o.x*rt.x,o.y*rt.y,o.x*rt.z,o.y*rt.w),N.viewport(r),V.updateMatrices(K,yt),n=V.getFrustum(),y(A,P,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===Ki&&v(V,P),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(_,M,R)};function v(S,A){let P=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new je(i.x,i.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(A,null,P,u,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(A,null,P,f,x,null)}function b(S,A,P,_){let M=null,R=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)M=R;else if(M=P.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let N=M.uuid,I=A.uuid,U=c[N];U===void 0&&(U={},c[N]=U);let z=U[I];z===void 0&&(z=M.clone(),U[I]=z,A.addEventListener("dispose",w)),M=z}if(M.visible=A.visible,M.wireframe=A.wireframe,_===Ki?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=s.properties.get(M);N.light=P}return M}function y(S,A,P,_,M){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Ki)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);let I=t.update(S),U=S.material;if(Array.isArray(U)){let z=I.groups;for(let L=0,K=z.length;L<K;L++){let V=z[L],$=U[V.materialIndex];if($&&$.visible){let dt=b(S,$,_,M);S.onBeforeShadow(s,S,A,P,I,dt,V),s.renderBufferDirect(P,null,I,dt,S,V),S.onAfterShadow(s,S,A,P,I,dt,V)}}}else if(U.visible){let z=b(S,U,_,M);S.onBeforeShadow(s,S,A,P,I,z,null),s.renderBufferDirect(P,null,I,z,S,null),S.onAfterShadow(s,S,A,P,I,z,null)}}let N=S.children;for(let I=0,U=N.length;I<U;I++)y(N[I],A,P,_,M)}function w(S){S.target.removeEventListener("dispose",w);for(let P in c){let _=c[P],M=S.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}var q1={[oc]:rc,[ac]:hc,[lc]:uc,[vo]:cc,[rc]:oc,[hc]:ac,[uc]:lc,[cc]:vo};function X1(s,t){function e(){let G=!1,xt=new Ne,Mt=null,It=new Ne(0,0,0,0);return{setMask:function(gt){Mt!==gt&&!G&&(s.colorMask(gt,gt,gt,gt),Mt=gt)},setLocked:function(gt){G=gt},setClear:function(gt,lt,Lt,$t,Ee){Ee===!0&&(gt*=$t,lt*=$t,Lt*=$t),xt.set(gt,lt,Lt,$t),It.equals(xt)===!1&&(s.clearColor(gt,lt,Lt,$t),It.copy(xt))},reset:function(){G=!1,Mt=null,It.set(-1,0,0,0)}}}function n(){let G=!1,xt=!1,Mt=null,It=null,gt=null;return{setReversed:function(lt){if(xt!==lt){let Lt=t.get("EXT_clip_control");lt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),xt=lt;let $t=gt;gt=null,this.setClear($t)}},getReversed:function(){return xt},setTest:function(lt){lt?at(s.DEPTH_TEST):pt(s.DEPTH_TEST)},setMask:function(lt){Mt!==lt&&!G&&(s.depthMask(lt),Mt=lt)},setFunc:function(lt){if(xt&&(lt=q1[lt]),It!==lt){switch(lt){case oc:s.depthFunc(s.NEVER);break;case rc:s.depthFunc(s.ALWAYS);break;case ac:s.depthFunc(s.LESS);break;case vo:s.depthFunc(s.LEQUAL);break;case lc:s.depthFunc(s.EQUAL);break;case cc:s.depthFunc(s.GEQUAL);break;case hc:s.depthFunc(s.GREATER);break;case uc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}It=lt}},setLocked:function(lt){G=lt},setClear:function(lt){gt!==lt&&(xt&&(lt=1-lt),s.clearDepth(lt),gt=lt)},reset:function(){G=!1,Mt=null,It=null,gt=null,xt=!1}}}function i(){let G=!1,xt=null,Mt=null,It=null,gt=null,lt=null,Lt=null,$t=null,Ee=null;return{setTest:function(fe){G||(fe?at(s.STENCIL_TEST):pt(s.STENCIL_TEST))},setMask:function(fe){xt!==fe&&!G&&(s.stencilMask(fe),xt=fe)},setFunc:function(fe,ai,qi){(Mt!==fe||It!==ai||gt!==qi)&&(s.stencilFunc(fe,ai,qi),Mt=fe,It=ai,gt=qi)},setOp:function(fe,ai,qi){(lt!==fe||Lt!==ai||$t!==qi)&&(s.stencilOp(fe,ai,qi),lt=fe,Lt=ai,$t=qi)},setLocked:function(fe){G=fe},setClear:function(fe){Ee!==fe&&(s.clearStencil(fe),Ee=fe)},reset:function(){G=!1,xt=null,Mt=null,It=null,gt=null,lt=null,Lt=null,$t=null,Ee=null}}}let o=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],p=null,x=!1,g=null,m=null,v=null,b=null,y=null,w=null,S=null,A=new Pt(0,0,0),P=0,_=!1,M=null,R=null,N=null,I=null,U=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,K=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),L=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),L=K>=2);let $=null,dt={},yt=s.getParameter(s.SCISSOR_BOX),rt=s.getParameter(s.VIEWPORT),Xt=new Ne().fromArray(yt),Yt=new Ne().fromArray(rt);function jt(G,xt,Mt,It){let gt=new Uint8Array(4),lt=s.createTexture();s.bindTexture(G,lt),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Lt=0;Lt<Mt;Lt++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(xt,0,s.RGBA,1,1,It,0,s.RGBA,s.UNSIGNED_BYTE,gt):s.texImage2D(xt+Lt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,gt);return lt}let nt={};nt[s.TEXTURE_2D]=jt(s.TEXTURE_2D,s.TEXTURE_2D,1),nt[s.TEXTURE_CUBE_MAP]=jt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[s.TEXTURE_2D_ARRAY]=jt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),nt[s.TEXTURE_3D]=jt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),at(s.DEPTH_TEST),r.setFunc(vo),zt(!1),Ct(Ju),at(s.CULL_FACE),Wt(dn);function at(G){h[G]!==!0&&(s.enable(G),h[G]=!0)}function pt(G){h[G]!==!1&&(s.disable(G),h[G]=!1)}function mt(G,xt){return d[G]!==xt?(s.bindFramebuffer(G,xt),d[G]=xt,G===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=xt),G===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=xt),!0):!1}function wt(G,xt){let Mt=f,It=!1;if(G){Mt=u.get(xt),Mt===void 0&&(Mt=[],u.set(xt,Mt));let gt=G.textures;if(Mt.length!==gt.length||Mt[0]!==s.COLOR_ATTACHMENT0){for(let lt=0,Lt=gt.length;lt<Lt;lt++)Mt[lt]=s.COLOR_ATTACHMENT0+lt;Mt.length=gt.length,It=!0}}else Mt[0]!==s.BACK&&(Mt[0]=s.BACK,It=!0);It&&s.drawBuffers(Mt)}function Y(G){return p!==G?(s.useProgram(G),p=G,!0):!1}let he={[di]:s.FUNC_ADD,[cp]:s.FUNC_SUBTRACT,[hp]:s.FUNC_REVERSE_SUBTRACT};he[up]=s.MIN,he[dp]=s.MAX;let k={[Ao]:s.ZERO,[fp]:s.ONE,[pp]:s.SRC_COLOR,[Rl]:s.SRC_ALPHA,[vp]:s.SRC_ALPHA_SATURATE,[Ma]:s.DST_COLOR,[ba]:s.DST_ALPHA,[mp]:s.ONE_MINUS_SRC_COLOR,[Cl]:s.ONE_MINUS_SRC_ALPHA,[xp]:s.ONE_MINUS_DST_COLOR,[gp]:s.ONE_MINUS_DST_ALPHA,[yp]:s.CONSTANT_COLOR,[bp]:s.ONE_MINUS_CONSTANT_COLOR,[Mp]:s.CONSTANT_ALPHA,[wp]:s.ONE_MINUS_CONSTANT_ALPHA};function Wt(G,xt,Mt,It,gt,lt,Lt,$t,Ee,fe){if(G===dn){x===!0&&(pt(s.BLEND),x=!1);return}if(x===!1&&(at(s.BLEND),x=!0),G!==sc){if(G!==g||fe!==_){if((m!==di||y!==di)&&(s.blendEquation(s.FUNC_ADD),m=di,y=di),fe)switch(G){case xo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case To:s.blendFunc(s.ONE,s.ONE);break;case $u:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case td:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case xo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case To:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case $u:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case td:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,b=null,w=null,S=null,A.set(0,0,0),P=0,g=G,_=fe}return}gt=gt||xt,lt=lt||Mt,Lt=Lt||It,(xt!==m||gt!==y)&&(s.blendEquationSeparate(he[xt],he[gt]),m=xt,y=gt),(Mt!==v||It!==b||lt!==w||Lt!==S)&&(s.blendFuncSeparate(k[Mt],k[It],k[lt],k[Lt]),v=Mt,b=It,w=lt,S=Lt),($t.equals(A)===!1||Ee!==P)&&(s.blendColor($t.r,$t.g,$t.b,Ee),A.copy($t),P=Ee),g=G,_=!1}function Bt(G,xt){G.side===We?pt(s.CULL_FACE):at(s.CULL_FACE);let Mt=G.side===Nn;xt&&(Mt=!Mt),zt(Mt),G.blending===xo&&G.transparent===!1?Wt(dn):Wt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),r.setFunc(G.depthFunc),r.setTest(G.depthTest),r.setMask(G.depthWrite),o.setMask(G.colorWrite);let It=G.stencilWrite;a.setTest(It),It&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ut(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function zt(G){M!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),M=G)}function Ct(G){G!==ap?(at(s.CULL_FACE),G!==R&&(G===Ju?s.cullFace(s.BACK):G===lp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):pt(s.CULL_FACE),R=G}function xe(G){G!==N&&(L&&s.lineWidth(G),N=G)}function Ut(G,xt,Mt){G?(at(s.POLYGON_OFFSET_FILL),(I!==xt||U!==Mt)&&(s.polygonOffset(xt,Mt),I=xt,U=Mt)):pt(s.POLYGON_OFFSET_FILL)}function Zt(G){G?at(s.SCISSOR_TEST):pt(s.SCISSOR_TEST)}function be(G){G===void 0&&(G=s.TEXTURE0+z-1),$!==G&&(s.activeTexture(G),$=G)}function Se(G,xt,Mt){Mt===void 0&&($===null?Mt=s.TEXTURE0+z-1:Mt=$);let It=dt[Mt];It===void 0&&(It={type:void 0,texture:void 0},dt[Mt]=It),(It.type!==G||It.texture!==xt)&&($!==Mt&&(s.activeTexture(Mt),$=Mt),s.bindTexture(G,xt||nt[G]),It.type=G,It.texture=xt)}function D(){let G=dt[$];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function T(){try{s.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function F(){try{s.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function q(){try{s.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{s.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function B(){try{s.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{s.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function X(){try{s.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{s.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ht(){try{s.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function et(){try{s.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ut(G){Xt.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),Xt.copy(G))}function At(G){Yt.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),Yt.copy(G))}function Tt(G,xt){let Mt=c.get(xt);Mt===void 0&&(Mt=new WeakMap,c.set(xt,Mt));let It=Mt.get(G);It===void 0&&(It=s.getUniformBlockIndex(xt,G.name),Mt.set(G,It))}function ft(G,xt){let It=c.get(xt).get(G);l.get(xt)!==It&&(s.uniformBlockBinding(xt,It,G.__bindingPointIndex),l.set(xt,It))}function Ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},$=null,dt={},d={},u=new WeakMap,f=[],p=null,x=!1,g=null,m=null,v=null,b=null,y=null,w=null,S=null,A=new Pt(0,0,0),P=0,_=!1,M=null,R=null,N=null,I=null,U=null,Xt.set(0,0,s.canvas.width,s.canvas.height),Yt.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:at,disable:pt,bindFramebuffer:mt,drawBuffers:wt,useProgram:Y,setBlending:Wt,setMaterial:Bt,setFlipSided:zt,setCullFace:Ct,setLineWidth:xe,setPolygonOffset:Ut,setScissorTest:Zt,activeTexture:be,bindTexture:Se,unbindTexture:D,compressedTexImage2D:T,compressedTexImage3D:F,texImage2D:ht,texImage3D:et,updateUBOMapping:Tt,uniformBlockBinding:ft,texStorage2D:X,texStorage3D:Q,texSubImage2D:q,texSubImage3D:it,compressedTexSubImage2D:B,compressedTexSubImage3D:J,scissor:ut,viewport:At,reset:Ot}}function Y1(s,t,e,n,i,o,r){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,T){return f?new OffscreenCanvas(D,T):Qr("canvas")}function x(D,T,F){let q=1,it=Se(D);if((it.width>F||it.height>F)&&(q=F/Math.max(it.width,it.height)),q<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let B=Math.floor(q*it.width),J=Math.floor(q*it.height);d===void 0&&(d=p(B,J));let X=T?p(B,J):d;return X.width=B,X.height=J,X.getContext("2d").drawImage(D,0,0,B,J),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+B+"x"+J+")."),X}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),D;return D}function g(D){return D.generateMipmaps}function m(D){s.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(D,T,F,q,it=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let B=T;if(T===s.RED&&(F===s.FLOAT&&(B=s.R32F),F===s.HALF_FLOAT&&(B=s.R16F),F===s.UNSIGNED_BYTE&&(B=s.R8)),T===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(B=s.R8UI),F===s.UNSIGNED_SHORT&&(B=s.R16UI),F===s.UNSIGNED_INT&&(B=s.R32UI),F===s.BYTE&&(B=s.R8I),F===s.SHORT&&(B=s.R16I),F===s.INT&&(B=s.R32I)),T===s.RG&&(F===s.FLOAT&&(B=s.RG32F),F===s.HALF_FLOAT&&(B=s.RG16F),F===s.UNSIGNED_BYTE&&(B=s.RG8)),T===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(B=s.RG8UI),F===s.UNSIGNED_SHORT&&(B=s.RG16UI),F===s.UNSIGNED_INT&&(B=s.RG32UI),F===s.BYTE&&(B=s.RG8I),F===s.SHORT&&(B=s.RG16I),F===s.INT&&(B=s.RG32I)),T===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(B=s.RGB8UI),F===s.UNSIGNED_SHORT&&(B=s.RGB16UI),F===s.UNSIGNED_INT&&(B=s.RGB32UI),F===s.BYTE&&(B=s.RGB8I),F===s.SHORT&&(B=s.RGB16I),F===s.INT&&(B=s.RGB32I)),T===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(B=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(B=s.RGBA16UI),F===s.UNSIGNED_INT&&(B=s.RGBA32UI),F===s.BYTE&&(B=s.RGBA8I),F===s.SHORT&&(B=s.RGBA16I),F===s.INT&&(B=s.RGBA32I)),T===s.RGB&&(F===s.UNSIGNED_INT_5_9_9_9_REV&&(B=s.RGB9_E5),F===s.UNSIGNED_INT_10F_11F_11F_REV&&(B=s.R11F_G11F_B10F)),T===s.RGBA){let J=it?Zr:me.getTransfer(q);F===s.FLOAT&&(B=s.RGBA32F),F===s.HALF_FLOAT&&(B=s.RGBA16F),F===s.UNSIGNED_BYTE&&(B=J===Re?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(B=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(B=s.RGB5_A1)}return(B===s.R16F||B===s.R32F||B===s.RG16F||B===s.RG32F||B===s.RGBA16F||B===s.RGBA32F)&&t.get("EXT_color_buffer_float"),B}function y(D,T){let F;return D?T===null||T===js||T===Zs?F=s.DEPTH24_STENCIL8:T===ki?F=s.DEPTH32F_STENCIL8:T===dr&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===js||T===Zs?F=s.DEPTH_COMPONENT24:T===ki?F=s.DEPTH_COMPONENT32F:T===dr&&(F=s.DEPTH_COMPONENT16),F}function w(D,T){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==un&&D.minFilter!==fi?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function S(D){let T=D.target;T.removeEventListener("dispose",S),P(T),T.isVideoTexture&&h.delete(T)}function A(D){let T=D.target;T.removeEventListener("dispose",A),M(T)}function P(D){let T=n.get(D);if(T.__webglInit===void 0)return;let F=D.source,q=u.get(F);if(q){let it=q[T.__cacheKey];it.usedTimes--,it.usedTimes===0&&_(D),Object.keys(q).length===0&&u.delete(F)}n.remove(D)}function _(D){let T=n.get(D);s.deleteTexture(T.__webglTexture);let F=D.source,q=u.get(F);delete q[T.__cacheKey],r.memory.textures--}function M(D){let T=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(T.__webglFramebuffer[q]))for(let it=0;it<T.__webglFramebuffer[q].length;it++)s.deleteFramebuffer(T.__webglFramebuffer[q][it]);else s.deleteFramebuffer(T.__webglFramebuffer[q]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[q])}else{if(Array.isArray(T.__webglFramebuffer))for(let q=0;q<T.__webglFramebuffer.length;q++)s.deleteFramebuffer(T.__webglFramebuffer[q]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let q=0;q<T.__webglColorRenderbuffer.length;q++)T.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[q]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let F=D.textures;for(let q=0,it=F.length;q<it;q++){let B=n.get(F[q]);B.__webglTexture&&(s.deleteTexture(B.__webglTexture),r.memory.textures--),n.remove(F[q])}n.remove(D)}let R=0;function N(){R=0}function I(){let D=R;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),R+=1,D}function U(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function z(D,T){let F=n.get(D);if(D.isVideoTexture&&Zt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&F.__version!==D.version){let q=D.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(F,D,T);return}}else D.isExternalTexture&&(F.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+T)}function L(D,T){let F=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&F.__version!==D.version){nt(F,D,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+T)}function K(D,T){let F=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&F.__version!==D.version){nt(F,D,T);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+T)}function V(D,T){let F=n.get(D);if(D.version>0&&F.__version!==D.version){at(F,D,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+T)}let $={[In]:s.REPEAT,[Os]:s.CLAMP_TO_EDGE,[Pl]:s.MIRRORED_REPEAT},dt={[un]:s.NEAREST,[Ep]:s.NEAREST_MIPMAP_NEAREST,[_a]:s.NEAREST_MIPMAP_LINEAR,[fi]:s.LINEAR,[Mc]:s.LINEAR_MIPMAP_NEAREST,[Ji]:s.LINEAR_MIPMAP_LINEAR},yt={[Cp]:s.NEVER,[zp]:s.ALWAYS,[Pp]:s.LESS,[cd]:s.LEQUAL,[Ip]:s.EQUAL,[Dp]:s.GEQUAL,[Np]:s.GREATER,[Lp]:s.NOTEQUAL};function rt(D,T){if(T.type===ki&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===fi||T.magFilter===Mc||T.magFilter===_a||T.magFilter===Ji||T.minFilter===fi||T.minFilter===Mc||T.minFilter===_a||T.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,$[T.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,$[T.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,$[T.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,dt[T.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,dt[T.minFilter]),T.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,yt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===un||T.minFilter!==_a&&T.minFilter!==Ji||T.type===ki&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Xt(D,T){let F=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",S));let q=T.source,it=u.get(q);it===void 0&&(it={},u.set(q,it));let B=U(T);if(B!==D.__cacheKey){it[B]===void 0&&(it[B]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,F=!0),it[B].usedTimes++;let J=it[D.__cacheKey];J!==void 0&&(it[D.__cacheKey].usedTimes--,J.usedTimes===0&&_(T)),D.__cacheKey=B,D.__webglTexture=it[B].texture}return F}function Yt(D,T,F){return Math.floor(Math.floor(D/F)/T)}function jt(D,T,F,q){let B=D.updateRanges;if(B.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,F,q,T.data);else{B.sort((et,ut)=>et.start-ut.start);let J=0;for(let et=1;et<B.length;et++){let ut=B[J],At=B[et],Tt=ut.start+ut.count,ft=Yt(At.start,T.width,4),Ot=Yt(ut.start,T.width,4);At.start<=Tt+1&&ft===Ot&&Yt(At.start+At.count-1,T.width,4)===ft?ut.count=Math.max(ut.count,At.start+At.count-ut.start):(++J,B[J]=At)}B.length=J+1;let X=s.getParameter(s.UNPACK_ROW_LENGTH),Q=s.getParameter(s.UNPACK_SKIP_PIXELS),ht=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let et=0,ut=B.length;et<ut;et++){let At=B[et],Tt=Math.floor(At.start/4),ft=Math.ceil(At.count/4),Ot=Tt%T.width,G=Math.floor(Tt/T.width),xt=ft,Mt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ot),s.pixelStorei(s.UNPACK_SKIP_ROWS,G),e.texSubImage2D(s.TEXTURE_2D,0,Ot,G,xt,Mt,F,q,T.data)}D.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,X),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),s.pixelStorei(s.UNPACK_SKIP_ROWS,ht)}}function nt(D,T,F){let q=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(q=s.TEXTURE_3D);let it=Xt(D,T),B=T.source;e.bindTexture(q,D.__webglTexture,s.TEXTURE0+F);let J=n.get(B);if(B.version!==J.__version||it===!0){e.activeTexture(s.TEXTURE0+F);let X=me.getPrimaries(me.workingColorSpace),Q=T.colorSpace===bs?null:me.getPrimaries(T.colorSpace),ht=T.colorSpace===bs||X===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let et=x(T.image,!1,i.maxTextureSize);et=be(T,et);let ut=o.convert(T.format,T.colorSpace),At=o.convert(T.type),Tt=b(T.internalFormat,ut,At,T.colorSpace,T.isVideoTexture);rt(q,T);let ft,Ot=T.mipmaps,G=T.isVideoTexture!==!0,xt=J.__version===void 0||it===!0,Mt=B.dataReady,It=w(T,et);if(T.isDepthTexture)Tt=y(T.format===Ks,T.type),xt&&(G?e.texStorage2D(s.TEXTURE_2D,1,Tt,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,Tt,et.width,et.height,0,ut,At,null));else if(T.isDataTexture)if(Ot.length>0){G&&xt&&e.texStorage2D(s.TEXTURE_2D,It,Tt,Ot[0].width,Ot[0].height);for(let gt=0,lt=Ot.length;gt<lt;gt++)ft=Ot[gt],G?Mt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,ft.width,ft.height,ut,At,ft.data):e.texImage2D(s.TEXTURE_2D,gt,Tt,ft.width,ft.height,0,ut,At,ft.data);T.generateMipmaps=!1}else G?(xt&&e.texStorage2D(s.TEXTURE_2D,It,Tt,et.width,et.height),Mt&&jt(T,et,ut,At)):e.texImage2D(s.TEXTURE_2D,0,Tt,et.width,et.height,0,ut,At,et.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){G&&xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,It,Tt,Ot[0].width,Ot[0].height,et.depth);for(let gt=0,lt=Ot.length;gt<lt;gt++)if(ft=Ot[gt],T.format!==Qn)if(ut!==null)if(G){if(Mt)if(T.layerUpdates.size>0){let Lt=gd(ft.width,ft.height,T.format,T.type);for(let $t of T.layerUpdates){let Ee=ft.data.subarray($t*Lt/ft.data.BYTES_PER_ELEMENT,($t+1)*Lt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,$t,ft.width,ft.height,1,ut,Ee)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,ft.width,ft.height,et.depth,ut,ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,gt,Tt,ft.width,ft.height,et.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Mt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,ft.width,ft.height,et.depth,ut,At,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,gt,Tt,ft.width,ft.height,et.depth,0,ut,At,ft.data)}else{G&&xt&&e.texStorage2D(s.TEXTURE_2D,It,Tt,Ot[0].width,Ot[0].height);for(let gt=0,lt=Ot.length;gt<lt;gt++)ft=Ot[gt],T.format!==Qn?ut!==null?G?Mt&&e.compressedTexSubImage2D(s.TEXTURE_2D,gt,0,0,ft.width,ft.height,ut,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,gt,Tt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Mt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,ft.width,ft.height,ut,At,ft.data):e.texImage2D(s.TEXTURE_2D,gt,Tt,ft.width,ft.height,0,ut,At,ft.data)}else if(T.isDataArrayTexture)if(G){if(xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,It,Tt,et.width,et.height,et.depth),Mt)if(T.layerUpdates.size>0){let gt=gd(et.width,et.height,T.format,T.type);for(let lt of T.layerUpdates){let Lt=et.data.subarray(lt*gt/et.data.BYTES_PER_ELEMENT,(lt+1)*gt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,lt,et.width,et.height,1,ut,At,Lt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ut,At,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Tt,et.width,et.height,et.depth,0,ut,At,et.data);else if(T.isData3DTexture)G?(xt&&e.texStorage3D(s.TEXTURE_3D,It,Tt,et.width,et.height,et.depth),Mt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ut,At,et.data)):e.texImage3D(s.TEXTURE_3D,0,Tt,et.width,et.height,et.depth,0,ut,At,et.data);else if(T.isFramebufferTexture){if(xt)if(G)e.texStorage2D(s.TEXTURE_2D,It,Tt,et.width,et.height);else{let gt=et.width,lt=et.height;for(let Lt=0;Lt<It;Lt++)e.texImage2D(s.TEXTURE_2D,Lt,Tt,gt,lt,0,ut,At,null),gt>>=1,lt>>=1}}else if(Ot.length>0){if(G&&xt){let gt=Se(Ot[0]);e.texStorage2D(s.TEXTURE_2D,It,Tt,gt.width,gt.height)}for(let gt=0,lt=Ot.length;gt<lt;gt++)ft=Ot[gt],G?Mt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,ut,At,ft):e.texImage2D(s.TEXTURE_2D,gt,Tt,ut,At,ft);T.generateMipmaps=!1}else if(G){if(xt){let gt=Se(et);e.texStorage2D(s.TEXTURE_2D,It,Tt,gt.width,gt.height)}Mt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut,At,et)}else e.texImage2D(s.TEXTURE_2D,0,Tt,ut,At,et);g(T)&&m(q),J.__version=B.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function at(D,T,F){if(T.image.length!==6)return;let q=Xt(D,T),it=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+F);let B=n.get(it);if(it.version!==B.__version||q===!0){e.activeTexture(s.TEXTURE0+F);let J=me.getPrimaries(me.workingColorSpace),X=T.colorSpace===bs?null:me.getPrimaries(T.colorSpace),Q=T.colorSpace===bs||J===X?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ht=T.isCompressedTexture||T.image[0].isCompressedTexture,et=T.image[0]&&T.image[0].isDataTexture,ut=[];for(let lt=0;lt<6;lt++)!ht&&!et?ut[lt]=x(T.image[lt],!0,i.maxCubemapSize):ut[lt]=et?T.image[lt].image:T.image[lt],ut[lt]=be(T,ut[lt]);let At=ut[0],Tt=o.convert(T.format,T.colorSpace),ft=o.convert(T.type),Ot=b(T.internalFormat,Tt,ft,T.colorSpace),G=T.isVideoTexture!==!0,xt=B.__version===void 0||q===!0,Mt=it.dataReady,It=w(T,At);rt(s.TEXTURE_CUBE_MAP,T);let gt;if(ht){G&&xt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,It,Ot,At.width,At.height);for(let lt=0;lt<6;lt++){gt=ut[lt].mipmaps;for(let Lt=0;Lt<gt.length;Lt++){let $t=gt[Lt];T.format!==Qn?Tt!==null?G?Mt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt,0,0,$t.width,$t.height,Tt,$t.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt,Ot,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt,0,0,$t.width,$t.height,Tt,ft,$t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt,Ot,$t.width,$t.height,0,Tt,ft,$t.data)}}}else{if(gt=T.mipmaps,G&&xt){gt.length>0&&It++;let lt=Se(ut[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,It,Ot,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(et){G?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,ut[lt].width,ut[lt].height,Tt,ft,ut[lt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Ot,ut[lt].width,ut[lt].height,0,Tt,ft,ut[lt].data);for(let Lt=0;Lt<gt.length;Lt++){let Ee=gt[Lt].image[lt].image;G?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt+1,0,0,Ee.width,Ee.height,Tt,ft,Ee.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt+1,Ot,Ee.width,Ee.height,0,Tt,ft,Ee.data)}}else{G?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Tt,ft,ut[lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Ot,Tt,ft,ut[lt]);for(let Lt=0;Lt<gt.length;Lt++){let $t=gt[Lt];G?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt+1,0,0,Tt,ft,$t.image[lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt+1,Ot,Tt,ft,$t.image[lt])}}}g(T)&&m(s.TEXTURE_CUBE_MAP),B.__version=it.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function pt(D,T,F,q,it,B){let J=o.convert(F.format,F.colorSpace),X=o.convert(F.type),Q=b(F.internalFormat,J,X,F.colorSpace),ht=n.get(T),et=n.get(F);if(et.__renderTarget=T,!ht.__hasExternalTextures){let ut=Math.max(1,T.width>>B),At=Math.max(1,T.height>>B);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,B,Q,ut,At,T.depth,0,J,X,null):e.texImage2D(it,B,Q,ut,At,0,J,X,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),Ut(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,it,et.__webglTexture,0,xe(T)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,it,et.__webglTexture,B),e.bindFramebuffer(s.FRAMEBUFFER,null)}function mt(D,T,F){if(s.bindRenderbuffer(s.RENDERBUFFER,D),T.depthBuffer){let q=T.depthTexture,it=q&&q.isDepthTexture?q.type:null,B=y(T.stencilBuffer,it),J=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=xe(T);Ut(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,X,B,T.width,T.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,X,B,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,B,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,D)}else{let q=T.textures;for(let it=0;it<q.length;it++){let B=q[it],J=o.convert(B.format,B.colorSpace),X=o.convert(B.type),Q=b(B.internalFormat,J,X,B.colorSpace),ht=xe(T);F&&Ut(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,Q,T.width,T.height):Ut(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,Q,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Q,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function wt(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(T.depthTexture);q.__renderTarget=T,(!q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),z(T.depthTexture,0);let it=q.__webglTexture,B=xe(T);if(T.depthTexture.format===or)Ut(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,B):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(T.depthTexture.format===Ks)Ut(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,B):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Y(D){let T=n.get(D),F=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let q=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),q){let it=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,q.removeEventListener("dispose",it)};q.addEventListener("dispose",it),T.__depthDisposeCallback=it}T.__boundDepthTexture=q}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let q=D.texture.mipmaps;q&&q.length>0?wt(T.__webglFramebuffer[0],D):wt(T.__webglFramebuffer,D)}else if(F){T.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[q]),T.__webglDepthbuffer[q]===void 0)T.__webglDepthbuffer[q]=s.createRenderbuffer(),mt(T.__webglDepthbuffer[q],D,!1);else{let it=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,B=T.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,B),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,B)}}else{let q=D.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),mt(T.__webglDepthbuffer,D,!1);else{let it=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,B=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,B),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,B)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function he(D,T,F){let q=n.get(D);T!==void 0&&pt(q.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Y(D)}function k(D){let T=D.texture,F=n.get(D),q=n.get(T);D.addEventListener("dispose",A);let it=D.textures,B=D.isWebGLCubeRenderTarget===!0,J=it.length>1;if(J||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=T.version,r.memory.textures++),B){F.__webglFramebuffer=[];for(let X=0;X<6;X++)if(T.mipmaps&&T.mipmaps.length>0){F.__webglFramebuffer[X]=[];for(let Q=0;Q<T.mipmaps.length;Q++)F.__webglFramebuffer[X][Q]=s.createFramebuffer()}else F.__webglFramebuffer[X]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){F.__webglFramebuffer=[];for(let X=0;X<T.mipmaps.length;X++)F.__webglFramebuffer[X]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(J)for(let X=0,Q=it.length;X<Q;X++){let ht=n.get(it[X]);ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture(),r.memory.textures++)}if(D.samples>0&&Ut(D)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let X=0;X<it.length;X++){let Q=it[X];F.__webglColorRenderbuffer[X]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[X]);let ht=o.convert(Q.format,Q.colorSpace),et=o.convert(Q.type),ut=b(Q.internalFormat,ht,et,Q.colorSpace,D.isXRRenderTarget===!0),At=xe(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,At,ut,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+X,s.RENDERBUFFER,F.__webglColorRenderbuffer[X])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),mt(F.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(B){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),rt(s.TEXTURE_CUBE_MAP,T);for(let X=0;X<6;X++)if(T.mipmaps&&T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)pt(F.__webglFramebuffer[X][Q],D,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,Q);else pt(F.__webglFramebuffer[X],D,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);g(T)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(J){for(let X=0,Q=it.length;X<Q;X++){let ht=it[X],et=n.get(ht),ut=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ut=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,et.__webglTexture),rt(ut,ht),pt(F.__webglFramebuffer,D,ht,s.COLOR_ATTACHMENT0+X,ut,0),g(ht)&&m(ut)}e.unbindTexture()}else{let X=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(X=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(X,q.__webglTexture),rt(X,T),T.mipmaps&&T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)pt(F.__webglFramebuffer[Q],D,T,s.COLOR_ATTACHMENT0,X,Q);else pt(F.__webglFramebuffer,D,T,s.COLOR_ATTACHMENT0,X,0);g(T)&&m(X),e.unbindTexture()}D.depthBuffer&&Y(D)}function Wt(D){let T=D.textures;for(let F=0,q=T.length;F<q;F++){let it=T[F];if(g(it)){let B=v(D),J=n.get(it).__webglTexture;e.bindTexture(B,J),m(B),e.unbindTexture()}}}let Bt=[],zt=[];function Ct(D){if(D.samples>0){if(Ut(D)===!1){let T=D.textures,F=D.width,q=D.height,it=s.COLOR_BUFFER_BIT,B=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=n.get(D),X=T.length>1;if(X)for(let ht=0;ht<T.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,J.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer);let Q=D.texture.mipmaps;Q&&Q.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,J.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let ht=0;ht<T.length;ht++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),X){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,J.__webglColorRenderbuffer[ht]);let et=n.get(T[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,et,0)}s.blitFramebuffer(0,0,F,q,0,0,F,q,it,s.NEAREST),l===!0&&(Bt.length=0,zt.length=0,Bt.push(s.COLOR_ATTACHMENT0+ht),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Bt.push(B),zt.push(B),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,zt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),X)for(let ht=0;ht<T.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,J.__webglColorRenderbuffer[ht]);let et=n.get(T[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,J.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,et,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let T=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function xe(D){return Math.min(i.maxSamples,D.samples)}function Ut(D){let T=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Zt(D){let T=r.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function be(D,T){let F=D.colorSpace,q=D.format,it=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||F!==yo&&F!==bs&&(me.getTransfer(F)===Re?(q!==Qn||it!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),T}function Se(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=N,this.setTexture2D=z,this.setTexture2DArray=L,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=he,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Ut}function j1(s,t){function e(n,i=bs){let o,r=me.getTransfer(i);if(n===mi)return s.UNSIGNED_BYTE;if(n===_c)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Sc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===sd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===od)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===nd)return s.BYTE;if(n===id)return s.SHORT;if(n===dr)return s.UNSIGNED_SHORT;if(n===wc)return s.INT;if(n===js)return s.UNSIGNED_INT;if(n===ki)return s.FLOAT;if(n===fn)return s.HALF_FLOAT;if(n===rd)return s.ALPHA;if(n===ad)return s.RGB;if(n===Qn)return s.RGBA;if(n===or)return s.DEPTH_COMPONENT;if(n===Ks)return s.DEPTH_STENCIL;if(n===Ec)return s.RED;if(n===Tc)return s.RED_INTEGER;if(n===ld)return s.RG;if(n===Ac)return s.RG_INTEGER;if(n===Rc)return s.RGBA_INTEGER;if(n===Sa||n===Ea||n===Ta||n===Aa)if(r===Re)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Sa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Sa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Pc||n===Ic||n===Nc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Cc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lc||n===Dc||n===zc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Lc||n===Dc)return r===Re?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===zc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bc||n===Fc||n===Uc||n===Oc||n===kc||n===Hc||n===Vc||n===Gc||n===Wc||n===qc||n===Xc||n===Yc||n===jc||n===Zc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Bc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kc||n===Jc||n===Qc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Kc)return r===Re?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$c||n===th||n===eh||n===nh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===$c)return o.COMPRESSED_RED_RGTC1_EXT;if(n===th)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===eh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Z1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K1=`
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

}`,Cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pe({vertexShader:Z1,fragmentShader:K1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new tt(new Le(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pd=class extends xs{constructor(t,e){super();let n=this,i=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Cd,m={},v=e.getContextAttributes(),b=null,y=null,w=[],S=[],A=new Et,P=null,_=new gn;_.viewport=new Ne;let M=new gn;M.viewport=new Ne;let R=[_,M],N=new nc,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let at=w[nt];return at===void 0&&(at=new cr,w[nt]=at),at.getTargetRaySpace()},this.getControllerGrip=function(nt){let at=w[nt];return at===void 0&&(at=new cr,w[nt]=at),at.getGripSpace()},this.getHand=function(nt){let at=w[nt];return at===void 0&&(at=new cr,w[nt]=at),at.getHandSpace()};function z(nt){let at=S.indexOf(nt.inputSource);if(at===-1)return;let pt=w[at];pt!==void 0&&(pt.update(nt.inputSource,nt.frame,c||r),pt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function L(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",K);for(let nt=0;nt<w.length;nt++){let at=S[nt];at!==null&&(S[nt]=null,w[nt].disconnect(at))}I=null,U=null,g.reset();for(let nt in m)delete m[nt];t.setRenderTarget(b),f=null,u=null,d=null,i=null,y=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){o=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(nt){if(i=nt,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",L),i.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,mt=null,wt=null;v.depth&&(wt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=v.stencil?Ks:or,mt=v.stencil?Zs:js);let Y={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:o};d=this.getBinding(),u=d.createProjectionLayer(Y),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new je(u.textureWidth,u.textureHeight,{format:Qn,type:mi,depthTexture:new Mo(u.textureWidth,u.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let pt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(i,e,pt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new je(f.framebufferWidth,f.framebufferHeight,{format:Qn,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),jt.setContext(i),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(nt){for(let at=0;at<nt.removed.length;at++){let pt=nt.removed[at],mt=S.indexOf(pt);mt>=0&&(S[mt]=null,w[mt].disconnect(pt))}for(let at=0;at<nt.added.length;at++){let pt=nt.added[at],mt=S.indexOf(pt);if(mt===-1){for(let Y=0;Y<w.length;Y++)if(Y>=S.length){S.push(pt),mt=Y;break}else if(S[Y]===null){S[Y]=pt,mt=Y;break}if(mt===-1)break}let wt=w[mt];wt&&wt.connect(pt)}}let V=new O,$=new O;function dt(nt,at,pt){V.setFromMatrixPosition(at.matrixWorld),$.setFromMatrixPosition(pt.matrixWorld);let mt=V.distanceTo($),wt=at.projectionMatrix.elements,Y=pt.projectionMatrix.elements,he=wt[14]/(wt[10]-1),k=wt[14]/(wt[10]+1),Wt=(wt[9]+1)/wt[5],Bt=(wt[9]-1)/wt[5],zt=(wt[8]-1)/wt[0],Ct=(Y[8]+1)/Y[0],xe=he*zt,Ut=he*Ct,Zt=mt/(-zt+Ct),be=Zt*-zt;if(at.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(be),nt.translateZ(Zt),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),wt[10]===-1)nt.projectionMatrix.copy(at.projectionMatrix),nt.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{let Se=he+Zt,D=k+Zt,T=xe-be,F=Ut+(mt-be),q=Wt*k/D*Se,it=Bt*k/D*Se;nt.projectionMatrix.makePerspective(T,F,q,it,Se,D),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function yt(nt,at){at===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(at.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(i===null)return;let at=nt.near,pt=nt.far;g.texture!==null&&(g.depthNear>0&&(at=g.depthNear),g.depthFar>0&&(pt=g.depthFar)),N.near=M.near=_.near=at,N.far=M.far=_.far=pt,(I!==N.near||U!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),I=N.near,U=N.far),N.layers.mask=nt.layers.mask|6,_.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let mt=nt.parent,wt=N.cameras;yt(N,mt);for(let Y=0;Y<wt.length;Y++)yt(wt[Y],mt);wt.length===2?dt(N,_,M):N.projectionMatrix.copy(_.projectionMatrix),rt(nt,N,mt)};function rt(nt,at,pt){pt===null?nt.matrix.copy(at.matrixWorld):(nt.matrix.copy(pt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(at.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(at.projectionMatrix),nt.projectionMatrixInverse.copy(at.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Jr*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(nt){l=nt,u!==null&&(u.fixedFoveation=nt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=nt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(nt){return m[nt]};let Xt=null;function Yt(nt,at){if(h=at.getViewerPose(c||r),p=at,h!==null){let pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let mt=!1;pt.length!==N.cameras.length&&(N.cameras.length=0,mt=!0);for(let k=0;k<pt.length;k++){let Wt=pt[k],Bt=null;if(f!==null)Bt=f.getViewport(Wt);else{let Ct=d.getViewSubImage(u,Wt);Bt=Ct.viewport,k===0&&(t.setRenderTargetTextures(y,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(y))}let zt=R[k];zt===void 0&&(zt=new gn,zt.layers.enable(k),zt.viewport=new Ne,R[k]=zt),zt.matrix.fromArray(Wt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Wt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),k===0&&(N.matrix.copy(zt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),mt===!0&&N.cameras.push(zt)}let wt=i.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let k=d.getDepthInformation(pt[0]);k&&k.isValid&&k.texture&&g.init(k,i.renderState)}if(wt&&wt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let k=0;k<pt.length;k++){let Wt=pt[k].camera;if(Wt){let Bt=m[Wt];Bt||(Bt=new oa,m[Wt]=Bt);let zt=d.getCameraImage(Wt);Bt.sourceTexture=zt}}}}for(let pt=0;pt<w.length;pt++){let mt=S[pt],wt=w[pt];mt!==null&&wt!==void 0&&wt.update(mt,at,c||r)}Xt&&Xt(nt,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),p=null}let jt=new c0;jt.setAnimationLoop(Yt),this.setAnimationLoop=function(nt){Xt=nt},this.dispose=function(){}}},No=new vn,J1=new de;function Q1(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,dd(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,v,b,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(g,m):m.isMeshToonMaterial?(o(g,m),d(g,m)):m.isMeshPhongMaterial?(o(g,m),h(g,m)):m.isMeshStandardMaterial?(o(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(o(g,m),p(g,m)):m.isMeshDepthMaterial?o(g,m):m.isMeshDistanceMaterial?(o(g,m),x(g,m)):m.isMeshNormalMaterial?o(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Nn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Nn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),b=v.envMap,y=v.envMapRotation;b&&(g.envMap.value=b,No.copy(y),No.x*=-1,No.y*=-1,No.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(No.y*=-1,No.z*=-1),g.envMapRotation.value.setFromMatrix4(J1.makeRotationFromEuler(No)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Nn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $1(s,t,e,n){let i={},o={},r=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){let y=b.program;n.uniformBlockBinding(v,y)}function c(v,b){let y=i[v.id];y===void 0&&(p(v),y=h(v),i[v.id]=y,v.addEventListener("dispose",g));let w=b.program;n.updateUBOMapping(v,w);let S=t.render.frame;o[v.id]!==S&&(u(v),o[v.id]=S)}function h(v){let b=d();v.__bindingPointIndex=b;let y=s.createBuffer(),w=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,w,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,y),y}function d(){for(let v=0;v<a;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let b=i[v.id],y=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let S=0,A=y.length;S<A;S++){let P=Array.isArray(y[S])?y[S]:[y[S]];for(let _=0,M=P.length;_<M;_++){let R=P[_];if(f(R,S,_,w)===!0){let N=R.__offset,I=Array.isArray(R.value)?R.value:[R.value],U=0;for(let z=0;z<I.length;z++){let L=I[z],K=x(L);typeof L=="number"||typeof L=="boolean"?(R.__data[0]=L,s.bufferSubData(s.UNIFORM_BUFFER,N+U,R.__data)):L.isMatrix3?(R.__data[0]=L.elements[0],R.__data[1]=L.elements[1],R.__data[2]=L.elements[2],R.__data[3]=0,R.__data[4]=L.elements[3],R.__data[5]=L.elements[4],R.__data[6]=L.elements[5],R.__data[7]=0,R.__data[8]=L.elements[6],R.__data[9]=L.elements[7],R.__data[10]=L.elements[8],R.__data[11]=0):(L.toArray(R.__data,U),U+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,b,y,w){let S=v.value,A=b+"_"+y;if(w[A]===void 0)return typeof S=="number"||typeof S=="boolean"?w[A]=S:w[A]=S.clone(),!0;{let P=w[A];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return w[A]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function p(v){let b=v.uniforms,y=0,w=16;for(let A=0,P=b.length;A<P;A++){let _=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,R=_.length;M<R;M++){let N=_[M],I=Array.isArray(N.value)?N.value:[N.value];for(let U=0,z=I.length;U<z;U++){let L=I[U],K=x(L),V=y%w,$=V%K.boundary,dt=V+$;y+=$,dt!==0&&w-dt<K.storage&&(y+=w-dt),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=K.storage}}}let S=y%w;return S>0&&(y+=w-S),v.__size=y,v.__cache={},this}function x(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function g(v){let b=v.target;b.removeEventListener("dispose",g);let y=r.indexOf(b.__bindingPointIndex);r.splice(y,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete o[b.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);r=[],i={},o={}}return{bind:l,update:c,dispose:m}}var rh=class{constructor(t={}){let{canvas:e=Bp(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=Ce;let S=0,A=0,P=null,_=-1,M=null,R=new Ne,N=new Ne,I=null,U=new Pt(0),z=0,L=e.width,K=e.height,V=1,$=null,dt=null,yt=new Ne(0,0,L,K),rt=new Ne(0,0,L,K),Xt=!1,Yt=new hr,jt=!1,nt=!1,at=new de,pt=new O,mt=new Ne,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Y=!1;function he(){return P===null?V:1}let k=n;function Wt(C,j){return e.getContext(C,j)}try{let C={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",gt,!1),k===null){let j="webgl2";if(k=Wt(j,C),k===null)throw Wt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Bt,zt,Ct,xe,Ut,Zt,be,Se,D,T,F,q,it,B,J,X,Q,ht,et,ut,At,Tt,ft,Ot;function G(){Bt=new xy(k),Bt.init(),Tt=new j1(k,Bt),zt=new hy(k,Bt,t,Tt),Ct=new X1(k,Bt),zt.reversedDepthBuffer&&u&&Ct.buffers.depth.setReversed(!0),xe=new by(k),Ut=new L1,Zt=new Y1(k,Bt,Ct,Ut,zt,Tt,xe),be=new dy(y),Se=new gy(y),D=new Tg(k),ft=new ly(k,D),T=new vy(k,D,xe,ft),F=new wy(k,T,D,xe),et=new My(k,zt,Zt),X=new uy(Ut),q=new N1(y,be,Se,Bt,zt,ft,X),it=new Q1(y,Ut),B=new z1,J=new H1(Bt),ht=new ay(y,be,Se,Ct,F,f,l),Q=new W1(y,F,zt),Ot=new $1(k,xe,zt,Ct),ut=new cy(k,Bt,xe),At=new yy(k,Bt,xe),xe.programs=q.programs,y.capabilities=zt,y.extensions=Bt,y.properties=Ut,y.renderLists=B,y.shadowMap=Q,y.state=Ct,y.info=xe}G();let xt=new Pd(y,k);this.xr=xt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let C=Bt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Bt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(L,K,!1))},this.getSize=function(C){return C.set(L,K)},this.setSize=function(C,j,st=!0){if(xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=C,K=j,e.width=Math.floor(C*V),e.height=Math.floor(j*V),st===!0&&(e.style.width=C+"px",e.style.height=j+"px"),this.setViewport(0,0,C,j)},this.getDrawingBufferSize=function(C){return C.set(L*V,K*V).floor()},this.setDrawingBufferSize=function(C,j,st){L=C,K=j,V=st,e.width=Math.floor(C*st),e.height=Math.floor(j*st),this.setViewport(0,0,C,j)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(yt)},this.setViewport=function(C,j,st,ot){C.isVector4?yt.set(C.x,C.y,C.z,C.w):yt.set(C,j,st,ot),Ct.viewport(R.copy(yt).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(rt)},this.setScissor=function(C,j,st,ot){C.isVector4?rt.set(C.x,C.y,C.z,C.w):rt.set(C,j,st,ot),Ct.scissor(N.copy(rt).multiplyScalar(V).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(C){Ct.setScissorTest(Xt=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){dt=C},this.getClearColor=function(C){return C.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor(...arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha(...arguments)},this.clear=function(C=!0,j=!0,st=!0){let ot=0;if(C){let Z=!1;if(P!==null){let _t=P.texture.format;Z=_t===Rc||_t===Ac||_t===Tc}if(Z){let _t=P.texture.type,Dt=_t===mi||_t===js||_t===dr||_t===Zs||_t===_c||_t===Sc,Gt=ht.getClearColor(),Vt=ht.getClearAlpha(),te=Gt.r,ie=Gt.g,Kt=Gt.b;Dt?(p[0]=te,p[1]=ie,p[2]=Kt,p[3]=Vt,k.clearBufferuiv(k.COLOR,0,p)):(x[0]=te,x[1]=ie,x[2]=Kt,x[3]=Vt,k.clearBufferiv(k.COLOR,0,x))}else ot|=k.COLOR_BUFFER_BIT}j&&(ot|=k.DEPTH_BUFFER_BIT),st&&(ot|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),ht.dispose(),B.dispose(),J.dispose(),Ut.dispose(),be.dispose(),Se.dispose(),F.dispose(),ft.dispose(),Ot.dispose(),q.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",qi),xt.removeEventListener("sessionend",Pf),co.stop()};function Mt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let C=xe.autoReset,j=Q.enabled,st=Q.autoUpdate,ot=Q.needsUpdate,Z=Q.type;G(),xe.autoReset=C,Q.enabled=j,Q.autoUpdate=st,Q.needsUpdate=ot,Q.type=Z}function gt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function lt(C){let j=C.target;j.removeEventListener("dispose",lt),Lt(j)}function Lt(C){$t(C),Ut.remove(C)}function $t(C){let j=Ut.get(C).programs;j!==void 0&&(j.forEach(function(st){q.releaseProgram(st)}),C.isShaderMaterial&&q.releaseShaderCache(C))}this.renderBufferDirect=function(C,j,st,ot,Z,_t){j===null&&(j=wt);let Dt=Z.isMesh&&Z.matrixWorld.determinant()<0,Gt=Em(C,j,st,ot,Z);Ct.setMaterial(ot,Dt);let Vt=st.index,te=1;if(ot.wireframe===!0){if(Vt=T.getWireframeAttribute(st),Vt===void 0)return;te=2}let ie=st.drawRange,Kt=st.attributes.position,pe=ie.start*te,De=(ie.start+ie.count)*te;_t!==null&&(pe=Math.max(pe,_t.start*te),De=Math.min(De,(_t.start+_t.count)*te)),Vt!==null?(pe=Math.max(pe,0),De=Math.min(De,Vt.count)):Kt!=null&&(pe=Math.max(pe,0),De=Math.min(De,Kt.count));let nn=De-pe;if(nn<0||nn===1/0)return;ft.setup(Z,ot,Gt,st,Vt);let He,Fe=ut;if(Vt!==null&&(He=D.get(Vt),Fe=At,Fe.setIndex(He)),Z.isMesh)ot.wireframe===!0?(Ct.setLineWidth(ot.wireframeLinewidth*he()),Fe.setMode(k.LINES)):Fe.setMode(k.TRIANGLES);else if(Z.isLine){let Jt=ot.linewidth;Jt===void 0&&(Jt=1),Ct.setLineWidth(Jt*he()),Z.isLineSegments?Fe.setMode(k.LINES):Z.isLineLoop?Fe.setMode(k.LINE_LOOP):Fe.setMode(k.LINE_STRIP)}else Z.isPoints?Fe.setMode(k.POINTS):Z.isSprite&&Fe.setMode(k.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Fe.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))Fe.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Jt=Z._multiDrawStarts,Ke=Z._multiDrawCounts,Te=Z._multiDrawCount,li=Vt?D.get(Vt).bytesPerElement:1,Wo=Ut.get(ot).currentProgram.getUniforms();for(let ci=0;ci<Te;ci++)Wo.setValue(k,"_gl_DrawID",ci),Fe.render(Jt[ci]/li,Ke[ci])}else if(Z.isInstancedMesh)Fe.renderInstances(pe,nn,Z.count);else if(st.isInstancedBufferGeometry){let Jt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Ke=Math.min(st.instanceCount,Jt);Fe.renderInstances(pe,nn,Ke)}else Fe.render(pe,nn)};function Ee(C,j,st){C.transparent===!0&&C.side===We&&C.forceSinglePass===!1?(C.side=Nn,C.needsUpdate=!0,rl(C,j,st),C.side=gs,C.needsUpdate=!0,rl(C,j,st),C.side=We):rl(C,j,st)}this.compile=function(C,j,st=null){st===null&&(st=C),m=J.get(st),m.init(j),b.push(m),st.traverseVisible(function(Z){Z.isLight&&Z.layers.test(j.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),C!==st&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(j.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights();let ot=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let _t=Z.material;if(_t)if(Array.isArray(_t))for(let Dt=0;Dt<_t.length;Dt++){let Gt=_t[Dt];Ee(Gt,st,Z),ot.add(Gt)}else Ee(_t,st,Z),ot.add(_t)}),m=b.pop(),ot},this.compileAsync=function(C,j,st=null){let ot=this.compile(C,j,st);return new Promise(Z=>{function _t(){if(ot.forEach(function(Dt){Ut.get(Dt).currentProgram.isReady()&&ot.delete(Dt)}),ot.size===0){Z(C);return}setTimeout(_t,10)}Bt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let fe=null;function ai(C){fe&&fe(C)}function qi(){co.stop()}function Pf(){co.start()}let co=new c0;co.setAnimationLoop(ai),typeof self<"u"&&co.setContext(self),this.setAnimationLoop=function(C){fe=C,xt.setAnimationLoop(C),C===null?co.stop():co.start()},xt.addEventListener("sessionstart",qi),xt.addEventListener("sessionend",Pf),this.render=function(C,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(j),j=xt.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,j,P),m=J.get(C,b.length),m.init(j),b.push(m),at.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Yt.setFromProjectionMatrix(at,Oi,j.reversedDepth),nt=this.localClippingEnabled,jt=X.init(this.clippingPlanes,nt),g=B.get(C,v.length),g.init(),v.push(g),xt.enabled===!0&&xt.isPresenting===!0){let _t=y.xr.getDepthSensingMesh();_t!==null&&uu(_t,j,-1/0,y.sortObjects)}uu(C,j,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort($,dt),Y=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,Y&&ht.addToRenderList(g,C),this.info.render.frame++,jt===!0&&X.beginShadows();let st=m.state.shadowsArray;Q.render(st,C,j),jt===!0&&X.endShadows(),this.info.autoReset===!0&&this.info.reset();let ot=g.opaque,Z=g.transmissive;if(m.setupLights(),j.isArrayCamera){let _t=j.cameras;if(Z.length>0)for(let Dt=0,Gt=_t.length;Dt<Gt;Dt++){let Vt=_t[Dt];Nf(ot,Z,C,Vt)}Y&&ht.render(C);for(let Dt=0,Gt=_t.length;Dt<Gt;Dt++){let Vt=_t[Dt];If(g,C,Vt,Vt.viewport)}}else Z.length>0&&Nf(ot,Z,C,j),Y&&ht.render(C),If(g,C,j);P!==null&&A===0&&(Zt.updateMultisampleRenderTarget(P),Zt.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(y,C,j),ft.resetDefaultState(),_=-1,M=null,b.pop(),b.length>0?(m=b[b.length-1],jt===!0&&X.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function uu(C,j,st,ot){if(C.visible===!1)return;if(C.layers.test(j.layers)){if(C.isGroup)st=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(j);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Yt.intersectsSprite(C)){ot&&mt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(at);let Dt=F.update(C),Gt=C.material;Gt.visible&&g.push(C,Dt,Gt,st,mt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Yt.intersectsObject(C))){let Dt=F.update(C),Gt=C.material;if(ot&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),mt.copy(C.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),mt.copy(Dt.boundingSphere.center)),mt.applyMatrix4(C.matrixWorld).applyMatrix4(at)),Array.isArray(Gt)){let Vt=Dt.groups;for(let te=0,ie=Vt.length;te<ie;te++){let Kt=Vt[te],pe=Gt[Kt.materialIndex];pe&&pe.visible&&g.push(C,Dt,pe,st,mt.z,Kt)}}else Gt.visible&&g.push(C,Dt,Gt,st,mt.z,null)}}let _t=C.children;for(let Dt=0,Gt=_t.length;Dt<Gt;Dt++)uu(_t[Dt],j,st,ot)}function If(C,j,st,ot){let Z=C.opaque,_t=C.transmissive,Dt=C.transparent;m.setupLightsView(st),jt===!0&&X.setGlobalState(y.clippingPlanes,st),ot&&Ct.viewport(R.copy(ot)),Z.length>0&&ol(Z,j,st),_t.length>0&&ol(_t,j,st),Dt.length>0&&ol(Dt,j,st),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Nf(C,j,st,ot){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ot.id]===void 0&&(m.state.transmissionRenderTarget[ot.id]=new je(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?fn:mi,minFilter:Ji,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let _t=m.state.transmissionRenderTarget[ot.id],Dt=ot.viewport||R;_t.setSize(Dt.z*y.transmissionResolutionScale,Dt.w*y.transmissionResolutionScale);let Gt=y.getRenderTarget(),Vt=y.getActiveCubeFace(),te=y.getActiveMipmapLevel();y.setRenderTarget(_t),y.getClearColor(U),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),Y&&ht.render(st);let ie=y.toneMapping;y.toneMapping=ys;let Kt=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),m.setupLightsView(ot),jt===!0&&X.setGlobalState(y.clippingPlanes,ot),ol(C,st,ot),Zt.updateMultisampleRenderTarget(_t),Zt.updateRenderTargetMipmap(_t),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let De=0,nn=j.length;De<nn;De++){let He=j[De],Fe=He.object,Jt=He.geometry,Ke=He.material,Te=He.group;if(Ke.side===We&&Fe.layers.test(ot.layers)){let li=Ke.side;Ke.side=Nn,Ke.needsUpdate=!0,Lf(Fe,st,ot,Jt,Ke,Te),Ke.side=li,Ke.needsUpdate=!0,pe=!0}}pe===!0&&(Zt.updateMultisampleRenderTarget(_t),Zt.updateRenderTargetMipmap(_t))}y.setRenderTarget(Gt,Vt,te),y.setClearColor(U,z),Kt!==void 0&&(ot.viewport=Kt),y.toneMapping=ie}function ol(C,j,st){let ot=j.isScene===!0?j.overrideMaterial:null;for(let Z=0,_t=C.length;Z<_t;Z++){let Dt=C[Z],Gt=Dt.object,Vt=Dt.geometry,te=Dt.group,ie=Dt.material;ie.allowOverride===!0&&ot!==null&&(ie=ot),Gt.layers.test(st.layers)&&Lf(Gt,j,st,Vt,ie,te)}}function Lf(C,j,st,ot,Z,_t){C.onBeforeRender(y,j,st,ot,Z,_t),C.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(y,j,st,ot,C,_t),Z.transparent===!0&&Z.side===We&&Z.forceSinglePass===!1?(Z.side=Nn,Z.needsUpdate=!0,y.renderBufferDirect(st,j,ot,Z,C,_t),Z.side=gs,Z.needsUpdate=!0,y.renderBufferDirect(st,j,ot,Z,C,_t),Z.side=We):y.renderBufferDirect(st,j,ot,Z,C,_t),C.onAfterRender(y,j,st,ot,Z,_t)}function rl(C,j,st){j.isScene!==!0&&(j=wt);let ot=Ut.get(C),Z=m.state.lights,_t=m.state.shadowsArray,Dt=Z.state.version,Gt=q.getParameters(C,Z.state,_t,j,st),Vt=q.getProgramCacheKey(Gt),te=ot.programs;ot.environment=C.isMeshStandardMaterial?j.environment:null,ot.fog=j.fog,ot.envMap=(C.isMeshStandardMaterial?Se:be).get(C.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&C.envMap===null?j.environmentRotation:C.envMapRotation,te===void 0&&(C.addEventListener("dispose",lt),te=new Map,ot.programs=te);let ie=te.get(Vt);if(ie!==void 0){if(ot.currentProgram===ie&&ot.lightsStateVersion===Dt)return zf(C,Gt),ie}else Gt.uniforms=q.getUniforms(C),C.onBeforeCompile(Gt,y),ie=q.acquireProgram(Gt,Vt),te.set(Vt,ie),ot.uniforms=Gt.uniforms;let Kt=ot.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Kt.clippingPlanes=X.uniform),zf(C,Gt),ot.needsLights=Am(C),ot.lightsStateVersion=Dt,ot.needsLights&&(Kt.ambientLightColor.value=Z.state.ambient,Kt.lightProbe.value=Z.state.probe,Kt.directionalLights.value=Z.state.directional,Kt.directionalLightShadows.value=Z.state.directionalShadow,Kt.spotLights.value=Z.state.spot,Kt.spotLightShadows.value=Z.state.spotShadow,Kt.rectAreaLights.value=Z.state.rectArea,Kt.ltc_1.value=Z.state.rectAreaLTC1,Kt.ltc_2.value=Z.state.rectAreaLTC2,Kt.pointLights.value=Z.state.point,Kt.pointLightShadows.value=Z.state.pointShadow,Kt.hemisphereLights.value=Z.state.hemi,Kt.directionalShadowMap.value=Z.state.directionalShadowMap,Kt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Kt.spotShadowMap.value=Z.state.spotShadowMap,Kt.spotLightMatrix.value=Z.state.spotLightMatrix,Kt.spotLightMap.value=Z.state.spotLightMap,Kt.pointShadowMap.value=Z.state.pointShadowMap,Kt.pointShadowMatrix.value=Z.state.pointShadowMatrix),ot.currentProgram=ie,ot.uniformsList=null,ie}function Df(C){if(C.uniformsList===null){let j=C.currentProgram.getUniforms();C.uniformsList=mr.seqWithValue(j.seq,C.uniforms)}return C.uniformsList}function zf(C,j){let st=Ut.get(C);st.outputColorSpace=j.outputColorSpace,st.batching=j.batching,st.batchingColor=j.batchingColor,st.instancing=j.instancing,st.instancingColor=j.instancingColor,st.instancingMorph=j.instancingMorph,st.skinning=j.skinning,st.morphTargets=j.morphTargets,st.morphNormals=j.morphNormals,st.morphColors=j.morphColors,st.morphTargetsCount=j.morphTargetsCount,st.numClippingPlanes=j.numClippingPlanes,st.numIntersection=j.numClipIntersection,st.vertexAlphas=j.vertexAlphas,st.vertexTangents=j.vertexTangents,st.toneMapping=j.toneMapping}function Em(C,j,st,ot,Z){j.isScene!==!0&&(j=wt),Zt.resetTextureUnits();let _t=j.fog,Dt=ot.isMeshStandardMaterial?j.environment:null,Gt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:yo,Vt=(ot.isMeshStandardMaterial?Se:be).get(ot.envMap||Dt),te=ot.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,ie=!!st.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Kt=!!st.morphAttributes.position,pe=!!st.morphAttributes.normal,De=!!st.morphAttributes.color,nn=ys;ot.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(nn=y.toneMapping);let He=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Fe=He!==void 0?He.length:0,Jt=Ut.get(ot),Ke=m.state.lights;if(jt===!0&&(nt===!0||C!==M)){let qn=C===M&&ot.id===_;X.setState(ot,C,qn)}let Te=!1;ot.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==Ke.state.version||Jt.outputColorSpace!==Gt||Z.isBatchedMesh&&Jt.batching===!1||!Z.isBatchedMesh&&Jt.batching===!0||Z.isBatchedMesh&&Jt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Jt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Jt.instancing===!1||!Z.isInstancedMesh&&Jt.instancing===!0||Z.isSkinnedMesh&&Jt.skinning===!1||!Z.isSkinnedMesh&&Jt.skinning===!0||Z.isInstancedMesh&&Jt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Jt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Jt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Jt.instancingMorph===!1&&Z.morphTexture!==null||Jt.envMap!==Vt||ot.fog===!0&&Jt.fog!==_t||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==X.numPlanes||Jt.numIntersection!==X.numIntersection)||Jt.vertexAlphas!==te||Jt.vertexTangents!==ie||Jt.morphTargets!==Kt||Jt.morphNormals!==pe||Jt.morphColors!==De||Jt.toneMapping!==nn||Jt.morphTargetsCount!==Fe)&&(Te=!0):(Te=!0,Jt.__version=ot.version);let li=Jt.currentProgram;Te===!0&&(li=rl(ot,j,Z));let Wo=!1,ci=!1,Fr=!1,Je=li.getUniforms(),_i=Jt.uniforms;if(Ct.useProgram(li.program)&&(Wo=!0,ci=!0,Fr=!0),ot.id!==_&&(_=ot.id,ci=!0),Wo||M!==C){Ct.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Je.setValue(k,"projectionMatrix",C.projectionMatrix),Je.setValue(k,"viewMatrix",C.matrixWorldInverse);let Kn=Je.map.cameraPosition;Kn!==void 0&&Kn.setValue(k,pt.setFromMatrixPosition(C.matrixWorld)),zt.logarithmicDepthBuffer&&Je.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Je.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,ci=!0,Fr=!0)}if(Z.isSkinnedMesh){Je.setOptional(k,Z,"bindMatrix"),Je.setOptional(k,Z,"bindMatrixInverse");let qn=Z.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),Je.setValue(k,"boneTexture",qn.boneTexture,Zt))}Z.isBatchedMesh&&(Je.setOptional(k,Z,"batchingTexture"),Je.setValue(k,"batchingTexture",Z._matricesTexture,Zt),Je.setOptional(k,Z,"batchingIdTexture"),Je.setValue(k,"batchingIdTexture",Z._indirectTexture,Zt),Je.setOptional(k,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Je.setValue(k,"batchingColorTexture",Z._colorsTexture,Zt));let Si=st.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&et.update(Z,st,li),(ci||Jt.receiveShadow!==Z.receiveShadow)&&(Jt.receiveShadow=Z.receiveShadow,Je.setValue(k,"receiveShadow",Z.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(_i.envMap.value=Vt,_i.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&j.environment!==null&&(_i.envMapIntensity.value=j.environmentIntensity),ci&&(Je.setValue(k,"toneMappingExposure",y.toneMappingExposure),Jt.needsLights&&Tm(_i,Fr),_t&&ot.fog===!0&&it.refreshFogUniforms(_i,_t),it.refreshMaterialUniforms(_i,ot,V,K,m.state.transmissionRenderTarget[C.id]),mr.upload(k,Df(Jt),_i,Zt)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(mr.upload(k,Df(Jt),_i,Zt),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Je.setValue(k,"center",Z.center),Je.setValue(k,"modelViewMatrix",Z.modelViewMatrix),Je.setValue(k,"normalMatrix",Z.normalMatrix),Je.setValue(k,"modelMatrix",Z.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){let qn=ot.uniformsGroups;for(let Kn=0,du=qn.length;Kn<du;Kn++){let ho=qn[Kn];Ot.update(ho,li),Ot.bind(ho,li)}}return li}function Tm(C,j){C.ambientLightColor.needsUpdate=j,C.lightProbe.needsUpdate=j,C.directionalLights.needsUpdate=j,C.directionalLightShadows.needsUpdate=j,C.pointLights.needsUpdate=j,C.pointLightShadows.needsUpdate=j,C.spotLights.needsUpdate=j,C.spotLightShadows.needsUpdate=j,C.rectAreaLights.needsUpdate=j,C.hemisphereLights.needsUpdate=j}function Am(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,j,st){let ot=Ut.get(C);ot.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),Ut.get(C.texture).__webglTexture=j,Ut.get(C.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:st,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,j){let st=Ut.get(C);st.__webglFramebuffer=j,st.__useDefaultFramebuffer=j===void 0};let Rm=k.createFramebuffer();this.setRenderTarget=function(C,j=0,st=0){P=C,S=j,A=st;let ot=!0,Z=null,_t=!1,Dt=!1;if(C){let Vt=Ut.get(C);if(Vt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(k.FRAMEBUFFER,null),ot=!1;else if(Vt.__webglFramebuffer===void 0)Zt.setupRenderTarget(C);else if(Vt.__hasExternalTextures)Zt.rebindTextures(C,Ut.get(C.texture).__webglTexture,Ut.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Kt=C.depthTexture;if(Vt.__boundDepthTexture!==Kt){if(Kt!==null&&Ut.has(Kt)&&(C.width!==Kt.image.width||C.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(C)}}let te=C.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Dt=!0);let ie=Ut.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ie[j])?Z=ie[j][st]:Z=ie[j],_t=!0):C.samples>0&&Zt.useMultisampledRTT(C)===!1?Z=Ut.get(C).__webglMultisampledFramebuffer:Array.isArray(ie)?Z=ie[st]:Z=ie,R.copy(C.viewport),N.copy(C.scissor),I=C.scissorTest}else R.copy(yt).multiplyScalar(V).floor(),N.copy(rt).multiplyScalar(V).floor(),I=Xt;if(st!==0&&(Z=Rm),Ct.bindFramebuffer(k.FRAMEBUFFER,Z)&&ot&&Ct.drawBuffers(C,Z),Ct.viewport(R),Ct.scissor(N),Ct.setScissorTest(I),_t){let Vt=Ut.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+j,Vt.__webglTexture,st)}else if(Dt){let Vt=j;for(let te=0;te<C.textures.length;te++){let ie=Ut.get(C.textures[te]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+te,ie.__webglTexture,st,Vt)}}else if(C!==null&&st!==0){let Vt=Ut.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Vt.__webglTexture,st)}_=-1},this.readRenderTargetPixels=function(C,j,st,ot,Z,_t,Dt,Gt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Ut.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(Vt=Vt[Dt]),Vt){Ct.bindFramebuffer(k.FRAMEBUFFER,Vt);try{let te=C.textures[Gt],ie=te.format,Kt=te.type;if(!zt.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=C.width-ot&&st>=0&&st<=C.height-Z&&(C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Gt),k.readPixels(j,st,ot,Z,Tt.convert(ie),Tt.convert(Kt),_t))}finally{let te=P!==null?Ut.get(P).__webglFramebuffer:null;Ct.bindFramebuffer(k.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(C,j,st,ot,Z,_t,Dt,Gt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=Ut.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(Vt=Vt[Dt]),Vt)if(j>=0&&j<=C.width-ot&&st>=0&&st<=C.height-Z){Ct.bindFramebuffer(k.FRAMEBUFFER,Vt);let te=C.textures[Gt],ie=te.format,Kt=te.type;if(!zt.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,pe),k.bufferData(k.PIXEL_PACK_BUFFER,_t.byteLength,k.STREAM_READ),C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Gt),k.readPixels(j,st,ot,Z,Tt.convert(ie),Tt.convert(Kt),0);let De=P!==null?Ut.get(P).__webglFramebuffer:null;Ct.bindFramebuffer(k.FRAMEBUFFER,De);let nn=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Fp(k,nn,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,pe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,_t),k.deleteBuffer(pe),k.deleteSync(nn),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,j=null,st=0){let ot=Math.pow(2,-st),Z=Math.floor(C.image.width*ot),_t=Math.floor(C.image.height*ot),Dt=j!==null?j.x:0,Gt=j!==null?j.y:0;Zt.setTexture2D(C,0),k.copyTexSubImage2D(k.TEXTURE_2D,st,0,0,Dt,Gt,Z,_t),Ct.unbindTexture()};let Cm=k.createFramebuffer(),Pm=k.createFramebuffer();this.copyTextureToTexture=function(C,j,st=null,ot=null,Z=0,_t=null){_t===null&&(Z!==0?(rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=Z,Z=0):_t=0);let Dt,Gt,Vt,te,ie,Kt,pe,De,nn,He=C.isCompressedTexture?C.mipmaps[_t]:C.image;if(st!==null)Dt=st.max.x-st.min.x,Gt=st.max.y-st.min.y,Vt=st.isBox3?st.max.z-st.min.z:1,te=st.min.x,ie=st.min.y,Kt=st.isBox3?st.min.z:0;else{let Si=Math.pow(2,-Z);Dt=Math.floor(He.width*Si),Gt=Math.floor(He.height*Si),C.isDataArrayTexture?Vt=He.depth:C.isData3DTexture?Vt=Math.floor(He.depth*Si):Vt=1,te=0,ie=0,Kt=0}ot!==null?(pe=ot.x,De=ot.y,nn=ot.z):(pe=0,De=0,nn=0);let Fe=Tt.convert(j.format),Jt=Tt.convert(j.type),Ke;j.isData3DTexture?(Zt.setTexture3D(j,0),Ke=k.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Zt.setTexture2DArray(j,0),Ke=k.TEXTURE_2D_ARRAY):(Zt.setTexture2D(j,0),Ke=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,j.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,j.unpackAlignment);let Te=k.getParameter(k.UNPACK_ROW_LENGTH),li=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Wo=k.getParameter(k.UNPACK_SKIP_PIXELS),ci=k.getParameter(k.UNPACK_SKIP_ROWS),Fr=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,He.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,He.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,te),k.pixelStorei(k.UNPACK_SKIP_ROWS,ie),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Kt);let Je=C.isDataArrayTexture||C.isData3DTexture,_i=j.isDataArrayTexture||j.isData3DTexture;if(C.isDepthTexture){let Si=Ut.get(C),qn=Ut.get(j),Kn=Ut.get(Si.__renderTarget),du=Ut.get(qn.__renderTarget);Ct.bindFramebuffer(k.READ_FRAMEBUFFER,Kn.__webglFramebuffer),Ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,du.__webglFramebuffer);for(let ho=0;ho<Vt;ho++)Je&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ut.get(C).__webglTexture,Z,Kt+ho),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ut.get(j).__webglTexture,_t,nn+ho)),k.blitFramebuffer(te,ie,Dt,Gt,pe,De,Dt,Gt,k.DEPTH_BUFFER_BIT,k.NEAREST);Ct.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Z!==0||C.isRenderTargetTexture||Ut.has(C)){let Si=Ut.get(C),qn=Ut.get(j);Ct.bindFramebuffer(k.READ_FRAMEBUFFER,Cm),Ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,Pm);for(let Kn=0;Kn<Vt;Kn++)Je?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Si.__webglTexture,Z,Kt+Kn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Si.__webglTexture,Z),_i?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qn.__webglTexture,_t,nn+Kn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,qn.__webglTexture,_t),Z!==0?k.blitFramebuffer(te,ie,Dt,Gt,pe,De,Dt,Gt,k.COLOR_BUFFER_BIT,k.NEAREST):_i?k.copyTexSubImage3D(Ke,_t,pe,De,nn+Kn,te,ie,Dt,Gt):k.copyTexSubImage2D(Ke,_t,pe,De,te,ie,Dt,Gt);Ct.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else _i?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(Ke,_t,pe,De,nn,Dt,Gt,Vt,Fe,Jt,He.data):j.isCompressedArrayTexture?k.compressedTexSubImage3D(Ke,_t,pe,De,nn,Dt,Gt,Vt,Fe,He.data):k.texSubImage3D(Ke,_t,pe,De,nn,Dt,Gt,Vt,Fe,Jt,He):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,_t,pe,De,Dt,Gt,Fe,Jt,He.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,_t,pe,De,He.width,He.height,Fe,He.data):k.texSubImage2D(k.TEXTURE_2D,_t,pe,De,Dt,Gt,Fe,Jt,He);k.pixelStorei(k.UNPACK_ROW_LENGTH,Te),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,li),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Wo),k.pixelStorei(k.UNPACK_SKIP_ROWS,ci),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Fr),_t===0&&j.generateMipmaps&&k.generateMipmap(Ke),Ct.unbindTexture()},this.initRenderTarget=function(C){Ut.get(C).__webglFramebuffer===void 0&&Zt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Zt.setTextureCube(C,0):C.isData3DTexture?Zt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Zt.setTexture2DArray(C,0):Zt.setTexture2D(C,0),Ct.unbindTexture()},this.resetState=function(){S=0,A=0,P=null,Ct.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Qs=class s{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new E);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new E);let n=this.elements,i=t.x,o=t.y,r=t.z;return e.x=n[0]*i+n[1]*o+n[2]*r,e.y=n[3]*i+n[4]*o+n[5]*r,e.z=n[6]*i+n[7]*o+n[8]*r,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new s);let n=this.elements,i=t.elements,o=e.elements,r=n[0],a=n[1],l=n[2],c=n[3],h=n[4],d=n[5],u=n[6],f=n[7],p=n[8],x=i[0],g=i[1],m=i[2],v=i[3],b=i[4],y=i[5],w=i[6],S=i[7],A=i[8];return o[0]=r*x+a*v+l*w,o[1]=r*g+a*b+l*S,o[2]=r*m+a*y+l*A,o[3]=c*x+h*v+d*w,o[4]=c*g+h*b+d*S,o[5]=c*m+h*y+d*A,o[6]=u*x+f*v+p*w,o[7]=u*g+f*b+p*S,o[8]=u*m+f*y+p*A,e}scale(t,e){e===void 0&&(e=new s);let n=this.elements,i=e.elements;for(let o=0;o!==3;o++)i[3*o+0]=t.x*n[3*o+0],i[3*o+1]=t.y*n[3*o+1],i[3*o+2]=t.z*n[3*o+2];return e}solve(t,e){e===void 0&&(e=new E);let n=3,i=4,o=[],r,a;for(r=0;r<n*i;r++)o.push(0);for(r=0;r<3;r++)for(a=0;a<3;a++)o[r+i*a]=this.elements[r+3*a];o[3]=t.x,o[7]=t.y,o[11]=t.z;let l=3,c=l,h,d=4,u;do{if(r=c-l,o[r+i*r]===0){for(a=r+1;a<c;a++)if(o[r+i*a]!==0){h=d;do u=d-h,o[u+i*r]+=o[u+i*a];while(--h);break}}if(o[r+i*r]!==0)for(a=r+1;a<c;a++){let f=o[r+i*a]/o[r+i*r];h=d;do u=d-h,o[u+i*a]=u<=r?0:o[u+i*a]-o[u+i*r]*f;while(--h)}}while(--l);if(e.z=o[2*i+3]/o[2*i+2],e.y=(o[1*i+3]-o[1*i+2]*e.z)/o[1*i+1],e.x=(o[0*i+3]-o[0*i+2]*e.z-o[0*i+1]*e.y)/o[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new s);let e=3,n=6,i=tb,o,r;for(o=0;o<3;o++)for(r=0;r<3;r++)i[o+n*r]=this.elements[o+3*r];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3,l=a,c,h=n,d;do{if(o=l-a,i[o+n*o]===0){for(r=o+1;r<l;r++)if(i[o+n*r]!==0){c=h;do d=h-c,i[d+n*o]+=i[d+n*r];while(--c);break}}if(i[o+n*o]!==0)for(r=o+1;r<l;r++){let u=i[o+n*r]/i[o+n*o];c=h;do d=h-c,i[d+n*r]=d<=o?0:i[d+n*r]-i[d+n*o]*u;while(--c)}}while(--a);o=2;do{r=o-1;do{let u=i[o+n*r]/i[o+n*o];c=n;do d=n-c,i[d+n*r]=i[d+n*r]-i[d+n*o]*u;while(--c)}while(r--)}while(--o);o=2;do{let u=1/i[o+n*o];c=n;do d=n-c,i[d+n*o]=i[d+n*o]*u;while(--c)}while(o--);o=2;do{r=2;do{if(d=i[e+r+n*o],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(o,r,d)}while(r--)}while(o--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,o=t.w,r=e+e,a=n+n,l=i+i,c=e*r,h=e*a,d=e*l,u=n*a,f=n*l,p=i*l,x=o*r,g=o*a,m=o*l,v=this.elements;return v[0]=1-(u+p),v[1]=h-m,v[2]=d+g,v[3]=h+m,v[4]=1-(c+p),v[5]=f-x,v[6]=d-g,v[7]=f+x,v[8]=1-(c+u),this}transpose(t){t===void 0&&(t=new s);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},tb=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],E=class s{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new s);let n=t.x,i=t.y,o=t.z,r=this.x,a=this.y,l=this.z;return e.x=a*o-l*i,e.y=l*n-r*o,e.z=r*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new s(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new s(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new Qs([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let o=1/i;this.x*=o,this.y*=o,this.z*=o}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,o=Math.sqrt(e*e+n*n+i*i);return o>0?(o=1/o,t.x=e*o,t.y=n*o,t.z=i*o):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z;return Math.sqrt((o-e)*(o-e)+(r-n)*(r-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z;return(o-e)*(o-e)+(r-n)*(r-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,o=this.z;return e.x=t*n,e.y=t*i,e.z=t*o,e}vmul(t,e){return e===void 0&&(e=new s),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new s),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=eb,o=1/n;i.set(this.x*o,this.y*o,this.z*o);let r=nb;Math.abs(i.x)<.9?(r.set(1,0,0),i.cross(r,t)):(r.set(0,1,0),i.cross(r,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,o=this.y,r=this.z;n.x=i+(t.x-i)*e,n.y=o+(t.y-o)*e,n.z=r+(t.z-r)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(p0),p0.almostEquals(t,e)}clone(){return new s(this.x,this.y,this.z)}};E.ZERO=new E(0,0,0);E.UNIT_X=new E(1,0,0);E.UNIT_Y=new E(0,1,0);E.UNIT_Z=new E(0,0,1);var eb=new E,nb=new E,p0=new E,gi=class s{constructor(t){t===void 0&&(t={}),this.lowerBound=new E,this.upperBound=new E,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let o=this.lowerBound,r=this.upperBound,a=n;o.copy(t[0]),a&&a.vmult(o,o),r.copy(o);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,m0),c=m0),c.x>r.x&&(r.x=c.x),c.x<o.x&&(o.x=c.x),c.y>r.y&&(r.y=c.y),c.y<o.y&&(o.y=c.y),c.z>r.z&&(r.z=c.z),c.z<o.z&&(o.z=c.z)}return e&&(e.vadd(o,o),e.vadd(r,r)),i&&(o.x-=i,o.y-=i,o.z-=i,r.x+=i,r.y+=i,r.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new s().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,o=t.upperBound,r=i.x<=n.x&&n.x<=o.x||e.x<=o.x&&o.x<=n.x,a=i.y<=n.y&&n.y<=o.y||e.y<=o.y&&o.y<=n.y,l=i.z<=n.z&&n.z<=o.z||e.z<=o.z&&o.z<=n.z;return r&&a&&l}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,o=t.upperBound;return e.x<=i.x&&n.x>=o.x&&e.y<=i.y&&n.y>=o.y&&e.z<=i.z&&n.z>=o.z}getCorners(t,e,n,i,o,r,a,l){let c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),o.set(h.x,c.y,h.z),r.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){let n=g0,i=n[0],o=n[1],r=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,o,r,a,l,c,h,d);for(let u=0;u!==8;u++){let f=n[u];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=g0,i=n[0],o=n[1],r=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,o,r,a,l,c,h,d);for(let u=0;u!==8;u++){let f=n[u];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,o=1/e.y,r=1/e.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*o,h=(this.upperBound.y-n.y)*o,d=(this.lowerBound.z-n.z)*r,u=(this.upperBound.z-n.z)*r,f=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(d,u)),p=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(d,u));return!(p<0||f>p)}},m0=new E,g0=[new E,new E,new E,new E,new E,new E,new E,new E],fh=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let o=i;i=n,n=o}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:o}=e;if(o>i){let r=o;o=i,i=r}this.matrix[(i*(i+1)>>1)+o-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},ph=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,o=n.length;i<o;i++)n[i].call(this,t)}return this}},Xn=class s{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new E),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=ib,i=sb;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,o=this.z,r=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+r*a+i*c-o*l,e.y=i*h+r*l+o*a-n*c,e.z=o*h+r*c+n*l-i*a,e.w=r*h-n*a-i*l-o*c,e}inverse(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,o=this.w;this.conjugate(t);let r=1/(e*e+n*n+i*i+o*o);return t.x*=r,t.y*=r,t.z*=r,t.w*=r,t}conjugate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new E);let n=t.x,i=t.y,o=t.z,r=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*o-l*i,d=c*i+l*n-r*o,u=c*o+r*i-a*n,f=-r*n-a*i-l*o;return e.x=h*c+f*-r+d*-l-u*-a,e.y=d*c+f*-a+u*-r-h*-l,e.z=u*c+f*-l+h*-a-d*-r,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,o,r=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":let h=r*a+l*c;if(h>.499&&(n=2*Math.atan2(r,c),i=Math.PI/2,o=0),h<-.499&&(n=-2*Math.atan2(r,c),i=-Math.PI/2,o=0),n===void 0){let d=r*r,u=a*a,f=l*l;n=Math.atan2(2*a*c-2*r*l,1-2*u-2*f),i=Math.asin(2*h),o=Math.atan2(2*r*c-2*a*l,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=o}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let o=Math.cos(t/2),r=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*r*a+o*c*h,this.y=o*c*a-l*r*h,this.z=o*r*h+l*c*a,this.w=o*r*a-l*c*h):i==="YXZ"?(this.x=l*r*a+o*c*h,this.y=o*c*a-l*r*h,this.z=o*r*h-l*c*a,this.w=o*r*a+l*c*h):i==="ZXY"?(this.x=l*r*a-o*c*h,this.y=o*c*a+l*r*h,this.z=o*r*h+l*c*a,this.w=o*r*a-l*c*h):i==="ZYX"?(this.x=l*r*a-o*c*h,this.y=o*c*a+l*r*h,this.z=o*r*h-l*c*a,this.w=o*r*a+l*c*h):i==="YZX"?(this.x=l*r*a+o*c*h,this.y=o*c*a+l*r*h,this.z=o*r*h-l*c*a,this.w=o*r*a-l*c*h):i==="XZY"&&(this.x=l*r*a-o*c*h,this.y=o*c*a-l*r*h,this.z=o*r*h+l*c*a,this.w=o*r*a+l*c*h),this}clone(){return new s(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new s);let i=this.x,o=this.y,r=this.z,a=this.w,l=t.x,c=t.y,h=t.z,d=t.w,u,f,p,x,g;return f=i*l+o*c+r*h+a*d,f<0&&(f=-f,l=-l,c=-c,h=-h,d=-d),1-f>1e-6?(u=Math.acos(f),p=Math.sin(u),x=Math.sin((1-e)*u)/p,g=Math.sin(e*u)/p):(x=1-e,g=e),n.x=x*i+g*l,n.y=x*o+g*c,n.z=x*r+g*h,n.w=x*a+g*d,n}integrate(t,e,n,i){i===void 0&&(i=new s);let o=t.x*n.x,r=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,h=this.z,d=this.w,u=e*.5;return i.x+=u*(o*d+r*h-a*c),i.y+=u*(r*d+a*l-o*h),i.z+=u*(a*d+o*c-r*l),i.w+=u*(-o*l-r*c-a*h),i}},ib=new E,sb=new E,ob={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},kt=class s{constructor(t){t===void 0&&(t={}),this.id=s.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};kt.idCounter=0;kt.types=ob;var Ie=class s{constructor(t){t===void 0&&(t={}),this.position=new E,this.quaternion=new Xn,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return s.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return s.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new E),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new E),n.vsub(t,i),e.conjugate(x0),x0.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new E),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new E),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new E),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},x0=new Xn,mh=class s extends kt{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:o,boundingSphereRadius:r}=t;super({type:kt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),r?this.boundingSphereRadius=r:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=o?o.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new E;for(let o=0;o!==t.length;o++){let r=t[o],a=r.length;for(let l=0;l!==a;l++){let c=(l+1)%a;e[r[l]].vsub(e[r[c]],i),i.normalize();let h=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new E;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],o=this.vertices[n[1]],r=this.vertices[n[2]];s.computeNormal(i,o,r,e)}static computeNormal(t,e,n,i){let o=new E,r=new E;e.vsub(t,r),n.vsub(e,o),o.cross(r,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,o,r,a,l,c){let h=new E,d=-1,u=-Number.MAX_VALUE;for(let p=0;p<n.faces.length;p++){h.copy(n.faceNormals[p]),o.vmult(h,h);let x=h.dot(r);x>u&&(u=x,d=p)}let f=[];for(let p=0;p<n.faces[d].length;p++){let x=n.vertices[n.faces[d][p]],g=new E;g.copy(x),o.vmult(g,g),i.vadd(g,g),f.push(g)}d>=0&&this.clipFaceAgainstHull(r,t,e,f,a,l,c)}findSeparatingAxis(t,e,n,i,o,r,a,l){let c=new E,h=new E,d=new E,u=new E,f=new E,p=new E,x=Number.MAX_VALUE,g=this;if(g.uniqueAxes)for(let m=0;m!==g.uniqueAxes.length;m++){n.vmult(g.uniqueAxes[m],c);let v=g.testSepAxis(c,t,e,n,i,o);if(v===!1)return!1;v<x&&(x=v,r.copy(c))}else{let m=a?a.length:g.faces.length;for(let v=0;v<m;v++){let b=a?a[v]:v;c.copy(g.faceNormals[b]),n.vmult(c,c);let y=g.testSepAxis(c,t,e,n,i,o);if(y===!1)return!1;y<x&&(x=y,r.copy(c))}}if(t.uniqueAxes)for(let m=0;m!==t.uniqueAxes.length;m++){o.vmult(t.uniqueAxes[m],h);let v=g.testSepAxis(h,t,e,n,i,o);if(v===!1)return!1;v<x&&(x=v,r.copy(h))}else{let m=l?l.length:t.faces.length;for(let v=0;v<m;v++){let b=l?l[v]:v;h.copy(t.faceNormals[b]),o.vmult(h,h);let y=g.testSepAxis(h,t,e,n,i,o);if(y===!1)return!1;y<x&&(x=y,r.copy(h))}}for(let m=0;m!==g.uniqueEdges.length;m++){n.vmult(g.uniqueEdges[m],u);for(let v=0;v!==t.uniqueEdges.length;v++)if(o.vmult(t.uniqueEdges[v],f),u.cross(f,p),!p.almostZero()){p.normalize();let b=g.testSepAxis(p,t,e,n,i,o);if(b===!1)return!1;b<x&&(x=b,r.copy(p))}}return i.vsub(e,d),d.dot(r)>0&&r.negate(r),!0}testSepAxis(t,e,n,i,o,r){let a=this;s.project(a,t,n,i,Nd),s.project(e,t,o,r,Ld);let l=Nd[0],c=Nd[1],h=Ld[0],d=Ld[1];if(l<d||h<c)return!1;let u=l-d,f=h-c;return u<f?u:f}calculateLocalInertia(t,e){let n=new E,i=new E;this.computeLocalAABB(i,n);let o=n.x-i.x,r=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*r*2*r+2*a*2*a),e.y=1/12*t*(2*o*2*o+2*a*2*a),e.z=1/12*t*(2*r*2*r+2*o*2*o)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,o,r,a){let l=new E,c=new E,h=new E,d=new E,u=new E,f=new E,p=new E,x=new E,g=this,m=[],v=i,b=m,y=-1,w=Number.MAX_VALUE;for(let M=0;M<g.faces.length;M++){l.copy(g.faceNormals[M]),n.vmult(l,l);let R=l.dot(t);R<w&&(w=R,y=M)}if(y<0)return;let S=g.faces[y];S.connectedFaces=[];for(let M=0;M<g.faces.length;M++)for(let R=0;R<g.faces[M].length;R++)S.indexOf(g.faces[M][R])!==-1&&M!==y&&S.connectedFaces.indexOf(M)===-1&&S.connectedFaces.push(M);let A=S.length;for(let M=0;M<A;M++){let R=g.vertices[S[M]],N=g.vertices[S[(M+1)%A]];R.vsub(N,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),d.copy(this.faceNormals[y]),n.vmult(d,d),e.vadd(d,d),h.cross(d,u),u.negate(u),f.copy(R),n.vmult(f,f),e.vadd(f,f);let I=S.connectedFaces[M];p.copy(this.faceNormals[I]);let U=this.getPlaneConstantOfFace(I);x.copy(p),n.vmult(x,x);let z=U-x.dot(e);for(this.clipFaceAgainstPlane(v,b,x,z);v.length;)v.shift();for(;b.length;)v.push(b.shift())}p.copy(this.faceNormals[y]);let P=this.getPlaneConstantOfFace(y);x.copy(p),n.vmult(x,x);let _=P-x.dot(e);for(let M=0;M<v.length;M++){let R=x.dot(v[M])+_;if(R<=o&&(console.log(`clamped: depth=${R} to minDist=${o}`),R=o),R<=r){let N=v[M];if(R<=1e-6){let I={point:N,normal:x,depth:R};a.push(I)}}}}clipFaceAgainstPlane(t,e,n,i){let o,r,a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];o=n.dot(l)+i;for(let h=0;h<a;h++){if(c=t[h],r=n.dot(c)+i,o<0)if(r<0){let d=new E;d.copy(c),e.push(d)}else{let d=new E;l.lerp(c,o/(o-r),d),e.push(d)}else if(r<0){let d=new E;l.lerp(c,o/(o-r),d),e.push(d),e.push(c)}l=c,o=r}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new E);let n=this.vertices,i=this.worldVertices;for(let o=0;o!==this.vertices.length;o++)e.vmult(n[o],i[o]),t.vadd(i[o],i[o]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let o=n[i];o.x<t.x?t.x=o.x:o.x>e.x&&(e.x=o.x),o.y<t.y?t.y=o.y:o.y>e.y&&(e.y=o.y),o.z<t.z?t.z=o.z:o.z>e.z&&(e.z=o.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new E);let n=this.faceNormals,i=this.worldFaceNormals;for(let o=0;o!==e;o++)t.vmult(n[o],i[o]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let o=this.vertices,r,a,l,c,h,d,u=new E;for(let f=0;f<o.length;f++){u.copy(o[f]),e.vmult(u,u),t.vadd(u,u);let p=u;(r===void 0||p.x<r)&&(r=p.x),(c===void 0||p.x>c)&&(c=p.x),(a===void 0||p.y<a)&&(a=p.y),(h===void 0||p.y>h)&&(h=p.y),(l===void 0||p.z<l)&&(l=p.z),(d===void 0||p.z>d)&&(d=p.z)}n.set(r,a,l),i.set(c,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new E);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let o=0;o<n;o++){let r=i[o];e.vmult(r,r)}for(let o=0;o<this.faceNormals.length;o++){let r=this.faceNormals[o];e.vmult(r,r)}}if(t)for(let o=0;o<n;o++){let r=i[o];r.vadd(t,r)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,o=null,r=new E;this.getAveragePointLocal(r);for(let a=0;a<this.faces.length;a++){let l=i[a],c=e[n[a][0]],h=new E;t.vsub(c,h);let d=l.dot(h),u=new E;r.vsub(c,u);let f=l.dot(u);if(d<0&&f>0||d>0&&f<0)return!1}return o?1:-1}static project(t,e,n,i,o){let r=t.vertices.length,a=ab,l=0,c=0,h=lb,d=t.vertices;h.setZero(),Ie.vectorToLocalFrame(n,i,e,a),Ie.pointToLocalFrame(n,i,h,h);let u=h.dot(a);c=l=d[0].dot(a);for(let f=1;f<r;f++){let p=d[f].dot(a);p>l&&(l=p),p<c&&(c=p)}if(c-=u,l-=u,c>l){let f=c;c=l,l=f}o[0]=l,o[1]=c}},Nd=[],Ld=[],rb=new E,ab=new E,lb=new E,pn=class s extends kt{constructor(t){super({type:kt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=E,o=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],r=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new mh({vertices:o,faces:r,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new E),s.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let o=0;o!==n.length;o++)e.vmult(n[o],n[o]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,o=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let r=0;r<o.length;r++)Js.set(o[r][0],o[r][1],o[r][2]),e.vmult(Js,Js),t.vadd(Js,Js),n(Js.x,Js.y,Js.z)}calculateWorldAABB(t,e,n,i){let o=this.halfExtents;$i[0].set(o.x,o.y,o.z),$i[1].set(-o.x,o.y,o.z),$i[2].set(-o.x,-o.y,o.z),$i[3].set(-o.x,-o.y,-o.z),$i[4].set(o.x,-o.y,-o.z),$i[5].set(o.x,o.y,-o.z),$i[6].set(-o.x,o.y,-o.z),$i[7].set(o.x,-o.y,o.z);let r=$i[0];e.vmult(r,r),t.vadd(r,r),i.copy(r),n.copy(r);for(let a=1;a<8;a++){let l=$i[a];e.vmult(l,l),t.vadd(l,l);let c=l.x,h=l.y,d=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),d>i.z&&(i.z=d),c<n.x&&(n.x=c),h<n.y&&(n.y=h),d<n.z&&(n.z=d)}}},Js=new E,$i=[new E,new E,new E,new E,new E,new E,new E,new E],Yd={DYNAMIC:1,STATIC:2,KINEMATIC:4},jd={AWAKE:0,SLEEPY:1,SLEEPING:2},qt=class s extends ph{constructor(t){t===void 0&&(t={}),super(),this.id=s.idCounter++,this.index=-1,this.world=null,this.vlambda=new E,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new E,this.previousPosition=new E,this.interpolatedPosition=new E,this.initPosition=new E,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new E,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new E,this.force=new E;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?s.STATIC:s.DYNAMIC,typeof t.type==typeof s.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=s.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new E,this.quaternion=new Xn,this.initQuaternion=new Xn,this.previousQuaternion=new Xn,this.interpolatedQuaternion=new Xn,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new E,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new E,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new E,this.invInertia=new E,this.invInertiaWorld=new Qs,this.invMassSolve=0,this.invInertiaSolve=new E,this.invInertiaWorldSolve=new Qs,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new E(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new E(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new gi,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new E,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=s.AWAKE,this.wakeUpAfterNarrowphase=!1,t===s.SLEEPING&&this.dispatchEvent(s.wakeupEvent)}sleep(){this.sleepState=s.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===s.AWAKE&&n<i?(this.sleepState=s.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(s.sleepyEvent)):e===s.SLEEPY&&n>i?this.wakeUp():e===s.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(s.sleepEvent))}}updateSolveMassProperties(){this.sleepState===s.SLEEPING||this.type===s.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new E),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new E),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new E),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new E),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new E,o=new Xn;return e&&i.copy(e),n&&o.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(o),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let o=0;o!==n;o++){let r=t[o];r.updateBoundingSphereRadius();let a=e[o].length(),l=r.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,o=cb,r=hb,a=this.quaternion,l=this.aabb,c=ub;for(let h=0;h!==i;h++){let d=t[h];a.vmult(e[h],o),o.vadd(this.position,o),a.mult(n[h],r),d.calculateWorldAABB(o,r,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=db,i=fb;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new E),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=mb;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new E),this.type!==s.DYNAMIC)return;let n=gb,i=xb;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===s.DYNAMIC&&(this.sleepState===s.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new E),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=e,i=vb;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let o=yb;n.cross(t,o),this.invInertiaWorld.vmult(o,o),this.angularVelocity.vadd(o,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new E),this.type!==s.DYNAMIC)return;let n=bb,i=Mb;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=wb;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),pn.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new E;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===s.DYNAMIC||this.type===s.KINEMATIC)||this.sleepState===s.SLEEPING)return;let i=this.velocity,o=this.angularVelocity,r=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,f=h*t;i.x+=a.x*f*u.x,i.y+=a.y*f*u.y,i.z+=a.z*f*u.z;let p=d.elements,x=this.angularFactor,g=l.x*x.x,m=l.y*x.y,v=l.z*x.z;o.x+=t*(p[0]*g+p[1]*m+p[2]*v),o.y+=t*(p[3]*g+p[4]*m+p[5]*v),o.z+=t*(p[6]*g+p[7]*m+p[8]*v),r.x+=i.x*t,r.y+=i.y*t,r.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};qt.idCounter=0;qt.COLLIDE_EVENT_NAME="collide";qt.DYNAMIC=Yd.DYNAMIC;qt.STATIC=Yd.STATIC;qt.KINEMATIC=Yd.KINEMATIC;qt.AWAKE=jd.AWAKE;qt.SLEEPY=jd.SLEEPY;qt.SLEEPING=jd.SLEEPING;qt.wakeupEvent={type:"wakeup"};qt.sleepyEvent={type:"sleepy"};qt.sleepEvent={type:"sleep"};var cb=new E,hb=new Xn,ub=new gi,db=new Qs,fb=new Qs,pb=new Qs,mb=new E,gb=new E,xb=new E,vb=new E,yb=new E,bb=new E,Mb=new E,wb=new E,gh=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&qt.STATIC)!==0||t.sleepState===qt.SLEEPING)&&((e.type&qt.STATIC)!==0||e.sleepState===qt.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let o=_b;e.position.vsub(t.position,o);let r=(t.boundingRadius+e.boundingRadius)**2;o.lengthSquared()<r&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=Sb,i=Eb,o=Tb,r=t.length;for(let a=0;a!==r;a++)i[a]=t[a],o[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==r;a++){let l=i[a].id,c=o[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(o[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new E;t.position.vsub(e.position,n);let i=t.shapes[0],o=e.shapes[0];return Math.pow(i.boundingSphereRadius+o.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},_b=new E;new E;new Xn;new E;var Sb={keys:[]},Eb=[],Tb=[];new E;var fT=new E;new E;var Ud=class extends gh{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,o=i.length,r,a;for(let l=0;l!==o;l++)for(let c=0;c!==l;c++)r=i[l],a=i[c],this.needBroadphaseCollision(r,a)&&this.intersectionTest(r,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let o=t.bodies[i];o.aabbNeedsUpdate&&o.updateAABB(),o.aabb.overlaps(e)&&n.push(o)}return n}},Ts=class{constructor(){this.rayFromWorld=new E,this.rayToWorld=new E,this.hitNormalWorld=new E,this.hitPointWorld=new E,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,o,r,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=o,this.body=r,this.distance=a}},C0,P0,I0,N0,L0,D0,z0,Zd={CLOSEST:1,ANY:2,ALL:4};C0=kt.types.SPHERE;P0=kt.types.PLANE;I0=kt.types.BOX;N0=kt.types.CYLINDER;L0=kt.types.CONVEXPOLYHEDRON;D0=kt.types.HEIGHTFIELD;z0=kt.types.TRIMESH;var Ci=class s{get[C0](){return this._intersectSphere}get[P0](){return this._intersectPlane}get[I0](){return this._intersectBox}get[N0](){return this._intersectConvex}get[L0](){return this._intersectConvex}get[D0](){return this._intersectHeightfield}get[z0](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new E),e===void 0&&(e=new E),this.from=t.clone(),this.to=e.clone(),this.direction=new E,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=s.ANY,this.result=new Ts,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||s.ANY,this.result=e.result||new Ts,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(v0),Dd.length=0,t.broadphase.aabbQuery(t,v0,Dd),this.intersectBodies(Dd),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=Ab,o=Rb;for(let r=0,a=t.shapes.length;r<a;r++){let l=t.shapes[r];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[r],o),t.quaternion.vmult(t.shapeOffsets[r],i),i.vadd(t.position,i),this.intersectShape(l,o,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let o=this.from;if(Wb(o,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,o){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,o)}_intersectPlane(t,e,n,i,o){let r=this.from,a=this.to,l=this.direction,c=new E(0,0,1);e.vmult(c,c);let h=new E;r.vsub(n,h);let d=h.dot(c);a.vsub(n,h);let u=h.dot(c);if(d*u>0||r.distanceTo(a)<d)return;let f=c.dot(l);if(Math.abs(f)<this.precision)return;let p=new E,x=new E,g=new E;r.vsub(n,p);let m=-c.dot(p)/f;l.scale(m,x),r.vadd(x,g),this.reportIntersection(c,g,o,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,o=this.from;e.x=Math.min(i.x,o.x),e.y=Math.min(i.y,o.y),e.z=Math.min(i.z,o.z),n.x=Math.max(i.x,o.x),n.y=Math.max(i.y,o.y),n.z=Math.max(i.z,o.z)}_intersectHeightfield(t,e,n,i,o){t.data,t.elementSize;let r=Cb;r.from.copy(this.from),r.to.copy(this.to),Ie.pointToLocalFrame(n,e,r.from,r.from),Ie.pointToLocalFrame(n,e,r.to,r.to),r.updateDirection();let a=Pb,l,c,h,d;l=c=0,h=d=t.data.length-1;let u=new gi;r.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),d=Math.min(d,a[1]+1);for(let f=l;f<h;f++)for(let p=c;p<d;p++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,p,u),!!u.overlapsRay(r)){if(t.getConvexTrianglePillar(f,p,!1),Ie.pointToWorldFrame(n,e,t.pillarOffset,lh),this._intersectConvex(t.pillarConvex,e,lh,i,o,y0),this.result.shouldStop)return;t.getConvexTrianglePillar(f,p,!0),Ie.pointToWorldFrame(n,e,t.pillarOffset,lh),this._intersectConvex(t.pillarConvex,e,lh,i,o,y0)}}}_intersectSphere(t,e,n,i,o){let r=this.from,a=this.to,l=t.radius,c=(a.x-r.x)**2+(a.y-r.y)**2+(a.z-r.z)**2,h=2*((a.x-r.x)*(r.x-n.x)+(a.y-r.y)*(r.y-n.y)+(a.z-r.z)*(r.z-n.z)),d=(r.x-n.x)**2+(r.y-n.y)**2+(r.z-n.z)**2-l**2,u=h**2-4*c*d,f=Ib,p=Nb;if(!(u<0))if(u===0)r.lerp(a,u,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,o,i,-1);else{let x=(-h-Math.sqrt(u))/(2*c),g=(-h+Math.sqrt(u))/(2*c);if(x>=0&&x<=1&&(r.lerp(a,x,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,o,i,-1)),this.result.shouldStop)return;g>=0&&g<=1&&(r.lerp(a,g,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,o,i,-1))}}_intersectConvex(t,e,n,i,o,r){let a=Lb,l=b0,c=r&&r.faceList||null,h=t.faces,d=t.vertices,u=t.faceNormals,f=this.direction,p=this.from,x=this.to,g=p.distanceTo(x),m=c?c.length:h.length,v=this.result;for(let b=0;!v.shouldStop&&b<m;b++){let y=c?c[b]:b,w=h[y],S=u[y],A=e,P=n;l.copy(d[w[0]]),A.vmult(l,l),l.vadd(P,l),l.vsub(p,l),A.vmult(S,a);let _=f.dot(a);if(Math.abs(_)<this.precision)continue;let M=a.dot(l)/_;if(!(M<0)){f.scale(M,$n),$n.vadd(p,$n),Hi.copy(d[w[0]]),A.vmult(Hi,Hi),P.vadd(Hi,Hi);for(let R=1;!v.shouldStop&&R<w.length-1;R++){ts.copy(d[w[R]]),es.copy(d[w[R+1]]),A.vmult(ts,ts),A.vmult(es,es),P.vadd(ts,ts),P.vadd(es,es);let N=$n.distanceTo(p);!(s.pointInTriangle($n,Hi,ts,es)||s.pointInTriangle($n,ts,Hi,es))||N>g||this.reportIntersection(a,$n,o,i,y)}}}}_intersectTrimesh(t,e,n,i,o,r){let a=Bb,l=Vb,c=Gb,h=b0,d=Fb,u=Ub,f=Ob,p=Hb,x=kb,g=t.indices;t.vertices;let m=this.from,v=this.to,b=this.direction;c.position.copy(n),c.quaternion.copy(e),Ie.vectorToLocalFrame(n,e,b,d),Ie.pointToLocalFrame(n,e,m,u),Ie.pointToLocalFrame(n,e,v,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,f.vsub(u,d),d.normalize();let y=u.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let w=0,S=l.length;!this.result.shouldStop&&w!==S;w++){let A=l[w];t.getNormal(A,a),t.getVertex(g[A*3],Hi),Hi.vsub(u,h);let P=d.dot(a),_=a.dot(h)/P;if(_<0)continue;d.scale(_,$n),$n.vadd(u,$n),t.getVertex(g[A*3+1],ts),t.getVertex(g[A*3+2],es);let M=$n.distanceSquared(u);!(s.pointInTriangle($n,ts,Hi,es)||s.pointInTriangle($n,Hi,ts,es))||M>y||(Ie.vectorToWorldFrame(e,a,x),Ie.pointToWorldFrame(n,e,$n,p),this.reportIntersection(x,p,o,i,A))}l.length=0}reportIntersection(t,e,n,i,o){let r=this.from,a=this.to,l=r.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof o<"u"?o:-1,this.mode){case s.ALL:this.hasHit=!0,c.set(r,a,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case s.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(r,a,t,e,n,i,l));break;case s.ANY:this.hasHit=!0,c.hasHit=!0,c.set(r,a,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,Fo),n.vsub(e,Ia),t.vsub(e,zd);let o=Fo.dot(Fo),r=Fo.dot(Ia),a=Fo.dot(zd),l=Ia.dot(Ia),c=Ia.dot(zd),h,d;return(h=l*a-r*c)>=0&&(d=o*c-r*a)>=0&&h+d<o*l-r*r}};Ci.CLOSEST=Zd.CLOSEST;Ci.ANY=Zd.ANY;Ci.ALL=Zd.ALL;var v0=new gi,Dd=[],Ia=new E,zd=new E,Ab=new E,Rb=new Xn,$n=new E,Hi=new E,ts=new E,es=new E;new E;new Ts;var y0={faceList:[0]},lh=new E,Cb=new Ci,Pb=[],Ib=new E,Nb=new E,Lb=new E,Db=new E,zb=new E,b0=new E,Bb=new E,Fb=new E,Ub=new E,Ob=new E,kb=new E,Hb=new E;new gi;var Vb=[],Gb=new Ie,Fo=new E,ch=new E;function Wb(s,t,e){e.vsub(s,Fo);let n=Fo.dot(t);return t.scale(n,ch),ch.vadd(s,ch),e.distanceTo(ch)}var xh=class s extends gh{static checkBounds(t,e,n){let i,o;n===0?(i=t.position.x,o=e.position.x):n===1?(i=t.position.y,o=e.position.y):n===2&&(i=t.position.z,o=e.position.z);let r=t.boundingRadius,a=e.boundingRadius,l=i+r;return o-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],o;for(o=e-1;o>=0&&!(t[o].aabb.lowerBound.x<=i.aabb.lowerBound.x);o--)t[o+1]=t[o];t[o+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],o;for(o=e-1;o>=0&&!(t[o].aabb.lowerBound.y<=i.aabb.lowerBound.y);o--)t[o+1]=t[o];t[o+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],o;for(o=e-1;o>=0&&!(t[o].aabb.lowerBound.z<=i.aabb.lowerBound.z);o--)t[o+1]=t[o];t[o+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let i=this.axisList,o=i.length,r=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==o;a++){let c=i[a];for(l=a+1;l<o;l++){let h=i[l];if(this.needBroadphaseCollision(c,h)){if(!s.checkBounds(c,h,r))break;this.intersectionTest(c,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){let o=t[i];o.aabbNeedsUpdate&&o.updateAABB()}e===0?s.insertionSortX(t):e===1?s.insertionSortY(t):e===2&&s.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,o=0,r=0,a=this.axisList,l=a.length,c=1/l;for(let f=0;f!==l;f++){let p=a[f],x=p.position.x;t+=x,e+=x*x;let g=p.position.y;n+=g,i+=g*g;let m=p.position.z;o+=m,r+=m*m}let h=e-t*t*c,d=i-n*n*c,u=r-o*o*c;h>d?h>u?this.axisIndex=0:this.axisIndex=2:d>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,o="x";i===1&&(o="y"),i===2&&(o="z");let r=this.axisList;e.lowerBound[o],e.upperBound[o];for(let a=0;a<r.length;a++){let l=r[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}},vh=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},Od=class s{constructor(t,e,n){n===void 0&&(n={}),n=vh.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=s.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};Od.idCounter=0;var yh=class{constructor(){this.spatial=new E,this.rotational=new E}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},za=class s{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=s.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new yh,this.jacobianElementB=new yh,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,o=t,r=n;this.a=4/(r*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(r*r*o*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),o=this.computeGq(),r=this.computeGiMf();return-o*t-i*e-r*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,o=n.position,r=i.position;return t.spatial.dot(o)+e.spatial.dot(r)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,o=n.velocity,r=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(o,a)+e.multiplyVectors(r,l)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,o=n.vlambda,r=i.vlambda,a=n.wlambda,l=i.wlambda;return t.multiplyVectors(o,a)+e.multiplyVectors(r,l)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,o=n.force,r=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return o.scale(c,M0),a.scale(h,w0),n.invInertiaWorldSolve.vmult(r,_0),i.invInertiaWorldSolve.vmult(l,S0),t.multiplyVectors(M0,_0)+e.multiplyVectors(w0,S0)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,o=n.invMassSolve,r=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve,c=o+r;return a.vmult(t.rotational,hh),c+=hh.dot(t.rotational),l.vmult(e.rotational,hh),c+=hh.dot(e.rotational),c}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,o=this.bj,r=qb;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),o.vlambda.addScaledVector(o.invMassSolve*t,n.spatial,o.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,r),i.wlambda.addScaledVector(t,r,i.wlambda),o.invInertiaWorldSolve.vmult(n.rotational,r),o.wlambda.addScaledVector(t,r,o.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};za.idCounter=0;var M0=new E,w0=new E,_0=new E,S0=new E,hh=new E,qb=new E,kd=class extends za{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new E,this.rj=new E,this.ni=new E}computeB(t){let e=this.a,n=this.b,i=this.bi,o=this.bj,r=this.ri,a=this.rj,l=Xb,c=Yb,h=i.velocity,d=i.angularVelocity;i.force,i.torque;let u=o.velocity,f=o.angularVelocity;o.force,o.torque;let p=jb,x=this.jacobianElementA,g=this.jacobianElementB,m=this.ni;r.cross(m,l),a.cross(m,c),m.negate(x.spatial),l.negate(x.rotational),g.spatial.copy(m),g.rotational.copy(c),p.copy(o.position),p.vadd(a,p),p.vsub(i.position,p),p.vsub(r,p);let v=m.dot(p),b=this.restitution+1,y=b*u.dot(m)-b*h.dot(m)+f.dot(c)-d.dot(l),w=this.computeGiMf();return-v*e-y*n-t*w}getImpactVelocityAlongNormal(){let t=Zb,e=Kb,n=Jb,i=Qb,o=$b;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,o),this.ni.dot(o)}},Xb=new E,Yb=new E,jb=new E,Zb=new E,Kb=new E,Jb=new E,Qb=new E,$b=new E;var pT=new E,mT=new E;var gT=new E,xT=new E;new E;new E;var vT=new E,yT=new E;var bT=new E,MT=new E,bh=class extends za{constructor(t,e,n){super(t,e,-n,n),this.ri=new E,this.rj=new E,this.t=new E}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,o=tM,r=eM,a=this.t;n.cross(a,o),i.cross(a,r);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),o.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(r);let h=this.computeGW(),d=this.computeGiMf();return-h*e-t*d}},tM=new E,eM=new E,br=class s{constructor(t,e,n){n=vh.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=s.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};br.idCounter=0;var ns=class s{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=s.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};ns.idCounter=0;var wT=new E,_T=new E,ST=new E,ET=new E,TT=new E,AT=new E,RT=new E,CT=new E,PT=new E,IT=new E,NT=new E;var LT=new E,DT=new E;new E;new E;new E;var zT=new E,BT=new E,FT=new E;new Ci;new E;var UT=new E,OT=new E,kT=[new E(1,0,0),new E(0,1,0),new E(0,0,1)],HT=new E;var VT=new E,GT=new E,WT=new E;var qT=new E,XT=new E,YT=new E,jT=new E;var ZT=new E,KT=new E,JT=new E;var $s=class extends kt{constructor(t){if(super({type:kt.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new E);let n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,i){let o=this.radius,r=["x","y","z"];for(let a=0;a<r.length;a++){let l=r[a];n[l]=t[l]-o,i[l]=t[l]+o}}};var QT=new E,$T=new E;var t2=new E,e2=new E,n2=new E,i2=new E,s2=new E,o2=new E,r2=new E,Mr=class extends mh{constructor(t,e,n,i){if(t===void 0&&(t=1),e===void 0&&(e=1),n===void 0&&(n=1),i===void 0&&(i=8),t<0)throw new Error("The cylinder radiusTop cannot be negative.");if(e<0)throw new Error("The cylinder radiusBottom cannot be negative.");let o=i,r=[],a=[],l=[],c=[],h=[],d=Math.cos,u=Math.sin;r.push(new E(-e*u(0),-n*.5,e*d(0))),c.push(0),r.push(new E(-t*u(0),n*.5,t*d(0))),h.push(1);for(let p=0;p<o;p++){let x=2*Math.PI/o*(p+1),g=2*Math.PI/o*(p+.5);p<o-1?(r.push(new E(-e*u(x),-n*.5,e*d(x))),c.push(2*p+2),r.push(new E(-t*u(x),n*.5,t*d(x))),h.push(2*p+3),l.push([2*p,2*p+1,2*p+3,2*p+2])):l.push([2*p,2*p+1,1,0]),(o%2===1||p<o/2)&&a.push(new E(-u(g),0,d(g)))}l.push(c),a.push(new E(0,1,0));let f=[];for(let p=0;p<h.length;p++)f.push(h[h.length-p-1]);l.push(f),super({vertices:r,faces:l,axes:a}),this.type=kt.types.CYLINDER,this.radiusTop=t,this.radiusBottom=e,this.height=n,this.numSegments=i}};var Mh=class extends kt{constructor(){super({type:kt.types.PLANE}),this.worldNormal=new E,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new E),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){Ms.set(0,0,1),e.vmult(Ms,Ms);let o=Number.MAX_VALUE;n.set(-o,-o,-o),i.set(o,o,o),Ms.x===1?i.x=t.x:Ms.x===-1&&(n.x=t.x),Ms.y===1?i.y=t.y:Ms.y===-1&&(n.y=t.y),Ms.z===1?i.z=t.z:Ms.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},Ms=new E;var a2=new E,l2=new E,c2=new E,h2=new E,u2=new E,d2=new E,f2=new E,p2=new E,m2=new E;var g2=new E,x2=new gi;var v2=new E,y2=new gi,b2=new E,M2=new E,w2=new E,_2=new E,S2=new E,E2=new E,T2=new E,A2=new gi,R2=new E,C2=new Ie,P2=new gi,Hd=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},Vd=class extends Hd{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,o=this.tolerance*this.tolerance,r=this.equations,a=r.length,l=e.bodies,c=l.length,h=t,d,u,f,p,x,g;if(a!==0)for(let y=0;y!==c;y++)l[y].updateSolveMassProperties();let m=iM,v=sM,b=nM;m.length=a,v.length=a,b.length=a;for(let y=0;y!==a;y++){let w=r[y];b[y]=0,v[y]=w.computeB(h),m[y]=1/w.computeC()}if(a!==0){for(let S=0;S!==c;S++){let A=l[S],P=A.vlambda,_=A.wlambda;P.set(0,0,0),_.set(0,0,0)}for(n=0;n!==i;n++){p=0;for(let S=0;S!==a;S++){let A=r[S];d=v[S],u=m[S],g=b[S],x=A.computeGWlambda(),f=u*(d-x-A.eps*g),g+f<A.minForce?f=A.minForce-g:g+f>A.maxForce&&(f=A.maxForce-g),b[S]+=f,p+=f>0?f:-f,A.addToWlambda(f)}if(p*p<o)break}for(let S=0;S!==c;S++){let A=l[S],P=A.velocity,_=A.angularVelocity;A.vlambda.vmul(A.linearFactor,A.vlambda),P.vadd(A.vlambda,P),A.wlambda.vmul(A.angularFactor,A.wlambda),_.vadd(A.wlambda,_)}let y=r.length,w=1/h;for(;y--;)r[y].multiplier=b[y]*w}return n}},nM=[],iM=[],sM=[];var I2=qt.STATIC;var Gd=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},Wd=class extends Gd{constructor(){super(...arguments),this.type=E}constructObject(){return new E}},qe={sphereSphere:kt.types.SPHERE,spherePlane:kt.types.SPHERE|kt.types.PLANE,boxBox:kt.types.BOX|kt.types.BOX,sphereBox:kt.types.SPHERE|kt.types.BOX,planeBox:kt.types.PLANE|kt.types.BOX,convexConvex:kt.types.CONVEXPOLYHEDRON,sphereConvex:kt.types.SPHERE|kt.types.CONVEXPOLYHEDRON,planeConvex:kt.types.PLANE|kt.types.CONVEXPOLYHEDRON,boxConvex:kt.types.BOX|kt.types.CONVEXPOLYHEDRON,sphereHeightfield:kt.types.SPHERE|kt.types.HEIGHTFIELD,boxHeightfield:kt.types.BOX|kt.types.HEIGHTFIELD,convexHeightfield:kt.types.CONVEXPOLYHEDRON|kt.types.HEIGHTFIELD,sphereParticle:kt.types.PARTICLE|kt.types.SPHERE,planeParticle:kt.types.PLANE|kt.types.PARTICLE,boxParticle:kt.types.BOX|kt.types.PARTICLE,convexParticle:kt.types.PARTICLE|kt.types.CONVEXPOLYHEDRON,cylinderCylinder:kt.types.CYLINDER,sphereCylinder:kt.types.SPHERE|kt.types.CYLINDER,planeCylinder:kt.types.PLANE|kt.types.CYLINDER,boxCylinder:kt.types.BOX|kt.types.CYLINDER,convexCylinder:kt.types.CONVEXPOLYHEDRON|kt.types.CYLINDER,heightfieldCylinder:kt.types.HEIGHTFIELD|kt.types.CYLINDER,particleCylinder:kt.types.PARTICLE|kt.types.CYLINDER,sphereTrimesh:kt.types.SPHERE|kt.types.TRIMESH,planeTrimesh:kt.types.PLANE|kt.types.TRIMESH},qd=class{get[qe.sphereSphere](){return this.sphereSphere}get[qe.spherePlane](){return this.spherePlane}get[qe.boxBox](){return this.boxBox}get[qe.sphereBox](){return this.sphereBox}get[qe.planeBox](){return this.planeBox}get[qe.convexConvex](){return this.convexConvex}get[qe.sphereConvex](){return this.sphereConvex}get[qe.planeConvex](){return this.planeConvex}get[qe.boxConvex](){return this.boxConvex}get[qe.sphereHeightfield](){return this.sphereHeightfield}get[qe.boxHeightfield](){return this.boxHeightfield}get[qe.convexHeightfield](){return this.convexHeightfield}get[qe.sphereParticle](){return this.sphereParticle}get[qe.planeParticle](){return this.planeParticle}get[qe.boxParticle](){return this.boxParticle}get[qe.convexParticle](){return this.convexParticle}get[qe.cylinderCylinder](){return this.convexConvex}get[qe.sphereCylinder](){return this.sphereConvex}get[qe.planeCylinder](){return this.planeConvex}get[qe.boxCylinder](){return this.boxConvex}get[qe.convexCylinder](){return this.convexConvex}get[qe.heightfieldCylinder](){return this.heightfieldCylinder}get[qe.particleCylinder](){return this.particleCylinder}get[qe.sphereTrimesh](){return this.sphereTrimesh}get[qe.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new Wd,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,o,r){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new kd(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||t.material,h=i.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=o||n,a.sj=r||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,o=t.si,r=t.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=o.material||n.material,d=r.material||i.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(c=h.friction*d.friction),c>0){let u=c*(a.frictionGravity||a.gravity).length(),f=n.invMass+i.invMass;f>0&&(f=1/f);let p=this.frictionEquationPool,x=p.length?p.pop():new bh(n,i,u*f),g=p.length?p.pop():new bh(n,i,u*f);return x.bi=g.bi=n,x.bj=g.bj=i,x.minForce=g.minForce=-u*f,x.maxForce=g.maxForce=u*f,x.ri.copy(t.ri),x.rj.copy(t.rj),g.ri.copy(t.ri),g.rj.copy(t.rj),t.ni.tangents(x.t,g.t),x.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),g.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),x.enabled=g.enabled=t.enabled,e.push(x,g),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];Bo.setZero(),vr.setZero(),yr.setZero();let o=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==o?(Bo.vadd(e.ni,Bo),vr.vadd(e.ri,vr),yr.vadd(e.rj,yr)):(Bo.vsub(e.ni,Bo),vr.vadd(e.rj,vr),yr.vadd(e.ri,yr));let r=1/t;vr.scale(r,n.ri),yr.scale(r,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),Bo.normalize(),Bo.tangents(n.t,i.t)}getContacts(t,e,n,i,o,r,a){this.contactPointPool=o,this.frictionEquationPool=a,this.result=i,this.frictionResult=r;let l=aM,c=lM,h=oM,d=rM;for(let u=0,f=t.length;u!==f;u++){let p=t[u],x=e[u],g=null;p.material&&x.material&&(g=n.getContactMaterial(p.material,x.material)||null);let m=p.type&qt.KINEMATIC&&x.type&qt.STATIC||p.type&qt.STATIC&&x.type&qt.KINEMATIC||p.type&qt.KINEMATIC&&x.type&qt.KINEMATIC;for(let v=0;v<p.shapes.length;v++){p.quaternion.mult(p.shapeOrientations[v],l),p.quaternion.vmult(p.shapeOffsets[v],h),h.vadd(p.position,h);let b=p.shapes[v];for(let y=0;y<x.shapes.length;y++){x.quaternion.mult(x.shapeOrientations[y],c),x.quaternion.vmult(x.shapeOffsets[y],d),d.vadd(x.position,d);let w=x.shapes[y];if(!(b.collisionFilterMask&w.collisionFilterGroup&&w.collisionFilterMask&b.collisionFilterGroup)||h.distanceTo(d)>b.boundingSphereRadius+w.boundingSphereRadius)continue;let S=null;b.material&&w.material&&(S=n.getContactMaterial(b.material,w.material)||null),this.currentContactMaterial=S||g||n.defaultContactMaterial;let A=b.type|w.type,P=this[A];if(P){let _=!1;b.type<w.type?_=P.call(this,b,w,h,d,l,c,p,x,b,w,m):_=P.call(this,w,b,d,h,c,l,x,p,b,w,m),_&&m&&(n.shapeOverlapKeeper.set(b.id,w.id),n.bodyOverlapKeeper.set(p.id,x.id))}}}}}sphereSphere(t,e,n,i,o,r,a,l,c,h,d){if(d)return n.distanceSquared(i)<(t.radius+e.radius)**2;let u=this.createContactEquation(a,l,t,e,c,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(l.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,i,o,r,a,l,c,h,d){let u=this.createContactEquation(a,l,t,e,c,h);if(u.ni.set(0,0,1),r.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(i,uh),u.ni.scale(u.ni.dot(uh),E0),uh.vsub(E0,u.rj),-uh.dot(u.ni)<=t.radius){if(d)return!0;let f=u.ri,p=u.rj;f.vadd(n,f),f.vsub(a.position,f),p.vadd(i,p),p.vsub(l.position,p),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,i,o,r,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,o,r,a,l,t,e,d)}sphereBox(t,e,n,i,o,r,a,l,c,h,d){let u=this.v3pool,f=DM;n.vsub(i,dh),e.getSideNormals(f,r);let p=t.radius,x=!1,g=BM,m=FM,v=UM,b=null,y=0,w=0,S=0,A=null;for(let L=0,K=f.length;L!==K&&x===!1;L++){let V=IM;V.copy(f[L]);let $=V.length();V.normalize();let dt=dh.dot(V);if(dt<$+p&&dt>0){let yt=NM,rt=LM;yt.copy(f[(L+1)%3]),rt.copy(f[(L+2)%3]);let Xt=yt.length(),Yt=rt.length();yt.normalize(),rt.normalize();let jt=dh.dot(yt),nt=dh.dot(rt);if(jt<Xt&&jt>-Xt&&nt<Yt&&nt>-Yt){let at=Math.abs(dt-$-p);if((A===null||at<A)&&(A=at,w=jt,S=nt,b=$,g.copy(V),m.copy(yt),v.copy(rt),y++,d))return!0}}}if(y){x=!0;let L=this.createContactEquation(a,l,t,e,c,h);g.scale(-p,L.ri),L.ni.copy(g),L.ni.negate(L.ni),g.scale(b,g),m.scale(w,m),g.vadd(m,g),v.scale(S,v),g.vadd(v,L.rj),L.ri.vadd(n,L.ri),L.ri.vsub(a.position,L.ri),L.rj.vadd(i,L.rj),L.rj.vsub(l.position,L.rj),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult)}let P=u.get(),_=zM;for(let L=0;L!==2&&!x;L++)for(let K=0;K!==2&&!x;K++)for(let V=0;V!==2&&!x;V++)if(P.set(0,0,0),L?P.vadd(f[0],P):P.vsub(f[0],P),K?P.vadd(f[1],P):P.vsub(f[1],P),V?P.vadd(f[2],P):P.vsub(f[2],P),i.vadd(P,_),_.vsub(n,_),_.lengthSquared()<p*p){if(d)return!0;x=!0;let $=this.createContactEquation(a,l,t,e,c,h);$.ri.copy(_),$.ri.normalize(),$.ni.copy($.ri),$.ri.scale(p,$.ri),$.rj.copy(P),$.ri.vadd(n,$.ri),$.ri.vsub(a.position,$.ri),$.rj.vadd(i,$.rj),$.rj.vsub(l.position,$.rj),this.result.push($),this.createFrictionEquationsFromContact($,this.frictionResult)}u.release(P),P=null;let M=u.get(),R=u.get(),N=u.get(),I=u.get(),U=u.get(),z=f.length;for(let L=0;L!==z&&!x;L++)for(let K=0;K!==z&&!x;K++)if(L%3!==K%3){f[K].cross(f[L],M),M.normalize(),f[L].vadd(f[K],R),N.copy(n),N.vsub(R,N),N.vsub(i,N);let V=N.dot(M);M.scale(V,I);let $=0;for(;$===L%3||$===K%3;)$++;U.copy(n),U.vsub(I,U),U.vsub(R,U),U.vsub(i,U);let dt=Math.abs(V),yt=U.length();if(dt<f[$].length()&&yt<p){if(d)return!0;x=!0;let rt=this.createContactEquation(a,l,t,e,c,h);R.vadd(I,rt.rj),rt.rj.copy(rt.rj),U.negate(rt.ni),rt.ni.normalize(),rt.ri.copy(rt.rj),rt.ri.vadd(i,rt.ri),rt.ri.vsub(n,rt.ri),rt.ri.normalize(),rt.ri.scale(p,rt.ri),rt.ri.vadd(n,rt.ri),rt.ri.vsub(a.position,rt.ri),rt.rj.vadd(i,rt.rj),rt.rj.vsub(l.position,rt.rj),this.result.push(rt),this.createFrictionEquationsFromContact(rt,this.frictionResult)}}u.release(M,R,N,I,U)}planeBox(t,e,n,i,o,r,a,l,c,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,o,r,a,l,t,e,d)}convexConvex(t,e,n,i,o,r,a,l,c,h,d,u,f){let p=$M;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,o,i,r,p,u,f)){let x=[],g=tw;t.clipAgainstHull(n,o,e,i,r,p,-100,100,x);let m=0;for(let v=0;v!==x.length;v++){if(d)return!0;let b=this.createContactEquation(a,l,t,e,c,h),y=b.ri,w=b.rj;p.negate(b.ni),x[v].normal.negate(g),g.scale(x[v].depth,g),x[v].point.vadd(g,y),w.copy(x[v].point),y.vsub(n,y),w.vsub(i,w),y.vadd(n,y),y.vsub(a.position,y),w.vadd(i,w),w.vsub(l.position,w),this.result.push(b),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(b,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}}sphereConvex(t,e,n,i,o,r,a,l,c,h,d){let u=this.v3pool;n.vsub(i,OM);let f=e.faceNormals,p=e.faces,x=e.vertices,g=t.radius,m=!1;for(let v=0;v!==x.length;v++){let b=x[v],y=GM;r.vmult(b,y),i.vadd(y,y);let w=VM;if(y.vsub(n,w),w.lengthSquared()<g*g){if(d)return!0;m=!0;let S=this.createContactEquation(a,l,t,e,c,h);S.ri.copy(w),S.ri.normalize(),S.ni.copy(S.ri),S.ri.scale(g,S.ri),y.vsub(i,S.rj),S.ri.vadd(n,S.ri),S.ri.vsub(a.position,S.ri),S.rj.vadd(i,S.rj),S.rj.vsub(l.position,S.rj),this.result.push(S),this.createFrictionEquationsFromContact(S,this.frictionResult);return}}for(let v=0,b=p.length;v!==b&&m===!1;v++){let y=f[v],w=p[v],S=WM;r.vmult(y,S);let A=qM;r.vmult(x[w[0]],A),A.vadd(i,A);let P=XM;S.scale(-g,P),n.vadd(P,P);let _=YM;P.vsub(A,_);let M=_.dot(S),R=jM;if(n.vsub(A,R),M<0&&R.dot(S)>0){let N=[];for(let I=0,U=w.length;I!==U;I++){let z=u.get();r.vmult(x[w[I]],z),i.vadd(z,z),N.push(z)}if(PM(N,S,n)){if(d)return!0;m=!0;let I=this.createContactEquation(a,l,t,e,c,h);S.scale(-g,I.ri),S.negate(I.ni);let U=u.get();S.scale(-M,U);let z=u.get();S.scale(-g,z),n.vsub(i,I.rj),I.rj.vadd(z,I.rj),I.rj.vadd(U,I.rj),I.rj.vadd(i,I.rj),I.rj.vsub(l.position,I.rj),I.ri.vadd(n,I.ri),I.ri.vsub(a.position,I.ri),u.release(U),u.release(z),this.result.push(I),this.createFrictionEquationsFromContact(I,this.frictionResult);for(let L=0,K=N.length;L!==K;L++)u.release(N[L]);return}else for(let I=0;I!==w.length;I++){let U=u.get(),z=u.get();r.vmult(x[w[(I+1)%w.length]],U),r.vmult(x[w[(I+2)%w.length]],z),i.vadd(U,U),i.vadd(z,z);let L=kM;z.vsub(U,L);let K=HM;L.unit(K);let V=u.get(),$=u.get();n.vsub(U,$);let dt=$.dot(K);K.scale(dt,V),V.vadd(U,V);let yt=u.get();if(V.vsub(n,yt),dt>0&&dt*dt<L.lengthSquared()&&yt.lengthSquared()<g*g){if(d)return!0;let rt=this.createContactEquation(a,l,t,e,c,h);V.vsub(i,rt.rj),V.vsub(n,rt.ni),rt.ni.normalize(),rt.ni.scale(g,rt.ri),rt.rj.vadd(i,rt.rj),rt.rj.vsub(l.position,rt.rj),rt.ri.vadd(n,rt.ri),rt.ri.vsub(a.position,rt.ri),this.result.push(rt),this.createFrictionEquationsFromContact(rt,this.frictionResult);for(let Xt=0,Yt=N.length;Xt!==Yt;Xt++)u.release(N[Xt]);u.release(U),u.release(z),u.release(V),u.release(yt),u.release($);return}u.release(U),u.release(z),u.release(V),u.release(yt),u.release($)}for(let I=0,U=N.length;I!==U;I++)u.release(N[I])}}}planeConvex(t,e,n,i,o,r,a,l,c,h,d){let u=ZM,f=KM;f.set(0,0,1),o.vmult(f,f);let p=0,x=JM;for(let g=0;g!==e.vertices.length;g++)if(u.copy(e.vertices[g]),r.vmult(u,u),i.vadd(u,u),u.vsub(n,x),f.dot(x)<=0){if(d)return!0;let v=this.createContactEquation(a,l,t,e,c,h),b=QM;f.scale(f.dot(x),b),u.vsub(b,b),b.vsub(n,v.ri),v.ni.copy(f),u.vsub(i,v.rj),v.ri.vadd(n,v.ri),v.ri.vsub(a.position,v.ri),v.rj.vadd(i,v.rj),v.rj.vsub(l.position,v.rj),this.result.push(v),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}boxConvex(t,e,n,i,o,r,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,o,r,a,l,t,e,d)}sphereHeightfield(t,e,n,i,o,r,a,l,c,h,d){let u=e.data,f=t.radius,p=e.elementSize,x=dw,g=uw;Ie.pointToLocalFrame(i,r,n,g);let m=Math.floor((g.x-f)/p)-1,v=Math.ceil((g.x+f)/p)+1,b=Math.floor((g.y-f)/p)-1,y=Math.ceil((g.y+f)/p)+1;if(v<0||y<0||m>u.length||b>u[0].length)return;m<0&&(m=0),v<0&&(v=0),b<0&&(b=0),y<0&&(y=0),m>=u.length&&(m=u.length-1),v>=u.length&&(v=u.length-1),y>=u[0].length&&(y=u[0].length-1),b>=u[0].length&&(b=u[0].length-1);let w=[];e.getRectMinMax(m,b,v,y,w);let S=w[0],A=w[1];if(g.z-f>A||g.z+f<S)return;let P=this.result;for(let _=m;_<v;_++)for(let M=b;M<y;M++){let R=P.length,N=!1;if(e.getConvexTrianglePillar(_,M,!1),Ie.pointToWorldFrame(i,r,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(N=this.sphereConvex(t,e.pillarConvex,n,x,o,r,a,l,t,e,d)),d&&N||(e.getConvexTrianglePillar(_,M,!0),Ie.pointToWorldFrame(i,r,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(N=this.sphereConvex(t,e.pillarConvex,n,x,o,r,a,l,t,e,d)),d&&N))return!0;if(P.length-R>2)return}}boxHeightfield(t,e,n,i,o,r,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,o,r,a,l,t,e,d)}convexHeightfield(t,e,n,i,o,r,a,l,c,h,d){let u=e.data,f=e.elementSize,p=t.boundingSphereRadius,x=cw,g=hw,m=lw;Ie.pointToLocalFrame(i,r,n,m);let v=Math.floor((m.x-p)/f)-1,b=Math.ceil((m.x+p)/f)+1,y=Math.floor((m.y-p)/f)-1,w=Math.ceil((m.y+p)/f)+1;if(b<0||w<0||v>u.length||y>u[0].length)return;v<0&&(v=0),b<0&&(b=0),y<0&&(y=0),w<0&&(w=0),v>=u.length&&(v=u.length-1),b>=u.length&&(b=u.length-1),w>=u[0].length&&(w=u[0].length-1),y>=u[0].length&&(y=u[0].length-1);let S=[];e.getRectMinMax(v,y,b,w,S);let A=S[0],P=S[1];if(!(m.z-p>P||m.z+p<A))for(let _=v;_<b;_++)for(let M=y;M<w;M++){let R=!1;if(e.getConvexTrianglePillar(_,M,!1),Ie.pointToWorldFrame(i,r,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(R=this.convexConvex(t,e.pillarConvex,n,x,o,r,a,l,null,null,d,g,null)),d&&R||(e.getConvexTrianglePillar(_,M,!0),Ie.pointToWorldFrame(i,r,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(R=this.convexConvex(t,e.pillarConvex,n,x,o,r,a,l,null,null,d,g,null)),d&&R))return!0}}sphereParticle(t,e,n,i,o,r,a,l,c,h,d){let u=sw;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(d)return!0;let p=this.createContactEquation(l,a,e,t,c,h);u.normalize(),p.rj.copy(u),p.rj.scale(t.radius,p.rj),p.ni.copy(u),p.ni.negate(p.ni),p.ri.set(0,0,0),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}}planeParticle(t,e,n,i,o,r,a,l,c,h,d){let u=ew;u.set(0,0,1),a.quaternion.vmult(u,u);let f=nw;if(i.vsub(a.position,f),u.dot(f)<=0){if(d)return!0;let x=this.createContactEquation(l,a,e,t,c,h);x.ni.copy(u),x.ni.negate(x.ni),x.ri.set(0,0,0);let g=iw;u.scale(u.dot(i),g),i.vsub(g,g),x.rj.copy(g),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}boxParticle(t,e,n,i,o,r,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,o,r,a,l,t,e,d)}convexParticle(t,e,n,i,o,r,a,l,c,h,d){let u=-1,f=rw,p=aw,x=null,g=ow;if(g.copy(i),g.vsub(n,g),o.conjugate(T0),T0.vmult(g,g),t.pointIsInside(g)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,o),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(o);for(let m=0,v=t.faces.length;m!==v;m++){let b=[t.worldVertices[t.faces[m][0]]],y=t.worldFaceNormals[m];i.vsub(b[0],A0);let w=-y.dot(A0);if(x===null||Math.abs(w)<Math.abs(x)){if(d)return!0;x=w,u=m,f.copy(y)}}if(u!==-1){let m=this.createContactEquation(l,a,e,t,c,h);f.scale(x,p),p.vadd(i,p),p.vsub(n,p),m.rj.copy(p),f.negate(m.ni),m.ri.set(0,0,0);let v=m.ri,b=m.rj;v.vadd(i,v),v.vsub(l.position,v),b.vadd(n,b),b.vsub(a.position,b),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,o,r,a,l,c,h,d){return this.convexHeightfield(e,t,i,n,r,o,l,a,c,h,d)}particleCylinder(t,e,n,i,o,r,a,l,c,h,d){return this.convexParticle(e,t,i,n,r,o,l,a,c,h,d)}sphereTrimesh(t,e,n,i,o,r,a,l,c,h,d){let u=gM,f=xM,p=vM,x=yM,g=bM,m=MM,v=EM,b=mM,y=fM,w=TM;Ie.pointToLocalFrame(i,r,n,g);let S=t.radius;v.lowerBound.set(g.x-S,g.y-S,g.z-S),v.upperBound.set(g.x+S,g.y+S,g.z+S),e.getTrianglesInAABB(v,w);let A=pM,P=t.radius*t.radius;for(let I=0;I<w.length;I++)for(let U=0;U<3;U++)if(e.getVertex(e.indices[w[I]*3+U],A),A.vsub(g,y),y.lengthSquared()<=P){if(b.copy(A),Ie.pointToWorldFrame(i,r,b,A),A.vsub(n,y),d)return!0;let z=this.createContactEquation(a,l,t,e,c,h);z.ni.copy(y),z.ni.normalize(),z.ri.copy(z.ni),z.ri.scale(t.radius,z.ri),z.ri.vadd(n,z.ri),z.ri.vsub(a.position,z.ri),z.rj.copy(A),z.rj.vsub(l.position,z.rj),this.result.push(z),this.createFrictionEquationsFromContact(z,this.frictionResult)}for(let I=0;I<w.length;I++)for(let U=0;U<3;U++){e.getVertex(e.indices[w[I]*3+U],u),e.getVertex(e.indices[w[I]*3+(U+1)%3],f),f.vsub(u,p),g.vsub(f,m);let z=m.dot(p);g.vsub(u,m);let L=m.dot(p);if(L>0&&z<0&&(g.vsub(u,m),x.copy(p),x.normalize(),L=m.dot(x),x.scale(L,m),m.vadd(u,m),m.distanceTo(g)<t.radius)){if(d)return!0;let V=this.createContactEquation(a,l,t,e,c,h);m.vsub(g,V.ni),V.ni.normalize(),V.ni.scale(t.radius,V.ri),V.ri.vadd(n,V.ri),V.ri.vsub(a.position,V.ri),Ie.pointToWorldFrame(i,r,m,m),m.vsub(l.position,V.rj),Ie.vectorToWorldFrame(r,V.ni,V.ni),Ie.vectorToWorldFrame(r,V.ri,V.ri),this.result.push(V),this.createFrictionEquationsFromContact(V,this.frictionResult)}}let _=wM,M=_M,R=SM,N=dM;for(let I=0,U=w.length;I!==U;I++){e.getTriangleVertices(w[I],_,M,R),e.getNormal(w[I],N),g.vsub(_,m);let z=m.dot(N);if(N.scale(z,m),g.vsub(m,m),z=m.distanceTo(g),Ci.pointInTriangle(m,_,M,R)&&z<t.radius){if(d)return!0;let L=this.createContactEquation(a,l,t,e,c,h);m.vsub(g,L.ni),L.ni.normalize(),L.ni.scale(t.radius,L.ri),L.ri.vadd(n,L.ri),L.ri.vsub(a.position,L.ri),Ie.pointToWorldFrame(i,r,m,m),m.vsub(l.position,L.rj),Ie.vectorToWorldFrame(r,L.ni,L.ni),Ie.vectorToWorldFrame(r,L.ri,L.ri),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult)}}w.length=0}planeTrimesh(t,e,n,i,o,r,a,l,c,h,d){let u=new E,f=cM;f.set(0,0,1),o.vmult(f,f);for(let p=0;p<e.vertices.length/3;p++){e.getVertex(p,u);let x=new E;x.copy(u),Ie.pointToWorldFrame(i,r,x,u);let g=hM;if(u.vsub(n,g),f.dot(g)<=0){if(d)return!0;let v=this.createContactEquation(a,l,t,e,c,h);v.ni.copy(f);let b=uM;f.scale(g.dot(f),b),u.vsub(b,b),v.ri.copy(b),v.ri.vsub(a.position,v.ri),v.rj.copy(u),v.rj.vsub(l.position,v.rj),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}}},Bo=new E,vr=new E,yr=new E,oM=new E,rM=new E,aM=new Xn,lM=new Xn,cM=new E,hM=new E,uM=new E,dM=new E,fM=new E;new E;var pM=new E,mM=new E,gM=new E,xM=new E,vM=new E,yM=new E,bM=new E,MM=new E,wM=new E,_M=new E,SM=new E,EM=new gi,TM=[],uh=new E,E0=new E,AM=new E,RM=new E,CM=new E;function PM(s,t,e){let n=null,i=s.length;for(let o=0;o!==i;o++){let r=s[o],a=AM;s[(o+1)%i].vsub(r,a);let l=RM;a.cross(t,l);let c=CM;e.vsub(r,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var dh=new E,IM=new E,NM=new E,LM=new E,DM=[new E,new E,new E,new E,new E,new E],zM=new E,BM=new E,FM=new E,UM=new E,OM=new E,kM=new E,HM=new E,VM=new E,GM=new E,WM=new E,qM=new E,XM=new E,YM=new E,jM=new E;new E;new E;var ZM=new E,KM=new E,JM=new E,QM=new E,$M=new E,tw=new E,ew=new E,nw=new E,iw=new E,sw=new E,T0=new Xn,ow=new E;new E;var rw=new E,A0=new E,aw=new E,lw=new E,cw=new E,hw=[0],uw=new E,dw=new E,wh=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,o=0;for(;n>i[o];)o++;if(n!==i[o]){for(let r=i.length-1;r>=o;r--)i[r+1]=i[r];i[o]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,o=n.length,r=i.length,a=0;for(let l=0;l<o;l++){let c=!1,h=n[l];for(;h>i[a];)a++;c=h===i[a],c||R0(t,h)}a=0;for(let l=0;l<r;l++){let c=!1,h=i[l];for(;h>n[a];)a++;c=n[a]===h,c||R0(e,h)}}};function R0(s,t){s.push((t&4294901760)>>16,t&65535)}var Bd=(s,t)=>s<t?`${s}-${t}`:`${t}-${s}`,Xd=class{constructor(){this.data={keys:[]}}get(t,e){let n=Bd(t,e);return this.data[n]}set(t,e,n){let i=Bd(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=Bd(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},_h=class extends ph{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new E,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new E,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new Ud,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new Vd,this.constraints=[],this.narrowphase=new qd(this),this.collisionMatrix=new fh,this.collisionMatrixPrevious=new fh,this.bodyOverlapKeeper=new wh,this.shapeOverlapKeeper=new wh,this.contactmaterials=[],this.contactMaterialTable=new Xd,this.defaultMaterial=new ns("default"),this.defaultContactMaterial=new br(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Ts?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=Ci.ALL,n.from=t,n.to=e,n.callback=i,Fd.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=Ci.ANY,n.from=t,n.to=e,n.result=i,Fd.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=Ci.CLOSEST,n.from=t,n.to=e,n.result=i,Fd.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof qt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let o=0;o!==n.length;o++)n[o].index=o;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let o=0;o<i.length;o++){let r=i[o];if(r.id===t)return r}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=wn.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=wn.now(),o=0;for(;this.accumulator>=t&&o<n&&(this.internalStep(t),this.accumulator-=t,o++,!(wn.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let r=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,r,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,r,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=xw,i=vw,o=this.bodies.length,r=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,d=qt.DYNAMIC,u=-1/0,f=this.constraints,p=gw;l.length();let x=l.x,g=l.y,m=l.z,v=0;for(c&&(u=wn.now()),v=0;v!==o;v++){let I=r[v];if(I.type===d){let U=I.force,z=I.mass;U.x+=z*x,U.y+=z*g,U.z+=z*m}}for(let I=0,U=this.subsystems.length;I!==U;I++)this.subsystems[I].update();c&&(u=wn.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=wn.now()-u);let b=f.length;for(v=0;v!==b;v++){let I=f[v];if(!I.collideConnected)for(let U=n.length-1;U>=0;U-=1)(I.bodyA===n[U]&&I.bodyB===i[U]||I.bodyB===n[U]&&I.bodyA===i[U])&&(n.splice(U,1),i.splice(U,1))}this.collisionMatrixTick(),c&&(u=wn.now());let y=mw,w=e.length;for(v=0;v!==w;v++)y.push(e[v]);e.length=0;let S=this.frictionEquations.length;for(v=0;v!==S;v++)p.push(this.frictionEquations[v]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,y,this.frictionEquations,p),c&&(h.narrowphase=wn.now()-u),c&&(u=wn.now()),v=0;v<this.frictionEquations.length;v++)a.addEquation(this.frictionEquations[v]);let A=e.length;for(let I=0;I!==A;I++){let U=e[I],z=U.bi,L=U.bj,K=U.si,V=U.sj,$;if(z.material&&L.material?$=this.getContactMaterial(z.material,L.material)||this.defaultContactMaterial:$=this.defaultContactMaterial,$.friction,z.material&&L.material&&(z.material.friction>=0&&L.material.friction>=0&&z.material.friction*L.material.friction,z.material.restitution>=0&&L.material.restitution>=0&&(U.restitution=z.material.restitution*L.material.restitution)),a.addEquation(U),z.allowSleep&&z.type===qt.DYNAMIC&&z.sleepState===qt.SLEEPING&&L.sleepState===qt.AWAKE&&L.type!==qt.STATIC){let dt=L.velocity.lengthSquared()+L.angularVelocity.lengthSquared(),yt=L.sleepSpeedLimit**2;dt>=yt*2&&(z.wakeUpAfterNarrowphase=!0)}if(L.allowSleep&&L.type===qt.DYNAMIC&&L.sleepState===qt.SLEEPING&&z.sleepState===qt.AWAKE&&z.type!==qt.STATIC){let dt=z.velocity.lengthSquared()+z.angularVelocity.lengthSquared(),yt=z.sleepSpeedLimit**2;dt>=yt*2&&(L.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(z,L,!0),this.collisionMatrixPrevious.get(z,L)||(Na.body=L,Na.contact=U,z.dispatchEvent(Na),Na.body=z,L.dispatchEvent(Na)),this.bodyOverlapKeeper.set(z.id,L.id),this.shapeOverlapKeeper.set(K.id,V.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=wn.now()-u,u=wn.now()),v=0;v!==o;v++){let I=r[v];I.wakeUpAfterNarrowphase&&(I.wakeUp(),I.wakeUpAfterNarrowphase=!1)}for(b=f.length,v=0;v!==b;v++){let I=f[v];I.update();for(let U=0,z=I.equations.length;U!==z;U++){let L=I.equations[U];a.addEquation(L)}}a.solve(t,this),c&&(h.solve=wn.now()-u),a.removeAllEquations();let P=Math.pow;for(v=0;v!==o;v++){let I=r[v];if(I.type&d){let U=P(1-I.linearDamping,t),z=I.velocity;z.scale(U,z);let L=I.angularVelocity;if(L){let K=P(1-I.angularDamping,t);L.scale(K,L)}}}this.dispatchEvent(pw),c&&(u=wn.now());let M=this.stepnumber%(this.quatNormalizeSkip+1)===0,R=this.quatNormalizeFast;for(v=0;v!==o;v++)r[v].integrate(t,M,R);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=wn.now()-u),this.stepnumber+=1,this.dispatchEvent(fw);let N=!0;if(this.allowSleep)for(N=!1,v=0;v!==o;v++){let I=r[v];I.sleepTick(this.time),I.sleepState!==qt.SLEEPING&&(N=!0)}this.hasActiveBodies=N}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(ws,_s),t){for(let o=0,r=ws.length;o<r;o+=2)La.bodyA=this.getBodyById(ws[o]),La.bodyB=this.getBodyById(ws[o+1]),this.dispatchEvent(La);La.bodyA=La.bodyB=null}if(e){for(let o=0,r=_s.length;o<r;o+=2)Da.bodyA=this.getBodyById(_s[o]),Da.bodyB=this.getBodyById(_s[o+1]),this.dispatchEvent(Da);Da.bodyA=Da.bodyB=null}ws.length=_s.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(ws,_s),n){for(let o=0,r=ws.length;o<r;o+=2){let a=this.getShapeById(ws[o]),l=this.getShapeById(ws[o+1]);Ss.shapeA=a,Ss.shapeB=l,a&&(Ss.bodyA=a.body),l&&(Ss.bodyB=l.body),this.dispatchEvent(Ss)}Ss.bodyA=Ss.bodyB=Ss.shapeA=Ss.shapeB=null}if(i){for(let o=0,r=_s.length;o<r;o+=2){let a=this.getShapeById(_s[o]),l=this.getShapeById(_s[o+1]);Es.shapeA=a,Es.shapeB=l,a&&(Es.bodyA=a.body),l&&(Es.bodyB=l.body),this.dispatchEvent(Es)}Es.bodyA=Es.bodyB=Es.shapeA=Es.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new gi;var Fd=new Ci,wn=globalThis.performance||{};if(!wn.now){let s=Date.now();wn.timing&&wn.timing.navigationStart&&(s=wn.timing.navigationStart),wn.now=()=>Date.now()-s}new E;var fw={type:"postStep"},pw={type:"preStep"},Na={type:qt.COLLIDE_EVENT_NAME,body:null,contact:null},mw=[],gw=[],xw=[],vw=[],ws=[],_s=[],La={type:"beginContact",bodyA:null,bodyB:null},Da={type:"endContact",bodyA:null,bodyB:null},Ss={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Es={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var is={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ln=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},yw=new _o(-1,1,1,-1,0,1),Jd=class extends Ge{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}},bw=new Jd,Pi=class{constructor(t){this._mesh=new tt(bw,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,yw)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var wr=class extends Ln{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Pe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=yn.clone(t.uniforms),this.material=new Pe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Pi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ba=class extends Ln{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),o.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(i.EQUAL,1,4294967295),o.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),o.buffers.stencil.setLocked(!0)}},Sh=class extends Ln{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Eh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Et);this._width=n.width,this._height=n.height,e=new je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new wr(is),this.copyPass.material.blending=dn,this.clock=new So}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,o=this.passes.length;i<o;i++){let r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ba!==void 0&&(r instanceof Ba?n=!0:r instanceof Sh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Th=class extends Ln{constructor(t,e,n=null,i=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Pt}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}};var Fa={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Et},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new de},cameraProjectionMatrixInverse:{value:new de},cameraWorldMatrix:{value:new de},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new O(-1,-1,-1)},sceneBoxMax:{value:new O(1,1,1)}},vertexShader:`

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
		}`},Ua={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Ah={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function B0(s=5){let t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=Mw(t),n=e.length,i=new Uint8Array(n*4);for(let r=0;r<n;++r){let a=e[r],l=2*Math.PI*a/n,c=new O(Math.cos(l),Math.sin(l),0).normalize();i[r*4]=(c.x*.5+.5)*255,i[r*4+1]=(c.y*.5+.5)*255,i[r*4+2]=127,i[r*4+3]=255}let o=new Hs(i,t,t);return o.wrapS=In,o.wrapT=In,o.needsUpdate=!0,o}function Mw(s){let t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=t*t,n=Array(e).fill(0),i=Math.floor(t/2),o=t-1;for(let r=1;r<=e;){if(i===-1&&o===t?(o=t-2,i=0):(o===t&&(o=0),i<0&&(i=t-1)),n[i*t+o]!==0){o-=2,i++;continue}else n[i*t+o]=r++;o++,i--}return n}var Oa={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Qd(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Et},cameraProjectionMatrixInverse:{value:new de},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Qd(s,t,e){let n=ww(s,t,e),i="vec3[SAMPLES](";for(let o=0;o<s;o++){let r=n[o];i+=`vec3(${r.x}, ${r.y}, ${r.z})${o<s-1?",":")"}`}return i}function ww(s,t,e){let n=[];for(let i=0;i<s;i++){let o=2*Math.PI*t*i/s,r=Math.pow(i/(s-1),e);n.push(new O(Math.cos(o),Math.sin(o),r))}return n}var Rh=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,i,o,r=.5*(Math.sqrt(3)-1),a=(t+e)*r,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,d=(l+c)*h,u=l-d,f=c-d,p=t-u,x=e-f,g,m;p>x?(g=1,m=0):(g=0,m=1);let v=p-g+h,b=x-m+h,y=p-1+2*h,w=x-1+2*h,S=l&255,A=c&255,P=this.perm[S+this.perm[A]]%12,_=this.perm[S+g+this.perm[A+m]]%12,M=this.perm[S+1+this.perm[A+1]]%12,R=.5-p*p-x*x;R<0?n=0:(R*=R,n=R*R*this._dot(this.grad3[P],p,x));let N=.5-v*v-b*b;N<0?i=0:(N*=N,i=N*N*this._dot(this.grad3[_],v,b));let I=.5-y*y-w*w;return I<0?o=0:(I*=I,o=I*I*this._dot(this.grad3[M],y,w)),70*(n+i+o)}noise3d(t,e,n){let i,o,r,a,c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),d=Math.floor(e+c),u=Math.floor(n+c),f=1/6,p=(h+d+u)*f,x=h-p,g=d-p,m=u-p,v=t-x,b=e-g,y=n-m,w,S,A,P,_,M;v>=b?b>=y?(w=1,S=0,A=0,P=1,_=1,M=0):v>=y?(w=1,S=0,A=0,P=1,_=0,M=1):(w=0,S=0,A=1,P=1,_=0,M=1):b<y?(w=0,S=0,A=1,P=0,_=1,M=1):v<y?(w=0,S=1,A=0,P=0,_=1,M=1):(w=0,S=1,A=0,P=1,_=1,M=0);let R=v-w+f,N=b-S+f,I=y-A+f,U=v-P+2*f,z=b-_+2*f,L=y-M+2*f,K=v-1+3*f,V=b-1+3*f,$=y-1+3*f,dt=h&255,yt=d&255,rt=u&255,Xt=this.perm[dt+this.perm[yt+this.perm[rt]]]%12,Yt=this.perm[dt+w+this.perm[yt+S+this.perm[rt+A]]]%12,jt=this.perm[dt+P+this.perm[yt+_+this.perm[rt+M]]]%12,nt=this.perm[dt+1+this.perm[yt+1+this.perm[rt+1]]]%12,at=.6-v*v-b*b-y*y;at<0?i=0:(at*=at,i=at*at*this._dot3(this.grad3[Xt],v,b,y));let pt=.6-R*R-N*N-I*I;pt<0?o=0:(pt*=pt,o=pt*pt*this._dot3(this.grad3[Yt],R,N,I));let mt=.6-U*U-z*z-L*L;mt<0?r=0:(mt*=mt,r=mt*mt*this._dot3(this.grad3[jt],U,z,L));let wt=.6-K*K-V*V-$*$;return wt<0?a=0:(wt*=wt,a=wt*wt*this._dot3(this.grad3[nt],K,V,$)),32*(i+o+r+a)}noise4d(t,e,n,i){let o=this.grad4,r=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,d,u,f,p,x=(t+e+n+i)*l,g=Math.floor(t+x),m=Math.floor(e+x),v=Math.floor(n+x),b=Math.floor(i+x),y=(g+m+v+b)*c,w=g-y,S=m-y,A=v-y,P=b-y,_=t-w,M=e-S,R=n-A,N=i-P,I=_>M?32:0,U=_>R?16:0,z=M>R?8:0,L=_>N?4:0,K=M>N?2:0,V=R>N?1:0,$=I+U+z+L+K+V,dt=r[$][0]>=3?1:0,yt=r[$][1]>=3?1:0,rt=r[$][2]>=3?1:0,Xt=r[$][3]>=3?1:0,Yt=r[$][0]>=2?1:0,jt=r[$][1]>=2?1:0,nt=r[$][2]>=2?1:0,at=r[$][3]>=2?1:0,pt=r[$][0]>=1?1:0,mt=r[$][1]>=1?1:0,wt=r[$][2]>=1?1:0,Y=r[$][3]>=1?1:0,he=_-dt+c,k=M-yt+c,Wt=R-rt+c,Bt=N-Xt+c,zt=_-Yt+2*c,Ct=M-jt+2*c,xe=R-nt+2*c,Ut=N-at+2*c,Zt=_-pt+3*c,be=M-mt+3*c,Se=R-wt+3*c,D=N-Y+3*c,T=_-1+4*c,F=M-1+4*c,q=R-1+4*c,it=N-1+4*c,B=g&255,J=m&255,X=v&255,Q=b&255,ht=a[B+a[J+a[X+a[Q]]]]%32,et=a[B+dt+a[J+yt+a[X+rt+a[Q+Xt]]]]%32,ut=a[B+Yt+a[J+jt+a[X+nt+a[Q+at]]]]%32,At=a[B+pt+a[J+mt+a[X+wt+a[Q+Y]]]]%32,Tt=a[B+1+a[J+1+a[X+1+a[Q+1]]]]%32,ft=.6-_*_-M*M-R*R-N*N;ft<0?h=0:(ft*=ft,h=ft*ft*this._dot4(o[ht],_,M,R,N));let Ot=.6-he*he-k*k-Wt*Wt-Bt*Bt;Ot<0?d=0:(Ot*=Ot,d=Ot*Ot*this._dot4(o[et],he,k,Wt,Bt));let G=.6-zt*zt-Ct*Ct-xe*xe-Ut*Ut;G<0?u=0:(G*=G,u=G*G*this._dot4(o[ut],zt,Ct,xe,Ut));let xt=.6-Zt*Zt-be*be-Se*Se-D*D;xt<0?f=0:(xt*=xt,f=xt*xt*this._dot4(o[At],Zt,be,Se,D));let Mt=.6-T*T-F*F-q*q-it*it;return Mt<0?p=0:(Mt*=Mt,p=Mt*Mt*this._dot4(o[Tt],T,F,q,it)),27*(h+d+u+f+p)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,i){return t[0]*e+t[1]*n+t[2]*i}_dot4(t,e,n,i,o){return t[0]*e+t[1]*n+t[2]*i+t[3]*o}};var _r=class s extends Ln{constructor(t,e,n=512,i=512,o,r,a){super(),this.width=n,this.height=i,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=B0(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new je(this.width,this.height,{type:fn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Pe({defines:Object.assign({},Fa.defines),uniforms:yn.clone(Fa.uniforms),vertexShader:Fa.vertexShader,fragmentShader:Fa.fragmentShader,blending:dn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new da,this.normalMaterial.blending=dn,this.pdMaterial=new Pe({defines:Object.assign({},Oa.defines),uniforms:yn.clone(Oa.uniforms),vertexShader:Oa.vertexShader,fragmentShader:Oa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Pe({defines:Object.assign({},Ua.defines),uniforms:yn.clone(Ua.uniforms),vertexShader:Ua.vertexShader,fragmentShader:Ua.fragmentShader,blending:dn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Pe({uniforms:yn.clone(is.uniforms),vertexShader:is.vertexShader,fragmentShader:is.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ma,blendDst:Ao,blendEquation:di,blendSrcAlpha:ba,blendDstAlpha:Ao,blendEquationAlpha:di}),this.blendMaterial=new Pe({uniforms:yn.clone(Ah.uniforms),vertexShader:Ah.vertexShader,fragmentShader:Ah.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:sc,blendSrc:Ma,blendDst:Ao,blendEquation:di,blendSrcAlpha:ba,blendDstAlpha:Ao,blendEquationAlpha:di}),this._fsQuad=new Pi(null),this._originalClearColor=new Pt,this.setGBuffer(o?o.depthTexture:void 0,o?o.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new Mo,this.depthTexture.format=Ks,this.depthTexture.type=Zs,this.normalRenderTarget=new je(this.width,this.height,{minFilter:un,magFilter:un,type:fn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,i=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Qd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case s.OUTPUT.Off:break;case s.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=dn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=dn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=dn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=dn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=dn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,i,o){t.getClearColor(this._originalClearColor);let r=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i!=null&&(t.setClearColor(i),t.setClearAlpha(o||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(r)}_renderOverride(t,e,n,i,o){t.getClearColor(this._originalClearColor);let r=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i=e.clearColor||i,o=e.clearAlpha||o,i!=null&&(t.setClearColor(i),t.setClearAlpha(o||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(r)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new Rh,n=t*t*4,i=new Uint8Array(n);for(let r=0;r<t;r++)for(let a=0;a<t;a++){let l=r,c=a;i[(r*t+a)*4]=(e.noise(l,c)*.5+.5)*255,i[(r*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,i[(r*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,i[(r*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let o=new Hs(i,t,t,Qn,mi);return o.wrapS=In,o.wrapT=In,o.needsUpdate=!0,o}};_r.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var F0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Sr=class s extends Ln{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Et(t.x,t.y):new Et(256,256),this.clearColor=new Pt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new je(o,r,{type:fn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new je(o,r,{type:fn});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new je(o,r,{type:fn});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),o=Math.round(o/2),r=Math.round(r/2)}let a=F0;this.highPassUniforms=yn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Et(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=yn.clone(is.uniforms),this.blendMaterial=new Pe({uniforms:this.copyUniforms,vertexShader:is.vertexShader,fragmentShader:is.fragmentShader,blending:To,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Pt,this._oldClearAlpha=1,this._basic=new On,this._fsQuad=new Pi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,i),this.renderTargetsVertical[o].setSize(n,i),this.separableBlurMaterials[o].uniforms.invSize.value=new Et(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Pe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Et(.5,.5)},direction:{value:new Et(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new Pe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Sr.BlurDirectionX=new Et(1,0);Sr.BlurDirectionY=new Et(0,1);var ka={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ch=class extends Ln{constructor(){super(),this.uniforms=yn.clone(ka.uniforms),this.material=new ua({name:ka.name,uniforms:this.uniforms,vertexShader:ka.vertexShader,fragmentShader:ka.fragmentShader}),this._fsQuad=new Pi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},me.getTransfer(this._outputColorSpace)===Re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ur?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===vc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===gc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ha={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new Et(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},Va={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new Et(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},Ph={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new Et(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};var Ih=class extends Ln{constructor(){super(),this._edgesRT=new je(1,1,{depthBuffer:!1,type:fn}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new je(1,1,{depthBuffer:!1,type:fn}),this._weightsRT.texture.name="SMAAPass.weights";let t=this,e=new Image;e.src=this._getAreaTexture(),e.onload=function(){t._areaTexture.needsUpdate=!0},this._areaTexture=new Rn,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=e,this._areaTexture.minFilter=fi,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){t._searchTexture.needsUpdate=!0},this._searchTexture=new Rn,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=n,this._searchTexture.magFilter=un,this._searchTexture.minFilter=un,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=yn.clone(Ha.uniforms),this._materialEdges=new Pe({defines:Object.assign({},Ha.defines),uniforms:this._uniformsEdges,vertexShader:Ha.vertexShader,fragmentShader:Ha.fragmentShader}),this._uniformsWeights=yn.clone(Va.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new Pe({defines:Object.assign({},Va.defines),uniforms:this._uniformsWeights,vertexShader:Va.vertexShader,fragmentShader:Va.fragmentShader}),this._uniformsBlend=yn.clone(Ph.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new Pe({uniforms:this._uniformsBlend,vertexShader:Ph.vertexShader,fragmentShader:Ph.fragmentShader}),this._fsQuad=new Pi(null)}render(t,e,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,t.setRenderTarget(this._edgesRT),this.clear&&t.clear(),this._fsQuad.render(t),this._fsQuad.material=this._materialWeights,t.setRenderTarget(this._weightsRT),this.clear&&t.clear(),this._fsQuad.render(t),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(),this._fsQuad.render(t))}setSize(t,e){this._edgesRT.setSize(t,e),this._weightsRT.setSize(t,e),this._materialEdges.uniforms.resolution.value.set(1/t,1/e),this._materialWeights.uniforms.resolution.value.set(1/t,1/e),this._materialBlend.uniforms.resolution.value.set(1/t,1/e)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}};var Nh=class extends bo{constructor(){super();let t=new ze;t.deleteAttribute("uv");let e=new St({side:Nn}),n=new St,i=new Zi(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let o=new tt(t,e);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let r=new vs(t,n,6),a=new ee;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),r.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),r.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),r.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),r.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),r.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),r.setMatrixAt(5,a.matrix),this.add(r);let l=new tt(t,Er(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new tt(t,Er(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new tt(t,Er(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new tt(t,Er(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new tt(t,Er(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new tt(t,Er(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Er(s){return new fa({color:0,emissive:16777215,emissiveIntensity:s})}var Ga=new O;function Ii(s,t,e,n,i,o){let r=2*Math.PI*i/4,a=Math.max(o-2*i,0),l=Math.PI/4;Ga.copy(t),Ga[n]=0,Ga.normalize();let c=.5*r/(r+a),h=1-Ga.angleTo(s)/l;return Math.sign(Ga[e])===1?h*c:a/(r+a)+c+c*(1-h)}var Hn=class s extends ze{constructor(t=1,e=1,n=1,i=2,o=.1){let r=i*2+1;if(o=Math.min(t/2,e/2,n/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:o},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,c=new O,h=new O(t,e,n).divideScalar(2).subScalar(o),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,x=new O,g=.5/r;for(let m=0,v=0;m<d.length;m+=3,v+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*o,d[m+1]=h.y*Math.sign(l.y)+c.y*o,d[m+2]=h.z*Math.sign(l.z)+c.z*o,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),f[v+0]=Ii(x,c,"z","y",o,n),f[v+1]=1-Ii(x,c,"y","z",o,e);break;case 1:x.set(-1,0,0),f[v+0]=1-Ii(x,c,"z","y",o,n),f[v+1]=1-Ii(x,c,"y","z",o,e);break;case 2:x.set(0,1,0),f[v+0]=1-Ii(x,c,"x","z",o,t),f[v+1]=Ii(x,c,"z","x",o,n);break;case 3:x.set(0,-1,0),f[v+0]=1-Ii(x,c,"x","z",o,t),f[v+1]=1-Ii(x,c,"z","x",o,n);break;case 4:x.set(0,0,1),f[v+0]=1-Ii(x,c,"x","y",o,t),f[v+1]=1-Ii(x,c,"y","x",o,e);break;case 5:x.set(0,0,-1),f[v+0]=Ii(x,c,"x","y",o,t),f[v+1]=1-Ii(x,c,"y","x",o,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var Fh={};Nm(Fh,{artTexture:()=>Ar,beachView:()=>Tw,blobTexture:()=>Uo,cityView:()=>Sw,fabric:()=>_n,fbm:()=>Vn,leafTexture:()=>Bh,marble:()=>tf,paperTexture:()=>Xa,pawTexture:()=>nf,plaster:()=>zh,rand:()=>ct,rug:()=>ef,screenTexture:()=>sf,setSeed:()=>_w,snowView:()=>Aw,solidNoise:()=>Ew,stoneTiles:()=>Tr,vnoise:()=>$d,woodFloor:()=>qa});var Dh=1337;function ct(){return Dh=Dh*16807%2147483647,(Dh-1)/2147483646}function _w(s){Dh=s}function Lh(s,t){let e=s*374761393+t*668265263;return e=(e^e>>>13)*1274126177,e=e^e>>>16,(e>>>0)/4294967295}function U0(s){return s*s*(3-2*s)}function $d(s,t,e=1e9,n=1e9){let i=Math.floor(s),o=Math.floor(t),r=s-i,a=t-o,l=(i%e+e)%e,c=((i+1)%e+e)%e,h=(o%n+n)%n,d=((o+1)%n+n)%n,u=Lh(l,h),f=Lh(c,h),p=Lh(l,d),x=Lh(c,d),g=U0(r),m=U0(a);return u+(f-u)*g+(p-u)*m+(u-f-p+x)*g*m}function Vn(s,t,e=5,n=1e9,i=1e9){let o=0,r=.5,a=1,l=0;for(let c=0;c<e;c++)o+=r*$d(s*a,t*a,n*a,i*a),l+=r,r*=.5,a*=2;return o/l}function Pn(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function ti(s,{srgb:t=!0,repeat:e=[1,1],aniso:n=8}={}){let i=new Cn(s);return i.wrapS=i.wrapT=In,i.repeat.set(e[0],e[1]),i.anisotropy=n,t&&(i.colorSpace=Ce),i.generateMipmaps=!0,i.minFilter=Ji,i}function Wa(s,t,e,n=2){let i=Pn(t,e),o=i.getContext("2d"),r=o.createImageData(t,e),a=r.data;for(let l=0;l<e;l++)for(let c=0;c<t;c++){let h=s[l*t+(c-1+t)%t],d=s[l*t+(c+1)%t],u=s[(l-1+e)%e*t+c],f=s[(l+1)%e*t+c],p=(h-d)*n,x=(f-u)*n,g=1,m=Math.hypot(p,x,g);p/=m,x/=m,g/=m;let v=(l*t+c)*4;a[v]=(p*.5+.5)*255,a[v+1]=(x*.5+.5)*255,a[v+2]=(g*.5+.5)*255,a[v+3]=255}return o.putImageData(r,0,0),i}function O0(s,t,e,n=i=>i){let i=Pn(t,e),o=i.getContext("2d"),r=o.createImageData(t,e),a=r.data;for(let l=0;l<t*e;l++){let c=Math.max(0,Math.min(255,n(s[l])*255));a[l*4]=a[l*4+1]=a[l*4+2]=c,a[l*4+3]=255}return o.putImageData(r,0,0),i}function qa(s=1024){let t=s,e=s,n=Pn(t,e),i=n.getContext("2d"),o=i.createImageData(t,e),r=o.data,a=new Float32Array(t*e),l=new Float32Array(t*e),c=6,h=t/c,d=e/1,u=[0,.37,.71,.18,.55,.86],f=[];for(let p=0;p<c*3;p++)f.push([.88+ct()*.24,ct(),ct()]);for(let p=0;p<e;p++)for(let x=0;x<t;x++){let g=Math.floor(x/h),m=(x-g*h)/h,v=(p/e+u[g])%1,b=Math.floor(v*2),y=v*2%1,w=f[(g*2+b)%f.length],S=(x+w[1]*500)/t*40,A=(p+w[2]*900)/e*2.5,P=Vn(S*.15,A*2,3)*6,_=Math.sin((S+P)*3.1)*.5+.5,M=Vn(x/t*160,p/e*6,3),R=.55+.25*Math.pow(_,3)+.2*M,N=$d(x/t*6+w[1]*10,p/e*3+w[2]*10);N>.86&&(R-=(N-.86)*3);let I=.64*w[0],U=.45*w[0],z=.29*w[0],L=.72+.38*R;I*=L,U*=L,z*=L;let K=Math.min(m,1-m)*h,V=Math.min(y,1-y)*(e/2),$=.6+.1*M+.05*_;K<1.5||V<1.5?(I*=.35,U*=.35,z*=.35,$=.1):(K<4||V<4)&&($-=.15,I*=.85,U*=.85,z*=.85);let dt=(p*t+x)*4;r[dt]=Math.min(255,I*255),r[dt+1]=Math.min(255,U*255),r[dt+2]=Math.min(255,z*255),r[dt+3]=255,a[p*t+x]=$,l[p*t+x]=.38+.18*M+(K<4?.3:0)-.08*_}return i.putImageData(o,0,0),{map:ti(n),normalMap:ti(Wa(a,t,e,3),{srgb:!1}),roughnessMap:ti(O0(l,t,e),{srgb:!1})}}function Tr(s=512,t=2,e=[.78,.77,.74]){let n=s,i=s,o=Pn(n,i),r=o.getContext("2d"),a=r.createImageData(n,i),l=a.data,c=new Float32Array(n*i),h=new Float32Array(n*i),d=n/t;for(let u=0;u<i;u++)for(let f=0;f<n;f++){let p=Vn(f/n*6,u/i*6,5,6,6),x=Vn(f/n*3+p*2,u/i*3,4,3,3),g=Math.pow(1-Math.abs(Math.sin((f/n+u/i+x*.8)*9)),18),m=f%d,v=u%d,b=Math.min(m,d-m,v,d-v)<2,y=.94+.08*p-.18*g,w=e[0]*y,S=e[1]*y,A=e[2]*y,P=.7+p*.05;b&&(w=.55,S=.54,A=.52,P=.2);let _=(u*n+f)*4;l[_]=w*255,l[_+1]=S*255,l[_+2]=A*255,l[_+3]=255,c[u*n+f]=P,h[u*n+f]=b?.9:.22+.15*p}return r.putImageData(a,0,0),{map:ti(o),normalMap:ti(Wa(c,n,i,2),{srgb:!1}),roughnessMap:ti(O0(h,n,i),{srgb:!1})}}function tf(s=512){let t=s,e=s,n=Pn(t,e),i=n.getContext("2d"),o=i.createImageData(t,e),r=o.data;for(let a=0;a<e;a++)for(let l=0;l<t;l++){let c=Vn(l/t*4,a/e*4,6,4,4),h=Math.sin((l/t*2+a/e*1+c*3.2)*Math.PI*2),u=.95-(Math.pow(1-Math.abs(h),14)*.5+Math.pow(1-Math.abs(Math.sin((l/t*5-a/e*3+c*4)*6.28)),40)*.3)*.45+(c-.5)*.05,f=(a*t+l)*4;r[f]=u*242,r[f+1]=u*240,r[f+2]=u*236,r[f+3]=255}return i.putImageData(o,0,0),{map:ti(n)}}function _n(s=[.55,.56,.52],t=512,e=90){let n=t,i=t,o=Pn(n,i),r=o.getContext("2d"),a=r.createImageData(n,i),l=a.data,c=new Float32Array(n*i);for(let h=0;h<i;h++)for(let d=0;d<n;d++){let u=d/n*e*Math.PI,f=h/i*e*Math.PI,p=Math.sin(u)*.5+.5,x=Math.sin(f)*.5+.5,m=(Math.floor(d/n*e)+Math.floor(h/i*e))%2?p:x,v=Vn(d/n*30,h/i*200,3,30,200)*.6+Vn(d/n*200,h/i*30,3,200,30)*.4,b=.78+.2*m+.12*(v-.5)+.06*(Vn(d/n*5,h/i*5,3,5,5)-.5),y=(h*n+d)*4;l[y]=Math.min(255,s[0]*b*255),l[y+1]=Math.min(255,s[1]*b*255),l[y+2]=Math.min(255,s[2]*b*255),l[y+3]=255,c[h*n+d]=m*.7+v*.3}return r.putImageData(a,0,0),{map:ti(o),normalMap:ti(Wa(c,n,i,1.6),{srgb:!1})}}function zh(s=[.93,.92,.89],t=512){let e=t,n=t,i=Pn(e,n),o=i.getContext("2d"),r=o.createImageData(e,n),a=r.data,l=new Float32Array(e*n);for(let c=0;c<n;c++)for(let h=0;h<e;h++){let d=Vn(h/e*16,c/n*16,5,16,16),u=.97+(d-.5)*.06,f=(c*e+h)*4;a[f]=s[0]*u*255,a[f+1]=s[1]*u*255,a[f+2]=s[2]*u*255,a[f+3]=255,l[c*e+h]=d}return o.putImageData(r,0,0),{map:ti(i),normalMap:ti(Wa(l,e,n,.6),{srgb:!1})}}function ef(s=1024){let t=s,e=s,n=Pn(t,e),i=n.getContext("2d"),o=i.createImageData(t,e),r=o.data,a=new Float32Array(t*e);for(let l=0;l<e;l++)for(let c=0;c<t;c++){let h=c/t,d=l/e,u=Vn(h*300,d*300,2)*.6+Vn(h*60,d*60,3)*.4,f=Math.sin((h*3+Math.sin(d*7)*.12)*Math.PI*2),p=Math.min(h,1-h,d,1-d),x;p<.035?x=[.18,.17,.16]:p<.045?x=[.82,.78,.7]:f>.82?x=[.62,.42,.3]:f<-.88?x=[.3,.33,.32]:x=[.84,.8,.72];let g=.78+.35*u,m=(l*t+c)*4;r[m]=Math.min(255,x[0]*g*255),r[m+1]=Math.min(255,x[1]*g*255),r[m+2]=Math.min(255,x[2]*g*255),r[m+3]=255,a[l*t+c]=u}return i.putImageData(o,0,0),{map:ti(n,{repeat:[1,1]}),normalMap:ti(Wa(a,t,e,3),{srgb:!1,repeat:[1,1]})}}function Sw(s=3072,t=1152){let e=Pn(s,t),n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#8fb8e6"),i.addColorStop(.55,"#cfe0ee"),i.addColorStop(.8,"#eee6da"),i.addColorStop(1,"#d9d2c6"),n.fillStyle=i,n.fillRect(0,0,s,t);for(let c=0;c<26;c++){let h=ct()*s,d=ct()*t*.4,u=40+ct()*120,f=n.createRadialGradient(h,d,0,h,d,u);f.addColorStop(0,"rgba(255,255,255,0.55)"),f.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=f,n.beginPath(),n.ellipse(h,d,u*2.2,u*.6,0,0,7),n.fill()}let o=[[196,188,172],[150,160,172],[120,132,150],[176,150,128],[210,206,198],[96,112,130]],r=[212,222,232],a=[[.6,.62,1.25],[.7,.38,1],[.83,.1,.8]];for(let[c,h,d]of a){let u=-20;for(;u<s;){let p=50+ct()*140,x=t*(.1+ct()*.42)*d,g=o[Math.floor(ct()*o.length)],m=(M,R)=>`rgb(${(M[0]*(1-h)+r[0]*h)*R|0},${(M[1]*(1-h)+r[1]*h)*R|0},${(M[2]*(1-h)+r[2]*h)*R|0})`,v=t*c-x,b=p*(.18+ct()*.12),y=n.createLinearGradient(0,v,0,t*c);y.addColorStop(0,m(g,1.06)),y.addColorStop(1,m(g,.9)),n.fillStyle=y,n.fillRect(u,v,p-b,x+t),n.fillStyle=m(g,.72+h*.2),n.fillRect(u+p-b,v,b,x+t),n.fillStyle=m(g,.8),n.fillRect(u+p*.2,v-6,p*.25,6);let w=ct()<.35,S=w?7:5,A=w?8:6,P=w?9:10,_=w?11:13;for(let M=v+7;M<t*c;M+=_)for(let R=u+5;R<u+p-6;R+=P){let N=R>u+p-b,I=ct()<.04,U=1-(M-v)/(x+1)*.3,z=I?250:(150+60*U)*(N?.7:1),L=I?220:(175+55*U)*(N?.72:1),K=I?160:(200+45*U)*(N?.75:1);n.fillStyle=m([z,L,K],1),n.fillRect(R,M,S,A)}n.globalAlpha=.12,n.fillStyle="#000";for(let M=v+7+A;M<t*c;M+=_)n.fillRect(u,M,p,1);n.globalAlpha=1,u+=p+ct()*14}let f=n.createLinearGradient(0,t*c-t*.15,0,t*c);f.addColorStop(0,"rgba(220,228,236,0)"),f.addColorStop(1,`rgba(220,228,236,${.35*h+.1})`),n.fillStyle=f,n.fillRect(0,t*c-t*.15,s,t*.15)}n.globalAlpha=1;for(let c=0;c<60;c++){let h=ct()*s,d=t*(.86+ct()*.08),u=20+ct()*40;n.fillStyle=`rgba(${60+ct()*30},${85+ct()*30},${50+ct()*20},0.95)`,n.beginPath(),n.arc(h,d,u,0,7),n.fill()}let l=new Cn(e);return l.colorSpace=Ce,l.anisotropy=8,l}function Ew(s,t=256,e=8,n=.1){let i=t,o=Pn(i,i),r=o.getContext("2d"),a=r.createImageData(i,i),l=a.data;for(let c=0;c<i;c++)for(let h=0;h<i;h++){let u=1+(Vn(h/i*e,c/i*e,4,e,e)-.5)*n*2,f=(c*i+h)*4;l[f]=Math.min(255,s[0]*u*255),l[f+1]=Math.min(255,s[1]*u*255),l[f+2]=Math.min(255,s[2]*u*255),l[f+3]=255}return r.putImageData(a,0,0),ti(o)}function Uo(s,t=256,e=.35,n=0){let i=t,o=Pn(i,i),r=o.getContext("2d"),a=r.createImageData(i,i),l=a.data,c=ct()*100,h=ct()*100;for(let u=0;u<i;u++)for(let f=0;f<i;f++){let p=f/i-.5,x=u/i-.5,g=Math.atan2(x,p),m=Math.hypot(p,x)*2,v=.7+e*(Vn(Math.cos(g)*2+c,Math.sin(g)*2+h,4)-.5)*2,b=Math.max(0,Math.min(1,(v-m)*6)),y=Vn(p*20+c,x*20+h,4);n&&(b*=y>.5-n*.3?1:.3);let w=(u*i+f)*4;l[w]=s[0]*255*(.8+.4*y),l[w+1]=s[1]*255*(.8+.4*y),l[w+2]=s[2]*255*(.8+.4*y),l[w+3]=b*255}r.putImageData(a,0,0);let d=new Cn(o);return d.colorSpace=Ce,d}function nf(){let t=Pn(128,128),e=t.getContext("2d");e.fillStyle="rgba(70,50,30,0.85)",e.beginPath(),e.ellipse(64,80,26,22,0,0,7),e.fill();for(let[i,o,r]of[[30,44,11],[52,30,11],[76,30,11],[98,44,11]])e.beginPath(),e.ellipse(i,o,r*.85,r,0,0,7),e.fill();let n=new Cn(t);return n.colorSpace=Ce,n}function Bh(){let t=Pn(256,256),e=t.getContext("2d"),n=e.createLinearGradient(0,0,256,256);n.addColorStop(0,"#3f6b2c"),n.addColorStop(1,"#25451b"),e.fillStyle=n,e.beginPath(),e.moveTo(128,6),e.bezierCurveTo(230,40,240,170,128,250),e.bezierCurveTo(16,170,26,40,128,6),e.fill(),e.strokeStyle="rgba(190,210,140,0.55)",e.lineWidth=3,e.beginPath(),e.moveTo(128,10),e.lineTo(128,248),e.stroke(),e.lineWidth=1.5;for(let o=0;o<9;o++){let r=40+o*22;e.beginPath(),e.moveTo(128,r),e.quadraticCurveTo(160,r-6,200-o*4,r-22),e.stroke(),e.beginPath(),e.moveTo(128,r),e.quadraticCurveTo(96,r-6,56+o*4,r-22),e.stroke()}let i=new Cn(t);return i.colorSpace=Ce,i}function Xa(){let t=Pn(256,64),e=t.getContext("2d");e.fillStyle="#f4f2ee",e.fillRect(0,0,256,64),e.fillStyle="rgba(0,0,0,0.05)";for(let i=0;i<256;i+=8)for(let o=4;o<64;o+=8)e.beginPath(),e.arc(i+4,o,1.4,0,7),e.fill();e.fillStyle="rgba(0,0,0,0.08)";for(let i=0;i<256;i+=64)e.fillRect(i,0,1,64);let n=new Cn(t);return n.colorSpace=Ce,n.wrapS=In,n}function Ar(s=0){let n=Pn(512,640),i=n.getContext("2d");if(i.fillStyle="#efe9df",i.fillRect(0,0,512,640),s===0){let r=["#c96f4a","#2f4a5a","#e0b65a","#8aa39b"];for(let a=0;a<7;a++)i.fillStyle=r[a%4],i.globalAlpha=.85,i.beginPath(),i.arc(80+ct()*350,80+ct()*480,40+ct()*110,0,7),i.fill()}else{i.strokeStyle="#222",i.lineWidth=6,i.globalAlpha=.9,i.beginPath(),i.moveTo(40,500);for(let r=0;r<12;r++)i.lineTo(40+r*40,300+Math.sin(r*1.3)*120);i.stroke(),i.fillStyle="#c4553b",i.beginPath(),i.arc(360,180,70,0,7),i.fill()}let o=new Cn(n);return o.colorSpace=Ce,o}function sf(){let e=Pn(512,288),n=e.getContext("2d"),i=n.createLinearGradient(0,0,512,288);i.addColorStop(0,"#0d1a2a"),i.addColorStop(1,"#1d3550"),n.fillStyle=i,n.fillRect(0,0,512,288),n.fillStyle="rgba(255,255,255,0.85)",n.font="bold 30px sans-serif",n.fillText("SQUIRREL TV",40,70),n.font="20px sans-serif",n.fillStyle="rgba(255,255,255,0.6)",n.fillText("24/7 \xB7 live from the park",40,104),n.fillStyle="#8a5a35",n.beginPath(),n.ellipse(360,200,50,34,0,0,7),n.fill(),n.beginPath(),n.ellipse(310,160,40,70,-.6,0,7),n.fill();let o=new Cn(e);return o.colorSpace=Ce,o}function Tw(s=3072,t=1152){let e=Pn(s,t),n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,t*.62);i.addColorStop(0,"#5f9fd8"),i.addColorStop(.7,"#a9d0ec"),i.addColorStop(1,"#e6eef0"),n.fillStyle=i,n.fillRect(0,0,s,t);for(let c=0;c<22;c++){let h=ct()*s,d=t*(.08+ct()*.38),u=30+ct()*110,f=n.createRadialGradient(h,d,0,h,d,u);f.addColorStop(0,"rgba(255,255,255,0.7)"),f.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=f,n.beginPath(),n.ellipse(h,d,u*2.6,u*.5,0,0,7),n.fill()}let o=t*.6,r=n.createLinearGradient(0,o,0,t*.82);r.addColorStop(0,"#2f6f9e"),r.addColorStop(.55,"#3f97b0"),r.addColorStop(1,"#7fd0cf"),n.fillStyle=r,n.fillRect(0,o,s,t*.22);for(let c=0;c<1800;c++){let h=o+Math.pow(ct(),1.6)*t*.22,d=4+(h-o)*.12*ct();n.fillStyle=`rgba(255,255,255,${.15+ct()*.35})`,n.fillRect(ct()*s,h,d,1+(h-o)/120)}for(let c=0;c<3;c++){n.fillStyle=`rgba(255,255,255,${.55-c*.15})`,n.beginPath();let h=t*(.815+c*.012);n.moveTo(0,h);for(let d=0;d<=s;d+=24)n.lineTo(d,h+Math.sin(d*.01+c)*4+(ct()-.5)*3);n.lineTo(s,h+8),n.lineTo(0,h+8),n.fill()}let a=n.createLinearGradient(0,t*.83,0,t);a.addColorStop(0,"#e9d7b4"),a.addColorStop(1,"#d8c094"),n.fillStyle=a,n.fillRect(0,t*.83,s,t*.17);for(let c=0;c<900;c++){let h=ct()*s,d=t*(.9+ct()*.1),u=18+ct()*40;n.strokeStyle=`rgba(${110+ct()*50},${130+ct()*40},${70+ct()*30},0.9)`,n.lineWidth=1.5,n.beginPath(),n.moveTo(h,d),n.quadraticCurveTo(h+(ct()-.5)*20,d-u*.6,h+(ct()-.5)*30,d-u),n.stroke()}let l=new Cn(e);return l.colorSpace=Ce,l.anisotropy=8,l}function Aw(s=3072,t=1152){let e=Pn(s,t),n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,t*.7);i.addColorStop(0,"#7b95b8"),i.addColorStop(.6,"#c3cfdc"),i.addColorStop(1,"#efe3d6"),n.fillStyle=i,n.fillRect(0,0,s,t);let o=(l,c,h,d,u)=>{n.fillStyle=h,n.beginPath(),n.moveTo(0,t);let f=[];for(let p=0;p<=s;p+=16){let x=Vn(p/s*u,l*3,5)-.5,g=t*l-c*t*(.5+x*1.6+Math.sin(p/s*9+u)*.2);f.push([p,g]),n.lineTo(p,g)}if(n.lineTo(s,t),n.fill(),d){n.fillStyle="rgba(248,250,252,0.92)";for(let[p,x]of f){let g=t*l-x;g>c*t*.55&&n.fillRect(p-8,x,17,(g-c*t*.55)*.8+4)}}};o(.5,.3,"#8d9bb0",!0,3.1),o(.62,.22,"#71819a",!0,5.7),o(.78,.1,"#e9eef3",!1,8.3);for(let l=0;l<260;l++){let c=ct()*s,h=t*(.74+ct()*.26),d=40+(h/t-.7)*380*(.6+ct()*.5),u=28+ct()*20;n.fillStyle=`rgb(${u},${u+22},${u+14})`,n.beginPath(),n.moveTo(c,h-d),n.lineTo(c-d*.26,h),n.lineTo(c+d*.26,h),n.fill(),n.fillStyle="rgba(245,248,252,0.85)";for(let f=1;f<4;f++){let p=h-d+d*f*.25;n.beginPath(),n.moveTo(c,p-d*.08),n.lineTo(c-d*.06*f,p),n.lineTo(c+d*.06*f,p),n.fill()}}let r=n.createLinearGradient(0,t*.9,0,t);r.addColorStop(0,"rgba(240,244,248,0)"),r.addColorStop(1,"rgba(240,244,248,1)"),n.fillStyle=r,n.fillRect(0,t*.9,s,t*.1);let a=new Cn(e);return a.colorSpace=Ce,a.anisotropy=8,a}var xi=(s=0,t=0,e=0)=>new O(s,t,e),Be=s=>new O(s.x,s.y,s.z),Uh=class{constructor(t,e,n,i){this.scene=t,this.world=e,this.mats=n,this.emit=i,this.list=[],this.shards=[],this.maxShards=260,this.time=0}add(t){let e={...t,broken:!1,held:!1,knocked:!1,chewed:0,scored:{},id:this.list.length},n=t.mesh;n.traverse(r=>{r.isMesh&&(r.castShadow=t.castShadow!==!1,r.receiveShadow=!0)}),this.scene.add(n);let i=new qt({mass:t.mass??1,material:t.physMat||this.mats.prop,linearDamping:t.linDamp??.05,angularDamping:t.angDamp??.1}),o=0;if(t.shapes.length&&t.autoCom!==!1){for(let r of t.shapes)o+=r.offset?r.offset[1]:0;o/=t.shapes.length,Math.abs(o)<.02&&(o=0)}e.com=xi(0,o,0);for(let r of t.shapes){let a=r.offset||[0,0,0];i.addShape(r.shape,new E(a[0],a[1]-o,a[2]),r.quat)}return i.position.set(t.pos[0],t.pos[1]+o,t.pos[2]),t.rotY&&i.quaternion.setFromEuler(0,t.rotY,0),t.quat&&i.quaternion.copy(t.quat),i.allowSleep=!0,i.sleepSpeedLimit=.08,i.sleepTimeLimit=.6,i.userData={prop:e},this.world.addBody(i),i.sleep(),e.body=i,e.startPos=xi(t.pos[0],t.pos[1]+o,t.pos[2]),e.lastSafe=0,i.addEventListener("collide",r=>this.onCollide(e,r)),this.list.push(e),this.sync(e),e}sync(t){t.mesh.quaternion.copy(t.body.quaternion),t.mesh.position.copy(t.body.position),t.com&&t.com.y&&t.mesh.position.sub(t.com.clone().applyQuaternion(t.mesh.quaternion))}bodyFromMesh(t){let e=t.com?t.com.clone().applyQuaternion(t.mesh.quaternion):xi();t.body.position.set(t.mesh.position.x+e.x,t.mesh.position.y+e.y,t.mesh.position.z+e.z),t.body.quaternion.set(t.mesh.quaternion.x,t.mesh.quaternion.y,t.mesh.quaternion.z,t.mesh.quaternion.w)}onCollide(t,e){if(t.broken||t.held||!t.breakable||this.time<1.5)return;let n=Math.abs(e.contact.getImpactVelocityAlongNormal());n>t.breakable.threshold&&(t.pendingBreak=Math.max(t.pendingBreak||0,n))}upness(t){let e=new E(0,1,0);return t.body.quaternion.vmult(e).y}update(t){this.time+=t;for(let e of this.list)if(!e.removed){if(e.pendingBreak){this.shatter(e,e.pendingBreak),e.pendingBreak=0;continue}if(e.held||this.sync(e),!e.knocked&&!e.held&&e.knock){let n=e.body.position.distanceTo(new E(e.startPos.x,e.startPos.y,e.startPos.z)),i=e.startPos.y-e.body.position.y>.25,o=this.upness(e)<.45;(e.knock.tip&&o||e.knock.fall&&i||e.knock.move&&n>e.knock.move)&&(e.knocked=!0,this.emit("knock",e))}e.body.position.y<-2&&(e.body.position.set(e.startPos.x,1,e.startPos.z),e.body.velocity.setZero())}for(let e of this.shards)(e.body.sleepState!==qt.SLEEPING||e.held)&&(e.held||(e.mesh.position.copy(e.body.position),e.mesh.quaternion.copy(e.body.quaternion)))}shatter(t,e=3){if(t.broken)return;t.broken=!0,t.removed=!0,this.sync(t);let n=t.mesh.position.clone(),i=new xn(t.body.quaternion.x,t.body.quaternion.y,t.body.quaternion.z,t.body.quaternion.w),o=Be(t.body.velocity);this.world.removeBody(t.body),this.scene.remove(t.mesh);let r=t.breakable,a=[];if(r.lathe){let l=r.lathe,c=r.bands||(l.length>8?3:2),h=Math.ceil((l.length-1)/c);for(let d=0;d<c;d++){let u=l.slice(d*h,Math.min(l.length,(d+1)*h+1));if(u.length<2)continue;let f=ct()*1,p=r.sectors||5;for(let x=0;x<p;x++){let g=Math.PI*2/p*(.7+ct()*.6),m=new Ri(u,4,f,Math.min(g,Math.PI*2-(f-0)));f+=g,a.push({g:m,mat:r.mat})}}for(let d of r.extras||[])a.push({g:d.clone(),mat:r.extraMat||r.mat})}else{let l=r.count||9,c=r.size||.06;for(let h=0;h<l;h++){let d=new ca(c*(.5+ct()*.8),0);d.scale(1,r.flat?.25:.6+ct()*.5,.6+ct()*.8),d.translate((ct()-.5)*(r.spread||.2),ct()*(r.height||.2),(ct()-.5)*(r.spread||.2)),a.push({g:d,mat:r.mat})}}for(let l of a){let c=l.g;c.computeBoundingBox();let h=c.boundingBox.getCenter(xi()),d=c.boundingBox.getSize(xi());c.translate(-h.x,-h.y,-h.z);let u=new tt(c,l.mat);u.castShadow=!0,u.receiveShadow=!0;let f=h.clone().applyQuaternion(i).add(n);u.position.copy(f),u.quaternion.copy(i),this.scene.add(u);let p=new qt({mass:.05,material:this.mats.shard,linearDamping:.1,angularDamping:.2});p.addShape(new pn(new E(Math.max(.008,d.x/2),Math.max(.006,d.y/2),Math.max(.008,d.z/2)))),p.position.set(f.x,f.y+.01,f.z),p.quaternion.set(i.x,i.y,i.z,i.w);let x=h.clone().applyQuaternion(i);x.y=0,x.normalize(),p.velocity.set(o.x*.4+x.x*(.6+ct()*1.4),Math.abs(o.y)*.2+ct()*1.6,o.z*.4+x.z*(.6+ct()*1.4)),p.angularVelocity.set((ct()-.5)*18,(ct()-.5)*18,(ct()-.5)*18),p.allowSleep=!0,p.sleepSpeedLimit=.06,p.sleepTimeLimit=.4,this.world.addBody(p);let g={mesh:u,body:p,from:t,isShard:!0,name:"a piece of "+t.name.replace(/^(the|a|an) /,"")};p.userData={shard:g},this.shards.push(g)}for(;this.shards.length>this.maxShards;){let l=this.shards.shift();this.world.removeBody(l.body),this.scene.remove(l.mesh)}this.emit("break",t,n,e)}removeShard(t){let e=this.shards.indexOf(t);e>=0&&this.shards.splice(e,1),this.world.removeBody(t.body),this.scene.remove(t.mesh)}},Oh=class{constructor(t){this.scene=t,this.list=[],this.tex={soil:[Uo([.22,.15,.09],256,.5,.4),Uo([.25,.17,.1],256,.6,.5)],water:[Uo([.55,.6,.65],256,.4)],mud:[Uo([.3,.2,.12],128,.5)],paw:[nf()],trash:[Uo([.45,.4,.3],128,.7,.6)]},this.geo=new Le(1,1),this.geo.rotateX(-Math.PI/2)}add(t,e,n,i,o=.5,r=5,a=ct()*6.28){let l=this.tex[t],c=t==="water",h=new St({map:l[Math.floor(ct()*l.length)],transparent:!0,depthWrite:!1,roughness:c?.05:.95,metalness:0,opacity:c?.55:.95,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),d=new tt(this.geo,h);d.position.set(e,n+.003+this.list.length*1e-5,i),d.rotation.y=a,d.scale.set(o,1,o*(.8+ct()*.4)),d.receiveShadow=!0,this.scene.add(d);let u={mesh:d,kind:t,weight:r,amount:1,baseOpacity:h.opacity};return this.list.push(u),this.list.length>400&&this.remove(this.list[0]),u}remove(t){this.scene.remove(t.mesh),t.mesh.material.dispose(),this.list.splice(this.list.indexOf(t),1)}clean(t,e,n,i){let o=0;for(let r of[...this.list]){let a=r.mesh.position.x-t,l=r.mesh.position.z-e;a*a+l*l<(n+r.mesh.scale.x*.4)**2&&(r.amount-=i,o++,r.mesh.material.opacity=Math.max(0,r.amount)*r.baseOpacity,r.amount<=.02&&this.remove(r))}return o}nearest(t,e,n){let i=null,o=n*n;for(let r of this.list){let a=r.mesh.position.x-t,l=r.mesh.position.z-e,c=a*a+l*l;c<o&&(o=c,i=r)}return i}},kh=class{constructor(t,e=900){this.max=e;let n=new Le(1,1);this.mat=new St({color:16777215,roughness:.9,side:We,vertexColors:!1}),this.mesh=new vs(n,this.mat,e),this.mesh.instanceColor=new Vs(new Float32Array(e*3),3),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,t.add(this.mesh),this.p=[],this.m=new de,this.q=new xn,this.e=new vn,this.s=xi(),this.onLand=null}spawn(t,e,n,i={}){for(let o=0;o<n;o++){this.p.length>=this.max&&this.p.shift();let r=i.speed??2,a=i.color||[1,1,1],l=.85+ct()*.3;this.p.push({kind:t,pos:e.clone().add(xi((ct()-.5)*(i.spread||.1),ct()*.05,(ct()-.5)*(i.spread||.1))),vel:xi((ct()-.5)*r,ct()*r*(i.up??1),(ct()-.5)*r).add(i.vel||xi()),rot:xi(ct()*6,ct()*6,ct()*6),spin:xi((ct()-.5)*10,(ct()-.5)*10,(ct()-.5)*10),size:(i.size||.03)*(.6+ct()*.8),life:i.life??3,age:0,col:[a[0]*l,a[1]*l,a[2]*l],drag:t==="feather"?3.5:t==="dust"?2:.2,grav:t==="feather"?.6:t==="dust"?-.1:9.8,floor:i.floor??0,landed:!1})}}update(t){let e=performance.now()*.001,n=0;for(let i=this.p.length-1;i>=0;i--){let o=this.p[i];if(o.age+=t,o.age>o.life){this.p.splice(i,1);continue}o.landed||(o.vel.y-=o.grav*t,o.vel.multiplyScalar(Math.exp(-o.drag*t)),o.kind==="feather"&&(o.vel.x+=Math.sin(e*3+i)*t*.8,o.vel.z+=Math.cos(e*2.3+i)*t*.8),o.pos.addScaledVector(o.vel,t),o.rot.addScaledVector(o.spin,t),o.pos.y<o.floor+.004&&(o.pos.y=o.floor+.004,o.kind==="dust"?o.age=o.life:(o.landed=!0,o.rot.x=-Math.PI/2,o.rot.z=0,this.onLand&&this.onLand(o))))}for(let i of this.p){let o=i.kind==="dust"?1-i.age/i.life:Math.min(1,(i.life-i.age)*2);this.e.set(i.rot.x,i.rot.y,i.rot.z),this.q.setFromEuler(this.e);let r=i.size*(i.kind==="dust"?1+i.age*3:1)*Math.max(.01,o);this.s.set(r,i.kind==="feather"?r*2.2:r,r),this.m.compose(i.pos,this.q,this.s),this.mesh.setMatrixAt(n,this.m),this.mesh.instanceColor.setXYZ(n,i.col[0],i.col[1],i.col[2]),n++}this.mesh.count=n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}},Hh=class{constructor(t){this.max=700,this.pts=[];let e=new Ge;e.setAttribute("position",new Qe(new Float32Array(this.max*2*3),3)),e.setAttribute("normal",new Qe(new Float32Array(this.max*2*3),3)),e.setAttribute("uv",new Qe(new Float32Array(this.max*2*2),2));let n=[];for(let o=0;o<this.max-1;o++){let r=o*2;n.push(r,r+2,r+1,r+1,r+2,r+3)}e.setIndex(n),e.setDrawRange(0,0);let i=Xa();i.repeat.set(1,1),this.mesh=new tt(e,new St({map:i,roughness:.95,side:We,polygonOffset:!0,polygonOffsetFactor:-1})),this.mesh.receiveShadow=!0,this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),this.length=0}add(t,e){let n=this.pts[this.pts.length-1];if(n&&n.distanceTo(t)<.09||this.pts.length>=this.max)return 0;let i=n?n.distanceTo(t):0,o=t.clone();return o.y=e+.004+Math.max(0,Math.sin(this.pts.length*1.7))*.01,this.pts.push(o),this.length+=i,this.rebuild(),i}eatNear(t,e,n){let i=0;for(let o=this.pts.length-1;o>=0;o--){let r=this.pts[o];(r.x-t)**2+(r.z-e)**2<n*n&&(this.pts.splice(o,1),i++)}return i&&(this.length=Math.max(0,this.length-i*.1),this.rebuild()),i}visibleLength(){return this.pts.length*.1}rebuild(){let t=this.mesh.geometry.attributes.position.array,e=this.mesh.geometry.attributes.normal.array,n=this.mesh.geometry.attributes.uv.array,i=this.pts.length,o=0;for(let a=0;a<i;a++){let l=this.pts[a],c=this.pts[Math.max(0,a-1)],h=this.pts[Math.min(i-1,a+1)],d=h.x-c.x,u=h.z-c.z,f=Math.hypot(d,u)||1;d/=f,u/=f;let p=.055,x=Math.sin(a*.9)*.3;t[a*6]=l.x-u*p,t[a*6+1]=l.y+x*.01,t[a*6+2]=l.z+d*p,t[a*6+3]=l.x+u*p,t[a*6+4]=l.y-x*.01,t[a*6+5]=l.z-d*p;for(let g=0;g<2;g++)e[a*6+g*3]=0,e[a*6+g*3+1]=1,e[a*6+g*3+2]=0;a>0&&(o+=this.pts[a].distanceTo(this.pts[a-1])),n[a*4]=o*2,n[a*4+1]=0,n[a*4+2]=o*2,n[a*4+3]=1}let r=this.mesh.geometry;r.attributes.position.needsUpdate=!0,r.attributes.normal.needsUpdate=!0,r.attributes.uv.needsUpdate=!0,r.setDrawRange(0,Math.max(0,(i-1)*6))}},Vh=class{constructor(t,{cx:e,cz:n,w:i,d:o,top:r,bed:a,mat:l}){this.nx=15,this.nz=17,this.bed=a,this.geo=new Le(i,o,this.nx-1,this.nz-1),this.geo.rotateX(-Math.PI/2),this.mesh=new tt(this.geo,l),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh);let c=this.geo.attributes.position;this.p=[],this.o=[];for(let h=0;h<c.count;h++){let d=c.getX(h)+e,u=c.getZ(h)+n,f=r+.04,p=Math.max(a.x0-d,d-a.x1,0),x=Math.max(a.z0-u,u-a.z1,0);(p>0||x>0)&&(f=r-Math.max(p,x)*1),this.p.push(xi(d,f,u)),this.o.push(xi(d,f,u))}this.rest=i/(this.nx-1),this.restZ=o/(this.nz-1),this.grab=-1,this.dogSpheres=[];for(let h=0;h<40;h++)this.step(1/60);for(let h=0;h<this.p.length;h++)this.o[h].copy(this.p[h]);this.write()}idx(t,e){return e*this.nx+t}nearestIndex(t,e){let n=-1,i=e*e;for(let o=0;o<this.p.length;o++){let r=this.p[o].distanceToSquared(t);r<i&&(i=r,n=o)}return n}offBedFraction(){let t=this.bed,e=0;for(let n of this.p)(n.x<t.x0||n.x>t.x1||n.z<t.z0||n.z>t.z1||n.y<t.top-.15)&&e++;return e/this.p.length}step(t,e){let n=-9.8*t*t;for(let o=0;o<this.p.length;o++){if(o===this.grab&&e)continue;let r=this.p[o],a=this.o[o],l=(r.x-a.x)*.97,c=(r.y-a.y)*.97,h=(r.z-a.z)*.97;a.copy(r),r.x+=l,r.y+=c+n,r.z+=h}this.grab>=0&&e&&(this.p[this.grab].copy(e),this.o[this.grab].copy(e));let i=this.bed;for(let o=0;o<5;o++){for(let r=0;r<this.nz;r++)for(let a=0;a<this.nx;a++){let l=this.idx(a,r);a<this.nx-1&&this.constrain(l,this.idx(a+1,r),this.rest),r<this.nz-1&&this.constrain(l,this.idx(a,r+1),this.restZ),a<this.nx-2&&o%2===0&&this.constrain(l,this.idx(a+2,r),this.rest*2,.3),r<this.nz-2&&o%2===0&&this.constrain(l,this.idx(a,r+2),this.restZ*2,.3)}for(let r=0;r<this.p.length;r++){let a=this.p[r];if(a.y<.012){a.y=.012;let c=this.o[r];c.x+=(a.x-c.x)*.5,c.z+=(a.z-c.z)*.5}let l=.03;if(a.x>i.x0-l&&a.x<i.x1+l&&a.z>i.z0-l&&a.z<i.z1+l&&a.y<i.top+.02&&a.y>.12){let c=i.top+.02-a.y,h=a.x-(i.x0-l),d=i.x1+l-a.x,u=a.z-(i.z0-l),f=i.z1+l-a.z,p=Math.min(c,h,d,u,f);if(p===c){a.y=i.top+.02;let x=this.o[r];x.x+=(a.x-x.x)*.3,x.z+=(a.z-x.z)*.3}else p===h?a.x=i.x0-l:p===d?a.x=i.x1+l:p===u?a.z=i.z0-l:a.z=i.z1+l}for(let c of this.dogSpheres){let h=a.x-c.x,d=a.y-c.y,u=a.z-c.z,f=h*h+d*d+u*u;if(f<c.r*c.r&&f>1e-8){let p=Math.sqrt(f),x=(c.r-p)/p;a.x+=h*x,a.y+=d*x,a.z+=u*x}}}this.grab>=0&&e&&this.p[this.grab].copy(e)}}constrain(t,e,n,i=1){let o=this.p[t],r=this.p[e],a=r.x-o.x,l=r.y-o.y,c=r.z-o.z,h=Math.hypot(a,l,c)||1e-6;if(h<n*.9&&i<1)return;let d=(h-n)/h*.5*i,u=t===this.grab?0:1,f=e===this.grab?0:1,p=u+f||1;o.x+=a*d*2*u/p,o.y+=l*d*2*u/p,o.z+=c*d*2*u/p,r.x-=a*d*2*f/p,r.y-=l*d*2*f/p,r.z-=c*d*2*f/p}write(){let t=this.geo.attributes.position;for(let e=0;e<this.p.length;e++)t.setXYZ(e,this.p[e].x,this.p[e].y,this.p[e].z);t.needsUpdate=!0,this.geo.computeVertexNormals(),this.geo.computeBoundingSphere()}update(t,e){for(let i=0;i<2;i++)this.step(Math.min(t,1/30)/2*1,e);this.write()}};var As=(s=0,t=0,e=0)=>new O(s,t,e),bt=(s,t)=>new Et(s,t),Gh=(s,t,e)=>new pn(new E(s/2,t/2,e/2)),ss={x0:-7,x1:7,z0:-5,z1:5,h:2.75},Xe=null,$e=null,Rw={living:[-5,-1.9],dogbed:[-5.9,.25],plant:[-5.3,-3.65],credenza:[-1.6,-4.6],kitchen:[4.95,-1.95],dining:[1.6,-3.6],bedroom:[-5.2,3.15],bath:[.15,3.6],hall:[4.45,4.6]};function ei(s){let t=Rw[s],e=Xe.blocks?.[s]||{},n=e.at||t,i=(e.rot||0)*Math.PI/2;$e={ax:t[0],az:t[1],tx:n[0],tz:n[1],a:i,c:Math.round(Math.cos(i)),s:Math.round(Math.sin(i))}}function Rr(s,t){if(!$e)return[s,t];let e=s-$e.ax,n=t-$e.az;return[$e.tx+e*$e.c+n*$e.s,$e.tz-e*$e.s+n*$e.c]}function of(s,t,e){let[n,i]=Rr(s,e);return[n,t,i]}function Ya(s,t,e,n){let[i,o]=Rr(s,e),[r,a]=Rr(t,n);return{x0:Math.min(i,r),x1:Math.max(i,r),z0:Math.min(o,a),z1:Math.max(o,a)}}function Cw({W:s,add:t,mbox:e,solid:n,V:i}){let o=new tt(new Ae(1,40,16),new Qt({color:15921126,roughness:.25,clearcoat:1}));o.scale.set(.27,1.05,.035),o.position.set(-6.86,1.02,2.3),o.rotation.z=-.16,t(o);let r=new tt(new Ae(1,40,16),new Qt({color:3116976,roughness:.3,clearcoat:1}));r.scale.set(.06,1,.037),r.position.copy(o.position),r.rotation.copy(o.rotation),t(r),n([[.12,2,.6,-6.86,1,2.3]]);let a=new St({color:16052714,roughness:.7}),l=new St({color:13780271,roughness:.7});for(let c=0;c<4;c++){let h=new tt(new Ze(.24,.07,14,24,Math.PI/2),c%2?l:a);h.rotation.set(0,-Math.PI/2,c*Math.PI/2),h.position.set(6.94,1.65,.45),t(h)}}function Pw({W:s,add:t,mbox:e,solid:n,TX:i,V:o}){let l=i.stoneTiles(512,5,[.62,.6,.57]),c=new St({...l,roughness:.95});e(1.7,1.15,.5,c,-4.8,.575,.72,.02),e(1.2,1.6,.36,c,-4.8,1.95,.72+.07,.02),e(1.9,.08,.6,new St({color:5979174,roughness:.7}),-4.8,1.19,.72-.02,.01);let h=e(.9,.62,.06,new St({color:854279,roughness:1}),-4.8,.45,.72-.23,.01);h.castShadow=!1;let d=new St({color:4861725,roughness:.95});for(let[x,g]of[[-.18,.25],[.16,-.3],[0,.05]]){let m=new tt(new ve(.06,.06,.6,10),d);m.rotation.z=Math.PI/2,m.rotation.y=g,m.position.set(-4.8+x,.2+(x===0?.08:0),.72-.33),t(m)}let u=new On({color:16752704,transparent:!0,opacity:.85,blending:To,depthWrite:!1}),f=[];for(let x=0;x<5;x++){let g=new tt(new ji(.07+x%2*.03,.34,10),u);g.position.set(-4.8-.24+x*.12,.42,.72-.34),g.castShadow=!1,g.receiveShadow=!1,t(g),f.push(g)}let p=new Zi(16747068,3.2,6,2);p.position.set(-4.8,.55,.72-.7),t(p),n([[1.7,1.15,.5,-4.8,.575,.72]]);for(let x=0;x<6;x++){let g=new tt(new ve(.055,.055,.45,9),d);g.rotation.x=Math.PI/2,g.position.set(-4.8+1.15+x%3*.12-(x>2?.06:0),.06+(x>2?.1:0),.72-.05),t(g)}n([[.4,.24,.45,-4.8+1.2,.12,.72-.05]]),s.fx=x=>{let g=.75+Math.sin(x*11)*.08+Math.sin(x*17.3)*.06+Math.sin(x*5.1)*.08;p.intensity=3.2*g,f.forEach((m,v)=>{m.scale.set(1,.75+Math.sin(x*(9+v)+v)*.25,1),m.position.y=.42+Math.sin(x*(7+v))*.02})}}var Vi={apartment:{id:"apartment",name:"City apartment",blurb:"Glass, marble and a view over the city.",view:"cityView",theme:{wall:[.94,.93,.9],accent:[.55,.6,.52],floor:16777215},accentWall:"w",spawn:[-2.2,0,-1.2],robot:[-1,-.3],titleLook:[-3,-1.3],rooms:{kitchen:{x0:1.4,x1:7,z0:-5,z1:1},bedroom:{x0:-7,x1:-1.5,z0:1.1,z1:5}},tiles:[[1.4,7,-5,1,"k"],[1.8,7,1,5,"k"],[-1.5,1.8,2.2,5,"b"]],walls:[[-7,1,-2.7,1],[-1.7,1,-1.44,1],[-2.7,1,-1.7,1,.6,2.15],[-1.5,1,-1.5,5],[-1.5,2.2,-.7,2.2],[.2,2.2,1.8,2.2],[-.7,2.2,.2,2.2,.6,2.15],[1.8,2.2,1.8,5]],blocks:{}},beach:{id:"beach",name:"Beach house",blurb:"White walls, a sea view and sand on everything.",view:"beachView",theme:{wall:[.97,.97,.95],accent:[.42,.62,.7],floor:16182492},accentWall:"e",spawn:[1.8,0,0],robot:[-1.4,.3],titleLook:[3,-2.5],rooms:{kitchen:{x0:-7,x1:-1.4,z0:-5,z1:1},bedroom:{x0:2.5,x1:7,z0:1,z1:5}},tiles:[[-7,-1.4,-5,1,"k"],[-7,-2.4,1,5,"k"],[-.8,2.5,2.2,5,"b"]],walls:[[2.5,1,2.5,5],[2.5,1,5.3,1],[6.3,1,7,1],[5.3,1,6.3,1,.6,2.15],[-.8,2.2,-.8,5],[-.8,2.2,0,2.2],[.9,2.2,2.5,2.2],[0,2.2,.9,2.2,.6,2.15]],blocks:{kitchen:{at:[-4.95,-1.95],rot:2},living:{at:[5,-1.9],rot:2},plant:{at:[5.4,-4.2]},dogbed:{at:[4.4,.45]},credenza:{at:[1,-4.6]},dining:{at:[.2,-2]},bedroom:{at:[4.3,3.15]},bath:{at:[.85,3.6]},hall:{at:[-4.6,4.6]}},extra:Cw,mood:{sun:1.12,env:1.15,sky:15003898}},cabin:{id:"cabin",name:"Mountain cabin",blurb:"Snow outside, a log fire inside, wood everywhere.",view:"snowView",theme:{wall:[.62,.45,.3],accent:[.6,.58,.55],floor:11766376,planks:!0},accentWall:"w",spawn:[-1,0,-.6],robot:[.2,.4],titleLook:[-3.6,-1],rooms:{kitchen:{x0:1.3,x1:7,z0:.85,z1:5},bedroom:{x0:3.1,x1:7,z0:-5,z1:-.55}},tiles:[[1.3,7,.85,5,"k"],[-2.4,.9,2.2,5,"b"]],walls:[[-7,1,-3.4,1],[-2.4,1,-2.4,5],[-2.4,2.2,-1.6,2.2],[-.7,2.2,.9,2.2],[-1.6,2.2,-.7,2.2,.6,2.15],[.9,2.2,.9,5],[3.1,-5,3.1,-2.2],[3.1,-1.3,3.1,-.55],[3.1,-2.2,3.1,-1.3,.6,2.15],[3.1,-.55,7,-.55]],blocks:{kitchen:{at:[4.1,2.9],rot:3},bedroom:{at:[5.1,-2.4],rot:1},dining:{at:[.9,-2.2]},credenza:{at:[-1.2,-4.6]},dogbed:{at:[-6.3,.4]},bath:{at:[-.75,3.6]},hall:{at:[-4.86,4.6]}},extra:Pw,mood:{sun:.72,env:.8,lamps:1.5,cool:!0}}};function vi(s,t,e){let n={};for(let i in s){let o=s[i].clone();o.needsUpdate=!0,o.repeat.set(t,e),o.wrapS=o.wrapT=In,n[i]=o}return n}function k0(s,t,e,n,i="apartment"){Xe=Vi[i]||Vi.apartment,$e=null;let o={mapId:Xe.id,mapName:Xe.name,hideZones:[],colliders:[],walls:[],lamps:[],floorRegions:[],surfaces:[],spawn:As(...Xe.spawn),spawnYaw:Xe.spawnYaw??Math.PI,rooms:Xe.rooms,robotStart:Xe.robot,titleLook:Xe.titleLook,mood:Xe.mood||{}},r=new ae;s.add(r);let a=r,l=Xe.theme,c=B=>{let J=Ya(B.x0,B.x1,B.z0,B.z1);o.hideZones.push({...B,...J})},h=(B,J,X,Q,ht,et)=>o.surfaces.push({zone:B,...Ya(J,X,Q,ht),top:et}),d=(B,J)=>{ei(B);let X=new ae;X.position.set($e.tx,0,$e.tz),X.rotation.y=$e.a,a.add(X);let Q=new ae;Q.position.set(-$e.ax,0,-$e.az),X.add(Q),a=Q,J(),a=r,$e=null},u=qa(1024),f=new Qt({...vi(u,14/1.25,10/1.25),color:l.floor??16777215,roughness:1,clearcoat:.25,clearcoatRoughness:.35}),p=Tr(512,2,[.8,.79,.76]),x=(B,J)=>new Qt({...vi(p,B/1.2,J/1.2),roughness:1,clearcoat:.15}),g=Tr(512,4,[.42,.44,.43]),m=zh(l.wall),v=new St({...vi(m,3,1.5),roughness:.92}),b=zh(l.accent),y=new St({...vi(b,3,1.5),roughness:.9}),w=new Qt({map:tf(512).map,roughness:.18,clearcoat:.5,clearcoatRoughness:.1}),S=new Qt({color:15724008,roughness:.38,clearcoat:.35,clearcoatRoughness:.3}),A=new Qt({color:4016704,roughness:.5,clearcoat:.2}),P=qa(512),_=new Qt({map:P.map,normalMap:P.normalMap,roughness:.55,clearcoat:.3}),M=new Qt({map:P.map,color:6965813,roughness:.5,clearcoat:.3}),R=new St({color:1776411,roughness:.35,metalness:.85}),N=new St({color:13148513,roughness:.28,metalness:1}),I=new St({color:12106943,roughness:.25,metalness:1}),U=_n([.6,.58,.54],512,110),z=new St({...vi(U,2,2),roughness:.95}),L=_n([.72,.52,.36],256,60),K=new St({...L,roughness:.95}),V=_n([.28,.36,.38],256,60),$=new St({...V,roughness:.95}),dt=_n([.9,.88,.84],512,140),yt=new St({...vi(dt,2,2),roughness:.95,side:We}),rt=new St({...vi(_n([.82,.84,.86],256,120),2,2),roughness:.95}),Xt=ef(1024),Yt=new St({...Xt,roughness:1}),jt=new Qt({color:16777215,roughness:.02,metalness:0,transparent:!0,opacity:.12,envMapIntensity:1.5,depthWrite:!1}),nt=B=>new Qt({color:B,roughness:.18,clearcoat:.8,clearcoatRoughness:.1}),at=new Qt({color:15660789,roughness:.03,transparent:!0,opacity:.28,side:We,depthWrite:!1,clearcoat:1}),pt=(B,J=a)=>(B.castShadow=!0,B.receiveShadow=!0,J.add(B),B),mt=(B,J,X,Q,ht,et,ut,At=.01,Tt=0)=>{let ft=At>0?new Hn(B,J,X,2,Math.min(At,B/2,J/2,X/2)):new ze(B,J,X),Ot=new tt(ft,Q);return Ot.position.set(ht,et,ut),Ot.rotation.y=Tt,pt(Ot)},wt=(B,J={})=>{let X=new qt({mass:0,material:J.mat||e.static});for(let[Q,ht,et,ut,At,Tt]of B){let[ft,Ot]=Rr(ut,Tt),G=$e&&$e.s!==0;X.addShape(Gh(G?et:Q,ht,G?Q:et),new E(ft,At,Ot))}return t.addBody(X),o.colliders.push(X),X},Y=new tt(new Le(14,10),f);Y.rotation.x=-Math.PI/2,Y.receiveShadow=!0,a.add(Y);let he=new qt({mass:0,material:e.floor});he.addShape(new Mh),he.quaternion.setFromEuler(-Math.PI/2,0,0),t.addBody(he);let k=(B,J,X,Q,ht)=>{let et=new tt(new Le(J-B,Q-X),ht);et.rotation.x=-Math.PI/2,et.position.set((B+J)/2,.002,(X+Q)/2),et.receiveShadow=!0,a.add(et),o.floorRegions.push({x0:B,x1:J,z0:X,z1:Q,type:"tile"})};for(let[B,J,X,Q,ht]of Xe.tiles)k(B,J,X,Q,ht==="b"?new Qt({...vi(g,(J-B)/.6,(Q-X)/.6),roughness:1,clearcoat:.2}):x(J-B,Q-X));let Wt=ss.h;if(l.planks){let B=qa(1024);v.map=vi(B,2.2,3.2).map,v.normalMap=vi(B,2.2,3.2).normalMap,v.color.setHex(14135433),v.roughness=.85;let J=Tr(512,6,[.66,.64,.6]);y.map=vi(J,4,1.4).map,y.color.setHex(16777215)}let Bt=(B,J,X,Q,ht=v,et=.12,ut=Wt,At=0)=>{let Tt=Math.hypot(X-B,Q-J),ft=new tt(new ze(Tt,ut,et),ht);ft.position.set((B+X)/2,At+ut/2,(J+Q)/2),ft.rotation.y=-Math.atan2(Q-J,X-B),pt(ft);let Ot=new qt({mass:0,material:e.static});Ot.addShape(Gh(Tt,ut,et)),Ot.position.copy(ft.position),Ot.quaternion.copy(ft.quaternion),t.addBody(Ot),o.walls.push(ft),At===0&&ut>1&&(o.wallSegs||=[]).push([B,J,X,Q]);let G=new tt(new ze(Tt,.08,et+.02),S);return G.position.copy(ft.position),G.position.y=At+.04,G.rotation.copy(ft.rotation),At===0&&pt(G),ft};Bt(-7,-5.06,7,-5.06,v,.12,.12,0),Bt(-7,-5.06,7,-5.06,v,.12,.2,2.55);for(let B=-7;B<=7.01;B+=1.75){let J=new tt(new ze(.06,2.45,.1),l.planks?M:R);J.position.set(B,1.33,-5.04),pt(J)}let zt=new tt(new ze(14,.05,.08),l.planks?M:R);zt.position.set(0,2.1,-5.04),pt(zt);let Ct=new tt(new Le(14,2.45),jt);Ct.position.set(0,1.33,-5.02),Ct.castShadow=!1,a.add(Ct);let xe=new qt({mass:0,material:e.static});xe.addShape(Gh(14,2.6,.1)),xe.position.set(0,1.3,-5.06),t.addBody(xe);let Ut=new tt(new Le(40,15),new On({map:Fh[Xe.view](),toneMapped:!0}));Ut.position.set(0,2.5,-16),a.add(Ut);let Zt=new tt(new ze(14,.15,2),Xe.id==="apartment"?new St({color:10131088,roughness:.9}):Xe.id==="cabin"?new St({color:15856887,roughness:.85}):new St({color:13218707,roughness:.9}));Zt.position.set(0,-.08,-6.1),Zt.receiveShadow=!0,a.add(Zt);let be=Xe.id==="apartment"?R:new St({color:Xe.id==="cabin"?5979174:15921128,roughness:.7}),Se=new tt(new ze(14,.04,.04),be);Se.position.set(0,1,-7.05),pt(Se);for(let B=-7;B<=7;B+=Xe.id==="apartment"?.12:.4){let J=new tt(new ze(Xe.id==="apartment"?.015:.05,1,Xe.id==="apartment"?.015:.05),be);J.position.set(B,.5,-7.05),a.add(J)}Bt(-7.06,-5,-7.06,5,Xe.accentWall==="w"?y:v),Bt(7.06,-5,7.06,5,Xe.accentWall==="e"?y:v),Bt(-7,5.06,7,5.06);let D=o.walls.length;for(let[B,J,X,Q,ht,et]of Xe.walls)Bt(B,J,X,Q,v,.12,ht??Wt,et??0);o.interiorWalls=o.walls.slice(D-1);for(let[B,J,X,Q]of[[-7.7,0,1.2,12],[7.7,0,1.2,12],[0,5.7,16,1.2],[0,-5.7,16,1.2]]){let ht=new qt({mass:0,material:e.static});ht.addShape(Gh(X,6,Q)),ht.position.set(B,3,J),t.addBody(ht)}d("living",()=>{{let X=new ae;X.position.set(-3.2,0,-1.9),a.add(X);let Q=(ht,et,ut,At,Tt,ft,Ot=z,G=.06)=>{let xt=mt(ht,et,ut,Ot,At,Tt,ft,G);return a.remove(xt),X.add(xt),xt};Q(.95,.2,2.5,0,.22,0,z,.05),Q(.82,.14,1.16,-.05,.38,-.6,z,.07),Q(.82,.14,1.16,-.05,.38,.6,z,.07),Q(.25,.5,2.5,.37,.55,0,z,.1),Q(.95,.35,.2,0,.42,-1.25,z,.08),Q(.95,.35,.2,0,.42,1.25,z,.08);for(let[ht,et]of[[-.4,-1.15],[.4,-1.15],[-.4,1.15],[.4,1.15]])Q(.04,.12,.04,ht,.06,et,M,.01);wt([[.95,.35,2.7,-3.2,.3,-1.9],[.25,.75,2.5,-3.2+.37,.55,-1.9]]),c({name:"under the sofa",x0:-3.2-.47,x1:-3.2+.47,z0:-1.9-1.3,z1:-1.9+1.3,yMax:.12}),o.sofaSeat={...Ya(-3.2-.48,-3.2+.3,-1.9-1.2,-1.9+1.2),y:.45},h("sofa",-3.2-.48,-3.2+.48,-1.9-1.35,-1.9+1.35,.45)}{mt(.75,.05,1.3,M,-4.9,.4,-1.9,.02);for(let[X,Q]of[[-.32,-.6],[.32,-.6],[-.32,.6],[.32,.6]])mt(.04,.38,.04,R,-4.9+X,.19,-1.9+Q,.005);wt([[.75,.05,1.3,-4.9,.4,-1.9],[.05,.38,.05,-4.9-.32,.19,-1.9-.6],[.05,.38,.05,-4.9+.32,.19,-1.9-.6],[.05,.38,.05,-4.9-.32,.19,-1.9+.6],[.05,.38,.05,-4.9+.32,.19,-1.9+.6]]),o.coffeeTop=.425}{mt(.45,.42,2,_,-6.75,.36,-1.9,.02);for(let[X,Q]of[[-.15,-.9],[.15,-.9],[-.15,.9],[.15,.9]])mt(.03,.15,.03,R,-6.75+X,.075,-1.9+Q,.005);wt([[.45,.42,2,-6.75,.36,-1.9]]),c({name:"under the TV stand",x0:-6.75-.23,x1:-6.75+.23,z0:-1.9-1,z1:-1.9+1,yMax:.14})}{let B=new tt(new Le(3.4,2.5),Yt);B.rotation.x=-Math.PI/2,B.rotation.z=Math.PI/2,B.position.set(-4.6,.006,-1.9),B.receiveShadow=!0,a.add(B),o.floorRegions.push({...Ya(-5.85,-3.35,-3.6,-.2),type:"rug"})}}),d("credenza",()=>{{mt(1.9,.6,.45,M,-1.6,.45,-4.6,.015);for(let[X,Q]of[[-.85,-.15],[.85,-.15],[-.85,.15],[.85,.15]])mt(.03,.15,.03,N,-1.6+X,.075,-4.6+Q,.005);wt([[1.9,.6,.45,-1.6,.45,-4.6]]),c({name:"under the sideboard",x0:-1.6-.95,x1:-1.6+.95,z0:-4.6-.23,z1:-4.6+.23,yMax:.14}),o.credenzaTop=.75,h("sideboard",-1.6-.98,-1.6+.98,-4.6-.26,-4.6+.26,.75)}}),d("dogbed",()=>{{let X=new tt(new Ze(.42,.13,14,32),new St({..._n([.55,.45,.38],256,50),roughness:1}));X.rotation.x=-Math.PI/2,X.scale.set(1,.85,.9),X.position.set(-5.9,.11,.25),pt(X);let Q=new tt(new ve(.4,.4,.08,32),new St({..._n([.85,.8,.72],256,70),roughness:1}));Q.scale.set(1,1,.85),Q.position.set(-5.9,.04,.25),pt(Q),c({name:"in your dog bed",x0:-5.9-.42,x1:-5.9+.42,z0:.25-.36,z1:.25+.36,yMax:.6}),o.dogBed=As(-5.9,0,.25)}}),d("living",()=>{{let B=new tt(new Le(.9,1.15),new St({map:Ar(0),roughness:.8}));B.position.set(-6.975,1.7,-1.9),B.rotation.y=Math.PI/2,a.add(B),mt(.04,1.2,.95,R,-7.02,1.7,-1.9,.005);let J=new ae;J.position.set(-6.95,1.05,-1.9),J.rotation.y=Math.PI/2,a.add(J)}}),d("kitchen",()=>{{mt(.6,.86,4.6,S,6.68,.43,-2.3,.01),mt(.64,.04,4.62,w,6.68-.02,.88,-2.3,.005);for(let et=0;et<7;et++){let ut=-4.45+et*.66;mt(.01,.75,.003,new St({color:13618374}),6.68-.3,.45,ut,0),mt(.02,.02,.18,R,6.68-.31,.75,ut+.33,.005)}mt(.35,.8,4.6,S,6.82,1.85,-2.3,.01);let J=new tt(new Le(4.6,.55),new Qt({...vi(Tr(256,8,[.92,.93,.92]),4,.5),roughness:.3,clearcoat:.6}));J.position.set(6.99,1.18,-2.3),J.rotation.y=-Math.PI/2,a.add(J),mt(.5,.012,.6,new Qt({color:789516,roughness:.1,clearcoat:1}),6.68-.02,.905,-3.1,.004),mt(.01,.55,.58,new Qt({color:1118481,roughness:.15,clearcoat:1}),6.68-.305,.45,-3.1,0),mt(.42,.02,.55,I,6.68-.02,.905,-1.6,.01);let X=new tt(new Ze(.12,.012,8,20,Math.PI),I);X.position.set(6.82,1.02,-1.6),X.rotation.y=Math.PI/2,pt(X),mt(.75,2,.85,new St({color:13817044,roughness:.22,metalness:.75}),6.6,1,.45,.02),mt(.02,.6,.03,I,6.21,1.2,.15,.005),wt([[.64,.92,4.6,6.68,.46,-2.3],[.75,2,.85,6.6,1,.45]]),o.counterTop=.9,h("counter",6.68-.35,6.68+.35,-4.6,0,.9);let Q=3.9,ht=-1;mt(.95,.88,2.3,_,Q,.44,ht,.01),mt(1.05,.04,2.4,w,Q,.9,ht,.005),mt(.9,.06,2.2,A,Q,.03,ht,0),wt([[1.05,.92,2.4,Q,.46,ht]]),o.islandTop=.92,h("island",Q-.55,Q+.55,ht-1.2,ht+1.2,.92);for(let et of[-1.7,-.3]){let ut=new tt(new ve(.004,.004,.9,4),R);ut.position.set(Q,2.3,ht+et*.5+(et<-1?-.3:.3)),a.add(ut);let At=new tt(new Ae(.16,24,12,0,Math.PI*2,0,Math.PI/2),new St({color:13148513,metalness:1,roughness:.3,side:We}));At.position.set(Q,1.85,ut.position.z),pt(At);let Tt=new tt(new Ae(.045,12,8),new St({emissive:16767392,emissiveIntensity:6,color:16777215}));Tt.position.set(Q,1.83,ut.position.z),a.add(Tt),o.lamps.push({pos:As(...of(Q,1.75,ut.position.z)),color:16763274})}o.stools=[];for(let et of[-1.8,-1,-.2])o.stools.push(As(3.2,.33,ht+et+1-1))}}),d("dining",()=>{{mt(1.7,.045,.9,_,1.6,.75,-3.6,.015);for(let[X,Q]of[[-.75,-.38],[.75,-.38],[-.75,.38],[.75,.38]])mt(.05,.73,.05,R,1.6+X,.365,-3.6+Q,.005);wt([[1.7,.045,.9,1.6,.75,-3.6],...[[-.75,-.38],[.75,-.38],[-.75,.38],[.75,.38]].map(([X,Q])=>[.05,.73,.05,1.6+X,.365,-3.6+Q])]),o.diningTop=.775,o.dining=As(1.6,0,-3.6),h("table",1.6-.88,1.6+.88,-3.6-.48,-3.6+.48,.775)}}),d("bedroom",()=>{{mt(1.75,.28,2.15,_,-4.3,.32,3.85,.02);for(let[ht,et]of[[-.8,-1],[.8,-1],[-.8,1],[.8,1]])mt(.05,.18,.05,_,-4.3+ht,.09,3.85+et,.005);mt(1.62,.2,2,rt,-4.3,.52,3.85-.02,.06),mt(1.8,1,.08,new St({...vi(_n([.42,.45,.48],256,80),2,1),roughness:1}),-4.3,.6,4.96,.03);for(let ht of[-.42,.42])mt(.6,.14,.38,rt,-4.3+ht,.68,4.6,.06);wt([[1.75,.45,2.15,-4.3,.405,3.85],[1.8,1,.08,-4.3,.6,4.96]]),o.bed={...Ya(-4.3-.81,-4.3+.81,3.85-1.02,3.85+.98),top:.62},h("bed",-4.3-.9,-4.3+.9,3.85-1.1,3.85+1.1,.62),c({name:"under the bed",x0:-4.3-.85,x1:-4.3+.85,z0:3.85-1.05,z1:3.85+1.05,yMax:.17});{let[ht,et]=Rr(-4.3,3.6),ut=$e.s!==0;o.duvet=new Vh(s,{cx:ht,cz:et,w:ut?1.75:2,d:ut?2:1.75,top:.62,bed:o.bed,mat:yt})}mt(.5,.5,.42,M,-5.55,.25,4.72,.015),wt([[.5,.5,.42,-5.55,.25,4.72]]),o.nightTop=.5,mt(.62,2.3,1.8,S,-6.65,1.15,2.2,.01),wt([[.62,2.3,1.8,-6.65,1.15,2.2]]);let X=new tt(new Le(1.2,.8),new St({map:Ar(1),roughness:.8}));X.position.set(-4.3,1.75,4.99),X.rotation.y=Math.PI,a.add(X);let Q=new tt(new Le(1,2.2),new St({..._n([.85,.83,.78],256,30),roughness:1}));Q.rotation.x=-Math.PI/2,Q.position.set(-3,.005,3.7),Q.receiveShadow=!0,a.add(Q)}}),d("bath",()=>{{let X=nt(16185075),Q=new tt(new Ri([bt(0,0),bt(.15,0),bt(.17,.25),bt(.2,.4),bt(.18,.41),bt(0,.41)],28),X);Q.scale.set(1,1,1.25),Q.position.set(-.2,0,4.62-.08),pt(Q),mt(.4,.4,.18,X,-.2,.62,4.92,.04);let ht=new tt(new Ze(.16,.025,10,28),X);ht.rotation.x=-Math.PI/2,ht.scale.set(1,1.25,1),ht.position.set(-.2,.43,4.62-.08),pt(ht),wt([[.42,.42,.55,-.2,.21,4.62-.05],[.42,.42,.2,-.2,.62,4.92]]);let et=new tt(new ve(.008,.008,.16,8),I);et.rotation.x=Math.PI/2,et.position.set(.35,.62,4.95),a.add(et),o.tpSpot=As(.35,.62,4.85),mt(.5,.75,.9,A,1.5,.45,3.4,.01),mt(.52,.04,.92,w,1.5,.85,3.4,.005);let ut=new tt(new ve(.2,.15,.12,24),X);ut.position.set(1.48,.93,3.4),pt(ut);let At=new tt(new Le(.75,.9),new St({color:16777215,roughness:.02,metalness:1}));At.position.set(1.73,1.6,3.4),At.rotation.y=-Math.PI/2,a.add(At),wt([[.52,.88,.92,1.5,.44,3.4]]);let Tt=new tt(new ze(.02,2,1.1),jt);Tt.position.set(-.75,1,4.4),a.add(Tt),wt([[.04,2,1.1,-.75,1,4.4]]);let ft=new tt(new ze(.72,.04,1.1),X);ft.position.set(-1.12,.02,4.4),pt(ft)}}),d("hall",()=>{{mt(1.1,.45,.35,_,6.3,.225,4.7,.015),wt([[1.1,.45,.35,6.3,.225,4.7]]),mt(.9,.04,.06,R,6.3,1.7,4.98,.005);let ht=[bt(0,.34),bt(.05,.33),bt(.08,.3),bt(.19,.24),bt(.21,.18),bt(.19,0),bt(.2,-.3),bt(.23,-.52),bt(.22,-.55),bt(0,-.55)],et=new tt(new Ri(ht,40),new St({..._n([.36,.33,.3],512,120),roughness:1}));et.scale.set(1,1,.42),et.position.set(6.05,1.36,4.86),pt(et);let ut=new tt(new Ze(.09,.02,8,24,Math.PI),et.material);ut.rotation.z=Math.PI,ut.position.set(6.05,1.66,4.94),ut.scale.set(1,1.6,.6),pt(ut);let At=new tt(new Hn(.36,.4,.1,3,.03),new St({..._n([.82,.74,.6],256,70),roughness:1}));At.position.set(6.55,1.32,4.9),pt(At);let Tt=new tt(new Ze(.14,.012,6,24,Math.PI),At.material);Tt.position.set(6.55,1.5,4.9),pt(Tt);let ft=new tt(new Le(.56,.74),new St({map:Ar(1),roughness:.85}));ft.position.set(2.9,1.55,4.925),ft.rotation.y=Math.PI,a.add(ft),mt(.64,.82,.03,_,2.9,1.55,4.945,.004);let Ot=new tt(new Ri([bt(0,0),bt(.06,.004),bt(.09,.03),bt(.095,.045),bt(.088,.045),bt(.055,.012),bt(0,.01)],32),new Qt({color:3095098,roughness:.35,clearcoat:.6}));Ot.position.set(2.65,.87,4.83),pt(Ot);let G=new tt(new Ri([bt(0,0),bt(.05,0),bt(.07,.08),bt(.05,.2),bt(.03,.24),bt(.034,.26),bt(.025,.26)],32),new Qt({color:14273460,roughness:.7,clearcoat:.15}));G.position.set(3.18,.87,4.83),pt(G);let xt=new St({color:12098154,roughness:.9});for(let Mt=0;Mt<7;Mt++){let It=Mt*.9,gt=.45+ct()*.25,lt=new tt(new ve(.003,.004,gt,4),xt);lt.position.set(3.18+Math.cos(It)*.03,.87+.24+gt/2-.05,4.83+Math.sin(It)*.03),lt.rotation.set(Math.sin(It)*.25,0,-Math.cos(It)*.25),pt(lt);let Lt=new tt(new Ae(.03,8,6),xt);Lt.scale.set(.6,1.6,.6),Lt.position.set(lt.position.x-Math.cos(It)*.25*gt/2*-1,.87+.24+gt-.05,lt.position.z+Math.sin(It)*.25*gt/2),pt(Lt)}{let Mt=new tt(new Ri([bt(0,0),bt(.13,0),bt(.16,.34),bt(.15,.34),bt(0,.32)],32),new Qt({color:2829099,roughness:.6,clearcoat:.2}));Mt.position.set(5.4,0,4.72),pt(Mt);let It=new St({map:Bh(),alphaTest:.5,side:We,roughness:.5,color:9416320});for(let gt=0;gt<9;gt++){let lt=.55+ct()*.45,Lt=new Le(.09,lt,1,6);Lt.translate(0,lt/2,0);let $t=Lt.attributes.position;for(let fe=0;fe<$t.count;fe++){let ai=$t.getY(fe)/lt;$t.setX(fe,$t.getX(fe)*(1-ai*.7)),$t.setZ(fe,ai*ai*.06)}Lt.computeVertexNormals();let Ee=new tt(Lt,It);Ee.position.set(5.4+(ct()-.5)*.12,.3,4.72+(ct()-.5)*.12),Ee.rotation.y=gt*.7+ct(),Ee.rotation.z=(ct()-.5)*.25,Ee.castShadow=!0,pt(Ee)}}{let Mt=new St({color:1118481}),It=new tt(new ve(.004,.004,.55,4),Mt);It.position.set(4.45,Wt-.275,4.2),a.add(It);let gt=new tt(new Ae(.14,24,12,0,Math.PI*2,0,Math.PI/2),new St({color:14266986,metalness:.9,roughness:.3,side:We}));gt.position.set(4.45,Wt-.55,4.2),a.add(gt);let lt=new tt(new Ae(.045,12,8),new St({emissive:16765600,emissiveIntensity:3}));lt.position.set(4.45,Wt-.58,4.2),a.add(lt);let Lt=new Zi(16765088,1.6,4.5,2);Lt.position.set(4.45,Wt-.65,4.2),a.add(Lt)}mt(1,.04,.3,M,2.9,.85,4.83,.01),mt(.03,.85,.03,R,2.45,.42,4.83,0),mt(.03,.85,.03,R,3.35,.42,4.83,0),wt([[1,.04,.3,2.9,.85,4.83]]),o.hallTop=.87,h("furniture",2.4,3.4,4.65,5,.87)}let B=new ee;B.position.set(4,0,4.98),a.add(B);let J=mt(.95,2.15,.05,new Qt({color:3093811,roughness:.45,clearcoat:.3}),0,0,0,.005);a.remove(J),B.add(J),J.position.set(.475,1.075,0);let X=new tt(new ve(.012,.012,.16,10),N);X.rotation.z=Math.PI/2,X.position.set(.82,1,-.05),J.add(X),o.door=B,o.doorPos=As(...of(4.45,0,4.7)),o.ownerStart=As(...of(4.45,0,5.7)),mt(.06,2.2,.16,S,3.97,1.1,5,0),mt(.06,2.2,.16,S,4.98,1.1,5,0),mt(1.07,.06,.16,S,4.475,2.2,5,0);let Q=new tt(new Le(.9,.55),new St({..._n([.35,.3,.24],256,40),roughness:1}));Q.rotation.x=-Math.PI/2,Q.position.set(4.47,.008,4.55),Q.receiveShadow=!0,a.add(Q)});{let B=new Qt({color:15986662,roughness:.9,transparent:!0,opacity:.55,side:We,sheen:.6,sheenColor:new Pt(16777215),depthWrite:!1});for(let J of[-6.4,6.3]){let X=new Le(1.1,2.6,40,1),Q=X.attributes.position;for(let et=0;et<Q.count;et++)Q.setZ(et,Math.sin(Q.getX(et)*22)*.05);X.computeVertexNormals();let ht=new tt(X,B);ht.position.set(J,1.32,-4.9),ht.castShadow=!1,a.add(ht)}}Xe.extra&&Xe.extra({W:o,curP:a,add:pt,mbox:mt,solid:wt,scene:s,TX:Fh,wallM:v,accentM:y,oakM:_,walnutM:M,blackMetal:R,brass:N,lacquer:S,glassM:jt,ceramic:nt,V:As,v2:bt});let T=new va(16773596,4.2);T.castShadow=!0,T.shadow.mapSize.set(2048,2048);let F=T.shadow.camera;F.left=-9,F.right=9,F.top=8,F.bottom=-8,F.near=1,F.far=40,T.shadow.bias=-4e-4,T.shadow.normalBias=.02,T.shadow.radius=3,s.add(T),s.add(T.target),o.sun=T;let q=new ma(14674165,9074016,.55);s.add(q),o.hemi=q;let it=(new ya,null);for(let B of o.lamps){let J=new Zi(B.color,2.5,4.5,2);J.position.copy(B.pos),s.add(J),B.light=J}o.fills=[];for(let B of[-4.5,0,4.5]){let J=new xa(14543103,6,9,1.1,.9,1.5);J.position.set(B,2.4,-4.7),J.target.position.set(B,0,-1.5),s.add(J),s.add(J.target),o.fills.push(J)}return Iw(o,n,{ceramic:nt,glassM:jt,wineGlassM:at,brass:N,blackMetal:R,steel:I,cushionM:K,cushionM2:$,oakM:_,walnutM:M,lacquer:S}),$e=null,o.floorTypeAt=(B,J)=>{for(let X=o.floorRegions.length-1;X>=0;X--){let Q=o.floorRegions[X];if(B>Q.x0&&B<Q.x1&&J>Q.z0&&J<Q.z1)return Q.type}return"wood"},o.group=r,o}function to(s,t,e=32){let n=new Ri(s,e);return new tt(n,t)}var Dn=(s,t)=>new Mr(s,s,t,12);function Iw(s,t,e){let n=o=>{if($e){let[r,a]=Rr(o.pos[0],o.pos[2]);o={...o,pos:[r,o.pos[1],a],rotY:(o.rotY||0)+$e.a}}return t.add(o)};ei("credenza");{let o=[bt(0,0),bt(.07,0),bt(.11,.06),bt(.13,.16),bt(.12,.26),bt(.07,.36),bt(.05,.42),bt(.065,.47),bt(.06,.475)],r=e.ceramic(4157034),a=new ae,l=to(o,r,40);a.add(l);let c=new St({color:14272416,roughness:1});for(let h=0;h<6;h++){let d=new tt(new ve(.004,.004,.55,4),c);d.position.set((ct()-.5)*.04,.68,(ct()-.5)*.04),d.rotation.set((ct()-.5)*.5,0,(ct()-.5)*.5),a.add(d);let u=new tt(new Ae(.06,10,8),new St({color:15326400,roughness:1}));u.scale.set(.6,2.2,.6),u.position.set(d.position.x+Math.sin(d.rotation.z)*-.27,.95,d.position.z+Math.sin(d.rotation.x)*.27),a.add(u)}s.vase=n({name:"the vase",kind:"vase",mesh:a,mass:2.2,pos:[-1.05,s.credenzaTop+.001,-4.6],shapes:[{shape:Dn(.12,.47),offset:[0,.235,0]}],breakable:{threshold:2.2,lathe:o,mat:r,sectors:6,bands:3,points:600,slowmo:!0,mess:"water"},knock:{fall:!0},knockPts:0,evidence:4,grab:!1})}{let o=new ae,r=new tt(new Hn(.3,.38,.03,2,.006),e.blackMetal);o.add(r);let a=new tt(new Le(.24,.32),new St({map:Ar(0),roughness:.5}));a.position.z=.016,o.add(a),r.position.y=.19,a.position.y=.19,o.rotation.x=-.15,n({name:"the photo frame",kind:"frame",mesh:o,mass:.6,pos:[-2.1,s.credenzaTop,-4.62],shapes:[{shape:new pn(new E(.15,.19,.03)),offset:[0,.19,0]}],breakable:{threshold:2.6,count:10,size:.05,flat:!0,mat:e.glassM,points:250,spread:.3,height:.3},knock:{fall:!0},evidence:3,grabbable:!0})}let i=[9059118,3033692,14207395,3955259,2039583];for(let o=0;o<5;o++){let r=.2+ct()*.06,a=.15,l=.03+ct()*.02,c=new tt(new Hn(l,r,a,1,.004),new St({color:i[o],roughness:.7}));c.position.y=r/2;let h=new ae;h.add(c),n({name:"a book",kind:"book",mesh:h,mass:.4,pos:[-2.45+o*.045,s.credenzaTop,-4.6],shapes:[{shape:new pn(new E(l/2,r/2,a/2)),offset:[0,r/2,0]}],knock:{fall:!0},knockPts:40,evidence:1,grabbable:!0,chewable:150})}ei("plant");{let o=new ae,r=[bt(0,0),bt(.2,0),bt(.23,.04),bt(.25,.42),bt(.26,.45),bt(.23,.45),bt(.22,.43)],a=e.ceramic(14209734);a.roughness=.6,a.clearcoat=.1;let l=to(r,a,32);o.add(l);let c=new tt(new ra(.22,24),new St({color:2891540,roughness:1}));c.rotation.x=-Math.PI/2,c.position.y=.41,o.add(c);let h=new St({color:5916210,roughness:.9}),d=new St({map:Bh(),alphaTest:.5,side:We,roughness:.55}),u=new Le(.2,.26);u.translate(0,.13,0);for(let f=0;f<3;f++){let p=f*2.1,x=1.1+f*.25,g=new tt(new ve(.012,.018,x,6),h);g.position.set(Math.cos(p)*.06,.42+x/2,Math.sin(p)*.06),g.rotation.z=Math.cos(p)*.12,g.rotation.x=Math.sin(p)*.12,o.add(g);for(let m=0;m<9;m++){let v=new tt(u,d),b=.42+x*(.35+m/12);v.position.set(g.position.x+Math.cos(p)*.12*(b-.4),b,g.position.z+Math.sin(p)*.12*(b-.4)),v.rotation.set(-.6-ct()*.6,m*2.4+ct(),0,"YXZ"),v.castShadow=!0,o.add(v)}}s.plant=n({name:"the big plant",kind:"plant",mesh:o,mass:6,pos:[-5.3,0,-3.65],shapes:[{shape:Dn(.25,.45),offset:[0,.225,0]},{shape:Dn(.3,.9),offset:[0,1.2,0]}],knock:{tip:!0},knockPts:450,evidence:12,diggable:!0,mess:"soil"})}ei("living");{let o=new ae,r=new tt(new ve(.16,.18,.03,24),e.blackMetal);r.position.y=.015,o.add(r);let a=new tt(new ve(.012,.012,1.45,8),e.brass);a.position.y=.75,o.add(a);let l=new tt(new ve(.17,.23,.3,28,1,!0),new St({color:15920093,roughness:.9,side:We,emissive:16767392,emissiveIntensity:.25}));l.position.y=1.5,o.add(l);let c=new tt(new Ae(.04,10,8),new St({emissive:16765600,emissiveIntensity:4}));c.position.y=1.45,o.add(c),s.floorLamp=n({name:"the floor lamp",kind:"lamp",mesh:o,mass:4,pos:[-3.3,0,-3.5],shapes:[{shape:Dn(.17,.05),offset:[0,.025,0]},{shape:Dn(.03,1.3),offset:[0,.7,0]},{shape:Dn(.2,.3),offset:[0,1.5,0]}],knock:{tip:!0},knockPts:350,evidence:6,breakable:{threshold:6.5,count:8,size:.06,mat:new St({color:15920093,roughness:.9}),points:200}}),s.lampLight=new Zi(16763274,1.5,3.5,2),o.add(s.lampLight),s.lampLight.position.y=1.45}{let a=new Hn(.12,.42,.42,3,.06),l=[[-3.2+.2,.68,-1.9-.9,e.cushionM],[-3.2+.2,.68,-1.9+.9,e.cushionM2],[-3.2+.18,.66,-1.9+.1,e.cushionM]];s.cushions=[];for(let[c,h,d,u]of l){let f=new ae,p=new tt(a,u);f.add(p),p.rotation.z=.25,s.cushions.push(n({name:"a cushion",kind:"cushion",mesh:f,mass:.5,pos:[c,h,d],shapes:[{shape:new pn(new E(.08,.2,.2))}],grabbable:!0,chewable:400,chewFx:"feathers",evidence:4,homeZone:s.sofaSeat,knock:{move:.7},knockPts:60,angDamp:.4}))}}{let o=new ae,r=new tt(new Hn(.05,.02,.19,2,.008),new St({color:1381653,roughness:.4}));r.position.y=.01,o.add(r),n({name:"the TV remote",kind:"remote",mesh:o,mass:.15,pos:[-4.8,s.coffeeTop,-1.6],rotY:.4,shapes:[{shape:new pn(new E(.025,.01,.095)),offset:[0,.01,0]}],grabbable:!0,chewable:200,evidence:3,knock:{fall:!0},knockPts:30})}ei("kitchen");{let o=[bt(0,0),bt(.042,0),bt(.045,.005),bt(.046,.1),bt(.04,.1),bt(.039,.01),bt(0,.01)],r=[15921128,3100522,12935230];s.mugs=[];for(let a=0;a<3;a++){let l=e.ceramic(r[a]),c=new ae;c.add(to(o,l,24));let h=new tt(new Ze(.028,.007,8,14,Math.PI),l);h.rotation.z=-Math.PI/2,h.position.set(.046,.05,0),c.add(h),s.mugs.push(n({name:"a mug",kind:"mug",mesh:c,mass:.3,pos:[3.75+(a-1)*.12,s.islandTop,-1.5+a*.35],rotY:ct()*6,shapes:[{shape:Dn(.046,.1),offset:[0,.05,0]}],breakable:{threshold:2.4,lathe:o,mat:l,sectors:4,bands:2,points:150,extras:[h.geometry]},knock:{fall:!0},evidence:2,grabbable:!0}))}}{let o=[bt(0,0),bt(.08,0),bt(.16,.05),bt(.19,.1),bt(.18,.1),bt(.15,.055),bt(0,.015)],r=e.ceramic(15328474),a=new ae;a.add(to(o,r,32)),n({name:"the fruit bowl",kind:"bowl",mesh:a,mass:.8,pos:[4.05,s.islandTop,-.5],shapes:[{shape:Dn(.17,.06),offset:[0,.03,0]}],breakable:{threshold:2.4,lathe:o,mat:r,sectors:5,bands:2,points:200},knock:{fall:!0},evidence:2});for(let l=0;l<4;l++){let c=new tt(new Ae(.04,16,12),new Qt({color:l%2?11740702:9417530,roughness:.35,clearcoat:.5})),h=new ae;h.add(c),n({name:"an apple",kind:"apple",mesh:h,mass:.15,pos:[4.05+Math.cos(l*1.6)*.07,s.islandTop+.07+(l>2?.05:0),-.5+Math.sin(l*1.6)*.07],shapes:[{shape:new $s(.04)}],grabbable:!0,chewable:80,evidence:1,knock:{fall:!0},knockPts:20})}}{let o=new ae,r=new St({color:14264424,roughness:.85}),a=new St({color:10116906,roughness:.8}),l=[8367676,14174010,15779402,15185568],c=u=>{let f=new tt(new Hn(.13,.022,.13,2,.008),r);f.position.y=u,o.add(f);let p=new tt(new Hn(.135,.018,.135,2,.007),a);p.position.y=u-.002,p.scale.set(1.02,.9,1.02),o.add(p)};c(.012),c(.062),l.forEach((u,f)=>{let p=new tt(new Hn(.135-f*.004,.008,.135-f%2*.01,1,.003),new St({color:u,roughness:.6}));p.position.y=.027+f*.008,p.rotation.y=f*.12,o.add(p)}),o.rotation.z=0,s.sandwich=n({name:"the sandwich",kind:"sandwich",mesh:o,mass:.2,pos:[4.15,s.islandTop,-1.62],rotY:.5,shapes:[{shape:new pn(new E(.065,.037,.065)),offset:[0,.037,0]}],grabbable:!0,chewable:300,chewFx:"crumbs",evidence:3,knock:{fall:!0},knockPts:30});let h=new ae,d=[16052196,15327692,14674158];for(let u=0;u<4;u++){let f=new tt(new ze(.22-u*.012,.006,.11+u%2*.02),new St({color:d[u%3],roughness:.9}));f.position.set((u-1.5)*.02,.004+u*.006,(u%2-.5)*.02),f.rotation.y=(u-1.5)*.25,h.add(f)}ei("hall"),s.mail=n({name:"the mail",kind:"mail",mesh:h,mass:.2,pos:[4.75,0,4.55],rotY:.3,shapes:[{shape:new pn(new E(.11,.014,.07)),offset:[0,.014,0]}],grabbable:!0,chewable:250,chewFx:"paper",evidence:4})}ei("dining");{let o=[bt(0,0),bt(.07,0),bt(.09,.008),bt(.13,.018),bt(.135,.022),bt(.128,.022),bt(.08,.012),bt(0,.01)],r=e.ceramic(16250352);for(let[l,c]of[[-.45,-.22],[.45,-.22],[-.45,.22],[.45,.22]]){let h=new ae;h.add(to(o,r,32)),n({name:"a plate",kind:"plate",mesh:h,mass:.4,pos:[s.dining.x+l,s.diningTop,s.dining.z+c],shapes:[{shape:Dn(.13,.022),offset:[0,.011,0]}],breakable:{threshold:2.2,lathe:o,mat:r,sectors:5,bands:2,points:150},knock:{fall:!0},evidence:2})}let a=[bt(0,0),bt(.035,0),bt(.036,.004),bt(.005,.01),bt(.005,.1),bt(.03,.12),bt(.04,.17),bt(.036,.21),bt(.035,.212)];for(let[l,c]of[[-.25,-.05],[.3,.08]]){let h=new ae;h.add(to(a,e.wineGlassM,24)),n({name:"a wine glass",kind:"glass",mesh:h,mass:.2,pos:[s.dining.x+l,s.diningTop,s.dining.z+c],shapes:[{shape:Dn(.035,.21),offset:[0,.105,0]}],breakable:{threshold:1.6,lathe:a,mat:e.wineGlassM,sectors:4,bands:3,points:220},knock:{fall:!0},evidence:2,castShadow:!1})}}{let o=e.oakM;for(let[r,a,l]of[[-.45,-.6,0],[.45,-.6,0],[-.45,.6,Math.PI],[.45,.6,Math.PI]]){let c=new ae,h=new tt(new Hn(.44,.04,.42,2,.01),o);h.position.y=.45,c.add(h);let d=new tt(new Hn(.44,.3,.03,2,.01),o);d.position.set(0,.72,-.2),c.add(d);for(let[u,f]of[[-.19,-.18],[.19,-.18],[-.19,.18],[.19,.18]]){let p=new tt(new ve(.014,.012,.45,6),e.blackMetal);p.position.set(u,.225,f),c.add(p)}n({name:"a chair",kind:"chair",mesh:c,mass:4.5,pos:[s.dining.x+r,0,s.dining.z+a],rotY:l,shapes:[{shape:new pn(new E(.22,.02,.21)),offset:[0,.45,0]},{shape:new pn(new E(.22,.15,.015)),offset:[0,.72,-.2]},...[[-.19,-.18],[.19,-.18],[-.19,.18],[.19,.18]].map(([u,f])=>({shape:new pn(new E(.015,.225,.015)),offset:[u,.225,f]}))],knock:{tip:!0},knockPts:80,evidence:2})}ei("kitchen");for(let r of s.stools){let a=new ae,l=new tt(new ve(.18,.17,.05,24),e.walnutM);l.position.y=.68,a.add(l);for(let h=0;h<4;h++){let d=new tt(new ve(.012,.014,.68,6),e.blackMetal),u=h*Math.PI/2+.78;d.position.set(Math.cos(u)*.12,.34,Math.sin(u)*.12),d.rotation.set(Math.sin(u)*-.12,0,Math.cos(u)*.12),a.add(d)}let c=new tt(new Ze(.13,.008,6,20),e.blackMetal);c.rotation.x=Math.PI/2,c.position.y=.25,a.add(c),n({name:"a stool",kind:"chair",mesh:a,mass:3.5,pos:[r.x,0,r.z],shapes:[{shape:Dn(.18,.05),offset:[0,.68,0]},{shape:Dn(.12,.66),offset:[0,.33,0]}],knock:{tip:!0},knockPts:70,evidence:2})}}ei("kitchen");{let o=new ae,r=new tt(new ve(.16,.15,.55,24),e.steel);r.position.y=.275,o.add(r);let a=new tt(new ve(.165,.165,.03,24),e.blackMetal);a.position.y=.565,o.add(a),s.trash=n({name:"the bin",kind:"trash",mesh:o,mass:2.5,pos:[6.1,0,-4.6],shapes:[{shape:Dn(.16,.58),offset:[0,.29,0]}],knock:{tip:!0},knockPts:300,evidence:8,mess:"trash"})}ei("hall");{let o=new Qt({color:5978662,roughness:.45,clearcoat:.4}),r=new St({color:15262422,roughness:.8});for(let[a,l]of[[5.6,.1],[5.85,-.15]]){let c=new ae,h=new tt(new Gs(.045,.18,6,12),o);h.rotation.x=Math.PI/2,h.scale.set(1,1,.9),h.position.y=.05,c.add(h);let d=new tt(new Hn(.1,.02,.28,2,.008),r);d.position.y=.01,c.add(d),n({name:"a shoe",kind:"shoe",mesh:c,mass:.4,pos:[a,0,4.2],rotY:l,shapes:[{shape:new pn(new E(.05,.045,.14)),offset:[0,.045,0]}],grabbable:!0,chewable:350,evidence:6})}}ei("bedroom");{let o=new ae,r=[bt(0,0),bt(.08,0),bt(.1,.08),bt(.09,.2),bt(.03,.26),bt(.02,.3)],a=e.ceramic(9071439);o.add(to(r,a,28));let l=new tt(new ve(.1,.14,.18,24,1,!0),new St({color:15920093,roughness:.9,side:We,emissive:16767392,emissiveIntensity:.3}));l.position.y=.37,o.add(l),n({name:"the bedside lamp",kind:"tlamp",mesh:o,mass:1.2,pos:[-5.62,s.nightTop,4.75],shapes:[{shape:Dn(.1,.3),offset:[0,.15,0]},{shape:Dn(.13,.18),offset:[0,.37,0]}],breakable:{threshold:2.3,lathe:r,mat:a,sectors:4,bands:2,points:300},knock:{fall:!0},evidence:3});let c=[bt(0,0),bt(.035,0),bt(.038,.12),bt(.034,.12),bt(.031,.006),bt(0,.006)],h=new ae;h.add(to(c,e.wineGlassM,20));let d=new tt(new ve(.031,.03,.08,16),new Qt({color:13625072,transparent:!0,opacity:.35,roughness:0}));d.position.y=.045,h.add(d),n({name:"the water glass",kind:"glass",mesh:h,mass:.25,pos:[-5.42,s.nightTop,4.62],shapes:[{shape:Dn(.037,.12),offset:[0,.06,0]}],breakable:{threshold:1.6,lathe:c,mat:e.wineGlassM,sectors:4,bands:2,points:150,mess:"water"},knock:{fall:!0},evidence:2,castShadow:!1})}ei("living");{let o=new ae,r=new tt(new Hn(.05,.72,1.25,2,.01),new Qt({color:657930,roughness:.15,clearcoat:1}));r.position.y=.45,o.add(r);let a=new tt(new Le(1.2,.67),new On({map:sf(),toneMapped:!0}));a.rotation.y=Math.PI/2,a.position.set(.026,.45,0),o.add(a);let l=new tt(new ze(.22,.02,.4),e.blackMetal);l.position.y=.01,o.add(l);let c=new tt(new ze(.03,.1,.06),e.blackMetal);c.position.y=.07,o.add(c),s.tv=n({name:"the TV",kind:"tv",mesh:o,mass:9,pos:[-6.78,.57,-1.9],shapes:[{shape:new pn(new E(.11,.01,.2)),offset:[0,.01,0]},{shape:new pn(new E(.03,.36,.62)),offset:[0,.45,0]}],breakable:{threshold:3.2,count:14,size:.12,flat:!0,mat:new Qt({color:657930,roughness:.15,clearcoat:1}),points:1200,spread:.6,height:.6,slowmo:!0},knock:{fall:!0},evidence:15})}ei("bath");{let o=new ae,r=new tt(new ve(.055,.055,.1,24),new St({map:Xa(),roughness:.95}));r.rotation.z=Math.PI/2,o.add(r),s.tp=n({name:"the toilet paper",kind:"tp",mesh:o,mass:.15,pos:[s.tpSpot.x,s.tpSpot.y,s.tpSpot.z],shapes:[{shape:new pn(new E(.05,.055,.055))}],grabbable:!0,evidence:2}),s.tp.body.type=qt.KINEMATIC,s.tp.onHolder=!0,s.tp.roll=r}ei("living");{let o=new ae,r=new tt(new ve(.04,.04,.1,16),new Qt({color:15524818,roughness:.6,transmission:0,sheen:.3}));r.position.y=.05,o.add(r),n({name:"a candle",kind:"candle",mesh:o,mass:.3,pos:[-5.05,s.coffeeTop,-2.3],shapes:[{shape:Dn(.04,.1),offset:[0,.05,0]}],grabbable:!0,chewable:120,knock:{fall:!0},knockPts:40,evidence:1})}}function Nw(s,t){if(t<=s[0].t)return s[0];for(let e=1;e<s.length;e++)if(t<=s[e].t){let n=s[e-1],i=s[e],o=(t-n.t)/(i.t-n.t);o=o*o*(3-2*o);let r={};for(let a in i)r[a]=(n[a]??i[a])+((i[a]??0)-(n[a]??i[a]))*o;return r}return s[s.length-1]}function Ni(s,{seg:t=28,ring:e=22,capStart:n=.12,capEnd:i=.12,squareness:o=2.2}={}){let r=s.map((f,p)=>({t:p/(s.length-1),x:0,y:0,...f})),a=[],l=[],c=[],h=2/o;for(let f=0;f<=t;f++){let p=f/t,x=Nw(r,p),g=1;p<n&&(g=Math.sqrt(Math.max(0,Math.sin(p/n*Math.PI/2)))),p>1-i&&(g=Math.sqrt(Math.max(0,Math.sin((1-p)/i*Math.PI/2)))),g=Math.max(g,.001);for(let m=0;m<=e;m++){let v=m/e*Math.PI*2,b=Math.cos(v),y=Math.sin(v),w=Math.sign(b)*Math.pow(Math.abs(b),h),S=Math.sign(y)*Math.pow(Math.abs(y),h),A=x.x+w*x.w*g,P=x.y+(S>0?S*x.top:S*x.bot)*g;a.push(A,P,x.z),l.push(m/e,p)}}for(let f=0;f<t;f++)for(let p=0;p<e;p++){let x=f*(e+1)+p,g=x+e+1;c.push(x,x+1,g,g,x+1,g+1)}let d=new Ge;d.setAttribute("position",new oe(a,3)),d.setAttribute("uv",new oe(l,2)),d.setIndex(c),d.computeVertexNormals();let u=d.attributes.normal;for(let f=0;f<=t;f++){let p=f*(e+1),x=p+e,g=(u.getX(p)+u.getX(x))/2,m=(u.getY(p)+u.getY(x))/2,v=(u.getZ(p)+u.getZ(x))/2,b=Math.hypot(g,m,v)||1;u.setXYZ(p,g/b,m/b,v/b),u.setXYZ(x,g/b,m/b,v/b)}return d}var ja=class{constructor(t,e,n,i=1,o=null){this.count=t,this.ring=e,this.radiusFn=n,this.flat=i,this.profile=o;let r=new Ge,a=t*(e+1);r.setAttribute("position",new Qe(new Float32Array(a*3),3)),r.setAttribute("normal",new Qe(new Float32Array(a*3),3));let l=[];for(let h=0;h<t;h++)for(let d=0;d<=e;d++)l.push(d/e,h/(t-1));r.setAttribute("uv",new oe(l,2));let c=[];for(let h=0;h<t-1;h++)for(let d=0;d<e;d++){let u=h*(e+1)+d,f=u+e+1;c.push(u,f,u+1,f,f+1,u+1)}r.setIndex(c),this.geometry=r,this._t=new O,this._n=new O,this._b=new O,this._up=new O}update(t,e=new O(0,1,0)){let n=this.geometry.attributes.position.array,i=this.geometry.attributes.normal.array,{ring:o,count:r}=this,a=0;for(let l=0;l<r;l++){let c=t[l],h=t[Math.max(0,l-1)],d=t[Math.min(r-1,l+1)];this._t.subVectors(d,h).normalize(),this._b.crossVectors(this._t,e),this._b.lengthSq()<1e-6&&this._b.set(1,0,0),this._b.normalize(),this._n.crossVectors(this._b,this._t).normalize();let u=this.radiusFn(l/(r-1));for(let f=0;f<=o;f++){let p=f/o*Math.PI*2,x=Math.cos(p),g=Math.sin(p),m=this._b.x*x+this._n.x*g,v=this._b.y*x+this._n.y*g,b=this._b.z*x+this._n.z*g,y=u*(Math.abs(g)>0,1),w=x,S=g;if(this.profile){let M=this.profile(x,g,l/(r-1));w=M[0],S=M[1]}let A=this._b.x*w*u+this._n.x*S*u*this.flat,P=this._b.y*w*u+this._n.y*S*u*this.flat,_=this._b.z*w*u+this._n.z*S*u*this.flat;n[a*3]=c.x+A,n[a*3+1]=c.y+P,n[a*3+2]=c.z+_,i[a*3]=m,i[a*3+1]=v,i[a*3+2]=b,a++}}this.geometry.attributes.position.needsUpdate=!0,this.profile&&this.geometry.computeVertexNormals(),this.geometry.attributes.normal.needsUpdate=!0,this.geometry.computeBoundingSphere()}};function Wh({base:s=12880446,tip:t=15781775,density:e=[60,60],len:n=.03,droop:i=.6,tipAmt:o=.7,shells:r=14,clump:a=.5,sheen:l=1,comb:c=[0,0,-1],combAmt:h=.6,thin:d=1,featherDir:u=[0,-1,0],featherAmt:f=0,shadeDir:p=[0,1,0],dark:x=8013336,darkAmt:g=0,light:m=15783588,lightAmt:v=0,wave:b=.12,skinDark:y=.5,longCoat:w=0}={}){let S=new Qt({color:s,roughness:.6,sheen:l,sheenRoughness:.3,sheenColor:new Pt(t)});S.alphaToCoverage=!0,S.alphaTest=.5;let A={furLen:{value:n},shellsF:{value:r},furDensity:{value:new Et(...e)},droop:{value:i},tipColor:{value:new Pt(t)},tipAmt:{value:o},clump:{value:a},windT:{value:0},comb:{value:new O(...c).normalize()},combAmt:{value:h},thin:{value:d},featherDir:{value:new O(...u).normalize()},featherAmt:{value:f},shadeDir:{value:new O(...p).normalize()},darkCol:{value:new Pt(x)},darkAmt:{value:g},lightCol:{value:new Pt(m)},lightAmt:{value:v},wave:{value:b},skinDark:{value:y},longCoat:{value:w}};return S.userData.uniforms=A,S.onBeforeCompile=P=>{Object.assign(P.uniforms,A),P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
        uniform float furLen; uniform float shellsF; uniform float droop; uniform float windT; uniform vec3 comb; uniform float combAmt;
        uniform vec3 featherDir; uniform float featherAmt;
        varying float vLayer; varying vec2 vFurUv; varying vec3 vObjN; varying vec3 vObjP; varying float vFeather;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float layer = (float(gl_InstanceID) + 1.0) / shellsF;
        vec3 gdir = normalize(transpose(mat3(modelMatrix)) * vec3(0.0, -1.0, 0.0));
        float wob = sin(windT * 3.0 + position.x * 40.0 + position.z * 30.0) * 0.15;
        float fe = smoothstep(-0.1, 0.85, dot(objectNormal, featherDir));
        float fl = furLen * (1.0 + featherAmt * fe);
        vec3 cdir = comb - objectNormal * dot(comb, objectNormal);
        transformed += objectNormal * fl * layer * (1.0 - 0.62 * combAmt) + (gdir * droop * (1.0 + fe * featherAmt * 0.6) + cdir * combAmt * 1.7 + vec3(wob * 0.3)) * fl * layer * layer;
        vLayer = layer; vFurUv = uv; vObjN = objectNormal; vObjP = position; vFeather = fe * featherAmt;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec2 furDensity; uniform vec3 tipColor; uniform float tipAmt; uniform float clump; uniform float thin;
        uniform vec3 shadeDir; uniform vec3 darkCol; uniform float darkAmt; uniform vec3 lightCol; uniform float lightAmt; uniform float wave; uniform float skinDark; uniform float longCoat;
        varying float vLayer; varying vec2 vFurUv; varying vec3 vObjN; varying vec3 vObjP; varying float vFeather;
        float fh(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
        float fh3(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7))) * 43758.5453); }
        float vn3(vec3 p){ vec3 i = floor(p); vec3 f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(mix(fh3(i), fh3(i+vec3(1,0,0)), f.x), mix(fh3(i+vec3(0,1,0)), fh3(i+vec3(1,1,0)), f.x), f.y),
                     mix(mix(fh3(i+vec3(0,0,1)), fh3(i+vec3(1,0,1)), f.x), mix(fh3(i+vec3(0,1,1)), fh3(i+vec3(1,1,1)), f.x), f.y), f.z); }`).replace("#include <map_fragment>",`#include <map_fragment>
        // short smooth coat where there is no feathering; long wavy locks only where feathered
        float fz = clamp(vFeather * 0.8 + longCoat, 0.0, 1.0);
        float shortC = 1.0 - fz;
        float clumpE = clump * mix(0.2, 1.0, fz);
        vec2 st = vFurUv * furDensity;
        // locks: hairs gather into clumps that lean together toward the tips
        vec2 LS = vec2(0.18, 0.35);
        vec2 lp = st * LS; lp.x += fh(vec2(floor(lp.y), 4.7)) * 0.9 + floor(lp.y) * 0.5;
        vec2 lk = floor(lp); vec2 lf = fract(lp) - 0.5;
        float kc = clumpE * 0.5 * pow(vLayer, 1.1) * (0.55 + 0.45 * (0.5 - lf.y));
        lf.x /= (1.0 - kc);
        float lockEdge = abs(lf.x) * 2.0;
        // feathered hair reads as soft tapering locks, not single grains
        float lockW = 1.0 - 0.7 * pow(vLayer, 1.3);
        float aLock = mix(1.0, 0.5 + (lockW - lockEdge) * 4.0, smoothstep(0.2, 0.55, fz));
        st = (lk + 0.5 + clamp(lf, -0.5, 0.5) - vec2(fh(vec2(lk.y, 4.7)) * 0.9 + lk.y * 0.5, 0.0)) / LS;
        vec2 cl = vec2(fh(lk), fh(lk + 11.3)) - 0.5;
        st += cl * clumpE * 0.8 * vLayer;
        st.x += sin(st.y * 1.7 + fh(lk + 2.0) * 6.28) * wave * 0.45 * vLayer * fz;
        vec2 cell = floor(st); vec2 f = fract(st) - 0.5;
        float h = mix(0.45 + 0.55 * (0.1 * fh(cell) + 0.9 * fh(lk + 5.1)), 0.55 + 0.45 * fh(cell), shortC);
        f += (vec2(fh(cell + 3.1), fh(cell + 7.7)) - 0.5) * 0.45;
        vec2 fs = f; fs.y *= mix(1.0, 0.3, shortC); // short coat: strands lie flat as streaks along the flow
        float r = length(fs);
        float rmax = (0.56 * (1.0 - pow(vLayer / h, 1.25)) + 0.07 + shortC * 0.1 + fz * 0.12) * thin;
        float aH = 0.5 + (h - vLayer) * 6.0;
        float aR = mix(0.5 + (rmax - r) / max(rmax, 0.02) * 1.5, 1.0, smoothstep(0.3, 0.8, fz) * 0.92);
        vec3 col = diffuseColor.rgb;
        float sd = dot(normalize(vObjN), shadeDir);
        col = mix(col, darkCol, smoothstep(0.15, 1.0, sd) * darkAmt);
        col = mix(col, lightCol, clamp(smoothstep(0.0, 0.9, -sd) * lightAmt + vFeather * 0.25, 0.0, 1.0));
        float n = vn3(vObjP * 9.0) * 0.6 + vn3(vObjP * 23.0) * 0.4;
        col *= 0.9 + 0.18 * n;
        col *= 1.0 + (fh(vec2(cell.x, floor(cell.y * 0.34))) - 0.5) * 0.16; // per-strand streaks
        col *= 1.0 + (fh(lk + 9.1) - 0.5) * 0.2 * fz;
        col *= mix(1.06, 0.86, smoothstep(0.4, 1.0, lockEdge) * clumpE * vLayer);
        float tp = smoothstep(0.2, 1.0, vLayer / h);
        col = mix(col, tipColor * (0.92 + 0.16 * n), tp * tipAmt);
        float ao = mix(skinDark, 1.0, pow(vLayer, 0.6));
        float edge = mix(mix(0.78, 0.88, shortC), 1.0, 1.0 - smoothstep(0.3, 1.0, r / rmax));
        diffuseColor.rgb = col * ao * edge * (1.0 + (fh(cell + 1.7) - 0.5) * 0.12 * fz);
        diffuseColor.a = min(min(aLock, aH), aR);`)},S.customProgramCacheKey=()=>"fur7_"+r,S}function Cr(s,t,e=14){let n=new vs(s.geometry,t,e),i=new de;for(let o=0;o<e;o++)n.setMatrixAt(o,i);return n.frustumCulled=!1,n.castShadow=!1,n.receiveShadow=!0,n.userData.maxShells=e,s.add(n),s.userData.fur=n,n}function Oo(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),o={},r={},a=s[0].morphTargetsRelative,l=new Ge,c=0;for(let h=0;h<s.length;++h){let d=s[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<s.length;++u){let f=s[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(let h in o){let d=H0(o[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in r){let d=r[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<r[h].length;++x)f.push(r[h][x][u]);let p=H0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function H0(s){let t,e,n,i=-1,o=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}let r=new t(o),a=new Qe(r,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);a.setComponent(u+d,p,x)}}else r.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function V0(s,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=s.getIndex(),i=s.getAttribute("position"),o=n?n.count:i.count,r=0,a=Object.keys(s.attributes),l={},c={},h=[],d=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let v=0,b=a.length;v<b;v++){let y=a[v],w=s.attributes[y];l[y]=new w.constructor(new w.array.constructor(w.count*w.itemSize),w.itemSize,w.normalized);let S=s.morphAttributes[y];S&&(c[y]||(c[y]=[]),S.forEach((A,P)=>{let _=new A.array.constructor(A.count*A.itemSize);c[y][P]=new A.constructor(_,A.itemSize,A.normalized)}))}let f=t*.5,p=Math.log10(1/t),x=Math.pow(10,p),g=f*x;for(let v=0;v<o;v++){let b=n?n.getX(v):v,y="";for(let w=0,S=a.length;w<S;w++){let A=a[w],P=s.getAttribute(A),_=P.itemSize;for(let M=0;M<_;M++)y+=`${~~(P[d[M]](b)*x+g)},`}if(y in e)h.push(e[y]);else{for(let w=0,S=a.length;w<S;w++){let A=a[w],P=s.getAttribute(A),_=s.morphAttributes[A],M=P.itemSize,R=l[A],N=c[A];for(let I=0;I<M;I++){let U=d[I],z=u[I];if(R[z](r,P[U](b)),_)for(let L=0,K=_.length;L<K;L++)N[L][z](r,_[L][U](b))}}e[y]=r,h.push(r),r++}}let m=s.clone();for(let v in s.attributes){let b=l[v];if(m.setAttribute(v,new b.constructor(b.array.slice(0,r*b.itemSize),b.itemSize,b.normalized)),v in c)for(let y=0;y<c[v].length;y++){let w=c[v][y];m.morphAttributes[v][y]=new w.constructor(w.array.slice(0,r*w.itemSize),w.itemSize,w.normalized)}}return m.setIndex(h),m}var ge=(s=0,t=0,e=0)=>new O(s,t,e),Me=ge(),os=ge(),Za=new xn,rn=(s,t,e)=>Math.max(t,Math.min(e,s)),rs=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n)),yi=s=>s*s*(3-2*s),Ja={golden:{coat:10839082,tip:13406544,light:12420422,saddle:8275736,cream:14465150,ear:10840622,skin:9395240,faceTip:13605724,faceSkin:9855532,earTip:13209676,earDark:8210200,earLight:14263904,iris:3808266,len:1,dirt:4862498},lab:{coat:1775122,tip:3418916,light:2366744,saddle:920329,cream:3155743,ear:1511951,skin:1511951,faceTip:3089951,faceSkin:1906451,earTip:2892830,earDark:920329,earLight:3484451,iris:3808266,len:.55,dirt:3877404},choc:{coat:4991768,tip:7554088,light:6043167,saddle:3086862,cream:8145965,ear:4663062,skin:3941142,faceTip:7225638,faceSkin:4991768,earTip:6962724,earDark:3086862,earLight:8145965,iris:5911572,len:.55,dirt:3022870},husky:{coat:8026750,tip:11842742,light:15263457,saddle:2829102,cream:16184558,ear:3684411,skin:3814452,faceTip:15921386,faceSkin:13486272,earTip:5855581,earDark:2105379,earLight:15263457,iris:6263759,len:.8,earsUp:!0,paw:15263457,dirt:5916214,tail:"plume",feather:.55,muz:.95,ruff:!1},corgi:{coat:11822122,tip:14191173,light:15920095,saddle:8799514,cream:16183782,ear:11822122,skin:10510906,faceTip:14457432,faceSkin:12089928,earTip:13796678,earDark:8274712,earLight:15782064,iris:3808266,len:.62,earsUp:!0,earBig:1.55,paw:15920095,dirt:4862498,legs:.5,bodyL:1.12,bodyH:.86,bodyW:1.04,tail:"stub",muz:.84,muzW:.86,headS:1.22,belly:.95,feather:.3,ruff:!0,faceLight:.55},pug:{coat:13149042,tip:14466958,light:13808259,saddle:10123854,cream:14863522,ear:1906194,skin:7032888,faceTip:14203788,faceSkin:2366230,earTip:2761245,earDark:920329,earLight:2761245,iris:1969158,len:.3,dirt:3877404,legs:.62,bodyL:.8,bodyH:1.02,bodyW:1.18,tail:"curl",muz:.34,muzW:1.02,headS:1.5,headRound:1.16,earLen:.3,earW:.72,earRest:.55,eyeS:1.18,mask:1840402,feather:0,ruff:!1,neckL:.75,tongueL:.8}};Object.assign(Ja.lab,{feather:.1,ruff:!1,earLen:.66,earW:.92,tail:"otter",headW:1.07,muz:.93,muzW:1.06,bodyW:1.06,len:.42});Object.assign(Ja.choc,{feather:.1,ruff:!1,earLen:.66,earW:.92,tail:"otter",headW:1.07,muz:.93,muzW:1.06,bodyW:1.06,len:.42});var ke=Ja.golden,eo,ko,qh,Ka,no,G0,af;function W0(s){ke=Ja[s]||Ja.golden,{coat:eo,tip:ko,light:qh,saddle:Ka,cream:no,ear:G0,skin:af}=ke}W0("golden");var q0=.45,Gn=.026,rf=q0,an=(s,t)=>ke[s]??t,Xh=class{constructor(t,e=1,n={}){W0(n.breed||"golden"),this.ls=an("legs",1),rf=q0*this.ls+Gn*(1-this.ls),this.breed=n.breed||"golden",this.collarColor=n.collar??11545122,this.collarMetal=!!n.collarMetal,this.scene=t,this.pal=ke,this.root=new ee,t.add(this.root),this.shells=e>.6?22:12,this.mats=[],this.t=0,this.build(),this.initGait(),this.dirt=0}fur(t){let e=an("feather",1),n=Wh({shells:this.shells,...t,len:(t.len??.03)*ke.len,featherAmt:(t.featherAmt??0)*e,longCoat:(t.longCoat??0)*e});return this.mats.push(n),n}skin(t=af){return new Qt({color:t,roughness:.85,sheen:.6,sheenColor:new Pt(ko),sheenRoughness:.6})}part(t,e,n,i,o=1){let r=new tt(t,e);return r.castShadow=!0,r.receiveShadow=!0,i.add(r),n&&Cr(r,n,Math.max(3,Math.round(this.shells*o))),r}build(){let t=this.skin(af);this.skinMat=t;let e=(F,q,it,B,J,X,Q,ht=0,et=0,ut=0,At=16,Tt=12)=>{let ft=new Ae(F,At,Tt);return ft.applyMatrix4(new de().compose(ge(J,X,Q),new xn().setFromEuler(new vn(ht,et,ut)),ge(q,it,B))),ft};this.body=new ee,this.body.position.y=rf,this.root.add(this.body);let n=Ni([{z:-.36,y:.02,w:.07,top:.07,bot:.07},{z:-.3,y:.03,w:.115,top:.1,bot:.11},{z:-.23,y:.035,w:.112,top:.098,bot:.085},{z:-.15,y:.034,w:.098,top:.094,bot:.056},{z:-.07,y:.024,w:.118,top:.102,bot:.11},{z:.04,y:.018,w:.134,top:.118,bot:.19},{z:.15,y:.026,w:.134,top:.132,bot:.212},{z:.24,y:.042,w:.118,top:.134,bot:.17},{z:.33,y:.06,w:.075,top:.1,bot:.1}],{seg:40,ring:30,capStart:.1,capEnd:.14,squareness:1.85}),i=an("bodyW",1),o=an("bodyH",1),r=an("bodyL",1),a=this.ls;this.bW=i,this.bH=o,this.bL=r,n.scale(i,o,r),this.furBody=this.fur({len:.009,density:[520,140],droop:.45,base:eo,tip:ko,tipAmt:.55,comb:[0,-.2,-1],combAmt:.92,clump:.8,featherDir:[0,-1,.1],featherAmt:2.4,shadeDir:[0,1,0],dark:Ka,darkAmt:.45,light:no,lightAmt:an("belly",.35)}),this.torso=this.part(n,t,this.furBody,this.body);let l=Oo([e(.05,.42,1.7,1.2,-.1,.045,.2,-.45,0,-.1),e(.05,.42,1.7,1.2,.1,.045,.2,-.45,0,.1)]),c=Ni([{z:.14,y:-.04,w:.1,top:.09,bot:.12},{z:.24,y:0,w:.1,top:.1,bot:.13},{z:.29,y:.02,w:.05,top:.05,bot:.07}],{seg:14,ring:20});c.scale(i,o,r),an("ruff",!0)&&this.part(c,t,this.fur({len:.028,density:[170,44],thin:1.3,wave:.3,droop:1.1,base:qh,tip:no,comb:[0,-1,-.25],combAmt:.8,clump:1,featherDir:[0,-1,.4],featherAmt:.6,shadeDir:[0,1,0],dark:eo,darkAmt:.3,light:no,lightAmt:.5,longCoat:1}),this.body,1);let h=an("neckL",1);this.neck=new ee,this.neck.position.set(0,.06*o,.235*r),this.neck.rotation.x=-.92,this.body.add(this.neck);let d=Ni([{z:-.09,w:.112,top:.11,bot:.13},{z:.04,w:.1,top:.094,bot:.11},{z:.13,w:.086,top:.082,bot:.092},{z:.2,y:.006,w:.074,top:.07,bot:.074},{z:.24,y:.012,w:.066,top:.06,bot:.062}],{seg:18,ring:22,capStart:.05,capEnd:.08});d.scale(Math.sqrt(i),Math.sqrt(i),h),this.part(d,t,this.fur({len:.016,density:[380,110],droop:.6,base:eo,tip:ko,comb:[0,-.3,-1],combAmt:.9,clump:.8,featherDir:[0,-1,0],featherAmt:2.6,shadeDir:[0,1,0],dark:Ka,darkAmt:.35,light:no,lightAmt:.4}),this.neck);{let F=this.collarMetal?new Qt({color:this.collarColor,metalness:1,roughness:.28}):new Qt({color:this.collarColor,roughness:.55,sheen:.4,sheenColor:new Pt(16777215),clearcoat:.2}),q=new tt(new Ze(1,.14,10,56),F);q.scale.set(.106*ke.len**.25*Math.sqrt(i),.104*Math.sqrt(i),.1),q.position.set(0,-.004,.115*h),q.castShadow=!0,this.neck.add(q),this.collar=q;let it=new Qt({color:14266970,metalness:1,roughness:.25}),B=new tt(new ve(.016,.016,.004,20),it);B.rotation.z=Math.PI/2,B.rotation.y=Math.PI/2,B.position.set(0,-.128*Math.sqrt(i),.128*h),this.neck.add(B)}this.head=new ee,this.head.position.set(0,0,.215*h),this.neck.add(this.head),this.headTilt=new ee,this.headTilt.scale.setScalar(an("headS",1.27)),this.head.add(this.headTilt);let u=this.headTilt,f=an("muz",1),p=an("muzW",1),x=an("headW",1),g=an("headRound",1),m=Math.max(.45,f),v=F=>F<=.03?F:.03+(F-.03)*f;this.mz=v,this.muzW=p;let y=Ni((F=>F.map(q=>({...q,z:v(q.z),w:q.w*x*(q.z>.03?p:1),top:q.top*(q.z<.035?g:1),bot:q.bot*(q.z>.03?Math.max(.85,p*.95):1)})))([{z:-.09,y:.05,w:.034,top:.026,bot:.03},{z:-.058,y:.054,w:.07,top:.048,bot:.058},{z:-.012,y:.053,w:.084,top:.052,bot:.07},{z:.028,y:.047,w:.076,top:.05,bot:.07},{z:.056,y:.03,w:.058,top:.046,bot:.062},{z:.078,y:.014,w:.053,top:.038,bot:.06},{z:.108,y:.008,w:.05,top:.034,bot:.056},{z:.128,y:.005,w:.046,top:.03,bot:.05},{z:.143,y:.003,w:.038,top:.025,bot:.04}]),{seg:44,ring:32,capStart:.12,capEnd:.12,squareness:2.2}),w={len:.006,droop:.12,base:qh,tip:ke.faceTip,tipAmt:.4,comb:[0,.05,-1],combAmt:.9,clump:.25,wave:.04,shadeDir:[0,1,0],dark:eo,darkAmt:.3,light:no,lightAmt:an("faceLight",.45),skinDark:.65};ke.mask&&Object.assign(w,{shadeDir:[0,-.3,1],dark:ke.mask,darkAmt:.9});let S=ke.mask?{...w,base:3023901,tip:4864556,light:3023901,lightAmt:0,darkAmt:0}:w,A=this.skin(ke.faceSkin);this.headMesh=this.part(y,A,this.fur({...w,density:[360,140],thin:.95}),u,.55);let P=Oo([e(.032,ke.mask?.16:.2,ke.mask?.55:.7,1.5*m,-.034*p,-.036,v(.086),-.08,.1,.02),e(.032,ke.mask?.16:.2,ke.mask?.55:.7,1.5*m,.034*p,-.036,v(.086),-.08,-.1,-.02)]);this.part(P,A,this.fur({...S,len:.005,density:[130,56],comb:[0,-.4,-1]}),u,.5);let _=new St({color:1839629,roughness:.55}),M=new tt(Oo([e(.03,.1,.06,1.42*m,-.036*p,-.0565,v(.084),-.08,.1,.02),e(.03,.1,.06,1.42*m,.036*p,-.0565,v(.084),-.08,-.1,-.02),e(.006,.5,.8,1.2,-.035,-.05,.042,0,.3,.4),e(.006,.5,.8,1.2,.035,-.05,.042,0,-.3,-.4)]),_);u.add(M),this.brows=[];for(let F of[-1,1]){let q=new tt(new Ae(.02,14,10),t);q.scale.set(1.05,.3,.62),q.position.set(F*.04,.077,.049),q.rotation.set(-.25,F*.45,F*-.3),u.add(q),Cr(q,this.fur({...w,density:[90,44]}),Math.max(3,Math.round(this.shells*.5))),this.brows.push(q)}let R=new Qt({color:1380366,roughness:.42,clearcoat:.5,clearcoatRoughness:.35}),N=new tt(e(.018,1.35*(ke.mask?1.15:1),.84,.88,0,.012,v(.142)),R);if(u.add(N),ke.mask){let F=new St({color:1380365,roughness:.7});((it,B,J,X,Q)=>{let ht=new tt(new Ze(it,B,8,24,Math.PI),F);ht.position.set(0,J,X),ht.rotation.set(Q,0,0),u.add(ht)})(.026,.0042,.024,v(.128)-.006,-.35)}let I=new On({color:328451});u.add(new tt(Oo([e(.0048,1,.55,.5,-.0088,.009,v(.1555),0,0,.5),e(.0048,1,.55,.5,.0088,.009,v(.1555),0,0,-.5)]),I));let U=new Qt({color:ke.iris,roughness:.12,clearcoat:1,clearcoatRoughness:.03}),z=new Qt({color:393987,roughness:.1,clearcoat:1,clearcoatRoughness:.02}),L=new St({color:919558,roughness:.45});this.eyes=[];for(let F of[-1,1]){let q=new ee;ke.mask?q.position.set(F*.04,.061,.046):q.position.set(F*.044*x,.058,.056),q.rotation.set(.05,F*.55,F*.16,"YXZ"),u.add(q);let it=new tt(new Ae(.0098,18,12),L);it.scale.set(1.3,.86,.62),q.add(it);let B=new tt(new Ae(.0091,22,16),U);B.scale.set(1.1,.78,.62),B.position.z=.0016,q.add(B);let J=new tt(new Ae(.0046,14,10),z);J.scale.set(1,1,.5),J.position.z=.0058,q.add(J);let X=new tt(new Ze(.0094,.0026,10,32),L);X.scale.set(1.2,.82,1),X.position.z=.0022,q.add(X),this.eyes.push(q)}this.jaw=new ee,this.jaw.position.set(0,-.028,.025),this.jaw.scale.set(.85,.9,.88),u.add(this.jaw);let K=F=>v(F+.025)-.025+(ke.mask?.006:0),V=Ni([{z:-.02,y:-.006,w:.036*p,top:.012,bot:.026},{z:K(.06),y:-.008,w:.03*p,top:.01,bot:.021},{z:K(.12),y:-.008,w:.023*p,top:.008,bot:.015}],{seg:14,ring:16,capEnd:.22});this.jz=K,this.part(V,A,this.fur({...S,len:.006,density:[160,40],lightAmt:.6}),this.jaw,.5);let $=new tt(e(.03,.95*p,.4,1.9*m,0,-.026,v(.085)),new St({color:4001811,roughness:.5}));u.add($),this.mouthSocket=new ee,this.mouthSocket.position.set(0,-.036,v(.142)),u.add(this.mouthSocket),this.ears=[];let dt=Ni([{z:0,w:.012,top:.03,bot:.026},{z:.05,w:.011,top:.046,bot:.044},{z:.13,w:.009,top:.047,bot:.042},{z:.2,w:.008,top:.034,bot:.03}],{seg:18,ring:16,capStart:.04,capEnd:.28});dt.rotateX(Math.PI/2);let yt=this.fur({len:.022,density:[130,38],droop:1,base:G0,tip:ke.earTip,comb:[0,-1,-.2],combAmt:.85,clump:1,featherDir:[0,-.6,-1],featherAmt:1.3,shadeDir:[0,1,0],dark:ke.earDark,darkAmt:.2,light:ke.earLight,lightAmt:0,wave:.25,longCoat:.7}),rt=an("earLen",1),Xt=an("earW",1),Yt=an("earBig",1);for(let F of[-1,1]){let q=new ee;q.position.set(F*.074*x,.078,-.022),u.add(q);let it=new ee;q.add(it),it.rotation.order="ZXY";let B=this.part(dt,t,yt,it,.8);if(ke.earsUp){B.scale.set(1.5*Math.sqrt(Yt),.46*Yt,.82*Yt*.9),q.position.set(F*.06*(Yt>1?1.05:1),.07,-.03);let J=ge(Math.PI-.22+(Yt>1?.06:0),0,-F*(Yt>1?.46:.34));this.ears.push({side:F,pivot:q,flap:it,ang:J.clone(),vel:ge(),rest:J,k:520,c:34,up:!0})}else{B.scale.set(1,rt,Xt);let J=an("earRest",0);J&&q.position.set(F*.07*x,.082,-.01),this.ears.push({side:F,pivot:q,flap:it,ang:ge(),vel:ge(),rest:ge(.12-J*.6,0,F*(.2+J*1.2)),k:J?180:void 0,c:J?9:void 0})}}let jt=F=>{let q=Ni(F.map(it=>({z:it[0],w:it[1]*1.18,top:it[2]*1.15,bot:it[3]*1.15,y:it[4]||0})),{seg:14,ring:18,capStart:.18,capEnd:.18,squareness:2.05});return q.rotateX(Math.PI/2),q},nt={droop:.5,base:qh,tip:ko,tipAmt:.5,comb:[0,-1,0],combAmt:.85,clump:.7,shadeDir:[0,0,1],dark:Ka,darkAmt:0,light:no,lightAmt:.2},at=this.fur({...nt,len:.008,density:[260,80],featherDir:[0,-.3,-1],featherAmt:2}),pt=this.fur({...nt,len:.0065,density:[240,80],featherDir:[0,-.2,-1],featherAmt:3.5,droop:.8,clump:.9}),mt=this.fur({...nt,len:.01,density:[300,90],featherDir:[0,-.4,-1],featherAmt:3,droop:.9,clump:.9}),wt=this.fur({...nt,len:.006,density:[240,80],featherDir:[0,0,-1],featherAmt:1.6,skinDark:.75});this.legFur=wt;let Y=this.fur({...nt,len:.0055,density:[170,80],base:ke.paw??eo,tip:ke.paw??ko,tipAmt:.5,droop:.3,comb:[0,-.3,1],combAmt:.6,clump:.6,featherAmt:0,darkAmt:0,lightAmt:.05,skinDark:.7});this.pawFur=Y,this.legFur0=wt.color.clone(),this.pawFur0=Y.color.clone(),this.pawFurs=[Y,wt];let he=Oo([e(.02,1.35,.85,1.45,0,-Gn+.016,.004),e(.0122,.92,1.08,1.3,-.0198,-Gn+.0125,.024,.25,.12,0),e(.0126,.92,1.1,1.38,-.0068,-Gn+.0132,.032,.25,.04,0),e(.0126,.92,1.1,1.38,.0068,-Gn+.0132,.032,.25,-.04,0),e(.0122,.92,1.08,1.3,.0198,-Gn+.0125,.024,.25,-.12,0)]),k=new Qt({color:1708817,roughness:.62,clearcoat:.25,clearcoatRoughness:.5}),Wt=Oo([e(.016,1.15,.32,.95,0,-Gn+.004,0),e(.007,1,.4,1.1,-.019,-Gn+.002,.026),e(.007,1,.4,1.1,-.0065,-Gn+.002,.034),e(.007,1,.4,1.1,.0065,-Gn+.002,.034),e(.007,1,.4,1.1,.019,-Gn+.002,.026),new ji(.0034,.012,8).rotateX(Math.PI/2+.7).translate(-.0215,-Gn+.005,.043),new ji(.0034,.012,8).rotateX(Math.PI/2+.7).translate(-.0074,-Gn+.005,.0525),new ji(.0034,.012,8).rotateX(Math.PI/2+.7).translate(.0074,-Gn+.005,.0525),new ji(.0034,.012,8).rotateX(Math.PI/2+.7).translate(.0215,-Gn+.005,.043)]),Bt=[{name:"FL",x:-.064*i,y:-.035,z:.25*r,front:!0},{name:"FR",x:.064*i,y:-.035,z:.25*r,front:!0},{name:"RL",x:-.07*i,y:.02,z:-.235*r,front:!1},{name:"RR",x:.07*i,y:.02,z:-.235*r,front:!1}],zt=a<1?1+(1-a)*.35:1;this.legs=[];for(let F of Bt){let q=(F.front?.2:.19)*a,it=(F.front?.18:.19)*a,B=(F.front?.07:.13)*a,J=F.front?.68:-.03,X=new ee;X.position.set(F.x,F.y,F.z),X.rotation.order="ZXY",this.body.add(X);let Q,ht,et;F.front?(Q=jt([[-.035,.028,.034,.038],[.03,.036,.046,.054],[.12,.034,.04,.05],[q+.016,.034,.033,.046,-.004]]),ht=jt([[-.024,.044,.042,.05],[.04,.04,.04,.042],[.11,.027,.027,.026],[it-.016,.023,.023,.023],[it+.004,.031,.03,.033],[it+.017,.026,.025,.028,-.003]]),et=jt([[-.006,.024,.023,.026],[B*.5,.019,.018,.019],[B+.006,.023,.021,.021]])):(Q=jt([[-.07,.046,.056,.064,-.01],[0,.06,.07,.1],[.1,.05,.054,.076],[q+.016,.038,.04,.042,.006]]),ht=jt([[-.02,.046,.042,.062],[.06,.039,.034,.056],[.14,.023,.02,.03],[it-.006,.022,.02,.03],[it+.012,.028,.024,.044,-.006]]),et=jt([[-.012,.024,.022,.032,-.004],[.04,.02,.018,.019],[B+.006,.023,.021,.021]]));for(let G of[Q,ht,et])G.scale(zt,a,zt);this.part(Q,t,F.front?at:mt,X,.8);let ut=new ee;ut.position.y=-q,X.add(ut),this.part(ht,t,F.front?pt:wt,ut,.7);let At=new ee;At.position.y=-it,ut.add(At),this.part(et,t,wt,At,.6);let Tt=new ee;Tt.position.y=-B,At.add(Tt);let ft=this.part(he,t,Y,Tt,.5),Ot=new tt(Wt,k);Ot.castShadow=!0,Tt.add(Ot),ft.scale.setScalar(1.14),Ot.scale.setScalar(1.14),this.legs.push({...F,a:q,b:it,c:B,thC:J,hip:X,knee:ut,ankle:At,pawP:Tt,paw:ft,world:ge(),planted:ge(),lift:ge(),swing:!1,phase:0,home:ge()})}this.tailN=12,this.tailType=an("tail","flag");let Ct={flag:{seg:.042,flag:2.3,r:F=>.03*Math.pow(1-F,.8)+.009},otter:{seg:.039,flag:0,r:F=>.043*Math.pow(1-F,1.05)+.007},plume:{seg:.036,flag:1.4,r:F=>.032*Math.pow(1-F,.6)+.012},stub:{seg:.006,flag:0,r:F=>.028*(1-F*.5)},curl:{seg:.021,flag:0,r:F=>.026*Math.pow(1-F,.5)+.008}}[this.tailType];this.TT=Ct;let xe=(F,q,it)=>{let B=Math.sin(Math.PI*Math.min(1,Math.max(0,(it-.08)/.9)))**.7,J=q<0?1+B*Ct.flag*Math.pow(-q,1.4):1;return[F*(q<0?1-.45*B*(Ct.flag/2.3)*Math.pow(-q,2):1),q*J]};this.tailTube=new ja(this.tailN,22,Ct.r,1,xe),this.tail=new tt(this.tailTube.geometry,this.skin(eo)),this.tail.castShadow=!0,this.tail.frustumCulled=!1,this.body.add(this.tail),Cr(this.tail,this.fur({len:this.tailType==="otter"?.008:.016,density:[130,50],thin:1.2,droop:.9,base:eo,tip:ko,clump:1,comb:[0,-.5,-.8],combAmt:.85,featherDir:[0,-1,0],featherAmt:.8,shadeDir:[0,1,0],dark:Ka,darkAmt:.3,light:no,lightAmt:.55,wave:.3,longCoat:1}),this.shells),this.tail.userData.fur.frustumCulled=!1,this.tailPts=Array.from({length:this.tailN},()=>ge()),this.wag=0,this.wagAmp=.5,this.tongueN=9,this.tongueSeg=.026*an("tongueL",1),this.tongueRN=30;let Ut=(F,q)=>{let it=Math.sign(F)*Math.pow(Math.abs(F),.62),B=q*(.5+.5*(1-F*F));return q>0&&(B-=.55*Math.exp(-(F*F)/.03)*q),B+=1.7*Math.pow(Math.abs(F),5),[it,B]};this.tongueTube=new ja(this.tongueRN,30,F=>(F<.15?.016+F*.05:.0235-F*.003)*(F>.88?Math.sqrt((1-F)/.12)*.6+.4:1),.13,Ut),this.tRender=Array.from({length:this.tongueRN},()=>ge()),this.tCurve=new Ws(Array.from({length:this.tongueN},()=>ge()),!1,"centripetal");let Zt=document.createElement("canvas");Zt.width=128,Zt.height=256;let be=Zt.getContext("2d");for(let F=0;F<128;F++){let q=F/128,it=q*Math.PI*2,B=Math.cos(it),X=Math.sin(it)>0?Math.exp(-(B*B)/.02):0,Q=Math.pow(Math.abs(B),6),ht=182-X*46+Q*16,et=72-X*26+Q*10,ut=80-X*22+Q*8;be.fillStyle=`rgb(${ht|0},${et|0},${ut|0})`,be.fillRect(F,0,1,256)}for(let F=0;F<2600;F++){let q=Math.random();be.fillStyle=q<.5?"rgba(220,130,140,0.22)":"rgba(95,25,35,0.22)",be.fillRect(Math.random()*128,Math.random()*256,1.1,1.1)}let Se=be.createLinearGradient(0,0,0,256);Se.addColorStop(0,"rgba(70,15,25,0.28)"),Se.addColorStop(.35,"rgba(70,15,25,0)"),be.fillStyle=Se,be.fillRect(0,0,128,256);let D=new Cn(Zt);D.colorSpace=Ce,D.wrapS=In,D.anisotropy=4;let T=new Qt({map:D,color:16777215,roughness:.56,clearcoat:.45,clearcoatRoughness:.3,sheen:.15,sheenColor:new Pt(14256786),sheenRoughness:.5,side:We});this.tongue=new tt(this.tongueTube.geometry,T),this.tongue.castShadow=!0,this.tongue.frustumCulled=!1,this.scene.add(this.tongue),this.tP=Array.from({length:this.tongueN},()=>ge()),this.tPrev=Array.from({length:this.tongueN},()=>ge()),this.tongueOut=1,this.tongueInit=!1,this.root.traverse(F=>{F.isMesh&&!F.isInstancedMesh&&(F.castShadow=!0)})}initGait(){this.phase=0,this.sit=0,this.jawOpen=0,this.lookYaw=0,this.lookPitch=0,this.bob=0,this.pitch=0,this.roll=0,this.squash=0,this.squashV=0,this.prevHeadPos=ge(),this.headVel=ge(),this.prevHeadVel=ge(),this.wasGrounded=!0,this.tumbleAng=0,this.barkT=0,this.happy=.5}setQuality(t){let e=rn(t,.2,1),n=i=>{i.count=Math.max(3,Math.round(i.userData.maxShells*e))};this.root.traverse(i=>{i.isInstancedMesh&&i.userData.maxShells&&n(i)}),this.tail.userData.fur&&n(this.tail.userData.fur)}setDirt(t){this.dirt=t;let e=this.legFur0.clone().lerp(new Pt(this.pal.dirt),t*.85);this.legFur.color.copy(e),this.pawFur.color.copy(this.pawFur0.clone().lerp(new Pt(3876890),t))}bark(){this.barkT=.35}onStep(t){this.stepCb=t}update(t,e){this.t+=t;let n=this.t,i=e.biteT>0?rn(1-e.biteT/.42,0,1):-1,o=e.scratchT>0?rn(1-e.scratchT/.5,0,1):-1,r=e.scratchSide||1,a=i<0?0:i<.38?yi(i/.38):i<.52?1-yi((i-.38)/.14):0,l=i<0||i<.38?0:i<.55?yi((i-.38)/.17):1-yi((i-.55)/.45),c=o<0?0:Math.sin(o*Math.PI);this.chewU=e.chew?(this.chewU||0)+t*3.1:0;let h=this.chewU%1,d=e.chew?h<.62?yi(h/.62):Math.pow(1-(h-.62)/.38,2.2):0,u=e.chew?Math.max(0,Math.sin(n*1.35)-.82)/.18:0;this.chewSide=rs(this.chewSide||0,e.chew?Math.sin(n*.55)>0?1:-1:0,4,t);let f=e.speed;this.root.position.copy(e.pos),this.root.rotation.set(0,e.yaw,0);let p,x,g;f<1.1?(p={RL:0,FL:.25,RR:.5,FR:.75},x=.62,g=1+f*1.3):f<3.4?(p={FL:0,RR:.02,FR:.5,RL:.52},x=.5,g=1.6+f*.55):(p={RL:0,RR:.1,FL:.48,FR:.58},x=.32,g=2.2+f*.25);let m=this.ls,v=this.bL;g/=Math.sqrt(m);let b=f>.08,y=!1,w=!1;for(let Y of this.legs){let he=Y.x*(Y.front?.86:.95),k=Y.z+(Y.front?-.06:-.15)*m;Me.set(he,0,k).applyEuler(this.root.rotation).add(this.root.position),Y.home.copy(Me),Y.home.y=e.groundFn(Me.x,Me.z,e.pos.y+.4),Y.swing&&(w=!0),Y.planted.distanceTo(Y.home)>.09*Math.max(.6,m)&&(y=!0)}b||(g=y||w?2.2:0),this.phase+=g*t*(e.grounded?1:0);let S=this.sit=rs(this.sit,e.sit,6,t),A=!e.grounded,P=e.tumble||0;for(let Y of this.legs){let he=((this.phase+p[Y.name])%1+1)%1,k=he>=x;if(this._init||(Y.planted.copy(Y.home),Y.world.copy(Y.home),Y.lift.copy(Y.home)),A||P>0){let Wt=P>0?Math.sin(n*25+Y.x*50)*.15:0,Bt=Y.front?Y.z+(.17+Wt)*m:Y.z-(.2+Wt)*m,zt=(Y.front?.15:.18)*m;Me.set(Y.x,zt+Wt,Bt).applyEuler(this.root.rotation).add(this.root.position),Y.world.lerp(Me,1-Math.exp(-14*t)),Y.planted.copy(Y.world),Y.swing=!1;continue}if(this.wasAir&&(Y.planted.copy(Y.world),Y.planted.y=e.groundFn(Y.world.x,Y.world.z,Y.world.y+.3)),S>.5&&!Y.front){Me.set(Y.x*1.3,0,-.06*v).applyEuler(this.root.rotation).add(this.root.position),Me.y=e.groundFn(Me.x,Me.z,e.pos.y+.4),Y.world.lerp(Me,1-Math.exp(-10*t)),Y.planted.copy(Y.world),Y.swing=!1;continue}if(o>=0&&Y.front&&Math.sign(Y.x)===r){let Wt,Bt;if(o<.3){let zt=yi(o/.3);Wt=.03+zt*.25*Math.sqrt(m),Bt=.1+zt*.24}else if(o<.72){let zt=(o-.3)/.42,Ct=zt*zt*(3-2*zt);Wt=.03+.25*Math.sqrt(m)-Ct*(.02+.25*Math.sqrt(m)),Bt=.34-Ct*.36}else{let zt=yi((o-.72)/.28);Wt=.01+Math.sin(zt*Math.PI)*.04,Bt=-.02+zt*.08}Me.set(Y.x*.82,Wt,Y.z+Bt).applyEuler(this.root.rotation).add(this.root.position),Me.y+=e.groundFn(Me.x,Me.z,e.pos.y+.4)-e.pos.y,Y.world.lerp(Me,1-Math.exp(-34*t)),Y.planted.copy(Y.world),Y.swing=!1;continue}if(e.dig&&Y.front){let Wt=n*11.5+(Y.x>0?Math.PI:0),Bt=Math.max(0,Math.sin(Wt));Me.set(Y.x*.85,Bt*Bt*.15*m,Y.z+(.14+Math.cos(Wt)*.12)*Math.sqrt(m)).applyEuler(this.root.rotation).add(this.root.position),Me.y+=e.groundFn(Me.x,Me.z,e.pos.y+.4)-e.pos.y,Y.world.lerp(Me,1-Math.exp(-20*t)),Y.planted.copy(Y.world),Y.swing=!1;continue}if(k&&!Y.swing&&(Y.lift.copy(Y.planted),Y.swing=!0),!k&&Y.swing&&(Y.swing=!1,Y.planted.copy(Y.world),Y.planted.y=e.groundFn(Y.world.x,Y.world.z,Y.world.y+.3),this.stepCb&&this.stepCb(Y,f)),Y.swing){let Wt=yi((he-x)/(1-x)),Bt=x/Math.max(g,.5);os.copy(e.vel).multiplyScalar(Bt*.55),os.y=0,Me.copy(Y.home).add(os),Me.y=e.groundFn(Me.x,Me.z,e.pos.y+.4),Y.world.lerpVectors(Y.lift,Me,Wt),Y.world.y+=Math.sin(Wt*Math.PI)*(.05+Math.min(f,6)*.018)*Math.max(.55,m)}else Y.world.copy(Y.planted)}this._init=!0,this.wasAir=A;let _=b?Math.sin(this.phase*Math.PI*4):0,M=f>3.4?1:0,R=e.accelF||0;this.pitch=rs(this.pitch,rn(-R*.03,-.12,.12)+M*Math.sin(this.phase*Math.PI*2)*.12+(A?e.vy>0?-.25:.2:0)+(e.dig?.22+Math.sin(n*23)*.03:0)+(e.lick?.22:0)-c*.16+l*.14-a*.05,8,t),this.roll=rs(this.roll,rn(-(e.turnRate||0)*f*.035,-.3,.3)-r*c*.13,6,t),!A&&this.wasGroundedPrev===!1&&(this.squashV-=Math.min(2.5,Math.abs(e.landV||2))*.9),this.wasGroundedPrev=!A,this.squashV+=(-this.squash*140-this.squashV*14)*t,this.squash+=this.squashV*t,P>0?this.tumbleAng+=t*13:this.tumbleAng=rs(this.tumbleAng,Math.round(this.tumbleAng/(Math.PI*2))*Math.PI*2,10,t);let N=Math.sin(n*(b?7:3.2))*.006;this.body.position.set(0,rf+_*(.012+M*.03)+this.squash*.6-S*.13*m+N+c*.03-l*.02,S*.06+l*.07-a*.03),this.body.rotation.set(this.pitch-S*.62,0,this.roll+this.tumbleAng),this.torso.scale.set(1+N*2,1+N*2+this.squash*-.6,1-this.squash*.8),this.root.updateMatrixWorld(!0);for(let Y of this.legs)this.solveLeg(Y);let I=0,U=0;if(e.lookAt){this.head.getWorldPosition(Me),os.copy(e.lookAt).sub(Me);let Y=Math.atan2(os.x,os.z)-e.yaw;I=rn(Math.atan2(Math.sin(Y),Math.cos(Y)),-.8,.8),U=rn(Math.atan2(os.y,Math.hypot(os.x,os.z)),-.7,.4)}(e.lick||e.dig)&&(U=-.75),e.chew&&(U=-.35),c>0&&(U=-.45),S>.5&&(U=.25),this.lookYaw=rs(this.lookYaw,I,5,t),this.lookPitch=rs(this.lookPitch,U,5,t);let z=-.95+S*.25+(e.lick?.7:0)+(e.dig?.55:0)+(M?.35:0)-a*.32+l*.55+d*.06,L=u*Math.sin(n*31)*.38;this.neck.rotation.set(z-this.lookPitch*.4,this.lookYaw*.5+L*.6,0);let K=this.body.rotation.x,V=this.barkT>0?Math.sin((.35-this.barkT)/.35*Math.PI):0;this.head.rotation.set(-z-K-this.lookPitch*.6-V*.35-a*.42+l*.2+d*.1,this.lookYaw*.5+L,0);let $=S*(.32+Math.sin(n*.8)*.05);this.headTilt.rotation.set(0,0,$+this.chewSide*.38+d*this.chewSide*.06+c*r*.12);let dt=(1.15+S*.08)*an("eyeS",1);for(let Y of this.eyes)Y.scale.setScalar(dt);let yt=Math.max(a,l,e.chew?.6:0,c*.5);for(let Y of this.brows)Y.position.y=.069+S*.005-yt*.006,Y.rotation.z=Math.sign(Y.position.x)*(-.25+S*.35-yt*.3);let rt=.18;e.holding&&(rt=.32),e.chew&&(rt=.04+d*.4),this.barkT>0&&(rt=.55*V,this.barkT-=t),e.lick&&(rt=.3),S>.5&&(rt=.12),i>=0&&(rt=i<.47?.15+a*.62:i<.7?0:.18*yi((i-.7)/.3)),i<0&&!e.chew&&(rt+=Math.sin(n*9)*.03*(b?1:.4)),this.jawOpen=rs(this.jawOpen,rt,i>=.45&&i<.6?60:e.chew?30:18,t),this.jaw.rotation.x=this.jawOpen,this.root.updateMatrixWorld(!0),this.head.getWorldPosition(Me),this.headVel.copy(Me).sub(this.prevHeadPos).divideScalar(Math.max(t,.001)),this.prevInit||(this.headVel.set(0,0,0),this.prevInit=!0);let Xt=os.copy(this.headVel).sub(this.prevHeadVel).divideScalar(Math.max(t,.001));this.prevHeadVel.copy(this.headVel),this.prevHeadPos.copy(Me),this.head.getWorldQuaternion(Za);let Yt=Xt.applyQuaternion(Za.invert()),jt=this.headVel.clone().applyQuaternion(Za);for(let Y of this.ears){let he=Y.k||70,k=Y.c||3.2,Wt=rn(jt.z*.22,-.2,1.2)*(f>2?1:.4),Bt=ge(Y.rest.x-Wt*.9,0,Y.rest.z+Y.side*Wt*.8),zt=-he*(Y.ang.x-Bt.x)-k*Y.vel.x+rn(Yt.z*.05-Yt.y*.04,-40,40),Ct=-he*(Y.ang.z-Bt.z)-k*Y.vel.z+rn(-Yt.x*.06*Y.side+Yt.y*.05*Y.side,-40,40);Y.vel.x+=zt*t,Y.vel.z+=Ct*t,Y.ang.x+=Y.vel.x*t,Y.ang.z+=Y.vel.z*t,Y.up?(Y.ang.x=rn(Y.ang.x,Math.PI-.8,Math.PI+.25),Y.ang.z=rn(Y.ang.z*Y.side,-.7,.2)*Y.side):(Y.ang.x=rn(Y.ang.x,-2.2,.9),Y.ang.z=rn(Y.ang.z*Y.side,-.3,2.4)*Y.side),this.barkT>.25&&!Y.up&&(Y.vel.x-=15*t*10),Y.flap.rotation.set(Y.ang.x,0,Y.ang.z)}this.wagAmp=rs(this.wagAmp,e.wag??(b?.35:.6),2,t),this.wag+=t*(8+this.wagAmp*6);let nt=this.tailType,at=ge(0,(nt==="curl"?.09:.06)*this.bH,-.335*this.bL),pt=(nt==="curl"?ge(0,.8,-.6):nt==="stub"?ge(0,.2,-1):ge(0,-.05,-1)).normalize(),mt=S>.5?-.6:f>3.4?.25:0,wt=nt==="curl"?.35:nt==="stub"?2.4:1;for(let Y=0;Y<this.tailN;Y++){this.tailPts[Y].copy(at);let he=Y/(this.tailN-1),k=Math.sin(this.wag-Y*.45)*this.wagAmp*(.15+he*.25)*(S>.5?.5:1)*wt,Wt=.02-he*.12+mt*.25-(e.vy||0)*.02;nt==="curl"?Wt=-.62-he*.25:nt==="plume"&&(Wt=-.2-he*.12+mt*.15),pt.applyAxisAngle(ge(0,1,0),k*.6),pt.applyAxisAngle(ge(1,0,0),-Wt*.6),pt.normalize(),at=at.clone().addScaledVector(pt,this.TT.seg)}this.tailTube.update(this.tailPts,ge(0,1,0)),this.updateTongue(t,e)}solveLeg(t){t.hip.rotation.set(0,0,0),t.hip.updateMatrixWorld(!0);let e=t.world;Me.copy(e);let n=t.hip.worldToLocal(Me.clone()),i=t.front?t.thC:t.thC+(1.25-t.thC)*yi(rn((this.sit-.3)/.6,0,1)),o=n.clone().add(ge(0,t.c*Math.cos(i)+Gn,-t.c*Math.sin(i))),r=Math.atan2(o.x,-o.y),a=Math.hypot(o.x,o.y),l=o.z,c=-a,h=t.a,d=t.b,u=Math.hypot(l,c);u=rn(u,Math.abs(h-d)+.01,h+d-.002);let f=Math.atan2(l,-c),p=Math.acos(rn((h*h+u*u-d*d)/(2*h*u),-1,1)),x=t.front?f-p:f+p,g=h*Math.sin(x),m=-h*Math.cos(x),v=Math.atan2(l-g,-(c-m));t.hip.rotation.set(-x,0,r),t.knee.rotation.x=-(v-x),t.ankle.rotation.x=-(i-v),t.hip.updateMatrixWorld(!0),t.pawP.parent.getWorldQuaternion(Za);let b=new xn().setFromEuler(new vn(0,this.root.rotation.y,0));t.pawP.quaternion.copy(Za.invert().multiply(b))}updateTongue(t,e){this.mouthSocket.updateMatrixWorld(!0);let i=this.headTilt.localToWorld(ge(0,-.03,this.mz(.06))),o=this.jaw.localToWorld(ge(.036*this.muzW,.006,this.jz(.07))),r=this.tongueSeg;if(this.tongueInit&&this.tP[1].distanceTo(o)>.3&&(this.tongueInit=!1),!this.tongueInit){for(let p=0;p<this.tongueN;p++)this.tP[p].copy(o).y-=p*r,this.tPrev[p].copy(this.tP[p]);this.tongueInit=!0}let a=rn((this.jawOpen-.13)/.06,0,1),l=(e.lick?1:e.biteT>0||e.chew||e.holding?0:1)*(e.lick?1:a);this.tongueOut=rs(this.tongueOut,l,l<this.tongueOut?16:5,t),this.tongue.visible=this.tongueOut>.08;let c=-9.8,h=Math.min(t,1/30);for(let p=2;p<this.tongueN;p++){let x=this.tP[p],g=this.tPrev[p],m=(x.x-g.x)*.985,v=(x.y-g.y)*.985,b=(x.z-g.z)*.985;g.copy(x),x.x+=m,x.y+=v+c*h*h,x.z+=b,p<4&&e.lick&&(x.x+=Math.sin(e.yaw)*.0026*(4-p),x.z+=Math.cos(e.yaw)*.0026*(4-p));let y=p/this.tongueN,w=Math.sin(this.t*2.3+p*.25)*5e-4*y*y;if(x.x+=Math.cos(e.yaw)*w,x.z-=Math.sin(e.yaw)*w,p>=this.tongueN-2&&(x.x+=Math.sin(e.yaw)*7e-4,x.z+=Math.cos(e.yaw)*7e-4),e.lick){let S=ge(Math.sin(e.yaw),-.6,Math.cos(e.yaw));x.addScaledVector(S,.012*(p/this.tongueN)),x.x+=Math.sin(this.t*18)*.003}}this.tP[0].copy(i),this.tP[1].copy(o);let d=e.lick?0:Math.sin(this.t*10)*.05*this.tongueOut,u=r*(.12+.88*this.tongueOut)*(1+d),f=e.pos.y+.005;for(let p=0;p<6;p++){for(let x=1;x<this.tongueN;x++){let g=this.tP[x-1],m=this.tP[x],v=m.x-g.x,b=m.y-g.y,y=m.z-g.z,w=Math.hypot(v,b,y)||1e-6,S=(w-(x===1?g.distanceTo(m):u))/w;x<=1||(x===2?(m.x-=v*S,m.y-=b*S,m.z-=y*S):(g.x+=v*S*.5,g.y+=b*S*.5,g.z+=y*S*.5,m.x-=v*S*.5,m.y-=b*S*.5,m.z-=y*S*.5))}for(let x=2;x<this.tongueN-1;x++){let g=this.tP[x-1],m=this.tP[x],v=this.tP[x+1],b=(g.x+v.x)/2,y=(g.y+v.y)/2,w=(g.z+v.z)/2;m.x+=(b-m.x)*.012,m.y+=(y-m.y)*.012,m.z+=(w-m.z)*.012}if(!e.lick){let x=-.35,g=o.x,m=o.y,v=o.z,b=Math.sin(e.yaw),y=Math.cos(e.yaw);for(let w=2;w<this.tongueN;w++){let S=(w-1)/(this.tongueN-2);x=.25+1.2*yi(rn((S-.15)/.45,0,1))-.25*yi(rn((S-.8)/.2,0,1))+Math.sin(this.t*1.7+S*2)*.05;let A=(1-yi(rn(S/.5,0,1)))*.75+.12,P=Math.cos(x)*u;g+=(b*.35+y*A)*P,v+=(y*.35-b*A)*P,m-=Math.sin(x)*u;let _=this.tP[w],M=.07*this.tongueOut;_.x+=(g-_.x)*M,_.y+=(m-_.y)*M,_.z+=(v-_.z)*M}}this.tP[0].copy(i),this.tP[1].copy(o);for(let x=2;x<this.tongueN;x++)this.tP[x].y<f&&(this.tP[x].y=f)}for(let p=0;p<this.tongueN;p++)this.tCurve.points[p].copy(this.tP[p]);for(let p=0;p<this.tongueRN;p++)this.tCurve.getPoint(p/(this.tongueRN-1),this.tRender[p]);this.tongueTube.update(this.tRender,ge(Math.sin(e.yaw),0,Math.cos(e.yaw)))}mouthWorld(t=ge()){return this.mouthSocket.updateMatrixWorld(!0),this.mouthSocket.getWorldPosition(t)}};var Yh=class{constructor(){this.ctx=null,this.muted=!1}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{this.ctx=new(window.AudioContext||window.webkitAudioContext)}catch{return}let t=this.ctx;this.master=t.createGain(),this.master.gain.value=.8;let e=t.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=4,this.master.connect(e),e.connect(t.destination),this.verb=t.createConvolver();let n=t.sampleRate*1.1,i=t.createBuffer(2,n,t.sampleRate);for(let r=0;r<2;r++){let a=i.getChannelData(r);for(let l=0;l<n;l++)a[l]=(Math.random()*2-1)*Math.pow(1-l/n,3.2)}this.verb.buffer=i,this.verbGain=t.createGain(),this.verbGain.gain.value=.18,this.verb.connect(this.verbGain),this.verbGain.connect(this.master),this.noiseBuf=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let o=this.noiseBuf.getChannelData(0);for(let r=0;r<o.length;r++)o[r]=Math.random()*2-1;this.ambience()}out(t){t.connect(this.master),t.connect(this.verb)}noise(t,{f:e=2e3,q:n=1,type:i="bandpass",gain:o=.5,attack:r=.002,decay:a=t,when:l=0,fEnd:c}={}){if(!this.ctx)return;let h=this.ctx,d=h.currentTime+l,u=h.createBufferSource();u.buffer=this.noiseBuf,u.playbackRate.value=.8+Math.random()*.4;let f=h.createBiquadFilter();f.type=i,f.frequency.setValueAtTime(e,d),f.Q.value=n,c&&f.frequency.exponentialRampToValueAtTime(c,d+t);let p=h.createGain();p.gain.setValueAtTime(0,d),p.gain.linearRampToValueAtTime(o,d+r),p.gain.exponentialRampToValueAtTime(8e-4,d+r+a),u.connect(f),f.connect(p),this.out(p),u.start(d,Math.random()*1.5),u.stop(d+r+a+.05)}tone(t,e,{type:n="sine",gain:i=.3,when:o=0,fEnd:r,attack:a=.003}={}){if(!this.ctx)return;let l=this.ctx,c=l.currentTime+o,h=l.createOscillator();h.type=n,h.frequency.setValueAtTime(t,c),r&&h.frequency.exponentialRampToValueAtTime(r,c+e);let d=l.createGain();d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(i,c+a),d.gain.exponentialRampToValueAtTime(8e-4,c+e),h.connect(d),this.out(d),h.start(c),h.stop(c+e+.05)}step(t,e){let n=Math.min(1,.25+e*.12);t==="tile"?(this.noise(.03,{f:4200+Math.random()*1500,q:6,gain:.12*n,decay:.03}),this.noise(.02,{f:6500,q:8,gain:.08*n,decay:.02,when:.012})):t==="rug"?this.noise(.05,{f:500,q:1,gain:.05*n,decay:.05,type:"lowpass"}):(this.noise(.03,{f:3e3+Math.random()*800,q:5,gain:.09*n,decay:.035}),this.noise(.05,{f:300,q:1,gain:.05*n,decay:.05,type:"lowpass"}))}bark(){if(!this.ctx)return;let t=this.ctx,e=t.currentTime,n=330+Math.random()*60,i=t.createOscillator();i.type="sawtooth",i.frequency.setValueAtTime(n*.8,e),i.frequency.linearRampToValueAtTime(n*1.25,e+.04),i.frequency.exponentialRampToValueAtTime(n*.55,e+.2);let o=t.createGain();o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(.5,e+.012),o.gain.exponentialRampToValueAtTime(.001,e+.24);let r=t.createGain();for(let[a,l,c]of[[700,6,1],[1300,7,.6],[2600,9,.25]]){let h=t.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(a*1.2,e),h.frequency.linearRampToValueAtTime(a*.8,e+.2),h.Q.value=l;let d=t.createGain();d.gain.value=c,i.connect(h),h.connect(d),d.connect(r)}r.connect(o),this.out(o),i.start(e),i.stop(e+.3),this.noise(.12,{f:1500,q:1.5,gain:.25,decay:.12})}shatter(t=1,e=!1){let n=Math.round(4+t*6);this.noise(.25*t,{f:2500,q:.6,gain:.5*Math.min(1.4,t),decay:.25*t+.05,type:"highpass"}),this.noise(.12,{f:220,q:1,gain:.5*t,decay:.18,type:"lowpass"});for(let i=0;i<n;i++){let o=(e?3500:1800)+Math.random()*(e?4500:2500);this.tone(o,.08+Math.random()*.25,{type:"sine",gain:.05+Math.random()*.05,when:Math.random()*.25*t}),this.noise(.03,{f:o,q:12,gain:.08,decay:.03,when:.05+Math.random()*.4*t})}}thud(t=1){this.noise(.15,{f:160+Math.random()*60,q:.8,gain:.45*Math.min(1.5,t),decay:.18,type:"lowpass"}),this.tone(70,.15,{gain:.25*Math.min(1.5,t),fEnd:40})}clink(){this.tone(2400+Math.random()*800,.12,{gain:.06})}snap(){this.noise(.05,{f:1500,q:1.5,gain:.22,decay:.05,when:.16}),this.tone(190,.06,{type:"triangle",gain:.12,when:.16,fEnd:120})}scratch(){this.noise(.16,{f:2600,q:1.2,gain:.14,decay:.15,fEnd:1200,when:.14})}chew(){this.noise(.06,{f:900+Math.random()*600,q:3,gain:.12,decay:.06})}rip(){this.noise(.35,{f:1800,q:.8,gain:.25,decay:.3,fEnd:4e3})}dig(){this.noise(.08,{f:700,q:1,gain:.18,decay:.09,type:"lowpass"})}lick(){this.noise(.07,{f:2200,q:2,gain:.1,decay:.06,fEnd:900})}paper(){this.noise(.08,{f:4e3,q:1,gain:.04,decay:.08})}point(t){this.tone(660*Math.pow(1.122,Math.min(t,8)),.12,{type:"triangle",gain:.07}),this.tone(990*Math.pow(1.122,Math.min(t,8)),.15,{type:"triangle",gain:.05,when:.06})}whoosh(){this.noise(.4,{f:400,q:.7,gain:.15,decay:.4,fEnd:2500})}keys(){for(let t=0;t<9;t++)this.tone(3e3+Math.random()*3e3,.15,{gain:.05,when:t*.07+Math.random()*.03});this.noise(.1,{f:900,q:4,gain:.3,decay:.08,when:.8}),this.noise(.12,{f:600,q:4,gain:.35,decay:.1,when:1})}door(){this.noise(.5,{f:300,q:2,gain:.2,decay:.5,fEnd:200}),this.thud(.6)}sting(t){(t?[523,659,784,1046]:[392,370,349,262]).forEach((n,i)=>this.tone(n,.35,{type:"triangle",gain:.12,when:i*.14}))}gasp(){this.noise(.4,{f:1200,q:2,gain:.2,decay:.4,fEnd:2200})}ambience(){let t=this.ctx,e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=220;let i=t.createGain();i.gain.value=.05,e.connect(n),n.connect(i),i.connect(this.master),e.start(),this.ambG=i;let o=()=>{if(!this.ctx)return;let r=2800+Math.random()*1500;for(let a=0;a<3;a++)this.tone(r+a*120,.07,{gain:.015,when:a*.09,fEnd:r*1.3});setTimeout(o,4e3+Math.random()*9e3)};setTimeout(o,3e3)}tick(t){this.tone(t?1400:1100,.04,{type:"square",gain:.025})}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.8)}};var Rs=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n)),bi=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),tn=(s,t,e,n,i,o)=>Math.exp(-(((s-e)/i)**2)-((t-n)/o)**2),Qa=(s=0,t=0,e=0)=>new O(s,t,e);function X0(s,t,e){let n=s*.074,i=t*.104,o=e>0?.09*Math.pow(e,.78):e*.097,r=bi((-i-.01)/.09);n*=1-.2*r-.12*bi((-i-.07)/.035),e<0&&(o*=1-.42*bi((-i-.035)/.06)),e>0&&(o*=1-.12*r);let a=bi(e*3-.3),l=0;for(let c of[-1,1])l+=-.011*tn(n,i,c*.031,.016,.016,.012),l+=.005*tn(n,i,c*.03,.037,.024,.008),l+=.008*tn(n,i,c*.046,-.008,.017,.016),l+=-.004*tn(n,i,c*.045,-.046,.014,.015),l+=.007*tn(n,i,c*.0135,-.029,.007,.008),l+=-.0035*tn(n,i,c*.0068,-.037,.004,.003),l+=-.003*tn(n,i,c*.023,-.058,.005,.005);return l+=.0055*tn(n,i,0,.006,.0085,.02),l+=.017*tn(n,i,0,-.024,.0125,.0125),l+=.006*tn(n,i,0,-.049,.02,.0065),l+=-.0045*tn(n,i,0,-.0565,.023,.0024),l+=.0075*tn(n,i,0,-.064,.0175,.0058),l+=-.003*tn(n,i,0,-.074,.02,.005),l+=.008*tn(n,i,0,-.088,.022,.012),o+=l*a,[n,i,o]}function Lw(s=112){let t=new Ae(1,s,Math.round(s*.75));t.deleteAttribute("uv"),t.deleteAttribute("normal"),t=V0(t);let e=t.attributes.position,n=[],i=new Pt(14724494),o=new Pt(12085862),r=new Pt(14456195),a=new Pt(13079416),l=new Pt;for(let c=0;c<e.count;c++){let h=Qa(e.getX(c),e.getY(c),e.getZ(c)).normalize(),[d,u,f]=X0(h.x,h.y,h.z);e.setXYZ(c,d,u,f),l.copy(i);let p=bi(h.z*3),x=Math.max(tn(d,u,0,-.051,.019,.005),tn(d,u,0,-.063,.017,.006))*p;l.lerp(o,Math.min(1,x*1.25)),l.lerp(r,.35*(tn(d,u,.045,-.02,.02,.018)+tn(d,u,-.045,-.02,.02,.018)+.6*tn(d,u,0,-.024,.01,.01))*p),l.lerp(a,.35*(tn(d,u,.031,.006,.014,.007)+tn(d,u,-.031,.006,.014,.007))*p),n.push(l.r,l.g,l.b)}return t.setAttribute("color",new oe(n,3)),t.computeVertexNormals(),t}function Dw(){let s=new Ae(1,96,72),t=s.attributes.position,e=new Uint8Array(t.count);for(let o=0;o<t.count;o++){let r=Qa(t.getX(o),t.getY(o),t.getZ(o)).normalize(),[a,l,c]=X0(r.x,r.y,r.z),h=Math.max(-1,Math.min(1,c/.09)),d=tn(Math.abs(a),0,.04,0,.012,1)*bi(h*2),u=(h>0?-.004+.05*bi(h*1.4):-.004-.066*bi(-h*1.2))+d*.012-.004*Math.sin(a*90)*bi(h*2),f=tn(Math.abs(a),l,.072,-.01,.02,.03),p=u+f*.035;e[o]=l>p-.004?1:0;let x=.003+.01*bi((l-p)/.03)+.016*bi((l-.02)/.08)*(1-.3*Math.max(0,h)),g=bi((l-.05)/.04)*bi(h*1.5)*(.6+.4*Math.cos(a*30));t.setXYZ(o,a+r.x*x+g*.004,l+r.y*x+g*.012,c+r.z*x+g*.008)}let n=s.index.array,i=[];for(let o=0;o<n.length;o+=3)e[n[o]]&&e[n[o+1]]&&e[n[o+2]]&&i.push(n[o],n[o+1],n[o+2]);return s.setIndex(i),s.computeVertexNormals(),s}function zw(){let s=document.createElement("canvas");s.width=512,s.height=256;let t=s.getContext("2d");t.fillStyle="#f2eee8",t.fillRect(0,0,512,256),t.strokeStyle="rgba(200,120,110,0.25)",t.lineWidth=1;for(let a=0;a<14;a++){t.beginPath();let l=Math.random()<.5?40:220;t.moveTo(l,128+(Math.random()-.5)*60),t.bezierCurveTo(l+30,128,100,120+(Math.random()-.5)*40,110,128),t.stroke()}let e=128,n=128,i=40,o=t.createRadialGradient(e,n,4,e,n,i);o.addColorStop(0,"#2a180c"),o.addColorStop(.35,"#5a3a1c"),o.addColorStop(.7,"#6b4a26"),o.addColorStop(.92,"#3a2412"),o.addColorStop(1,"#1c120a"),t.fillStyle=o,t.beginPath(),t.arc(e,n,i,0,Math.PI*2),t.fill();for(let a=0;a<90;a++){let l=Math.random()*Math.PI*2;t.strokeStyle=`rgba(${150+Math.random()*60},${110+Math.random()*40},60,0.35)`,t.beginPath(),t.moveTo(e+Math.cos(l)*13,n+Math.sin(l)*13),t.lineTo(e+Math.cos(l)*(i-4),n+Math.sin(l)*(i-4)),t.stroke()}t.fillStyle="#060404",t.beginPath(),t.arc(e,n,13,0,Math.PI*2),t.fill();let r=new Cn(s);return r.colorSpace=Ce,r.anisotropy=4,r}var $a=class{constructor(t,e={}){this.root=new ae,this.root.visible=!1,t.add(this.root);let n=e.sweater||[.74,.55,.26],i=e.hair??2364942;e.scale&&this.root.scale.setScalar(e.scale);let o=new Qt({color:14724494,roughness:.5,sheen:.5,sheenColor:new Pt(16752262),sheenRoughness:.5,clearcoat:.08,clearcoatRoughness:.5}),r=new Qt({vertexColors:!0,roughness:.48,sheen:.5,sheenColor:new Pt(16752262),sheenRoughness:.5,clearcoat:.1,clearcoatRoughness:.45}),a=new St({..._n(e.jeans||[.17,.24,.38],512,160),roughness:.88}),l=_n(n,512,90),c=new St({...l,roughness:.95}),h=new St({..._n(n.map(z=>z*.89),256,40),roughness:.95}),d=new St({color:15987180,roughness:.55}),u=new St({..._n([.2,.22,.26],256,60),roughness:.75}),f=new St({color:15328990,roughness:.7}),p=new St({color:2759186,roughness:.8}),x=(z,L,K)=>{let V=new tt(z,L);return V.castShadow=!0,V.receiveShadow=!0,K.add(V),V},g=(z,L=22)=>{let K=Ni(z.map(V=>({z:V[0],w:V[1],top:V[2],bot:V[3],y:V[4]||0})),{seg:22,ring:L,capStart:.12,capEnd:.12,squareness:2.1});return K.rotateX(Math.PI/2),K},m=(z,L)=>{let K=Ni(z.map(V=>({z:V[0],w:V[1],top:V[2],bot:V[3],y:V[4]||0})),L);return K.rotateX(-Math.PI/2),K};this.hips=new ee,this.hips.position.y=.95,this.root.add(this.hips),x(m([[-.13,.1,.075,.07],[-.06,.168,.1,.088],[0,.17,.1,.088],[.07,.156,.092,.086]],{seg:16,ring:28,capStart:.2,capEnd:.02,squareness:2.3}),a,this.hips);let v=x(new Ze(1,.06,8,48),new St({color:3876376,roughness:.5}),this.hips);v.rotation.x=Math.PI/2,v.scale.set(.158,.091,.14),v.position.y=.045,this.spine=new ee,this.spine.position.y=.05,this.hips.add(this.spine),x(m([[-.03,.158,.094,.09],[.1,.152,.095,.094],[.22,.168,.1,.112],[.34,.182,.104,.118],[.41,.192,.098,.104],[.47,.158,.08,.074],[.51,.08,.056,.05]],{seg:30,ring:34,capStart:.02,capEnd:.12,squareness:2.2}),c,this.spine);let b=x(new Ze(1,.08,8,48),h,this.spine);b.rotation.x=Math.PI/2,b.scale.set(.162,.094,.16),b.position.y=-.02;let y=x(new Ze(.062,.012,10,40),h,this.spine);y.rotation.x=Math.PI/2,y.scale.set(1,.85,1),y.position.set(0,.5,.005);for(let z of[-1,1]){let L=x(new Ae(.064,24,16),c,this.spine);L.position.set(z*.172,.418,-.004),L.scale.set(.9,.74,.92)}this.neck=new ee,this.neck.position.y=.5,this.spine.add(this.neck),x(m([[-.03,.062,.058,.056],[.04,.058,.056,.052],[.1,.058,.056,.05,.006]],{seg:10,ring:24,capStart:.02,capEnd:.02}),o,this.neck),this.head=new ee,this.head.position.set(0,.07,.01),this.neck.add(this.head);let w=new ee;w.position.set(0,.082,.012),w.scale.setScalar(1.04),this.head.add(w);let S=x(Lw(),r,w);S.updateMatrixWorld(!0);let A=new Eo,P=(z,L)=>{A.set(Qa(z,L,.5),Qa(0,0,-1));let K=A.intersectObject(S,!1)[0];return K?K.point.z:.08},_=Dw(),M=new Qt({color:i,roughness:.55,sheen:1,sheenColor:new Pt(8018496),sheenRoughness:.35}),R=x(_,M,w);this.hairFur=Wh({shells:12,len:.007,density:[520,90],droop:.3,base:i,tip:new Pt(i).lerp(new Pt(9072736),.35).getHex(),comb:[0,-.35,-1],combAmt:.9,clump:.9,wave:.3,skinDark:.6,sheen:1}),Cr(R,this.hairFur,12);for(let z of[-1,1]){let L=x(new Ae(1,20,16),o,w);L.scale.set(.009,.029,.018),L.position.set(z*.071,-.004,-.006),L.rotation.y=z*.35;let K=x(new Ae(1,12,10),o,w);K.scale.set(.007,.009,.009),K.position.set(z*.07,-.03,-.002)}let N=zw(),I=new Qt({map:N,roughness:.15,clearcoat:1,clearcoatRoughness:.02}),U=new St({color:1313800,roughness:.9});this.eyes=[];for(let z of[-1,1]){let L=z*.031,K=.016,V=.0118,$=new ae;$.position.set(L,K,P(L,K)-V+.0042),w.add($);let dt=x(new Ae(V,32,24),I,$);dt.castShadow=!1,dt.rotation.y=-z*.05;let yt=new Ae(V*1.07,32,12,0,Math.PI*2,0,Math.PI*.5),rt=x(yt,o,$);rt.castShadow=!1;let Xt=x(new Ze(V*1.07,7e-4,5,32,Math.PI),U,rt);Xt.rotation.x=Math.PI/2,Xt.castShadow=!1;let Yt=x(yt,o,$);Yt.castShadow=!1,Yt.rotation.x=Math.PI;let jt=[];for(let at=0;at<=8;at++){let pt=at/8,mt=z*(.012+pt*.036),wt=.036+Math.sin(pt*Math.PI*.85)*.006-pt*.004;jt.push(Qa(mt,wt,P(mt,wt)+.0012))}let nt=x(new ha(new Ws(jt),16,.0023,6,!1),p,w);nt.castShadow=!1,nt.scale.set(1,1,1),this.eyes.push({s:z,eg:$,up:rt,lo:Yt,brow:nt})}this.mouth=x(new Ae(1,20,12),new St({color:3806228,roughness:.8}),w),this.mouth.position.set(0,-.0575,P(0,-.0575)-.0035),this.mouth.scale.set(.016,.001,.006),this.mouth.castShadow=!1,this.mouthZ=this.mouth.position.z,this.arms=[];for(let z of[-1,1]){let L=new ee;L.position.set(z*.185,.415,0),L.rotation.order="ZXY",this.spine.add(L),x(g([[-.04,.056,.056,.056],[.06,.054,.054,.052],[.18,.046,.046,.046],[.3,.043,.04,.042]]),c,L);let K=new ee;K.position.y=-.29,L.add(K),x(g([[-.03,.044,.042,.044],[.08,.043,.042,.04],[.2,.036,.034,.034],[.235,.037,.035,.035]]),c,K);let V=x(new Ze(.031,.009,8,24),h,K);V.rotation.x=Math.PI/2,V.position.y=-.235;let $=new ee;$.position.y=-.255,K.add($),x(g([[-.02,.022,.02,.02],[.02,.024,.02,.02]],16),o,$);let dt=x(new Ae(1,20,14),o,$);dt.scale.set(.014,.046,.04),dt.position.set(0,-.05,.002);for(let rt=0;rt<4;rt++){let Xt=[.046,.052,.05,.04][rt],Yt=x(new Gs(.0078,Xt,4,10),o,$);Yt.position.set(-z*.003,-.094-Xt*.45,.026-rt*.0165),Yt.rotation.z=-z*.18,Yt.rotation.x=.04*(rt-1.5)}let yt=x(new Gs(.0085,.036,4,10),o,$);yt.position.set(-z*.012,-.055,.036),yt.rotation.x=-.55,yt.rotation.z=-z*.3,this.arms.push({s:z,sh:L,el:K})}this.legs=[];for(let z of[-1,1]){let L=new ee;L.position.set(z*.088,-.06,0),this.hips.add(L),x(g([[-.06,.088,.084,.09],[.1,.084,.08,.086],[.28,.066,.066,.064],[.43,.056,.058,.054]]),a,L);let K=new ee;K.position.y=-.43,L.add(K),x(g([[-.04,.056,.056,.056],[.12,.056,.05,.064],[.3,.049,.046,.048],[.42,.052,.05,.05]]),a,K);let V=new ee;V.position.y=-.445,K.add(V);let $=(yt,rt)=>Ni(yt.map(Xt=>({z:Xt[0],w:Xt[1],top:Xt[2],bot:Xt[3],y:Xt[4]||0})),{seg:24,ring:26,capStart:.2,capEnd:.25,squareness:2.6+rt}),dt=x($([[-.065,.042,.012,.014,-.058],[0,.046,.012,.014,-.058],[.11,.05,.012,.014,-.058],[.19,.04,.01,.012,-.057]],.6),d,V);dt.castShadow=!0,x($([[-.06,.04,.05,.01,-.03],[0,.043,.05,.01,-.03],[.07,.045,.034,.01,-.04],[.16,.04,.022,.01,-.044],[.185,.03,.012,.01,-.046]],0),u,V);for(let yt=0;yt<4;yt++){let rt=x(new ze(.034,.004,.006),f,V);rt.position.set(0,-.004-yt*.004,.035+yt*.019),rt.rotation.x=-.35}this.legs.push({s:z,hp:L,kn:K,ft:V})}this.t=0,this.walk=0,this.pose="idle",this.lookYaw=0,this.eyesBig=0,this.blinkT=2.5}setPose(t){this.pose=t,this.poseT=0}update(t,e){this.t+=t,this.poseT=(this.poseT||0)+t,this.walk+=t*e*5.5;let n=Math.sin(this.walk)*Math.min(1,e);for(let u of this.legs)u.hp.rotation.x=n*.5*u.s,u.kn.rotation.x=Math.max(0,-n*u.s)*.8+.05,u.ft.rotation.x=-u.kn.rotation.x*.3;this.hips.position.y=.95+Math.abs(Math.cos(this.walk))*.025*Math.min(1,e),this.hips.rotation.y=n*.06;let i=[0,0],o=[.15,.15],r=[.08,.08];for(let u=0;u<2;u++)i[u]=-n*.4*this.arms[u].s;let a=0,l=0,c=this.lookYaw,h=0;if(this.pose==="doubletake"){let u=this.poseT;c=u<.4?.6:u<.7?-.1:0,l=u>.7?-.15:0,this.eyesBig=u>.7?1:0,h=u>.7?.5:0}else this.pose==="busted"?(i=[-2.6,-2.6],o=[1.6,1.6],r=[.5,.5],a=-.1,this.eyesBig=1,h=1):this.pose==="suspicious"?(i=[-.4,-.4],o=[1.9,1.9],r=[.6,.6],l=.25,c=Math.sin(this.t*1.3)*.25,this.eyesBig=-.6):this.pose==="goodboy"&&(i=[-1,-1],o=[1,1],r=[-.2,-.2],a=.35,l=.4,this.eyesBig=.2,h=.25);for(let u=0;u<2;u++){let f=this.arms[u];f.sh.rotation.x=Rs(f.sh.rotation.x,i[u],8,t),f.sh.rotation.z=Rs(f.sh.rotation.z,r[u]*f.s,8,t),f.el.rotation.x=Rs(f.el.rotation.x,-o[u],8,t)}this.spine.rotation.x=Rs(this.spine.rotation.x,a,6,t),this.spine.rotation.y=-n*.08,this.head.rotation.x=Rs(this.head.rotation.x,l,10,t),this.head.rotation.y=Rs(this.head.rotation.y,c,12,t),this.blinkT-=t,this.blinkT<-.14&&(this.blinkT=2.5+Math.random()*3);let d=this.blinkT<0?1:0;this._eb=Rs(this._eb??0,this.eyesBig,10,t);for(let u of this.eyes){let f=d?0:1;u.up.rotation.x=Rs(u.up.rotation.x,d?.35:-.68-this._eb*.3,d?40:14,t),u.lo.rotation.x=Math.PI+.62+Math.min(0,this._eb)*.2,u.brow.position.y=this._eb*.006}this._mo=Rs(this._mo??0,h,10,t),this.mouth.scale.set(.016-this._mo*.004,.001+this._mo*.012,.006)}};var Y0="had-prog";function lf(){let s={};try{s=JSON.parse(localStorage.getItem(Y0)||"{}")||{}}catch{}return{day:s.day||1,bank:s.bank||0,goalsDone:s.goalsDone||0,best:s.best||(()=>{try{return+localStorage.getItem("had-best")||0}catch{return 0}})(),breed:s.breed||"golden",collar:s.collar||"red",perksOff:s.perksOff||[],lastGoals:s.lastGoals||[],lastOwner:s.lastOwner||"",goodBoys:s.goodBoys||0}}function cf(s){try{localStorage.setItem(Y0,JSON.stringify(s))}catch{}}var tl=[{id:"vase",text:"Smash the tall vase",bonus:450,test:s=>s.labels.has("Smashed the vase!")},{id:"plant",text:"Knock over the big plant",bonus:350,test:s=>s.labels.has("Toppled the plant!")},{id:"bin",text:"Raid the kitchen bin",bonus:350,test:s=>s.labels.has("Bin raid!")},{id:"sandwich",text:"Eat the sandwich on the island",bonus:500,test:s=>s.labels.has("Ate the sandwich!")},{id:"mail",text:"Shred the mail by the door",bonus:400,test:s=>s.labels.has("Shredded the mail!")},{id:"bed",text:"Get up on the forbidden bed",bonus:300,test:s=>!!s.firsts.bed},{id:"counter",text:"Get up on a kitchen counter",bonus:450,test:s=>!!(s.firsts.counter||s.firsts.island)},{id:"table",text:"Dance on the dining table",bonus:450,test:s=>!!s.firsts.table},{id:"duvet",text:"Drag the duvet off the bed",bonus:550,test:s=>s.duvetScored},{id:"tp",text:"Unroll 10 m of toilet paper",bonus:450,test:s=>s.tpMeters>=10},{id:"smash3",text:"Break 3 things",bonus:400,test:s=>s.stats.breaks>=3},{id:"smash6",text:"Break 6 things",bonus:750,test:s=>s.stats.breaks>=6},{id:"combo",text:"Hit a \xD73 combo",bonus:500,test:s=>s.stats.maxMult>=3},{id:"combo4",text:"Hit a \xD74 combo",bonus:800,test:s=>s.stats.maxMult>=4},{id:"cushion",text:"Rip open a sofa cushion",bonus:400,test:s=>s.labels.has("Cushion explosion!")},{id:"shoe",text:"Chew a shoe",bonus:350,test:s=>s.labels.has("Chewed a shoe")},{id:"remote",text:"Chew the TV remote",bonus:350,test:s=>s.labels.has("Chewed the TV remote")},{id:"tv",text:"Bring down the TV",bonus:650,test:s=>s.labels.has("TV DESTROYED!")},{id:"dig",text:"Dig in the plant pot",bonus:300,test:s=>s.labels.has("Digging to China")},{id:"wipeout",text:"Wipe out during zoomies",bonus:350,test:s=>s.labels.has("Wipeout!")},{id:"bark",text:"Wake the neighbours 3 times",bonus:300,test:s=>s.stats.barks>=3},{id:"chairs",text:"Knock down 2 chairs",bonus:400,test:s=>s.stats.chairs>=2},{id:"robot",text:"Ride the robot vacuum",bonus:500,test:s=>s.labels.has("Robot rodeo!")},{id:"chain",text:"Set off a chain reaction",bonus:450,test:s=>[...s.labels].some(t=>t.startsWith("Chain reaction"))},{id:"goodboy",text:"Still get a Good Boy",bonus:700,end:!0,test:s=>s.rating==="good"},{id:"underbed",text:"Hide something under the bed",bonus:400,end:!0,test:s=>s.hiddenIn.has("under the bed")},{id:"dogbed",text:"Stash something in your dog bed",bonus:350,end:!0,test:s=>s.hiddenIn.has("in your dog bed")}],Pr=[{id:"usual",name:"Your usual human",short:"your human",blurb:"Notices the obvious. Good Boy pays \xD72.",look:{sweater:[.74,.55,.26],hair:2364942,jeans:[.17,.24,.38]},mult:{good:2,sus:1,busted:.5},scale:1},{id:"neat",name:"The neat freak",short:"the neat freak",blurb:"Notices every crumb and paw print. Good Boy pays \xD73.",look:{sweater:[.86,.88,.86],hair:1118224,jeans:[.1,.1,.12]},mult:{good:3,sus:1.2,busted:.4},scale:1,evMul:1.4,mess:2},{id:"dad",name:"The tired dad",short:"the tired dad",blurb:"Too tired to notice small stuff. Good Boy only pays \xD71.5.",look:{sweater:[.36,.42,.3],hair:5918792,jeans:[.32,.3,.27]},mult:{good:1.5,sus:1,busted:.6},scale:1.02,evMul:.6,ignoreUnder:3},{id:"teen",name:"The teenager",short:"the teenager",blurb:"Doesn't care about the kitchen. Touch the bed and you're done for.",look:{sweater:[.2,.2,.24],hair:3810328,jeans:[.12,.13,.15]},mult:{good:2,sus:1,busted:.5},scale:.95,noKitchen:!0,bedMul:3,noSit:!0}],Yn=[{id:"golden",name:"Golden retriever",at:0,perk:"All-rounder."},{id:"lab",name:"Black Lab",at:2500,perk:"Short coat, otter tail. Chews twice as fast."},{id:"corgi",name:"Corgi",at:4500,perk:"Short legs, big ears. Digs twice as fast."},{id:"husky",name:"Husky",at:7e3,perk:"Zoomies last much longer."},{id:"pug",name:"Pug",at:1e4,perk:"Too cute to scold: the owner notices a fifth less."},{id:"choc",name:"Chocolate Lab",at:14e3,perk:"Bark is worth double."}],Cs=[{id:"red",name:"Red collar",at:0,color:11545122},{id:"blue",name:"Blue collar",at:1e3,color:2381736},{id:"green",name:"Green collar",at:4e3,color:3115594},{id:"pink",name:"Pink collar",at:9e3,color:14707354},{id:"gold",name:"Gold collar",at:2e4,color:13935925,metal:!0}],io=[{id:"tongue",name:"Long tongue",goals:2,text:"Lick mess up twice as fast."},{id:"spring",name:"Spring legs",goals:5,text:"Jump a third higher."},{id:"sneaky",name:"Sneaky paws",goals:9,text:"No muddy paw prints."},{id:"charm",name:"Puppy eyes",goals:14,text:"Your human notices 20% less."}];function so(s,t){return s.filter(e=>e.at!==void 0?t.bank>=e.at:t.goalsDone>=e.goals)}function hf(s){let t=[...Yn.map(n=>({...n,kind:"dog"})),...Cs.map(n=>({...n,kind:"collar"}))].filter(n=>n.at>s.bank).sort((n,i)=>n.at-i.at),e=io.find(n=>n.goals>s.goalsDone);return{score:t[0]||null,perk:e||null}}function jh(s){return new Set(so(io,s).map(t=>t.id).filter(t=>!s.perksOff.includes(t)))}function Zh(s,t=Math.random){let e=tl.filter(l=>!s.lastGoals.includes(l.id)),n=[],i=0,o=[...e].sort(()=>t()-.5);for(let l of o){if(n.length>=3)break;l.end&&i>=1||n.some(c=>c.id.replace(/\d/g,"")===l.id.replace(/\d/g,""))||(n.push(l),l.end&&i++)}let r=s.day<=1?[Pr[0]]:Pr.filter(l=>l.id!==s.lastOwner),a=r[Math.floor(t()*r.length)];return{goals:n,owner:a}}var ne=(s=0,t=0,e=0)=>new O(s,t,e),oi=(s,t,e)=>Math.max(t,Math.min(e,s)),ni=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n)),Jh=(s,t)=>Math.atan2(Math.sin(t-s),Math.cos(t-s)),vt=s=>document.getElementById(s),ff=18,$0=50,ru=150,ro=40,Is=1,au=2,Ho=4,nl=8,ln=new URLSearchParams(location.search),sn=ln.has("test"),Mi=(()=>{try{return localStorage.getItem("had-gfx")||"auto"}catch{return"auto"}})();sn&&(Mi=ln.get("q")||"medium");var ls=sn&&ln.get("dailydate")||new Date().toISOString().slice(0,10);function tm(s){let t=2166136261;for(let e of s)t^=e.charCodeAt(0),t=Math.imul(t,16777619);return()=>{t=t+1831565813|0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var En=(()=>{let s=tm("had-daily-"+ls),t=Object.keys(Vi),e=t[Math.floor(s()*t.length)],n=Yn[Math.floor(s()*Yn.length)].id,i=Zh({lastGoals:[],lastOwner:null,day:9},s),o=3e3+Math.floor(s()*9)*250,r=new Date(ls+"T12:00:00Z").toLocaleDateString(void 0,{month:"short",day:"numeric"});return{key:ls,label:r,map:e,breed:n,owner:i.owner,goals:i.goals,par:o}})(),zi=(()=>{let s=sn&&ln.has("daily");try{localStorage.getItem("had-daily-go")===ls&&(s=!0),localStorage.removeItem("had-daily-go")}catch{}return s})(),em=()=>{try{let s=JSON.parse(localStorage.getItem("had-daily")||"null");return s&&s.key===ls?s:{key:ls,best:0,tries:0}}catch{return{key:ls,best:0,tries:0}}},Qh=zi?En.map:(()=>{let s=ln.get("map");if(!s)try{s=localStorage.getItem("had-map")}catch{}return Vi[s]?s:"apartment"})(),Rt=lf(),cs=Zh(Rt);sn&&ln.get("owner")&&(cs.owner=Pr.find(s=>s.id===ln.get("owner"))||cs.owner);sn&&ln.has("goals")&&(cs.goals=ln.get("goals").split(",").map(s=>tl.find(t=>t.id===s)).filter(Boolean));sn&&ln.get("breed")&&(Rt.breed=ln.get("breed"));sn&&ln.get("bank")&&(Rt.bank=+ln.get("bank"));sn&&ln.get("done")&&(Rt.goalsDone=+ln.get("done"));var Bw=Rt.breed;zi&&(cs.owner=En.owner,cs.goals=En.goals);var _e=cs.owner;!so(Yn,Rt).some(s=>s.id===Rt.breed)&&!(sn&&ln.get("breed"))&&(Rt.breed="golden");zi&&(Rt.breed=En.breed,document.body.classList.add("daily"));so(Cs,Rt).some(s=>s.id===Rt.collar)||(Rt.collar="red");var lo=jh(Rt),j0={...Rt,perksOff:[...Rt.perksOff]},nu={get(){try{return JSON.parse(sessionStorage.getItem("had-practice")||"null")}catch{return null}},set(s){try{s?sessionStorage.setItem("had-practice",JSON.stringify(s)):sessionStorage.removeItem("had-practice")}catch{}}},wi=!1,xf=()=>!wi&&(!sn||ln.has("save")),si=vt("c"),mn=new rh({canvas:si,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:sn});mn.setPixelRatio(Math.min(window.devicePixelRatio,Mi==="low"?1:1.5));mn.shadowMap.enabled=!0;mn.shadowMap.type=ic;mn.toneMapping=ur;mn.toneMappingExposure=1;mn.outputColorSpace=Ce;var on=new bo;on.background=new Pt(13622246);var Fw=new gr(mn);on.environment=Fw.fromScene(new Nh,.04).texture;on.environmentIntensity=.45;var en=new gn(55,innerWidth/innerHeight,.05,80),Uw=new je(innerWidth,innerHeight,{type:fn,samples:Mi==="high"?4:0}),ri=new Eh(mn,Uw);ri.addPass(new Th(on,en));var Go=new _r(on,en,innerWidth,innerHeight);Go.output=_r.OUTPUT.Default;Go.blendIntensity=.85;Go.updateGtaoMaterial({radius:.45,distanceExponent:1.4,thickness:1.5,scale:1,samples:8});Go.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:8});Go.enabled=Mi==="high";ri.addPass(Go);var nm=new Sr(new Et(innerWidth/2,innerHeight/2),.22,.55,.92);ri.addPass(nm);var jn=new wr({uniforms:{tDiffuse:{value:null},time:{value:0},vig:{value:.32},panic:{value:0},grain:{value:.012},sat:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float time, vig, panic, grain, sat; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + time) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      float l = dot(c.rgb, vec3(0.2126,0.7152,0.0722));
      c.rgb = mix(vec3(l), c.rgb, sat);
      vec2 d = vUv - 0.5; float v = 1.0 - dot(d, d) * vig * 2.2;
      c.rgb *= v;
      c.rgb = mix(c.rgb, c.rgb * vec3(1.25, 0.7, 0.65), panic * smoothstep(0.15, 0.75, length(d)));
      c.rgb += (h(vUv * 1000.0) - 0.5) * grain;
      gl_FragColor = c;
    }`});ri.addPass(jn);ri.addPass(new Ch);var vf=new Ih(innerWidth*mn.getPixelRatio(),innerHeight*mn.getPixelRatio());vf.enabled=Mi!=="low";ri.addPass(vf);var cn=new _h({gravity:new E(0,-9.82,0)});cn.broadphase=new xh(cn);cn.allowSleep=!0;cn.solver.iterations=12;var Ye={static:new ns("static"),floor:new ns("floor"),prop:new ns("prop"),shard:new ns("shard"),dog:new ns("dog")},Wi=(s,t,e,n)=>cn.addContactMaterial(new br(s,t,{friction:e,restitution:n}));Wi(Ye.dog,Ye.floor,0,0);Wi(Ye.dog,Ye.static,0,0);Wi(Ye.dog,Ye.prop,.2,.05);Wi(Ye.dog,Ye.shard,.1,0);Wi(Ye.prop,Ye.floor,.45,.15);Wi(Ye.prop,Ye.static,.4,.15);Wi(Ye.prop,Ye.prop,.4,.1);Wi(Ye.shard,Ye.floor,.6,.12);Wi(Ye.shard,Ye.static,.5,.1);Wi(Ye.shard,Ye.shard,.5,.05);Wi(Ye.shard,Ye.prop,.4,.1);var se=new Yh,H={phase:"title",t:0,phaseT:0,score:0,combo:0,comboT:0,timeScale:1,slowT:0,hitStop:0,shake:0,log:[],firsts:{},barkCd:0,stamina:1,tpMeters:0,tpNext:5,duvetScored:!1,labels:new Set,stats:{breaks:0,barks:0,chairs:0,maxMult:1},bonus:0,hiddenIn:new Set,rating:null,goals:cs.goals.map(s=>({...s,done:!1}))},im=[];function Ow(s,t,e,n){im.push({type:s,p:t,pos:e,v:n})}var Tn=new Uh(on,cn,Ye,Ow),Di=new Oh(on),zn=new kh(on),Lr=new Hh(on),Ht=k0(on,cn,Ye,Tn,Qh),re=new $a(on,_e.look);for(let s of Ht.interiorWalls)s.material=s.material.clone(),s.material.transparent=!0,s.userData.fade=1;for(let s of cn.bodies)s.userData?.prop?(s.collisionFilterGroup=Ho,s.collisionFilterMask=Is|au|Ho|nl):s.mass===0&&(s.collisionFilterGroup=Is,s.collisionFilterMask=-1);var kw=cn.addBody.bind(cn);cn.addBody=s=>(s.userData?.shard&&(s.collisionFilterGroup=nl,s.collisionFilterMask=Is|au|Ho|nl),kw(s));var Z0=()=>Cs.find(s=>s.id===Rt.collar)||Cs[0],sm=()=>new Xh(on,1,{breed:Rt.breed,collar:Z0().color,collarMetal:Z0().metal}),Oe=sm(),Ft=new qt({mass:30,material:Ye.dog,fixedRotation:!0,linearDamping:0});Ft.addShape(new $s(.2),new E(0,0,.24));Ft.addShape(new $s(.2),new E(0,0,-.24));Ft.addShape(new $s(.12),new E(0,.3,.42));Ft.position.set(Ht.spawn.x,.2,Ht.spawn.z);Ft.collisionFilterGroup=au;Ft.collisionFilterMask=Is|Ho|nl;Ft.allowSleep=!1;cn.addBody(Ft);Ft.addEventListener("collide",s=>{let t=s.body===Ft?s.target:s.body,e=t?.userData?.prop;if(!e||e.held||t.type!==qt.DYNAMIC)return;let n=Math.hypot(Ft.velocity.x,Ft.velocity.z);if(n<3.2||e.slamT&&H.t-e.slamT<.5)return;e.slamT=H.t;let i=Math.min(1.6,n/4)*Math.max(.5,t.mass)**.8*.9;t.wakeUp(),t.applyImpulse(new E(Ft.velocity.x/n*i,.3*i,Ft.velocity.z/n*i),new E(t.position.x,t.position.y+.3,t.position.z)),se.thud(Math.min(1,t.mass/4)),H.shake=Math.min(1,H.shake+.15)});var W={yaw:Ht.spawnYaw,vel:ne(),grounded:!0,tumble:0,held:null,heldKind:null,chewT:0,digT:0,sit:0,turnRate:0,prevYaw:Ht.spawnYaw,lastVy:0,dirt:0,surface:"wood",airT:0,onFurniture:null,swipeT:0,biteT:0,scratchT:0,scratchSide:1,scrHold:0,pendBite:0,pendScr:0,firstsScr:{}};function om(){Oe.onStep((s,t)=>{let e=Ht.floorTypeAt(s.world.x,s.world.z);se.step(s.world.y>.1?"rug":e,t),W.dirt>.08&&s.world.y<.1&&(lo.has("sneaky")||Di.add("paw",s.world.x,s.world.y,s.world.z,.09,.6,W.yaw+Math.PI),W.dirt=Math.max(0,W.dirt-.012),Oe.setDirt(W.dirt)),t>3.5&&ct()>.6&&zn.spawn("dust",s.world.clone(),1,{color:[.9,.85,.75],size:.05,life:.8,speed:.4,up:.5})})}om();function iu(){let s=Oe;on.remove(s.root),on.remove(s.tongue),s.tongue.geometry.dispose(),s.root.traverse(t=>{t.geometry&&t.geometry.dispose()}),Oe=sm(),om(),Oe.setQuality(zr[Bn].fur)}var yf=(()=>{let s=new ae,t=new Qt({color:1908514,roughness:.35,clearcoat:.8,clearcoatRoughness:.2}),e=new Qt({color:2764081,roughness:.25,metalness:.3,clearcoat:1}),n=new St({color:789517,roughness:.7}),i=new tt(new ve(.2,.205,.07,48),t);i.position.y=.045,s.add(i);let o=new tt(new ve(.185,.198,.016,48),e);o.position.y=.087,s.add(o);let r=new tt(new Ze(.203,.012,8,48,Math.PI*1.1),n);r.rotation.x=Math.PI/2,r.rotation.z=Math.PI*.45-Math.PI*.55,r.position.y=.045,s.add(r);let a=new tt(new ve(.045,.048,.022,32),e);a.position.set(0,.104,.05),s.add(a);let l=new tt(new Ae(.008,12,8),new On({color:6279423}));l.position.set(0,.096,.14),s.add(l);let c=new ae;c.position.set(.13,.012,.12),s.add(c);for(let d=0;d<3;d++){let u=new tt(new ze(.075,.003,.006),new St({color:7829367}));u.rotation.y=d*2.09,u.position.x=Math.cos(d*2.09)*.03,u.position.z=-Math.sin(d*2.09)*.03,c.add(u)}s.traverse(d=>{d.isMesh&&(d.castShadow=!0,d.receiveShadow=!0)}),on.add(s);let h=new qt({mass:0,type:qt.KINEMATIC});return h.addShape(new Mr(.2,.2,.1,20),new E(0,.05,0)),h.position.set(Ht.robotStart[0],0,Ht.robotStart[1]),h.collisionFilterGroup=Is,h.collisionFilterMask=au|Ho|nl,cn.addBody(h),{g:s,body:h,yaw:2.2,turn:0,rideT:0,rideAcc:0,ridden:!1,led:l,brush:c,stuck:0,hum:0}})(),uf=new Ts;function rm(){let s=yf.body.position,t=Ft.position;return Math.hypot(t.x-s.x,t.z-s.z)<.32&&t.y>.24&&t.y<.42&&Ft.velocity.y<1.5}function Hw(s){let t=yf,e=t.body,n=H.phase==="chaos"||H.phase==="panic",i=n?t.ridden?.42:.34:0,o=0;if(n)if(t.turn!==0)o=Math.sign(t.turn)*Math.min(Math.abs(t.turn),2.2*s),t.turn-=o;else{let f=Math.sin(t.yaw),p=Math.cos(t.yaw);uf.reset(),cn.raycastClosest(new E(e.position.x+f*.22,.06,e.position.z+p*.22),new E(e.position.x+f*.42,.06,e.position.z+p*.42),{collisionFilterMask:Is|Ho,skipBackfaces:!0},uf);let x=e.position.x+f*.3,g=e.position.z+p*.3,m=x<ss.x0+.3||x>ss.x1-.3||g<ss.z0+.3||g>ss.z1-.3;(uf.hasHit||m||t.stuck>.6)&&(t.turn=(ct()<.5?-1:1)*(1.2+ct()*1.6),t.stuck=0)}t.yaw+=o;let r=t.turn===0?Math.sin(t.yaw)*i:0,a=t.turn===0?Math.cos(t.yaw)*i:0,l=e.position.x,c=e.position.z;e.position.x+=r*s,e.position.z+=a*s,e.aabbNeedsUpdate=!0,e.quaternion.setFromEuler(0,t.yaw,0),t.g.position.set(e.position.x,0,e.position.z),t.g.rotation.y=t.yaw,t.brush.rotation.y+=s*(n?18:0),t.led.material.color.setHex(n&&Math.sin(H.t*3)>0?6279423:2783912);let h=Ft.position.x-l,d=Ft.position.z-c;if(n&&rm()){let f=Math.cos(o),p=Math.sin(o);Ft.position.x=e.position.x+h*f+d*p,Ft.position.z=e.position.z-h*p+d*f,W.yaw+=o,t.rideT+=s,t.rideAcc+=s,!t.ridden&&t.rideT>.6?(t.ridden=!0,t.rideAcc=0,Zn(300,"Robot rodeo!",Be(e.position).add(ne(0,1,0)))):t.ridden&&t.rideAcc>4&&(t.rideAcc=0,Zn(80,"Still riding the robot"))}else t.rideT=Math.max(0,t.rideT-s*2);n&&Di.clean(e.position.x,e.position.z,.22,s*.35)}var as=new Ts;function lu(s,t,e=2){return as.reset(),cn.raycastClosest(new E(s,e+.25,t),new E(s,-.5,t),{collisionFilterMask:Is,skipBackfaces:!0},as),as.hasHit?as.hitPointWorld.y:0}var Wn={},we={mx:0,my:0,camDX:0,camDY:0,grab:!1,bark:!1,jump:!1,act:!1,sit:!1,zoom:!1,scratch:!1};addEventListener("keydown",s=>{if(Sf()){!s.repeat&&s.code!=="Escape"&&!s.metaKey&&!s.ctrlKey&&(s.preventDefault(),Ef());return}Wn[s.code]=!0,s.code==="Space"&&(we.jump=!0,s.preventDefault()),s.code==="KeyF"&&(we.grab=!0),s.code==="KeyB"&&(we.bark=!0),s.code==="KeyQ"&&!s.repeat&&(we.scratch=!0),s.code==="KeyM"&&se.setMuted(!se.muted),s.code==="Backquote"&&Af(!Br),s.code==="Escape"&&H.phase!=="title"&&xm(),s.code==="KeyP"&&wi&&H.phase==="chaos"&&(H.phaseT=ru)});addEventListener("keyup",s=>{Wn[s.code]=!1});si.addEventListener("contextmenu",s=>s.preventDefault());si.addEventListener("mousedown",s=>{if(!(H.phase==="title"||H.paused)){if(document.pointerLockElement!==si)try{si.requestPointerLock()?.catch?.(()=>{})}catch{}s.button===0&&(we.grab=!0),s.button===2&&(we.bark=!0)}});var bf=!1,pf=0,mf=0;si.addEventListener("pointerdown",s=>{bf=!0,pf=s.clientX,mf=s.clientY});addEventListener("pointerup",()=>{bf=!1});addEventListener("mousemove",s=>{document.pointerLockElement===si?(we.camDX+=s.movementX,we.camDY+=s.movementY):bf&&(we.camDX+=s.clientX-pf,we.camDY+=s.clientY-mf,pf=s.clientX,mf=s.clientY)});function gf(){let s=navigator.getGamepads?[...navigator.getGamepads()].find(o=>o):null;if(!s)return null;let t=o=>Math.abs(o)<.15?0:o,e=o=>s.buttons[o]?.pressed,n=gf.prev||{},i={x:t(s.axes[0]),y:t(s.axes[1]),cx:t(s.axes[2]),cy:t(s.axes[3]),a:e(0),b:e(1),x_:e(2),y_:e(3),rt:(s.buttons[7]?.value||0)>.4,lb:e(4),rb:e(5)};return i.a&&!n.a&&(we.jump=!0),i.b&&!n.b&&(we.bark=!0),i.x_&&!n.x_&&(we.grab=!0),i.rb&&!n.rb&&(we.scratch=!0),gf.prev=i,i}var ye={yaw:Ht.spawnYaw+Math.PI,pitch:.55,dist:3.4,target:ne(),pos:ne(),idle:0,mode:"follow"},Ir=new Eo;function Vw(s,t){if(ye.mode==="follow"){we.camDX||we.camDY?ye.idle=0:ye.idle+=t,ye.yaw-=we.camDX*.0026,ye.pitch=oi(ye.pitch+we.camDY*.0026*.7,.18,1.15),we.camDX=we.camDY=0;let i=Math.hypot(W.vel.x,W.vel.z);ye.idle>1.2&&i>1&&(ye.yaw+=Jh(ye.yaw,W.yaw+Math.PI)*(1-Math.exp(-1.2*t)));let o=Be(Ft.position).add(ne(0,.45-W.sit*.1,0));ye.target.lerp(o,1-Math.exp(-10*t));let r=ye.dist+(i>4?.5:0),a=ne(Math.sin(ye.yaw)*Math.cos(ye.pitch),Math.sin(ye.pitch),Math.cos(ye.yaw)*Math.cos(ye.pitch)).multiplyScalar(r),l=ye.target.clone().add(a);l.x=oi(l.x,ss.x0+.25,ss.x1-.25),l.z=oi(l.z,ss.z0+.3,ss.z1-.25),l.y=oi(l.y,.4,3.6);let c=l.clone().sub(ye.target),h=c.length();c.normalize(),Ir.set(ye.target,c),Ir.far=h;let d=Ir.intersectObjects(Ht.walls,!1)[0],u=!1;if(d){let p=Math.max(.7,d.distance-.18);l.copy(ye.target).addScaledVector(c,p),u=p>d.distance-.1,u||ye.pos.lerp(l,.5)}ye.pos.lerp(l,1-Math.exp(-8*t)),en.position.copy(ye.pos),en.lookAt(ye.target),Ir.set(ye.target,en.position.clone().sub(ye.target).normalize()),Ir.far=en.position.distanceTo(ye.target);let f=new Set(Ir.intersectObjects(Ht.interiorWalls,!1).map(p=>p.object));for(let p of Ht.interiorWalls){let x=f.has(p);p.userData.fade=ni(p.userData.fade,x?0:1,10,t),p.visible=p.userData.fade>.04,p.material.opacity=p.userData.fade,p.material.depthWrite=p.userData.fade>.9,p.castShadow=!0}}if(H.shake>0){let n=H.shake*H.shake*.12;en.position.add(ne((ct()-.5)*n,(ct()-.5)*n,(ct()-.5)*n)),H.shake=Math.max(0,H.shake-t*1.8)}let e=55+(Math.hypot(W.vel.x,W.vel.z)>4.5?8:0)-(H.timeScale<.6?6:0);en.fov=ni(en.fov,e,4,t),en.updateProjectionMatrix()}var am=vt("pops");function Zn(s,t,e){if(H.phase!=="chaos"&&H.phase!=="panic")return;H.comboT>0?H.combo++:H.combo=1,H.comboT=3.5;let n=Math.min(1+(H.combo-1)*.5,5),i=Math.round(s*n);H.score+=i,H.log.push({label:t,pts:i}),H.labels.add(t),H.stats.maxMult=Math.max(H.stats.maxMult,n),se.point(H.combo),Oe.happy=1;let o=document.createElement("div");o.className="pop",o.innerHTML=`<b>+${i}</b><span></span>`,o.querySelector("span").textContent=t+(H.combo>1?`  \xD7${n.toFixed(1)}`:""),o._pos=e?e.clone():Be(Ft.position).add(ne(0,1,0)),o._t=0,am.appendChild(o),lm()}function lm(){let s=vt("score");s.classList.remove("bump"),s.offsetWidth,s.classList.add("bump")}function Gw(s){for(let t of[...am.children]){t._t+=s;let e=t._pos.clone().add(ne(0,t._t*.5,0)).project(en);t.style.transform=`translate(${(e.x*.5+.5)*innerWidth}px, ${(-e.y*.5+.5)*innerHeight}px) translate(-50%,-50%)`,t.style.opacity=String(oi(1.6-t._t,0,1)),(t._t>1.6||e.z>1)&&t.remove()}}function Ww(s=1.1,t=.22){H.slowT=s,H.slowScale=t}var qw={vase:"Smashed the vase!",frame:"Broke the photo frame",mug:"Mug down!",bowl:"Fruit bowl, gone",plate:"Plate smashed",glass:"Glass shattered",tlamp:"Lamp smashed",tv:"TV DESTROYED!",lamp:"Lamp toppled"};function Xw(){for(let s of im.splice(0)){let t=s.p;if((s.type==="break"||s.type==="knock"&&t.knockPts)&&H.phase!=="title"){let e=s.pos||Be(t.body.position);Math.hypot(e.x-Ft.position.x,e.z-Ft.position.z)>1.3&&H.t-(H.lastHitT??-99)<2.5&&!t.held?(H.chainN=(H.chainN||0)+1,Zn(150*Math.min(H.chainN,3),H.chainN>1?`Chain reaction \xD7${H.chainN}!`:"Chain reaction!",e.clone().add(ne(0,.6,0)))):H.chainN=0,H.lastHitT=H.t}if(s.type==="break"){let e=t.breakable,n=t.kind==="glass"||t.kind==="frame",i=t.kind==="vase"||t.kind==="tv"?1.6:.8;se.shatter(i,n),H.stats.breaks++,Zn(e.points,qw[t.kind]||"Smashed "+t.name,s.pos),H.shake=Math.min(1,H.shake+.35*i),H.hitStop=.05,e.slowmo&&Ww(1.3,.2),zn.spawn("dust",s.pos.clone(),6,{color:[.95,.95,.95],size:.06,life:.9,speed:1});let o=lu(s.pos.x,s.pos.z,s.pos.y);(e.mess==="water"||t.kind==="vase")&&(Di.add("water",s.pos.x,o,s.pos.z,.6+ct()*.3,4),zn.spawn("drop",s.pos.clone(),18,{color:[.75,.85,.95],size:.015,life:.8,speed:2}))}else if(s.type==="knock"){if(t.kind==="chair"&&H.stats.chairs++,t.knockPts&&Zn(t.knockPts,t.kind==="plant"?"Toppled the plant!":t.kind==="trash"?"Bin raid!":t.kind==="chair"?"Chair down":"Knocked "+t.name,Be(t.body.position)),t.kind!=="cushion"&&se.thud(t.body.mass/4),t.kind==="plant"){let e=Be(t.body.position).add(ne(0,.45,0).applyQuaternion(t.mesh.quaternion));for(let n=0;n<4;n++)Di.add("soil",e.x+(ct()-.5)*.5,0,e.z+(ct()-.5)*.5,.35+ct()*.3,3);zn.spawn("chunk",e,40,{color:[.2,.14,.09],size:.025,life:8,speed:1.5}),H.shake=Math.min(1,H.shake+.4)}if(t.kind==="trash"){let e=Be(t.body.position);for(let n=0;n<6;n++)Di.add("trash",e.x+(ct()-.5)*1.2,0,e.z+(ct()-.5)*1.2,.18+ct()*.15,1.5);zn.spawn("chunk",e.add(ne(0,.3,0)),25,{color:[.85,.82,.75],size:.04,life:12,speed:1.6})}}}}var aR=ne();function cm(){let s=Oe.mouthWorld(ne()),t=ne(Math.sin(W.yaw),0,Math.cos(W.yaw)),e=null,n=.62,i=(r,a,l)=>{let c=a.x-s.x,h=a.z-s.z,d=a.y-(Ft.position.y-.2),u=Math.hypot(c,h);if(d<-.3||d>.85)return;let f=(c*t.x+h*t.z)/(u||1),p=u-f*.15+Math.abs(d-.2)*.2;u<.62&&p<n&&(n=p,e={obj:r,kind:l})};for(let r of Tn.list)!r.removed&&!r.held&&r.grabbable&&i(r,Be(r.body.position),"prop");for(let r of Tn.shards)r.held||i(r,Be(r.body.position),"shard");let o=Ht.duvet.nearestIndex(s.clone().add(ne(Math.sin(W.yaw)*.1,-.25,Math.cos(W.yaw)*.1)),.6);return o>=0&&(!e||n>.25)&&(e={obj:Ht.duvet,kind:"duvet",index:o}),e}function hm(s){if(!s)return;if(s.kind==="duvet"){W.held=s,Ht.duvet.grab=s.index,se.rip();return}let t=s.obj;t.held=!0,cn.removeBody(t.body),t.onHolder&&(t.onHolder=!1,t.body.type=qt.DYNAMIC,t.body.mass=.15,t.body.updateMassProperties()),W.held=s,se.chew()}function su(s=!1){let t=W.held;if(!t)return;if(W.held=null,W.chewT=0,t.kind==="duvet"){Ht.duvet.grab=-1;return}let e=t.obj;e.held=!1;let n=e.mesh;e.isShard?(e.body.position.set(n.position.x,Math.max(n.position.y,.06),n.position.z),e.body.quaternion.set(n.quaternion.x,n.quaternion.y,n.quaternion.z,n.quaternion.w)):Tn.bodyFromMesh(e);let i=s?3:.6;e.body.velocity.set(W.vel.x+Math.sin(W.yaw)*i,s?1.6:.4,W.vel.z+Math.cos(W.yaw)*i),e.body.angularVelocity.set(ct()*3,ct()*3,ct()*3),cn.addBody(e.body),e.body.wakeUp()}function Yw(){W.scratchSide=-W.scratchSide,W.scratchT=.5,W.pendScr=.17,W.swipeT=.35,se.scratch()}function jw(){W.biteT=.42,W.pendBite=.18,se.snap()}function Zw(){let s=ne(Math.sin(W.yaw),0,Math.cos(W.yaw)),t=Oe.mouthWorld(ne()),e=0;for(let n of Tn.list){if(n.removed||n.held||n.body.type===qt.KINEMATIC)continue;if(Be(n.body.position).distanceTo(t)<.42){n.body.wakeUp();let r=s.clone().multiplyScalar(.9*Math.max(.5,n.body.mass)**.7).add(ne(0,.5,0));n.body.applyImpulse(new E(r.x,r.y,r.z),n.body.position),e++}}e&&(se.thud(.2),Oe.happy=Math.min(1,Oe.happy+.1))}function um(){let s=ne(Math.sin(W.yaw),0,Math.cos(W.yaw)),t=Be(Ft.position),e=0,n=i=>{let o=Be(i.position),r=o.clone().sub(t),a=o.y-(t.y-.2);r.y=0;let l=r.dot(s),c=Math.abs(r.x*s.z-r.z*s.x);if(l>.1&&l<1&&c<.45&&a>-.2&&a<1.05){let h=s.clone().multiplyScalar(2.4*Math.max(.6,i.mass)**.75).add(ne(0,i.mass>2?.2:.8,0));i.wakeUp(),i.applyImpulse(new E(h.x,h.y,h.z),new E(o.x,i.mass>2?o.y+.35:Math.max(o.y+.05,t.y+.3),o.z)),e++}};for(let i of Tn.list)!i.removed&&!i.held&&i.body.type!==qt.KINEMATIC&&n(i.body);for(let i of Tn.shards)i.held||n(i.body);e&&se.thud(.3)}function il(s){for(let t of Ht.hideZones)if(s.x>t.x0&&s.x<t.x1&&s.z>t.z0&&s.z<t.z1&&s.y<t.yMax)return t;return null}function cu(){let s=[],t=(h,d,u,f)=>{d=Jw(d,u,f),d>.2&&s.push({label:h,w:d})},e={};for(let h of Tn.shards){let d=Be(h.body.position);if(!il(d)){let u=h.from.name;e[u]=e[u]||{w:0,pos:d},e[u].w+=.8}}for(let h in e)t(`Pieces of ${h} in plain sight`,e[h].w,e[h].pos);for(let h of Tn.list){if(h.removed)continue;let d=Be(h.body.position);if(!(il(d)&&!h.held)){if(h.chewed){t(h.kind==="sandwich"?"The sandwich is gone":h.kind==="mail"?"The mail, in shreds":`A chewed-up ${h.kind==="cushion"?"cushion":h.kind}`,8,d);continue}if(h.kind==="cushion"){let u=Ht.sofaSeat;d.x>u.x0-.1&&d.x<u.x1+.2&&d.z>u.z0-.1&&d.z<u.z1+.1&&d.y>.35||t("A cushion on the floor",3,d);continue}if(h.kind==="tp"&&!h.onHolder){t("The toilet paper roll",2,d);continue}if(h.knocked){let u=Tn.upness(h),f=d.distanceTo(h.startPos);(h.knock?.tip&&u<.7||!h.knock?.tip&&f>.4)&&t(h.kind==="plant"?"The plant, lying on its side":`${K0(h.name)} knocked over`,h.evidence||2,d)}}}let n=0,i=0,o=0,r=0;for(let h of Di.list){if(_e.noKitchen&&fm(h.mesh.position))continue;let d=h.weight*h.amount;h.kind==="soil"?n+=d:h.kind==="water"?i+=d:h.kind==="paw"?o+=d:r+=d}t("Soil all over the floor",n,null,"mess"),t("Puddles",i,null,"mess"),t("Muddy paw prints",o,null,"mess"),t("Rubbish everywhere",r,null,"mess");let a=zn.p.filter(h=>h.kind==="feather"&&h.landed).length;t("Feathers everywhere",a*.3,null,"mess"),t("A toilet paper river",Lr.visibleLength()*.8,null,"mess");let l=gm();l>.3&&t("The duvet is on the floor",l*18,null,"bed"),W.sit<.8&&t("You weren't sitting nicely",10,null,"sit"),W.dirt>.15&&t("Your muddy paws",W.dirt*14,null,"mess"),W.held&&W.held.kind!=="duvet"&&t(`${K0(W.held.obj.name)} in your mouth`,8,null,"mouth"),H.peekSus&&s.push({label:"They already saw you at it earlier",w:H.peekSus}),s.sort((h,d)=>d.w-h.w);let c=s.reduce((h,d)=>h+d.w,0);return{items:s,total:c}}var K0=s=>s.charAt(0).toUpperCase()+s.slice(1),dm=(s,t)=>t&&s.x>t.x0&&s.x<t.x1&&s.z>t.z0&&s.z<t.z1,fm=s=>dm(s,Ht.rooms.kitchen),Kw=s=>dm(s,Ht.rooms.bedroom);function Jw(s,t,e){return _e.noKitchen&&t&&fm(t)||_e.noSit&&e==="sit"||_e.ignoreUnder&&s<_e.ignoreUnder&&e!=="sit"&&e!=="mouth"?0:(_e.mess&&e==="mess"&&(s*=_e.mess),_e.bedMul&&(e==="bed"||t&&Kw(t))&&(s*=_e.bedMul),s*=_e.evMul||1,lo.has("charm")&&(s*=.8),Rt.breed==="pug"&&(s*=.8),s)}function Mf(s){let t=oi((s-9)/8,0,1),e=.2*Math.PI+t*.6*Math.PI,n=.16+.62*Math.sin(Math.PI*oi((s-8.2)/9.6,0,1)),i=ne(Math.cos(e)*Math.cos(n),Math.sin(n),-Math.sin(e)*Math.cos(n));Ht.sun.position.copy(i.multiplyScalar(22)),Ht.sun.target.position.set(0,0,0);let o=1-Math.sin(oi(n/.78,0,1)*Math.PI/2);Ht.sun.color.setRGB(1,.93-o*.2,.85-o*.38);let r=Ht.mood||{};Ht.sun.intensity=(3.2+(1-o)*1.6)*(r.sun||1),r.cool&&Ht.sun.color.lerp(new Pt(.85,.9,1),.35),on.environmentIntensity=(.38+(1-o)*.1)*(r.env||1);let a=Math.max(oi((s-15.5)/1.5,0,1),r.lamps?.45:0);for(let l of Ht.lamps)l.light.intensity=(.6+a*2.5)*(r.lamps||1)}var oo=new gn(46,16/9,.1,60);oo.position.set(.2,15.5,9.6);oo.lookAt(0,0,.3);function pm(){let e=document.createElement("canvas");e.width=640,e.height=360;let n=oo.aspect;oo.aspect=si.width/si.height,oo.updateProjectionMatrix();for(let h of Ht.interiorWalls)h.material.opacity=1;re.root.visible=re.root.visible,mn.render(on,oo);let i=e.getContext("2d"),o=si.width,r=si.height,a=16/9,l=o,c=o/a;return c>r&&(c=r,l=r*a),i.drawImage(si,(o-l)/2,(r-c)/2,l,c,0,0,640,360),oo.aspect=n,e.toDataURL("image/jpeg",.85)}function Vo(s){H.phase=s,H.phaseT=0,document.body.dataset.phase=s}var Dr=()=>_e.short.charAt(0).toUpperCase()+_e.short.slice(1),ii=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function wf(s=!1){return H.goals.map(t=>`<li class="${t.done?"done":s?"missed":""}"><span>${ii(t.text)}${t.end&&!t.done&&!s?' <span class="end">(when they get home)</span>':""}</span><span class="b">+${t.bonus}</span></li>`).join("")}function mm(){vt("todolist").innerHTML=wf()}var $h=0;function Qw(s){let t=vt("toast");t.innerHTML=s,t.className="show",$h=2.8}function _f(s=!1){let t=!1;for(let e of H.goals){if(e.done||!!e.end!==s)continue;let n=!1;try{n=e.test(H)}catch{}n&&(e.done=!0,H.bonus+=e.bonus,t=!0,s||(Qw(`To-do done: ${ii(e.text)}<b>+${e.bonus}</b>`),se.point(9),Oe.happy=1,lm()))}t&&mm()}var Gi={x:0,z:0,ok:!1},$w=(s,t,e,n,[i,o,r,a])=>{let l=(e-s)*(a-o)-(n-t)*(r-i);if(Math.abs(l)<1e-9)return!1;let c=((i-s)*(a-o)-(o-t)*(r-i))/l,h=((i-s)*(n-t)-(o-t)*(e-s))/l;return c>=0&&c<=1&&h>=-.02&&h<=1.02};function t_(){let s=Ft.position,t=Ft.velocity,e=.22;if(!isFinite(s.x+s.y+s.z)){s.set(Ht.spawn.x,.4,Ht.spawn.z),t.set(0,0,0),Gi.ok=!1;return}Gi.ok&&s.y<2.3&&Math.hypot(s.x-Gi.x,s.z-Gi.z)<.6&&(Ht.wallSegs||[]).some(n=>$w(Gi.x,Gi.z,s.x,s.z,n))&&(s.x=Gi.x,s.z=Gi.z,t.x*=-.2,t.z*=-.2),s.x<-7+e&&(s.x=-7+e,t.x=Math.max(0,t.x)),s.x>7-e&&(s.x=7-e,t.x=Math.min(0,t.x)),s.z<-5+e&&(s.z=-5+e,t.z=Math.max(0,t.z)),s.z>5-e&&(s.z=5-e,t.z=Math.min(0,t.z)),s.y<-.2&&(s.y=.3,t.y=0),Gi.x=s.x,Gi.z=s.z,Gi.ok=!0;for(let n of Tn.list){let i=n.body;if(!i||i.type!==qt.DYNAMIC)continue;let o=i.position;if(!isFinite(o.x+o.y+o.z)){o.set(Ht.spawn.x,.5,Ht.spawn.z),i.velocity.set(0,0,0);continue}let r=!1;o.x<-6.9&&(o.x=-6.9,r=!0),o.x>6.9&&(o.x=6.9,r=!0),o.z<-4.9&&(o.z=-4.9,r=!0),o.z>4.9&&(o.z=4.9,r=!0),o.y<-.3&&(o.y=.3,r=!0),r&&(i.velocity.scale(.2,i.velocity),i.aabbNeedsUpdate=!0)}}function gm(){let s=Math.min(.6,H.duvBase||0);return Math.max(0,(Ht.duvet.offBedFraction()-s)/(1-s))}function e_(){let s=sn&&ln.get("surprise");if(s)return s.split(",").map((o,r)=>({kind:o,at:8+r*14}));let t=zi?tm("had-sur-"+ls):Math.random,e=["fake","peek","early"],n=e[Math.floor(t()*3)],i=[{kind:n,at:n==="early"?100+t()*28:45+t()*45}];if(t()<.6){let o=e.filter(r=>r!==n&&!(n==="early"&&r!=="fake"))[Math.floor(t()*(n==="early"?1:2))];o&&i.push({kind:o,at:o==="early"?110+t()*25:n==="early"?30+t()*25:i[0].at<70?85+t()*25:25+t()*20})}return i.sort((o,r)=>o.at-r.at)}var Sn={cur:null,t:0};function n_(s){Sn.cur=s,Sn.t=0,Sn.scored=!1,Sn.caught=!1,s==="fake"&&(se.keys(),Li("Keys in the door?!","Quick, sit (C) and look innocent!","panic")),s==="peek"&&(se.keys(),Li("The door is opening!","Drop it and sit (C), or get caught red-pawed.","panic")),s==="early"&&(H.early=!0,Vo("panic"),se.keys(),H.phaseT=ro-30,Li("Home early!",`${_e.id==="usual"?"Your human":Dr()} is back already. 30 seconds. Hide everything, then sit (C).`,"panic"),Sn.cur=null)}function i_(s){if(H.phase==="chaos"&&!Sn.cur&&H.surprises?.length&&H.phaseT>H.surprises[0].at&&n_(H.surprises.shift().kind),!Sn.cur)return;Sn.t+=s;let t=Sn.t;if(Sn.cur==="fake")jn.uniforms.panic.value=t<3.4?.3+Math.sin(H.t*6)*.12:ni(jn.uniforms.panic.value,0,3,s),t>3.4&&!Sn.scored&&(Sn.scored=!0,W.sit>.5?(Zn(150,"Played it cool"),Li("False alarm","Just the neighbour. Nerves of steel.")):Li("False alarm","Just the neighbour. Back to work.")),t>5&&(Sn.cur=null);else if(Sn.cur==="peek"){Ht.door.rotation.y=ni(Ht.door.rotation.y,t<6.2?-1.2:0,3,s),t>1.6&&!re.root.visible&&(re.root.visible=!0,re.root.position.copy(Ht.ownerStart),re.root.rotation.y=Math.PI,re.setPose("suspicious"),se.door());let e=0;if(re.root.visible){let n=Ht.doorPos.z-.45;t<4.8&&re.root.position.z>n&&(re.root.position.z=Math.max(n,re.root.position.z-s*1.2),e=1),t>=4.8&&re.root.position.z<Ht.ownerStart.z&&(re.root.position.z+=s*1.3,e=1);let i=Be(Ft.position),o=t<4.8?Math.atan2(i.x-re.root.position.x,i.z-re.root.position.z):0;re.root.rotation.y=ni(re.root.rotation.y,o,4,s),re.update(s,e)}if(t>3.6&&!Sn.scored){Sn.scored=!0;let n=cu();W.held&&W.held.kind!=="duvet"?(H.peekSus=(H.peekSus||0)+12,se.gasp(),Li("Caught red-pawed!",`They saw ${W.held.obj.name}. They'll remember that at 5.`,"panic"),H.score=Math.max(0,H.score-150),H.log.push({label:"Caught red-pawed",pts:-150})):W.sit>.5?(Zn(n.total<25?300:180,"Innocent face"),Li("Phew","They bought it, and they're off again. Forgot their phone.")):Li("Phew","They grabbed their phone and left again.")}t>7.2&&(re.root.visible=!1,Ht.door.rotation.y=0,Sn.cur=null,se.door())}}var Sf=()=>vt("goalcard").classList.contains("show");function s_(){let s=_e.mult,t=e=>`\xD7${e}`;vt("gc-panic").textContent=ro,vt("gc-mults").innerHTML=`<span class="ok">Not noticed: Good Boy ${t(s.good)}</span><span class="gold">A bit of mess: Suspicious ${t(s.sus)}</span><span class="bad">Caught: Busted ${t(s.busted)}</span>`,vt("goalcard").classList.add("show")}function Ef(){if(Sf()){vt("goalcard").classList.remove("show");try{si.requestPointerLock()?.catch?.(()=>{})}catch{}H.phaseT=0,se.door(),Li(`${_e.id==="usual"?"Your human":Dr()} just left.`,"Wreck the place, then hide the evidence before 5 PM.")}}vt("gc-go").onclick=s=>{s.stopPropagation(),Ef()};vt("goalcard").onclick=()=>Ef();function Tf(){H.surprises=e_(),Sn.cur=null,vt("title").classList.add("hide"),se.start(),Vo("intro"),sn&&!ln.has("card")?(se.door(),Li(`${_e.id==="usual"?"Your human":Dr()} just left.`,"Wreck the place, then hide the evidence before 5 PM.")):s_(),mm(),vt("ownerhint").textContent=_e.id==="usual"?"":`${Dr()}: ${_e.blurb.split(".")[0]}.`}var tu=0;function Li(s,t,e=""){let n=vt("banner");n.querySelector("h2").textContent=s,n.querySelector("p").textContent=t,n.className="show "+e,tu=3.2}function xm(){if(vt("help").classList.contains("show")){vt("help").classList.remove("show");return}if(H.paused=!H.paused,vt("pause").classList.toggle("show",H.paused),H.paused){vt("p-where").textContent=Ht.mapName;let s=H.phase==="panic"?`${Math.max(0,Math.ceil(ro-H.phaseT))} s until your human walks in`:H.phase==="chaos"?`${Math.max(0,Math.ceil(ru-H.phaseT))} s of chaos left`:"",t=H.goals?H.goals.filter(e=>e.done).length:0;vt("p-stats").innerHTML=`Score <b>${H.score.toLocaleString()}</b>`+(s?`<br>${s}`:"")+(H.goals?`<br>${t} of ${H.goals.length} to-dos done`:""),vt("p-mute").textContent=se.muted?"Sound: off":"Sound: on"}if(H.paused)document.pointerLockElement&&document.exitPointerLock();else try{si.requestPointerLock()?.catch?.(()=>{})}catch{}}vt("resume").onclick=()=>xm();vt("p-quit").onclick=()=>location.reload();vt("p-mute").onclick=()=>{se.setMuted(!se.muted),vt("p-mute").textContent=se.muted?"Sound: off":"Sound: on"};var vm=()=>vt("help").classList.add("show");vt("p-help").onclick=vm;vt("helpbtn").onclick=vm;vt("helpclose").onclick=()=>vt("help").classList.remove("show");vt("r-menu").onclick=()=>location.reload();{let s=t=>`<button class="map${t===Qh?" on":""}" data-map="${t}"><span class="th"></span><span class="nm">${Vi[t].name}</span><span class="bl">${Vi[t].blurb}</span></button>`;vt("maps").innerHTML=Object.keys(Vi).map(s).join("");for(let t of document.querySelectorAll("[data-map]"))t.onclick=()=>{if(t.dataset.map===Qh)return;try{localStorage.setItem("had-map",t.dataset.map)}catch{}let e=new URL(location.href);e.searchParams.delete("map"),sn&&e.searchParams.set("map",t.dataset.map),location.href=e.toString()};vt("lede").innerHTML=`Your human is out until 5 PM. Wreck the ${Vi[Qh].name.toLowerCase()} for points. Then hide the mess and sit nicely before they walk in. <b>If they don't notice, you're a Good Boy and your score is multiplied.</b>`}document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&(H.phase==="chaos"||H.phase==="panic")&&H.paused});function ym(){return H.phase==="chaos"?9+H.phaseT/ru*8:H.phase==="panic"||H.phase==="reveal"||H.phase==="results"?17:9}var bm=null;function o_(){Vo("reveal"),document.pointerLockElement&&document.exitPointerLock(),su(!1),ye.mode="cine",re.root.visible=!0,re.root.position.copy(Ht.ownerStart),re.root.rotation.y=Math.PI,se.door(),H.ev=cu();let s=H.ev.total;H.rating=s<=ff?"good":s<=$0?"sus":"busted";for(let t of Tn.list){if(t.removed)continue;let e=Be(t.body.position);if(t.startPos&&e.distanceTo(t.startPos)<.3)continue;let n=il(e);n&&H.hiddenIn.add(n.name)}for(let t of Tn.shards){let e=il(Be(t.body.position));e&&H.hiddenIn.add(e.name)}_f(!0)}function r_(){Vo("results");let s=pm(),t=_e.mult[H.rating],e=Math.round(H.score*t)+H.bonus,n={good:"Good Boy",sus:"Suspicious",busted:"Busted"}[H.rating],i=Dr(),o={good:`${i} believes every word you didn't say.`,sus:`${i} is squinting at you. Hard.`,busted:`${i} saw everything. Everything.`}[H.rating];vt("r-evh").textContent=`${i} noticed`,vt("r-todo").innerHTML=wf(!0),vt("r-bonus").textContent="+"+H.bonus.toLocaleString(),vt("r-title").textContent=n,vt("r-line").textContent=o,vt("r-chaos").textContent=H.score.toLocaleString(),vt("r-mult").textContent="\xD7"+t,vt("r-final").textContent=e.toLocaleString(),vt("r-sus").textContent=Math.round(H.ev.total),vt("r-before").src=bm||"",vt("r-after").src=s;let r=vt("r-ev");r.innerHTML="";for(let h of H.ev.items.slice(0,6)){let d=document.createElement("li");d.textContent=h.label,r.appendChild(d)}if(!H.ev.items.length){let h=document.createElement("li");h.textContent="Nothing. Not a thing.",r.appendChild(h)}let a=[...H.log].sort((h,d)=>d.pts-h.pts).slice(0,4),l=vt("r-best");l.innerHTML="";for(let h of a){let d=document.createElement("li");d.textContent=`${h.label} (+${h.pts})`,l.appendChild(d)}let c=Math.max(Rt.best,(()=>{try{return+localStorage.getItem("had-best")||0}catch{return 0}})());if(xf())try{e>c&&localStorage.setItem("had-best",String(e))}catch{}vt("r-hi").textContent=wi?"Test mode":e>c?"New best!":`Best: ${c.toLocaleString()}`,zi&&l_(e,n,t),wi?(vt("r-unlock").textContent="",vt("r-unlock").className="",vt("r-prog").textContent="Test mode: this run was not banked, and your real progress is untouched."):c_(e,c),vt("results").className="show "+H.rating,se.sting(H.rating!=="busted")}function a_(s,t,e){let n=H.goals.map(o=>o.done?"\u2705":"\u274C").join(""),i=(Yn.find(o=>o.id===En.breed)||Yn[0]).name;return`Home Alone Dog, daily day ${En.label}
${i} vs ${_e.name}, ${Vi[En.map].name}
${s.toLocaleString()} points, ${t} \xD7${e}
To-dos ${n}
Score to beat: ${Math.max(s,En.par).toLocaleString()}`}function l_(s,t,e){let n=em(),i=n.best;if(n.tries++,n.best=Math.max(n.best,s),xf()||zi)try{localStorage.setItem("had-daily",JSON.stringify(n))}catch{}let o=s>=En.par;vt("r-daily").innerHTML=`<div class="dk">Daily day \xB7 ${ii(En.label)}</div>
    <div class="dl">${o?`You beat today's score to beat (<b>${En.par.toLocaleString()}</b>).`:`Today's score to beat is <b>${En.par.toLocaleString()}</b>. ${(En.par-s).toLocaleString()} to go.`}
    ${s>i&&n.tries>1?" New best for today!":` Your best today: <b>${n.best.toLocaleString()}</b> (try ${n.tries}).`}</div>
    <button id="r-share">Share my score</button><div class="sharebox" id="r-sharebox"></div>`,vt("r-daily").style.display="block";let r=a_(s,t,e);vt("r-share").onclick=async()=>{let a=!1;try{await navigator.clipboard.writeText(r),a=!0}catch{}let l=vt("r-sharebox");l.innerHTML=a?"<b>Copied.</b> Paste it to a friend: they get the same day in the Daily day.":"Copy this and send it to a friend:";let c=document.createElement("textarea");c.readOnly=!0,c.value=r,c.rows=5,l.appendChild(c),c.select()},vt("again").textContent="Try the daily day again",vt("again").onclick=()=>{try{localStorage.setItem("had-daily-go",ls)}catch{}location.reload()}}function c_(s,t){let e=c=>so(c,Rt).map(h=>h.name),n=[...e(Yn),...e(Cs),...e(io)],i=H.goals.filter(c=>c.done).length,o=Rt.day;if(Rt.day++,Rt.bank+=s,Rt.goalsDone+=i,Rt.best=Math.max(t,s),Rt.lastGoals=H.goals.map(c=>c.id),Rt.lastOwner=_e.id,H.rating==="good"&&Rt.goodBoys++,xf()){let c=Rt.breed;zi&&(Rt.breed=Bw),cf(Rt),Rt.breed=c}let r=[...e(Yn),...e(Cs),...e(io)].filter(c=>!n.includes(c));H.unlockedNow=r,vt("r-unlock").textContent=r.length?`Unlocked: ${r.join(", ")}!`:"",vt("r-unlock").className=r.length?"show":"";let a=hf(Rt),l=[`Day ${o} banked: +${s.toLocaleString()}, lifetime ${Rt.bank.toLocaleString()}.`];if(a.score&&l.push(`Next: ${a.score.name} at ${a.score.at.toLocaleString()}.`),a.perk){let c=a.perk.goals-Rt.goalsDone;l.push(`${c} more to-do${c===1?"":"s"} for the ${a.perk.name} trick.`)}vt("r-prog").innerHTML=ii(l.join(" "))+(a.score?`<div class="bar"><i style="width:${Math.min(100,Rt.bank/a.score.at*100).toFixed(1)}%"></i></div>`:"")}vt("again").onclick=()=>location.reload();function h_(s,t,e){let n=H.phase==="chaos"||H.phase==="panic",i=0,o=0;n&&((Wn.KeyW||Wn.ArrowUp)&&(o+=1),(Wn.KeyS||Wn.ArrowDown)&&(o-=1),(Wn.KeyA||Wn.ArrowLeft)&&(i-=1),(Wn.KeyD||Wn.ArrowRight)&&(i+=1),e&&(i+=e.x,o-=e.y,we.camDX+=e.cx*14,we.camDY+=e.cy*9));let r=Math.hypot(i,o);r>1&&(i/=r,o/=r);let a=n&&(Wn.ShiftLeft||Wn.ShiftRight||e?.rt)&&r>.1;a&&H.stamina>0?H.stamina=Math.max(0,H.stamina-s/(Rt.breed==="husky"?6.5:3.5)):H.stamina=Math.min(1,H.stamina+s/5);let l=a&&H.stamina>.02;W.zoom=l;let c=ne(-Math.sin(ye.yaw),0,-Math.cos(ye.yaw)),h=ne(-c.z,0,c.x),d=c.multiplyScalar(o).add(h.multiplyScalar(i)),u=n&&(Wn.KeyC||e?.lb);W.sitTarget=u&&W.grounded&&r<.1?1:0;let f=l?6.8:2.9,p=Ft.velocity,x=ne(p.x,0,p.z),g=Ht.floorTypeAt(Ft.position.x,Ft.position.z),m=Ft.position.y<.3;W.surface=g;let v=W.grounded?g==="rug"?16:g==="tile"?9:11:2.5;l&&m&&g!=="rug"&&(v*=.45),W.tumble>0&&(v=.6),W.sitTarget&&d.set(0,0,0);let b=d.clone().multiplyScalar(f),y=x.length();if(W.tumble<=0&&l&&m&&g!=="rug"&&y>4.6&&b.lengthSq()>1&&x.clone().normalize().dot(b.clone().normalize())<-.2&&(W.tumble=.95,se.thud(.7),H.shake=Math.min(1,H.shake+.3),Zn(120,"Wipeout!",Be(Ft.position).add(ne(0,.8,0)))),x.lerp(b,1-Math.exp(-v*s)),p.x=x.x,p.z=x.z,b.lengthSq()>.01&&W.tumble<=0){let R=Math.atan2(b.x,b.z),N=l?7:9;W.yaw+=oi(Jh(W.yaw,R),-N*s,N*s)}else y>.6&&W.tumble<=0&&(W.yaw+=oi(Jh(W.yaw,Math.atan2(x.x,x.z)),-4*s,4*s));W.turnRate=Jh(W.prevYaw,W.yaw)/Math.max(s,1e-4),W.prevYaw=W.yaw,Ft.quaternion.setFromEuler(0,W.yaw,0),as.reset(),cn.raycastClosest(new E(Ft.position.x,Ft.position.y+.05,Ft.position.z),new E(Ft.position.x,Ft.position.y-.27,Ft.position.z),{collisionFilterMask:Is|Ho,skipBackfaces:!0},as);let w=as.hasHit&&p.y<1.5;if(!w)for(let R of[.24,-.24]){let N=Math.sin(W.yaw)*R,I=Math.cos(W.yaw)*R;as.reset(),cn.raycastClosest(new E(Ft.position.x+N,Ft.position.y+.05,Ft.position.z+I),new E(Ft.position.x+N,Ft.position.y-.27,Ft.position.z+I),{collisionFilterMask:Is,skipBackfaces:!0},as),as.hasHit&&p.y<1.5&&(w=!0)}if(!w&&rm()&&(w=!0),!W.grounded&&w&&(W.landV=Math.abs(W.lastVy),W.landV>3&&(se.thud(.5),H.shake=Math.min(1,H.shake+.12))),W.grounded=w,W.lastVy=p.y,we.jump&&w&&n&&W.tumble<=0&&(p.y=(l?4.6:4.3)*(lo.has("spring")?1.15:1),W.grounded=!1,se.whoosh()),we.jump=!1,w&&p.y>0&&p.y<1.5&&!W.swipeT&&(p.y=Math.min(p.y,.5)),W.onFurniture=null,w&&Ft.position.y>.5){let R=Ft.position,N="furniture";for(let U of Ht.surfaces)if(R.x>U.x0-.25&&R.x<U.x1+.25&&R.z>U.z0-.25&&R.z<U.z1+.25&&Math.abs(R.y-.2-U.top)<.4){N=U.zone;break}W.onFurniture=N;let I={counter:[250,"Counter surfing!"],island:[250,"Up on the island!"],bed:[120,"The forbidden bed"],sofa:[60,"Sofa privileges"],table:[180,"Dancing on the table"],sideboard:[120,"Up on the sideboard"]}[N];I&&!H.firsts[N]&&(H.firsts[N]=1,Zn(I[0],I[1]))}let S=Di.nearest(Ft.position.x,Ft.position.z,.3);if(S&&(S.kind==="soil"||S.kind==="water")&&Ft.position.y<.3&&(W.dirt=Math.min(1,W.dirt+s*(S.kind==="soil"?.5:.25)),Oe.setDirt(W.dirt)),g==="rug"&&y>.5&&(W.dirt=Math.max(0,W.dirt-s*.08),Oe.setDirt(W.dirt)),W.tumble>0&&(W.tumble-=s),W.swipeT>0&&(W.swipeT-=s),W.biteT>0&&(W.biteT-=s),W.scratchT>0&&(W.scratchT-=s),W.pendBite>0&&(W.pendBite-=s)<=0&&Zw(),W.pendScr>0&&(W.pendScr-=s)<=0&&um(),W.vel.set(p.x,p.y,p.z),!n){we.grab=we.bark=!1;return}let A=W.held?null:cm();W.focus=A,we.grab&&(W.held?su(l):A?(hm(A),W.biteT=.42,se.snap()):W.biteT<=.1&&jw()),we.grab=!1;let P=Wn.KeyQ||e?.rb;if(we.scratch&&W.scratchT<=.12&&W.tumble<=0&&Yw(),we.scratch=!1,W.scrHold=P?W.scrHold+s:0,we.bark){se.bark(),Oe.bark();for(let R of Tn.list){if(R.removed||R.held||R.body.type===qt.KINEMATIC)continue;let N=R.body.position.distanceTo(Ft.position);N<2.2&&R.body.mass<1.5&&(R.body.wakeUp(),R.body.velocity.y+=.6*(1-N/2.2),R.body.angularVelocity.x+=(ct()-.5)*3)}H.barkCd<=0&&(Zn(Rt.breed==="choc"?30:15,"Woke the neighbours"),H.barkCd=6,H.stats.barks++),W.held&&su(!1)}we.bark=!1,H.barkCd-=s;let _=Wn.KeyE||e?.y_;if(W.action=null,P&&W.scrHold>.32&&!W.held&&W.tumble<=0){let R=Be(Ft.position),N=Be(Ht.plant.body.position);W.action="dig",W.digT+=s*(Rt.breed==="corgi"?2:1);let I=Math.floor(W.digT*5)!==Math.floor((W.digT-s)*5);if(N.distanceTo(R.clone().setY(N.y))<.9){if(I){se.dig();let U=Oe.mouthWorld(ne());U.y=Math.max(.05,U.y),zn.spawn("chunk",U,6,{color:[.2,.14,.09],size:.02,life:8,speed:1.6,vel:ne(-Math.sin(W.yaw)*1.5,1,-Math.cos(W.yaw)*1.5)}),Di.add("soil",R.x-Math.sin(W.yaw)*.5+(ct()-.5)*.4,0,R.z-Math.cos(W.yaw)*.5+(ct()-.5)*.4,.25+ct()*.2,2.5),W.dirt=Math.min(1,W.dirt+.04),Oe.setDirt(W.dirt)}Math.floor(W.digT)!==Math.floor(W.digT-s)&&W.digT<6.5&&Zn(110,"Digging to China")}else if(I){se.dig();let U=W.onFurniture,z=Oe.mouthWorld(ne());z.y=Math.max(.05,R.y-.15),U==="sofa"||U==="bed"?(zn.spawn("feather",z,4,{color:[1,1,.98],size:.02,life:1e9,speed:1.4,up:1}),W.firstsScr[U]=(W.firstsScr[U]||0)+1,W.firstsScr[U]===8&&Zn(160,U==="sofa"?"Shredded the sofa":"Dug a nest in the bed")):zn.spawn("dust",z,3,{color:[.85,.8,.72],size:.04,life:.8,speed:.6,up:.4})}}else if(_&&W.tumble<=0){let R=Be(Ft.position);if(W.held&&W.held.kind!=="duvet"&&W.held.obj.chewable&&!W.held.obj.chewed){if(W.action="chew",W.chewT+=s,Math.floor(W.chewT*7)!==Math.floor((W.chewT-s)*7)&&se.chew(),W.chewT>(Rt.breed==="lab"?1.1:2.2)){let N=W.held.obj;if(N.chewed=!0,N.mesh.children.forEach(I=>{I.material&&(I.material=I.material.clone(),I.material.color.multiplyScalar(.7))}),N.mesh.scale.set(1.08,.7,.92),Zn(N.chewable,{cushion:"Cushion explosion!",sandwich:"Ate the sandwich!",mail:"Shredded the mail!"}[N.kind]||`Chewed ${N.name}`),N.kind==="sandwich"&&N.mesh.scale.set(.55,.45,.4),N.chewFx==="paper"){se.rip();let I=Oe.mouthWorld(ne());zn.spawn("chunk",I,40,{color:[.95,.93,.88],size:.03,life:1e9,speed:2.2,up:1.2});for(let U=0;U<4;U++)Di.add("trash",I.x+(ct()-.5)*.9,0,I.z+(ct()-.5)*.9,.14+ct()*.1,1.2)}else N.chewFx==="feathers"?(se.rip(),zn.spawn("feather",Oe.mouthWorld(ne()),70,{color:[1,1,.98],size:.025,life:1e9,speed:2.5,up:1.4,spread:.2})):zn.spawn("chunk",Oe.mouthWorld(ne()),12,{color:[.6,.5,.4],size:.015,life:1e9,speed:1.2});W.chewT=0}}else{let N=Oe.mouthWorld(ne()),I=lo.has("tongue"),U=Di.clean(N.x+Math.sin(W.yaw)*.1,N.z+Math.cos(W.yaw)*.1,I?.5:.35,s*(I?1.2:.6)),z=Lr.eatNear(N.x,N.z,I?.45:.3),L=0;for(let K=zn.p.length-1;K>=0;K--){let V=zn.p[K];V.landed&&(V.pos.x-N.x)**2+(V.pos.z-N.z)**2<.12&&(zn.p.splice(K,1),L++)}W.action="lick",(U||z||L)&&ct()<.2&&se.lick()}}else W.digT=Math.max(0,W.digT-s*.2)}function u_(s){if(!W.held)return;if(W.held.kind==="duvet"){let a=Oe.mouthWorld(ne());Ht.duvet.grabPos=a,Ft.velocity.x*=.97,Ft.velocity.z*=.97;return}let t=W.held.obj,e=Oe.mouthSocket;e.updateMatrixWorld(!0);let n=e.getWorldQuaternion(new xn),i=e.getWorldPosition(ne());t.mesh.quaternion.copy(n),t.kind==="tp"&&t.mesh.quaternion.multiply(new xn().setFromEuler(new vn(0,Math.PI/2,0)));let r=new Ti().setFromObject(t.mesh).getCenter(ne()).sub(t.mesh.position);if(t.mesh.position.copy(i).sub(r),W.action==="chew"&&t.mesh.position.add(ne((ct()-.5)*.02,(ct()-.5)*.02,0)),t.isShard?t.body.position.set(t.mesh.position.x,t.mesh.position.y,t.mesh.position.z):Tn.bodyFromMesh(t),t.kind==="tp"){let a=lu(i.x,i.z,Ft.position.y),l=Lr.add(ne(i.x-Math.sin(W.yaw)*.3,0,i.z-Math.cos(W.yaw)*.3),a);if(l){ct()<.3&&se.paper(),H.tpMeters+=l;let c=Math.max(.025,.055-Lr.length*8e-4);t.roll.scale.set(c/.055,1,c/.055),H.tpMeters>=H.tpNext&&(Zn(Math.round(H.tpNext===5?250:150),H.tpNext===5?"Toilet paper river!":`${Math.round(H.tpNext)} m of toilet paper`),H.tpNext+=5)}}}function d_(){vt("score").textContent=H.score.toLocaleString();let s=vt("combo");H.combo>1&&H.comboT>0?(s.textContent=`Combo \xD7${Math.min(1+(H.combo-1)*.5,5).toFixed(1)}`,s.style.opacity=String(oi(H.comboT,0,1))):s.style.opacity="0";let t=ym(),e=Math.floor(t),n=Math.floor((t-e)*60/5)*5,i=`${(e+11)%12+1}:${String(n).padStart(2,"0")} ${e>=12?"PM":"AM"}`;vt("clock").textContent=H.phase==="panic"?`0:${String(Math.max(0,Math.ceil(ro-H.phaseT))).padStart(2,"0")}`:i,vt("goalline").textContent=H.phase==="panic"?`Hide the mess, then sit (C). Good Boy needs suspicion ${ff} or less`:H.phase==="chaos"?"Wreck stuff for points. Hide it all before 5 PM":"",vt("clocklab").textContent=H.phase==="panic"?"until your human walks in":H.phase==="chaos"?"home at 5:00 PM":"",vt("stam").style.width=(H.stamina*100).toFixed(0)+"%",vt("stamwrap").style.opacity=H.stamina<.99?"1":"0.35";let o="";if(H.phase==="chaos"||H.phase==="panic"){if(W.held){let r=W.held.kind==="duvet"?null:W.held.obj;o="<kbd>Click</kbd> drop"+(r?.chewable&&!r.chewed?" &nbsp; <kbd>E</kbd> hold to chew it":"")+(W.zoom?"":" &nbsp; <kbd>Shift</kbd>+<kbd>Click</kbd> throw");let a=il(W.held.kind==="duvet"?ne(0,9,0):W.held.obj.mesh.position);a&&(o+=` &nbsp; <span class="ok">Hidden ${a.name}</span>`)}else if(W.focus)o=`<kbd>Click</kbd> bite ${W.focus.kind==="duvet"?"the duvet":W.focus.kind==="shard"?"a broken piece":W.focus.obj.name}`;else{let r=Be(Ht.plant.body.position),a=Be(Ft.position);r.distanceTo(a.setY(r.y))<.9?o="<kbd>Q</kbd> hold to dig in the pot":W.onFurniture==="sofa"||W.onFurniture==="bed"?o=`<kbd>Q</kbd> hold to scratch up the ${W.onFurniture}`:Di.nearest(Ft.position.x,Ft.position.z,.6)||Lr.pts.length?o="<kbd>E</kbd> hold to lick it clean":o="<kbd>Click</kbd> bite &nbsp; <kbd>Q</kbd> paw scratch &nbsp; <kbd>Right click</kbd> bark"}H.phase==="panic"&&(o+=" &nbsp; <kbd>C</kbd> sit innocently")}if(vt("prompt").innerHTML=o,H.phase==="panic"){let r=cu();vt("evcount").textContent=`Suspicion ${Math.round(r.total)}`,vt("evcount").className=r.total<=ff?"good":r.total<=$0?"sus":"bad"}}var Mm=[];for(let s of Ht.hideZones){let t=new Le(s.x1-s.x0+.1,s.z1-s.z0+.1);t.rotateX(-Math.PI/2);let e=new tt(t,new On({color:8380576,transparent:!0,opacity:0,depthWrite:!1}));e.position.set((s.x0+s.x1)/2,.012,(s.z0+s.z1)/2),on.add(e),Mm.push(e)}var zr=[{name:"High",pr:1.5,msaa:4,gtao:!0,bloom:!0,smaa:!0,finish:!0,shadow:2048,shadowEvery:1,fur:1},{name:"Medium",pr:1,msaa:0,gtao:!1,bloom:!0,smaa:!0,finish:!0,shadow:1024,shadowEvery:2,fur:.55},{name:"Low",pr:.8,msaa:0,gtao:!1,bloom:!1,smaa:!1,finish:!1,shadow:1024,shadowEvery:3,fur:.3}],wm=s=>s==="high"?0:s==="low"?2:1,Bn=wm(Mi),ao=1,J0=0;mn.shadowMap.autoUpdate=!1;mn.shadowMap.needsUpdate=!0;function Nr(s,t=1){let e=zr[s],n=zr[Bn];if(Bn=s,ao=t,Go.enabled=e.gtao,nm.enabled=e.bloom,vf.enabled=e.smaa,mn.setPixelRatio(Math.min(devicePixelRatio,e.pr)*t),Ht.sun.shadow.mapSize.x!==e.shadow&&(Ht.sun.shadow.mapSize.set(e.shadow,e.shadow),Ht.sun.shadow.map&&(Ht.sun.shadow.map.dispose(),Ht.sun.shadow.map=null)),mn.shadowMap.needsUpdate=!0,ri.renderTarget1.samples!==e.msaa)for(let i of[ri.renderTarget1,ri.renderTarget2])i.samples=e.msaa,i.dispose();Oe.setQuality(e.fur),re.hairFur&&re.root.traverse(i=>{i.isInstancedMesh&&i.userData.maxShells&&(i.count=Math.max(3,Math.round(i.userData.maxShells*e.fur)))}),Rf(),p_()}var Ue={acc:0,n:0,t:0,good:0,blockUp:{},fps:60,shownAcc:0,shownN:0,shownT:0};function f_(s){if(Ue.shownAcc+=s,Ue.shownN++,Ue.shownT+=s,Ue.shownT>.5&&(Ue.fps=Ue.shownN/Ue.shownAcc,Ue.shownAcc=Ue.shownN=Ue.shownT=0,hu()),sn&&!ln.has("autoq")||Mi!=="auto"||H.paused||performance.now()<6e3||(Ue.acc+=s,Ue.n++,Ue.t+=s,Ue.t<2))return;let t=Ue.n/Ue.acc;Ue.acc=Ue.n=Ue.t=0;let e=performance.now()/1e3;t<48?(Ue.good=0,ao>.75?Nr(Bn,+(ao-.12).toFixed(2)):Bn<2&&(Ue.blockUp[Bn]=e+60,Nr(Bn+1,1))):t>=58?(Ue.good+=2,Ue.good>=10&&(Ue.good=0,ao<1?Nr(Bn,Math.min(1,+(ao+.12).toFixed(2))):Bn>0&&!(Ue.blockUp[Bn-1]>e)&&Nr(Bn-1,.76))):Ue.good=0}var Br=(()=>{try{return localStorage.getItem("had-fps")==="1"}catch{return!1}})();function hu(){let s=vt("fps");s&&(s.style.display=Br?"block":"none",Br&&(s.textContent=`${Math.round(Ue.fps)} FPS \xB7 ${zr[Bn].name}${ao<1?` ${Math.round(ao*100)}%`:""}${Mi==="auto"?" (auto)":""}`))}function Af(s){Br=s;try{localStorage.setItem("had-fps",s?"1":"0")}catch{}hu();let t=vt("fpsbtn");t&&t.classList.toggle("on",s)}function p_(){hu()}function Rf(){let s=innerWidth,t=innerHeight;mn.setSize(s,t,!1),ri.setPixelRatio(mn.getPixelRatio()),ri.setSize(s,t),en.aspect=s/t,en.updateProjectionMatrix()}addEventListener("resize",Rf);Rf();Nr(Bn);function m_(){J0++,J0%zr[Bn].shadowEvery===0&&(mn.shadowMap.needsUpdate=!0)}var g_=new So,Kh=0,eu=1/60,Q0=0;Mf(9.5);function _m(){if(requestAnimationFrame(_m),sn&&window.__manual)return;let s=Math.min(g_.getDelta(),.05);if(sn&&window.__fixedDt&&(s=window.__fixedDt),H.paused){ri.render();return}Sm(s)}function Sm(s){f_(s),H.slowT>0?(H.slowT-=s,H.timeScale=ni(H.timeScale,H.slowScale,12,s)):H.timeScale=ni(H.timeScale,1,5,s);let t=s*H.timeScale;H.hitStop>0&&(H.hitStop-=s,t*=.05),H.t+=t,H.phaseT+=t,H.comboT>0&&(H.comboT-=s);let e=gf();if(H.phase==="title"){Q0+=s,ye.mode="orbit";let a=Q0*.08+2.4,l=Ht.titleLook;en.position.set(oi(l[0]-.2+Math.sin(a)*3.4,-6.6,6.6),1.6,oi(l[1]-.1+Math.cos(a)*3,-4.6,4.6)),en.lookAt(l[0],.45,l[1])}else H.phase==="intro"?(ye.mode="follow",Sf()&&(H.phaseT=0),H.phaseT>2.5&&(Vo("chaos"),bm=pm(),Li("Chaos time","Wreck it for points. Chain mess together for combos."))):H.phase==="chaos"?(Mf(ym()),i_(t),!Sn.cur&&(H.phaseT>ru||sn&&window.__skipChaos)&&(Vo("panic"),se.keys(),Li("Keys in the door!",`${_e.id==="usual"?"Your human":Dr()} is home in ${ro} seconds. Hide the evidence under furniture or in your bed, lick up the mess, then sit (C).`,"panic"))):H.phase==="panic"?(jn.uniforms.panic.value=.35+Math.sin(H.t*6)*.15,Math.floor(H.phaseT)!==Math.floor(H.phaseT-t)&&se.tick(ro-H.phaseT<10),ro-H.phaseT<3&&!H.keys2&&(H.keys2=1,se.keys()),H.phaseT>ro&&o_()):H.phase==="reveal"&&(jn.uniforms.panic.value=ni(jn.uniforms.panic.value,0,3,s),x_(s));for(let[a,l]of Mm.entries())l.material.opacity=ni(l.material.opacity,H.phase==="panic"?.18+Math.sin(H.t*4+a)*.06:0,4,s);h_(t,s,e),Hw(t),Ht.fx?.(H.t),W.sit=ni(W.sit,W.sitTarget||((H.phase==="reveal"||H.phase==="results")&&(H.rating==="good"||W.sitAtReveal)?1:0),6,t),H.phase==="reveal"&&H.phaseT<.1&&(W.sitAtReveal=W.sit>.6),Kh+=t;let n=0;for(;Kh>=eu&&n<4;)cn.step(eu),Kh-=eu,n++;n===4&&(Kh=0),t_(),Tn.update(t),Xw(),(H.phase==="chaos"||H.phase==="panic")&&_f(!1),$h>0&&($h-=s,$h<=0&&(vt("toast").className="")),u_(t),Ht.duvet.dogSpheres=[{x:Ft.position.x+Math.sin(W.yaw)*.2,y:Ft.position.y+.15,z:Ft.position.z+Math.cos(W.yaw)*.2,r:.32},{x:Ft.position.x-Math.sin(W.yaw)*.25,y:Ft.position.y+.12,z:Ft.position.z-Math.cos(W.yaw)*.25,r:.3}],Ht.duvet.update(t,W.held?.kind==="duvet"?Ht.duvet.grabPos:null),(H.phase==="intro"||H.phase==="title")&&(H.duvBase=Math.max(H.duvBase||0,Ht.duvet.offBedFraction())),!H.duvetScored&&gm()>.45&&(H.duvetScored=!0,Zn(500,"Stole the duvet!",Ht.duvet.p[100].clone())),zn.update(t);let i=Be(Ft.position);i.y-=.2;let o=Math.hypot(W.vel.x,W.vel.z),r=null;W.focus&&W.focus.kind!=="duvet"?r=Be(W.focus.obj.body.position):(H.phase==="reveal"||H.phase==="results")&&(r=re.root.position.clone().add(ne(0,1.6,0))),Oe.update(t,{pos:i,yaw:W.yaw,vel:W.vel,speed:o,grounded:W.grounded,vy:W.vel.y,landV:W.landV,sit:W.sit>.5?1:W.sit,groundFn:lu,turnRate:W.turnRate,tumble:W.tumble>0?1:0,lookAt:r,holding:!!W.held,chew:W.action==="chew",dig:W.action==="dig",lick:W.action==="lick",biteT:W.biteT,scratchT:W.scratchT,scratchSide:W.scratchSide,wag:H.combo>2?1.1:H.phase==="panic"?.15:void 0,accelF:0});for(let a of Oe.mats)a.userData.uniforms.windT.value=H.t;ye.mode==="follow"?Vw(t,s):H.shake>0&&(H.shake=Math.max(0,H.shake-s)),jn.uniforms.time.value=H.t%100,jn.uniforms.sat.value=ni(jn.uniforms.sat.value,H.timeScale<.6?.75:1,6,s),H.phase!=="panic"&&H.phase!=="reveal"&&(jn.uniforms.panic.value=ni(jn.uniforms.panic.value,0,3,s)),jn.enabled=zr[Bn].finish||jn.uniforms.panic.value>.02,sn&&window.__noRender||(m_(),Bn===2&&!jn.enabled?mn.render(on,en):ri.render(s)),Gw(s),tu>0&&(tu-=s,tu<=0&&(vt("banner").className="")),d_()}function x_(s){let t=H.phaseT,e=Be(Ft.position);Ht.door.rotation.y=ni(Ht.door.rotation.y,-1.7,3,s);let n=0;t>.6&&re.root.position.z>Ht.doorPos.z-.7&&(re.root.position.z-=s*1.1,n=1);let i=Math.atan2(e.x-re.root.position.x,e.z-re.root.position.z);t>2.4&&(re.root.rotation.y=ni(re.root.rotation.y,i,4,s)),t>2.6&&!H.dt1&&(H.dt1=1,re.setPose("doubletake"),se.gasp()),t>4.4&&!H.dt2&&(H.dt2=1,re.setPose(H.rating==="good"?"goodboy":H.rating==="sus"?"suspicious":"busted")),re.update(s,n);let o=re.root.position.clone().add(ne(0,1.62,0));if(t<2.4)en.position.lerp(ne(Ht.doorPos.x+(Ht.doorPos.x>0?-1.45:1.45),1.3,2.2),1-Math.exp(-3*s)),en.lookAt(re.root.position.clone().add(ne(0,1.2,0)));else if(t<4.4){let r=ne(Math.sin(re.root.rotation.y),0,Math.cos(re.root.rotation.y)),a=o.clone().addScaledVector(r,1.1).add(ne(.25,-.05,0));en.position.lerp(a,1-Math.exp(-6*s)),en.lookAt(o.clone().add(ne(0,-.05,0)))}else{let r=ne(-Math.sin(re.root.rotation.y),0,-Math.cos(re.root.rotation.y)),a=o.clone().addScaledVector(r,.7).add(ne(.35,.1,0));en.position.lerp(a,1-Math.exp(-4*s)),en.lookAt(e.clone().add(ne(0,.45,0)))}t>7.2&&r_()}vt("play").onclick=()=>Tf();{let s=em(),t=(Yn.find(e=>e.id===En.breed)||Yn[0]).name;vt("daily-sub").textContent=`${En.label}: ${Vi[En.map].name}, ${En.owner.short}, ${t}. Score to beat ${En.par.toLocaleString()}${s.best?` \xB7 your best ${s.best.toLocaleString()}`:""}`,vt("dailybtn").onclick=()=>{if(zi){Tf();return}try{localStorage.setItem("had-daily-go",ls)}catch{}if(sn){let e=new URL(location.href);e.searchParams.set("daily","1"),location.href=e.toString()}else location.reload()},zi&&(vt("play").textContent="Play the daily day",vt("dailybtn").style.display="none")}for(let s of document.querySelectorAll("[data-q]"))s.onclick=()=>{Mi=s.dataset.q;try{localStorage.setItem("had-gfx",Mi)}catch{}for(let t of document.querySelectorAll("[data-q]"))t.classList.toggle("on",t===s);Nr(Mi==="auto"?1:wm(Mi),1)},s.classList.toggle("on",s.dataset.q===Mi);vt("fpsbtn").onclick=()=>Af(!Br);vt("fpsbtn").classList.toggle("on",Br);hu();try{let s=+localStorage.getItem("had-best")||0;s&&(vt("besttitle").textContent=`Your best: ${s.toLocaleString()}`)}catch{}function Ps(){document.body.classList.toggle("practice",wi),vt("practice").textContent=wi?"Leave test mode":"Test mode",vt("d-day").textContent=wi?"Test mode":zi?`Daily day \xB7 ${En.label}`:`Day ${Rt.day}`,vt("d-who").innerHTML=`Coming home at 5 PM: <b>${ii(_e.name)}</b>. ${ii(_e.blurb)}`,vt("d-todo").innerHTML=wf();let s=so(Yn,Rt),t=so(Cs,Rt),e=so(io,Rt);vt("d-breeds").innerHTML=Yn.map(i=>`<button data-breed="${i.id}" class="${i.id===Rt.breed?"on":""}" ${s.includes(i)?"":"disabled"}>${ii(i.name)}${s.includes(i)?"":` \xB7 ${i.at.toLocaleString()}`}</button>`).join(""),vt("d-breedsub").textContent=(zi?"Today everyone plays this dog. ":"")+(Yn.find(i=>i.id===Rt.breed)||Yn[0]).perk,vt("d-collars").innerHTML=Cs.map(i=>`<button data-collar="${i.id}" class="${i.id===Rt.collar?"on":""}" ${t.includes(i)?"":"disabled"}><span class="sw" style="background:#${i.color.toString(16).padStart(6,"0")}"></span>${t.includes(i)?ii(i.name.replace(" collar","")):i.at.toLocaleString()}</button>`).join(""),vt("d-perks").innerHTML=io.map(i=>`<button data-perk="${i.id}" class="${lo.has(i.id)?"on":""}" ${e.includes(i)?"":"disabled"} title="${ii(i.text)}">${ii(i.name)}${e.includes(i)?"":` \xB7 ${i.goals} to-dos`}</button>`).join(""),vt("d-perksub").textContent=e.length?io.filter(i=>lo.has(i.id)).map(i=>i.text).join(" ")||"Tap a trick to switch it on.":"Finish to-dos to learn tricks.";let n=hf(Rt);vt("d-bank").textContent=`${Rt.bank.toLocaleString()}${Rt.goalsDone?` \xB7 ${Rt.goalsDone} to-dos done`:""}`,vt("d-bar").style.width=n.score?Math.min(100,Rt.bank/n.score.at*100).toFixed(1)+"%":"100%",wi&&v_(),vt("d-next").textContent=n.score?`Next unlock: ${n.score.name} at ${n.score.at.toLocaleString()}`:"Everything unlocked.";for(let i of document.querySelectorAll("[data-breed]"))i.onclick=()=>{zi||Rt.breed===i.dataset.breed||(Rt.breed=i.dataset.breed,df(),iu(),Ps())};for(let i of document.querySelectorAll("[data-collar]"))i.onclick=()=>{Rt.collar!==i.dataset.collar&&(Rt.collar=i.dataset.collar,df(),iu(),Ps())};for(let i of document.querySelectorAll("[data-perk]"))i.onclick=()=>{let o=i.dataset.perk;Rt.perksOff=Rt.perksOff.includes(o)?Rt.perksOff.filter(r=>r!==o):[...Rt.perksOff,o],lo=jh(Rt),df(),Ps()}}function df(){if(wi){el();return}if(sn&&!ln.has("save"))return;let s=lf();s.breed=Rt.breed,s.collar=Rt.collar,s.perksOff=Rt.perksOff,cf(s)}function ou(s){let t=Pr.find(e=>e.id===s);!t||t===_e||(_e=t,on.remove(re.root),re=new $a(on,_e.look))}function sl(s){H.goals=s.map(t=>tl.find(e=>e.id===t)).filter(Boolean).map(t=>({...t,done:!1}))}function el(){nu.set({owner:_e.id,goals:H.goals.map(s=>s.id),breed:Rt.breed,collar:Rt.collar,perksOff:Rt.perksOff})}function Cf(s,t){if(s===wi)return;wi=s;let e=Rt.breed,n=Rt.collar;s?(Object.assign(Rt,{bank:1e6,goalsDone:999}),t&&(Rt.breed=t.breed||Rt.breed,Rt.collar=t.collar||Rt.collar,Rt.perksOff=t.perksOff||[],ou(t.owner),t.goals?.length&&sl(t.goals)),el()):(Object.assign(Rt,{...j0,perksOff:[...j0.perksOff]}),ou(cs.owner.id),sl(cs.goals.map(i=>i.id)),nu.set(null)),lo=jh(Rt),(Rt.breed!==e||Rt.collar!==n)&&iu(),Ps()}function v_(){vt("d-who").innerHTML=`Everything is unlocked and nothing here is saved. Coming home: <b>${ii(_e.name)}</b>. ${ii(_e.blurb)}`,vt("d-owners").innerHTML=Pr.map(t=>`<button data-owner="${t.id}" class="${t===_e?"on":""}">${{usual:"Usual human",neat:"Neat freak",dad:"Tired dad",teen:"Teenager"}[t.id]||ii(t.name)}</button>`).join("");let s=t=>tl.map(e=>`<option value="${e.id}" ${e.id===t?"selected":""}>${ii(e.text)}</option>`).join("");vt("d-goalpick").innerHTML=H.goals.map((t,e)=>`<select data-slot="${e}">${s(t.id)}</select>`).join("")+'<button id="d-reroll">Reroll the to-dos</button>';for(let t of document.querySelectorAll("[data-owner]"))t.onclick=()=>{ou(t.dataset.owner),el(),Ps()};for(let t of document.querySelectorAll("[data-slot]"))t.onchange=()=>{let e=H.goals.map(n=>n.id);e[+t.dataset.slot]=t.value,sl(e),el(),Ps()};vt("d-reroll").onclick=()=>{sl(Zh({...Rt,day:2,lastGoals:H.goals.map(t=>t.id)}).goals.map(t=>t.id)),el(),Ps()}}vt("practice").onclick=()=>Cf(!wi);nu.get()&&Cf(!0,nu.get());Ps();vt("loading").remove();for(let s=0;s<30;s++)cn.step(eu);for(let s of Tn.list)Tn.sync(s),s.body.type===qt.DYNAMIC&&s.body.sleep();requestAnimationFrame(_m);window.__game={robot:yf,prog:Rt,get OWN(){return _e},get practice(){return wi},get qLevel(){return Bn},get prScale(){return ao},setShowFps:Af,setPractice:Cf,setOwner:ou,setGoals:sl,today:cs,checkGoals:_f,rebuildDog:iu,renderDayCard:Ps,render:()=>ri.render(.016),finish:jn,overview:oo,renderer:mn,get owner(){return re},audio:se,particles:zn,groundAt:lu,findGrabTarget:cm,grab:hm,drop:su,swipe:um,S:H,D:W,get dog(){return Oe},dogBody:Ft,props:Tn,keys:Wn,input:we,startGame:Tf,C:ye,W:Ht,tick:Sm,evidence:cu,setPhase:Vo,decals:Di,ribbon:Lr,camera:en,scene:on,setTimeOfDay:Mf};
/*! Bundled license information:

three180/build/three.core.js:
three180/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
