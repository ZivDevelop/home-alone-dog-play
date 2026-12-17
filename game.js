var Lf=0,wu=1,Df=2;var Su=1,Dl=2,Ni=3,Qi=0,yn=1,Oe=2,nn=0,to=1,Jr=2,Eu=3,Tu=4,Fl=5,jn=100,Ff=101,Bf=102,zf=103,Uf=104,co=200,Of=201,kf=202,Hf=203,ol=204,rl=205,Qr=206,Vf=207,$r=208,Gf=209,Wf=210,qf=211,Xf=212,Yf=213,jf=214,Bl=0,zl=1,Ul=2,eo=3,Ol=4,kl=5,Hl=6,Vl=7,Gl=0,Zf=1,Kf=2,ns=0,Wl=1,ql=2,Xl=3,Yo=4,Yl=5,jl=6,Zl=7;var Au=300,ho=301,uo=302,Kl=303,Jl=304,ta=306,vn=1e3,ws=1001,al=1002,en=1003,Jf=1004;var ea=1005;var Zn=1006,Ql=1007;var Li=1008;var Jn=1009,Ru=1010,Cu=1011,jo=1012,$l=1013,Ls=1014,wi=1015,sn=1016,tc=1017,ec=1018,Ds=1020,Pu=35902,Iu=35899,Nu=1021,Lu=1022,kn=1023,Ho=1026,Fs=1027,nc=1028,ic=1029,Du=1030,sc=1031;var oc=1033,na=33776,ia=33777,sa=33778,oa=33779,rc=35840,ac=35841,lc=35842,cc=35843,hc=36196,uc=37492,dc=37496,fc=37808,pc=37809,mc=37810,gc=37811,xc=37812,vc=37813,yc=37814,Mc=37815,bc=37816,_c=37817,wc=37818,Sc=37819,Ec=37820,Tc=37821,Ac=36492,Rc=36494,Cc=36495,Pc=36283,Ic=36284,Nc=36285,Lc=36286;var Er=2300,ll=2301,sl=2302,fu=2400,pu=2401,mu=2402;var Qf=3200,$f=3201;var ra=0,tp=1,is="",Ie="srgb",no="srgb-linear",Tr="linear",Me="srgb";var $s=7680;var gu=519,ep=512,np=513,ip=514,Fu=515,sp=516,op=517,rp=518,ap=519,xu=35044;var Bu="300 es",_i=2e3,Ar=2001;var $i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oh=Math.PI/180,Rr=180/Math.PI;function aa(){let o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[o&255]+wn[o>>8&255]+wn[o>>16&255]+wn[o>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function ce(o,t,e){return Math.max(t,Math.min(e,o))}function sm(o,t){return(o%t+t)%t}function kh(o,t,e){return(1-e)*o+e*t}function mr(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function On(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}var _t=class o{constructor(t=0,e=0){o.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=s[r+0],f=s[r+1],p=s[r+2],x=s[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==p){let g=1-a,m=l*u+c*f+h*p+d*x,v=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let w=Math.sqrt(M),S=Math.atan2(w,m*v);g=Math.sin(g*S)/w,a=Math.sin(a*S)/w}let y=a*v;if(l=l*g+u*y,c=c*g+f*y,h=h*g+p*y,d=d*g+x*y,g===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r],u=s[r+1],f=s[r+2],p=s[r+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(s/2),u=l(n/2),f=l(i/2),p=l(s/2);switch(r){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+i*c-s*l,this._y=i*h+r*l+s*a-n*c,this._z=s*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=r*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class o{constructor(t=0,e=0,n=0){o.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),h=2*(a*e-s*i),d=2*(s*n-r*e);return this.x=e+l*c+r*d-a*h,this.y=n+l*h+a*c-s*d,this.z=i+l*d+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hh.copy(this).projectOnVector(t),this.sub(Hh)}reflect(t){return this.sub(Hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hh=new D,lf=new ln,se=class o{constructor(t,e,n,i,s,r,a,l,c){o.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,c)}set(t,e,n,i,s,r,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],v=i[1],M=i[4],y=i[7],w=i[2],S=i[5],R=i[8];return s[0]=r*x+a*v+l*w,s[3]=r*g+a*M+l*S,s[6]=r*m+a*y+l*R,s[1]=c*x+h*v+d*w,s[4]=c*g+h*M+d*S,s[7]=c*m+h*y+d*R,s[2]=u*x+f*v+p*w,s[5]=u*g+f*M+p*S,s[8]=u*m+f*y+p*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*s*h+n*a*l+i*s*c-i*r*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*r-a*c,u=a*l-h*s,f=c*s-r*l,p=e*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*r)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*s-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(r*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Vh.makeScale(t,e)),this}rotate(t){return this.premultiply(Vh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vh=new se;function zu(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Cr(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function lp(){let o=Cr("canvas");return o.style.display="block",o}var cf={};function Vo(o){o in cf||(cf[o]=!0,console.warn(o))}function cp(o,t,e){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var hf=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uf=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function om(){let o={enabled:!0,workingColorSpace:no,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Me&&(i.r=Ji(i.r),i.g=Ji(i.g),i.b=Ji(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Me&&(i.r=ko(i.r),i.g=ko(i.g),i.b=ko(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===is?Tr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Vo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Vo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[no]:{primaries:t,whitePoint:n,transfer:Tr,toXYZ:hf,fromXYZ:uf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:hf,fromXYZ:uf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),o}var de=om();function Ji(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ko(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}var Ao,cl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ao===void 0&&(Ao=Cr("canvas")),Ao.width=t.width,Ao.height=t.height;let i=Ao.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ao}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ji(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ji(e[n]/255)*255):e[n]=Ji(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rm=0,Go=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=aa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(Gh(i[r].image)):s.push(Gh(i[r]))}else s=Gh(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Gh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?cl.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var am=0,Wh=new D,mn=class o extends $i{constructor(t=o.DEFAULT_IMAGE,e=o.DEFAULT_MAPPING,n=ws,i=ws,s=Zn,r=Li,a=kn,l=Jn,c=o.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=aa(),this.name="",this.source=new Go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wh).x}get height(){return this.source.getSize(Wh).y}get depth(){return this.source.getSize(Wh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vn:t.x=t.x-Math.floor(t.x);break;case ws:t.x=t.x<0?0:1;break;case al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vn:t.y=t.y-Math.floor(t.y);break;case ws:t.y=t.y<0?0:1;break;case al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Au;mn.DEFAULT_ANISOTROPY=1;var Te=class o{constructor(t=0,e=0,n=0,i=1){o.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,w=(m+1)/2,S=(h+u)/4,R=(d+x)/4,P=(p+g)/4;return M>y&&M>w?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=S/n,s=R/n):y>w?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=S/i,s=P/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=R/s,i=P/s),this.set(n,i,s,e),this}let v=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hl=class extends $i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let i={width:t,height:e,depth:n.depth},s=new mn(i);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Go(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ge=class extends hl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pr=class extends mn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ul=class extends mn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ci=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,yi):yi.fromBufferAttribute(s,r),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(t.matrixWorld),this.union(Ua)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gr),Oa.subVectors(this.max,gr),Ro.subVectors(t.a,gr),Co.subVectors(t.b,gr),Po.subVectors(t.c,gr),gs.subVectors(Co,Ro),xs.subVectors(Po,Co),Zs.subVectors(Ro,Po);let e=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Zs.z,Zs.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Zs.z,0,-Zs.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Zs.y,Zs.x,0];return!qh(e,Ro,Co,Po,Oa)||(e=[1,0,0,0,1,0,0,0,1],!qh(e,Ro,Co,Po,Oa))?!1:(ka.crossVectors(gs,xs),e=[ka.x,ka.y,ka.z],qh(e,Ro,Co,Po,Oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new D,new D,new D,new D,new D,new D,new D,new D],yi=new D,Ua=new ci,Ro=new D,Co=new D,Po=new D,gs=new D,xs=new D,Zs=new D,gr=new D,Oa=new D,ka=new D,Ks=new D;function qh(o,t,e,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){Ks.fromArray(o,s);let a=i.x*Math.abs(Ks.x)+i.y*Math.abs(Ks.y)+i.z*Math.abs(Ks.z),l=t.dot(Ks),c=e.dot(Ks),h=n.dot(Ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var lm=new ci,xr=new D,Xh=new D,Ss=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):lm.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(xr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(Xh)),this.expandByPoint(xr.copy(t.center).sub(Xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yi=new D,Yh=new D,Ha=new D,vs=new D,jh=new D,Va=new D,Zh=new D,Ir=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yi.copy(this.origin).addScaledVector(this.direction,e),Yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Yh.copy(t).add(e).multiplyScalar(.5),Ha.copy(e).sub(t).normalize(),vs.copy(this.origin).sub(Yh);let s=t.distanceTo(e)*.5,r=-this.direction.dot(Ha),a=vs.dot(this.direction),l=-vs.dot(Ha),c=vs.lengthSq(),h=Math.abs(1-r*r),d,u,f,p;if(h>0)if(d=r*l-a,u=r*a-l,p=s*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+r*u+2*a)+u*(r*d+u+2*l)+c}else u=s,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-r*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(r*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=r>0?-s:s,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Yh).addScaledVector(Ha,u),f}intersectSphere(t,e){Yi.subVectors(t.center,this.origin);let n=Yi.dot(this.direction),i=Yi.dot(Yi)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Yi)!==null}intersectTriangle(t,e,n,i,s){jh.subVectors(e,t),Va.subVectors(n,t),Zh.crossVectors(jh,Va);let r=this.direction.dot(Zh),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;vs.subVectors(this.origin,t);let l=a*this.direction.dot(Va.crossVectors(vs,Va));if(l<0)return null;let c=a*this.direction.dot(jh.cross(vs));if(c<0||l+c>r)return null;let h=-a*vs.dot(Zh);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class o{constructor(t,e,n,i,s,r,a,l,c,h,d,u,f,p,x,g){o.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,c,h,d,u,f,p,x,g)}set(t,e,n,i,s,r,a,l,c,h,d,u,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new o().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Io.setFromMatrixColumn(t,0).length(),s=1/Io.setFromMatrixColumn(t,1).length(),r=1/Io.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let u=r*h,f=r*d,p=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=r*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=r*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*a,e[4]=-r*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=r*h,e[9]=x-u*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){let u=r*h,f=r*d,p=a*h,x=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){let u=r*l,f=r*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=r*l,f=r*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=r*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cm,t,hm)}lookAt(t,e,n){let i=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),ys.crossVectors(n,Xn),ys.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),ys.crossVectors(n,Xn)),ys.normalize(),Ga.crossVectors(Xn,ys),i[0]=ys.x,i[4]=Ga.x,i[8]=Xn.x,i[1]=ys.y,i[5]=Ga.y,i[9]=Xn.y,i[2]=ys.z,i[6]=Ga.z,i[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],M=n[7],y=n[11],w=n[15],S=i[0],R=i[4],P=i[8],b=i[12],_=i[1],I=i[5],F=i[9],N=i[13],U=i[2],B=i[6],T=i[10],j=i[14],O=i[3],X=i[7],st=i[11],lt=i[15];return s[0]=r*S+a*_+l*U+c*O,s[4]=r*R+a*I+l*B+c*X,s[8]=r*P+a*F+l*T+c*st,s[12]=r*b+a*N+l*j+c*lt,s[1]=h*S+d*_+u*U+f*O,s[5]=h*R+d*I+u*B+f*X,s[9]=h*P+d*F+u*T+f*st,s[13]=h*b+d*N+u*j+f*lt,s[2]=p*S+x*_+g*U+m*O,s[6]=p*R+x*I+g*B+m*X,s[10]=p*P+x*F+g*T+m*st,s[14]=p*b+x*N+g*j+m*lt,s[3]=v*S+M*_+y*U+w*O,s[7]=v*R+M*I+y*B+w*X,s[11]=v*P+M*F+y*T+w*st,s[15]=v*b+M*N+y*j+w*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+s*l*d-i*c*d-s*a*u+n*c*u+i*a*f-n*l*f)+x*(+e*l*f-e*c*u+s*r*u-i*r*f+i*c*h-s*l*h)+g*(+e*c*d-e*a*f-s*r*d+n*r*f+s*a*h-n*c*h)+m*(-i*a*h-e*l*d+e*a*u+i*r*d-n*r*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=d*g*c-x*u*c+x*l*f-a*g*f-d*l*m+a*u*m,M=p*u*c-h*g*c-p*l*f+r*g*f+h*l*m-r*u*m,y=h*x*c-p*d*c+p*a*f-r*x*f-h*a*m+r*d*m,w=p*d*l-h*x*l-p*a*u+r*x*u+h*a*g-r*d*g,S=e*v+n*M+i*y+s*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return t[0]=v*R,t[1]=(x*u*s-d*g*s-x*i*f+n*g*f+d*i*m-n*u*m)*R,t[2]=(a*g*s-x*l*s+x*i*c-n*g*c-a*i*m+n*l*m)*R,t[3]=(d*l*s-a*u*s-d*i*c+n*u*c+a*i*f-n*l*f)*R,t[4]=M*R,t[5]=(h*g*s-p*u*s+p*i*f-e*g*f-h*i*m+e*u*m)*R,t[6]=(p*l*s-r*g*s-p*i*c+e*g*c+r*i*m-e*l*m)*R,t[7]=(r*u*s-h*l*s+h*i*c-e*u*c-r*i*f+e*l*f)*R,t[8]=y*R,t[9]=(p*d*s-h*x*s-p*n*f+e*x*f+h*n*m-e*d*m)*R,t[10]=(r*x*s-p*a*s+p*n*c-e*x*c-r*n*m+e*a*m)*R,t[11]=(h*a*s-r*d*s-h*n*c+e*d*c+r*n*f-e*a*f)*R,t[12]=w*R,t[13]=(h*x*i-p*d*i+p*n*u-e*x*u-h*n*g+e*d*g)*R,t[14]=(p*a*i-r*x*i-p*n*l+e*x*l+r*n*g-e*a*g)*R,t[15]=(r*d*i-h*a*i+h*n*l-e*d*l-r*n*u+e*a*u)*R,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,c=s*r,h=s*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,c=s+s,h=r+r,d=a+a,u=s*c,f=s*h,p=s*d,x=r*h,g=r*d,m=a*d,v=l*c,M=l*h,y=l*d,w=n.x,S=n.y,R=n.z;return i[0]=(1-(x+m))*w,i[1]=(f+y)*w,i[2]=(p-M)*w,i[3]=0,i[4]=(f-y)*S,i[5]=(1-(u+m))*S,i[6]=(g+v)*S,i[7]=0,i[8]=(p+M)*R,i[9]=(g-v)*R,i[10]=(1-(u+x))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Io.set(i[0],i[1],i[2]).length(),r=Io.set(i[4],i[5],i[6]).length(),a=Io.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Mi.copy(this);let c=1/s,h=1/r,d=1/a;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=d,Mi.elements[9]*=d,Mi.elements[10]*=d,e.setFromRotationMatrix(Mi),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,i,s,r,a=_i,l=!1){let c=this.elements,h=2*s/(e-t),d=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(l)p=s/(r-s),x=r*s/(r-s);else if(a===_i)p=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(a===Ar)p=-r/(r-s),x=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=_i,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(l)p=1/(r-s),x=r/(r-s);else if(a===_i)p=-2/(r-s),x=-(r+s)/(r-s);else if(a===Ar)p=-1/(r-s),x=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Io=new D,Mi=new he,cm=new D(0,0,0),hm=new D(1,1,1),ys=new D,Ga=new D,Xn=new D,df=new he,ff=new ln,cn=class o{constructor(t=0,e=0,n=0,i=o.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ce(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return df.makeRotationFromQuaternion(t),this.setFromRotationMatrix(df,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ff.setFromEuler(this),this.setFromQuaternion(ff,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Wo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},um=0,pf=new D,No=new ln,ji=new he,Wa=new D,vr=new D,dm=new D,fm=new ln,mf=new D(1,0,0),gf=new D(0,1,0),xf=new D(0,0,1),vf={type:"added"},pm={type:"removed"},Lo={type:"childadded",child:null},Kh={type:"childremoved",child:null},Kt=class o extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=aa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=o.DEFAULT_UP.clone();let t=new D,e=new cn,n=new ln,i=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new se}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=o.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=o.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return No.setFromAxisAngle(t,e),this.quaternion.multiply(No),this}rotateOnWorldAxis(t,e){return No.setFromAxisAngle(t,e),this.quaternion.premultiply(No),this}rotateX(t){return this.rotateOnAxis(mf,t)}rotateY(t){return this.rotateOnAxis(gf,t)}rotateZ(t){return this.rotateOnAxis(xf,t)}translateOnAxis(t,e){return pf.copy(t).applyQuaternion(this.quaternion),this.position.add(pf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mf,t)}translateY(t){return this.translateOnAxis(gf,t)}translateZ(t){return this.translateOnAxis(xf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wa.copy(t):Wa.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(vr,Wa,this.up):ji.lookAt(Wa,vr,this.up),this.quaternion.setFromRotationMatrix(ji),i&&(ji.extractRotation(i.matrixWorld),No.setFromRotationMatrix(ji),this.quaternion.premultiply(No.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vf),Lo.child=t,this.dispatchEvent(Lo),Lo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pm),Kh.child=t,this.dispatchEvent(Kh),Kh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vf),Lo.child=t,this.dispatchEvent(Lo),Lo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,t,dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,fm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),f=r(t.animations),p=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Kt.DEFAULT_UP=new D(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bi=new D,Zi=new D,Jh=new D,Ki=new D,Do=new D,Fo=new D,yf=new D,Qh=new D,$h=new D,tu=new D,eu=new Te,nu=new Te,iu=new Te,_s=class o{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),bi.subVectors(t,e),i.cross(bi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){bi.subVectors(i,e),Zi.subVectors(n,e),Jh.subVectors(t,e);let r=bi.dot(bi),a=bi.dot(Zi),l=bi.dot(Jh),c=Zi.dot(Zi),h=Zi.dot(Jh),d=r*c-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(r*h-a*l)*u;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,n,i,s,r,a,l){return this.getBarycoord(t,e,n,i,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ki.x),l.addScaledVector(r,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(t,e,n,i,s,r){return eu.setScalar(0),nu.setScalar(0),iu.setScalar(0),eu.fromBufferAttribute(t,e),nu.fromBufferAttribute(t,n),iu.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(eu,s.x),r.addScaledVector(nu,s.y),r.addScaledVector(iu,s.z),r}static isFrontFacing(t,e,n,i){return bi.subVectors(n,e),Zi.subVectors(t,e),bi.cross(Zi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),bi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return o.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return o.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return o.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return o.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return o.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;Do.subVectors(i,n),Fo.subVectors(s,n),Qh.subVectors(t,n);let l=Do.dot(Qh),c=Fo.dot(Qh);if(l<=0&&c<=0)return e.copy(n);$h.subVectors(t,i);let h=Do.dot($h),d=Fo.dot($h);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Do,r);tu.subVectors(t,s);let f=Do.dot(tu),p=Fo.dot(tu);if(p>=0&&f<=p)return e.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Fo,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return yf.subVectors(s,i),a=(d-h)/(d-h+(f-p)),e.copy(i).addScaledVector(yf,a);let m=1/(g+x+u);return r=x*m,a=u*m,e.copy(n).addScaledVector(Do,r).addScaledVector(Fo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},qa={h:0,s:0,l:0};function su(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}var At=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=de.workingColorSpace){if(t=sm(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=su(r,s,t+1/3),this.g=su(r,s,t),this.b=su(r,s,t-1/3)}return de.colorSpaceToWorking(this,i),this}setStyle(t,e=Ie){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=hp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=ko(t.r),this.g=ko(t.g),this.b=ko(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return de.workingToColorSpace(Sn.copy(this),t),Math.round(ce(Sn.r*255,0,255))*65536+Math.round(ce(Sn.g*255,0,255))*256+Math.round(ce(Sn.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,i=Sn.g,s=Sn.b,r=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+r)/2;if(a===r)l=0,c=0;else{let d=r-a;switch(c=h<=.5?d/(r+a):d/(2-r-a),r){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=Ie){de.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,i=Sn.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ms),this.setHSL(Ms.h+t,Ms.s+e,Ms.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ms),t.getHSL(qa);let n=kh(Ms.h,qa.h,e),i=kh(Ms.s,qa.s,e),s=kh(Ms.l,qa.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new At;At.NAMES=hp;var mm=0,Ii=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=aa(),this.name="",this.type="Material",this.blending=to,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ol,this.blendDst=rl,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==to&&(n.blending=this.blending),this.side!==Qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ol&&(n.blendSrc=this.blendSrc),this.blendDst!==rl&&(n.blendDst=this.blendDst),this.blendEquation!==jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==eo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let a in s){let l=s[a];delete l.metadata,r.push(l)}return r}if(e){let s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Pn=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var tn=new D,Xa=new _t,gm=0,Ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xu,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xa.fromBufferAttribute(this,e),Xa.applyMatrix3(t),this.setXY(e,Xa.x,Xa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=On(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mr(e,this.array)),e}setX(t,e){return this.normalized&&(e=On(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mr(e,this.array)),e}setY(t,e){return this.normalized&&(e=On(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=On(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mr(e,this.array)),e}setW(t,e){return this.normalized&&(e=On(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=On(e,this.array),n=On(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=On(e,this.array),n=On(n,this.array),i=On(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=On(e,this.array),n=On(n,this.array),i=On(i,this.array),s=On(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xu&&(t.usage=this.usage),t}};var Nr=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lr=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},xm=0,li=new he,ou=new Kt,Bo=new D,Yn=new ci,yr=new ci,pn=new D,Ue=class o extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=aa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zu(t)?Lr:Nr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new se().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,n){return li.makeTranslation(t,e,n),this.applyMatrix4(li),this}scale(t,e,n){return li.makeScale(t,e,n),this.applyMatrix4(li),this}lookAt(t){return ou.lookAt(t),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bo).negate(),this.translate(Bo.x,Bo.y,Bo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Yn.setFromBufferAttribute(s),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];yr.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(Yn.min,yr.min),Yn.expandByPoint(pn),pn.addVectors(Yn.max,yr.max),Yn.expandByPoint(pn)):(Yn.expandByPoint(yr.min),Yn.expandByPoint(yr.max))}Yn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)pn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(pn));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)pn.fromBufferAttribute(a,c),l&&(Bo.fromBufferAttribute(t,c),pn.add(Bo)),i=Math.max(i,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new D,l[P]=new D;let c=new D,h=new D,d=new D,u=new _t,f=new _t,p=new _t,x=new D,g=new D;function m(P,b,_){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,_),u.fromBufferAttribute(s,P),f.fromBufferAttribute(s,b),p.fromBufferAttribute(s,_),h.sub(c),d.sub(c),f.sub(u),p.sub(u);let I=1/(f.x*p.y-p.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(I),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(I),a[P].add(x),a[b].add(x),a[_].add(x),l[P].add(g),l[b].add(g),l[_].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,b=v.length;P<b;++P){let _=v[P],I=_.start,F=_.count;for(let N=I,U=I+F;N<U;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new D,y=new D,w=new D,S=new D;function R(P){w.fromBufferAttribute(i,P),S.copy(w);let b=a[P];M.copy(b),M.sub(w.multiplyScalar(w.dot(b))).normalize(),y.crossVectors(S,b);let I=y.dot(l[P])<0?-1:1;r.setXYZW(P,M.x,M.y,M.z,I)}for(let P=0,b=v.length;P<b;++P){let _=v[P],I=_.start,F=_.count;for(let N=I,U=I+F;N<U;N+=3)R(t.getX(N+0)),R(t.getX(N+1)),R(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new D,s=new D,r=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new Ye(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new o,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mf=new he,Js=new Ir,Ya=new Ss,bf=new D,ja=new D,Za=new D,Ka=new D,ru=new D,Ja=new D,_f=new D,Qa=new D,tt=class extends Kt{constructor(t=new Ue,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Ja.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],d=s[l];h!==0&&(ru.fromBufferAttribute(d,t),r?Ja.addScaledVector(ru,h):Ja.addScaledVector(ru.sub(e),h))}e.add(Ja)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(s),Js.copy(t.ray).recast(t.near),!(Ya.containsPoint(Js.origin)===!1&&(Js.intersectSphere(Ya,bf)===null||Js.origin.distanceToSquared(bf)>(t.far-t.near)**2))&&(Mf.copy(s).invert(),Js.copy(t.ray).applyMatrix4(Mf),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=r[g.materialIndex],v=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,w=M;y<w;y+=3){let S=a.getX(y),R=a.getX(y+1),P=a.getX(y+2);i=$a(this,m,t,n,c,h,d,S,R,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);i=$a(this,r,t,n,c,h,d,v,M,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=r[g.materialIndex],v=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,w=M;y<w;y+=3){let S=y,R=y+1,P=y+2;i=$a(this,m,t,n,c,h,d,S,R,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=g,M=g+1,y=g+2;i=$a(this,r,t,n,c,h,d,v,M,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function vm(o,t,e,n,i,s,r,a){let l;if(t.side===yn?l=n.intersectTriangle(r,s,i,!0,a):l=n.intersectTriangle(i,s,r,t.side===Qi,a),l===null)return null;Qa.copy(a),Qa.applyMatrix4(o.matrixWorld);let c=e.ray.origin.distanceTo(Qa);return c<e.near||c>e.far?null:{distance:c,point:Qa.clone(),object:o}}function $a(o,t,e,n,i,s,r,a,l,c){o.getVertexPosition(a,ja),o.getVertexPosition(l,Za),o.getVertexPosition(c,Ka);let h=vm(o,t,e,n,ja,Za,Ka,_f);if(h){let d=new D;_s.getBarycoord(_f,ja,Za,Ka,d),i&&(h.uv=_s.getInterpolatedAttribute(i,a,l,c,d,new _t)),s&&(h.uv1=_s.getInterpolatedAttribute(s,a,l,c,d,new _t)),r&&(h.normal=_s.getInterpolatedAttribute(r,a,l,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};_s.getNormal(ja,Za,Ka,u.normal),h.face=u,h.barycoord=d}return h}var Ne=class o extends Ue{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,r,s,0),p("z","y","x",1,-1,n,e,-t,r,s,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2));function p(x,g,m,v,M,y,w,S,R,P,b){let _=y/R,I=w/P,F=y/2,N=w/2,U=S/2,B=R+1,T=P+1,j=0,O=0,X=new D;for(let st=0;st<T;st++){let lt=st*I-N;for(let $=0;$<B;$++){let ft=$*_-F;X[x]=ft*v,X[g]=lt*M,X[m]=U,c.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[m]=S>0?1:-1,h.push(X.x,X.y,X.z),d.push($/R),d.push(1-st/P),j+=1}}for(let st=0;st<P;st++)for(let lt=0;lt<R;lt++){let $=u+lt+B*st,ft=u+lt+B*(st+1),zt=u+(lt+1)+B*(st+1),Qt=u+(lt+1)+B*st;l.push($,ft,Qt),l.push(ft,zt,Qt),O+=6}a.addGroup(f,O,b),f+=O,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function fo(o){let t={};for(let e in o){t[e]={};for(let n in o[e]){let i=o[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Tn(o){let t={};for(let e=0;e<o.length;e++){let n=fo(o[e]);for(let i in n)t[i]=n[i]}return t}function ym(o){let t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function Uu(o){let t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var hn={clone:fo,merge:Tn},Mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mm,this.fragmentShader=bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fo(t.uniforms),this.uniformsGroups=ym(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Dr=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bs=new D,wf=new _t,Sf=new _t,an=class extends Dr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Oh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(Oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,wf,Sf),e.subVectors(Sf,wf)}setViewOffset(t,e,n,i,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Oh*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zo=-90,Uo=1,dl=class extends Kt{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new an(zo,Uo,t,e);i.layers=this.layers,this.add(i);let s=new an(zo,Uo,t,e);s.layers=this.layers,this.add(s);let r=new an(zo,Uo,t,e);r.layers=this.layers,this.add(r);let a=new an(zo,Uo,t,e);a.layers=this.layers,this.add(a);let l=new an(zo,Uo,t,e);l.layers=this.layers,this.add(l);let c=new an(zo,Uo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,l]=e;for(let c of e)this.remove(c);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,r,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Fr=class extends mn{constructor(t=[],e=ho,n,i,s,r,a,l,c,h){super(t,e,n,i,s,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fl=class extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Fr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ne(5,5,5),s=new we({name:"CubemapFromEquirect",uniforms:fo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:nn});s.uniforms.tEquirect.value=e;let r=new tt(i,s),a=e.minFilter;return e.minFilter===Li&&(e.minFilter=Zn),new dl(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}},oe=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},_m={type:"move"},qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_m)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var io=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Es=class extends mn{constructor(t=null,e=1,n=1,i,s,r,a,l,c=en,h=en,d,u){super(null,r,a,l,c,h,i,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ts=class extends Ye{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Oo=new he,Ef=new he,tl=[],Tf=new ci,wm=new he,Mr=new tt,br=new Ss,ts=class extends tt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,wm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oo),Tf.copy(t.boundingBox).applyMatrix4(Oo),this.boundingBox.union(Tf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oo),br.copy(t.boundingSphere).applyMatrix4(Oo),this.boundingSphere.union(br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),t.ray.intersectsSphere(br)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Oo),Ef.multiplyMatrices(n,Oo),Mr.matrixWorld=Ef,Mr.raycast(t,tl);for(let r=0,a=tl.length;r<a;r++){let l=tl[r];l.instanceId=s,l.object=this,e.push(l)}tl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Es(new Float32Array(i*this.count),i,this.count,nc,wi));let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let a=this.geometry.morphTargetsRelative?1:1-r,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},au=new D,Sm=new D,Em=new se,Pi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=au.subVectors(n,e).cross(Sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(au),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Em.getNormalMatrix(t),i=this.coplanarPoint(au).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qs=new Ss,Tm=new _t(.5,.5),el=new D,Xo=class{constructor(t=new Pi,e=new Pi,n=new Pi,i=new Pi,s=new Pi,r=new Pi){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i,n=!1){let i=this.planes,s=t.elements,r=s[0],a=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],p=s[8],x=s[9],g=s[10],m=s[11],v=s[12],M=s[13],y=s[14],w=s[15];if(i[0].setComponents(c-r,f-h,m-p,w-v).normalize(),i[1].setComponents(c+r,f+h,m+p,w+v).normalize(),i[2].setComponents(c+a,f+d,m+x,w+M).normalize(),i[3].setComponents(c-a,f-d,m-x,w-M).normalize(),n)i[4].setComponents(l,u,g,y).normalize(),i[5].setComponents(c-l,f-u,m-g,w-y).normalize();else if(i[4].setComponents(c-l,f-u,m-g,w-y).normalize(),e===_i)i[5].setComponents(c+l,f+u,m+g,w+y).normalize();else if(e===Ar)i[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(t){Qs.center.set(0,0,0);let e=Tm.distanceTo(t.center);return Qs.radius=.7071067811865476+e,Qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(el.x=i.normal.x>0?t.max.x:t.min.x,el.y=i.normal.y>0?t.max.y:t.min.y,el.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(el)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var En=class extends mn{constructor(t,e,n,i,s,r,a,l,c){super(t,e,n,i,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},so=class extends mn{constructor(t,e,n=Ls,i,s,r,a=en,l=en,c,h=Ho,d=1){if(h!==Ho&&h!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,s,r,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Go(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Br=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},As=class o extends Ue{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=n*2+s,x=i+1,g=new D,m=new D;for(let v=0;v<=p;v++){let M=0,y=0,w=0,S=0;if(v<=n){let b=v/n,_=b*Math.PI/2;y=-h-t*Math.cos(_),w=t*Math.sin(_),S=-t*Math.cos(_),M=b*d}else if(v<=n+s){let b=(v-n)/s;y=-h+b*e,w=t,S=0,M=d+b*u}else{let b=(v-n-s)/n,_=b*Math.PI/2;y=h+t*Math.sin(_),w=t*Math.cos(_),S=t*Math.sin(_),M=d+u+b*d}let R=Math.max(0,Math.min(1,M/f)),P=0;v===0?P=.5/i:v===p&&(P=-.5/i);for(let b=0;b<=i;b++){let _=b/i,I=_*Math.PI*2,F=Math.sin(I),N=Math.cos(I);m.x=-w*N,m.y=y,m.z=w*F,a.push(m.x,m.y,m.z),g.set(-w*N,S,w*F),g.normalize(),l.push(g.x,g.y,g.z),c.push(_+P,R)}if(v>0){let b=(v-1)*x;for(let _=0;_<i;_++){let I=b+_,F=b+_+1,N=v*x+_,U=v*x+_+1;r.push(I,F,N),r.push(F,U,N)}}}this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},zr=class o extends Ue{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],r=[],a=[],l=[],c=new D,h=new _t;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ye=class o extends Ue{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],f=[],p=0,x=[],g=n/2,m=0;v(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(f,2));function v(){let y=new D,w=new D,S=0,R=(e-t)/n;for(let P=0;P<=s;P++){let b=[],_=P/s,I=_*(e-t)+t;for(let F=0;F<=i;F++){let N=F/i,U=N*l+a,B=Math.sin(U),T=Math.cos(U);w.x=I*B,w.y=-_*n+g,w.z=I*T,d.push(w.x,w.y,w.z),y.set(B,R,T).normalize(),u.push(y.x,y.y,y.z),f.push(N,1-_),b.push(p++)}x.push(b)}for(let P=0;P<i;P++)for(let b=0;b<s;b++){let _=x[b][P],I=x[b+1][P],F=x[b+1][P+1],N=x[b][P+1];(t>0||b!==0)&&(h.push(_,I,N),S+=3),(e>0||b!==s-1)&&(h.push(I,F,N),S+=3)}c.addGroup(m,S,0),m+=S}function M(y){let w=p,S=new _t,R=new D,P=0,b=y===!0?t:e,_=y===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,g*_,0),u.push(0,_,0),f.push(.5,.5),p++;let I=p;for(let F=0;F<=i;F++){let U=F/i*l+a,B=Math.cos(U),T=Math.sin(U);R.x=b*T,R.y=g*_,R.z=b*B,d.push(R.x,R.y,R.z),u.push(0,_,0),S.x=B*.5+.5,S.y=T*.5*_+.5,f.push(S.x,S.y),p++}for(let F=0;F<i;F++){let N=w+F,U=I+F;y===!0?h.push(U,U+1,N):h.push(U+1,U,N),P+=3}c.addGroup(m,P,y===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rs=class o extends ye{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new o(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pl=class o extends Ue{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],r=[];a(i),c(n),h(),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(s.slice(),3)),this.setAttribute("uv",new ne(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new D,y=new D,w=new D;for(let S=0;S<e.length;S+=3)f(e[S+0],M),f(e[S+1],y),f(e[S+2],w),l(M,y,w,v)}function l(v,M,y,w){let S=w+1,R=[];for(let P=0;P<=S;P++){R[P]=[];let b=v.clone().lerp(y,P/S),_=M.clone().lerp(y,P/S),I=S-P;for(let F=0;F<=I;F++)F===0&&P===S?R[P][F]=b:R[P][F]=b.clone().lerp(_,F/I)}for(let P=0;P<S;P++)for(let b=0;b<2*(S-P)-1;b++){let _=Math.floor(b/2);b%2===0?(u(R[P][_+1]),u(R[P+1][_]),u(R[P][_])):(u(R[P][_+1]),u(R[P+1][_+1]),u(R[P+1][_]))}}function c(v){let M=new D;for(let y=0;y<s.length;y+=3)M.x=s[y+0],M.y=s[y+1],M.z=s[y+2],M.normalize().multiplyScalar(v),s[y+0]=M.x,s[y+1]=M.y,s[y+2]=M.z}function h(){let v=new D;for(let M=0;M<s.length;M+=3){v.x=s[M+0],v.y=s[M+1],v.z=s[M+2];let y=g(v)/2/Math.PI+.5,w=m(v)/Math.PI+.5;r.push(y,1-w)}p(),d()}function d(){for(let v=0;v<r.length;v+=6){let M=r[v+0],y=r[v+2],w=r[v+4],S=Math.max(M,y,w),R=Math.min(M,y,w);S>.9&&R<.1&&(M<.2&&(r[v+0]+=1),y<.2&&(r[v+2]+=1),w<.2&&(r[v+4]+=1))}}function u(v){s.push(v.x,v.y,v.z)}function f(v,M){let y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let v=new D,M=new D,y=new D,w=new D,S=new _t,R=new _t,P=new _t;for(let b=0,_=0;b<s.length;b+=9,_+=6){v.set(s[b+0],s[b+1],s[b+2]),M.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),S.set(r[_+0],r[_+1]),R.set(r[_+2],r[_+3]),P.set(r[_+4],r[_+5]),w.copy(v).add(M).add(y).divideScalar(3);let I=g(w);x(S,_+0,v,I),x(R,_+2,M,I),x(P,_+4,y,I)}}function x(v,M,y,w){w<0&&v.x===1&&(r[M]=v.x-1),y.x===0&&y.z===0&&(r[M]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.vertices,t.indices,t.radius,t.details)}};var hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;e?r=e:r=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);let h=n[i],u=n[i+1]-h,f=(r-h)/u;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),a=this.getPoint(s),l=e||(r.isVector2?new _t:new D);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,i=[],s=[],r=[],a=new D,l=new he;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new D)}s[0]=new D,r[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ce(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}r[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(ce(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ur=class extends hi{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ml=class extends Ur{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Ou(){let o=0,t=0,e=0,n=0;function i(s,r,a,l){o=s,t=a,e=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,c){i(r,a,c*(a-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,c,h,d){let u=(r-s)/c-(a-s)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+d)+(l-a)/d;u*=h,f*=h,i(r,a,u,f)},calc:function(s){let r=s*s,a=r*s;return o+t*s+e*r+n*a}}}var nl=new D,lu=new Ou,cu=new Ou,hu=new Ou,Cs=class extends hi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(nl.subVectors(i[0],i[1]).add(i[0]),c=nl);let d=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(nl.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=nl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),lu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,g),cu.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,g),hu.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(lu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),cu.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),hu.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(lu.calc(l),cu.calc(l),hu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Af(o,t,e,n,i){let s=(n-t)*.5,r=(i-e)*.5,a=o*o,l=o*a;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*a+s*o+e}function Am(o,t){let e=1-o;return e*e*t}function Rm(o,t){return 2*(1-o)*o*t}function Cm(o,t){return o*o*t}function wr(o,t,e,n){return Am(o,t)+Rm(o,e)+Cm(o,n)}function Pm(o,t){let e=1-o;return e*e*e*t}function Im(o,t){let e=1-o;return 3*e*e*o*t}function Nm(o,t){return 3*(1-o)*o*o*t}function Lm(o,t){return o*o*o*t}function Sr(o,t,e,n,i){return Pm(o,t)+Im(o,e)+Nm(o,n)+Lm(o,i)}var gl=class extends hi{constructor(t=new _t,e=new _t,n=new _t,i=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new _t){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Sr(t,i.x,s.x,r.x,a.x),Sr(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xl=class extends hi{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Sr(t,i.x,s.x,r.x,a.x),Sr(t,i.y,s.y,r.y,a.y),Sr(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vl=class extends hi{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yl=class extends hi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ml=class extends hi{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(wr(t,i.x,s.x,r.x),wr(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Or=class extends hi{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(wr(t,i.x,s.x,r.x),wr(t,i.y,s.y,r.y),wr(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bl=class extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],d=i[r>i.length-3?i.length-1:r+2];return n.set(Af(a,l.x,c.x,h.x,d.x),Af(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new _t().fromArray(i))}return this}},Dm=Object.freeze({__proto__:null,ArcCurve:ml,CatmullRomCurve3:Cs,CubicBezierCurve:gl,CubicBezierCurve3:xl,EllipseCurve:Ur,LineCurve:vl,LineCurve3:yl,QuadraticBezierCurve:Ml,QuadraticBezierCurve3:Or,SplineCurve:bl});var kr=class o extends pl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new o(t.radius,t.detail)}},ui=class o extends Ue{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ce(i,0,Math.PI*2);let s=[],r=[],a=[],l=[],c=[],h=1/e,d=new D,u=new _t,f=new D,p=new D,x=new D,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=e;v++){let M=n+v*h*i,y=Math.sin(M),w=Math.cos(M);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*y,d.y=t[S].y,d.z=t[S].x*w,r.push(d.x,d.y,d.z),u.x=v/e,u.y=S/(t.length-1),a.push(u.x,u.y);let R=l[3*S+0]*y,P=l[3*S+1],b=l[3*S+0]*w;c.push(R,P,b)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let y=M+v*t.length,w=y,S=y+t.length,R=y+t.length+1,P=y+1;s.push(w,S,P),s.push(R,P,S)}this.setIndex(s),this.setAttribute("position",new ne(r,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.points,t.segments,t.phiStart,t.phiLength)}};var Ae=class o extends Ue{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*u-r;for(let M=0;M<c;M++){let y=M*d-s;p.push(y,-v,0),x.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let M=v+c*m,y=v+c*(m+1),w=v+1+c*(m+1),S=v+1+c*m;f.push(M,y,S),f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.width,t.height,t.widthSegments,t.heightSegments)}};var Se=class o extends Ue{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(r+a,Math.PI),c=0,h=[],d=new D,u=new D,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],M=m/n,y=0;m===0&&r===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let S=w/e;d.x=-t*Math.cos(i+S*s)*Math.sin(r+M*a),d.y=t*Math.cos(r+M*a),d.z=t*Math.sin(i+S*s)*Math.sin(r+M*a),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(S+y,1-M),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let M=h[m][v+1],y=h[m][v],w=h[m+1][v],S=h[m+1][v+1];(m!==0||r>0)&&f.push(M,y,S),(m!==n-1||l<Math.PI)&&f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Je=class o extends Ue{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let r=[],a=[],l=[],c=[],h=new D,d=new D,u=new D;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let x=p/i*s,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let x=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,v=(i+1)*f+p;r.push(x,g,v),r.push(g,m,v)}this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Hr=class o extends Ue{constructor(t=new Or(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new D,l=new D,c=new _t,h=new D,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(f,2));function x(){for(let M=0;M<e;M++)g(M);g(s===!1?e:0),v(),m()}function g(M){h=t.getPointAt(M/e,h);let y=r.normals[M],w=r.binormals[M];for(let S=0;S<=i;S++){let R=S/i*Math.PI*2,P=Math.sin(R),b=-Math.cos(R);l.x=b*y.x+P*w.x,l.y=b*y.y+P*w.y,l.z=b*y.z+P*w.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=e;M++)for(let y=1;y<=i;y++){let w=(i+1)*(M-1)+(y-1),S=(i+1)*M+(y-1),R=(i+1)*M+y,P=(i+1)*(M-1)+y;p.push(w,S,P),p.push(S,R,P)}}function v(){for(let M=0;M<=e;M++)for(let y=0;y<=i;y++)c.x=M/e,c.y=y/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new o(new Dm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Vr=class extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},St=class extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Jt=class extends St{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _t(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new At(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new At(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new At(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Gr=class extends Ii{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Wr=class extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_l=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wl=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function il(o,t){return!o||o.constructor===t?o:typeof t.BYTES_PER_ELEMENT=="number"?new t(o):Array.prototype.slice.call(o)}function Fm(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}var oo=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let a=n+r>>>1;t<e[a]?r=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sl=class extends oo{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case pu:s=t,a=2*e-n;break;case mu:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pu:r=t,l=2*n-e;break;case mu:r=1,l=n+i[1]-i[0];break;default:r=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,v=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let w=0;w!==a;++w)s[w]=m*r[h+w]+v*r[c+w]+M*r[l+w]+y*r[d+w];return s}},El=class extends oo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)s[u]=r[c+u]*d+r[l+u]*h;return s}},Tl=class extends oo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Kn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=il(e,this.TimeBufferType),this.values=il(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:il(t.times,Array),values:il(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Er:e=this.InterpolantFactoryMethodDiscrete;break;case ll:e=this.InterpolantFactoryMethodLinear;break;case sl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return sl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(i!==void 0&&Fm(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===sl,s=t.length-1,r=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];let d=a*n,u=r*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,l=r*n,c=0;c!==n;++c)e[l+c]=e[a+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=ll;var Ps=class extends Kn{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Er;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends Kn{constructor(t,e,n,i){super(t,e,n,i)}};Al.prototype.ValueTypeName="color";var Rl=class extends Kn{constructor(t,e,n,i){super(t,e,n,i)}};Rl.prototype.ValueTypeName="number";var Cl=class extends oo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)ln.slerpFlat(s,0,r,c-a,r,c,l);return s}},qr=class extends Kn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends Kn{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Er;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends Kn{constructor(t,e,n,i){super(t,e,n,i)}};Pl.prototype.ValueTypeName="vector";var Il=class{constructor(t,e,n){let i=this,s=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},up=new Il,Nl=class{constructor(t){this.manager=t!==void 0?t:up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ns=class extends Kt{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Xr=class extends Ns{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},uu=new he,Rf=new D,Cf=new D,Yr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xo,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Rf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rf),Cf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cf),e.updateMatrixWorld(),uu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(uu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vu=class extends Yr{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Rr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},jr=class extends Ns{constructor(t,e,n=0,i=Math.PI/3,s=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new vu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Pf=new he,_r=new D,du=new D,yu=class extends Yr{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _t(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),_r.setFromMatrixPosition(t.matrixWorld),n.position.copy(_r),du.copy(n.position),du.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(du),n.updateMatrixWorld(),i.makeTranslation(-_r.x,-_r.y,-_r.z),Pf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pf,n.coordinateSystem,n.reversedDepth)}},es=class extends Ns{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new yu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ro=class extends Dr{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mu=class extends Yr{constructor(){super(new ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zr=class extends Ns{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Mu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Kr=class extends Ns{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}};var Ll=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},ao=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var ku="\\[\\]\\.:\\/",Bm=new RegExp("["+ku+"]","g"),Hu="[^"+ku+"]",zm="[^"+ku.replace("\\.","")+"]",Um=/((?:WC+[\/:])*)/.source.replace("WC",Hu),Om=/(WCOD+)?/.source.replace("WCOD",zm),km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hu),Hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hu),Vm=new RegExp("^"+Um+Om+km+Hm+"$"),Gm=["material","materials","bones","map"],bu=class{constructor(t,e,n){let i=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class o{constructor(t,e,n){this.path=e,this.parsedPath=n||o.parseTrackName(e),this.node=o.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new o.Composite(t,e,n):new o(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bm,"")}static parseTrackName(t){let e=Vm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Gm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=o.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[i];if(r===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=bu;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E_=new Float32Array(1);var If=new he,lo=class{constructor(t,e,n=0,i=1/0){this.ray=new Ir(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Wo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return If.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(If),this}intersectObject(t,e=!0,n=[]){return _u(t,this,n,e),n.sort(Nf),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)_u(t[i],this,n,e);return n.sort(Nf),n}};function Nf(o,t){return o.distance-t.distance}function _u(o,t,e,n){let i=!0;if(o.layers.test(t.layers)&&o.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=o.children;for(let r=0,a=s.length;r<a;r++)_u(s[r],t,e,!0)}}function Vu(o,t,e,n){let i=Wm(n);switch(e){case Nu:return o*t;case nc:return o*t/i.components*i.byteLength;case ic:return o*t/i.components*i.byteLength;case Du:return o*t*2/i.components*i.byteLength;case sc:return o*t*2/i.components*i.byteLength;case Lu:return o*t*3/i.components*i.byteLength;case kn:return o*t*4/i.components*i.byteLength;case oc:return o*t*4/i.components*i.byteLength;case na:case ia:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case sa:case oa:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case ac:case cc:return Math.max(o,16)*Math.max(t,8)/4;case rc:case lc:return Math.max(o,8)*Math.max(t,8)/2;case hc:case uc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case dc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case mc:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case gc:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case xc:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case vc:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case yc:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case bc:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case _c:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case wc:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Ac:case Rc:case Cc:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Pc:case Ic:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Nc:case Lc:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wm(o){switch(o){case Jn:case Ru:return{byteLength:1,components:1};case jo:case Cu:case sn:return{byteLength:2,components:1};case tc:case ec:return{byteLength:2,components:4};case Ls:case $l:case wi:return{byteLength:4,components:1};case Pu:case Iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Fp(){let o=null,t=!1,e=null,n=null;function i(s,r){e(s,r),n=o.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=o.requestAnimationFrame(i),t=!0)},stop:function(){o.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function Jm(o){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=o.createBuffer();o.bindBuffer(l,u),o.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=o.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=o.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=o.SHORT;else if(c instanceof Uint32Array)f=o.UNSIGNED_INT;else if(c instanceof Int32Array)f=o.INT;else if(c instanceof Int8Array)f=o.BYTE;else if(c instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(o.bindBuffer(c,a),d.length===0)o.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];o.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(o.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:r}}var Qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$m=`#ifdef USE_ALPHAHASH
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
#endif`,tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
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
#endif`,og=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rg=`#ifdef USE_BATCHING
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
#endif`,ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ug=`#ifdef USE_IRIDESCENCE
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
#endif`,dg=`#ifdef USE_BUMPMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bg=`#define PI 3.141592653589793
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
} // validated`,_g=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wg=`vec3 transformedNormal = objectNormal;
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
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Og=`#ifdef USE_GRADIENTMAP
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
}`,kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gg=`uniform bool receiveShadow;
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
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zg=`PhysicalMaterial material;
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
#endif`,Kg=`struct PhysicalMaterial {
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
}`,Jg=`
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ax=`#if defined( USE_POINTS_UV )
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
#endif`,lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ux=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`#ifdef USE_MORPHTARGETS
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
#endif`,px=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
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
#endif`,bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ax=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Px=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bx=`float getShadowMask() {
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
}`,zx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ux=`#ifdef USE_SKINNING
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
#endif`,Ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qx=`uniform sampler2D t2D;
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`#include <common>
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
}`,sv=`#if DEPTH_PACKING == 3200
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
}`,ov=`#define DISTANCE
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
}`,rv=`#define DISTANCE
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`uniform float scale;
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#include <common>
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
}`,dv=`uniform vec3 diffuse;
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
}`,fv=`#define LAMBERT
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
}`,pv=`#define LAMBERT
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
}`,mv=`#define MATCAP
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
}`,gv=`#define MATCAP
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
}`,xv=`#define NORMAL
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
}`,vv=`#define NORMAL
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
}`,yv=`#define PHONG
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
}`,Mv=`#define PHONG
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
}`,bv=`#define STANDARD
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
}`,_v=`#define STANDARD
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
}`,wv=`#define TOON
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
}`,Sv=`#define TOON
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
}`,Ev=`uniform float size;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Av=`#include <common>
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
}`,Rv=`uniform vec3 color;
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
}`,Cv=`uniform float rotation;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:Qm,alphahash_pars_fragment:$m,alphamap_fragment:tg,alphamap_pars_fragment:eg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:sg,aomap_pars_fragment:og,batching_pars_vertex:rg,batching_vertex:ag,begin_vertex:lg,beginnormal_vertex:cg,bsdfs:hg,iridescence_fragment:ug,bumpmap_pars_fragment:dg,clipping_planes_fragment:fg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:xg,color_pars_fragment:vg,color_pars_vertex:yg,color_vertex:Mg,common:bg,cube_uv_reflection_fragment:_g,defaultnormal_vertex:wg,displacementmap_pars_vertex:Sg,displacementmap_vertex:Eg,emissivemap_fragment:Tg,emissivemap_pars_fragment:Ag,colorspace_fragment:Rg,colorspace_pars_fragment:Cg,envmap_fragment:Pg,envmap_common_pars_fragment:Ig,envmap_pars_fragment:Ng,envmap_pars_vertex:Lg,envmap_physical_pars_fragment:Wg,envmap_vertex:Dg,fog_vertex:Fg,fog_pars_vertex:Bg,fog_fragment:zg,fog_pars_fragment:Ug,gradientmap_pars_fragment:Og,lightmap_pars_fragment:kg,lights_lambert_fragment:Hg,lights_lambert_pars_fragment:Vg,lights_pars_begin:Gg,lights_toon_fragment:qg,lights_toon_pars_fragment:Xg,lights_phong_fragment:Yg,lights_phong_pars_fragment:jg,lights_physical_fragment:Zg,lights_physical_pars_fragment:Kg,lights_fragment_begin:Jg,lights_fragment_maps:Qg,lights_fragment_end:$g,logdepthbuf_fragment:tx,logdepthbuf_pars_fragment:ex,logdepthbuf_pars_vertex:nx,logdepthbuf_vertex:ix,map_fragment:sx,map_pars_fragment:ox,map_particle_fragment:rx,map_particle_pars_fragment:ax,metalnessmap_fragment:lx,metalnessmap_pars_fragment:cx,morphinstance_vertex:hx,morphcolor_vertex:ux,morphnormal_vertex:dx,morphtarget_pars_vertex:fx,morphtarget_vertex:px,normal_fragment_begin:mx,normal_fragment_maps:gx,normal_pars_fragment:xx,normal_pars_vertex:vx,normal_vertex:yx,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:bx,clearcoat_normal_fragment_maps:_x,clearcoat_pars_fragment:wx,iridescence_pars_fragment:Sx,opaque_fragment:Ex,packing:Tx,premultiplied_alpha_fragment:Ax,project_vertex:Rx,dithering_fragment:Cx,dithering_pars_fragment:Px,roughnessmap_fragment:Ix,roughnessmap_pars_fragment:Nx,shadowmap_pars_fragment:Lx,shadowmap_pars_vertex:Dx,shadowmap_vertex:Fx,shadowmask_pars_fragment:Bx,skinbase_vertex:zx,skinning_pars_vertex:Ux,skinning_vertex:Ox,skinnormal_vertex:kx,specularmap_fragment:Hx,specularmap_pars_fragment:Vx,tonemapping_fragment:Gx,tonemapping_pars_fragment:Wx,transmission_fragment:qx,transmission_pars_fragment:Xx,uv_pars_fragment:Yx,uv_pars_vertex:jx,uv_vertex:Zx,worldpos_vertex:Kx,background_vert:Jx,background_frag:Qx,backgroundCube_vert:$x,backgroundCube_frag:tv,cube_vert:ev,cube_frag:nv,depth_vert:iv,depth_frag:sv,distanceRGBA_vert:ov,distanceRGBA_frag:rv,equirect_vert:av,equirect_frag:lv,linedashed_vert:cv,linedashed_frag:hv,meshbasic_vert:uv,meshbasic_frag:dv,meshlambert_vert:fv,meshlambert_frag:pv,meshmatcap_vert:mv,meshmatcap_frag:gv,meshnormal_vert:xv,meshnormal_frag:vv,meshphong_vert:yv,meshphong_frag:Mv,meshphysical_vert:bv,meshphysical_frag:_v,meshtoon_vert:wv,meshtoon_frag:Sv,points_vert:Ev,points_frag:Tv,shadow_vert:Av,shadow_frag:Rv,sprite_vert:Cv,sprite_frag:Pv},Rt={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Di={basic:{uniforms:Tn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Tn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new At(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Tn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Tn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Tn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new At(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Tn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Tn([Rt.points,Rt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Tn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Tn([Rt.common,Rt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Tn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Tn([Rt.sprite,Rt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:Tn([Rt.common,Rt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:Tn([Rt.lights,Rt.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Di.physical={uniforms:Tn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Dc={r:0,b:0,g:0},po=new cn,Iv=new he;function Nv(o,t,e,n,i,s,r){let a=new At(0),l=s===!0?0:1,c,h,d=null,u=0,f=null;function p(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function x(M){let y=!1,w=p(M);w===null?m(a,l):w&&w.isColor&&(m(w,1),y=!0);let S=o.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(o.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function g(M,y){let w=p(y);w&&(w.isCubeTexture||w.mapping===ta)?(h===void 0&&(h=new tt(new Ne(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:fo(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),po.copy(y.backgroundRotation),po.x*=-1,po.y*=-1,po.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(po.y*=-1,po.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(po)),h.material.toneMapped=de.getTransfer(w.colorSpace)!==Me,(d!==w||u!==w.version||f!==o.toneMapping)&&(h.material.needsUpdate=!0,d=w,u=w.version,f=o.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new tt(new Ae(2,2),new we({name:"BackgroundMaterial",uniforms:fo(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=de.getTransfer(w.colorSpace)!==Me,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||u!==w.version||f!==o.toneMapping)&&(c.material.needsUpdate=!0,d=w,u=w.version,f=o.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,y){M.getRGB(Dc,Uu(o)),n.buffers.color.setClear(Dc.r,Dc.g,Dc.b,y,r)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:x,addToRenderList:g,dispose:v}}function Lv(o,t){let e=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=u(null),s=i,r=!1;function a(_,I,F,N,U){let B=!1,T=d(N,F,I);s!==T&&(s=T,c(s.object)),B=f(_,N,F,U),B&&p(_,N,F,U),U!==null&&t.update(U,o.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,y(_,I,F,N),U!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return o.createVertexArray()}function c(_){return o.bindVertexArray(_)}function h(_){return o.deleteVertexArray(_)}function d(_,I,F){let N=F.wireframe===!0,U=n[_.id];U===void 0&&(U={},n[_.id]=U);let B=U[I.id];B===void 0&&(B={},U[I.id]=B);let T=B[N];return T===void 0&&(T=u(l()),B[N]=T),T}function u(_){let I=[],F=[],N=[];for(let U=0;U<e;U++)I[U]=0,F[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:N,object:_,attributes:{},index:null}}function f(_,I,F,N){let U=s.attributes,B=I.attributes,T=0,j=F.getAttributes();for(let O in j)if(j[O].location>=0){let st=U[O],lt=B[O];if(lt===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(lt=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(lt=_.instanceColor)),st===void 0||st.attribute!==lt||lt&&st.data!==lt.data)return!0;T++}return s.attributesNum!==T||s.index!==N}function p(_,I,F,N){let U={},B=I.attributes,T=0,j=F.getAttributes();for(let O in j)if(j[O].location>=0){let st=B[O];st===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(st=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(st=_.instanceColor));let lt={};lt.attribute=st,st&&st.data&&(lt.data=st.data),U[O]=lt,T++}s.attributes=U,s.attributesNum=T,s.index=N}function x(){let _=s.newAttributes;for(let I=0,F=_.length;I<F;I++)_[I]=0}function g(_){m(_,0)}function m(_,I){let F=s.newAttributes,N=s.enabledAttributes,U=s.attributeDivisors;F[_]=1,N[_]===0&&(o.enableVertexAttribArray(_),N[_]=1),U[_]!==I&&(o.vertexAttribDivisor(_,I),U[_]=I)}function v(){let _=s.newAttributes,I=s.enabledAttributes;for(let F=0,N=I.length;F<N;F++)I[F]!==_[F]&&(o.disableVertexAttribArray(F),I[F]=0)}function M(_,I,F,N,U,B,T){T===!0?o.vertexAttribIPointer(_,I,F,U,B):o.vertexAttribPointer(_,I,F,N,U,B)}function y(_,I,F,N){x();let U=N.attributes,B=F.getAttributes(),T=I.defaultAttributeValues;for(let j in B){let O=B[j];if(O.location>=0){let X=U[j];if(X===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(X=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(X=_.instanceColor)),X!==void 0){let st=X.normalized,lt=X.itemSize,$=t.get(X);if($===void 0)continue;let ft=$.buffer,zt=$.type,Qt=$.bytesPerElement,W=zt===o.INT||zt===o.UNSIGNED_INT||X.gpuType===$l;if(X.isInterleavedBufferAttribute){let Z=X.data,ot=Z.stride,xt=X.offset;if(Z.isInstancedInterleavedBuffer){for(let mt=0;mt<O.locationSize;mt++)m(O.location+mt,Z.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let mt=0;mt<O.locationSize;mt++)g(O.location+mt);o.bindBuffer(o.ARRAY_BUFFER,ft);for(let mt=0;mt<O.locationSize;mt++)M(O.location+mt,lt/O.locationSize,zt,st,ot*Qt,(xt+lt/O.locationSize*mt)*Qt,W)}else{if(X.isInstancedBufferAttribute){for(let Z=0;Z<O.locationSize;Z++)m(O.location+Z,X.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Z=0;Z<O.locationSize;Z++)g(O.location+Z);o.bindBuffer(o.ARRAY_BUFFER,ft);for(let Z=0;Z<O.locationSize;Z++)M(O.location+Z,lt/O.locationSize,zt,st,lt*Qt,lt/O.locationSize*Z*Qt,W)}}else if(T!==void 0){let st=T[j];if(st!==void 0)switch(st.length){case 2:o.vertexAttrib2fv(O.location,st);break;case 3:o.vertexAttrib3fv(O.location,st);break;case 4:o.vertexAttrib4fv(O.location,st);break;default:o.vertexAttrib1fv(O.location,st)}}}}v()}function w(){P();for(let _ in n){let I=n[_];for(let F in I){let N=I[F];for(let U in N)h(N[U].object),delete N[U];delete I[F]}delete n[_]}}function S(_){if(n[_.id]===void 0)return;let I=n[_.id];for(let F in I){let N=I[F];for(let U in N)h(N[U].object),delete N[U];delete I[F]}delete n[_.id]}function R(_){for(let I in n){let F=n[I];if(F[_.id]===void 0)continue;let N=F[_.id];for(let U in N)h(N[U].object),delete N[U];delete F[_.id]}}function P(){b(),r=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Dv(o,t,e){let n;function i(c){n=c}function s(c,h){o.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,d){d!==0&&(o.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let p=0;p<d;p++)f+=h[p];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)r(c[p],h[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let p=0;for(let x=0;x<d;x++)p+=h[x]*u[x];e.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Fv(o,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");i=o.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){return!(R!==kn&&n.convert(R)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Jn&&n.convert(R)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==wi&&!P)}function l(R){if(R==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),p=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=o.getParameter(o.MAX_TEXTURE_SIZE),g=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),m=o.getParameter(o.MAX_VERTEX_ATTRIBS),v=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),M=o.getParameter(o.MAX_VARYING_VECTORS),y=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,S=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:w,maxSamples:S}}function Bv(o){let t=this,e=null,n=0,i=!1,s=!1,r=new Pi,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=o.get(d);if(!i||p===null||p.length===0||s&&!g)s?h(null):c();else{let v=s?0:n,M=v*4,y=m.clippingState||null;l.value=y,y=h(p,u,M,f);for(let w=0;w!==M;++w)y[w]=e[w];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=f;M!==x;++M,y+=4)r.copy(d[M]).applyMatrix4(v,a),r.normal.toArray(g,y),g[y+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function zv(o){let t=new WeakMap;function e(r,a){return a===Kl?r.mapping=ho:a===Jl&&(r.mapping=uo),r}function n(r){if(r&&r.isTexture){let a=r.mapping;if(a===Kl||a===Jl)if(t.has(r)){let l=t.get(r).texture;return e(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new fl(l.height);return c.fromEquirectangularTexture(o,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Ko=4,dp=[.125,.215,.35,.446,.526,.582],xo=20,Gu=new ro,fp=new At,Wu=null,qu=0,Xu=0,Yu=!1,go=(1+Math.sqrt(5))/2,Zo=1/go,pp=[new D(-go,Zo,0),new D(go,Zo,0),new D(-Zo,0,go),new D(Zo,0,go),new D(0,go,-Zo),new D(0,go,Zo),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Uv=new D,Qo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){let{size:r=256,position:a=Uv}=s;Wu=this._renderer.getRenderTarget(),qu=this._renderer.getActiveCubeFace(),Xu=this._renderer.getActiveMipmapLevel(),Yu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wu,qu,Xu),this._renderer.xr.enabled=Yu,t.scissorTest=!1,Fc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ho||t.mapping===uo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wu=this._renderer.getRenderTarget(),qu=this._renderer.getActiveCubeFace(),Xu=this._renderer.getActiveMipmapLevel(),Yu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:sn,format:kn,colorSpace:no,depthBuffer:!1},i=mp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mp(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ov(s)),this._blurMaterial=kv(s,t,e)}return i}_compileMaterial(t){let e=new tt(this._lodPlanes[0],t);this._renderer.compile(e,Gu)}_sceneToCubeUV(t,e,n,i,s){let l=new an(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(fp),d.toneMapping=ns,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));let x=new Pn({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new tt(new Ne,x),m=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,m=!0):(x.color.copy(fp),m=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));let w=this._cubeSize;Fc(i,y*w,M>2?w:0,w,w),d.setRenderTarget(i),m&&d.render(g,l),d.render(t,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ho||t.mapping===uo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gp());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new tt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Fc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Gu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=pp[(i-s-1)%pp.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",s),this._halfBlur(r,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,r,a){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new tt(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*xo-1),x=s/p,g=isFinite(s)?1+Math.floor(h*x):xo;g>xo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xo}`);let m=[],v=0;for(let R=0;R<xo;++R){let P=R/x,b=Math.exp(-P*P/2);m.push(b),R===0?v+=b:R<g&&(v+=2*b)}for(let R=0;R<m.length;R++)m[R]=m[R]/v;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=p,u.mipInt.value=M-n;let y=this._sizeLods[i],w=3*y*(i>M-Ko?i-M+Ko:0),S=4*(this._cubeSize-y);Fc(e,w,S,3*y,2*y),l.setRenderTarget(e),l.render(d,Gu)}};function Ov(o){let t=[],e=[],n=[],i=o,s=o-Ko+1+dp.length;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let l=1/a;r>o-Ko?l=dp[r-o+Ko-1]:r===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*f),M=new Float32Array(g*p*f),y=new Float32Array(m*p*f);for(let S=0;S<f;S++){let R=S%3*2/3-1,P=S>2?0:-1,b=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];v.set(b,x*p*S),M.set(u,g*p*S);let _=[S,S,S,S,S,S];y.set(_,m*p*S)}let w=new Ue;w.setAttribute("position",new Ye(v,x)),w.setAttribute("uv",new Ye(M,g)),w.setAttribute("faceIndex",new Ye(y,m)),t.push(w),i>Ko&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mp(o,t,e){let n=new Ge(o,t,e);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fc(o,t,e,n,i){o.viewport.set(t,e,n,i),o.scissor.set(t,e,n,i)}function kv(o,t,e){let n=new Float32Array(xo),i=new D(0,1,0);return new we({name:"SphericalGaussianBlur",defines:{n:xo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:id(),fragmentShader:`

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
		`,blending:nn,depthTest:!1,depthWrite:!1})}function gp(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:id(),fragmentShader:`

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
		`,blending:nn,depthTest:!1,depthWrite:!1})}function xp(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:id(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nn,depthTest:!1,depthWrite:!1})}function id(){return`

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
	`}function Hv(o){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Kl||l===Jl,h=l===ho||l===uo;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Qo(o)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Qo(o)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Vv(o){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Vo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Gv(o,t,e,n){let i={},s=new WeakMap;function r(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",r),delete i[u.id];let f=s.get(u);f&&(t.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)t.update(u[f],o.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,p=d.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let M=0,y=v.length;M<y;M+=3){let w=v[M+0],S=v[M+1],R=v[M+2];u.push(w,S,S,R,R,w)}}else if(p!==void 0){let v=p.array;x=p.version;for(let M=0,y=v.length/3-1;M<y;M+=3){let w=M+0,S=M+1,R=M+2;u.push(w,S,S,R,R,w)}}else return;let g=new(zu(u)?Lr:Nr)(u,1);g.version=x;let m=s.get(d);m&&t.remove(m),s.set(d,g)}function h(d){let u=s.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Wv(o,t,e){let n;function i(u){n=u}let s,r;function a(u){s=u.type,r=u.bytesPerElement}function l(u,f){o.drawElements(n,f,s,u*r),e.update(f,n,1)}function c(u,f,p){p!==0&&(o.drawElementsInstanced(n,f,s,u*r,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function d(u,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/r,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=f[v]*x[v];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function qv(o){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case o.TRIANGLES:e.triangles+=a*(s/3);break;case o.LINES:e.lines+=a*(s/2);break;case o.LINE_STRIP:e.lines+=a*(s-1);break;case o.LINE_LOOP:e.lines+=a*s;break;case o.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Xv(o,t,e){let n=new WeakMap,i=new Te;function s(r,a,l){let c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let b=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*w*4*d),R=new Pr(S,y,w,d);R.type=wi,R.needsUpdate=!0;let P=M*4;for(let _=0;_<d;_++){let I=g[_],F=m[_],N=v[_],U=y*w*4*_;for(let B=0;B<I.count;B++){let T=B*P;f===!0&&(i.fromBufferAttribute(I,B),S[U+T+0]=i.x,S[U+T+1]=i.y,S[U+T+2]=i.z,S[U+T+3]=0),p===!0&&(i.fromBufferAttribute(F,B),S[U+T+4]=i.x,S[U+T+5]=i.y,S[U+T+6]=i.z,S[U+T+7]=0),x===!0&&(i.fromBufferAttribute(N,B),S[U+T+8]=i.x,S[U+T+9]=i.y,S[U+T+10]=i.z,S[U+T+11]=N.itemSize===4?i.w:1)}}u={count:d,texture:R,size:new _t(y,w)},n.set(a,u),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",r.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(o,"morphTargetBaseInfluence",p),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(o,"morphTargetsTextureSize",u.size)}return{update:s}}function Yv(o,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,o.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function r(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}var Bp=new mn,vp=new so(1,1),zp=new Pr,Up=new ul,Op=new Fr,yp=[],Mp=[],bp=new Float32Array(16),_p=new Float32Array(9),wp=new Float32Array(4);function $o(o,t,e){let n=o[0];if(n<=0||n>0)return o;let i=t*e,s=yp[i];if(s===void 0&&(s=new Float32Array(i),yp[i]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,o[r].toArray(s,a)}return s}function un(o,t){if(o.length!==t.length)return!1;for(let e=0,n=o.length;e<n;e++)if(o[e]!==t[e])return!1;return!0}function dn(o,t){for(let e=0,n=t.length;e<n;e++)o[e]=t[e]}function Uc(o,t){let e=Mp[t];e===void 0&&(e=new Int32Array(t),Mp[t]=e);for(let n=0;n!==t;++n)e[n]=o.allocateTextureUnit();return e}function jv(o,t){let e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function Zv(o,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;o.uniform2fv(this.addr,t),dn(e,t)}}function Kv(o,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;o.uniform3fv(this.addr,t),dn(e,t)}}function Jv(o,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;o.uniform4fv(this.addr,t),dn(e,t)}}function Qv(o,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(un(e,n))return;wp.set(n),o.uniformMatrix2fv(this.addr,!1,wp),dn(e,n)}}function $v(o,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(un(e,n))return;_p.set(n),o.uniformMatrix3fv(this.addr,!1,_p),dn(e,n)}}function ty(o,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(un(e,n))return;bp.set(n),o.uniformMatrix4fv(this.addr,!1,bp),dn(e,n)}}function ey(o,t){let e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function ny(o,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;o.uniform2iv(this.addr,t),dn(e,t)}}function iy(o,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;o.uniform3iv(this.addr,t),dn(e,t)}}function sy(o,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;o.uniform4iv(this.addr,t),dn(e,t)}}function oy(o,t){let e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function ry(o,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;o.uniform2uiv(this.addr,t),dn(e,t)}}function ay(o,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;o.uniform3uiv(this.addr,t),dn(e,t)}}function ly(o,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;o.uniform4uiv(this.addr,t),dn(e,t)}}function cy(o,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?(vp.compareFunction=Fu,s=vp):s=Bp,e.setTexture2D(t||s,i)}function hy(o,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Up,i)}function uy(o,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Op,i)}function dy(o,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||zp,i)}function fy(o){switch(o){case 5126:return jv;case 35664:return Zv;case 35665:return Kv;case 35666:return Jv;case 35674:return Qv;case 35675:return $v;case 35676:return ty;case 5124:case 35670:return ey;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return oy;case 36294:return ry;case 36295:return ay;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return dy}}function py(o,t){o.uniform1fv(this.addr,t)}function my(o,t){let e=$o(t,this.size,2);o.uniform2fv(this.addr,e)}function gy(o,t){let e=$o(t,this.size,3);o.uniform3fv(this.addr,e)}function xy(o,t){let e=$o(t,this.size,4);o.uniform4fv(this.addr,e)}function vy(o,t){let e=$o(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function yy(o,t){let e=$o(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function My(o,t){let e=$o(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function by(o,t){o.uniform1iv(this.addr,t)}function _y(o,t){o.uniform2iv(this.addr,t)}function wy(o,t){o.uniform3iv(this.addr,t)}function Sy(o,t){o.uniform4iv(this.addr,t)}function Ey(o,t){o.uniform1uiv(this.addr,t)}function Ty(o,t){o.uniform2uiv(this.addr,t)}function Ay(o,t){o.uniform3uiv(this.addr,t)}function Ry(o,t){o.uniform4uiv(this.addr,t)}function Cy(o,t,e){let n=this.cache,i=t.length,s=Uc(e,i);un(n,s)||(o.uniform1iv(this.addr,s),dn(n,s));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Bp,s[r])}function Py(o,t,e){let n=this.cache,i=t.length,s=Uc(e,i);un(n,s)||(o.uniform1iv(this.addr,s),dn(n,s));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Up,s[r])}function Iy(o,t,e){let n=this.cache,i=t.length,s=Uc(e,i);un(n,s)||(o.uniform1iv(this.addr,s),dn(n,s));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Op,s[r])}function Ny(o,t,e){let n=this.cache,i=t.length,s=Uc(e,i);un(n,s)||(o.uniform1iv(this.addr,s),dn(n,s));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||zp,s[r])}function Ly(o){switch(o){case 5126:return py;case 35664:return my;case 35665:return gy;case 35666:return xy;case 35674:return vy;case 35675:return yy;case 35676:return My;case 5124:case 35670:return by;case 35667:case 35671:return _y;case 35668:case 35672:return wy;case 35669:case 35673:return Sy;case 5125:return Ey;case 36294:return Ty;case 36295:return Ay;case 36296:return Ry;case 35678:case 36198:case 36298:case 36306:case 35682:return Cy;case 35679:case 36299:case 36307:return Py;case 35680:case 36300:case 36308:case 36293:return Iy;case 36289:case 36303:case 36311:case 36292:return Ny}}var Zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fy(e.type)}},Ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ly(e.type)}},Ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},ju=/(\w+)(\])?(\[|\.)?/g;function Sp(o,t){o.seq.push(t),o.map[t.id]=t}function Dy(o,t,e){let n=o.name,i=n.length;for(ju.lastIndex=0;;){let s=ju.exec(n),r=ju.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Sp(e,c===void 0?new Zu(a,o,t):new Ku(a,o,t));break}else{let d=e.map[a];d===void 0&&(d=new Ju(a),Sp(e,d)),e=d}}}var Jo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),r=t.getUniformLocation(e,s.name);Dy(s,r,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.id in e&&n.push(r)}return n}};function Ep(o,t,e){let n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),n}var Fy=37297,By=0;function zy(o,t){let e=o.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=i;r<s;r++){let a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}var Tp=new se;function Uy(o){de._getMatrix(Tp,de.workingColorSpace,o);let t=`mat3( ${Tp.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(o)){case Tr:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Ap(o,t,e){let n=o.getShaderParameter(t,o.COMPILE_STATUS),s=(o.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+zy(o.getShaderSource(t),a)}else return s}function Oy(o,t){let e=Uy(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ky(o,t){let e;switch(t){case Wl:e="Linear";break;case ql:e="Reinhard";break;case Xl:e="Cineon";break;case Yo:e="ACESFilmic";break;case jl:e="AgX";break;case Zl:e="Neutral";break;case Yl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bc=new D;function Hy(){de.getLuminanceCoefficients(Bc);let o=Bc.x.toFixed(4),t=Bc.y.toFixed(4),e=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vy(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function Gy(o){let t=[];for(let e in o){let n=o[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wy(o,t){let e={},n=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=o.getActiveAttrib(t,i),r=s.name,a=1;s.type===o.FLOAT_MAT2&&(a=2),s.type===o.FLOAT_MAT3&&(a=3),s.type===o.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:o.getAttribLocation(t,r),locationSize:a}}return e}function la(o){return o!==""}function Rp(o,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cp(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qu(o){return o.replace(qy,Yy)}var Xy=new Map;function Yy(o,t){let e=re[t];if(e===void 0){let n=Xy.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qu(e)}var jy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pp(o){return o.replace(jy,Zy)}function Zy(o,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Ip(o){let t=`precision ${o.precision} float;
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
#define LOW_PRECISION`),t}function Ky(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Su?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===Dl?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ni&&(t="SHADOWMAP_TYPE_VSM"),t}function Jy(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ho:case uo:t="ENVMAP_TYPE_CUBE";break;case ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qy(o){let t="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===uo&&(t="ENVMAP_MODE_REFRACTION"),t}function $y(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Gl:t="ENVMAP_BLENDING_MULTIPLY";break;case Zf:t="ENVMAP_BLENDING_MIX";break;case Kf:t="ENVMAP_BLENDING_ADD";break}return t}function t1(o){let t=o.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function e1(o,t,e,n){let i=o.getContext(),s=e.defines,r=e.vertexShader,a=e.fragmentShader,l=Ky(e),c=Jy(e),h=Qy(e),d=$y(e),u=t1(e),f=Vy(e),p=Gy(s),x=i.createProgram(),g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(la).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(la).join(`
`),m.length>0&&(m+=`
`)):(g=[Ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),m=[Ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ns?"#define TONE_MAPPING":"",e.toneMapping!==ns?re.tonemapping_pars_fragment:"",e.toneMapping!==ns?ky("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Oy("linearToOutputTexel",e.outputColorSpace),Hy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(la).join(`
`)),r=Qu(r),r=Rp(r,e),r=Cp(r,e),a=Qu(a),a=Rp(a,e),a=Cp(a,e),r=Pp(r),a=Pp(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=v+g+r,y=v+m+a,w=Ep(i,i.VERTEX_SHADER,M),S=Ep(i,i.FRAGMENT_SHADER,y);i.attachShader(x,w),i.attachShader(x,S),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function R(I){if(o.debug.checkShaderErrors){let F=i.getProgramInfoLog(x)||"",N=i.getShaderInfoLog(w)||"",U=i.getShaderInfoLog(S)||"",B=F.trim(),T=N.trim(),j=U.trim(),O=!0,X=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(O=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,x,w,S);else{let st=Ap(i,w,"vertex"),lt=Ap(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+st+`
`+lt)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(T===""||j==="")&&(X=!1);X&&(I.diagnostics={runnable:O,programLog:B,vertexShader:{log:T,prefix:g},fragmentShader:{log:j,prefix:m}})}i.deleteShader(w),i.deleteShader(S),P=new Jo(i,x),b=Wy(i,x)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(x,Fy)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=By++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=S,this}var n1=0,$u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new td(t),e.set(t,n)),n}},td=class{constructor(t){this.id=n1++,this.code=t,this.usedTimes=0}};function i1(o,t,e,n,i,s,r){let a=new Wo,l=new $u,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,_,I,F,N){let U=F.fog,B=N.geometry,T=b.isMeshStandardMaterial?F.environment:null,j=(b.isMeshStandardMaterial?e:t).get(b.envMap||T),O=j&&j.mapping===ta?j.image.height:null,X=p[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let st=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,lt=st!==void 0?st.length:0,$=0;B.morphAttributes.position!==void 0&&($=1),B.morphAttributes.normal!==void 0&&($=2),B.morphAttributes.color!==void 0&&($=3);let ft,zt,Qt,W;if(X){let _e=Di[X];ft=_e.vertexShader,zt=_e.fragmentShader}else ft=b.vertexShader,zt=b.fragmentShader,l.update(b),Qt=l.getVertexShaderID(b),W=l.getFragmentShaderID(b);let Z=o.getRenderTarget(),ot=o.state.buffers.depth.getReversed(),xt=N.isInstancedMesh===!0,mt=N.isBatchedMesh===!0,Wt=!!b.map,fe=!!b.matcap,z=!!j,ae=!!b.aoMap,Ht=!!b.lightMap,Ot=!!b.bumpMap,Tt=!!b.normalMap,le=!!b.displacementMap,Nt=!!b.emissiveMap,jt=!!b.metalnessMap,ge=!!b.roughnessMap,xe=b.anisotropy>0,L=b.clearcoat>0,A=b.dispersion>0,k=b.iridescence>0,q=b.sheen>0,J=b.transmission>0,G=xe&&!!b.anisotropyMap,ct=L&&!!b.clearcoatMap,it=L&&!!b.clearcoatNormalMap,Mt=L&&!!b.clearcoatRoughnessMap,wt=k&&!!b.iridescenceMap,rt=k&&!!b.iridescenceThicknessMap,dt=q&&!!b.sheenColorMap,Pt=q&&!!b.sheenRoughnessMap,Et=!!b.specularMap,pt=!!b.specularColorMap,Gt=!!b.specularIntensityMap,V=J&&!!b.transmissionMap,ht=J&&!!b.thicknessMap,vt=!!b.gradientMap,Dt=!!b.alphaMap,yt=b.alphaTest>0,at=!!b.alphaHash,Vt=!!b.extensions,ie=ns;b.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ie=o.toneMapping);let Fe={shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:ft,fragmentShader:zt,defines:b.defines,customVertexShaderID:Qt,customFragmentShaderID:W,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:mt,batchingColor:mt&&N._colorsTexture!==null,instancing:xt,instancingColor:xt&&N.instanceColor!==null,instancingMorph:xt&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Z===null?o.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:no,alphaToCoverage:!!b.alphaToCoverage,map:Wt,matcap:fe,envMap:z,envMapMode:z&&j.mapping,envMapCubeUVHeight:O,aoMap:ae,lightMap:Ht,bumpMap:Ot,normalMap:Tt,displacementMap:u&&le,emissiveMap:Nt,normalMapObjectSpace:Tt&&b.normalMapType===tp,normalMapTangentSpace:Tt&&b.normalMapType===ra,metalnessMap:jt,roughnessMap:ge,anisotropy:xe,anisotropyMap:G,clearcoat:L,clearcoatMap:ct,clearcoatNormalMap:it,clearcoatRoughnessMap:Mt,dispersion:A,iridescence:k,iridescenceMap:wt,iridescenceThicknessMap:rt,sheen:q,sheenColorMap:dt,sheenRoughnessMap:Pt,specularMap:Et,specularColorMap:pt,specularIntensityMap:Gt,transmission:J,transmissionMap:V,thicknessMap:ht,gradientMap:vt,opaque:b.transparent===!1&&b.blending===to&&b.alphaToCoverage===!1,alphaMap:Dt,alphaTest:yt,alphaHash:at,combine:b.combine,mapUv:Wt&&x(b.map.channel),aoMapUv:ae&&x(b.aoMap.channel),lightMapUv:Ht&&x(b.lightMap.channel),bumpMapUv:Ot&&x(b.bumpMap.channel),normalMapUv:Tt&&x(b.normalMap.channel),displacementMapUv:le&&x(b.displacementMap.channel),emissiveMapUv:Nt&&x(b.emissiveMap.channel),metalnessMapUv:jt&&x(b.metalnessMap.channel),roughnessMapUv:ge&&x(b.roughnessMap.channel),anisotropyMapUv:G&&x(b.anisotropyMap.channel),clearcoatMapUv:ct&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:it&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(b.sheenRoughnessMap.channel),specularMapUv:Et&&x(b.specularMap.channel),specularColorMapUv:pt&&x(b.specularColorMap.channel),specularIntensityMapUv:Gt&&x(b.specularIntensityMap.channel),transmissionMapUv:V&&x(b.transmissionMap.channel),thicknessMapUv:ht&&x(b.thicknessMap.channel),alphaMapUv:Dt&&x(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Tt||xe),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Wt||Dt),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ot,skinning:N.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:$,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&I.length>0,shadowMapType:o.shadowMap.type,toneMapping:ie,decodeVideoTexture:Wt&&b.map.isVideoTexture===!0&&de.getTransfer(b.map.colorSpace)===Me,decodeVideoTextureEmissive:Nt&&b.emissiveMap.isVideoTexture===!0&&de.getTransfer(b.emissiveMap.colorSpace)===Me,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Oe,flipSided:b.side===yn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Vt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&b.extensions.multiDraw===!0||mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function m(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)_.push(I),_.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(v(_,b),M(_,b),_.push(o.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function v(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function M(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let _=p[b.type],I;if(_){let F=Di[_];I=hn.clone(F.uniforms)}else I=b.uniforms;return I}function w(b,_){let I;for(let F=0,N=h.length;F<N;F++){let U=h[F];if(U.cacheKey===_){I=U,++I.usedTimes;break}}return I===void 0&&(I=new e1(o,_,b,s),h.push(I)),I}function S(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:R,programs:h,dispose:P}}function s1(){let o=new WeakMap;function t(r){return o.has(r)}function e(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function n(r){o.delete(r)}function i(r,a,l){o.get(r)[a]=l}function s(){o=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function o1(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function Np(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Lp(){let o=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function r(d,u,f,p,x,g){let m=o[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:p,renderOrder:d.renderOrder,z:x,group:g},o[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=x,m.group=g),t++,m}function a(d,u,f,p,x,g){let m=r(d,u,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(d,u,f,p,x,g){let m=r(d,u,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(d,u){e.length>1&&e.sort(d||o1),n.length>1&&n.sort(u||Np),i.length>1&&i.sort(u||Np)}function h(){for(let d=t,u=o.length;d<u;d++){let f=o[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function r1(){let o=new WeakMap;function t(n,i){let s=o.get(n),r;return s===void 0?(r=new Lp,o.set(n,[r])):i>=s.length?(r=new Lp,s.push(r)):r=s[i],r}function e(){o=new WeakMap}return{get:t,dispose:e}}function a1(){let o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new At};break;case"SpotLight":e={position:new D,direction:new D,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new D,halfWidth:new D,halfHeight:new D};break}return o[t.id]=e,e}}}function l1(){let o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}var c1=0;function h1(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function u1(o){let t=new a1,e=l1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let i=new D,s=new he,r=new he;function a(c){let h=0,d=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,v=0,M=0,y=0,w=0,S=0,R=0;c.sort(h1);for(let b=0,_=c.length;b<_;b++){let I=c[b],F=I.color,N=I.intensity,U=I.distance,B=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=F.r*N,d+=F.g*N,u+=F.b*N;else if(I.isLightProbe){for(let T=0;T<9;T++)n.probe[T].addScaledVector(I.sh.coefficients[T],N);R++}else if(I.isDirectionalLight){let T=t.get(I);if(T.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,O=e.get(I);O.shadowIntensity=j.intensity,O.shadowBias=j.bias,O.shadowNormalBias=j.normalBias,O.shadowRadius=j.radius,O.shadowMapSize=j.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=I.shadow.matrix,v++}n.directional[f]=T,f++}else if(I.isSpotLight){let T=t.get(I);T.position.setFromMatrixPosition(I.matrixWorld),T.color.copy(F).multiplyScalar(N),T.distance=U,T.coneCos=Math.cos(I.angle),T.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),T.decay=I.decay,n.spot[x]=T;let j=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,j.updateMatrices(I),I.castShadow&&S++),n.spotLightMatrix[x]=j.matrix,I.castShadow){let O=e.get(I);O.shadowIntensity=j.intensity,O.shadowBias=j.bias,O.shadowNormalBias=j.normalBias,O.shadowRadius=j.radius,O.shadowMapSize=j.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=B,y++}x++}else if(I.isRectAreaLight){let T=t.get(I);T.color.copy(F).multiplyScalar(N),T.halfWidth.set(I.width*.5,0,0),T.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=T,g++}else if(I.isPointLight){let T=t.get(I);if(T.color.copy(I.color).multiplyScalar(I.intensity),T.distance=I.distance,T.decay=I.decay,I.castShadow){let j=I.shadow,O=e.get(I);O.shadowIntensity=j.intensity,O.shadowBias=j.bias,O.shadowNormalBias=j.normalBias,O.shadowRadius=j.radius,O.shadowMapSize=j.mapSize,O.shadowCameraNear=j.camera.near,O.shadowCameraFar=j.camera.far,n.pointShadow[p]=O,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=I.shadow.matrix,M++}n.point[p]=T,p++}else if(I.isHemisphereLight){let T=t.get(I);T.skyColor.copy(I.color).multiplyScalar(N),T.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[m]=T,m++}}g>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let P=n.hash;(P.directionalLength!==f||P.pointLength!==p||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==m||P.numDirectionalShadows!==v||P.numPointShadows!==M||P.numSpotShadows!==y||P.numSpotMaps!==w||P.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=R,P.directionalLength=f,P.pointLength=p,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=m,P.numDirectionalShadows=v,P.numPointShadows=M,P.numSpotShadows=y,P.numSpotMaps=w,P.numLightProbes=R,n.version=c1++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let M=c[m];if(M.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(M.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),r.identity(),s.copy(M.matrixWorld),s.premultiply(g),r.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),p++}else if(M.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Dp(o){let t=new u1(o),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function d1(o){let t=new WeakMap;function e(i,s=0){let r=t.get(i),a;return r===void 0?(a=new Dp(o),t.set(i,[a])):s>=r.length?(a=new Dp(o),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var f1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p1=`uniform sampler2D shadow_pass;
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
}`;function m1(o,t,e){let n=new Xo,i=new _t,s=new _t,r=new Te,a=new _l({depthPacking:$f}),l=new wl,c={},h=e.maxTextureSize,d={[Qi]:yn,[yn]:Qi,[Oe]:Oe},u=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:f1,fragmentShader:p1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ue;p.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Su;let m=this.type;this.render=function(S,R,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let b=o.getRenderTarget(),_=o.getActiveCubeFace(),I=o.getActiveMipmapLevel(),F=o.state;F.setBlending(nn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=m!==Ni&&this.type===Ni,U=m===Ni&&this.type!==Ni;for(let B=0,T=S.length;B<T;B++){let j=S[B],O=j.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let X=O.getFrameExtents();if(i.multiply(X),s.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/X.x),i.x=s.x*X.x,O.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/X.y),i.y=s.y*X.y,O.mapSize.y=s.y)),O.map===null||N===!0||U===!0){let lt=this.type!==Ni?{minFilter:en,magFilter:en}:{};O.map!==null&&O.map.dispose(),O.map=new Ge(i.x,i.y,lt),O.map.texture.name=j.name+".shadowMap",O.camera.updateProjectionMatrix()}o.setRenderTarget(O.map),o.clear();let st=O.getViewportCount();for(let lt=0;lt<st;lt++){let $=O.getViewport(lt);r.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),F.viewport(r),O.updateMatrices(j,lt),n=O.getFrustum(),y(R,P,O.camera,j,this.type)}O.isPointLightShadow!==!0&&this.type===Ni&&v(O,P),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,o.setRenderTarget(b,_,I)};function v(S,R){let P=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ge(i.x,i.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,o.setRenderTarget(S.mapPass),o.clear(),o.renderBufferDirect(R,null,P,u,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,o.setRenderTarget(S.map),o.clear(),o.renderBufferDirect(R,null,P,f,x,null)}function M(S,R,P,b){let _=null,I=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)_=I;else if(_=P.isPointLight===!0?l:a,o.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let F=_.uuid,N=R.uuid,U=c[F];U===void 0&&(U={},c[F]=U);let B=U[N];B===void 0&&(B=_.clone(),U[N]=B,R.addEventListener("dispose",w)),_=B}if(_.visible=R.visible,_.wireframe=R.wireframe,b===Ni?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:d[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let F=o.properties.get(_);F.light=P}return _}function y(S,R,P,b,_){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===Ni)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);let N=t.update(S),U=S.material;if(Array.isArray(U)){let B=N.groups;for(let T=0,j=B.length;T<j;T++){let O=B[T],X=U[O.materialIndex];if(X&&X.visible){let st=M(S,X,b,_);S.onBeforeShadow(o,S,R,P,N,st,O),o.renderBufferDirect(P,null,N,st,S,O),S.onAfterShadow(o,S,R,P,N,st,O)}}}else if(U.visible){let B=M(S,U,b,_);S.onBeforeShadow(o,S,R,P,N,B,null),o.renderBufferDirect(P,null,N,B,S,null),S.onAfterShadow(o,S,R,P,N,B,null)}}let F=S.children;for(let N=0,U=F.length;N<U;N++)y(F[N],R,P,b,_)}function w(S){S.target.removeEventListener("dispose",w);for(let P in c){let b=c[P],_=S.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var g1={[Bl]:zl,[Ul]:Hl,[Ol]:Vl,[eo]:kl,[zl]:Bl,[Hl]:Ul,[Vl]:Ol,[kl]:eo};function x1(o,t){function e(){let V=!1,ht=new Te,vt=null,Dt=new Te(0,0,0,0);return{setMask:function(yt){vt!==yt&&!V&&(o.colorMask(yt,yt,yt,yt),vt=yt)},setLocked:function(yt){V=yt},setClear:function(yt,at,Vt,ie,Fe){Fe===!0&&(yt*=ie,at*=ie,Vt*=ie),ht.set(yt,at,Vt,ie),Dt.equals(ht)===!1&&(o.clearColor(yt,at,Vt,ie),Dt.copy(ht))},reset:function(){V=!1,vt=null,Dt.set(-1,0,0,0)}}}function n(){let V=!1,ht=!1,vt=null,Dt=null,yt=null;return{setReversed:function(at){if(ht!==at){let Vt=t.get("EXT_clip_control");at?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),ht=at;let ie=yt;yt=null,this.setClear(ie)}},getReversed:function(){return ht},setTest:function(at){at?Z(o.DEPTH_TEST):ot(o.DEPTH_TEST)},setMask:function(at){vt!==at&&!V&&(o.depthMask(at),vt=at)},setFunc:function(at){if(ht&&(at=g1[at]),Dt!==at){switch(at){case Bl:o.depthFunc(o.NEVER);break;case zl:o.depthFunc(o.ALWAYS);break;case Ul:o.depthFunc(o.LESS);break;case eo:o.depthFunc(o.LEQUAL);break;case Ol:o.depthFunc(o.EQUAL);break;case kl:o.depthFunc(o.GEQUAL);break;case Hl:o.depthFunc(o.GREATER);break;case Vl:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Dt=at}},setLocked:function(at){V=at},setClear:function(at){yt!==at&&(ht&&(at=1-at),o.clearDepth(at),yt=at)},reset:function(){V=!1,vt=null,Dt=null,yt=null,ht=!1}}}function i(){let V=!1,ht=null,vt=null,Dt=null,yt=null,at=null,Vt=null,ie=null,Fe=null;return{setTest:function(_e){V||(_e?Z(o.STENCIL_TEST):ot(o.STENCIL_TEST))},setMask:function(_e){ht!==_e&&!V&&(o.stencilMask(_e),ht=_e)},setFunc:function(_e,qi,Ci){(vt!==_e||Dt!==qi||yt!==Ci)&&(o.stencilFunc(_e,qi,Ci),vt=_e,Dt=qi,yt=Ci)},setOp:function(_e,qi,Ci){(at!==_e||Vt!==qi||ie!==Ci)&&(o.stencilOp(_e,qi,Ci),at=_e,Vt=qi,ie=Ci)},setLocked:function(_e){V=_e},setClear:function(_e){Fe!==_e&&(o.clearStencil(_e),Fe=_e)},reset:function(){V=!1,ht=null,vt=null,Dt=null,yt=null,at=null,Vt=null,ie=null,Fe=null}}}let s=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],p=null,x=!1,g=null,m=null,v=null,M=null,y=null,w=null,S=null,R=new At(0,0,0),P=0,b=!1,_=null,I=null,F=null,N=null,U=null,B=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,j=0,O=o.getParameter(o.VERSION);O.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(O)[1]),T=j>=1):O.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),T=j>=2);let X=null,st={},lt=o.getParameter(o.SCISSOR_BOX),$=o.getParameter(o.VIEWPORT),ft=new Te().fromArray(lt),zt=new Te().fromArray($);function Qt(V,ht,vt,Dt){let yt=new Uint8Array(4),at=o.createTexture();o.bindTexture(V,at),o.texParameteri(V,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(V,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Vt=0;Vt<vt;Vt++)V===o.TEXTURE_3D||V===o.TEXTURE_2D_ARRAY?o.texImage3D(ht,0,o.RGBA,1,1,Dt,0,o.RGBA,o.UNSIGNED_BYTE,yt):o.texImage2D(ht+Vt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,yt);return at}let W={};W[o.TEXTURE_2D]=Qt(o.TEXTURE_2D,o.TEXTURE_2D,1),W[o.TEXTURE_CUBE_MAP]=Qt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[o.TEXTURE_2D_ARRAY]=Qt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),W[o.TEXTURE_3D]=Qt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Z(o.DEPTH_TEST),r.setFunc(eo),Ot(!1),Tt(wu),Z(o.CULL_FACE),ae(nn);function Z(V){h[V]!==!0&&(o.enable(V),h[V]=!0)}function ot(V){h[V]!==!1&&(o.disable(V),h[V]=!1)}function xt(V,ht){return d[V]!==ht?(o.bindFramebuffer(V,ht),d[V]=ht,V===o.DRAW_FRAMEBUFFER&&(d[o.FRAMEBUFFER]=ht),V===o.FRAMEBUFFER&&(d[o.DRAW_FRAMEBUFFER]=ht),!0):!1}function mt(V,ht){let vt=f,Dt=!1;if(V){vt=u.get(ht),vt===void 0&&(vt=[],u.set(ht,vt));let yt=V.textures;if(vt.length!==yt.length||vt[0]!==o.COLOR_ATTACHMENT0){for(let at=0,Vt=yt.length;at<Vt;at++)vt[at]=o.COLOR_ATTACHMENT0+at;vt.length=yt.length,Dt=!0}}else vt[0]!==o.BACK&&(vt[0]=o.BACK,Dt=!0);Dt&&o.drawBuffers(vt)}function Wt(V){return p!==V?(o.useProgram(V),p=V,!0):!1}let fe={[jn]:o.FUNC_ADD,[Ff]:o.FUNC_SUBTRACT,[Bf]:o.FUNC_REVERSE_SUBTRACT};fe[zf]=o.MIN,fe[Uf]=o.MAX;let z={[co]:o.ZERO,[Of]:o.ONE,[kf]:o.SRC_COLOR,[ol]:o.SRC_ALPHA,[Wf]:o.SRC_ALPHA_SATURATE,[$r]:o.DST_COLOR,[Qr]:o.DST_ALPHA,[Hf]:o.ONE_MINUS_SRC_COLOR,[rl]:o.ONE_MINUS_SRC_ALPHA,[Gf]:o.ONE_MINUS_DST_COLOR,[Vf]:o.ONE_MINUS_DST_ALPHA,[qf]:o.CONSTANT_COLOR,[Xf]:o.ONE_MINUS_CONSTANT_COLOR,[Yf]:o.CONSTANT_ALPHA,[jf]:o.ONE_MINUS_CONSTANT_ALPHA};function ae(V,ht,vt,Dt,yt,at,Vt,ie,Fe,_e){if(V===nn){x===!0&&(ot(o.BLEND),x=!1);return}if(x===!1&&(Z(o.BLEND),x=!0),V!==Fl){if(V!==g||_e!==b){if((m!==jn||y!==jn)&&(o.blendEquation(o.FUNC_ADD),m=jn,y=jn),_e)switch(V){case to:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Jr:o.blendFunc(o.ONE,o.ONE);break;case Eu:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Tu:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case to:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Jr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Eu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}v=null,M=null,w=null,S=null,R.set(0,0,0),P=0,g=V,b=_e}return}yt=yt||ht,at=at||vt,Vt=Vt||Dt,(ht!==m||yt!==y)&&(o.blendEquationSeparate(fe[ht],fe[yt]),m=ht,y=yt),(vt!==v||Dt!==M||at!==w||Vt!==S)&&(o.blendFuncSeparate(z[vt],z[Dt],z[at],z[Vt]),v=vt,M=Dt,w=at,S=Vt),(ie.equals(R)===!1||Fe!==P)&&(o.blendColor(ie.r,ie.g,ie.b,Fe),R.copy(ie),P=Fe),g=V,b=!1}function Ht(V,ht){V.side===Oe?ot(o.CULL_FACE):Z(o.CULL_FACE);let vt=V.side===yn;ht&&(vt=!vt),Ot(vt),V.blending===to&&V.transparent===!1?ae(nn):ae(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),r.setFunc(V.depthFunc),r.setTest(V.depthTest),r.setMask(V.depthWrite),s.setMask(V.colorWrite);let Dt=V.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Nt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Z(o.SAMPLE_ALPHA_TO_COVERAGE):ot(o.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(V){_!==V&&(V?o.frontFace(o.CW):o.frontFace(o.CCW),_=V)}function Tt(V){V!==Lf?(Z(o.CULL_FACE),V!==I&&(V===wu?o.cullFace(o.BACK):V===Df?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):ot(o.CULL_FACE),I=V}function le(V){V!==F&&(T&&o.lineWidth(V),F=V)}function Nt(V,ht,vt){V?(Z(o.POLYGON_OFFSET_FILL),(N!==ht||U!==vt)&&(o.polygonOffset(ht,vt),N=ht,U=vt)):ot(o.POLYGON_OFFSET_FILL)}function jt(V){V?Z(o.SCISSOR_TEST):ot(o.SCISSOR_TEST)}function ge(V){V===void 0&&(V=o.TEXTURE0+B-1),X!==V&&(o.activeTexture(V),X=V)}function xe(V,ht,vt){vt===void 0&&(X===null?vt=o.TEXTURE0+B-1:vt=X);let Dt=st[vt];Dt===void 0&&(Dt={type:void 0,texture:void 0},st[vt]=Dt),(Dt.type!==V||Dt.texture!==ht)&&(X!==vt&&(o.activeTexture(vt),X=vt),o.bindTexture(V,ht||W[V]),Dt.type=V,Dt.texture=ht)}function L(){let V=st[X];V!==void 0&&V.type!==void 0&&(o.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function A(){try{o.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function k(){try{o.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function q(){try{o.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(){try{o.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function G(){try{o.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{o.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function it(){try{o.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Mt(){try{o.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function wt(){try{o.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function rt(){try{o.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function dt(V){ft.equals(V)===!1&&(o.scissor(V.x,V.y,V.z,V.w),ft.copy(V))}function Pt(V){zt.equals(V)===!1&&(o.viewport(V.x,V.y,V.z,V.w),zt.copy(V))}function Et(V,ht){let vt=c.get(ht);vt===void 0&&(vt=new WeakMap,c.set(ht,vt));let Dt=vt.get(V);Dt===void 0&&(Dt=o.getUniformBlockIndex(ht,V.name),vt.set(V,Dt))}function pt(V,ht){let Dt=c.get(ht).get(V);l.get(ht)!==Dt&&(o.uniformBlockBinding(ht,Dt,V.__bindingPointIndex),l.set(ht,Dt))}function Gt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},X=null,st={},d={},u=new WeakMap,f=[],p=null,x=!1,g=null,m=null,v=null,M=null,y=null,w=null,S=null,R=new At(0,0,0),P=0,b=!1,_=null,I=null,F=null,N=null,U=null,ft.set(0,0,o.canvas.width,o.canvas.height),zt.set(0,0,o.canvas.width,o.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:Z,disable:ot,bindFramebuffer:xt,drawBuffers:mt,useProgram:Wt,setBlending:ae,setMaterial:Ht,setFlipSided:Ot,setCullFace:Tt,setLineWidth:le,setPolygonOffset:Nt,setScissorTest:jt,activeTexture:ge,bindTexture:xe,unbindTexture:L,compressedTexImage2D:A,compressedTexImage3D:k,texImage2D:wt,texImage3D:rt,updateUBOMapping:Et,uniformBlockBinding:pt,texStorage2D:it,texStorage3D:Mt,texSubImage2D:q,texSubImage3D:J,compressedTexSubImage2D:G,compressedTexSubImage3D:ct,scissor:dt,viewport:Pt,reset:Gt}}function v1(o,t,e,n,i,s,r){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,A){return f?new OffscreenCanvas(L,A):Cr("canvas")}function x(L,A,k){let q=1,J=xe(L);if((J.width>k||J.height>k)&&(q=k/Math.max(J.width,J.height)),q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let G=Math.floor(q*J.width),ct=Math.floor(q*J.height);d===void 0&&(d=p(G,ct));let it=A?p(G,ct):d;return it.width=G,it.height=ct,it.getContext("2d").drawImage(L,0,0,G,ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+G+"x"+ct+")."),it}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),L;return L}function g(L){return L.generateMipmaps}function m(L){o.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function M(L,A,k,q,J=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let G=A;if(A===o.RED&&(k===o.FLOAT&&(G=o.R32F),k===o.HALF_FLOAT&&(G=o.R16F),k===o.UNSIGNED_BYTE&&(G=o.R8)),A===o.RED_INTEGER&&(k===o.UNSIGNED_BYTE&&(G=o.R8UI),k===o.UNSIGNED_SHORT&&(G=o.R16UI),k===o.UNSIGNED_INT&&(G=o.R32UI),k===o.BYTE&&(G=o.R8I),k===o.SHORT&&(G=o.R16I),k===o.INT&&(G=o.R32I)),A===o.RG&&(k===o.FLOAT&&(G=o.RG32F),k===o.HALF_FLOAT&&(G=o.RG16F),k===o.UNSIGNED_BYTE&&(G=o.RG8)),A===o.RG_INTEGER&&(k===o.UNSIGNED_BYTE&&(G=o.RG8UI),k===o.UNSIGNED_SHORT&&(G=o.RG16UI),k===o.UNSIGNED_INT&&(G=o.RG32UI),k===o.BYTE&&(G=o.RG8I),k===o.SHORT&&(G=o.RG16I),k===o.INT&&(G=o.RG32I)),A===o.RGB_INTEGER&&(k===o.UNSIGNED_BYTE&&(G=o.RGB8UI),k===o.UNSIGNED_SHORT&&(G=o.RGB16UI),k===o.UNSIGNED_INT&&(G=o.RGB32UI),k===o.BYTE&&(G=o.RGB8I),k===o.SHORT&&(G=o.RGB16I),k===o.INT&&(G=o.RGB32I)),A===o.RGBA_INTEGER&&(k===o.UNSIGNED_BYTE&&(G=o.RGBA8UI),k===o.UNSIGNED_SHORT&&(G=o.RGBA16UI),k===o.UNSIGNED_INT&&(G=o.RGBA32UI),k===o.BYTE&&(G=o.RGBA8I),k===o.SHORT&&(G=o.RGBA16I),k===o.INT&&(G=o.RGBA32I)),A===o.RGB&&(k===o.UNSIGNED_INT_5_9_9_9_REV&&(G=o.RGB9_E5),k===o.UNSIGNED_INT_10F_11F_11F_REV&&(G=o.R11F_G11F_B10F)),A===o.RGBA){let ct=J?Tr:de.getTransfer(q);k===o.FLOAT&&(G=o.RGBA32F),k===o.HALF_FLOAT&&(G=o.RGBA16F),k===o.UNSIGNED_BYTE&&(G=ct===Me?o.SRGB8_ALPHA8:o.RGBA8),k===o.UNSIGNED_SHORT_4_4_4_4&&(G=o.RGBA4),k===o.UNSIGNED_SHORT_5_5_5_1&&(G=o.RGB5_A1)}return(G===o.R16F||G===o.R32F||G===o.RG16F||G===o.RG32F||G===o.RGBA16F||G===o.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function y(L,A){let k;return L?A===null||A===Ls||A===Ds?k=o.DEPTH24_STENCIL8:A===wi?k=o.DEPTH32F_STENCIL8:A===jo&&(k=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ls||A===Ds?k=o.DEPTH_COMPONENT24:A===wi?k=o.DEPTH_COMPONENT32F:A===jo&&(k=o.DEPTH_COMPONENT16),k}function w(L,A){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==en&&L.minFilter!==Zn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function S(L){let A=L.target;A.removeEventListener("dispose",S),P(A),A.isVideoTexture&&h.delete(A)}function R(L){let A=L.target;A.removeEventListener("dispose",R),_(A)}function P(L){let A=n.get(L);if(A.__webglInit===void 0)return;let k=L.source,q=u.get(k);if(q){let J=q[A.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(L),Object.keys(q).length===0&&u.delete(k)}n.remove(L)}function b(L){let A=n.get(L);o.deleteTexture(A.__webglTexture);let k=L.source,q=u.get(k);delete q[A.__cacheKey],r.memory.textures--}function _(L){let A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(A.__webglFramebuffer[q]))for(let J=0;J<A.__webglFramebuffer[q].length;J++)o.deleteFramebuffer(A.__webglFramebuffer[q][J]);else o.deleteFramebuffer(A.__webglFramebuffer[q]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[q])}else{if(Array.isArray(A.__webglFramebuffer))for(let q=0;q<A.__webglFramebuffer.length;q++)o.deleteFramebuffer(A.__webglFramebuffer[q]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let q=0;q<A.__webglColorRenderbuffer.length;q++)A.__webglColorRenderbuffer[q]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[q]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let k=L.textures;for(let q=0,J=k.length;q<J;q++){let G=n.get(k[q]);G.__webglTexture&&(o.deleteTexture(G.__webglTexture),r.memory.textures--),n.remove(k[q])}n.remove(L)}let I=0;function F(){I=0}function N(){let L=I;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),I+=1,L}function U(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function B(L,A){let k=n.get(L);if(L.isVideoTexture&&jt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&k.__version!==L.version){let q=L.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(k,L,A);return}}else L.isExternalTexture&&(k.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(o.TEXTURE_2D,k.__webglTexture,o.TEXTURE0+A)}function T(L,A){let k=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&k.__version!==L.version){W(k,L,A);return}e.bindTexture(o.TEXTURE_2D_ARRAY,k.__webglTexture,o.TEXTURE0+A)}function j(L,A){let k=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&k.__version!==L.version){W(k,L,A);return}e.bindTexture(o.TEXTURE_3D,k.__webglTexture,o.TEXTURE0+A)}function O(L,A){let k=n.get(L);if(L.version>0&&k.__version!==L.version){Z(k,L,A);return}e.bindTexture(o.TEXTURE_CUBE_MAP,k.__webglTexture,o.TEXTURE0+A)}let X={[vn]:o.REPEAT,[ws]:o.CLAMP_TO_EDGE,[al]:o.MIRRORED_REPEAT},st={[en]:o.NEAREST,[Jf]:o.NEAREST_MIPMAP_NEAREST,[ea]:o.NEAREST_MIPMAP_LINEAR,[Zn]:o.LINEAR,[Ql]:o.LINEAR_MIPMAP_NEAREST,[Li]:o.LINEAR_MIPMAP_LINEAR},lt={[ep]:o.NEVER,[ap]:o.ALWAYS,[np]:o.LESS,[Fu]:o.LEQUAL,[ip]:o.EQUAL,[rp]:o.GEQUAL,[sp]:o.GREATER,[op]:o.NOTEQUAL};function $(L,A){if(A.type===wi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Zn||A.magFilter===Ql||A.magFilter===ea||A.magFilter===Li||A.minFilter===Zn||A.minFilter===Ql||A.minFilter===ea||A.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,X[A.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,X[A.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,X[A.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,st[A.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,st[A.minFilter]),A.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,lt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===en||A.minFilter!==ea&&A.minFilter!==Li||A.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");o.texParameterf(L,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ft(L,A){let k=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",S));let q=A.source,J=u.get(q);J===void 0&&(J={},u.set(q,J));let G=U(A);if(G!==L.__cacheKey){J[G]===void 0&&(J[G]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,k=!0),J[G].usedTimes++;let ct=J[L.__cacheKey];ct!==void 0&&(J[L.__cacheKey].usedTimes--,ct.usedTimes===0&&b(A)),L.__cacheKey=G,L.__webglTexture=J[G].texture}return k}function zt(L,A,k){return Math.floor(Math.floor(L/k)/A)}function Qt(L,A,k,q){let G=L.updateRanges;if(G.length===0)e.texSubImage2D(o.TEXTURE_2D,0,0,0,A.width,A.height,k,q,A.data);else{G.sort((rt,dt)=>rt.start-dt.start);let ct=0;for(let rt=1;rt<G.length;rt++){let dt=G[ct],Pt=G[rt],Et=dt.start+dt.count,pt=zt(Pt.start,A.width,4),Gt=zt(dt.start,A.width,4);Pt.start<=Et+1&&pt===Gt&&zt(Pt.start+Pt.count-1,A.width,4)===pt?dt.count=Math.max(dt.count,Pt.start+Pt.count-dt.start):(++ct,G[ct]=Pt)}G.length=ct+1;let it=o.getParameter(o.UNPACK_ROW_LENGTH),Mt=o.getParameter(o.UNPACK_SKIP_PIXELS),wt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,A.width);for(let rt=0,dt=G.length;rt<dt;rt++){let Pt=G[rt],Et=Math.floor(Pt.start/4),pt=Math.ceil(Pt.count/4),Gt=Et%A.width,V=Math.floor(Et/A.width),ht=pt,vt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,Gt),o.pixelStorei(o.UNPACK_SKIP_ROWS,V),e.texSubImage2D(o.TEXTURE_2D,0,Gt,V,ht,vt,k,q,A.data)}L.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,it),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Mt),o.pixelStorei(o.UNPACK_SKIP_ROWS,wt)}}function W(L,A,k){let q=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(q=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(q=o.TEXTURE_3D);let J=ft(L,A),G=A.source;e.bindTexture(q,L.__webglTexture,o.TEXTURE0+k);let ct=n.get(G);if(G.version!==ct.__version||J===!0){e.activeTexture(o.TEXTURE0+k);let it=de.getPrimaries(de.workingColorSpace),Mt=A.colorSpace===is?null:de.getPrimaries(A.colorSpace),wt=A.colorSpace===is||it===Mt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let rt=x(A.image,!1,i.maxTextureSize);rt=ge(A,rt);let dt=s.convert(A.format,A.colorSpace),Pt=s.convert(A.type),Et=M(A.internalFormat,dt,Pt,A.colorSpace,A.isVideoTexture);$(q,A);let pt,Gt=A.mipmaps,V=A.isVideoTexture!==!0,ht=ct.__version===void 0||J===!0,vt=G.dataReady,Dt=w(A,rt);if(A.isDepthTexture)Et=y(A.format===Fs,A.type),ht&&(V?e.texStorage2D(o.TEXTURE_2D,1,Et,rt.width,rt.height):e.texImage2D(o.TEXTURE_2D,0,Et,rt.width,rt.height,0,dt,Pt,null));else if(A.isDataTexture)if(Gt.length>0){V&&ht&&e.texStorage2D(o.TEXTURE_2D,Dt,Et,Gt[0].width,Gt[0].height);for(let yt=0,at=Gt.length;yt<at;yt++)pt=Gt[yt],V?vt&&e.texSubImage2D(o.TEXTURE_2D,yt,0,0,pt.width,pt.height,dt,Pt,pt.data):e.texImage2D(o.TEXTURE_2D,yt,Et,pt.width,pt.height,0,dt,Pt,pt.data);A.generateMipmaps=!1}else V?(ht&&e.texStorage2D(o.TEXTURE_2D,Dt,Et,rt.width,rt.height),vt&&Qt(A,rt,dt,Pt)):e.texImage2D(o.TEXTURE_2D,0,Et,rt.width,rt.height,0,dt,Pt,rt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){V&&ht&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Dt,Et,Gt[0].width,Gt[0].height,rt.depth);for(let yt=0,at=Gt.length;yt<at;yt++)if(pt=Gt[yt],A.format!==kn)if(dt!==null)if(V){if(vt)if(A.layerUpdates.size>0){let Vt=Vu(pt.width,pt.height,A.format,A.type);for(let ie of A.layerUpdates){let Fe=pt.data.subarray(ie*Vt/pt.data.BYTES_PER_ELEMENT,(ie+1)*Vt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,ie,pt.width,pt.height,1,dt,Fe)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,0,pt.width,pt.height,rt.depth,dt,pt.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,yt,Et,pt.width,pt.height,rt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?vt&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,0,pt.width,pt.height,rt.depth,dt,Pt,pt.data):e.texImage3D(o.TEXTURE_2D_ARRAY,yt,Et,pt.width,pt.height,rt.depth,0,dt,Pt,pt.data)}else{V&&ht&&e.texStorage2D(o.TEXTURE_2D,Dt,Et,Gt[0].width,Gt[0].height);for(let yt=0,at=Gt.length;yt<at;yt++)pt=Gt[yt],A.format!==kn?dt!==null?V?vt&&e.compressedTexSubImage2D(o.TEXTURE_2D,yt,0,0,pt.width,pt.height,dt,pt.data):e.compressedTexImage2D(o.TEXTURE_2D,yt,Et,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?vt&&e.texSubImage2D(o.TEXTURE_2D,yt,0,0,pt.width,pt.height,dt,Pt,pt.data):e.texImage2D(o.TEXTURE_2D,yt,Et,pt.width,pt.height,0,dt,Pt,pt.data)}else if(A.isDataArrayTexture)if(V){if(ht&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Dt,Et,rt.width,rt.height,rt.depth),vt)if(A.layerUpdates.size>0){let yt=Vu(rt.width,rt.height,A.format,A.type);for(let at of A.layerUpdates){let Vt=rt.data.subarray(at*yt/rt.data.BYTES_PER_ELEMENT,(at+1)*yt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,at,rt.width,rt.height,1,dt,Pt,Vt)}A.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,dt,Pt,rt.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,Et,rt.width,rt.height,rt.depth,0,dt,Pt,rt.data);else if(A.isData3DTexture)V?(ht&&e.texStorage3D(o.TEXTURE_3D,Dt,Et,rt.width,rt.height,rt.depth),vt&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,dt,Pt,rt.data)):e.texImage3D(o.TEXTURE_3D,0,Et,rt.width,rt.height,rt.depth,0,dt,Pt,rt.data);else if(A.isFramebufferTexture){if(ht)if(V)e.texStorage2D(o.TEXTURE_2D,Dt,Et,rt.width,rt.height);else{let yt=rt.width,at=rt.height;for(let Vt=0;Vt<Dt;Vt++)e.texImage2D(o.TEXTURE_2D,Vt,Et,yt,at,0,dt,Pt,null),yt>>=1,at>>=1}}else if(Gt.length>0){if(V&&ht){let yt=xe(Gt[0]);e.texStorage2D(o.TEXTURE_2D,Dt,Et,yt.width,yt.height)}for(let yt=0,at=Gt.length;yt<at;yt++)pt=Gt[yt],V?vt&&e.texSubImage2D(o.TEXTURE_2D,yt,0,0,dt,Pt,pt):e.texImage2D(o.TEXTURE_2D,yt,Et,dt,Pt,pt);A.generateMipmaps=!1}else if(V){if(ht){let yt=xe(rt);e.texStorage2D(o.TEXTURE_2D,Dt,Et,yt.width,yt.height)}vt&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,dt,Pt,rt)}else e.texImage2D(o.TEXTURE_2D,0,Et,dt,Pt,rt);g(A)&&m(q),ct.__version=G.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Z(L,A,k){if(A.image.length!==6)return;let q=ft(L,A),J=A.source;e.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+k);let G=n.get(J);if(J.version!==G.__version||q===!0){e.activeTexture(o.TEXTURE0+k);let ct=de.getPrimaries(de.workingColorSpace),it=A.colorSpace===is?null:de.getPrimaries(A.colorSpace),Mt=A.colorSpace===is||ct===it?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let wt=A.isCompressedTexture||A.image[0].isCompressedTexture,rt=A.image[0]&&A.image[0].isDataTexture,dt=[];for(let at=0;at<6;at++)!wt&&!rt?dt[at]=x(A.image[at],!0,i.maxCubemapSize):dt[at]=rt?A.image[at].image:A.image[at],dt[at]=ge(A,dt[at]);let Pt=dt[0],Et=s.convert(A.format,A.colorSpace),pt=s.convert(A.type),Gt=M(A.internalFormat,Et,pt,A.colorSpace),V=A.isVideoTexture!==!0,ht=G.__version===void 0||q===!0,vt=J.dataReady,Dt=w(A,Pt);$(o.TEXTURE_CUBE_MAP,A);let yt;if(wt){V&&ht&&e.texStorage2D(o.TEXTURE_CUBE_MAP,Dt,Gt,Pt.width,Pt.height);for(let at=0;at<6;at++){yt=dt[at].mipmaps;for(let Vt=0;Vt<yt.length;Vt++){let ie=yt[Vt];A.format!==kn?Et!==null?V?vt&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+at,Vt,0,0,ie.width,ie.height,Et,ie.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+at,Vt,Gt,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?vt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+at,Vt,0,0,ie.width,ie.height,Et,pt,ie.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+at,Vt,Gt,ie.width,ie.height,0,Et,pt,ie.data)}}}else{if(yt=A.mipmaps,V&&ht){yt.length>0&&Dt++;let at=xe(dt[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,Dt,Gt,at.width,at.height)}for(let at=0;at<6;at++)if(rt){V?vt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,dt[at].width,dt[at].height,Et,pt,dt[at].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Gt,dt[at].width,dt[at].height,0,Et,pt,dt[at].data);for(let Vt=0;Vt<yt.length;Vt++){let Fe=yt[Vt].image[at].image;V?vt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+at,Vt+1,0,0,Fe.width,Fe.height,Et,pt,Fe.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+at,Vt+1,Gt,Fe.width,Fe.height,0,Et,pt,Fe.data)}}else{V?vt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Et,pt,dt[at]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Gt,Et,pt,dt[at]);for(let Vt=0;Vt<yt.length;Vt++){let ie=yt[Vt];V?vt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+at,Vt+1,0,0,Et,pt,ie.image[at]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+at,Vt+1,Gt,Et,pt,ie.image[at])}}}g(A)&&m(o.TEXTURE_CUBE_MAP),G.__version=J.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ot(L,A,k,q,J,G){let ct=s.convert(k.format,k.colorSpace),it=s.convert(k.type),Mt=M(k.internalFormat,ct,it,k.colorSpace),wt=n.get(A),rt=n.get(k);if(rt.__renderTarget=A,!wt.__hasExternalTextures){let dt=Math.max(1,A.width>>G),Pt=Math.max(1,A.height>>G);J===o.TEXTURE_3D||J===o.TEXTURE_2D_ARRAY?e.texImage3D(J,G,Mt,dt,Pt,A.depth,0,ct,it,null):e.texImage2D(J,G,Mt,dt,Pt,0,ct,it,null)}e.bindFramebuffer(o.FRAMEBUFFER,L),Nt(A)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,q,J,rt.__webglTexture,0,le(A)):(J===o.TEXTURE_2D||J>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,q,J,rt.__webglTexture,G),e.bindFramebuffer(o.FRAMEBUFFER,null)}function xt(L,A,k){if(o.bindRenderbuffer(o.RENDERBUFFER,L),A.depthBuffer){let q=A.depthTexture,J=q&&q.isDepthTexture?q.type:null,G=y(A.stencilBuffer,J),ct=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,it=le(A);Nt(A)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,it,G,A.width,A.height):k?o.renderbufferStorageMultisample(o.RENDERBUFFER,it,G,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,G,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,ct,o.RENDERBUFFER,L)}else{let q=A.textures;for(let J=0;J<q.length;J++){let G=q[J],ct=s.convert(G.format,G.colorSpace),it=s.convert(G.type),Mt=M(G.internalFormat,ct,it,G.colorSpace),wt=le(A);k&&Nt(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,wt,Mt,A.width,A.height):Nt(A)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,wt,Mt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Mt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function mt(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(A.depthTexture);q.__renderTarget=A,(!q.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),B(A.depthTexture,0);let J=q.__webglTexture,G=le(A);if(A.depthTexture.format===Ho)Nt(A)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,J,0,G):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,J,0);else if(A.depthTexture.format===Fs)Nt(A)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,J,0,G):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Wt(L){let A=n.get(L),k=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let q=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),q){let J=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,q.removeEventListener("dispose",J)};q.addEventListener("dispose",J),A.__depthDisposeCallback=J}A.__boundDepthTexture=q}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let q=L.texture.mipmaps;q&&q.length>0?mt(A.__webglFramebuffer[0],L):mt(A.__webglFramebuffer,L)}else if(k){A.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[q]),A.__webglDepthbuffer[q]===void 0)A.__webglDepthbuffer[q]=o.createRenderbuffer(),xt(A.__webglDepthbuffer[q],L,!1);else{let J=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,G=A.__webglDepthbuffer[q];o.bindRenderbuffer(o.RENDERBUFFER,G),o.framebufferRenderbuffer(o.FRAMEBUFFER,J,o.RENDERBUFFER,G)}}else{let q=L.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),xt(A.__webglDepthbuffer,L,!1);else{let J=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,G=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,G),o.framebufferRenderbuffer(o.FRAMEBUFFER,J,o.RENDERBUFFER,G)}}e.bindFramebuffer(o.FRAMEBUFFER,null)}function fe(L,A,k){let q=n.get(L);A!==void 0&&ot(q.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),k!==void 0&&Wt(L)}function z(L){let A=L.texture,k=n.get(L),q=n.get(A);L.addEventListener("dispose",R);let J=L.textures,G=L.isWebGLCubeRenderTarget===!0,ct=J.length>1;if(ct||(q.__webglTexture===void 0&&(q.__webglTexture=o.createTexture()),q.__version=A.version,r.memory.textures++),G){k.__webglFramebuffer=[];for(let it=0;it<6;it++)if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer[it]=[];for(let Mt=0;Mt<A.mipmaps.length;Mt++)k.__webglFramebuffer[it][Mt]=o.createFramebuffer()}else k.__webglFramebuffer[it]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer=[];for(let it=0;it<A.mipmaps.length;it++)k.__webglFramebuffer[it]=o.createFramebuffer()}else k.__webglFramebuffer=o.createFramebuffer();if(ct)for(let it=0,Mt=J.length;it<Mt;it++){let wt=n.get(J[it]);wt.__webglTexture===void 0&&(wt.__webglTexture=o.createTexture(),r.memory.textures++)}if(L.samples>0&&Nt(L)===!1){k.__webglMultisampledFramebuffer=o.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let it=0;it<J.length;it++){let Mt=J[it];k.__webglColorRenderbuffer[it]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,k.__webglColorRenderbuffer[it]);let wt=s.convert(Mt.format,Mt.colorSpace),rt=s.convert(Mt.type),dt=M(Mt.internalFormat,wt,rt,Mt.colorSpace,L.isXRRenderTarget===!0),Pt=le(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,Pt,dt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+it,o.RENDERBUFFER,k.__webglColorRenderbuffer[it])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(k.__webglDepthRenderbuffer=o.createRenderbuffer(),xt(k.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(G){e.bindTexture(o.TEXTURE_CUBE_MAP,q.__webglTexture),$(o.TEXTURE_CUBE_MAP,A);for(let it=0;it<6;it++)if(A.mipmaps&&A.mipmaps.length>0)for(let Mt=0;Mt<A.mipmaps.length;Mt++)ot(k.__webglFramebuffer[it][Mt],L,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt);else ot(k.__webglFramebuffer[it],L,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);g(A)&&m(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ct){for(let it=0,Mt=J.length;it<Mt;it++){let wt=J[it],rt=n.get(wt),dt=o.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(dt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(dt,rt.__webglTexture),$(dt,wt),ot(k.__webglFramebuffer,L,wt,o.COLOR_ATTACHMENT0+it,dt,0),g(wt)&&m(dt)}e.unbindTexture()}else{let it=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(it=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(it,q.__webglTexture),$(it,A),A.mipmaps&&A.mipmaps.length>0)for(let Mt=0;Mt<A.mipmaps.length;Mt++)ot(k.__webglFramebuffer[Mt],L,A,o.COLOR_ATTACHMENT0,it,Mt);else ot(k.__webglFramebuffer,L,A,o.COLOR_ATTACHMENT0,it,0);g(A)&&m(it),e.unbindTexture()}L.depthBuffer&&Wt(L)}function ae(L){let A=L.textures;for(let k=0,q=A.length;k<q;k++){let J=A[k];if(g(J)){let G=v(L),ct=n.get(J).__webglTexture;e.bindTexture(G,ct),m(G),e.unbindTexture()}}}let Ht=[],Ot=[];function Tt(L){if(L.samples>0){if(Nt(L)===!1){let A=L.textures,k=L.width,q=L.height,J=o.COLOR_BUFFER_BIT,G=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ct=n.get(L),it=A.length>1;if(it)for(let wt=0;wt<A.length;wt++)e.bindFramebuffer(o.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,ct.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer);let Mt=L.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(o.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(o.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let wt=0;wt<A.length;wt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(J|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(J|=o.STENCIL_BUFFER_BIT)),it){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,ct.__webglColorRenderbuffer[wt]);let rt=n.get(A[wt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,rt,0)}o.blitFramebuffer(0,0,k,q,0,0,k,q,J,o.NEAREST),l===!0&&(Ht.length=0,Ot.length=0,Ht.push(o.COLOR_ATTACHMENT0+wt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ht.push(G),Ot.push(G),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Ot)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),it)for(let wt=0;wt<A.length;wt++){e.bindFramebuffer(o.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.RENDERBUFFER,ct.__webglColorRenderbuffer[wt]);let rt=n.get(A[wt]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,ct.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.TEXTURE_2D,rt,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let A=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function le(L){return Math.min(i.maxSamples,L.samples)}function Nt(L){let A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function jt(L){let A=r.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function ge(L,A){let k=L.colorSpace,q=L.format,J=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||k!==no&&k!==is&&(de.getTransfer(k)===Me?(q!==kn||J!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),A}function xe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=B,this.setTexture2DArray=T,this.setTexture3D=j,this.setTextureCube=O,this.rebindTextures=fe,this.setupRenderTarget=z,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Nt}function y1(o,t){function e(n,i=is){let s,r=de.getTransfer(i);if(n===Jn)return o.UNSIGNED_BYTE;if(n===tc)return o.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return o.UNSIGNED_SHORT_5_5_5_1;if(n===Pu)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===Iu)return o.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ru)return o.BYTE;if(n===Cu)return o.SHORT;if(n===jo)return o.UNSIGNED_SHORT;if(n===$l)return o.INT;if(n===Ls)return o.UNSIGNED_INT;if(n===wi)return o.FLOAT;if(n===sn)return o.HALF_FLOAT;if(n===Nu)return o.ALPHA;if(n===Lu)return o.RGB;if(n===kn)return o.RGBA;if(n===Ho)return o.DEPTH_COMPONENT;if(n===Fs)return o.DEPTH_STENCIL;if(n===nc)return o.RED;if(n===ic)return o.RED_INTEGER;if(n===Du)return o.RG;if(n===sc)return o.RG_INTEGER;if(n===oc)return o.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===oa)if(r===Me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===na)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===na)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===ac||n===lc||n===cc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===rc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ac)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hc||n===uc||n===dc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===hc||n===uc)return r===Me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===dc)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fc||n===pc||n===mc||n===gc||n===xc||n===vc||n===yc||n===Mc||n===bc||n===_c||n===wc||n===Sc||n===Ec||n===Tc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===fc)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mc)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gc)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xc)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yc)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mc)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bc)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wc)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ec)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ac||n===Rc||n===Cc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ac)return r===Me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Ic||n===Nc||n===Lc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Pc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ic)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:e}}var M1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b1=`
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

}`,ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Br(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new we({vertexShader:M1,fragmentShader:b1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new tt(new Ae(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nd=class extends $i{constructor(t,e){super();let n=this,i=null,s=1,r=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new ed,m={},v=e.getContextAttributes(),M=null,y=null,w=[],S=[],R=new _t,P=null,b=new an;b.viewport=new Te;let _=new an;_.viewport=new Te;let I=[b,_],F=new Ll,N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Z=w[W];return Z===void 0&&(Z=new qo,w[W]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(W){let Z=w[W];return Z===void 0&&(Z=new qo,w[W]=Z),Z.getGripSpace()},this.getHand=function(W){let Z=w[W];return Z===void 0&&(Z=new qo,w[W]=Z),Z.getHandSpace()};function B(W){let Z=S.indexOf(W.inputSource);if(Z===-1)return;let ot=w[Z];ot!==void 0&&(ot.update(W.inputSource,W.frame,c||r),ot.dispatchEvent({type:W.type,data:W.inputSource}))}function T(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",T),i.removeEventListener("inputsourceschange",j);for(let W=0;W<w.length;W++){let Z=S[W];Z!==null&&(S[W]=null,w[W].disconnect(Z))}N=null,U=null,g.reset();for(let W in m)delete m[W];t.setRenderTarget(M),f=null,u=null,d=null,i=null,y=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",T),i.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,xt=null,mt=null;v.depth&&(mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=v.stencil?Fs:Ho,xt=v.stencil?Ds:Ls);let Wt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Wt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Ge(u.textureWidth,u.textureHeight,{format:kn,type:Jn,depthTexture:new so(u.textureWidth,u.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ot={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,ot),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ge(f.framebufferWidth,f.framebufferHeight,{format:kn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),Qt.setContext(i),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(W){for(let Z=0;Z<W.removed.length;Z++){let ot=W.removed[Z],xt=S.indexOf(ot);xt>=0&&(S[xt]=null,w[xt].disconnect(ot))}for(let Z=0;Z<W.added.length;Z++){let ot=W.added[Z],xt=S.indexOf(ot);if(xt===-1){for(let Wt=0;Wt<w.length;Wt++)if(Wt>=S.length){S.push(ot),xt=Wt;break}else if(S[Wt]===null){S[Wt]=ot,xt=Wt;break}if(xt===-1)break}let mt=w[xt];mt&&mt.connect(ot)}}let O=new D,X=new D;function st(W,Z,ot){O.setFromMatrixPosition(Z.matrixWorld),X.setFromMatrixPosition(ot.matrixWorld);let xt=O.distanceTo(X),mt=Z.projectionMatrix.elements,Wt=ot.projectionMatrix.elements,fe=mt[14]/(mt[10]-1),z=mt[14]/(mt[10]+1),ae=(mt[9]+1)/mt[5],Ht=(mt[9]-1)/mt[5],Ot=(mt[8]-1)/mt[0],Tt=(Wt[8]+1)/Wt[0],le=fe*Ot,Nt=fe*Tt,jt=xt/(-Ot+Tt),ge=jt*-Ot;if(Z.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ge),W.translateZ(jt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),mt[10]===-1)W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let xe=fe+jt,L=z+jt,A=le-ge,k=Nt+(xt-ge),q=ae*z/L*xe,J=Ht*z/L*xe;W.projectionMatrix.makePerspective(A,k,q,J,xe,L),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function lt(W,Z){Z===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Z.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let Z=W.near,ot=W.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(ot=g.depthFar)),F.near=_.near=b.near=Z,F.far=_.far=b.far=ot,(N!==F.near||U!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),N=F.near,U=F.far),F.layers.mask=W.layers.mask|6,b.layers.mask=F.layers.mask&3,_.layers.mask=F.layers.mask&5;let xt=W.parent,mt=F.cameras;lt(F,xt);for(let Wt=0;Wt<mt.length;Wt++)lt(mt[Wt],xt);mt.length===2?st(F,b,_):F.projectionMatrix.copy(b.projectionMatrix),$(W,F,xt)};function $(W,Z,ot){ot===null?W.matrix.copy(Z.matrixWorld):(W.matrix.copy(ot.matrixWorld),W.matrix.invert(),W.matrix.multiply(Z.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Rr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(W){return m[W]};let ft=null;function zt(W,Z){if(h=Z.getViewerPose(c||r),p=Z,h!==null){let ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let xt=!1;ot.length!==F.cameras.length&&(F.cameras.length=0,xt=!0);for(let z=0;z<ot.length;z++){let ae=ot[z],Ht=null;if(f!==null)Ht=f.getViewport(ae);else{let Tt=d.getViewSubImage(u,ae);Ht=Tt.viewport,z===0&&(t.setRenderTargetTextures(y,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(y))}let Ot=I[z];Ot===void 0&&(Ot=new an,Ot.layers.enable(z),Ot.viewport=new Te,I[z]=Ot),Ot.matrix.fromArray(ae.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(ae.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),z===0&&(F.matrix.copy(Ot.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),xt===!0&&F.cameras.push(Ot)}let mt=i.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let z=d.getDepthInformation(ot[0]);z&&z.isValid&&z.texture&&g.init(z,i.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let z=0;z<ot.length;z++){let ae=ot[z].camera;if(ae){let Ht=m[ae];Ht||(Ht=new Br,m[ae]=Ht);let Ot=d.getCameraImage(ae);Ht.sourceTexture=Ot}}}}for(let ot=0;ot<w.length;ot++){let xt=S[ot],mt=w[ot];xt!==null&&mt!==void 0&&mt.update(xt,Z,c||r)}ft&&ft(W,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),p=null}let Qt=new Fp;Qt.setAnimationLoop(zt),this.setAnimationLoop=function(W){ft=W},this.dispose=function(){}}},mo=new cn,_1=new he;function w1(o,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Uu(o)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,v,M,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),d(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===yn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===yn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),M=v.envMap,y=v.envMapRotation;M&&(g.envMap.value=M,mo.copy(y),mo.x*=-1,mo.y*=-1,mo.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(mo.y*=-1,mo.z*=-1),g.envMapRotation.value.setFromMatrix4(_1.makeRotationFromEuler(mo)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function S1(o,t,e,n){let i={},s={},r=[],a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){let y=M.program;n.uniformBlockBinding(v,y)}function c(v,M){let y=i[v.id];y===void 0&&(p(v),y=h(v),i[v.id]=y,v.addEventListener("dispose",g));let w=M.program;n.updateUBOMapping(v,w);let S=t.render.frame;s[v.id]!==S&&(u(v),s[v.id]=S)}function h(v){let M=d();v.__bindingPointIndex=M;let y=o.createBuffer(),w=v.__size,S=v.usage;return o.bindBuffer(o.UNIFORM_BUFFER,y),o.bufferData(o.UNIFORM_BUFFER,w,S),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,M,y),y}function d(){for(let v=0;v<a;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let M=i[v.id],y=v.uniforms,w=v.__cache;o.bindBuffer(o.UNIFORM_BUFFER,M);for(let S=0,R=y.length;S<R;S++){let P=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,_=P.length;b<_;b++){let I=P[b];if(f(I,S,b,w)===!0){let F=I.__offset,N=Array.isArray(I.value)?I.value:[I.value],U=0;for(let B=0;B<N.length;B++){let T=N[B],j=x(T);typeof T=="number"||typeof T=="boolean"?(I.__data[0]=T,o.bufferSubData(o.UNIFORM_BUFFER,F+U,I.__data)):T.isMatrix3?(I.__data[0]=T.elements[0],I.__data[1]=T.elements[1],I.__data[2]=T.elements[2],I.__data[3]=0,I.__data[4]=T.elements[3],I.__data[5]=T.elements[4],I.__data[6]=T.elements[5],I.__data[7]=0,I.__data[8]=T.elements[6],I.__data[9]=T.elements[7],I.__data[10]=T.elements[8],I.__data[11]=0):(T.toArray(I.__data,U),U+=j.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,F,I.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(v,M,y,w){let S=v.value,R=M+"_"+y;if(w[R]===void 0)return typeof S=="number"||typeof S=="boolean"?w[R]=S:w[R]=S.clone(),!0;{let P=w[R];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return w[R]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function p(v){let M=v.uniforms,y=0,w=16;for(let R=0,P=M.length;R<P;R++){let b=Array.isArray(M[R])?M[R]:[M[R]];for(let _=0,I=b.length;_<I;_++){let F=b[_],N=Array.isArray(F.value)?F.value:[F.value];for(let U=0,B=N.length;U<B;U++){let T=N[U],j=x(T),O=y%w,X=O%j.boundary,st=O+X;y+=X,st!==0&&w-st<j.storage&&(y+=w-st),F.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=j.storage}}}let S=y%w;return S>0&&(y+=w-S),v.__size=y,v.__cache={},this}function x(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function g(v){let M=v.target;M.removeEventListener("dispose",g);let y=r.indexOf(M.__bindingPointIndex);r.splice(y,1),o.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function m(){for(let v in i)o.deleteBuffer(i[v]);r=[],i={},s={}}return{bind:l,update:c,dispose:m}}var zc=class{constructor(t={}){let{canvas:e=lp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=Ie;let S=0,R=0,P=null,b=-1,_=null,I=new Te,F=new Te,N=null,U=new At(0),B=0,T=e.width,j=e.height,O=1,X=null,st=null,lt=new Te(0,0,T,j),$=new Te(0,0,T,j),ft=!1,zt=new Xo,Qt=!1,W=!1,Z=new he,ot=new D,xt=new Te,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function fe(){return P===null?O:1}let z=n;function ae(C,Y){return e.getContext(C,Y)}try{let C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),z===null){let Y="webgl2";if(z=ae(Y,C),z===null)throw ae(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ht,Ot,Tt,le,Nt,jt,ge,xe,L,A,k,q,J,G,ct,it,Mt,wt,rt,dt,Pt,Et,pt,Gt;function V(){Ht=new Vv(z),Ht.init(),Et=new y1(z,Ht),Ot=new Fv(z,Ht,t,Et),Tt=new x1(z,Ht),Ot.reversedDepthBuffer&&u&&Tt.buffers.depth.setReversed(!0),le=new qv(z),Nt=new s1,jt=new v1(z,Ht,Tt,Nt,Ot,Et,le),ge=new zv(y),xe=new Hv(y),L=new Jm(z),pt=new Lv(z,L),A=new Gv(z,L,le,pt),k=new Yv(z,A,L,le),rt=new Xv(z,Ot,jt),it=new Bv(Nt),q=new i1(y,ge,xe,Ht,Ot,pt,it),J=new w1(y,Nt),G=new r1,ct=new d1(Ht),wt=new Nv(y,ge,xe,Tt,k,f,l),Mt=new m1(y,k,Ot),Gt=new S1(z,le,Ot,Tt),dt=new Dv(z,Ht,le),Pt=new Wv(z,Ht,le),le.programs=q.programs,y.capabilities=Ot,y.extensions=Ht,y.properties=Nt,y.renderLists=G,y.shadowMap=Mt,y.state=Tt,y.info=le}V();let ht=new nd(y,z);this.xr=ht,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let C=Ht.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ht.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(C){C!==void 0&&(O=C,this.setSize(T,j,!1))},this.getSize=function(C){return C.set(T,j)},this.setSize=function(C,Y,et=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=C,j=Y,e.width=Math.floor(C*O),e.height=Math.floor(Y*O),et===!0&&(e.style.width=C+"px",e.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(T*O,j*O).floor()},this.setDrawingBufferSize=function(C,Y,et){T=C,j=Y,O=et,e.width=Math.floor(C*et),e.height=Math.floor(Y*et),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(lt)},this.setViewport=function(C,Y,et,nt){C.isVector4?lt.set(C.x,C.y,C.z,C.w):lt.set(C,Y,et,nt),Tt.viewport(I.copy(lt).multiplyScalar(O).round())},this.getScissor=function(C){return C.copy($)},this.setScissor=function(C,Y,et,nt){C.isVector4?$.set(C.x,C.y,C.z,C.w):$.set(C,Y,et,nt),Tt.scissor(F.copy($).multiplyScalar(O).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(C){Tt.setScissorTest(ft=C)},this.setOpaqueSort=function(C){X=C},this.setTransparentSort=function(C){st=C},this.getClearColor=function(C){return C.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,et=!0){let nt=0;if(C){let K=!1;if(P!==null){let bt=P.texture.format;K=bt===oc||bt===sc||bt===ic}if(K){let bt=P.texture.type,It=bt===Jn||bt===Ls||bt===jo||bt===Ds||bt===tc||bt===ec,kt=wt.getClearColor(),Bt=wt.getClearAlpha(),Zt=kt.r,$t=kt.g,Xt=kt.b;It?(p[0]=Zt,p[1]=$t,p[2]=Xt,p[3]=Bt,z.clearBufferuiv(z.COLOR,0,p)):(x[0]=Zt,x[1]=$t,x[2]=Xt,x[3]=Bt,z.clearBufferiv(z.COLOR,0,x))}else nt|=z.COLOR_BUFFER_BIT}Y&&(nt|=z.DEPTH_BUFFER_BIT),et&&(nt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),wt.dispose(),G.dispose(),ct.dispose(),Nt.dispose(),ge.dispose(),xe.dispose(),k.dispose(),pt.dispose(),Gt.dispose(),q.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Ci),ht.removeEventListener("sessionend",ef),Ys.stop()};function vt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let C=le.autoReset,Y=Mt.enabled,et=Mt.autoUpdate,nt=Mt.needsUpdate,K=Mt.type;V(),le.autoReset=C,Mt.enabled=Y,Mt.autoUpdate=et,Mt.needsUpdate=nt,Mt.type=K}function yt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function at(C){let Y=C.target;Y.removeEventListener("dispose",at),Vt(Y)}function Vt(C){ie(C),Nt.remove(C)}function ie(C){let Y=Nt.get(C).programs;Y!==void 0&&(Y.forEach(function(et){q.releaseProgram(et)}),C.isShaderMaterial&&q.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,et,nt,K,bt){Y===null&&(Y=mt);let It=K.isMesh&&K.matrixWorld.determinant()<0,kt=Q0(C,Y,et,nt,K);Tt.setMaterial(nt,It);let Bt=et.index,Zt=1;if(nt.wireframe===!0){if(Bt=A.getWireframeAttribute(et),Bt===void 0)return;Zt=2}let $t=et.drawRange,Xt=et.attributes.position,ue=$t.start*Zt,Pe=($t.start+$t.count)*Zt;bt!==null&&(ue=Math.max(ue,bt.start*Zt),Pe=Math.min(Pe,(bt.start+bt.count)*Zt)),Bt!==null?(ue=Math.max(ue,0),Pe=Math.min(Pe,Bt.count)):Xt!=null&&(ue=Math.max(ue,0),Pe=Math.min(Pe,Xt.count));let Ke=Pe-ue;if(Ke<0||Ke===1/0)return;pt.setup(K,nt,kt,et,Bt);let Be,De=dt;if(Bt!==null&&(Be=L.get(Bt),De=Pt,De.setIndex(Be)),K.isMesh)nt.wireframe===!0?(Tt.setLineWidth(nt.wireframeLinewidth*fe()),De.setMode(z.LINES)):De.setMode(z.TRIANGLES);else if(K.isLine){let Yt=nt.linewidth;Yt===void 0&&(Yt=1),Tt.setLineWidth(Yt*fe()),K.isLineSegments?De.setMode(z.LINES):K.isLineLoop?De.setMode(z.LINE_LOOP):De.setMode(z.LINE_STRIP)}else K.isPoints?De.setMode(z.POINTS):K.isSprite&&De.setMode(z.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Vo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))De.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Yt=K._multiDrawStarts,qe=K._multiDrawCounts,ve=K._multiDrawCount,Wn=Bt?L.get(Bt).bytesPerElement:1,To=Nt.get(nt).currentProgram.getUniforms();for(let qn=0;qn<ve;qn++)To.setValue(z,"_gl_DrawID",qn),De.render(Yt[qn]/Wn,qe[qn])}else if(K.isInstancedMesh)De.renderInstances(ue,Ke,K.count);else if(et.isInstancedBufferGeometry){let Yt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,qe=Math.min(et.instanceCount,Yt);De.renderInstances(ue,Ke,qe)}else De.render(ue,Ke)};function Fe(C,Y,et){C.transparent===!0&&C.side===Oe&&C.forceSinglePass===!1?(C.side=yn,C.needsUpdate=!0,za(C,Y,et),C.side=Qi,C.needsUpdate=!0,za(C,Y,et),C.side=Oe):za(C,Y,et)}this.compile=function(C,Y,et=null){et===null&&(et=C),m=ct.get(et),m.init(Y),M.push(m),et.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),C!==et&&C.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),m.setupLights();let nt=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let bt=K.material;if(bt)if(Array.isArray(bt))for(let It=0;It<bt.length;It++){let kt=bt[It];Fe(kt,et,K),nt.add(kt)}else Fe(bt,et,K),nt.add(bt)}),m=M.pop(),nt},this.compileAsync=function(C,Y,et=null){let nt=this.compile(C,Y,et);return new Promise(K=>{function bt(){if(nt.forEach(function(It){Nt.get(It).currentProgram.isReady()&&nt.delete(It)}),nt.size===0){K(C);return}setTimeout(bt,10)}Ht.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let _e=null;function qi(C){_e&&_e(C)}function Ci(){Ys.stop()}function ef(){Ys.start()}let Ys=new Fp;Ys.setAnimationLoop(qi),typeof self<"u"&&Ys.setContext(self),this.setAnimationLoop=function(C){_e=C,ht.setAnimationLoop(C),C===null?Ys.stop():Ys.start()},ht.addEventListener("sessionstart",Ci),ht.addEventListener("sessionend",ef),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(Y),Y=ht.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,Y,P),m=ct.get(C,M.length),m.init(Y),M.push(m),Z.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),zt.setFromProjectionMatrix(Z,_i,Y.reversedDepth),W=this.localClippingEnabled,Qt=it.init(this.clippingPlanes,W),g=G.get(C,v.length),g.init(),v.push(g),ht.enabled===!0&&ht.isPresenting===!0){let bt=y.xr.getDepthSensingMesh();bt!==null&&zh(bt,Y,-1/0,y.sortObjects)}zh(C,Y,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(X,st),Wt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Wt&&wt.addToRenderList(g,C),this.info.render.frame++,Qt===!0&&it.beginShadows();let et=m.state.shadowsArray;Mt.render(et,C,Y),Qt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let nt=g.opaque,K=g.transmissive;if(m.setupLights(),Y.isArrayCamera){let bt=Y.cameras;if(K.length>0)for(let It=0,kt=bt.length;It<kt;It++){let Bt=bt[It];sf(nt,K,C,Bt)}Wt&&wt.render(C);for(let It=0,kt=bt.length;It<kt;It++){let Bt=bt[It];nf(g,C,Bt,Bt.viewport)}}else K.length>0&&sf(nt,K,C,Y),Wt&&wt.render(C),nf(g,C,Y);P!==null&&R===0&&(jt.updateMultisampleRenderTarget(P),jt.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(y,C,Y),pt.resetDefaultState(),b=-1,_=null,M.pop(),M.length>0?(m=M[M.length-1],Qt===!0&&it.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function zh(C,Y,et,nt){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)et=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||zt.intersectsSprite(C)){nt&&xt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Z);let It=k.update(C),kt=C.material;kt.visible&&g.push(C,It,kt,et,xt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||zt.intersectsObject(C))){let It=k.update(C),kt=C.material;if(nt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),xt.copy(C.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),xt.copy(It.boundingSphere.center)),xt.applyMatrix4(C.matrixWorld).applyMatrix4(Z)),Array.isArray(kt)){let Bt=It.groups;for(let Zt=0,$t=Bt.length;Zt<$t;Zt++){let Xt=Bt[Zt],ue=kt[Xt.materialIndex];ue&&ue.visible&&g.push(C,It,ue,et,xt.z,Xt)}}else kt.visible&&g.push(C,It,kt,et,xt.z,null)}}let bt=C.children;for(let It=0,kt=bt.length;It<kt;It++)zh(bt[It],Y,et,nt)}function nf(C,Y,et,nt){let K=C.opaque,bt=C.transmissive,It=C.transparent;m.setupLightsView(et),Qt===!0&&it.setGlobalState(y.clippingPlanes,et),nt&&Tt.viewport(I.copy(nt)),K.length>0&&Ba(K,Y,et),bt.length>0&&Ba(bt,Y,et),It.length>0&&Ba(It,Y,et),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function sf(C,Y,et,nt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[nt.id]===void 0&&(m.state.transmissionRenderTarget[nt.id]=new Ge(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?sn:Jn,minFilter:Li,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));let bt=m.state.transmissionRenderTarget[nt.id],It=nt.viewport||I;bt.setSize(It.z*y.transmissionResolutionScale,It.w*y.transmissionResolutionScale);let kt=y.getRenderTarget(),Bt=y.getActiveCubeFace(),Zt=y.getActiveMipmapLevel();y.setRenderTarget(bt),y.getClearColor(U),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),y.clear(),Wt&&wt.render(et);let $t=y.toneMapping;y.toneMapping=ns;let Xt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),m.setupLightsView(nt),Qt===!0&&it.setGlobalState(y.clippingPlanes,nt),Ba(C,et,nt),jt.updateMultisampleRenderTarget(bt),jt.updateRenderTargetMipmap(bt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let Pe=0,Ke=Y.length;Pe<Ke;Pe++){let Be=Y[Pe],De=Be.object,Yt=Be.geometry,qe=Be.material,ve=Be.group;if(qe.side===Oe&&De.layers.test(nt.layers)){let Wn=qe.side;qe.side=yn,qe.needsUpdate=!0,of(De,et,nt,Yt,qe,ve),qe.side=Wn,qe.needsUpdate=!0,ue=!0}}ue===!0&&(jt.updateMultisampleRenderTarget(bt),jt.updateRenderTargetMipmap(bt))}y.setRenderTarget(kt,Bt,Zt),y.setClearColor(U,B),Xt!==void 0&&(nt.viewport=Xt),y.toneMapping=$t}function Ba(C,Y,et){let nt=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,bt=C.length;K<bt;K++){let It=C[K],kt=It.object,Bt=It.geometry,Zt=It.group,$t=It.material;$t.allowOverride===!0&&nt!==null&&($t=nt),kt.layers.test(et.layers)&&of(kt,Y,et,Bt,$t,Zt)}}function of(C,Y,et,nt,K,bt){C.onBeforeRender(y,Y,et,nt,K,bt),C.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(y,Y,et,nt,C,bt),K.transparent===!0&&K.side===Oe&&K.forceSinglePass===!1?(K.side=yn,K.needsUpdate=!0,y.renderBufferDirect(et,Y,nt,K,C,bt),K.side=Qi,K.needsUpdate=!0,y.renderBufferDirect(et,Y,nt,K,C,bt),K.side=Oe):y.renderBufferDirect(et,Y,nt,K,C,bt),C.onAfterRender(y,Y,et,nt,K,bt)}function za(C,Y,et){Y.isScene!==!0&&(Y=mt);let nt=Nt.get(C),K=m.state.lights,bt=m.state.shadowsArray,It=K.state.version,kt=q.getParameters(C,K.state,bt,Y,et),Bt=q.getProgramCacheKey(kt),Zt=nt.programs;nt.environment=C.isMeshStandardMaterial?Y.environment:null,nt.fog=Y.fog,nt.envMap=(C.isMeshStandardMaterial?xe:ge).get(C.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,Zt===void 0&&(C.addEventListener("dispose",at),Zt=new Map,nt.programs=Zt);let $t=Zt.get(Bt);if($t!==void 0){if(nt.currentProgram===$t&&nt.lightsStateVersion===It)return af(C,kt),$t}else kt.uniforms=q.getUniforms(C),C.onBeforeCompile(kt,y),$t=q.acquireProgram(kt,Bt),Zt.set(Bt,$t),nt.uniforms=kt.uniforms;let Xt=nt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Xt.clippingPlanes=it.uniform),af(C,kt),nt.needsLights=tm(C),nt.lightsStateVersion=It,nt.needsLights&&(Xt.ambientLightColor.value=K.state.ambient,Xt.lightProbe.value=K.state.probe,Xt.directionalLights.value=K.state.directional,Xt.directionalLightShadows.value=K.state.directionalShadow,Xt.spotLights.value=K.state.spot,Xt.spotLightShadows.value=K.state.spotShadow,Xt.rectAreaLights.value=K.state.rectArea,Xt.ltc_1.value=K.state.rectAreaLTC1,Xt.ltc_2.value=K.state.rectAreaLTC2,Xt.pointLights.value=K.state.point,Xt.pointLightShadows.value=K.state.pointShadow,Xt.hemisphereLights.value=K.state.hemi,Xt.directionalShadowMap.value=K.state.directionalShadowMap,Xt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Xt.spotShadowMap.value=K.state.spotShadowMap,Xt.spotLightMatrix.value=K.state.spotLightMatrix,Xt.spotLightMap.value=K.state.spotLightMap,Xt.pointShadowMap.value=K.state.pointShadowMap,Xt.pointShadowMatrix.value=K.state.pointShadowMatrix),nt.currentProgram=$t,nt.uniformsList=null,$t}function rf(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=Jo.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function af(C,Y){let et=Nt.get(C);et.outputColorSpace=Y.outputColorSpace,et.batching=Y.batching,et.batchingColor=Y.batchingColor,et.instancing=Y.instancing,et.instancingColor=Y.instancingColor,et.instancingMorph=Y.instancingMorph,et.skinning=Y.skinning,et.morphTargets=Y.morphTargets,et.morphNormals=Y.morphNormals,et.morphColors=Y.morphColors,et.morphTargetsCount=Y.morphTargetsCount,et.numClippingPlanes=Y.numClippingPlanes,et.numIntersection=Y.numClipIntersection,et.vertexAlphas=Y.vertexAlphas,et.vertexTangents=Y.vertexTangents,et.toneMapping=Y.toneMapping}function Q0(C,Y,et,nt,K){Y.isScene!==!0&&(Y=mt),jt.resetTextureUnits();let bt=Y.fog,It=nt.isMeshStandardMaterial?Y.environment:null,kt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:no,Bt=(nt.isMeshStandardMaterial?xe:ge).get(nt.envMap||It),Zt=nt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,$t=!!et.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Xt=!!et.morphAttributes.position,ue=!!et.morphAttributes.normal,Pe=!!et.morphAttributes.color,Ke=ns;nt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ke=y.toneMapping);let Be=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,De=Be!==void 0?Be.length:0,Yt=Nt.get(nt),qe=m.state.lights;if(Qt===!0&&(W===!0||C!==_)){let Cn=C===_&&nt.id===b;it.setState(nt,C,Cn)}let ve=!1;nt.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==qe.state.version||Yt.outputColorSpace!==kt||K.isBatchedMesh&&Yt.batching===!1||!K.isBatchedMesh&&Yt.batching===!0||K.isBatchedMesh&&Yt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Yt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Yt.instancing===!1||!K.isInstancedMesh&&Yt.instancing===!0||K.isSkinnedMesh&&Yt.skinning===!1||!K.isSkinnedMesh&&Yt.skinning===!0||K.isInstancedMesh&&Yt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Yt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Yt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Yt.instancingMorph===!1&&K.morphTexture!==null||Yt.envMap!==Bt||nt.fog===!0&&Yt.fog!==bt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==it.numPlanes||Yt.numIntersection!==it.numIntersection)||Yt.vertexAlphas!==Zt||Yt.vertexTangents!==$t||Yt.morphTargets!==Xt||Yt.morphNormals!==ue||Yt.morphColors!==Pe||Yt.toneMapping!==Ke||Yt.morphTargetsCount!==De)&&(ve=!0):(ve=!0,Yt.__version=nt.version);let Wn=Yt.currentProgram;ve===!0&&(Wn=za(nt,Y,K));let To=!1,qn=!1,pr=!1,Xe=Wn.getUniforms(),ri=Yt.uniforms;if(Tt.useProgram(Wn.program)&&(To=!0,qn=!0,pr=!0),nt.id!==b&&(b=nt.id,qn=!0),To||_!==C){Tt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Xe.setValue(z,"projectionMatrix",C.projectionMatrix),Xe.setValue(z,"viewMatrix",C.matrixWorldInverse);let Un=Xe.map.cameraPosition;Un!==void 0&&Un.setValue(z,ot.setFromMatrixPosition(C.matrixWorld)),Ot.logarithmicDepthBuffer&&Xe.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Xe.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),_!==C&&(_=C,qn=!0,pr=!0)}if(K.isSkinnedMesh){Xe.setOptional(z,K,"bindMatrix"),Xe.setOptional(z,K,"bindMatrixInverse");let Cn=K.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Xe.setValue(z,"boneTexture",Cn.boneTexture,jt))}K.isBatchedMesh&&(Xe.setOptional(z,K,"batchingTexture"),Xe.setValue(z,"batchingTexture",K._matricesTexture,jt),Xe.setOptional(z,K,"batchingIdTexture"),Xe.setValue(z,"batchingIdTexture",K._indirectTexture,jt),Xe.setOptional(z,K,"batchingColorTexture"),K._colorsTexture!==null&&Xe.setValue(z,"batchingColorTexture",K._colorsTexture,jt));let ai=et.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&rt.update(K,et,Wn),(qn||Yt.receiveShadow!==K.receiveShadow)&&(Yt.receiveShadow=K.receiveShadow,Xe.setValue(z,"receiveShadow",K.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(ri.envMap.value=Bt,ri.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&Y.environment!==null&&(ri.envMapIntensity.value=Y.environmentIntensity),qn&&(Xe.setValue(z,"toneMappingExposure",y.toneMappingExposure),Yt.needsLights&&$0(ri,pr),bt&&nt.fog===!0&&J.refreshFogUniforms(ri,bt),J.refreshMaterialUniforms(ri,nt,O,j,m.state.transmissionRenderTarget[C.id]),Jo.upload(z,rf(Yt),ri,jt)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Jo.upload(z,rf(Yt),ri,jt),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Xe.setValue(z,"center",K.center),Xe.setValue(z,"modelViewMatrix",K.modelViewMatrix),Xe.setValue(z,"normalMatrix",K.normalMatrix),Xe.setValue(z,"modelMatrix",K.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let Cn=nt.uniformsGroups;for(let Un=0,Uh=Cn.length;Un<Uh;Un++){let js=Cn[Un];Gt.update(js,Wn),Gt.bind(js,Wn)}}return Wn}function $0(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function tm(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,Y,et){let nt=Nt.get(C);nt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),Nt.get(C.texture).__webglTexture=Y,Nt.get(C.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:et,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){let et=Nt.get(C);et.__webglFramebuffer=Y,et.__useDefaultFramebuffer=Y===void 0};let em=z.createFramebuffer();this.setRenderTarget=function(C,Y=0,et=0){P=C,S=Y,R=et;let nt=!0,K=null,bt=!1,It=!1;if(C){let Bt=Nt.get(C);if(Bt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(z.FRAMEBUFFER,null),nt=!1;else if(Bt.__webglFramebuffer===void 0)jt.setupRenderTarget(C);else if(Bt.__hasExternalTextures)jt.rebindTextures(C,Nt.get(C.texture).__webglTexture,Nt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Xt=C.depthTexture;if(Bt.__boundDepthTexture!==Xt){if(Xt!==null&&Nt.has(Xt)&&(C.width!==Xt.image.width||C.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(C)}}let Zt=C.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(It=!0);let $t=Nt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($t[Y])?K=$t[Y][et]:K=$t[Y],bt=!0):C.samples>0&&jt.useMultisampledRTT(C)===!1?K=Nt.get(C).__webglMultisampledFramebuffer:Array.isArray($t)?K=$t[et]:K=$t,I.copy(C.viewport),F.copy(C.scissor),N=C.scissorTest}else I.copy(lt).multiplyScalar(O).floor(),F.copy($).multiplyScalar(O).floor(),N=ft;if(et!==0&&(K=em),Tt.bindFramebuffer(z.FRAMEBUFFER,K)&&nt&&Tt.drawBuffers(C,K),Tt.viewport(I),Tt.scissor(F),Tt.setScissorTest(N),bt){let Bt=Nt.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Bt.__webglTexture,et)}else if(It){let Bt=Y;for(let Zt=0;Zt<C.textures.length;Zt++){let $t=Nt.get(C.textures[Zt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Zt,$t.__webglTexture,et,Bt)}}else if(C!==null&&et!==0){let Bt=Nt.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Bt.__webglTexture,et)}b=-1},this.readRenderTargetPixels=function(C,Y,et,nt,K,bt,It,kt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Nt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(Bt=Bt[It]),Bt){Tt.bindFramebuffer(z.FRAMEBUFFER,Bt);try{let Zt=C.textures[kt],$t=Zt.format,Xt=Zt.type;if(!Ot.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-nt&&et>=0&&et<=C.height-K&&(C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+kt),z.readPixels(Y,et,nt,K,Et.convert($t),Et.convert(Xt),bt))}finally{let Zt=P!==null?Nt.get(P).__webglFramebuffer:null;Tt.bindFramebuffer(z.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(C,Y,et,nt,K,bt,It,kt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Nt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(Bt=Bt[It]),Bt)if(Y>=0&&Y<=C.width-nt&&et>=0&&et<=C.height-K){Tt.bindFramebuffer(z.FRAMEBUFFER,Bt);let Zt=C.textures[kt],$t=Zt.format,Xt=Zt.type;if(!Ot.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ue),z.bufferData(z.PIXEL_PACK_BUFFER,bt.byteLength,z.STREAM_READ),C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+kt),z.readPixels(Y,et,nt,K,Et.convert($t),Et.convert(Xt),0);let Pe=P!==null?Nt.get(P).__webglFramebuffer:null;Tt.bindFramebuffer(z.FRAMEBUFFER,Pe);let Ke=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await cp(z,Ke,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ue),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,bt),z.deleteBuffer(ue),z.deleteSync(Ke),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,et=0){let nt=Math.pow(2,-et),K=Math.floor(C.image.width*nt),bt=Math.floor(C.image.height*nt),It=Y!==null?Y.x:0,kt=Y!==null?Y.y:0;jt.setTexture2D(C,0),z.copyTexSubImage2D(z.TEXTURE_2D,et,0,0,It,kt,K,bt),Tt.unbindTexture()};let nm=z.createFramebuffer(),im=z.createFramebuffer();this.copyTextureToTexture=function(C,Y,et=null,nt=null,K=0,bt=null){bt===null&&(K!==0?(Vo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=K,K=0):bt=0);let It,kt,Bt,Zt,$t,Xt,ue,Pe,Ke,Be=C.isCompressedTexture?C.mipmaps[bt]:C.image;if(et!==null)It=et.max.x-et.min.x,kt=et.max.y-et.min.y,Bt=et.isBox3?et.max.z-et.min.z:1,Zt=et.min.x,$t=et.min.y,Xt=et.isBox3?et.min.z:0;else{let ai=Math.pow(2,-K);It=Math.floor(Be.width*ai),kt=Math.floor(Be.height*ai),C.isDataArrayTexture?Bt=Be.depth:C.isData3DTexture?Bt=Math.floor(Be.depth*ai):Bt=1,Zt=0,$t=0,Xt=0}nt!==null?(ue=nt.x,Pe=nt.y,Ke=nt.z):(ue=0,Pe=0,Ke=0);let De=Et.convert(Y.format),Yt=Et.convert(Y.type),qe;Y.isData3DTexture?(jt.setTexture3D(Y,0),qe=z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(jt.setTexture2DArray(Y,0),qe=z.TEXTURE_2D_ARRAY):(jt.setTexture2D(Y,0),qe=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Y.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Y.unpackAlignment);let ve=z.getParameter(z.UNPACK_ROW_LENGTH),Wn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),To=z.getParameter(z.UNPACK_SKIP_PIXELS),qn=z.getParameter(z.UNPACK_SKIP_ROWS),pr=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Be.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Be.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Zt),z.pixelStorei(z.UNPACK_SKIP_ROWS,$t),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Xt);let Xe=C.isDataArrayTexture||C.isData3DTexture,ri=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){let ai=Nt.get(C),Cn=Nt.get(Y),Un=Nt.get(ai.__renderTarget),Uh=Nt.get(Cn.__renderTarget);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,Un.__webglFramebuffer),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Uh.__webglFramebuffer);for(let js=0;js<Bt;js++)Xe&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nt.get(C).__webglTexture,K,Xt+js),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nt.get(Y).__webglTexture,bt,Ke+js)),z.blitFramebuffer(Zt,$t,It,kt,ue,Pe,It,kt,z.DEPTH_BUFFER_BIT,z.NEAREST);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||Nt.has(C)){let ai=Nt.get(C),Cn=Nt.get(Y);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,nm),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,im);for(let Un=0;Un<Bt;Un++)Xe?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ai.__webglTexture,K,Xt+Un):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ai.__webglTexture,K),ri?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Cn.__webglTexture,bt,Ke+Un):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Cn.__webglTexture,bt),K!==0?z.blitFramebuffer(Zt,$t,It,kt,ue,Pe,It,kt,z.COLOR_BUFFER_BIT,z.NEAREST):ri?z.copyTexSubImage3D(qe,bt,ue,Pe,Ke+Un,Zt,$t,It,kt):z.copyTexSubImage2D(qe,bt,ue,Pe,Zt,$t,It,kt);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ri?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(qe,bt,ue,Pe,Ke,It,kt,Bt,De,Yt,Be.data):Y.isCompressedArrayTexture?z.compressedTexSubImage3D(qe,bt,ue,Pe,Ke,It,kt,Bt,De,Be.data):z.texSubImage3D(qe,bt,ue,Pe,Ke,It,kt,Bt,De,Yt,Be):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,bt,ue,Pe,It,kt,De,Yt,Be.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,bt,ue,Pe,Be.width,Be.height,De,Be.data):z.texSubImage2D(z.TEXTURE_2D,bt,ue,Pe,It,kt,De,Yt,Be);z.pixelStorei(z.UNPACK_ROW_LENGTH,ve),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Wn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,To),z.pixelStorei(z.UNPACK_SKIP_ROWS,qn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,pr),bt===0&&Y.generateMipmaps&&z.generateMipmap(qe),Tt.unbindTexture()},this.initRenderTarget=function(C){Nt.get(C).__webglFramebuffer===void 0&&jt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?jt.setTextureCube(C,0):C.isData3DTexture?jt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?jt.setTexture2DArray(C,0):jt.setTexture2D(C,0),Tt.unbindTexture()},this.resetState=function(){S=0,R=0,P=null,Tt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var zs=class o{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new E);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new E);let n=this.elements,i=t.x,s=t.y,r=t.z;return e.x=n[0]*i+n[1]*s+n[2]*r,e.y=n[3]*i+n[4]*s+n[5]*r,e.z=n[6]*i+n[7]*s+n[8]*r,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new o);let n=this.elements,i=t.elements,s=e.elements,r=n[0],a=n[1],l=n[2],c=n[3],h=n[4],d=n[5],u=n[6],f=n[7],p=n[8],x=i[0],g=i[1],m=i[2],v=i[3],M=i[4],y=i[5],w=i[6],S=i[7],R=i[8];return s[0]=r*x+a*v+l*w,s[1]=r*g+a*M+l*S,s[2]=r*m+a*y+l*R,s[3]=c*x+h*v+d*w,s[4]=c*g+h*M+d*S,s[5]=c*m+h*y+d*R,s[6]=u*x+f*v+p*w,s[7]=u*g+f*M+p*S,s[8]=u*m+f*y+p*R,e}scale(t,e){e===void 0&&(e=new o);let n=this.elements,i=e.elements;for(let s=0;s!==3;s++)i[3*s+0]=t.x*n[3*s+0],i[3*s+1]=t.y*n[3*s+1],i[3*s+2]=t.z*n[3*s+2];return e}solve(t,e){e===void 0&&(e=new E);let n=3,i=4,s=[],r,a;for(r=0;r<n*i;r++)s.push(0);for(r=0;r<3;r++)for(a=0;a<3;a++)s[r+i*a]=this.elements[r+3*a];s[3]=t.x,s[7]=t.y,s[11]=t.z;let l=3,c=l,h,d=4,u;do{if(r=c-l,s[r+i*r]===0){for(a=r+1;a<c;a++)if(s[r+i*a]!==0){h=d;do u=d-h,s[u+i*r]+=s[u+i*a];while(--h);break}}if(s[r+i*r]!==0)for(a=r+1;a<c;a++){let f=s[r+i*a]/s[r+i*r];h=d;do u=d-h,s[u+i*a]=u<=r?0:s[u+i*a]-s[u+i*r]*f;while(--h)}}while(--l);if(e.z=s[2*i+3]/s[2*i+2],e.y=(s[1*i+3]-s[1*i+2]*e.z)/s[1*i+1],e.x=(s[0*i+3]-s[0*i+2]*e.z-s[0*i+1]*e.y)/s[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new o);let e=3,n=6,i=E1,s,r;for(s=0;s<3;s++)for(r=0;r<3;r++)i[s+n*r]=this.elements[s+3*r];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3,l=a,c,h=n,d;do{if(s=l-a,i[s+n*s]===0){for(r=s+1;r<l;r++)if(i[s+n*r]!==0){c=h;do d=h-c,i[d+n*s]+=i[d+n*r];while(--c);break}}if(i[s+n*s]!==0)for(r=s+1;r<l;r++){let u=i[s+n*r]/i[s+n*s];c=h;do d=h-c,i[d+n*r]=d<=s?0:i[d+n*r]-i[d+n*s]*u;while(--c)}}while(--a);s=2;do{r=s-1;do{let u=i[s+n*r]/i[s+n*s];c=n;do d=n-c,i[d+n*r]=i[d+n*r]-i[d+n*s]*u;while(--c)}while(r--)}while(--s);s=2;do{let u=1/i[s+n*s];c=n;do d=n-c,i[d+n*s]=i[d+n*s]*u;while(--c)}while(s--);s=2;do{r=2;do{if(d=i[e+r+n*s],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,r,d)}while(r--)}while(s--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,s=t.w,r=e+e,a=n+n,l=i+i,c=e*r,h=e*a,d=e*l,u=n*a,f=n*l,p=i*l,x=s*r,g=s*a,m=s*l,v=this.elements;return v[0]=1-(u+p),v[1]=h-m,v[2]=d+g,v[3]=h+m,v[4]=1-(c+p),v[5]=f-x,v[6]=d-g,v[7]=f+x,v[8]=1-(c+u),this}transpose(t){t===void 0&&(t=new o);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},E1=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],E=class o{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new o);let n=t.x,i=t.y,s=t.z,r=this.x,a=this.y,l=this.z;return e.x=a*s-l*i,e.y=l*n-r*s,e.z=r*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new o(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new o(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new zs([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new o);let e=this.x,n=this.y,i=this.z,s=Math.sqrt(e*e+n*n+i*i);return s>0?(s=1/s,t.x=e*s,t.y=n*s,t.z=i*s):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z;return Math.sqrt((s-e)*(s-e)+(r-n)*(r-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z;return(s-e)*(s-e)+(r-n)*(r-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new o);let n=this.x,i=this.y,s=this.z;return e.x=t*n,e.y=t*i,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new o),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new o),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new o),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=T1,s=1/n;i.set(this.x*s,this.y*s,this.z*s);let r=A1;Math.abs(i.x)<.9?(r.set(1,0,0),i.cross(r,t)):(r.set(0,1,0),i.cross(r,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,s=this.y,r=this.z;n.x=i+(t.x-i)*e,n.y=s+(t.y-s)*e,n.z=r+(t.z-r)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(kp),kp.almostEquals(t,e)}clone(){return new o(this.x,this.y,this.z)}};E.ZERO=new E(0,0,0);E.UNIT_X=new E(1,0,0);E.UNIT_Y=new E(0,1,0);E.UNIT_Z=new E(0,0,1);var T1=new E,A1=new E,kp=new E,Qn=class o{constructor(t){t===void 0&&(t={}),this.lowerBound=new E,this.upperBound=new E,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let s=this.lowerBound,r=this.upperBound,a=n;s.copy(t[0]),a&&a.vmult(s,s),r.copy(s);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,Hp),c=Hp),c.x>r.x&&(r.x=c.x),c.x<s.x&&(s.x=c.x),c.y>r.y&&(r.y=c.y),c.y<s.y&&(s.y=c.y),c.z>r.z&&(r.z=c.z),c.z<s.z&&(s.z=c.z)}return e&&(e.vadd(s,s),e.vadd(r,r)),i&&(s.x-=i,s.y-=i,s.z-=i,r.x+=i,r.y+=i,r.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new o().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound,r=i.x<=n.x&&n.x<=s.x||e.x<=s.x&&s.x<=n.x,a=i.y<=n.y&&n.y<=s.y||e.y<=s.y&&s.y<=n.y,l=i.z<=n.z&&n.z<=s.z||e.z<=s.z&&s.z<=n.z;return r&&a&&l}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound;return e.x<=i.x&&n.x>=s.x&&e.y<=i.y&&n.y>=s.y&&e.z<=i.z&&n.z>=s.z}getCorners(t,e,n,i,s,r,a,l){let c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),s.set(h.x,c.y,h.z),r.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){let n=Vp,i=n[0],s=n[1],r=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,s,r,a,l,c,h,d);for(let u=0;u!==8;u++){let f=n[u];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=Vp,i=n[0],s=n[1],r=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,s,r,a,l,c,h,d);for(let u=0;u!==8;u++){let f=n[u];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,s=1/e.y,r=1/e.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*s,h=(this.upperBound.y-n.y)*s,d=(this.lowerBound.z-n.z)*r,u=(this.upperBound.z-n.z)*r,f=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(d,u)),p=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(d,u));return!(p<0||f>p)}},Hp=new E,Vp=[new E,new E,new E,new E,new E,new E,new E,new E],Wc=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:s}=e;if(s>i){let r=s;s=i,i=r}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},qc=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,t)}return this}},In=class o{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new E),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=R1,i=C1;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new o);let n=this.x,i=this.y,s=this.z,r=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+r*a+i*c-s*l,e.y=i*h+r*l+s*a-n*c,e.z=s*h+r*c+n*l-i*a,e.w=r*h-n*a-i*l-s*c,e}inverse(t){t===void 0&&(t=new o);let e=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(t);let r=1/(e*e+n*n+i*i+s*s);return t.x*=r,t.y*=r,t.z*=r,t.w*=r,t}conjugate(t){return t===void 0&&(t=new o),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new E);let n=t.x,i=t.y,s=t.z,r=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*s-l*i,d=c*i+l*n-r*s,u=c*s+r*i-a*n,f=-r*n-a*i-l*s;return e.x=h*c+f*-r+d*-l-u*-a,e.y=d*c+f*-a+u*-r-h*-l,e.z=u*c+f*-l+h*-a-d*-r,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,s,r=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":let h=r*a+l*c;if(h>.499&&(n=2*Math.atan2(r,c),i=Math.PI/2,s=0),h<-.499&&(n=-2*Math.atan2(r,c),i=-Math.PI/2,s=0),n===void 0){let d=r*r,u=a*a,f=l*l;n=Math.atan2(2*a*c-2*r*l,1-2*u-2*f),i=Math.asin(2*h),s=Math.atan2(2*r*c-2*a*l,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=s}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let s=Math.cos(t/2),r=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*r*a+s*c*h,this.y=s*c*a-l*r*h,this.z=s*r*h+l*c*a,this.w=s*r*a-l*c*h):i==="YXZ"?(this.x=l*r*a+s*c*h,this.y=s*c*a-l*r*h,this.z=s*r*h-l*c*a,this.w=s*r*a+l*c*h):i==="ZXY"?(this.x=l*r*a-s*c*h,this.y=s*c*a+l*r*h,this.z=s*r*h+l*c*a,this.w=s*r*a-l*c*h):i==="ZYX"?(this.x=l*r*a-s*c*h,this.y=s*c*a+l*r*h,this.z=s*r*h-l*c*a,this.w=s*r*a+l*c*h):i==="YZX"?(this.x=l*r*a+s*c*h,this.y=s*c*a+l*r*h,this.z=s*r*h-l*c*a,this.w=s*r*a-l*c*h):i==="XZY"&&(this.x=l*r*a-s*c*h,this.y=s*c*a-l*r*h,this.z=s*r*h+l*c*a,this.w=s*r*a+l*c*h),this}clone(){return new o(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new o);let i=this.x,s=this.y,r=this.z,a=this.w,l=t.x,c=t.y,h=t.z,d=t.w,u,f,p,x,g;return f=i*l+s*c+r*h+a*d,f<0&&(f=-f,l=-l,c=-c,h=-h,d=-d),1-f>1e-6?(u=Math.acos(f),p=Math.sin(u),x=Math.sin((1-e)*u)/p,g=Math.sin(e*u)/p):(x=1-e,g=e),n.x=x*i+g*l,n.y=x*s+g*c,n.z=x*r+g*h,n.w=x*a+g*d,n}integrate(t,e,n,i){i===void 0&&(i=new o);let s=t.x*n.x,r=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,h=this.z,d=this.w,u=e*.5;return i.x+=u*(s*d+r*h-a*c),i.y+=u*(r*d+a*l-s*h),i.z+=u*(a*d+s*c-r*l),i.w+=u*(-s*l-r*c-a*h),i}},R1=new E,C1=new E,P1={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Ft=class o{constructor(t){t===void 0&&(t={}),this.id=o.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Ft.idCounter=0;Ft.types=P1;var Ee=class o{constructor(t){t===void 0&&(t={}),this.position=new E,this.quaternion=new In,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return o.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return o.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new E),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new E),n.vsub(t,i),e.conjugate(Gp),Gp.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new E),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new E),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new E),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},Gp=new In,Xc=class o extends Ft{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:r}=t;super({type:Ft.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),r?this.boundingSphereRadius=r:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new E;for(let s=0;s!==t.length;s++){let r=t[s],a=r.length;for(let l=0;l!==a;l++){let c=(l+1)%a;e[r[l]].vsub(e[r[c]],i),i.normalize();let h=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new E;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],s=this.vertices[n[1]],r=this.vertices[n[2]];o.computeNormal(i,s,r,e)}static computeNormal(t,e,n,i){let s=new E,r=new E;e.vsub(t,r),n.vsub(e,s),s.cross(r,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,s,r,a,l,c){let h=new E,d=-1,u=-Number.MAX_VALUE;for(let p=0;p<n.faces.length;p++){h.copy(n.faceNormals[p]),s.vmult(h,h);let x=h.dot(r);x>u&&(u=x,d=p)}let f=[];for(let p=0;p<n.faces[d].length;p++){let x=n.vertices[n.faces[d][p]],g=new E;g.copy(x),s.vmult(g,g),i.vadd(g,g),f.push(g)}d>=0&&this.clipFaceAgainstHull(r,t,e,f,a,l,c)}findSeparatingAxis(t,e,n,i,s,r,a,l){let c=new E,h=new E,d=new E,u=new E,f=new E,p=new E,x=Number.MAX_VALUE,g=this;if(g.uniqueAxes)for(let m=0;m!==g.uniqueAxes.length;m++){n.vmult(g.uniqueAxes[m],c);let v=g.testSepAxis(c,t,e,n,i,s);if(v===!1)return!1;v<x&&(x=v,r.copy(c))}else{let m=a?a.length:g.faces.length;for(let v=0;v<m;v++){let M=a?a[v]:v;c.copy(g.faceNormals[M]),n.vmult(c,c);let y=g.testSepAxis(c,t,e,n,i,s);if(y===!1)return!1;y<x&&(x=y,r.copy(c))}}if(t.uniqueAxes)for(let m=0;m!==t.uniqueAxes.length;m++){s.vmult(t.uniqueAxes[m],h);let v=g.testSepAxis(h,t,e,n,i,s);if(v===!1)return!1;v<x&&(x=v,r.copy(h))}else{let m=l?l.length:t.faces.length;for(let v=0;v<m;v++){let M=l?l[v]:v;h.copy(t.faceNormals[M]),s.vmult(h,h);let y=g.testSepAxis(h,t,e,n,i,s);if(y===!1)return!1;y<x&&(x=y,r.copy(h))}}for(let m=0;m!==g.uniqueEdges.length;m++){n.vmult(g.uniqueEdges[m],u);for(let v=0;v!==t.uniqueEdges.length;v++)if(s.vmult(t.uniqueEdges[v],f),u.cross(f,p),!p.almostZero()){p.normalize();let M=g.testSepAxis(p,t,e,n,i,s);if(M===!1)return!1;M<x&&(x=M,r.copy(p))}}return i.vsub(e,d),d.dot(r)>0&&r.negate(r),!0}testSepAxis(t,e,n,i,s,r){let a=this;o.project(a,t,n,i,sd),o.project(e,t,s,r,od);let l=sd[0],c=sd[1],h=od[0],d=od[1];if(l<d||h<c)return!1;let u=l-d,f=h-c;return u<f?u:f}calculateLocalInertia(t,e){let n=new E,i=new E;this.computeLocalAABB(i,n);let s=n.x-i.x,r=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*r*2*r+2*a*2*a),e.y=1/12*t*(2*s*2*s+2*a*2*a),e.z=1/12*t*(2*r*2*r+2*s*2*s)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,s,r,a){let l=new E,c=new E,h=new E,d=new E,u=new E,f=new E,p=new E,x=new E,g=this,m=[],v=i,M=m,y=-1,w=Number.MAX_VALUE;for(let _=0;_<g.faces.length;_++){l.copy(g.faceNormals[_]),n.vmult(l,l);let I=l.dot(t);I<w&&(w=I,y=_)}if(y<0)return;let S=g.faces[y];S.connectedFaces=[];for(let _=0;_<g.faces.length;_++)for(let I=0;I<g.faces[_].length;I++)S.indexOf(g.faces[_][I])!==-1&&_!==y&&S.connectedFaces.indexOf(_)===-1&&S.connectedFaces.push(_);let R=S.length;for(let _=0;_<R;_++){let I=g.vertices[S[_]],F=g.vertices[S[(_+1)%R]];I.vsub(F,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),d.copy(this.faceNormals[y]),n.vmult(d,d),e.vadd(d,d),h.cross(d,u),u.negate(u),f.copy(I),n.vmult(f,f),e.vadd(f,f);let N=S.connectedFaces[_];p.copy(this.faceNormals[N]);let U=this.getPlaneConstantOfFace(N);x.copy(p),n.vmult(x,x);let B=U-x.dot(e);for(this.clipFaceAgainstPlane(v,M,x,B);v.length;)v.shift();for(;M.length;)v.push(M.shift())}p.copy(this.faceNormals[y]);let P=this.getPlaneConstantOfFace(y);x.copy(p),n.vmult(x,x);let b=P-x.dot(e);for(let _=0;_<v.length;_++){let I=x.dot(v[_])+b;if(I<=s&&(console.log(`clamped: depth=${I} to minDist=${s}`),I=s),I<=r){let F=v[_];if(I<=1e-6){let N={point:F,normal:x,depth:I};a.push(N)}}}}clipFaceAgainstPlane(t,e,n,i){let s,r,a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];s=n.dot(l)+i;for(let h=0;h<a;h++){if(c=t[h],r=n.dot(c)+i,s<0)if(r<0){let d=new E;d.copy(c),e.push(d)}else{let d=new E;l.lerp(c,s/(s-r),d),e.push(d)}else if(r<0){let d=new E;l.lerp(c,s/(s-r),d),e.push(d),e.push(c)}l=c,s=r}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new E);let n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(n[s],i[s]),t.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let s=n[i];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new E);let n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let s=this.vertices,r,a,l,c,h,d,u=new E;for(let f=0;f<s.length;f++){u.copy(s[f]),e.vmult(u,u),t.vadd(u,u);let p=u;(r===void 0||p.x<r)&&(r=p.x),(c===void 0||p.x>c)&&(c=p.x),(a===void 0||p.y<a)&&(a=p.y),(h===void 0||p.y>h)&&(h=p.y),(l===void 0||p.z<l)&&(l=p.z),(d===void 0||p.z>d)&&(d=p.z)}n.set(r,a,l),i.set(c,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new E);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let s=0;s<n;s++){let r=i[s];e.vmult(r,r)}for(let s=0;s<this.faceNormals.length;s++){let r=this.faceNormals[s];e.vmult(r,r)}}if(t)for(let s=0;s<n;s++){let r=i[s];r.vadd(t,r)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,s=null,r=new E;this.getAveragePointLocal(r);for(let a=0;a<this.faces.length;a++){let l=i[a],c=e[n[a][0]],h=new E;t.vsub(c,h);let d=l.dot(h),u=new E;r.vsub(c,u);let f=l.dot(u);if(d<0&&f>0||d>0&&f<0)return!1}return s?1:-1}static project(t,e,n,i,s){let r=t.vertices.length,a=N1,l=0,c=0,h=L1,d=t.vertices;h.setZero(),Ee.vectorToLocalFrame(n,i,e,a),Ee.pointToLocalFrame(n,i,h,h);let u=h.dot(a);c=l=d[0].dot(a);for(let f=1;f<r;f++){let p=d[f].dot(a);p>l&&(l=p),p<c&&(c=p)}if(c-=u,l-=u,c>l){let f=c;c=l,l=f}s[0]=l,s[1]=c}},sd=[],od=[],I1=new E,N1=new E,L1=new E,on=class o extends Ft{constructor(t){super({type:Ft.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=E,s=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],r=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new Xc({vertices:s,faces:r,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new E),o.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let s=0;s!==n.length;s++)e.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let r=0;r<s.length;r++)Bs.set(s[r][0],s[r][1],s[r][2]),e.vmult(Bs,Bs),t.vadd(Bs,Bs),n(Bs.x,Bs.y,Bs.z)}calculateWorldAABB(t,e,n,i){let s=this.halfExtents;Fi[0].set(s.x,s.y,s.z),Fi[1].set(-s.x,s.y,s.z),Fi[2].set(-s.x,-s.y,s.z),Fi[3].set(-s.x,-s.y,-s.z),Fi[4].set(s.x,-s.y,-s.z),Fi[5].set(s.x,s.y,-s.z),Fi[6].set(-s.x,s.y,-s.z),Fi[7].set(s.x,-s.y,s.z);let r=Fi[0];e.vmult(r,r),t.vadd(r,r),i.copy(r),n.copy(r);for(let a=1;a<8;a++){let l=Fi[a];e.vmult(l,l),t.vadd(l,l);let c=l.x,h=l.y,d=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),d>i.z&&(i.z=d),c<n.x&&(n.x=c),h<n.y&&(n.y=h),d<n.z&&(n.z=d)}}},Bs=new E,Fi=[new E,new E,new E,new E,new E,new E,new E,new E],yd={DYNAMIC:1,STATIC:2,KINEMATIC:4},Md={AWAKE:0,SLEEPY:1,SLEEPING:2},qt=class o extends qc{constructor(t){t===void 0&&(t={}),super(),this.id=o.idCounter++,this.index=-1,this.world=null,this.vlambda=new E,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new E,this.previousPosition=new E,this.interpolatedPosition=new E,this.initPosition=new E,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new E,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new E,this.force=new E;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?o.STATIC:o.DYNAMIC,typeof t.type==typeof o.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=o.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new E,this.quaternion=new In,this.initQuaternion=new In,this.previousQuaternion=new In,this.interpolatedQuaternion=new In,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new E,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new E,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new E,this.invInertia=new E,this.invInertiaWorld=new zs,this.invMassSolve=0,this.invInertiaSolve=new E,this.invInertiaWorldSolve=new zs,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new E(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new E(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Qn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new E,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=o.AWAKE,this.wakeUpAfterNarrowphase=!1,t===o.SLEEPING&&this.dispatchEvent(o.wakeupEvent)}sleep(){this.sleepState=o.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===o.AWAKE&&n<i?(this.sleepState=o.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(o.sleepyEvent)):e===o.SLEEPY&&n>i?this.wakeUp():e===o.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(o.sleepEvent))}}updateSolveMassProperties(){this.sleepState===o.SLEEPING||this.type===o.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new E),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new E),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new E),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new E),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new E,s=new In;return e&&i.copy(e),n&&s.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let s=0;s!==n;s++){let r=t[s];r.updateBoundingSphereRadius();let a=e[s].length(),l=r.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,s=D1,r=F1,a=this.quaternion,l=this.aabb,c=B1;for(let h=0;h!==i;h++){let d=t[h];a.vmult(e[h],s),s.vadd(this.position,s),a.mult(n[h],r),d.calculateWorldAABB(s,r,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=z1,i=U1;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new E),this.type!==o.DYNAMIC)return;this.sleepState===o.SLEEPING&&this.wakeUp();let n=k1;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new E),this.type!==o.DYNAMIC)return;let n=H1,i=V1;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===o.DYNAMIC&&(this.sleepState===o.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new E),this.type!==o.DYNAMIC)return;this.sleepState===o.SLEEPING&&this.wakeUp();let n=e,i=G1;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let s=W1;n.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new E),this.type!==o.DYNAMIC)return;let n=q1,i=X1;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=Y1;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),on.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new E;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===o.DYNAMIC||this.type===o.KINEMATIC)||this.sleepState===o.SLEEPING)return;let i=this.velocity,s=this.angularVelocity,r=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,f=h*t;i.x+=a.x*f*u.x,i.y+=a.y*f*u.y,i.z+=a.z*f*u.z;let p=d.elements,x=this.angularFactor,g=l.x*x.x,m=l.y*x.y,v=l.z*x.z;s.x+=t*(p[0]*g+p[1]*m+p[2]*v),s.y+=t*(p[3]*g+p[4]*m+p[5]*v),s.z+=t*(p[6]*g+p[7]*m+p[8]*v),r.x+=i.x*t,r.y+=i.y*t,r.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};qt.idCounter=0;qt.COLLIDE_EVENT_NAME="collide";qt.DYNAMIC=yd.DYNAMIC;qt.STATIC=yd.STATIC;qt.KINEMATIC=yd.KINEMATIC;qt.AWAKE=Md.AWAKE;qt.SLEEPY=Md.SLEEPY;qt.SLEEPING=Md.SLEEPING;qt.wakeupEvent={type:"wakeup"};qt.sleepyEvent={type:"sleepy"};qt.sleepEvent={type:"sleep"};var D1=new E,F1=new In,B1=new Qn,z1=new zs,U1=new zs,O1=new zs,k1=new E,H1=new E,V1=new E,G1=new E,W1=new E,q1=new E,X1=new E,Y1=new E,Yc=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&qt.STATIC)!==0||t.sleepState===qt.SLEEPING)&&((e.type&qt.STATIC)!==0||e.sleepState===qt.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let s=j1;e.position.vsub(t.position,s);let r=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<r&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=Z1,i=K1,s=J1,r=t.length;for(let a=0;a!==r;a++)i[a]=t[a],s[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==r;a++){let l=i[a].id,c=s[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(s[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new E;t.position.vsub(e.position,n);let i=t.shapes[0],s=e.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},j1=new E;new E;new In;new E;var Z1={keys:[]},K1=[],J1=[];new E;var vE=new E;new E;var hd=class extends Yc{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,s=i.length,r,a;for(let l=0;l!==s;l++)for(let c=0;c!==l;c++)r=i[l],a=i[c],this.needBroadphaseCollision(r,a)&&this.intersectionTest(r,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let s=t.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&n.push(s)}return n}},cs=class{constructor(){this.rayFromWorld=new E,this.rayToWorld=new E,this.hitNormalWorld=new E,this.hitPointWorld=new E,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,s,r,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=r,this.distance=a}},e0,n0,i0,s0,o0,r0,a0,bd={CLOSEST:1,ANY:2,ALL:4};e0=Ft.types.SPHERE;n0=Ft.types.PLANE;i0=Ft.types.BOX;s0=Ft.types.CYLINDER;o0=Ft.types.CONVEXPOLYHEDRON;r0=Ft.types.HEIGHTFIELD;a0=Ft.types.TRIMESH;var di=class o{get[e0](){return this._intersectSphere}get[n0](){return this._intersectPlane}get[i0](){return this._intersectBox}get[s0](){return this._intersectConvex}get[o0](){return this._intersectConvex}get[r0](){return this._intersectHeightfield}get[a0](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new E),e===void 0&&(e=new E),this.from=t.clone(),this.to=e.clone(),this.direction=new E,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=o.ANY,this.result=new cs,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||o.ANY,this.result=e.result||new cs,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Wp),rd.length=0,t.broadphase.aabbQuery(t,Wp,rd),this.intersectBodies(rd),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=Q1,s=$1;for(let r=0,a=t.shapes.length;r<a;r++){let l=t.shapes[r];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[r],s),t.quaternion.vmult(t.shapeOffsets[r],i),i.vadd(t.position,i),this.intersectShape(l,s,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let s=this.from;if(mM(s,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,s)}_intersectPlane(t,e,n,i,s){let r=this.from,a=this.to,l=this.direction,c=new E(0,0,1);e.vmult(c,c);let h=new E;r.vsub(n,h);let d=h.dot(c);a.vsub(n,h);let u=h.dot(c);if(d*u>0||r.distanceTo(a)<d)return;let f=c.dot(l);if(Math.abs(f)<this.precision)return;let p=new E,x=new E,g=new E;r.vsub(n,p);let m=-c.dot(p)/f;l.scale(m,x),r.vadd(x,g),this.reportIntersection(c,g,s,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,s=this.from;e.x=Math.min(i.x,s.x),e.y=Math.min(i.y,s.y),e.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(t,e,n,i,s){t.data,t.elementSize;let r=tM;r.from.copy(this.from),r.to.copy(this.to),Ee.pointToLocalFrame(n,e,r.from,r.from),Ee.pointToLocalFrame(n,e,r.to,r.to),r.updateDirection();let a=eM,l,c,h,d;l=c=0,h=d=t.data.length-1;let u=new Qn;r.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),d=Math.min(d,a[1]+1);for(let f=l;f<h;f++)for(let p=c;p<d;p++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,p,u),!!u.overlapsRay(r)){if(t.getConvexTrianglePillar(f,p,!1),Ee.pointToWorldFrame(n,e,t.pillarOffset,Oc),this._intersectConvex(t.pillarConvex,e,Oc,i,s,qp),this.result.shouldStop)return;t.getConvexTrianglePillar(f,p,!0),Ee.pointToWorldFrame(n,e,t.pillarOffset,Oc),this._intersectConvex(t.pillarConvex,e,Oc,i,s,qp)}}}_intersectSphere(t,e,n,i,s){let r=this.from,a=this.to,l=t.radius,c=(a.x-r.x)**2+(a.y-r.y)**2+(a.z-r.z)**2,h=2*((a.x-r.x)*(r.x-n.x)+(a.y-r.y)*(r.y-n.y)+(a.z-r.z)*(r.z-n.z)),d=(r.x-n.x)**2+(r.y-n.y)**2+(r.z-n.z)**2-l**2,u=h**2-4*c*d,f=nM,p=iM;if(!(u<0))if(u===0)r.lerp(a,u,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,s,i,-1);else{let x=(-h-Math.sqrt(u))/(2*c),g=(-h+Math.sqrt(u))/(2*c);if(x>=0&&x<=1&&(r.lerp(a,x,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,s,i,-1)),this.result.shouldStop)return;g>=0&&g<=1&&(r.lerp(a,g,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,s,i,-1))}}_intersectConvex(t,e,n,i,s,r){let a=sM,l=Xp,c=r&&r.faceList||null,h=t.faces,d=t.vertices,u=t.faceNormals,f=this.direction,p=this.from,x=this.to,g=p.distanceTo(x),m=c?c.length:h.length,v=this.result;for(let M=0;!v.shouldStop&&M<m;M++){let y=c?c[M]:M,w=h[y],S=u[y],R=e,P=n;l.copy(d[w[0]]),R.vmult(l,l),l.vadd(P,l),l.vsub(p,l),R.vmult(S,a);let b=f.dot(a);if(Math.abs(b)<this.precision)continue;let _=a.dot(l)/b;if(!(_<0)){f.scale(_,Hn),Hn.vadd(p,Hn),Si.copy(d[w[0]]),R.vmult(Si,Si),P.vadd(Si,Si);for(let I=1;!v.shouldStop&&I<w.length-1;I++){Bi.copy(d[w[I]]),zi.copy(d[w[I+1]]),R.vmult(Bi,Bi),R.vmult(zi,zi),P.vadd(Bi,Bi),P.vadd(zi,zi);let F=Hn.distanceTo(p);!(o.pointInTriangle(Hn,Si,Bi,zi)||o.pointInTriangle(Hn,Bi,Si,zi))||F>g||this.reportIntersection(a,Hn,s,i,y)}}}}_intersectTrimesh(t,e,n,i,s,r){let a=aM,l=fM,c=pM,h=Xp,d=lM,u=cM,f=hM,p=dM,x=uM,g=t.indices;t.vertices;let m=this.from,v=this.to,M=this.direction;c.position.copy(n),c.quaternion.copy(e),Ee.vectorToLocalFrame(n,e,M,d),Ee.pointToLocalFrame(n,e,m,u),Ee.pointToLocalFrame(n,e,v,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,f.vsub(u,d),d.normalize();let y=u.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let w=0,S=l.length;!this.result.shouldStop&&w!==S;w++){let R=l[w];t.getNormal(R,a),t.getVertex(g[R*3],Si),Si.vsub(u,h);let P=d.dot(a),b=a.dot(h)/P;if(b<0)continue;d.scale(b,Hn),Hn.vadd(u,Hn),t.getVertex(g[R*3+1],Bi),t.getVertex(g[R*3+2],zi);let _=Hn.distanceSquared(u);!(o.pointInTriangle(Hn,Bi,Si,zi)||o.pointInTriangle(Hn,Si,Bi,zi))||_>y||(Ee.vectorToWorldFrame(e,a,x),Ee.pointToWorldFrame(n,e,Hn,p),this.reportIntersection(x,p,s,i,R))}l.length=0}reportIntersection(t,e,n,i,s){let r=this.from,a=this.to,l=r.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case o.ALL:this.hasHit=!0,c.set(r,a,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case o.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(r,a,t,e,n,i,l));break;case o.ANY:this.hasHit=!0,c.hasHit=!0,c.set(r,a,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,Mo),n.vsub(e,ca),t.vsub(e,ad);let s=Mo.dot(Mo),r=Mo.dot(ca),a=Mo.dot(ad),l=ca.dot(ca),c=ca.dot(ad),h,d;return(h=l*a-r*c)>=0&&(d=s*c-r*a)>=0&&h+d<s*l-r*r}};di.CLOSEST=bd.CLOSEST;di.ANY=bd.ANY;di.ALL=bd.ALL;var Wp=new Qn,rd=[],ca=new E,ad=new E,Q1=new E,$1=new In,Hn=new E,Si=new E,Bi=new E,zi=new E;new E;new cs;var qp={faceList:[0]},Oc=new E,tM=new di,eM=[],nM=new E,iM=new E,sM=new E,oM=new E,rM=new E,Xp=new E,aM=new E,lM=new E,cM=new E,hM=new E,uM=new E,dM=new E;new Qn;var fM=[],pM=new Ee,Mo=new E,kc=new E;function mM(o,t,e){e.vsub(o,Mo);let n=Mo.dot(t);return t.scale(n,kc),kc.vadd(o,kc),e.distanceTo(kc)}var jc=class o extends Yc{static checkBounds(t,e,n){let i,s;n===0?(i=t.position.x,s=e.position.x):n===1?(i=t.position.y,s=e.position.y):n===2&&(i=t.position.z,s=e.position.z);let r=t.boundingRadius,a=e.boundingRadius,l=i+r;return s-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.x<=i.aabb.lowerBound.x);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.y<=i.aabb.lowerBound.y);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.z<=i.aabb.lowerBound.z);s--)t[s+1]=t[s];t[s+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let i=this.axisList,s=i.length,r=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==s;a++){let c=i[a];for(l=a+1;l<s;l++){let h=i[l];if(this.needBroadphaseCollision(c,h)){if(!o.checkBounds(c,h,r))break;this.intersectionTest(c,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){let s=t[i];s.aabbNeedsUpdate&&s.updateAABB()}e===0?o.insertionSortX(t):e===1?o.insertionSortY(t):e===2&&o.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,s=0,r=0,a=this.axisList,l=a.length,c=1/l;for(let f=0;f!==l;f++){let p=a[f],x=p.position.x;t+=x,e+=x*x;let g=p.position.y;n+=g,i+=g*g;let m=p.position.z;s+=m,r+=m*m}let h=e-t*t*c,d=i-n*n*c,u=r-s*s*c;h>d?h>u?this.axisIndex=0:this.axisIndex=2:d>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,s="x";i===1&&(s="y"),i===2&&(s="z");let r=this.axisList;e.lowerBound[s],e.upperBound[s];for(let a=0;a<r.length;a++){let l=r[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}},Zc=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},ud=class o{constructor(t,e,n){n===void 0&&(n={}),n=Zc.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=o.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};ud.idCounter=0;var Kc=class{constructor(){this.spatial=new E,this.rotational=new E}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},fa=class o{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=o.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Kc,this.jacobianElementB=new Kc,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,s=t,r=n;this.a=4/(r*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(r*r*s*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),s=this.computeGq(),r=this.computeGiMf();return-s*t-i*e-r*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,r=i.position;return t.spatial.dot(s)+e.spatial.dot(r)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,r=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(s,a)+e.multiplyVectors(r,l)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,r=i.vlambda,a=n.wlambda,l=i.wlambda;return t.multiplyVectors(s,a)+e.multiplyVectors(r,l)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,r=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return s.scale(c,Yp),a.scale(h,jp),n.invInertiaWorldSolve.vmult(r,Zp),i.invInertiaWorldSolve.vmult(l,Kp),t.multiplyVectors(Yp,Zp)+e.multiplyVectors(jp,Kp)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,r=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve,c=s+r;return a.vmult(t.rotational,Hc),c+=Hc.dot(t.rotational),l.vmult(e.rotational,Hc),c+=Hc.dot(e.rotational),c}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,r=gM;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,r),i.wlambda.addScaledVector(t,r,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,r),s.wlambda.addScaledVector(t,r,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};fa.idCounter=0;var Yp=new E,jp=new E,Zp=new E,Kp=new E,Hc=new E,gM=new E,dd=class extends fa{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new E,this.rj=new E,this.ni=new E}computeB(t){let e=this.a,n=this.b,i=this.bi,s=this.bj,r=this.ri,a=this.rj,l=xM,c=vM,h=i.velocity,d=i.angularVelocity;i.force,i.torque;let u=s.velocity,f=s.angularVelocity;s.force,s.torque;let p=yM,x=this.jacobianElementA,g=this.jacobianElementB,m=this.ni;r.cross(m,l),a.cross(m,c),m.negate(x.spatial),l.negate(x.rotational),g.spatial.copy(m),g.rotational.copy(c),p.copy(s.position),p.vadd(a,p),p.vsub(i.position,p),p.vsub(r,p);let v=m.dot(p),M=this.restitution+1,y=M*u.dot(m)-M*h.dot(m)+f.dot(c)-d.dot(l),w=this.computeGiMf();return-v*e-y*n-t*w}getImpactVelocityAlongNormal(){let t=MM,e=bM,n=_M,i=wM,s=SM;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,s),this.ni.dot(s)}},xM=new E,vM=new E,yM=new E,MM=new E,bM=new E,_M=new E,wM=new E,SM=new E;var yE=new E,ME=new E;var bE=new E,_E=new E;new E;new E;var wE=new E,SE=new E;var EE=new E,TE=new E,Jc=class extends fa{constructor(t,e,n){super(t,e,-n,n),this.ri=new E,this.rj=new E,this.t=new E}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,s=EM,r=TM,a=this.t;n.cross(a,s),i.cross(a,r);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),s.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(r);let h=this.computeGW(),d=this.computeGiMf();return-h*e-t*d}},EM=new E,TM=new E,nr=class o{constructor(t,e,n){n=Zc.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=o.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};nr.idCounter=0;var Ui=class o{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=o.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};Ui.idCounter=0;var AE=new E,RE=new E,CE=new E,PE=new E,IE=new E,NE=new E,LE=new E,DE=new E,FE=new E,BE=new E,zE=new E;var UE=new E,OE=new E;new E;new E;new E;var kE=new E,HE=new E,VE=new E;new di;new E;var GE=new E,WE=new E,qE=[new E(1,0,0),new E(0,1,0),new E(0,0,1)],XE=new E;var YE=new E,jE=new E,ZE=new E;var KE=new E,JE=new E,QE=new E,$E=new E;var tT=new E,eT=new E,nT=new E;var Us=class extends Ft{constructor(t){if(super({type:Ft.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new E);let n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,i){let s=this.radius,r=["x","y","z"];for(let a=0;a<r.length;a++){let l=r[a];n[l]=t[l]-s,i[l]=t[l]+s}}};var iT=new E,sT=new E;var oT=new E,rT=new E,aT=new E,lT=new E,cT=new E,hT=new E,uT=new E,ir=class extends Xc{constructor(t,e,n,i){if(t===void 0&&(t=1),e===void 0&&(e=1),n===void 0&&(n=1),i===void 0&&(i=8),t<0)throw new Error("The cylinder radiusTop cannot be negative.");if(e<0)throw new Error("The cylinder radiusBottom cannot be negative.");let s=i,r=[],a=[],l=[],c=[],h=[],d=Math.cos,u=Math.sin;r.push(new E(-e*u(0),-n*.5,e*d(0))),c.push(0),r.push(new E(-t*u(0),n*.5,t*d(0))),h.push(1);for(let p=0;p<s;p++){let x=2*Math.PI/s*(p+1),g=2*Math.PI/s*(p+.5);p<s-1?(r.push(new E(-e*u(x),-n*.5,e*d(x))),c.push(2*p+2),r.push(new E(-t*u(x),n*.5,t*d(x))),h.push(2*p+3),l.push([2*p,2*p+1,2*p+3,2*p+2])):l.push([2*p,2*p+1,1,0]),(s%2===1||p<s/2)&&a.push(new E(-u(g),0,d(g)))}l.push(c),a.push(new E(0,1,0));let f=[];for(let p=0;p<h.length;p++)f.push(h[h.length-p-1]);l.push(f),super({vertices:r,faces:l,axes:a}),this.type=Ft.types.CYLINDER,this.radiusTop=t,this.radiusBottom=e,this.height=n,this.numSegments=i}};var Qc=class extends Ft{constructor(){super({type:Ft.types.PLANE}),this.worldNormal=new E,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new E),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){ss.set(0,0,1),e.vmult(ss,ss);let s=Number.MAX_VALUE;n.set(-s,-s,-s),i.set(s,s,s),ss.x===1?i.x=t.x:ss.x===-1&&(n.x=t.x),ss.y===1?i.y=t.y:ss.y===-1&&(n.y=t.y),ss.z===1?i.z=t.z:ss.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},ss=new E;var dT=new E,fT=new E,pT=new E,mT=new E,gT=new E,xT=new E,vT=new E,yT=new E,MT=new E;var bT=new E,_T=new Qn;var wT=new E,ST=new Qn,ET=new E,TT=new E,AT=new E,RT=new E,CT=new E,PT=new E,IT=new E,NT=new Qn,LT=new E,DT=new Ee,FT=new Qn,fd=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},pd=class extends fd{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,s=this.tolerance*this.tolerance,r=this.equations,a=r.length,l=e.bodies,c=l.length,h=t,d,u,f,p,x,g;if(a!==0)for(let y=0;y!==c;y++)l[y].updateSolveMassProperties();let m=RM,v=CM,M=AM;m.length=a,v.length=a,M.length=a;for(let y=0;y!==a;y++){let w=r[y];M[y]=0,v[y]=w.computeB(h),m[y]=1/w.computeC()}if(a!==0){for(let S=0;S!==c;S++){let R=l[S],P=R.vlambda,b=R.wlambda;P.set(0,0,0),b.set(0,0,0)}for(n=0;n!==i;n++){p=0;for(let S=0;S!==a;S++){let R=r[S];d=v[S],u=m[S],g=M[S],x=R.computeGWlambda(),f=u*(d-x-R.eps*g),g+f<R.minForce?f=R.minForce-g:g+f>R.maxForce&&(f=R.maxForce-g),M[S]+=f,p+=f>0?f:-f,R.addToWlambda(f)}if(p*p<s)break}for(let S=0;S!==c;S++){let R=l[S],P=R.velocity,b=R.angularVelocity;R.vlambda.vmul(R.linearFactor,R.vlambda),P.vadd(R.vlambda,P),R.wlambda.vmul(R.angularFactor,R.wlambda),b.vadd(R.wlambda,b)}let y=r.length,w=1/h;for(;y--;)r[y].multiplier=M[y]*w}return n}},AM=[],RM=[],CM=[];var BT=qt.STATIC;var md=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},gd=class extends md{constructor(){super(...arguments),this.type=E}constructObject(){return new E}},ke={sphereSphere:Ft.types.SPHERE,spherePlane:Ft.types.SPHERE|Ft.types.PLANE,boxBox:Ft.types.BOX|Ft.types.BOX,sphereBox:Ft.types.SPHERE|Ft.types.BOX,planeBox:Ft.types.PLANE|Ft.types.BOX,convexConvex:Ft.types.CONVEXPOLYHEDRON,sphereConvex:Ft.types.SPHERE|Ft.types.CONVEXPOLYHEDRON,planeConvex:Ft.types.PLANE|Ft.types.CONVEXPOLYHEDRON,boxConvex:Ft.types.BOX|Ft.types.CONVEXPOLYHEDRON,sphereHeightfield:Ft.types.SPHERE|Ft.types.HEIGHTFIELD,boxHeightfield:Ft.types.BOX|Ft.types.HEIGHTFIELD,convexHeightfield:Ft.types.CONVEXPOLYHEDRON|Ft.types.HEIGHTFIELD,sphereParticle:Ft.types.PARTICLE|Ft.types.SPHERE,planeParticle:Ft.types.PLANE|Ft.types.PARTICLE,boxParticle:Ft.types.BOX|Ft.types.PARTICLE,convexParticle:Ft.types.PARTICLE|Ft.types.CONVEXPOLYHEDRON,cylinderCylinder:Ft.types.CYLINDER,sphereCylinder:Ft.types.SPHERE|Ft.types.CYLINDER,planeCylinder:Ft.types.PLANE|Ft.types.CYLINDER,boxCylinder:Ft.types.BOX|Ft.types.CYLINDER,convexCylinder:Ft.types.CONVEXPOLYHEDRON|Ft.types.CYLINDER,heightfieldCylinder:Ft.types.HEIGHTFIELD|Ft.types.CYLINDER,particleCylinder:Ft.types.PARTICLE|Ft.types.CYLINDER,sphereTrimesh:Ft.types.SPHERE|Ft.types.TRIMESH,planeTrimesh:Ft.types.PLANE|Ft.types.TRIMESH},xd=class{get[ke.sphereSphere](){return this.sphereSphere}get[ke.spherePlane](){return this.spherePlane}get[ke.boxBox](){return this.boxBox}get[ke.sphereBox](){return this.sphereBox}get[ke.planeBox](){return this.planeBox}get[ke.convexConvex](){return this.convexConvex}get[ke.sphereConvex](){return this.sphereConvex}get[ke.planeConvex](){return this.planeConvex}get[ke.boxConvex](){return this.boxConvex}get[ke.sphereHeightfield](){return this.sphereHeightfield}get[ke.boxHeightfield](){return this.boxHeightfield}get[ke.convexHeightfield](){return this.convexHeightfield}get[ke.sphereParticle](){return this.sphereParticle}get[ke.planeParticle](){return this.planeParticle}get[ke.boxParticle](){return this.boxParticle}get[ke.convexParticle](){return this.convexParticle}get[ke.cylinderCylinder](){return this.convexConvex}get[ke.sphereCylinder](){return this.sphereConvex}get[ke.planeCylinder](){return this.planeConvex}get[ke.boxCylinder](){return this.boxConvex}get[ke.convexCylinder](){return this.convexConvex}get[ke.heightfieldCylinder](){return this.heightfieldCylinder}get[ke.particleCylinder](){return this.particleCylinder}get[ke.sphereTrimesh](){return this.sphereTrimesh}get[ke.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new gd,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,s,r){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new dd(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||t.material,h=i.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=s||n,a.sj=r||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,s=t.si,r=t.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=s.material||n.material,d=r.material||i.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(c=h.friction*d.friction),c>0){let u=c*(a.frictionGravity||a.gravity).length(),f=n.invMass+i.invMass;f>0&&(f=1/f);let p=this.frictionEquationPool,x=p.length?p.pop():new Jc(n,i,u*f),g=p.length?p.pop():new Jc(n,i,u*f);return x.bi=g.bi=n,x.bj=g.bj=i,x.minForce=g.minForce=-u*f,x.maxForce=g.maxForce=u*f,x.ri.copy(t.ri),x.rj.copy(t.rj),g.ri.copy(t.ri),g.rj.copy(t.rj),t.ni.tangents(x.t,g.t),x.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),g.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),x.enabled=g.enabled=t.enabled,e.push(x,g),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];yo.setZero(),tr.setZero(),er.setZero();let s=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==s?(yo.vadd(e.ni,yo),tr.vadd(e.ri,tr),er.vadd(e.rj,er)):(yo.vsub(e.ni,yo),tr.vadd(e.rj,tr),er.vadd(e.ri,er));let r=1/t;tr.scale(r,n.ri),er.scale(r,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),yo.normalize(),yo.tangents(n.t,i.t)}getContacts(t,e,n,i,s,r,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=i,this.frictionResult=r;let l=NM,c=LM,h=PM,d=IM;for(let u=0,f=t.length;u!==f;u++){let p=t[u],x=e[u],g=null;p.material&&x.material&&(g=n.getContactMaterial(p.material,x.material)||null);let m=p.type&qt.KINEMATIC&&x.type&qt.STATIC||p.type&qt.STATIC&&x.type&qt.KINEMATIC||p.type&qt.KINEMATIC&&x.type&qt.KINEMATIC;for(let v=0;v<p.shapes.length;v++){p.quaternion.mult(p.shapeOrientations[v],l),p.quaternion.vmult(p.shapeOffsets[v],h),h.vadd(p.position,h);let M=p.shapes[v];for(let y=0;y<x.shapes.length;y++){x.quaternion.mult(x.shapeOrientations[y],c),x.quaternion.vmult(x.shapeOffsets[y],d),d.vadd(x.position,d);let w=x.shapes[y];if(!(M.collisionFilterMask&w.collisionFilterGroup&&w.collisionFilterMask&M.collisionFilterGroup)||h.distanceTo(d)>M.boundingSphereRadius+w.boundingSphereRadius)continue;let S=null;M.material&&w.material&&(S=n.getContactMaterial(M.material,w.material)||null),this.currentContactMaterial=S||g||n.defaultContactMaterial;let R=M.type|w.type,P=this[R];if(P){let b=!1;M.type<w.type?b=P.call(this,M,w,h,d,l,c,p,x,M,w,m):b=P.call(this,w,M,d,h,c,l,x,p,M,w,m),b&&m&&(n.shapeOverlapKeeper.set(M.id,w.id),n.bodyOverlapKeeper.set(p.id,x.id))}}}}}sphereSphere(t,e,n,i,s,r,a,l,c,h,d){if(d)return n.distanceSquared(i)<(t.radius+e.radius)**2;let u=this.createContactEquation(a,l,t,e,c,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(l.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,i,s,r,a,l,c,h,d){let u=this.createContactEquation(a,l,t,e,c,h);if(u.ni.set(0,0,1),r.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(i,Vc),u.ni.scale(u.ni.dot(Vc),Jp),Vc.vsub(Jp,u.rj),-Vc.dot(u.ni)<=t.radius){if(d)return!0;let f=u.ri,p=u.rj;f.vadd(n,f),f.vsub(a.position,f),p.vadd(i,p),p.vsub(l.position,p),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,i,s,r,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,s,r,a,l,t,e,d)}sphereBox(t,e,n,i,s,r,a,l,c,h,d){let u=this.v3pool,f=ob;n.vsub(i,Gc),e.getSideNormals(f,r);let p=t.radius,x=!1,g=ab,m=lb,v=cb,M=null,y=0,w=0,S=0,R=null;for(let T=0,j=f.length;T!==j&&x===!1;T++){let O=nb;O.copy(f[T]);let X=O.length();O.normalize();let st=Gc.dot(O);if(st<X+p&&st>0){let lt=ib,$=sb;lt.copy(f[(T+1)%3]),$.copy(f[(T+2)%3]);let ft=lt.length(),zt=$.length();lt.normalize(),$.normalize();let Qt=Gc.dot(lt),W=Gc.dot($);if(Qt<ft&&Qt>-ft&&W<zt&&W>-zt){let Z=Math.abs(st-X-p);if((R===null||Z<R)&&(R=Z,w=Qt,S=W,M=X,g.copy(O),m.copy(lt),v.copy($),y++,d))return!0}}}if(y){x=!0;let T=this.createContactEquation(a,l,t,e,c,h);g.scale(-p,T.ri),T.ni.copy(g),T.ni.negate(T.ni),g.scale(M,g),m.scale(w,m),g.vadd(m,g),v.scale(S,v),g.vadd(v,T.rj),T.ri.vadd(n,T.ri),T.ri.vsub(a.position,T.ri),T.rj.vadd(i,T.rj),T.rj.vsub(l.position,T.rj),this.result.push(T),this.createFrictionEquationsFromContact(T,this.frictionResult)}let P=u.get(),b=rb;for(let T=0;T!==2&&!x;T++)for(let j=0;j!==2&&!x;j++)for(let O=0;O!==2&&!x;O++)if(P.set(0,0,0),T?P.vadd(f[0],P):P.vsub(f[0],P),j?P.vadd(f[1],P):P.vsub(f[1],P),O?P.vadd(f[2],P):P.vsub(f[2],P),i.vadd(P,b),b.vsub(n,b),b.lengthSquared()<p*p){if(d)return!0;x=!0;let X=this.createContactEquation(a,l,t,e,c,h);X.ri.copy(b),X.ri.normalize(),X.ni.copy(X.ri),X.ri.scale(p,X.ri),X.rj.copy(P),X.ri.vadd(n,X.ri),X.ri.vsub(a.position,X.ri),X.rj.vadd(i,X.rj),X.rj.vsub(l.position,X.rj),this.result.push(X),this.createFrictionEquationsFromContact(X,this.frictionResult)}u.release(P),P=null;let _=u.get(),I=u.get(),F=u.get(),N=u.get(),U=u.get(),B=f.length;for(let T=0;T!==B&&!x;T++)for(let j=0;j!==B&&!x;j++)if(T%3!==j%3){f[j].cross(f[T],_),_.normalize(),f[T].vadd(f[j],I),F.copy(n),F.vsub(I,F),F.vsub(i,F);let O=F.dot(_);_.scale(O,N);let X=0;for(;X===T%3||X===j%3;)X++;U.copy(n),U.vsub(N,U),U.vsub(I,U),U.vsub(i,U);let st=Math.abs(O),lt=U.length();if(st<f[X].length()&&lt<p){if(d)return!0;x=!0;let $=this.createContactEquation(a,l,t,e,c,h);I.vadd(N,$.rj),$.rj.copy($.rj),U.negate($.ni),$.ni.normalize(),$.ri.copy($.rj),$.ri.vadd(i,$.ri),$.ri.vsub(n,$.ri),$.ri.normalize(),$.ri.scale(p,$.ri),$.ri.vadd(n,$.ri),$.ri.vsub(a.position,$.ri),$.rj.vadd(i,$.rj),$.rj.vsub(l.position,$.rj),this.result.push($),this.createFrictionEquationsFromContact($,this.frictionResult)}}u.release(_,I,F,N,U)}planeBox(t,e,n,i,s,r,a,l,c,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,s,r,a,l,t,e,d)}convexConvex(t,e,n,i,s,r,a,l,c,h,d,u,f){let p=Sb;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,s,i,r,p,u,f)){let x=[],g=Eb;t.clipAgainstHull(n,s,e,i,r,p,-100,100,x);let m=0;for(let v=0;v!==x.length;v++){if(d)return!0;let M=this.createContactEquation(a,l,t,e,c,h),y=M.ri,w=M.rj;p.negate(M.ni),x[v].normal.negate(g),g.scale(x[v].depth,g),x[v].point.vadd(g,y),w.copy(x[v].point),y.vsub(n,y),w.vsub(i,w),y.vadd(n,y),y.vsub(a.position,y),w.vadd(i,w),w.vsub(l.position,w),this.result.push(M),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(M,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}}sphereConvex(t,e,n,i,s,r,a,l,c,h,d){let u=this.v3pool;n.vsub(i,hb);let f=e.faceNormals,p=e.faces,x=e.vertices,g=t.radius,m=!1;for(let v=0;v!==x.length;v++){let M=x[v],y=pb;r.vmult(M,y),i.vadd(y,y);let w=fb;if(y.vsub(n,w),w.lengthSquared()<g*g){if(d)return!0;m=!0;let S=this.createContactEquation(a,l,t,e,c,h);S.ri.copy(w),S.ri.normalize(),S.ni.copy(S.ri),S.ri.scale(g,S.ri),y.vsub(i,S.rj),S.ri.vadd(n,S.ri),S.ri.vsub(a.position,S.ri),S.rj.vadd(i,S.rj),S.rj.vsub(l.position,S.rj),this.result.push(S),this.createFrictionEquationsFromContact(S,this.frictionResult);return}}for(let v=0,M=p.length;v!==M&&m===!1;v++){let y=f[v],w=p[v],S=mb;r.vmult(y,S);let R=gb;r.vmult(x[w[0]],R),R.vadd(i,R);let P=xb;S.scale(-g,P),n.vadd(P,P);let b=vb;P.vsub(R,b);let _=b.dot(S),I=yb;if(n.vsub(R,I),_<0&&I.dot(S)>0){let F=[];for(let N=0,U=w.length;N!==U;N++){let B=u.get();r.vmult(x[w[N]],B),i.vadd(B,B),F.push(B)}if(eb(F,S,n)){if(d)return!0;m=!0;let N=this.createContactEquation(a,l,t,e,c,h);S.scale(-g,N.ri),S.negate(N.ni);let U=u.get();S.scale(-_,U);let B=u.get();S.scale(-g,B),n.vsub(i,N.rj),N.rj.vadd(B,N.rj),N.rj.vadd(U,N.rj),N.rj.vadd(i,N.rj),N.rj.vsub(l.position,N.rj),N.ri.vadd(n,N.ri),N.ri.vsub(a.position,N.ri),u.release(U),u.release(B),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult);for(let T=0,j=F.length;T!==j;T++)u.release(F[T]);return}else for(let N=0;N!==w.length;N++){let U=u.get(),B=u.get();r.vmult(x[w[(N+1)%w.length]],U),r.vmult(x[w[(N+2)%w.length]],B),i.vadd(U,U),i.vadd(B,B);let T=ub;B.vsub(U,T);let j=db;T.unit(j);let O=u.get(),X=u.get();n.vsub(U,X);let st=X.dot(j);j.scale(st,O),O.vadd(U,O);let lt=u.get();if(O.vsub(n,lt),st>0&&st*st<T.lengthSquared()&&lt.lengthSquared()<g*g){if(d)return!0;let $=this.createContactEquation(a,l,t,e,c,h);O.vsub(i,$.rj),O.vsub(n,$.ni),$.ni.normalize(),$.ni.scale(g,$.ri),$.rj.vadd(i,$.rj),$.rj.vsub(l.position,$.rj),$.ri.vadd(n,$.ri),$.ri.vsub(a.position,$.ri),this.result.push($),this.createFrictionEquationsFromContact($,this.frictionResult);for(let ft=0,zt=F.length;ft!==zt;ft++)u.release(F[ft]);u.release(U),u.release(B),u.release(O),u.release(lt),u.release(X);return}u.release(U),u.release(B),u.release(O),u.release(lt),u.release(X)}for(let N=0,U=F.length;N!==U;N++)u.release(F[N])}}}planeConvex(t,e,n,i,s,r,a,l,c,h,d){let u=Mb,f=bb;f.set(0,0,1),s.vmult(f,f);let p=0,x=_b;for(let g=0;g!==e.vertices.length;g++)if(u.copy(e.vertices[g]),r.vmult(u,u),i.vadd(u,u),u.vsub(n,x),f.dot(x)<=0){if(d)return!0;let v=this.createContactEquation(a,l,t,e,c,h),M=wb;f.scale(f.dot(x),M),u.vsub(M,M),M.vsub(n,v.ri),v.ni.copy(f),u.vsub(i,v.rj),v.ri.vadd(n,v.ri),v.ri.vsub(a.position,v.ri),v.rj.vadd(i,v.rj),v.rj.vsub(l.position,v.rj),this.result.push(v),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}boxConvex(t,e,n,i,s,r,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,s,r,a,l,t,e,d)}sphereHeightfield(t,e,n,i,s,r,a,l,c,h,d){let u=e.data,f=t.radius,p=e.elementSize,x=zb,g=Bb;Ee.pointToLocalFrame(i,r,n,g);let m=Math.floor((g.x-f)/p)-1,v=Math.ceil((g.x+f)/p)+1,M=Math.floor((g.y-f)/p)-1,y=Math.ceil((g.y+f)/p)+1;if(v<0||y<0||m>u.length||M>u[0].length)return;m<0&&(m=0),v<0&&(v=0),M<0&&(M=0),y<0&&(y=0),m>=u.length&&(m=u.length-1),v>=u.length&&(v=u.length-1),y>=u[0].length&&(y=u[0].length-1),M>=u[0].length&&(M=u[0].length-1);let w=[];e.getRectMinMax(m,M,v,y,w);let S=w[0],R=w[1];if(g.z-f>R||g.z+f<S)return;let P=this.result;for(let b=m;b<v;b++)for(let _=M;_<y;_++){let I=P.length,F=!1;if(e.getConvexTrianglePillar(b,_,!1),Ee.pointToWorldFrame(i,r,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(F=this.sphereConvex(t,e.pillarConvex,n,x,s,r,a,l,t,e,d)),d&&F||(e.getConvexTrianglePillar(b,_,!0),Ee.pointToWorldFrame(i,r,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(F=this.sphereConvex(t,e.pillarConvex,n,x,s,r,a,l,t,e,d)),d&&F))return!0;if(P.length-I>2)return}}boxHeightfield(t,e,n,i,s,r,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,s,r,a,l,t,e,d)}convexHeightfield(t,e,n,i,s,r,a,l,c,h,d){let u=e.data,f=e.elementSize,p=t.boundingSphereRadius,x=Db,g=Fb,m=Lb;Ee.pointToLocalFrame(i,r,n,m);let v=Math.floor((m.x-p)/f)-1,M=Math.ceil((m.x+p)/f)+1,y=Math.floor((m.y-p)/f)-1,w=Math.ceil((m.y+p)/f)+1;if(M<0||w<0||v>u.length||y>u[0].length)return;v<0&&(v=0),M<0&&(M=0),y<0&&(y=0),w<0&&(w=0),v>=u.length&&(v=u.length-1),M>=u.length&&(M=u.length-1),w>=u[0].length&&(w=u[0].length-1),y>=u[0].length&&(y=u[0].length-1);let S=[];e.getRectMinMax(v,y,M,w,S);let R=S[0],P=S[1];if(!(m.z-p>P||m.z+p<R))for(let b=v;b<M;b++)for(let _=y;_<w;_++){let I=!1;if(e.getConvexTrianglePillar(b,_,!1),Ee.pointToWorldFrame(i,r,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(I=this.convexConvex(t,e.pillarConvex,n,x,s,r,a,l,null,null,d,g,null)),d&&I||(e.getConvexTrianglePillar(b,_,!0),Ee.pointToWorldFrame(i,r,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(I=this.convexConvex(t,e.pillarConvex,n,x,s,r,a,l,null,null,d,g,null)),d&&I))return!0}}sphereParticle(t,e,n,i,s,r,a,l,c,h,d){let u=Cb;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(d)return!0;let p=this.createContactEquation(l,a,e,t,c,h);u.normalize(),p.rj.copy(u),p.rj.scale(t.radius,p.rj),p.ni.copy(u),p.ni.negate(p.ni),p.ri.set(0,0,0),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}}planeParticle(t,e,n,i,s,r,a,l,c,h,d){let u=Tb;u.set(0,0,1),a.quaternion.vmult(u,u);let f=Ab;if(i.vsub(a.position,f),u.dot(f)<=0){if(d)return!0;let x=this.createContactEquation(l,a,e,t,c,h);x.ni.copy(u),x.ni.negate(x.ni),x.ri.set(0,0,0);let g=Rb;u.scale(u.dot(i),g),i.vsub(g,g),x.rj.copy(g),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}boxParticle(t,e,n,i,s,r,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,s,r,a,l,t,e,d)}convexParticle(t,e,n,i,s,r,a,l,c,h,d){let u=-1,f=Ib,p=Nb,x=null,g=Pb;if(g.copy(i),g.vsub(n,g),s.conjugate(Qp),Qp.vmult(g,g),t.pointIsInside(g)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let m=0,v=t.faces.length;m!==v;m++){let M=[t.worldVertices[t.faces[m][0]]],y=t.worldFaceNormals[m];i.vsub(M[0],$p);let w=-y.dot($p);if(x===null||Math.abs(w)<Math.abs(x)){if(d)return!0;x=w,u=m,f.copy(y)}}if(u!==-1){let m=this.createContactEquation(l,a,e,t,c,h);f.scale(x,p),p.vadd(i,p),p.vsub(n,p),m.rj.copy(p),f.negate(m.ni),m.ri.set(0,0,0);let v=m.ri,M=m.rj;v.vadd(i,v),v.vsub(l.position,v),M.vadd(n,M),M.vsub(a.position,M),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,s,r,a,l,c,h,d){return this.convexHeightfield(e,t,i,n,r,s,l,a,c,h,d)}particleCylinder(t,e,n,i,s,r,a,l,c,h,d){return this.convexParticle(e,t,i,n,r,s,l,a,c,h,d)}sphereTrimesh(t,e,n,i,s,r,a,l,c,h,d){let u=HM,f=VM,p=GM,x=WM,g=qM,m=XM,v=KM,M=kM,y=UM,w=JM;Ee.pointToLocalFrame(i,r,n,g);let S=t.radius;v.lowerBound.set(g.x-S,g.y-S,g.z-S),v.upperBound.set(g.x+S,g.y+S,g.z+S),e.getTrianglesInAABB(v,w);let R=OM,P=t.radius*t.radius;for(let N=0;N<w.length;N++)for(let U=0;U<3;U++)if(e.getVertex(e.indices[w[N]*3+U],R),R.vsub(g,y),y.lengthSquared()<=P){if(M.copy(R),Ee.pointToWorldFrame(i,r,M,R),R.vsub(n,y),d)return!0;let B=this.createContactEquation(a,l,t,e,c,h);B.ni.copy(y),B.ni.normalize(),B.ri.copy(B.ni),B.ri.scale(t.radius,B.ri),B.ri.vadd(n,B.ri),B.ri.vsub(a.position,B.ri),B.rj.copy(R),B.rj.vsub(l.position,B.rj),this.result.push(B),this.createFrictionEquationsFromContact(B,this.frictionResult)}for(let N=0;N<w.length;N++)for(let U=0;U<3;U++){e.getVertex(e.indices[w[N]*3+U],u),e.getVertex(e.indices[w[N]*3+(U+1)%3],f),f.vsub(u,p),g.vsub(f,m);let B=m.dot(p);g.vsub(u,m);let T=m.dot(p);if(T>0&&B<0&&(g.vsub(u,m),x.copy(p),x.normalize(),T=m.dot(x),x.scale(T,m),m.vadd(u,m),m.distanceTo(g)<t.radius)){if(d)return!0;let O=this.createContactEquation(a,l,t,e,c,h);m.vsub(g,O.ni),O.ni.normalize(),O.ni.scale(t.radius,O.ri),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),Ee.pointToWorldFrame(i,r,m,m),m.vsub(l.position,O.rj),Ee.vectorToWorldFrame(r,O.ni,O.ni),Ee.vectorToWorldFrame(r,O.ri,O.ri),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}}let b=YM,_=jM,I=ZM,F=zM;for(let N=0,U=w.length;N!==U;N++){e.getTriangleVertices(w[N],b,_,I),e.getNormal(w[N],F),g.vsub(b,m);let B=m.dot(F);if(F.scale(B,m),g.vsub(m,m),B=m.distanceTo(g),di.pointInTriangle(m,b,_,I)&&B<t.radius){if(d)return!0;let T=this.createContactEquation(a,l,t,e,c,h);m.vsub(g,T.ni),T.ni.normalize(),T.ni.scale(t.radius,T.ri),T.ri.vadd(n,T.ri),T.ri.vsub(a.position,T.ri),Ee.pointToWorldFrame(i,r,m,m),m.vsub(l.position,T.rj),Ee.vectorToWorldFrame(r,T.ni,T.ni),Ee.vectorToWorldFrame(r,T.ri,T.ri),this.result.push(T),this.createFrictionEquationsFromContact(T,this.frictionResult)}}w.length=0}planeTrimesh(t,e,n,i,s,r,a,l,c,h,d){let u=new E,f=DM;f.set(0,0,1),s.vmult(f,f);for(let p=0;p<e.vertices.length/3;p++){e.getVertex(p,u);let x=new E;x.copy(u),Ee.pointToWorldFrame(i,r,x,u);let g=FM;if(u.vsub(n,g),f.dot(g)<=0){if(d)return!0;let v=this.createContactEquation(a,l,t,e,c,h);v.ni.copy(f);let M=BM;f.scale(g.dot(f),M),u.vsub(M,M),v.ri.copy(M),v.ri.vsub(a.position,v.ri),v.rj.copy(u),v.rj.vsub(l.position,v.rj),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}}},yo=new E,tr=new E,er=new E,PM=new E,IM=new E,NM=new In,LM=new In,DM=new E,FM=new E,BM=new E,zM=new E,UM=new E;new E;var OM=new E,kM=new E,HM=new E,VM=new E,GM=new E,WM=new E,qM=new E,XM=new E,YM=new E,jM=new E,ZM=new E,KM=new Qn,JM=[],Vc=new E,Jp=new E,QM=new E,$M=new E,tb=new E;function eb(o,t,e){let n=null,i=o.length;for(let s=0;s!==i;s++){let r=o[s],a=QM;o[(s+1)%i].vsub(r,a);let l=$M;a.cross(t,l);let c=tb;e.vsub(r,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var Gc=new E,nb=new E,ib=new E,sb=new E,ob=[new E,new E,new E,new E,new E,new E],rb=new E,ab=new E,lb=new E,cb=new E,hb=new E,ub=new E,db=new E,fb=new E,pb=new E,mb=new E,gb=new E,xb=new E,vb=new E,yb=new E;new E;new E;var Mb=new E,bb=new E,_b=new E,wb=new E,Sb=new E,Eb=new E,Tb=new E,Ab=new E,Rb=new E,Cb=new E,Qp=new In,Pb=new E;new E;var Ib=new E,$p=new E,Nb=new E,Lb=new E,Db=new E,Fb=[0],Bb=new E,zb=new E,$c=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let r=i.length-1;r>=s;r--)i[r+1]=i[r];i[s]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,s=n.length,r=i.length,a=0;for(let l=0;l<s;l++){let c=!1,h=n[l];for(;h>i[a];)a++;c=h===i[a],c||t0(t,h)}a=0;for(let l=0;l<r;l++){let c=!1,h=i[l];for(;h>n[a];)a++;c=n[a]===h,c||t0(e,h)}}};function t0(o,t){o.push((t&4294901760)>>16,t&65535)}var ld=(o,t)=>o<t?`${o}-${t}`:`${t}-${o}`,vd=class{constructor(){this.data={keys:[]}}get(t,e){let n=ld(t,e);return this.data[n]}set(t,e,n){let i=ld(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=ld(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},th=class extends qc{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new E,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new E,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new hd,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new pd,this.constraints=[],this.narrowphase=new xd(this),this.collisionMatrix=new Wc,this.collisionMatrixPrevious=new Wc,this.bodyOverlapKeeper=new $c,this.shapeOverlapKeeper=new $c,this.contactmaterials=[],this.contactMaterialTable=new vd,this.defaultMaterial=new Ui("default"),this.defaultContactMaterial=new nr(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof cs?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=di.ALL,n.from=t,n.to=e,n.callback=i,cd.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=di.ANY,n.from=t,n.to=e,n.result=i,cd.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=di.CLOSEST,n.from=t,n.to=e,n.result=i,cd.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof qt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let s=0;s<i.length;s++){let r=i[s];if(r.id===t)return r}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=fn.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=fn.now(),s=0;for(;this.accumulator>=t&&s<n&&(this.internalStep(t),this.accumulator-=t,s++,!(fn.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let r=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,r,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,r,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=Vb,i=Gb,s=this.bodies.length,r=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,d=qt.DYNAMIC,u=-1/0,f=this.constraints,p=Hb;l.length();let x=l.x,g=l.y,m=l.z,v=0;for(c&&(u=fn.now()),v=0;v!==s;v++){let N=r[v];if(N.type===d){let U=N.force,B=N.mass;U.x+=B*x,U.y+=B*g,U.z+=B*m}}for(let N=0,U=this.subsystems.length;N!==U;N++)this.subsystems[N].update();c&&(u=fn.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=fn.now()-u);let M=f.length;for(v=0;v!==M;v++){let N=f[v];if(!N.collideConnected)for(let U=n.length-1;U>=0;U-=1)(N.bodyA===n[U]&&N.bodyB===i[U]||N.bodyB===n[U]&&N.bodyA===i[U])&&(n.splice(U,1),i.splice(U,1))}this.collisionMatrixTick(),c&&(u=fn.now());let y=kb,w=e.length;for(v=0;v!==w;v++)y.push(e[v]);e.length=0;let S=this.frictionEquations.length;for(v=0;v!==S;v++)p.push(this.frictionEquations[v]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,y,this.frictionEquations,p),c&&(h.narrowphase=fn.now()-u),c&&(u=fn.now()),v=0;v<this.frictionEquations.length;v++)a.addEquation(this.frictionEquations[v]);let R=e.length;for(let N=0;N!==R;N++){let U=e[N],B=U.bi,T=U.bj,j=U.si,O=U.sj,X;if(B.material&&T.material?X=this.getContactMaterial(B.material,T.material)||this.defaultContactMaterial:X=this.defaultContactMaterial,X.friction,B.material&&T.material&&(B.material.friction>=0&&T.material.friction>=0&&B.material.friction*T.material.friction,B.material.restitution>=0&&T.material.restitution>=0&&(U.restitution=B.material.restitution*T.material.restitution)),a.addEquation(U),B.allowSleep&&B.type===qt.DYNAMIC&&B.sleepState===qt.SLEEPING&&T.sleepState===qt.AWAKE&&T.type!==qt.STATIC){let st=T.velocity.lengthSquared()+T.angularVelocity.lengthSquared(),lt=T.sleepSpeedLimit**2;st>=lt*2&&(B.wakeUpAfterNarrowphase=!0)}if(T.allowSleep&&T.type===qt.DYNAMIC&&T.sleepState===qt.SLEEPING&&B.sleepState===qt.AWAKE&&B.type!==qt.STATIC){let st=B.velocity.lengthSquared()+B.angularVelocity.lengthSquared(),lt=B.sleepSpeedLimit**2;st>=lt*2&&(T.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(B,T,!0),this.collisionMatrixPrevious.get(B,T)||(ha.body=T,ha.contact=U,B.dispatchEvent(ha),ha.body=B,T.dispatchEvent(ha)),this.bodyOverlapKeeper.set(B.id,T.id),this.shapeOverlapKeeper.set(j.id,O.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=fn.now()-u,u=fn.now()),v=0;v!==s;v++){let N=r[v];N.wakeUpAfterNarrowphase&&(N.wakeUp(),N.wakeUpAfterNarrowphase=!1)}for(M=f.length,v=0;v!==M;v++){let N=f[v];N.update();for(let U=0,B=N.equations.length;U!==B;U++){let T=N.equations[U];a.addEquation(T)}}a.solve(t,this),c&&(h.solve=fn.now()-u),a.removeAllEquations();let P=Math.pow;for(v=0;v!==s;v++){let N=r[v];if(N.type&d){let U=P(1-N.linearDamping,t),B=N.velocity;B.scale(U,B);let T=N.angularVelocity;if(T){let j=P(1-N.angularDamping,t);T.scale(j,T)}}}this.dispatchEvent(Ob),c&&(u=fn.now());let _=this.stepnumber%(this.quatNormalizeSkip+1)===0,I=this.quatNormalizeFast;for(v=0;v!==s;v++)r[v].integrate(t,_,I);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=fn.now()-u),this.stepnumber+=1,this.dispatchEvent(Ub);let F=!0;if(this.allowSleep)for(F=!1,v=0;v!==s;v++){let N=r[v];N.sleepTick(this.time),N.sleepState!==qt.SLEEPING&&(F=!0)}this.hasActiveBodies=F}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(os,rs),t){for(let s=0,r=os.length;s<r;s+=2)ua.bodyA=this.getBodyById(os[s]),ua.bodyB=this.getBodyById(os[s+1]),this.dispatchEvent(ua);ua.bodyA=ua.bodyB=null}if(e){for(let s=0,r=rs.length;s<r;s+=2)da.bodyA=this.getBodyById(rs[s]),da.bodyB=this.getBodyById(rs[s+1]),this.dispatchEvent(da);da.bodyA=da.bodyB=null}os.length=rs.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(os,rs),n){for(let s=0,r=os.length;s<r;s+=2){let a=this.getShapeById(os[s]),l=this.getShapeById(os[s+1]);as.shapeA=a,as.shapeB=l,a&&(as.bodyA=a.body),l&&(as.bodyB=l.body),this.dispatchEvent(as)}as.bodyA=as.bodyB=as.shapeA=as.shapeB=null}if(i){for(let s=0,r=rs.length;s<r;s+=2){let a=this.getShapeById(rs[s]),l=this.getShapeById(rs[s+1]);ls.shapeA=a,ls.shapeB=l,a&&(ls.bodyA=a.body),l&&(ls.bodyB=l.body),this.dispatchEvent(ls)}ls.bodyA=ls.bodyB=ls.shapeA=ls.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new Qn;var cd=new di,fn=globalThis.performance||{};if(!fn.now){let o=Date.now();fn.timing&&fn.timing.navigationStart&&(o=fn.timing.navigationStart),fn.now=()=>Date.now()-o}new E;var Ub={type:"postStep"},Ob={type:"preStep"},ha={type:qt.COLLIDE_EVENT_NAME,body:null,contact:null},kb=[],Hb=[],Vb=[],Gb=[],os=[],rs=[],ua={type:"beginContact",bodyA:null,bodyB:null},da={type:"endContact",bodyA:null,bodyB:null},as={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},ls={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var Oi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Mn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Wb=new ro(-1,1,1,-1,0,1),wd=class extends Ue{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}},qb=new wd,fi=class{constructor(t){this._mesh=new tt(qb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Wb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var sr=class extends Mn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof we?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=hn.clone(t.uniforms),this.material=new we({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new fi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var pa=class extends Mn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},eh=class extends Mn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var nh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new _t);this._width=n.width,this._height=n.height,e=new Ge(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:sn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new sr(Oi),this.copyPass.material.blending=nn,this.clock=new ao}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}pa!==void 0&&(r instanceof pa?n=!0:r instanceof eh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new _t);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ih=class extends Mn{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new At}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}};var ma={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new _t},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new he},cameraProjectionMatrixInverse:{value:new he},cameraWorldMatrix:{value:new he},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new D(-1,-1,-1)},sceneBoxMax:{value:new D(1,1,1)}},vertexShader:`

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
		}`},ga={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},sh={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function l0(o=5){let t=Math.floor(o)%2===0?Math.floor(o)+1:Math.floor(o),e=Xb(t),n=e.length,i=new Uint8Array(n*4);for(let r=0;r<n;++r){let a=e[r],l=2*Math.PI*a/n,c=new D(Math.cos(l),Math.sin(l),0).normalize();i[r*4]=(c.x*.5+.5)*255,i[r*4+1]=(c.y*.5+.5)*255,i[r*4+2]=127,i[r*4+3]=255}let s=new Es(i,t,t);return s.wrapS=vn,s.wrapT=vn,s.needsUpdate=!0,s}function Xb(o){let t=Math.floor(o)%2===0?Math.floor(o)+1:Math.floor(o),e=t*t,n=Array(e).fill(0),i=Math.floor(t/2),s=t-1;for(let r=1;r<=e;){if(i===-1&&s===t?(s=t-2,i=0):(s===t&&(s=0),i<0&&(i=t-1)),n[i*t+s]!==0){s-=2,i++;continue}else n[i*t+s]=r++;s++,i--}return n}var xa={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Sd(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new _t},cameraProjectionMatrixInverse:{value:new he},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Sd(o,t,e){let n=Yb(o,t,e),i="vec3[SAMPLES](";for(let s=0;s<o;s++){let r=n[s];i+=`vec3(${r.x}, ${r.y}, ${r.z})${s<o-1?",":")"}`}return i}function Yb(o,t,e){let n=[];for(let i=0;i<o;i++){let s=2*Math.PI*t*i/o,r=Math.pow(i/(o-1),e);n.push(new D(Math.cos(s),Math.sin(s),r))}return n}var oh=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,i,s,r=.5*(Math.sqrt(3)-1),a=(t+e)*r,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,d=(l+c)*h,u=l-d,f=c-d,p=t-u,x=e-f,g,m;p>x?(g=1,m=0):(g=0,m=1);let v=p-g+h,M=x-m+h,y=p-1+2*h,w=x-1+2*h,S=l&255,R=c&255,P=this.perm[S+this.perm[R]]%12,b=this.perm[S+g+this.perm[R+m]]%12,_=this.perm[S+1+this.perm[R+1]]%12,I=.5-p*p-x*x;I<0?n=0:(I*=I,n=I*I*this._dot(this.grad3[P],p,x));let F=.5-v*v-M*M;F<0?i=0:(F*=F,i=F*F*this._dot(this.grad3[b],v,M));let N=.5-y*y-w*w;return N<0?s=0:(N*=N,s=N*N*this._dot(this.grad3[_],y,w)),70*(n+i+s)}noise3d(t,e,n){let i,s,r,a,c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),d=Math.floor(e+c),u=Math.floor(n+c),f=1/6,p=(h+d+u)*f,x=h-p,g=d-p,m=u-p,v=t-x,M=e-g,y=n-m,w,S,R,P,b,_;v>=M?M>=y?(w=1,S=0,R=0,P=1,b=1,_=0):v>=y?(w=1,S=0,R=0,P=1,b=0,_=1):(w=0,S=0,R=1,P=1,b=0,_=1):M<y?(w=0,S=0,R=1,P=0,b=1,_=1):v<y?(w=0,S=1,R=0,P=0,b=1,_=1):(w=0,S=1,R=0,P=1,b=1,_=0);let I=v-w+f,F=M-S+f,N=y-R+f,U=v-P+2*f,B=M-b+2*f,T=y-_+2*f,j=v-1+3*f,O=M-1+3*f,X=y-1+3*f,st=h&255,lt=d&255,$=u&255,ft=this.perm[st+this.perm[lt+this.perm[$]]]%12,zt=this.perm[st+w+this.perm[lt+S+this.perm[$+R]]]%12,Qt=this.perm[st+P+this.perm[lt+b+this.perm[$+_]]]%12,W=this.perm[st+1+this.perm[lt+1+this.perm[$+1]]]%12,Z=.6-v*v-M*M-y*y;Z<0?i=0:(Z*=Z,i=Z*Z*this._dot3(this.grad3[ft],v,M,y));let ot=.6-I*I-F*F-N*N;ot<0?s=0:(ot*=ot,s=ot*ot*this._dot3(this.grad3[zt],I,F,N));let xt=.6-U*U-B*B-T*T;xt<0?r=0:(xt*=xt,r=xt*xt*this._dot3(this.grad3[Qt],U,B,T));let mt=.6-j*j-O*O-X*X;return mt<0?a=0:(mt*=mt,a=mt*mt*this._dot3(this.grad3[W],j,O,X)),32*(i+s+r+a)}noise4d(t,e,n,i){let s=this.grad4,r=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,d,u,f,p,x=(t+e+n+i)*l,g=Math.floor(t+x),m=Math.floor(e+x),v=Math.floor(n+x),M=Math.floor(i+x),y=(g+m+v+M)*c,w=g-y,S=m-y,R=v-y,P=M-y,b=t-w,_=e-S,I=n-R,F=i-P,N=b>_?32:0,U=b>I?16:0,B=_>I?8:0,T=b>F?4:0,j=_>F?2:0,O=I>F?1:0,X=N+U+B+T+j+O,st=r[X][0]>=3?1:0,lt=r[X][1]>=3?1:0,$=r[X][2]>=3?1:0,ft=r[X][3]>=3?1:0,zt=r[X][0]>=2?1:0,Qt=r[X][1]>=2?1:0,W=r[X][2]>=2?1:0,Z=r[X][3]>=2?1:0,ot=r[X][0]>=1?1:0,xt=r[X][1]>=1?1:0,mt=r[X][2]>=1?1:0,Wt=r[X][3]>=1?1:0,fe=b-st+c,z=_-lt+c,ae=I-$+c,Ht=F-ft+c,Ot=b-zt+2*c,Tt=_-Qt+2*c,le=I-W+2*c,Nt=F-Z+2*c,jt=b-ot+3*c,ge=_-xt+3*c,xe=I-mt+3*c,L=F-Wt+3*c,A=b-1+4*c,k=_-1+4*c,q=I-1+4*c,J=F-1+4*c,G=g&255,ct=m&255,it=v&255,Mt=M&255,wt=a[G+a[ct+a[it+a[Mt]]]]%32,rt=a[G+st+a[ct+lt+a[it+$+a[Mt+ft]]]]%32,dt=a[G+zt+a[ct+Qt+a[it+W+a[Mt+Z]]]]%32,Pt=a[G+ot+a[ct+xt+a[it+mt+a[Mt+Wt]]]]%32,Et=a[G+1+a[ct+1+a[it+1+a[Mt+1]]]]%32,pt=.6-b*b-_*_-I*I-F*F;pt<0?h=0:(pt*=pt,h=pt*pt*this._dot4(s[wt],b,_,I,F));let Gt=.6-fe*fe-z*z-ae*ae-Ht*Ht;Gt<0?d=0:(Gt*=Gt,d=Gt*Gt*this._dot4(s[rt],fe,z,ae,Ht));let V=.6-Ot*Ot-Tt*Tt-le*le-Nt*Nt;V<0?u=0:(V*=V,u=V*V*this._dot4(s[dt],Ot,Tt,le,Nt));let ht=.6-jt*jt-ge*ge-xe*xe-L*L;ht<0?f=0:(ht*=ht,f=ht*ht*this._dot4(s[Pt],jt,ge,xe,L));let vt=.6-A*A-k*k-q*q-J*J;return vt<0?p=0:(vt*=vt,p=vt*vt*this._dot4(s[Et],A,k,q,J)),27*(h+d+u+f+p)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,i){return t[0]*e+t[1]*n+t[2]*i}_dot4(t,e,n,i,s){return t[0]*e+t[1]*n+t[2]*i+t[3]*s}};var or=class o extends Mn{constructor(t,e,n=512,i=512,s,r,a){super(),this.width=n,this.height=i,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=l0(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Ge(this.width,this.height,{type:sn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new we({defines:Object.assign({},ma.defines),uniforms:hn.clone(ma.uniforms),vertexShader:ma.vertexShader,fragmentShader:ma.fragmentShader,blending:nn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Gr,this.normalMaterial.blending=nn,this.pdMaterial=new we({defines:Object.assign({},xa.defines),uniforms:hn.clone(xa.uniforms),vertexShader:xa.vertexShader,fragmentShader:xa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new we({defines:Object.assign({},ga.defines),uniforms:hn.clone(ga.uniforms),vertexShader:ga.vertexShader,fragmentShader:ga.fragmentShader,blending:nn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new we({uniforms:hn.clone(Oi.uniforms),vertexShader:Oi.vertexShader,fragmentShader:Oi.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:$r,blendDst:co,blendEquation:jn,blendSrcAlpha:Qr,blendDstAlpha:co,blendEquationAlpha:jn}),this.blendMaterial=new we({uniforms:hn.clone(sh.uniforms),vertexShader:sh.vertexShader,fragmentShader:sh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Fl,blendSrc:$r,blendDst:co,blendEquation:jn,blendSrcAlpha:Qr,blendDstAlpha:co,blendEquationAlpha:jn}),this._fsQuad=new fi(null),this._originalClearColor=new At,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new so,this.depthTexture.format=Fs,this.depthTexture.type=Ds,this.normalRenderTarget=new Ge(this.width,this.height,{minFilter:en,magFilter:en,type:sn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,i=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Sd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case o.OUTPUT.Off:break;case o.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=nn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case o.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=nn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case o.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=nn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case o.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case o.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=nn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case o.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=nn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,i,s){t.getClearColor(this._originalClearColor);let r=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i!=null&&(t.setClearColor(i),t.setClearAlpha(s||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(r)}_renderOverride(t,e,n,i,s){t.getClearColor(this._originalClearColor);let r=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i=e.clearColor||i,s=e.clearAlpha||s,i!=null&&(t.setClearColor(i),t.setClearAlpha(s||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(r)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new oh,n=t*t*4,i=new Uint8Array(n);for(let r=0;r<t;r++)for(let a=0;a<t;a++){let l=r,c=a;i[(r*t+a)*4]=(e.noise(l,c)*.5+.5)*255,i[(r*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,i[(r*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,i[(r*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let s=new Es(i,t,t,kn,Jn);return s.wrapS=vn,s.wrapT=vn,s.needsUpdate=!0,s}};or.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var c0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new At(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var rr=class o extends Mn{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new _t(t.x,t.y):new _t(256,256),this.clearColor=new At(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Ge(s,r,{type:sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Ge(s,r,{type:sn});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Ge(s,r,{type:sn});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),r=Math.round(r/2)}let a=c0;this.highPassUniforms=hn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new we({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new _t(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=hn.clone(Oi.uniforms),this.blendMaterial=new we({uniforms:this.copyUniforms,vertexShader:Oi.vertexShader,fragmentShader:Oi.fragmentShader,blending:Jr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new At,this._oldClearAlpha=1,this._basic=new Pn,this._fsQuad=new fi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new _t(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=o.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=o.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new we({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new _t(.5,.5)},direction:{value:new _t(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new we({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};rr.BlurDirectionX=new _t(1,0);rr.BlurDirectionY=new _t(0,1);var va={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var rh=class extends Mn{constructor(){super(),this.uniforms=hn.clone(va.uniforms),this.material=new Vr({name:va.name,uniforms:this.uniforms,vertexShader:va.vertexShader,fragmentShader:va.fragmentShader}),this._fsQuad=new fi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},de.getTransfer(this._outputColorSpace)===Me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ql?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Xl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Yo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===jl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Zl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Yl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ya={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new _t(1/1024,1/512)}},vertexShader:`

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

		}`},Ma={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new _t(1/1024,1/512)}},vertexShader:`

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

		}`},ah={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new _t(1/1024,1/512)}},vertexShader:`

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

		}`};var lh=class extends Mn{constructor(){super(),this._edgesRT=new Ge(1,1,{depthBuffer:!1,type:sn}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new Ge(1,1,{depthBuffer:!1,type:sn}),this._weightsRT.texture.name="SMAAPass.weights";let t=this,e=new Image;e.src=this._getAreaTexture(),e.onload=function(){t._areaTexture.needsUpdate=!0},this._areaTexture=new mn,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=e,this._areaTexture.minFilter=Zn,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){t._searchTexture.needsUpdate=!0},this._searchTexture=new mn,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=n,this._searchTexture.magFilter=en,this._searchTexture.minFilter=en,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=hn.clone(ya.uniforms),this._materialEdges=new we({defines:Object.assign({},ya.defines),uniforms:this._uniformsEdges,vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader}),this._uniformsWeights=hn.clone(Ma.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new we({defines:Object.assign({},Ma.defines),uniforms:this._uniformsWeights,vertexShader:Ma.vertexShader,fragmentShader:Ma.fragmentShader}),this._uniformsBlend=hn.clone(ah.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new we({uniforms:this._uniformsBlend,vertexShader:ah.vertexShader,fragmentShader:ah.fragmentShader}),this._fsQuad=new fi(null)}render(t,e,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,t.setRenderTarget(this._edgesRT),this.clear&&t.clear(),this._fsQuad.render(t),this._fsQuad.material=this._materialWeights,t.setRenderTarget(this._weightsRT),this.clear&&t.clear(),this._fsQuad.render(t),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(),this._fsQuad.render(t))}setSize(t,e){this._edgesRT.setSize(t,e),this._weightsRT.setSize(t,e),this._materialEdges.uniforms.resolution.value.set(1/t,1/e),this._materialWeights.uniforms.resolution.value.set(1/t,1/e),this._materialBlend.uniforms.resolution.value.set(1/t,1/e)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}};var ch=class extends io{constructor(){super();let t=new Ne;t.deleteAttribute("uv");let e=new St({side:yn}),n=new St,i=new es(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new tt(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new ts(t,n,6),a=new Kt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),r.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),r.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),r.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),r.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),r.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),r.setMatrixAt(5,a.matrix),this.add(r);let l=new tt(t,ar(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new tt(t,ar(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new tt(t,ar(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new tt(t,ar(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new tt(t,ar(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new tt(t,ar(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ar(o){return new Wr({color:0,emissive:16777215,emissiveIntensity:o})}var ba=new D;function pi(o,t,e,n,i,s){let r=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;ba.copy(t),ba[n]=0,ba.normalize();let c=.5*r/(r+a),h=1-ba.angleTo(o)/l;return Math.sign(ba[e])===1?h*c:a/(r+a)+c+c*(1-h)}var An=class o extends Ne{constructor(t=1,e=1,n=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,h=new D(t,e,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,x=new D,g=.5/r;for(let m=0,v=0;m<d.length;m+=3,v+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*s,d[m+1]=h.y*Math.sign(l.y)+c.y*s,d[m+2]=h.z*Math.sign(l.z)+c.z*s,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),f[v+0]=pi(x,c,"z","y",s,n),f[v+1]=1-pi(x,c,"y","z",s,e);break;case 1:x.set(-1,0,0),f[v+0]=1-pi(x,c,"z","y",s,n),f[v+1]=1-pi(x,c,"y","z",s,e);break;case 2:x.set(0,1,0),f[v+0]=1-pi(x,c,"x","z",s,t),f[v+1]=pi(x,c,"z","x",s,n);break;case 3:x.set(0,-1,0),f[v+0]=1-pi(x,c,"x","z",s,t),f[v+1]=1-pi(x,c,"z","x",s,n);break;case 4:x.set(0,0,1),f[v+0]=1-pi(x,c,"x","y",s,t),f[v+1]=1-pi(x,c,"y","x",s,e);break;case 5:x.set(0,0,-1),f[v+0]=pi(x,c,"x","y",s,t),f[v+1]=1-pi(x,c,"y","x",s,e);break}}static fromJSON(t){return new o(t.width,t.height,t.depth,t.segments,t.radius)}};var Ed=1337;function ut(){return Ed=Ed*16807%2147483647,(Ed-1)/2147483646}function hh(o,t){let e=o*374761393+t*668265263;return e=(e^e>>>13)*1274126177,e=e^e>>>16,(e>>>0)/4294967295}function h0(o){return o*o*(3-2*o)}function u0(o,t,e=1e9,n=1e9){let i=Math.floor(o),s=Math.floor(t),r=o-i,a=t-s,l=(i%e+e)%e,c=((i+1)%e+e)%e,h=(s%n+n)%n,d=((s+1)%n+n)%n,u=hh(l,h),f=hh(c,h),p=hh(l,d),x=hh(c,d),g=h0(r),m=h0(a);return u+(f-u)*g+(p-u)*m+(u-f-p+x)*g*m}function $n(o,t,e=5,n=1e9,i=1e9){let s=0,r=.5,a=1,l=0;for(let c=0;c<e;c++)s+=r*u0(o*a,t*a,n*a,i*a),l+=r,r*=.5,a*=2;return s/l}function Nn(o,t){let e=document.createElement("canvas");return e.width=o,e.height=t,e}function ti(o,{srgb:t=!0,repeat:e=[1,1],aniso:n=8}={}){let i=new En(o);return i.wrapS=i.wrapT=vn,i.repeat.set(e[0],e[1]),i.anisotropy=n,t&&(i.colorSpace=Ie),i.generateMipmaps=!0,i.minFilter=Li,i}function _a(o,t,e,n=2){let i=Nn(t,e),s=i.getContext("2d"),r=s.createImageData(t,e),a=r.data;for(let l=0;l<e;l++)for(let c=0;c<t;c++){let h=o[l*t+(c-1+t)%t],d=o[l*t+(c+1)%t],u=o[(l-1+e)%e*t+c],f=o[(l+1)%e*t+c],p=(h-d)*n,x=(f-u)*n,g=1,m=Math.hypot(p,x,g);p/=m,x/=m,g/=m;let v=(l*t+c)*4;a[v]=(p*.5+.5)*255,a[v+1]=(x*.5+.5)*255,a[v+2]=(g*.5+.5)*255,a[v+3]=255}return s.putImageData(r,0,0),i}function d0(o,t,e,n=i=>i){let i=Nn(t,e),s=i.getContext("2d"),r=s.createImageData(t,e),a=r.data;for(let l=0;l<t*e;l++){let c=Math.max(0,Math.min(255,n(o[l])*255));a[l*4]=a[l*4+1]=a[l*4+2]=c,a[l*4+3]=255}return s.putImageData(r,0,0),i}function Td(o=1024){let t=o,e=o,n=Nn(t,e),i=n.getContext("2d"),s=i.createImageData(t,e),r=s.data,a=new Float32Array(t*e),l=new Float32Array(t*e),c=6,h=t/c,d=e/1,u=[0,.37,.71,.18,.55,.86],f=[];for(let p=0;p<c*3;p++)f.push([.88+ut()*.24,ut(),ut()]);for(let p=0;p<e;p++)for(let x=0;x<t;x++){let g=Math.floor(x/h),m=(x-g*h)/h,v=(p/e+u[g])%1,M=Math.floor(v*2),y=v*2%1,w=f[(g*2+M)%f.length],S=(x+w[1]*500)/t*40,R=(p+w[2]*900)/e*2.5,P=$n(S*.15,R*2,3)*6,b=Math.sin((S+P)*3.1)*.5+.5,_=$n(x/t*160,p/e*6,3),I=.55+.25*Math.pow(b,3)+.2*_,F=u0(x/t*6+w[1]*10,p/e*3+w[2]*10);F>.86&&(I-=(F-.86)*3);let N=.64*w[0],U=.45*w[0],B=.29*w[0],T=.72+.38*I;N*=T,U*=T,B*=T;let j=Math.min(m,1-m)*h,O=Math.min(y,1-y)*(e/2),X=.6+.1*_+.05*b;j<1.5||O<1.5?(N*=.35,U*=.35,B*=.35,X=.1):(j<4||O<4)&&(X-=.15,N*=.85,U*=.85,B*=.85);let st=(p*t+x)*4;r[st]=Math.min(255,N*255),r[st+1]=Math.min(255,U*255),r[st+2]=Math.min(255,B*255),r[st+3]=255,a[p*t+x]=X,l[p*t+x]=.38+.18*_+(j<4?.3:0)-.08*b}return i.putImageData(s,0,0),{map:ti(n),normalMap:ti(_a(a,t,e,3),{srgb:!1}),roughnessMap:ti(d0(l,t,e),{srgb:!1})}}function uh(o=512,t=2,e=[.78,.77,.74]){let n=o,i=o,s=Nn(n,i),r=s.getContext("2d"),a=r.createImageData(n,i),l=a.data,c=new Float32Array(n*i),h=new Float32Array(n*i),d=n/t;for(let u=0;u<i;u++)for(let f=0;f<n;f++){let p=$n(f/n*6,u/i*6,5,6,6),x=$n(f/n*3+p*2,u/i*3,4,3,3),g=Math.pow(1-Math.abs(Math.sin((f/n+u/i+x*.8)*9)),18),m=f%d,v=u%d,M=Math.min(m,d-m,v,d-v)<2,y=.94+.08*p-.18*g,w=e[0]*y,S=e[1]*y,R=e[2]*y,P=.7+p*.05;M&&(w=.55,S=.54,R=.52,P=.2);let b=(u*n+f)*4;l[b]=w*255,l[b+1]=S*255,l[b+2]=R*255,l[b+3]=255,c[u*n+f]=P,h[u*n+f]=M?.9:.22+.15*p}return r.putImageData(a,0,0),{map:ti(s),normalMap:ti(_a(c,n,i,2),{srgb:!1}),roughnessMap:ti(d0(h,n,i),{srgb:!1})}}function f0(o=512){let t=o,e=o,n=Nn(t,e),i=n.getContext("2d"),s=i.createImageData(t,e),r=s.data;for(let a=0;a<e;a++)for(let l=0;l<t;l++){let c=$n(l/t*4,a/e*4,6,4,4),h=Math.sin((l/t*2+a/e*1+c*3.2)*Math.PI*2),u=.95-(Math.pow(1-Math.abs(h),14)*.5+Math.pow(1-Math.abs(Math.sin((l/t*5-a/e*3+c*4)*6.28)),40)*.3)*.45+(c-.5)*.05,f=(a*t+l)*4;r[f]=u*242,r[f+1]=u*240,r[f+2]=u*236,r[f+3]=255}return i.putImageData(s,0,0),{map:ti(n)}}function gn(o=[.55,.56,.52],t=512,e=90){let n=t,i=t,s=Nn(n,i),r=s.getContext("2d"),a=r.createImageData(n,i),l=a.data,c=new Float32Array(n*i);for(let h=0;h<i;h++)for(let d=0;d<n;d++){let u=d/n*e*Math.PI,f=h/i*e*Math.PI,p=Math.sin(u)*.5+.5,x=Math.sin(f)*.5+.5,m=(Math.floor(d/n*e)+Math.floor(h/i*e))%2?p:x,v=$n(d/n*30,h/i*200,3,30,200)*.6+$n(d/n*200,h/i*30,3,200,30)*.4,M=.78+.2*m+.12*(v-.5)+.06*($n(d/n*5,h/i*5,3,5,5)-.5),y=(h*n+d)*4;l[y]=Math.min(255,o[0]*M*255),l[y+1]=Math.min(255,o[1]*M*255),l[y+2]=Math.min(255,o[2]*M*255),l[y+3]=255,c[h*n+d]=m*.7+v*.3}return r.putImageData(a,0,0),{map:ti(s),normalMap:ti(_a(c,n,i,1.6),{srgb:!1})}}function Ad(o=[.93,.92,.89],t=512){let e=t,n=t,i=Nn(e,n),s=i.getContext("2d"),r=s.createImageData(e,n),a=r.data,l=new Float32Array(e*n);for(let c=0;c<n;c++)for(let h=0;h<e;h++){let d=$n(h/e*16,c/n*16,5,16,16),u=.97+(d-.5)*.06,f=(c*e+h)*4;a[f]=o[0]*u*255,a[f+1]=o[1]*u*255,a[f+2]=o[2]*u*255,a[f+3]=255,l[c*e+h]=d}return s.putImageData(r,0,0),{map:ti(i),normalMap:ti(_a(l,e,n,.6),{srgb:!1})}}function p0(o=1024){let t=o,e=o,n=Nn(t,e),i=n.getContext("2d"),s=i.createImageData(t,e),r=s.data,a=new Float32Array(t*e);for(let l=0;l<e;l++)for(let c=0;c<t;c++){let h=c/t,d=l/e,u=$n(h*300,d*300,2)*.6+$n(h*60,d*60,3)*.4,f=Math.sin((h*3+Math.sin(d*7)*.12)*Math.PI*2),p=Math.min(h,1-h,d,1-d),x;p<.035?x=[.18,.17,.16]:p<.045?x=[.82,.78,.7]:f>.82?x=[.62,.42,.3]:f<-.88?x=[.3,.33,.32]:x=[.84,.8,.72];let g=.78+.35*u,m=(l*t+c)*4;r[m]=Math.min(255,x[0]*g*255),r[m+1]=Math.min(255,x[1]*g*255),r[m+2]=Math.min(255,x[2]*g*255),r[m+3]=255,a[l*t+c]=u}return i.putImageData(s,0,0),{map:ti(n,{repeat:[1,1]}),normalMap:ti(_a(a,t,e,3),{srgb:!1,repeat:[1,1]})}}function m0(o=3072,t=1152){let e=Nn(o,t),n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#8fb8e6"),i.addColorStop(.55,"#cfe0ee"),i.addColorStop(.8,"#eee6da"),i.addColorStop(1,"#d9d2c6"),n.fillStyle=i,n.fillRect(0,0,o,t);for(let c=0;c<26;c++){let h=ut()*o,d=ut()*t*.4,u=40+ut()*120,f=n.createRadialGradient(h,d,0,h,d,u);f.addColorStop(0,"rgba(255,255,255,0.55)"),f.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=f,n.beginPath(),n.ellipse(h,d,u*2.2,u*.6,0,0,7),n.fill()}let s=[[196,188,172],[150,160,172],[120,132,150],[176,150,128],[210,206,198],[96,112,130]],r=[212,222,232],a=[[.6,.62,1.25],[.7,.38,1],[.83,.1,.8]];for(let[c,h,d]of a){let u=-20;for(;u<o;){let p=50+ut()*140,x=t*(.1+ut()*.42)*d,g=s[Math.floor(ut()*s.length)],m=(_,I)=>`rgb(${(_[0]*(1-h)+r[0]*h)*I|0},${(_[1]*(1-h)+r[1]*h)*I|0},${(_[2]*(1-h)+r[2]*h)*I|0})`,v=t*c-x,M=p*(.18+ut()*.12),y=n.createLinearGradient(0,v,0,t*c);y.addColorStop(0,m(g,1.06)),y.addColorStop(1,m(g,.9)),n.fillStyle=y,n.fillRect(u,v,p-M,x+t),n.fillStyle=m(g,.72+h*.2),n.fillRect(u+p-M,v,M,x+t),n.fillStyle=m(g,.8),n.fillRect(u+p*.2,v-6,p*.25,6);let w=ut()<.35,S=w?7:5,R=w?8:6,P=w?9:10,b=w?11:13;for(let _=v+7;_<t*c;_+=b)for(let I=u+5;I<u+p-6;I+=P){let F=I>u+p-M,N=ut()<.04,U=1-(_-v)/(x+1)*.3,B=N?250:(150+60*U)*(F?.7:1),T=N?220:(175+55*U)*(F?.72:1),j=N?160:(200+45*U)*(F?.75:1);n.fillStyle=m([B,T,j],1),n.fillRect(I,_,S,R)}n.globalAlpha=.12,n.fillStyle="#000";for(let _=v+7+R;_<t*c;_+=b)n.fillRect(u,_,p,1);n.globalAlpha=1,u+=p+ut()*14}let f=n.createLinearGradient(0,t*c-t*.15,0,t*c);f.addColorStop(0,"rgba(220,228,236,0)"),f.addColorStop(1,`rgba(220,228,236,${.35*h+.1})`),n.fillStyle=f,n.fillRect(0,t*c-t*.15,o,t*.15)}n.globalAlpha=1;for(let c=0;c<60;c++){let h=ut()*o,d=t*(.86+ut()*.08),u=20+ut()*40;n.fillStyle=`rgba(${60+ut()*30},${85+ut()*30},${50+ut()*20},0.95)`,n.beginPath(),n.arc(h,d,u,0,7),n.fill()}let l=new En(e);return l.colorSpace=Ie,l.anisotropy=8,l}function lr(o,t=256,e=.35,n=0){let i=t,s=Nn(i,i),r=s.getContext("2d"),a=r.createImageData(i,i),l=a.data,c=ut()*100,h=ut()*100;for(let u=0;u<i;u++)for(let f=0;f<i;f++){let p=f/i-.5,x=u/i-.5,g=Math.atan2(x,p),m=Math.hypot(p,x)*2,v=.7+e*($n(Math.cos(g)*2+c,Math.sin(g)*2+h,4)-.5)*2,M=Math.max(0,Math.min(1,(v-m)*6)),y=$n(p*20+c,x*20+h,4);n&&(M*=y>.5-n*.3?1:.3);let w=(u*i+f)*4;l[w]=o[0]*255*(.8+.4*y),l[w+1]=o[1]*255*(.8+.4*y),l[w+2]=o[2]*255*(.8+.4*y),l[w+3]=M*255}r.putImageData(a,0,0);let d=new En(s);return d.colorSpace=Ie,d}function g0(){let t=Nn(128,128),e=t.getContext("2d");e.fillStyle="rgba(70,50,30,0.85)",e.beginPath(),e.ellipse(64,80,26,22,0,0,7),e.fill();for(let[i,s,r]of[[30,44,11],[52,30,11],[76,30,11],[98,44,11]])e.beginPath(),e.ellipse(i,s,r*.85,r,0,0,7),e.fill();let n=new En(t);return n.colorSpace=Ie,n}function Rd(){let t=Nn(256,256),e=t.getContext("2d"),n=e.createLinearGradient(0,0,256,256);n.addColorStop(0,"#3f6b2c"),n.addColorStop(1,"#25451b"),e.fillStyle=n,e.beginPath(),e.moveTo(128,6),e.bezierCurveTo(230,40,240,170,128,250),e.bezierCurveTo(16,170,26,40,128,6),e.fill(),e.strokeStyle="rgba(190,210,140,0.55)",e.lineWidth=3,e.beginPath(),e.moveTo(128,10),e.lineTo(128,248),e.stroke(),e.lineWidth=1.5;for(let s=0;s<9;s++){let r=40+s*22;e.beginPath(),e.moveTo(128,r),e.quadraticCurveTo(160,r-6,200-s*4,r-22),e.stroke(),e.beginPath(),e.moveTo(128,r),e.quadraticCurveTo(96,r-6,56+s*4,r-22),e.stroke()}let i=new En(t);return i.colorSpace=Ie,i}function dh(){let t=Nn(256,64),e=t.getContext("2d");e.fillStyle="#f4f2ee",e.fillRect(0,0,256,64),e.fillStyle="rgba(0,0,0,0.05)";for(let i=0;i<256;i+=8)for(let s=4;s<64;s+=8)e.beginPath(),e.arc(i+4,s,1.4,0,7),e.fill();e.fillStyle="rgba(0,0,0,0.08)";for(let i=0;i<256;i+=64)e.fillRect(i,0,1,64);let n=new En(t);return n.colorSpace=Ie,n.wrapS=vn,n}function wa(o=0){let n=Nn(512,640),i=n.getContext("2d");if(i.fillStyle="#efe9df",i.fillRect(0,0,512,640),o===0){let r=["#c96f4a","#2f4a5a","#e0b65a","#8aa39b"];for(let a=0;a<7;a++)i.fillStyle=r[a%4],i.globalAlpha=.85,i.beginPath(),i.arc(80+ut()*350,80+ut()*480,40+ut()*110,0,7),i.fill()}else{i.strokeStyle="#222",i.lineWidth=6,i.globalAlpha=.9,i.beginPath(),i.moveTo(40,500);for(let r=0;r<12;r++)i.lineTo(40+r*40,300+Math.sin(r*1.3)*120);i.stroke(),i.fillStyle="#c4553b",i.beginPath(),i.arc(360,180,70,0,7),i.fill()}let s=new En(n);return s.colorSpace=Ie,s}function x0(){let e=Nn(512,288),n=e.getContext("2d"),i=n.createLinearGradient(0,0,512,288);i.addColorStop(0,"#0d1a2a"),i.addColorStop(1,"#1d3550"),n.fillStyle=i,n.fillRect(0,0,512,288),n.fillStyle="rgba(255,255,255,0.85)",n.font="bold 30px sans-serif",n.fillText("SQUIRREL TV",40,70),n.font="20px sans-serif",n.fillStyle="rgba(255,255,255,0.6)",n.fillText("24/7 \xB7 live from the park",40,104),n.fillStyle="#8a5a35",n.beginPath(),n.ellipse(360,200,50,34,0,0,7),n.fill(),n.beginPath(),n.ellipse(310,160,40,70,-.6,0,7),n.fill();let s=new En(e);return s.colorSpace=Ie,s}var ei=(o=0,t=0,e=0)=>new D(o,t,e),He=o=>new D(o.x,o.y,o.z),fh=class{constructor(t,e,n,i){this.scene=t,this.world=e,this.mats=n,this.emit=i,this.list=[],this.shards=[],this.maxShards=260,this.time=0}add(t){let e={...t,broken:!1,held:!1,knocked:!1,chewed:0,scored:{},id:this.list.length},n=t.mesh;n.traverse(r=>{r.isMesh&&(r.castShadow=t.castShadow!==!1,r.receiveShadow=!0)}),this.scene.add(n);let i=new qt({mass:t.mass??1,material:t.physMat||this.mats.prop,linearDamping:t.linDamp??.05,angularDamping:t.angDamp??.1}),s=0;if(t.shapes.length&&t.autoCom!==!1){for(let r of t.shapes)s+=r.offset?r.offset[1]:0;s/=t.shapes.length,Math.abs(s)<.02&&(s=0)}e.com=ei(0,s,0);for(let r of t.shapes){let a=r.offset||[0,0,0];i.addShape(r.shape,new E(a[0],a[1]-s,a[2]),r.quat)}return i.position.set(t.pos[0],t.pos[1]+s,t.pos[2]),t.rotY&&i.quaternion.setFromEuler(0,t.rotY,0),t.quat&&i.quaternion.copy(t.quat),i.allowSleep=!0,i.sleepSpeedLimit=.08,i.sleepTimeLimit=.6,i.userData={prop:e},this.world.addBody(i),i.sleep(),e.body=i,e.startPos=ei(t.pos[0],t.pos[1]+s,t.pos[2]),e.lastSafe=0,i.addEventListener("collide",r=>this.onCollide(e,r)),this.list.push(e),this.sync(e),e}sync(t){t.mesh.quaternion.copy(t.body.quaternion),t.mesh.position.copy(t.body.position),t.com&&t.com.y&&t.mesh.position.sub(t.com.clone().applyQuaternion(t.mesh.quaternion))}bodyFromMesh(t){let e=t.com?t.com.clone().applyQuaternion(t.mesh.quaternion):ei();t.body.position.set(t.mesh.position.x+e.x,t.mesh.position.y+e.y,t.mesh.position.z+e.z),t.body.quaternion.set(t.mesh.quaternion.x,t.mesh.quaternion.y,t.mesh.quaternion.z,t.mesh.quaternion.w)}onCollide(t,e){if(t.broken||t.held||!t.breakable||this.time<1.5)return;let n=Math.abs(e.contact.getImpactVelocityAlongNormal());n>t.breakable.threshold&&(t.pendingBreak=Math.max(t.pendingBreak||0,n))}upness(t){let e=new E(0,1,0);return t.body.quaternion.vmult(e).y}update(t){this.time+=t;for(let e of this.list)if(!e.removed){if(e.pendingBreak){this.shatter(e,e.pendingBreak),e.pendingBreak=0;continue}if(e.held||this.sync(e),!e.knocked&&!e.held&&e.knock){let n=e.body.position.distanceTo(new E(e.startPos.x,e.startPos.y,e.startPos.z)),i=e.startPos.y-e.body.position.y>.25,s=this.upness(e)<.45;(e.knock.tip&&s||e.knock.fall&&i||e.knock.move&&n>e.knock.move)&&(e.knocked=!0,this.emit("knock",e))}e.body.position.y<-2&&(e.body.position.set(e.startPos.x,1,e.startPos.z),e.body.velocity.setZero())}for(let e of this.shards)(e.body.sleepState!==qt.SLEEPING||e.held)&&(e.held||(e.mesh.position.copy(e.body.position),e.mesh.quaternion.copy(e.body.quaternion)))}shatter(t,e=3){if(t.broken)return;t.broken=!0,t.removed=!0,this.sync(t);let n=t.mesh.position.clone(),i=new ln(t.body.quaternion.x,t.body.quaternion.y,t.body.quaternion.z,t.body.quaternion.w),s=He(t.body.velocity);this.world.removeBody(t.body),this.scene.remove(t.mesh);let r=t.breakable,a=[];if(r.lathe){let l=r.lathe,c=r.bands||(l.length>8?3:2),h=Math.ceil((l.length-1)/c);for(let d=0;d<c;d++){let u=l.slice(d*h,Math.min(l.length,(d+1)*h+1));if(u.length<2)continue;let f=ut()*1,p=r.sectors||5;for(let x=0;x<p;x++){let g=Math.PI*2/p*(.7+ut()*.6),m=new ui(u,4,f,Math.min(g,Math.PI*2-(f-0)));f+=g,a.push({g:m,mat:r.mat})}}for(let d of r.extras||[])a.push({g:d.clone(),mat:r.extraMat||r.mat})}else{let l=r.count||9,c=r.size||.06;for(let h=0;h<l;h++){let d=new kr(c*(.5+ut()*.8),0);d.scale(1,r.flat?.25:.6+ut()*.5,.6+ut()*.8),d.translate((ut()-.5)*(r.spread||.2),ut()*(r.height||.2),(ut()-.5)*(r.spread||.2)),a.push({g:d,mat:r.mat})}}for(let l of a){let c=l.g;c.computeBoundingBox();let h=c.boundingBox.getCenter(ei()),d=c.boundingBox.getSize(ei());c.translate(-h.x,-h.y,-h.z);let u=new tt(c,l.mat);u.castShadow=!0,u.receiveShadow=!0;let f=h.clone().applyQuaternion(i).add(n);u.position.copy(f),u.quaternion.copy(i),this.scene.add(u);let p=new qt({mass:.05,material:this.mats.shard,linearDamping:.1,angularDamping:.2});p.addShape(new on(new E(Math.max(.008,d.x/2),Math.max(.006,d.y/2),Math.max(.008,d.z/2)))),p.position.set(f.x,f.y+.01,f.z),p.quaternion.set(i.x,i.y,i.z,i.w);let x=h.clone().applyQuaternion(i);x.y=0,x.normalize(),p.velocity.set(s.x*.4+x.x*(.6+ut()*1.4),Math.abs(s.y)*.2+ut()*1.6,s.z*.4+x.z*(.6+ut()*1.4)),p.angularVelocity.set((ut()-.5)*18,(ut()-.5)*18,(ut()-.5)*18),p.allowSleep=!0,p.sleepSpeedLimit=.06,p.sleepTimeLimit=.4,this.world.addBody(p);let g={mesh:u,body:p,from:t,isShard:!0,name:"a piece of "+t.name.replace(/^(the|a|an) /,"")};p.userData={shard:g},this.shards.push(g)}for(;this.shards.length>this.maxShards;){let l=this.shards.shift();this.world.removeBody(l.body),this.scene.remove(l.mesh)}this.emit("break",t,n,e)}removeShard(t){let e=this.shards.indexOf(t);e>=0&&this.shards.splice(e,1),this.world.removeBody(t.body),this.scene.remove(t.mesh)}},ph=class{constructor(t){this.scene=t,this.list=[],this.tex={soil:[lr([.22,.15,.09],256,.5,.4),lr([.25,.17,.1],256,.6,.5)],water:[lr([.55,.6,.65],256,.4)],mud:[lr([.3,.2,.12],128,.5)],paw:[g0()],trash:[lr([.45,.4,.3],128,.7,.6)]},this.geo=new Ae(1,1),this.geo.rotateX(-Math.PI/2)}add(t,e,n,i,s=.5,r=5,a=ut()*6.28){let l=this.tex[t],c=t==="water",h=new St({map:l[Math.floor(ut()*l.length)],transparent:!0,depthWrite:!1,roughness:c?.05:.95,metalness:0,opacity:c?.55:.95,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),d=new tt(this.geo,h);d.position.set(e,n+.003+this.list.length*1e-5,i),d.rotation.y=a,d.scale.set(s,1,s*(.8+ut()*.4)),d.receiveShadow=!0,this.scene.add(d);let u={mesh:d,kind:t,weight:r,amount:1,baseOpacity:h.opacity};return this.list.push(u),this.list.length>400&&this.remove(this.list[0]),u}remove(t){this.scene.remove(t.mesh),t.mesh.material.dispose(),this.list.splice(this.list.indexOf(t),1)}clean(t,e,n,i){let s=0;for(let r of[...this.list]){let a=r.mesh.position.x-t,l=r.mesh.position.z-e;a*a+l*l<(n+r.mesh.scale.x*.4)**2&&(r.amount-=i,s++,r.mesh.material.opacity=Math.max(0,r.amount)*r.baseOpacity,r.amount<=.02&&this.remove(r))}return s}nearest(t,e,n){let i=null,s=n*n;for(let r of this.list){let a=r.mesh.position.x-t,l=r.mesh.position.z-e,c=a*a+l*l;c<s&&(s=c,i=r)}return i}},mh=class{constructor(t,e=900){this.max=e;let n=new Ae(1,1);this.mat=new St({color:16777215,roughness:.9,side:Oe,vertexColors:!1}),this.mesh=new ts(n,this.mat,e),this.mesh.instanceColor=new Ts(new Float32Array(e*3),3),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,t.add(this.mesh),this.p=[],this.m=new he,this.q=new ln,this.e=new cn,this.s=ei(),this.onLand=null}spawn(t,e,n,i={}){for(let s=0;s<n;s++){this.p.length>=this.max&&this.p.shift();let r=i.speed??2,a=i.color||[1,1,1],l=.85+ut()*.3;this.p.push({kind:t,pos:e.clone().add(ei((ut()-.5)*(i.spread||.1),ut()*.05,(ut()-.5)*(i.spread||.1))),vel:ei((ut()-.5)*r,ut()*r*(i.up??1),(ut()-.5)*r).add(i.vel||ei()),rot:ei(ut()*6,ut()*6,ut()*6),spin:ei((ut()-.5)*10,(ut()-.5)*10,(ut()-.5)*10),size:(i.size||.03)*(.6+ut()*.8),life:i.life??3,age:0,col:[a[0]*l,a[1]*l,a[2]*l],drag:t==="feather"?3.5:t==="dust"?2:.2,grav:t==="feather"?.6:t==="dust"?-.1:9.8,floor:i.floor??0,landed:!1})}}update(t){let e=performance.now()*.001,n=0;for(let i=this.p.length-1;i>=0;i--){let s=this.p[i];if(s.age+=t,s.age>s.life){this.p.splice(i,1);continue}s.landed||(s.vel.y-=s.grav*t,s.vel.multiplyScalar(Math.exp(-s.drag*t)),s.kind==="feather"&&(s.vel.x+=Math.sin(e*3+i)*t*.8,s.vel.z+=Math.cos(e*2.3+i)*t*.8),s.pos.addScaledVector(s.vel,t),s.rot.addScaledVector(s.spin,t),s.pos.y<s.floor+.004&&(s.pos.y=s.floor+.004,s.kind==="dust"?s.age=s.life:(s.landed=!0,s.rot.x=-Math.PI/2,s.rot.z=0,this.onLand&&this.onLand(s))))}for(let i of this.p){let s=i.kind==="dust"?1-i.age/i.life:Math.min(1,(i.life-i.age)*2);this.e.set(i.rot.x,i.rot.y,i.rot.z),this.q.setFromEuler(this.e);let r=i.size*(i.kind==="dust"?1+i.age*3:1)*Math.max(.01,s);this.s.set(r,i.kind==="feather"?r*2.2:r,r),this.m.compose(i.pos,this.q,this.s),this.mesh.setMatrixAt(n,this.m),this.mesh.instanceColor.setXYZ(n,i.col[0],i.col[1],i.col[2]),n++}this.mesh.count=n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}},gh=class{constructor(t){this.max=700,this.pts=[];let e=new Ue;e.setAttribute("position",new Ye(new Float32Array(this.max*2*3),3)),e.setAttribute("normal",new Ye(new Float32Array(this.max*2*3),3)),e.setAttribute("uv",new Ye(new Float32Array(this.max*2*2),2));let n=[];for(let s=0;s<this.max-1;s++){let r=s*2;n.push(r,r+2,r+1,r+1,r+2,r+3)}e.setIndex(n),e.setDrawRange(0,0);let i=dh();i.repeat.set(1,1),this.mesh=new tt(e,new St({map:i,roughness:.95,side:Oe,polygonOffset:!0,polygonOffsetFactor:-1})),this.mesh.receiveShadow=!0,this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),this.length=0}add(t,e){let n=this.pts[this.pts.length-1];if(n&&n.distanceTo(t)<.09||this.pts.length>=this.max)return 0;let i=n?n.distanceTo(t):0,s=t.clone();return s.y=e+.004+Math.max(0,Math.sin(this.pts.length*1.7))*.01,this.pts.push(s),this.length+=i,this.rebuild(),i}eatNear(t,e,n){let i=0;for(let s=this.pts.length-1;s>=0;s--){let r=this.pts[s];(r.x-t)**2+(r.z-e)**2<n*n&&(this.pts.splice(s,1),i++)}return i&&(this.length=Math.max(0,this.length-i*.1),this.rebuild()),i}visibleLength(){return this.pts.length*.1}rebuild(){let t=this.mesh.geometry.attributes.position.array,e=this.mesh.geometry.attributes.normal.array,n=this.mesh.geometry.attributes.uv.array,i=this.pts.length,s=0;for(let a=0;a<i;a++){let l=this.pts[a],c=this.pts[Math.max(0,a-1)],h=this.pts[Math.min(i-1,a+1)],d=h.x-c.x,u=h.z-c.z,f=Math.hypot(d,u)||1;d/=f,u/=f;let p=.055,x=Math.sin(a*.9)*.3;t[a*6]=l.x-u*p,t[a*6+1]=l.y+x*.01,t[a*6+2]=l.z+d*p,t[a*6+3]=l.x+u*p,t[a*6+4]=l.y-x*.01,t[a*6+5]=l.z-d*p;for(let g=0;g<2;g++)e[a*6+g*3]=0,e[a*6+g*3+1]=1,e[a*6+g*3+2]=0;a>0&&(s+=this.pts[a].distanceTo(this.pts[a-1])),n[a*4]=s*2,n[a*4+1]=0,n[a*4+2]=s*2,n[a*4+3]=1}let r=this.mesh.geometry;r.attributes.position.needsUpdate=!0,r.attributes.normal.needsUpdate=!0,r.attributes.uv.needsUpdate=!0,r.setDrawRange(0,Math.max(0,(i-1)*6))}},xh=class{constructor(t,{cx:e,cz:n,w:i,d:s,top:r,bed:a,mat:l}){this.nx=15,this.nz=17,this.bed=a,this.geo=new Ae(i,s,this.nx-1,this.nz-1),this.geo.rotateX(-Math.PI/2),this.mesh=new tt(this.geo,l),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh);let c=this.geo.attributes.position;this.p=[],this.o=[];for(let h=0;h<c.count;h++){let d=c.getX(h)+e,u=c.getZ(h)+n,f=r+.04,p=Math.max(a.x0-d,d-a.x1,0),x=Math.max(a.z0-u,u-a.z1,0);(p>0||x>0)&&(f=r-Math.max(p,x)*1),this.p.push(ei(d,f,u)),this.o.push(ei(d,f,u))}this.rest=i/(this.nx-1),this.restZ=s/(this.nz-1),this.grab=-1,this.dogSpheres=[];for(let h=0;h<40;h++)this.step(1/60);for(let h=0;h<this.p.length;h++)this.o[h].copy(this.p[h]);this.write()}idx(t,e){return e*this.nx+t}nearestIndex(t,e){let n=-1,i=e*e;for(let s=0;s<this.p.length;s++){let r=this.p[s].distanceToSquared(t);r<i&&(i=r,n=s)}return n}offBedFraction(){let t=this.bed,e=0;for(let n of this.p)(n.x<t.x0||n.x>t.x1||n.z<t.z0||n.z>t.z1||n.y<t.top-.15)&&e++;return e/this.p.length}step(t,e){let n=-9.8*t*t;for(let s=0;s<this.p.length;s++){if(s===this.grab&&e)continue;let r=this.p[s],a=this.o[s],l=(r.x-a.x)*.97,c=(r.y-a.y)*.97,h=(r.z-a.z)*.97;a.copy(r),r.x+=l,r.y+=c+n,r.z+=h}this.grab>=0&&e&&(this.p[this.grab].copy(e),this.o[this.grab].copy(e));let i=this.bed;for(let s=0;s<5;s++){for(let r=0;r<this.nz;r++)for(let a=0;a<this.nx;a++){let l=this.idx(a,r);a<this.nx-1&&this.constrain(l,this.idx(a+1,r),this.rest),r<this.nz-1&&this.constrain(l,this.idx(a,r+1),this.restZ),a<this.nx-2&&s%2===0&&this.constrain(l,this.idx(a+2,r),this.rest*2,.3),r<this.nz-2&&s%2===0&&this.constrain(l,this.idx(a,r+2),this.restZ*2,.3)}for(let r=0;r<this.p.length;r++){let a=this.p[r];if(a.y<.012){a.y=.012;let c=this.o[r];c.x+=(a.x-c.x)*.5,c.z+=(a.z-c.z)*.5}let l=.03;if(a.x>i.x0-l&&a.x<i.x1+l&&a.z>i.z0-l&&a.z<i.z1+l&&a.y<i.top+.02&&a.y>.12){let c=i.top+.02-a.y,h=a.x-(i.x0-l),d=i.x1+l-a.x,u=a.z-(i.z0-l),f=i.z1+l-a.z,p=Math.min(c,h,d,u,f);if(p===c){a.y=i.top+.02;let x=this.o[r];x.x+=(a.x-x.x)*.3,x.z+=(a.z-x.z)*.3}else p===h?a.x=i.x0-l:p===d?a.x=i.x1+l:p===u?a.z=i.z0-l:a.z=i.z1+l}for(let c of this.dogSpheres){let h=a.x-c.x,d=a.y-c.y,u=a.z-c.z,f=h*h+d*d+u*u;if(f<c.r*c.r&&f>1e-8){let p=Math.sqrt(f),x=(c.r-p)/p;a.x+=h*x,a.y+=d*x,a.z+=u*x}}}this.grab>=0&&e&&this.p[this.grab].copy(e)}}constrain(t,e,n,i=1){let s=this.p[t],r=this.p[e],a=r.x-s.x,l=r.y-s.y,c=r.z-s.z,h=Math.hypot(a,l,c)||1e-6;if(h<n*.9&&i<1)return;let d=(h-n)/h*.5*i,u=t===this.grab?0:1,f=e===this.grab?0:1,p=u+f||1;s.x+=a*d*2*u/p,s.y+=l*d*2*u/p,s.z+=c*d*2*u/p,r.x-=a*d*2*f/p,r.y-=l*d*2*f/p,r.z-=c*d*2*f/p}write(){let t=this.geo.attributes.position;for(let e=0;e<this.p.length;e++)t.setXYZ(e,this.p[e].x,this.p[e].y,this.p[e].z);t.needsUpdate=!0,this.geo.computeVertexNormals(),this.geo.computeBoundingSphere()}update(t,e){for(let i=0;i<2;i++)this.step(Math.min(t,1/30)/2*1,e);this.write()}};var bo=(o=0,t=0,e=0)=>new D(o,t,e),gt=(o,t)=>new _t(o,t),vh=(o,t,e)=>new on(new E(o/2,t/2,e/2)),Hi={x0:-7,x1:7,z0:-5,z1:5,h:2.75};function ki(o,t,e){let n={};for(let i in o){let s=o[i].clone();s.needsUpdate=!0,s.repeat.set(t,e),s.wrapS=s.wrapT=vn,n[i]=s}return n}function v0(o,t,e,n){let i={hideZones:[],colliders:[],walls:[],lamps:[],floorRegions:[],spawn:bo(-2.2,0,-1.2),spawnYaw:Math.PI},s=new oe;o.add(s);let r=Td(1024),a=new Jt({...ki(r,14/1.25,10/1.25),roughness:1,clearcoat:.25,clearcoatRoughness:.35}),l=uh(512,2,[.8,.79,.76]),c=(k,q)=>new Jt({...ki(l,k/1.2,q/1.2),roughness:1,clearcoat:.15}),h=uh(512,4,[.42,.44,.43]),d=Ad([.94,.93,.9]),u=new St({...ki(d,3,1.5),roughness:.92}),f=Ad([.55,.6,.52]),p=new St({...ki(f,3,1.5),roughness:.9}),x=new Jt({map:f0(512).map,roughness:.18,clearcoat:.5,clearcoatRoughness:.1}),g=new Jt({color:15724008,roughness:.38,clearcoat:.35,clearcoatRoughness:.3}),m=new Jt({color:4016704,roughness:.5,clearcoat:.2}),v=Td(512),M=new Jt({map:v.map,normalMap:v.normalMap,roughness:.55,clearcoat:.3}),y=new Jt({map:v.map,color:6965813,roughness:.5,clearcoat:.3}),w=new St({color:1776411,roughness:.35,metalness:.85}),S=new St({color:13148513,roughness:.28,metalness:1}),R=new St({color:12106943,roughness:.25,metalness:1}),P=gn([.6,.58,.54],512,110),b=new St({...ki(P,2,2),roughness:.95}),_=gn([.72,.52,.36],256,60),I=new St({..._,roughness:.95}),F=gn([.28,.36,.38],256,60),N=new St({...F,roughness:.95}),U=gn([.9,.88,.84],512,140),B=new St({...ki(U,2,2),roughness:.95,side:Oe}),T=new St({...ki(gn([.82,.84,.86],256,120),2,2),roughness:.95}),j=p0(1024),O=new St({...j,roughness:1}),X=new Jt({color:16777215,roughness:.02,metalness:0,transparent:!0,opacity:.12,envMapIntensity:1.5,depthWrite:!1}),st=k=>new Jt({color:k,roughness:.18,clearcoat:.8,clearcoatRoughness:.1}),lt=new Jt({color:15660789,roughness:.03,transparent:!0,opacity:.28,side:Oe,depthWrite:!1,clearcoat:1}),$=(k,q=s)=>(k.castShadow=!0,k.receiveShadow=!0,q.add(k),k),ft=(k,q,J,G,ct,it,Mt,wt=.01,rt=0)=>{let dt=wt>0?new An(k,q,J,2,Math.min(wt,k/2,q/2,J/2)):new Ne(k,q,J),Pt=new tt(dt,G);return Pt.position.set(ct,it,Mt),Pt.rotation.y=rt,$(Pt)},zt=(k,q={})=>{let J=new qt({mass:0,material:q.mat||e.static});for(let[G,ct,it,Mt,wt,rt]of k)J.addShape(vh(G,ct,it),new E(Mt,wt,rt));return t.addBody(J),i.colliders.push(J),J},Qt=new tt(new Ae(14,10),a);Qt.rotation.x=-Math.PI/2,Qt.receiveShadow=!0,s.add(Qt);let W=new qt({mass:0,material:e.floor});W.addShape(new Qc),W.quaternion.setFromEuler(-Math.PI/2,0,0),t.addBody(W);let Z=(k,q,J,G,ct)=>{let it=new tt(new Ae(q-k,G-J),ct);it.rotation.x=-Math.PI/2,it.position.set((k+q)/2,.002,(J+G)/2),it.receiveShadow=!0,s.add(it),i.floorRegions.push({x0:k,x1:q,z0:J,z1:G,type:"tile"})};Z(1.4,7,-5,1,c(5.6,6)),Z(1.8,7,1,5,c(5.2,4)),Z(-1.5,1.8,2.2,5,new Jt({...ki(h,3.3/.6,2.8/.6),roughness:1,clearcoat:.2}));let ot=new tt(new Ae(3.4,2.5),O);ot.rotation.x=-Math.PI/2,ot.rotation.z=Math.PI/2,ot.position.set(-4.6,.006,-1.9),ot.receiveShadow=!0,s.add(ot),i.floorRegions.push({x0:-5.85,x1:-3.35,z0:-3.6,z1:-.2,type:"rug"});let xt=Hi.h,mt=(k,q,J,G,ct=u,it=.12,Mt=xt,wt=0)=>{let rt=Math.hypot(J-k,G-q),dt=new tt(new Ne(rt,Mt,it),ct);dt.position.set((k+J)/2,wt+Mt/2,(q+G)/2),dt.rotation.y=-Math.atan2(G-q,J-k),$(dt);let Pt=new qt({mass:0,material:e.static});Pt.addShape(vh(rt,Mt,it)),Pt.position.copy(dt.position),Pt.quaternion.copy(dt.quaternion),t.addBody(Pt),i.walls.push(dt),wt===0&&Mt>1&&(i.wallSegs||=[]).push([k,q,J,G]);let Et=new tt(new Ne(rt,.08,it+.02),g);return Et.position.copy(dt.position),Et.position.y=wt+.04+(wt>0,0),Et.rotation.copy(dt.rotation),wt===0&&$(Et),dt};mt(-7,-5.06,7,-5.06,u,.12,.12,0),mt(-7,-5.06,7,-5.06,u,.12,.2,2.55);for(let k=-7;k<=7.01;k+=1.75){let q=new tt(new Ne(.06,2.45,.1),w);q.position.set(k,1.33,-5.04),$(q)}let Wt=new tt(new Ne(14,.05,.08),w);Wt.position.set(0,2.1,-5.04),$(Wt);let fe=new tt(new Ae(14,2.45),X);fe.position.set(0,1.33,-5.02),fe.castShadow=!1,s.add(fe);let z=new qt({mass:0,material:e.static});z.addShape(vh(14,2.6,.1)),z.position.set(0,1.3,-5.06),t.addBody(z);let ae=new tt(new Ae(40,15),new Pn({map:m0(),toneMapped:!0}));ae.position.set(0,2.5,-16),s.add(ae);let Ht=new tt(new Ne(14,.15,2),new St({color:10131088,roughness:.9}));Ht.position.set(0,-.08,-6.1),Ht.receiveShadow=!0,s.add(Ht);let Ot=new tt(new Ne(14,.04,.04),w);Ot.position.set(0,1,-7.05),$(Ot);for(let k=-7;k<=7;k+=.12){let q=new tt(new Ne(.015,1,.015),w);q.position.set(k,.5,-7.05),s.add(q)}mt(-7.06,-5,-7.06,5,p),mt(7.06,-5,7.06,5),mt(-7,5.06,7,5.06),mt(-7,1,-2.7,1),mt(-1.7,1,-1.44,1),mt(-2.7,1,-1.7,1,u,.12,.6,2.15),mt(-1.5,1,-1.5,5),mt(-1.5,2.2,-.7,2.2),mt(.2,2.2,1.8,2.2),mt(-.7,2.2,.2,2.2,u,.12,.6,2.15),mt(1.8,2.2,1.8,5),i.interiorWalls=i.walls.slice(-9);for(let[k,q,J,G]of[[-7.7,0,1.2,12],[7.7,0,1.2,12],[0,5.7,16,1.2],[0,-5.7,16,1.2]]){let ct=new qt({mass:0,material:e.static});ct.addShape(vh(J,6,G)),ct.position.set(k,3,q),t.addBody(ct)}let Tt=new Kt;Tt.position.set(4,0,4.98),s.add(Tt);let le=ft(.95,2.15,.05,new Jt({color:3093811,roughness:.45,clearcoat:.3}),0,0,0,.005);s.remove(le),Tt.add(le),le.position.set(.475,1.075,0);let Nt=new tt(new ye(.012,.012,.16,10),S);Nt.rotation.z=Math.PI/2,Nt.position.set(.82,1,-.05),le.add(Nt),i.door=Tt,i.doorPos=bo(4.45,0,4.7),ft(.06,2.2,.16,g,3.97,1.1,5,0),ft(.06,2.2,.16,g,4.98,1.1,5,0),ft(1.07,.06,.16,g,4.475,2.2,5,0);let jt=new tt(new Ae(.9,.55),new St({...gn([.35,.3,.24],256,40),roughness:1}));jt.rotation.x=-Math.PI/2,jt.position.set(4.47,.008,4.55),jt.receiveShadow=!0,s.add(jt);{let J=new oe;J.position.set(-3.2,0,-1.9),s.add(J);let G=(ct,it,Mt,wt,rt,dt,Pt=b,Et=.06)=>{let pt=ft(ct,it,Mt,Pt,wt,rt,dt,Et);return s.remove(pt),J.add(pt),pt};G(.95,.2,2.5,0,.22,0,b,.05),G(.82,.14,1.16,-.05,.38,-.6,b,.07),G(.82,.14,1.16,-.05,.38,.6,b,.07),G(.25,.5,2.5,.37,.55,0,b,.1),G(.95,.35,.2,0,.42,-1.25,b,.08),G(.95,.35,.2,0,.42,1.25,b,.08);for(let[ct,it]of[[-.4,-1.15],[.4,-1.15],[-.4,1.15],[.4,1.15]])G(.04,.12,.04,ct,.06,it,y,.01);zt([[.95,.35,2.7,-3.2,.3,-1.9],[.25,.75,2.5,-3.2+.37,.55,-1.9]]),i.hideZones.push({name:"under the sofa",x0:-3.2-.47,x1:-3.2+.47,z0:-1.9-1.3,z1:-1.9+1.3,yMax:.12}),i.sofaSeat={x0:-3.2-.48,x1:-3.2+.3,z0:-1.9-1.2,z1:-1.9+1.2,y:.45}}{ft(.75,.05,1.3,y,-4.9,.4,-1.9,.02);for(let[J,G]of[[-.32,-.6],[.32,-.6],[-.32,.6],[.32,.6]])ft(.04,.38,.04,w,-4.9+J,.19,-1.9+G,.005);zt([[.75,.05,1.3,-4.9,.4,-1.9],[.05,.38,.05,-4.9-.32,.19,-1.9-.6],[.05,.38,.05,-4.9+.32,.19,-1.9-.6],[.05,.38,.05,-4.9-.32,.19,-1.9+.6],[.05,.38,.05,-4.9+.32,.19,-1.9+.6]]),i.coffeeTop=.425}{ft(.45,.42,2,M,-6.75,.36,-1.9,.02);for(let[J,G]of[[-.15,-.9],[.15,-.9],[-.15,.9],[.15,.9]])ft(.03,.15,.03,w,-6.75+J,.075,-1.9+G,.005);zt([[.45,.42,2,-6.75,.36,-1.9]]),i.hideZones.push({name:"under the TV stand",x0:-6.75-.23,x1:-6.75+.23,z0:-1.9-1,z1:-1.9+1,yMax:.14})}{ft(1.9,.6,.45,y,-1.6,.45,-4.6,.015);for(let[J,G]of[[-.85,-.15],[.85,-.15],[-.85,.15],[.85,.15]])ft(.03,.15,.03,S,-1.6+J,.075,-4.6+G,.005);zt([[1.9,.6,.45,-1.6,.45,-4.6]]),i.hideZones.push({name:"under the sideboard",x0:-1.6-.95,x1:-1.6+.95,z0:-4.6-.23,z1:-4.6+.23,yMax:.14}),i.credenzaTop=.75}{let J=new tt(new Je(.42,.13,14,32),new St({...gn([.55,.45,.38],256,50),roughness:1}));J.rotation.x=-Math.PI/2,J.scale.set(1,.85,.9),J.position.set(-5.9,.11,.25),$(J);let G=new tt(new ye(.4,.4,.08,32),new St({...gn([.85,.8,.72],256,70),roughness:1}));G.scale.set(1,1,.85),G.position.set(-5.9,.04,.25),$(G),i.hideZones.push({name:"in your dog bed",x0:-5.9-.42,x1:-5.9+.42,z0:.25-.36,z1:.25+.36,yMax:.6}),i.dogBed=bo(-5.9,0,.25)}{let k=new tt(new Ae(.9,1.15),new St({map:wa(0),roughness:.8}));k.position.set(-6.975,1.7,-1.9),k.rotation.y=Math.PI/2,s.add(k),ft(.04,1.2,.95,w,-7.02,1.7,-1.9,.005);let q=new oe;q.position.set(-6.95,1.05,-1.9),q.rotation.y=Math.PI/2,s.add(q)}{ft(.6,.86,4.6,g,6.68,.43,-2.3,.01),ft(.64,.04,4.62,x,6.68-.02,.88,-2.3,.005);for(let it=0;it<7;it++){let Mt=-4.45+it*.66;ft(.01,.75,.003,new St({color:13618374}),6.68-.3,.45,Mt,0),ft(.02,.02,.18,w,6.68-.31,.75,Mt+.33,.005)}ft(.35,.8,4.6,g,6.82,1.85,-2.3,.01);let q=new tt(new Ae(4.6,.55),new Jt({...ki(uh(256,8,[.92,.93,.92]),4,.5),roughness:.3,clearcoat:.6}));q.position.set(6.99,1.18,-2.3),q.rotation.y=-Math.PI/2,s.add(q),ft(.5,.012,.6,new Jt({color:789516,roughness:.1,clearcoat:1}),6.68-.02,.905,-3.1,.004),ft(.01,.55,.58,new Jt({color:1118481,roughness:.15,clearcoat:1}),6.68-.305,.45,-3.1,0),ft(.42,.02,.55,R,6.68-.02,.905,-1.6,.01);let J=new tt(new Je(.12,.012,8,20,Math.PI),R);J.position.set(6.82,1.02,-1.6),J.rotation.y=Math.PI/2,$(J),ft(.75,2,.85,new St({color:13817044,roughness:.22,metalness:.75}),6.6,1,.45,.02),ft(.02,.6,.03,R,6.21,1.2,.15,.005),zt([[.64,.92,4.6,6.68,.46,-2.3],[.75,2,.85,6.6,1,.45]]),i.counterTop=.9;let G=3.9,ct=-1;ft(.95,.88,2.3,M,G,.44,ct,.01),ft(1.05,.04,2.4,x,G,.9,ct,.005),ft(.9,.06,2.2,m,G,.03,ct,0),zt([[1.05,.92,2.4,G,.46,ct]]),i.islandTop=.92;for(let it of[-1.7,-.3]){let Mt=new tt(new ye(.004,.004,.9,4),w);Mt.position.set(G,2.3,ct+it*.5+(it<-1?-.3:.3)),s.add(Mt);let wt=new tt(new Se(.16,24,12,0,Math.PI*2,0,Math.PI/2),new St({color:13148513,metalness:1,roughness:.3,side:Oe}));wt.position.set(G,1.85,Mt.position.z),$(wt);let rt=new tt(new Se(.045,12,8),new St({emissive:16767392,emissiveIntensity:6,color:16777215}));rt.position.set(G,1.83,Mt.position.z),s.add(rt),i.lamps.push({pos:bo(G,1.75,Mt.position.z),color:16763274})}i.stools=[];for(let it of[-1.8,-1,-.2])i.stools.push(bo(3.2,.33,ct+it+1-1))}{ft(1.7,.045,.9,M,1.6,.75,-3.6,.015);for(let[J,G]of[[-.75,-.38],[.75,-.38],[-.75,.38],[.75,.38]])ft(.05,.73,.05,w,1.6+J,.365,-3.6+G,.005);zt([[1.7,.045,.9,1.6,.75,-3.6],...[[-.75,-.38],[.75,-.38],[-.75,.38],[.75,.38]].map(([J,G])=>[.05,.73,.05,1.6+J,.365,-3.6+G])]),i.diningTop=.775,i.dining=bo(1.6,0,-3.6)}{ft(1.75,.28,2.15,M,-4.3,.32,3.85,.02);for(let[ct,it]of[[-.8,-1],[.8,-1],[-.8,1],[.8,1]])ft(.05,.18,.05,M,-4.3+ct,.09,3.85+it,.005);ft(1.62,.2,2,T,-4.3,.52,3.85-.02,.06),ft(1.8,1,.08,new St({...ki(gn([.42,.45,.48],256,80),2,1),roughness:1}),-4.3,.6,4.96,.03);for(let ct of[-.42,.42])ft(.6,.14,.38,T,-4.3+ct,.68,4.6,.06);zt([[1.75,.45,2.15,-4.3,.405,3.85],[1.8,1,.08,-4.3,.6,4.96]]),i.bed={x0:-4.3-.81,x1:-4.3+.81,z0:3.85-1.02,z1:3.85+.98,top:.62},i.hideZones.push({name:"under the bed",x0:-4.3-.85,x1:-4.3+.85,z0:3.85-1.05,z1:3.85+1.05,yMax:.17}),i.duvet=new xh(o,{cx:-4.3,cz:3.85-.25,w:2,d:1.75,top:.62,bed:i.bed,mat:B}),ft(.5,.5,.42,y,-5.55,.25,4.72,.015),zt([[.5,.5,.42,-5.55,.25,4.72]]),i.nightTop=.5,ft(.62,2.3,1.8,g,-6.65,1.15,2.2,.01),zt([[.62,2.3,1.8,-6.65,1.15,2.2]]);let J=new tt(new Ae(1.2,.8),new St({map:wa(1),roughness:.8}));J.position.set(-4.3,1.75,4.99),J.rotation.y=Math.PI,s.add(J);let G=new tt(new Ae(1,2.2),new St({...gn([.85,.83,.78],256,30),roughness:1}));G.rotation.x=-Math.PI/2,G.position.set(-3,.005,3.7),G.receiveShadow=!0,s.add(G)}{let J=st(16185075),G=new tt(new ui([gt(0,0),gt(.15,0),gt(.17,.25),gt(.2,.4),gt(.18,.41),gt(0,.41)],28),J);G.scale.set(1,1,1.25),G.position.set(-.2,0,4.62-.08),$(G),ft(.4,.4,.18,J,-.2,.62,4.92,.04);let ct=new tt(new Je(.16,.025,10,28),J);ct.rotation.x=-Math.PI/2,ct.scale.set(1,1.25,1),ct.position.set(-.2,.43,4.62-.08),$(ct),zt([[.42,.42,.55,-.2,.21,4.62-.05],[.42,.42,.2,-.2,.62,4.92]]);let it=new tt(new ye(.008,.008,.16,8),R);it.rotation.x=Math.PI/2,it.position.set(.35,.62,4.95),s.add(it),i.tpSpot=bo(.35,.62,4.85),ft(.5,.75,.9,m,1.5,.45,3.4,.01),ft(.52,.04,.92,x,1.5,.85,3.4,.005);let Mt=new tt(new ye(.2,.15,.12,24),J);Mt.position.set(1.48,.93,3.4),$(Mt);let wt=new tt(new Ae(.75,.9),new St({color:16777215,roughness:.02,metalness:1}));wt.position.set(1.73,1.6,3.4),wt.rotation.y=-Math.PI/2,s.add(wt),zt([[.52,.88,.92,1.5,.44,3.4]]);let rt=new tt(new Ne(.02,2,1.1),X);rt.position.set(-.75,1,4.4),s.add(rt),zt([[.04,2,1.1,-.75,1,4.4]]);let dt=new tt(new Ne(.72,.04,1.1),J);dt.position.set(-1.12,.02,4.4),$(dt)}{ft(1.1,.45,.35,M,6.3,.225,4.7,.015),zt([[1.1,.45,.35,6.3,.225,4.7]]),ft(.9,.04,.06,w,6.3,1.7,4.98,.005);let k=[gt(0,.34),gt(.05,.33),gt(.08,.3),gt(.19,.24),gt(.21,.18),gt(.19,0),gt(.2,-.3),gt(.23,-.52),gt(.22,-.55),gt(0,-.55)],q=new tt(new ui(k,40),new St({...gn([.36,.33,.3],512,120),roughness:1}));q.scale.set(1,1,.42),q.position.set(6.05,1.36,4.86),$(q);let J=new tt(new Je(.09,.02,8,24,Math.PI),q.material);J.rotation.z=Math.PI,J.position.set(6.05,1.66,4.94),J.scale.set(1,1.6,.6),$(J);let G=new tt(new An(.36,.4,.1,3,.03),new St({...gn([.82,.74,.6],256,70),roughness:1}));G.position.set(6.55,1.32,4.9),$(G);let ct=new tt(new Je(.14,.012,6,24,Math.PI),G.material);ct.position.set(6.55,1.5,4.9),$(ct);let it=new tt(new Ae(.56,.74),new St({map:wa(1),roughness:.85}));it.position.set(2.9,1.55,4.925),it.rotation.y=Math.PI,s.add(it),ft(.64,.82,.03,M,2.9,1.55,4.945,.004);let Mt=new tt(new ui([gt(0,0),gt(.06,.004),gt(.09,.03),gt(.095,.045),gt(.088,.045),gt(.055,.012),gt(0,.01)],32),new Jt({color:3095098,roughness:.35,clearcoat:.6}));Mt.position.set(2.65,.87,4.83),$(Mt);let wt=new tt(new ui([gt(0,0),gt(.05,0),gt(.07,.08),gt(.05,.2),gt(.03,.24),gt(.034,.26),gt(.025,.26)],32),new Jt({color:14273460,roughness:.7,clearcoat:.15}));wt.position.set(3.18,.87,4.83),$(wt);let rt=new St({color:12098154,roughness:.9});for(let dt=0;dt<7;dt++){let Pt=dt*.9,Et=.45+ut()*.25,pt=new tt(new ye(.003,.004,Et,4),rt);pt.position.set(3.18+Math.cos(Pt)*.03,.87+.24+Et/2-.05,4.83+Math.sin(Pt)*.03),pt.rotation.set(Math.sin(Pt)*.25,0,-Math.cos(Pt)*.25),$(pt);let Gt=new tt(new Se(.03,8,6),rt);Gt.scale.set(.6,1.6,.6),Gt.position.set(pt.position.x-Math.cos(Pt)*.25*Et/2*-1,.87+.24+Et-.05,pt.position.z+Math.sin(Pt)*.25*Et/2),$(Gt)}{let dt=new tt(new ui([gt(0,0),gt(.13,0),gt(.16,.34),gt(.15,.34),gt(0,.32)],32),new Jt({color:2829099,roughness:.6,clearcoat:.2}));dt.position.set(5.4,0,4.72),$(dt);let Pt=new St({map:Rd(),alphaTest:.5,side:Oe,roughness:.5,color:9416320});for(let Et=0;Et<9;Et++){let pt=.55+ut()*.45,Gt=new Ae(.09,pt,1,6);Gt.translate(0,pt/2,0);let V=Gt.attributes.position;for(let vt=0;vt<V.count;vt++){let Dt=V.getY(vt)/pt;V.setX(vt,V.getX(vt)*(1-Dt*.7)),V.setZ(vt,Dt*Dt*.06)}Gt.computeVertexNormals();let ht=new tt(Gt,Pt);ht.position.set(5.4+(ut()-.5)*.12,.3,4.72+(ut()-.5)*.12),ht.rotation.y=Et*.7+ut(),ht.rotation.z=(ut()-.5)*.25,ht.castShadow=!0,$(ht)}}{let dt=new St({color:1118481}),Pt=new tt(new ye(.004,.004,.55,4),dt);Pt.position.set(4.45,xt-.275,4.2),s.add(Pt);let Et=new tt(new Se(.14,24,12,0,Math.PI*2,0,Math.PI/2),new St({color:14266986,metalness:.9,roughness:.3,side:Oe}));Et.position.set(4.45,xt-.55,4.2),s.add(Et);let pt=new tt(new Se(.045,12,8),new St({emissive:16765600,emissiveIntensity:3}));pt.position.set(4.45,xt-.58,4.2),s.add(pt);let Gt=new es(16765088,1.6,4.5,2);Gt.position.set(4.45,xt-.65,4.2),s.add(Gt)}ft(1,.04,.3,y,2.9,.85,4.83,.01),ft(.03,.85,.03,w,2.45,.42,4.83,0),ft(.03,.85,.03,w,3.35,.42,4.83,0),zt([[1,.04,.3,2.9,.85,4.83]]),i.hallTop=.87}{let k=new Jt({color:15986662,roughness:.9,transparent:!0,opacity:.55,side:Oe,sheen:.6,sheenColor:new At(16777215),depthWrite:!1});for(let q of[-6.4,6.3]){let J=new Ae(1.1,2.6,40,1),G=J.attributes.position;for(let it=0;it<G.count;it++)G.setZ(it,Math.sin(G.getX(it)*22)*.05);J.computeVertexNormals();let ct=new tt(J,k);ct.position.set(q,1.32,-4.9),ct.castShadow=!1,s.add(ct)}}let ge=new Zr(16773596,4.2);ge.castShadow=!0,ge.shadow.mapSize.set(2048,2048);let xe=ge.shadow.camera;xe.left=-9,xe.right=9,xe.top=8,xe.bottom=-8,xe.near=1,xe.far=40,ge.shadow.bias=-4e-4,ge.shadow.normalBias=.02,ge.shadow.radius=3,o.add(ge),o.add(ge.target),i.sun=ge;let L=new Xr(14674165,9074016,.55);o.add(L),i.hemi=L;let A=(new Kr,null);for(let k of i.lamps){let q=new es(k.color,2.5,4.5,2);q.position.copy(k.pos),o.add(q),k.light=q}i.fills=[];for(let k of[-4.5,0,4.5]){let q=new jr(14543103,6,9,1.1,.9,1.5);q.position.set(k,2.4,-4.7),q.target.position.set(k,0,-1.5),o.add(q),o.add(q.target),i.fills.push(q)}return Zb(i,n,{ceramic:st,glassM:X,wineGlassM:lt,brass:S,blackMetal:w,steel:R,cushionM:I,cushionM2:N,oakM:M,walnutM:y,lacquer:g}),i.floorTypeAt=(k,q)=>{for(let J=i.floorRegions.length-1;J>=0;J--){let G=i.floorRegions[J];if(k>G.x0&&k<G.x1&&q>G.z0&&q<G.z1)return G.type}return"wood"},i.group=s,i}function Os(o,t,e=32){let n=new ui(o,e);return new tt(n,t)}var bn=(o,t)=>new ir(o,o,t,12);function Zb(o,t,e){let n=s=>t.add(s);{let s=[gt(0,0),gt(.07,0),gt(.11,.06),gt(.13,.16),gt(.12,.26),gt(.07,.36),gt(.05,.42),gt(.065,.47),gt(.06,.475)],r=e.ceramic(4157034),a=new oe,l=Os(s,r,40);a.add(l);let c=new St({color:14272416,roughness:1});for(let h=0;h<6;h++){let d=new tt(new ye(.004,.004,.55,4),c);d.position.set((ut()-.5)*.04,.68,(ut()-.5)*.04),d.rotation.set((ut()-.5)*.5,0,(ut()-.5)*.5),a.add(d);let u=new tt(new Se(.06,10,8),new St({color:15326400,roughness:1}));u.scale.set(.6,2.2,.6),u.position.set(d.position.x+Math.sin(d.rotation.z)*-.27,.95,d.position.z+Math.sin(d.rotation.x)*.27),a.add(u)}o.vase=n({name:"the vase",kind:"vase",mesh:a,mass:2.2,pos:[-1.05,o.credenzaTop+.001,-4.6],shapes:[{shape:bn(.12,.47),offset:[0,.235,0]}],breakable:{threshold:2.2,lathe:s,mat:r,sectors:6,bands:3,points:600,slowmo:!0,mess:"water"},knock:{fall:!0},knockPts:0,evidence:4,grab:!1})}{let s=new oe,r=new tt(new An(.3,.38,.03,2,.006),e.blackMetal);s.add(r);let a=new tt(new Ae(.24,.32),new St({map:wa(0),roughness:.5}));a.position.z=.016,s.add(a),r.position.y=.19,a.position.y=.19,s.rotation.x=-.15,n({name:"the photo frame",kind:"frame",mesh:s,mass:.6,pos:[-2.1,o.credenzaTop,-4.62],shapes:[{shape:new on(new E(.15,.19,.03)),offset:[0,.19,0]}],breakable:{threshold:2.6,count:10,size:.05,flat:!0,mat:e.glassM,points:250,spread:.3,height:.3},knock:{fall:!0},evidence:3,grabbable:!0})}let i=[9059118,3033692,14207395,3955259,2039583];for(let s=0;s<5;s++){let r=.2+ut()*.06,a=.15,l=.03+ut()*.02,c=new tt(new An(l,r,a,1,.004),new St({color:i[s],roughness:.7}));c.position.y=r/2;let h=new oe;h.add(c),n({name:"a book",kind:"book",mesh:h,mass:.4,pos:[-2.45+s*.045,o.credenzaTop,-4.6],shapes:[{shape:new on(new E(l/2,r/2,a/2)),offset:[0,r/2,0]}],knock:{fall:!0},knockPts:40,evidence:1,grabbable:!0,chewable:150})}{let s=new oe,r=[gt(0,0),gt(.2,0),gt(.23,.04),gt(.25,.42),gt(.26,.45),gt(.23,.45),gt(.22,.43)],a=e.ceramic(14209734);a.roughness=.6,a.clearcoat=.1;let l=Os(r,a,32);s.add(l);let c=new tt(new zr(.22,24),new St({color:2891540,roughness:1}));c.rotation.x=-Math.PI/2,c.position.y=.41,s.add(c);let h=new St({color:5916210,roughness:.9}),d=new St({map:Rd(),alphaTest:.5,side:Oe,roughness:.55}),u=new Ae(.2,.26);u.translate(0,.13,0);for(let f=0;f<3;f++){let p=f*2.1,x=1.1+f*.25,g=new tt(new ye(.012,.018,x,6),h);g.position.set(Math.cos(p)*.06,.42+x/2,Math.sin(p)*.06),g.rotation.z=Math.cos(p)*.12,g.rotation.x=Math.sin(p)*.12,s.add(g);for(let m=0;m<9;m++){let v=new tt(u,d),M=.42+x*(.35+m/12);v.position.set(g.position.x+Math.cos(p)*.12*(M-.4),M,g.position.z+Math.sin(p)*.12*(M-.4)),v.rotation.set(-.6-ut()*.6,m*2.4+ut(),0,"YXZ"),v.castShadow=!0,s.add(v)}}o.plant=n({name:"the big plant",kind:"plant",mesh:s,mass:6,pos:[-5.3,0,-3.65],shapes:[{shape:bn(.25,.45),offset:[0,.225,0]},{shape:bn(.3,.9),offset:[0,1.2,0]}],knock:{tip:!0},knockPts:450,evidence:12,diggable:!0,mess:"soil"})}{let s=new oe,r=new tt(new ye(.16,.18,.03,24),e.blackMetal);r.position.y=.015,s.add(r);let a=new tt(new ye(.012,.012,1.45,8),e.brass);a.position.y=.75,s.add(a);let l=new tt(new ye(.17,.23,.3,28,1,!0),new St({color:15920093,roughness:.9,side:Oe,emissive:16767392,emissiveIntensity:.25}));l.position.y=1.5,s.add(l);let c=new tt(new Se(.04,10,8),new St({emissive:16765600,emissiveIntensity:4}));c.position.y=1.45,s.add(c),o.floorLamp=n({name:"the floor lamp",kind:"lamp",mesh:s,mass:4,pos:[-3.3,0,-3.5],shapes:[{shape:bn(.17,.05),offset:[0,.025,0]},{shape:bn(.03,1.3),offset:[0,.7,0]},{shape:bn(.2,.3),offset:[0,1.5,0]}],knock:{tip:!0},knockPts:350,evidence:6,breakable:{threshold:6.5,count:8,size:.06,mat:new St({color:15920093,roughness:.9}),points:200}}),o.lampLight=new es(16763274,1.5,3.5,2),s.add(o.lampLight),o.lampLight.position.y=1.45}{let a=new An(.12,.42,.42,3,.06),l=[[-3.2+.2,.68,-1.9-.9,e.cushionM],[-3.2+.2,.68,-1.9+.9,e.cushionM2],[-3.2+.18,.66,-1.9+.1,e.cushionM]];o.cushions=[];for(let[c,h,d,u]of l){let f=new oe,p=new tt(a,u);f.add(p),p.rotation.z=.25,o.cushions.push(n({name:"a cushion",kind:"cushion",mesh:f,mass:.5,pos:[c,h,d],shapes:[{shape:new on(new E(.08,.2,.2))}],grabbable:!0,chewable:400,chewFx:"feathers",evidence:4,homeZone:o.sofaSeat,knock:{move:.7},knockPts:60,angDamp:.4}))}}{let s=new oe,r=new tt(new An(.05,.02,.19,2,.008),new St({color:1381653,roughness:.4}));r.position.y=.01,s.add(r),n({name:"the TV remote",kind:"remote",mesh:s,mass:.15,pos:[-4.8,o.coffeeTop,-1.6],rotY:.4,shapes:[{shape:new on(new E(.025,.01,.095)),offset:[0,.01,0]}],grabbable:!0,chewable:200,evidence:3,knock:{fall:!0},knockPts:30})}{let s=[gt(0,0),gt(.042,0),gt(.045,.005),gt(.046,.1),gt(.04,.1),gt(.039,.01),gt(0,.01)],r=[15921128,3100522,12935230];o.mugs=[];for(let a=0;a<3;a++){let l=e.ceramic(r[a]),c=new oe;c.add(Os(s,l,24));let h=new tt(new Je(.028,.007,8,14,Math.PI),l);h.rotation.z=-Math.PI/2,h.position.set(.046,.05,0),c.add(h),o.mugs.push(n({name:"a mug",kind:"mug",mesh:c,mass:.3,pos:[3.75+(a-1)*.12,o.islandTop,-1.5+a*.35],rotY:ut()*6,shapes:[{shape:bn(.046,.1),offset:[0,.05,0]}],breakable:{threshold:2.4,lathe:s,mat:l,sectors:4,bands:2,points:150,extras:[h.geometry]},knock:{fall:!0},evidence:2,grabbable:!0}))}}{let s=[gt(0,0),gt(.08,0),gt(.16,.05),gt(.19,.1),gt(.18,.1),gt(.15,.055),gt(0,.015)],r=e.ceramic(15328474),a=new oe;a.add(Os(s,r,32)),n({name:"the fruit bowl",kind:"bowl",mesh:a,mass:.8,pos:[4.05,o.islandTop,-.5],shapes:[{shape:bn(.17,.06),offset:[0,.03,0]}],breakable:{threshold:2.4,lathe:s,mat:r,sectors:5,bands:2,points:200},knock:{fall:!0},evidence:2});for(let l=0;l<4;l++){let c=new tt(new Se(.04,16,12),new Jt({color:l%2?11740702:9417530,roughness:.35,clearcoat:.5})),h=new oe;h.add(c),n({name:"an apple",kind:"apple",mesh:h,mass:.15,pos:[4.05+Math.cos(l*1.6)*.07,o.islandTop+.07+(l>2?.05:0),-.5+Math.sin(l*1.6)*.07],shapes:[{shape:new Us(.04)}],grabbable:!0,chewable:80,evidence:1,knock:{fall:!0},knockPts:20})}}{let s=new oe,r=new St({color:14264424,roughness:.85}),a=new St({color:10116906,roughness:.8}),l=[8367676,14174010,15779402,15185568],c=u=>{let f=new tt(new An(.13,.022,.13,2,.008),r);f.position.y=u,s.add(f);let p=new tt(new An(.135,.018,.135,2,.007),a);p.position.y=u-.002,p.scale.set(1.02,.9,1.02),s.add(p)};c(.012),c(.062),l.forEach((u,f)=>{let p=new tt(new An(.135-f*.004,.008,.135-f%2*.01,1,.003),new St({color:u,roughness:.6}));p.position.y=.027+f*.008,p.rotation.y=f*.12,s.add(p)}),s.rotation.z=0,o.sandwich=n({name:"the sandwich",kind:"sandwich",mesh:s,mass:.2,pos:[4.15,o.islandTop,-1.62],rotY:.5,shapes:[{shape:new on(new E(.065,.037,.065)),offset:[0,.037,0]}],grabbable:!0,chewable:300,chewFx:"crumbs",evidence:3,knock:{fall:!0},knockPts:30});let h=new oe,d=[16052196,15327692,14674158];for(let u=0;u<4;u++){let f=new tt(new Ne(.22-u*.012,.006,.11+u%2*.02),new St({color:d[u%3],roughness:.9}));f.position.set((u-1.5)*.02,.004+u*.006,(u%2-.5)*.02),f.rotation.y=(u-1.5)*.25,h.add(f)}o.mail=n({name:"the mail",kind:"mail",mesh:h,mass:.2,pos:[4.75,0,4.55],rotY:.3,shapes:[{shape:new on(new E(.11,.014,.07)),offset:[0,.014,0]}],grabbable:!0,chewable:250,chewFx:"paper",evidence:4})}{let s=[gt(0,0),gt(.07,0),gt(.09,.008),gt(.13,.018),gt(.135,.022),gt(.128,.022),gt(.08,.012),gt(0,.01)],r=e.ceramic(16250352);for(let[l,c]of[[-.45,-.22],[.45,-.22],[-.45,.22],[.45,.22]]){let h=new oe;h.add(Os(s,r,32)),n({name:"a plate",kind:"plate",mesh:h,mass:.4,pos:[o.dining.x+l,o.diningTop,o.dining.z+c],shapes:[{shape:bn(.13,.022),offset:[0,.011,0]}],breakable:{threshold:2.2,lathe:s,mat:r,sectors:5,bands:2,points:150},knock:{fall:!0},evidence:2})}let a=[gt(0,0),gt(.035,0),gt(.036,.004),gt(.005,.01),gt(.005,.1),gt(.03,.12),gt(.04,.17),gt(.036,.21),gt(.035,.212)];for(let[l,c]of[[-.25,-.05],[.3,.08]]){let h=new oe;h.add(Os(a,e.wineGlassM,24)),n({name:"a wine glass",kind:"glass",mesh:h,mass:.2,pos:[o.dining.x+l,o.diningTop,o.dining.z+c],shapes:[{shape:bn(.035,.21),offset:[0,.105,0]}],breakable:{threshold:1.6,lathe:a,mat:e.wineGlassM,sectors:4,bands:3,points:220},knock:{fall:!0},evidence:2,castShadow:!1})}}{let s=e.oakM;for(let[r,a,l]of[[-.45,-.6,0],[.45,-.6,0],[-.45,.6,Math.PI],[.45,.6,Math.PI]]){let c=new oe,h=new tt(new An(.44,.04,.42,2,.01),s);h.position.y=.45,c.add(h);let d=new tt(new An(.44,.3,.03,2,.01),s);d.position.set(0,.72,-.2),c.add(d);for(let[u,f]of[[-.19,-.18],[.19,-.18],[-.19,.18],[.19,.18]]){let p=new tt(new ye(.014,.012,.45,6),e.blackMetal);p.position.set(u,.225,f),c.add(p)}n({name:"a chair",kind:"chair",mesh:c,mass:4.5,pos:[o.dining.x+r,0,o.dining.z+a],rotY:l,shapes:[{shape:new on(new E(.22,.02,.21)),offset:[0,.45,0]},{shape:new on(new E(.22,.15,.015)),offset:[0,.72,-.2]},...[[-.19,-.18],[.19,-.18],[-.19,.18],[.19,.18]].map(([u,f])=>({shape:new on(new E(.015,.225,.015)),offset:[u,.225,f]}))],knock:{tip:!0},knockPts:80,evidence:2})}for(let r of o.stools){let a=new oe,l=new tt(new ye(.18,.17,.05,24),e.walnutM);l.position.y=.68,a.add(l);for(let h=0;h<4;h++){let d=new tt(new ye(.012,.014,.68,6),e.blackMetal),u=h*Math.PI/2+.78;d.position.set(Math.cos(u)*.12,.34,Math.sin(u)*.12),d.rotation.set(Math.sin(u)*-.12,0,Math.cos(u)*.12),a.add(d)}let c=new tt(new Je(.13,.008,6,20),e.blackMetal);c.rotation.x=Math.PI/2,c.position.y=.25,a.add(c),n({name:"a stool",kind:"chair",mesh:a,mass:3.5,pos:[r.x,0,r.z],shapes:[{shape:bn(.18,.05),offset:[0,.68,0]},{shape:bn(.12,.66),offset:[0,.33,0]}],knock:{tip:!0},knockPts:70,evidence:2})}}{let s=new oe,r=new tt(new ye(.16,.15,.55,24),e.steel);r.position.y=.275,s.add(r);let a=new tt(new ye(.165,.165,.03,24),e.blackMetal);a.position.y=.565,s.add(a),o.trash=n({name:"the bin",kind:"trash",mesh:s,mass:2.5,pos:[6.1,0,-4.6],shapes:[{shape:bn(.16,.58),offset:[0,.29,0]}],knock:{tip:!0},knockPts:300,evidence:8,mess:"trash"})}{let s=new Jt({color:5978662,roughness:.45,clearcoat:.4}),r=new St({color:15262422,roughness:.8});for(let[a,l]of[[5.6,.1],[5.85,-.15]]){let c=new oe,h=new tt(new As(.045,.18,6,12),s);h.rotation.x=Math.PI/2,h.scale.set(1,1,.9),h.position.y=.05,c.add(h);let d=new tt(new An(.1,.02,.28,2,.008),r);d.position.y=.01,c.add(d),n({name:"a shoe",kind:"shoe",mesh:c,mass:.4,pos:[a,0,4.2],rotY:l,shapes:[{shape:new on(new E(.05,.045,.14)),offset:[0,.045,0]}],grabbable:!0,chewable:350,evidence:6})}}{let s=new oe,r=[gt(0,0),gt(.08,0),gt(.1,.08),gt(.09,.2),gt(.03,.26),gt(.02,.3)],a=e.ceramic(9071439);s.add(Os(r,a,28));let l=new tt(new ye(.1,.14,.18,24,1,!0),new St({color:15920093,roughness:.9,side:Oe,emissive:16767392,emissiveIntensity:.3}));l.position.y=.37,s.add(l),n({name:"the bedside lamp",kind:"tlamp",mesh:s,mass:1.2,pos:[-5.62,o.nightTop,4.75],shapes:[{shape:bn(.1,.3),offset:[0,.15,0]},{shape:bn(.13,.18),offset:[0,.37,0]}],breakable:{threshold:2.3,lathe:r,mat:a,sectors:4,bands:2,points:300},knock:{fall:!0},evidence:3});let c=[gt(0,0),gt(.035,0),gt(.038,.12),gt(.034,.12),gt(.031,.006),gt(0,.006)],h=new oe;h.add(Os(c,e.wineGlassM,20));let d=new tt(new ye(.031,.03,.08,16),new Jt({color:13625072,transparent:!0,opacity:.35,roughness:0}));d.position.y=.045,h.add(d),n({name:"the water glass",kind:"glass",mesh:h,mass:.25,pos:[-5.42,o.nightTop,4.62],shapes:[{shape:bn(.037,.12),offset:[0,.06,0]}],breakable:{threshold:1.6,lathe:c,mat:e.wineGlassM,sectors:4,bands:2,points:150,mess:"water"},knock:{fall:!0},evidence:2,castShadow:!1})}{let s=new oe,r=new tt(new An(.05,.72,1.25,2,.01),new Jt({color:657930,roughness:.15,clearcoat:1}));r.position.y=.45,s.add(r);let a=new tt(new Ae(1.2,.67),new Pn({map:x0(),toneMapped:!0}));a.rotation.y=Math.PI/2,a.position.set(.026,.45,0),s.add(a);let l=new tt(new Ne(.22,.02,.4),e.blackMetal);l.position.y=.01,s.add(l);let c=new tt(new Ne(.03,.1,.06),e.blackMetal);c.position.y=.07,s.add(c),o.tv=n({name:"the TV",kind:"tv",mesh:s,mass:9,pos:[-6.78,.57,-1.9],shapes:[{shape:new on(new E(.11,.01,.2)),offset:[0,.01,0]},{shape:new on(new E(.03,.36,.62)),offset:[0,.45,0]}],breakable:{threshold:3.2,count:14,size:.12,flat:!0,mat:new Jt({color:657930,roughness:.15,clearcoat:1}),points:1200,spread:.6,height:.6,slowmo:!0},knock:{fall:!0},evidence:15})}{let s=new oe,r=new tt(new ye(.055,.055,.1,24),new St({map:dh(),roughness:.95}));r.rotation.z=Math.PI/2,s.add(r),o.tp=n({name:"the toilet paper",kind:"tp",mesh:s,mass:.15,pos:[o.tpSpot.x,o.tpSpot.y,o.tpSpot.z],shapes:[{shape:new on(new E(.05,.055,.055))}],grabbable:!0,evidence:2}),o.tp.body.type=qt.KINEMATIC,o.tp.onHolder=!0,o.tp.roll=r}{let s=new oe,r=new tt(new ye(.04,.04,.1,16),new Jt({color:15524818,roughness:.6,transmission:0,sheen:.3}));r.position.y=.05,s.add(r),n({name:"a candle",kind:"candle",mesh:s,mass:.3,pos:[-5.05,o.coffeeTop,-2.3],shapes:[{shape:bn(.04,.1),offset:[0,.05,0]}],grabbable:!0,chewable:120,knock:{fall:!0},knockPts:40,evidence:1})}}function Kb(o,t){if(t<=o[0].t)return o[0];for(let e=1;e<o.length;e++)if(t<=o[e].t){let n=o[e-1],i=o[e],s=(t-n.t)/(i.t-n.t);s=s*s*(3-2*s);let r={};for(let a in i)r[a]=(n[a]??i[a])+((i[a]??0)-(n[a]??i[a]))*s;return r}return o[o.length-1]}function mi(o,{seg:t=28,ring:e=22,capStart:n=.12,capEnd:i=.12,squareness:s=2.2}={}){let r=o.map((f,p)=>({t:p/(o.length-1),x:0,y:0,...f})),a=[],l=[],c=[],h=2/s;for(let f=0;f<=t;f++){let p=f/t,x=Kb(r,p),g=1;p<n&&(g=Math.sqrt(Math.max(0,Math.sin(p/n*Math.PI/2)))),p>1-i&&(g=Math.sqrt(Math.max(0,Math.sin((1-p)/i*Math.PI/2)))),g=Math.max(g,.001);for(let m=0;m<=e;m++){let v=m/e*Math.PI*2,M=Math.cos(v),y=Math.sin(v),w=Math.sign(M)*Math.pow(Math.abs(M),h),S=Math.sign(y)*Math.pow(Math.abs(y),h),R=x.x+w*x.w*g,P=x.y+(S>0?S*x.top:S*x.bot)*g;a.push(R,P,x.z),l.push(m/e,p)}}for(let f=0;f<t;f++)for(let p=0;p<e;p++){let x=f*(e+1)+p,g=x+e+1;c.push(x,x+1,g,g,x+1,g+1)}let d=new Ue;d.setAttribute("position",new ne(a,3)),d.setAttribute("uv",new ne(l,2)),d.setIndex(c),d.computeVertexNormals();let u=d.attributes.normal;for(let f=0;f<=t;f++){let p=f*(e+1),x=p+e,g=(u.getX(p)+u.getX(x))/2,m=(u.getY(p)+u.getY(x))/2,v=(u.getZ(p)+u.getZ(x))/2,M=Math.hypot(g,m,v)||1;u.setXYZ(p,g/M,m/M,v/M),u.setXYZ(x,g/M,m/M,v/M)}return d}var Sa=class{constructor(t,e,n,i=1,s=null){this.count=t,this.ring=e,this.radiusFn=n,this.flat=i,this.profile=s;let r=new Ue,a=t*(e+1);r.setAttribute("position",new Ye(new Float32Array(a*3),3)),r.setAttribute("normal",new Ye(new Float32Array(a*3),3));let l=[];for(let h=0;h<t;h++)for(let d=0;d<=e;d++)l.push(d/e,h/(t-1));r.setAttribute("uv",new ne(l,2));let c=[];for(let h=0;h<t-1;h++)for(let d=0;d<e;d++){let u=h*(e+1)+d,f=u+e+1;c.push(u,f,u+1,f,f+1,u+1)}r.setIndex(c),this.geometry=r,this._t=new D,this._n=new D,this._b=new D,this._up=new D}update(t,e=new D(0,1,0)){let n=this.geometry.attributes.position.array,i=this.geometry.attributes.normal.array,{ring:s,count:r}=this,a=0;for(let l=0;l<r;l++){let c=t[l],h=t[Math.max(0,l-1)],d=t[Math.min(r-1,l+1)];this._t.subVectors(d,h).normalize(),this._b.crossVectors(this._t,e),this._b.lengthSq()<1e-6&&this._b.set(1,0,0),this._b.normalize(),this._n.crossVectors(this._b,this._t).normalize();let u=this.radiusFn(l/(r-1));for(let f=0;f<=s;f++){let p=f/s*Math.PI*2,x=Math.cos(p),g=Math.sin(p),m=this._b.x*x+this._n.x*g,v=this._b.y*x+this._n.y*g,M=this._b.z*x+this._n.z*g,y=u*(Math.abs(g)>0,1),w=x,S=g;if(this.profile){let _=this.profile(x,g,l/(r-1));w=_[0],S=_[1]}let R=this._b.x*w*u+this._n.x*S*u*this.flat,P=this._b.y*w*u+this._n.y*S*u*this.flat,b=this._b.z*w*u+this._n.z*S*u*this.flat;n[a*3]=c.x+R,n[a*3+1]=c.y+P,n[a*3+2]=c.z+b,i[a*3]=m,i[a*3+1]=v,i[a*3+2]=M,a++}}this.geometry.attributes.position.needsUpdate=!0,this.profile&&this.geometry.computeVertexNormals(),this.geometry.attributes.normal.needsUpdate=!0,this.geometry.computeBoundingSphere()}};function yh({base:o=12880446,tip:t=15781775,density:e=[60,60],len:n=.03,droop:i=.6,tipAmt:s=.7,shells:r=14,clump:a=.5,sheen:l=1,comb:c=[0,0,-1],combAmt:h=.6,thin:d=1,featherDir:u=[0,-1,0],featherAmt:f=0,shadeDir:p=[0,1,0],dark:x=8013336,darkAmt:g=0,light:m=15783588,lightAmt:v=0,wave:M=.12,skinDark:y=.5,longCoat:w=0}={}){let S=new Jt({color:o,roughness:.6,sheen:l,sheenRoughness:.3,sheenColor:new At(t)});S.alphaToCoverage=!0,S.alphaTest=.5;let R={furLen:{value:n},shellsF:{value:r},furDensity:{value:new _t(...e)},droop:{value:i},tipColor:{value:new At(t)},tipAmt:{value:s},clump:{value:a},windT:{value:0},comb:{value:new D(...c).normalize()},combAmt:{value:h},thin:{value:d},featherDir:{value:new D(...u).normalize()},featherAmt:{value:f},shadeDir:{value:new D(...p).normalize()},darkCol:{value:new At(x)},darkAmt:{value:g},lightCol:{value:new At(m)},lightAmt:{value:v},wave:{value:M},skinDark:{value:y},longCoat:{value:w}};return S.userData.uniforms=R,S.onBeforeCompile=P=>{Object.assign(P.uniforms,R),P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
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
        diffuseColor.a = min(min(aLock, aH), aR);`)},S.customProgramCacheKey=()=>"fur7_"+r,S}function cr(o,t,e=14){let n=new ts(o.geometry,t,e),i=new he;for(let s=0;s<e;s++)n.setMatrixAt(s,i);return n.frustumCulled=!1,n.castShadow=!1,n.receiveShadow=!0,n.userData.maxShells=e,o.add(n),o.userData.fur=n,n}function _o(o,t=!1){let e=o[0].index!==null,n=new Set(Object.keys(o[0].attributes)),i=new Set(Object.keys(o[0].morphAttributes)),s={},r={},a=o[0].morphTargetsRelative,l=new Ue,c=0;for(let h=0;h<o.length;++h){let d=o[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<o.length;++u){let f=o[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=o[u].attributes.position.count}l.setIndex(d)}for(let h in s){let d=y0(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in r){let d=r[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<r[h].length;++x)f.push(r[h][x][u]);let p=y0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function y0(o){let t,e,n,i=-1,s=0;for(let c=0;c<o.length;++c){let h=o[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let r=new t(s),a=new Ye(r,e,n),l=0;for(let c=0;c<o.length;++c){let h=o[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);a.setComponent(u+d,p,x)}}else r.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function M0(o,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=o.getIndex(),i=o.getAttribute("position"),s=n?n.count:i.count,r=0,a=Object.keys(o.attributes),l={},c={},h=[],d=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let v=0,M=a.length;v<M;v++){let y=a[v],w=o.attributes[y];l[y]=new w.constructor(new w.array.constructor(w.count*w.itemSize),w.itemSize,w.normalized);let S=o.morphAttributes[y];S&&(c[y]||(c[y]=[]),S.forEach((R,P)=>{let b=new R.array.constructor(R.count*R.itemSize);c[y][P]=new R.constructor(b,R.itemSize,R.normalized)}))}let f=t*.5,p=Math.log10(1/t),x=Math.pow(10,p),g=f*x;for(let v=0;v<s;v++){let M=n?n.getX(v):v,y="";for(let w=0,S=a.length;w<S;w++){let R=a[w],P=o.getAttribute(R),b=P.itemSize;for(let _=0;_<b;_++)y+=`${~~(P[d[_]](M)*x+g)},`}if(y in e)h.push(e[y]);else{for(let w=0,S=a.length;w<S;w++){let R=a[w],P=o.getAttribute(R),b=o.morphAttributes[R],_=P.itemSize,I=l[R],F=c[R];for(let N=0;N<_;N++){let U=d[N],B=u[N];if(I[B](r,P[U](M)),b)for(let T=0,j=b.length;T<j;T++)F[T][B](r,b[T][U](M))}}e[y]=r,h.push(r),r++}}let m=o.clone();for(let v in o.attributes){let M=l[v];if(m.setAttribute(v,new M.constructor(M.array.slice(0,r*M.itemSize),M.itemSize,M.normalized)),v in c)for(let y=0;y<c[v].length;y++){let w=c[v][y];m.morphAttributes[v][y]=new w.constructor(w.array.slice(0,r*w.itemSize),w.itemSize,w.normalized)}}return m.setIndex(h),m}var me=(o=0,t=0,e=0)=>new D(o,t,e),Le=me(),Vi=me(),Ea=new ln,_n=(o,t,e)=>Math.max(t,Math.min(e,o)),hs=(o,t,e,n)=>o+(t-o)*(1-Math.exp(-e*n)),Ta=o=>o*o*(3-2*o),Cd={golden:{coat:10839082,tip:13406544,light:12420422,saddle:8275736,cream:14465150,ear:10840622,skin:9395240,faceTip:13605724,faceSkin:9855532,earTip:13209676,earDark:8210200,earLight:14263904,iris:3808266,len:1,dirt:4862498},lab:{coat:1775122,tip:3418916,light:2366744,saddle:920329,cream:3155743,ear:1511951,skin:1511951,faceTip:3089951,faceSkin:1906451,earTip:2892830,earDark:920329,earLight:3484451,iris:3808266,len:.55,dirt:3877404},choc:{coat:4991768,tip:7554088,light:6043167,saddle:3086862,cream:8145965,ear:4663062,skin:3941142,faceTip:7225638,faceSkin:4991768,earTip:6962724,earDark:3086862,earLight:8145965,iris:5911572,len:.55,dirt:3022870},husky:{coat:8026750,tip:11842742,light:15263457,saddle:2829102,cream:16184558,ear:3684411,skin:3814452,faceTip:15921386,faceSkin:13486272,earTip:5855581,earDark:2105379,earLight:15263457,iris:6263759,len:.8,earsUp:!0,paw:15263457,dirt:5916214}},Vn=Cd.golden,ks,wo,Mh,Aa,Hs,_0,Pd;function w0(o){Vn=Cd[o]||Cd.golden,{coat:ks,tip:wo,light:Mh,saddle:Aa,cream:Hs,ear:_0,skin:Pd}=Vn}w0("golden");var b0=.45,Ln=.026,bh=class{constructor(t,e=1,n={}){w0(n.breed||"golden"),this.breed=n.breed||"golden",this.collarColor=n.collar??11545122,this.collarMetal=!!n.collarMetal,this.scene=t,this.pal=Vn,this.root=new Kt,t.add(this.root),this.shells=e>.6?22:12,this.mats=[],this.t=0,this.build(),this.initGait(),this.dirt=0}fur(t){let e=yh({shells:this.shells,...t,len:(t.len??.03)*Vn.len});return this.mats.push(e),e}skin(t=Pd){return new Jt({color:t,roughness:.85,sheen:.6,sheenColor:new At(wo),sheenRoughness:.6})}part(t,e,n,i,s=1){let r=new tt(t,e);return r.castShadow=!0,r.receiveShadow=!0,i.add(r),n&&cr(r,n,Math.max(3,Math.round(this.shells*s))),r}build(){let t=this.skin(Pd);this.skinMat=t;let e=(W,Z,ot,xt,mt,Wt,fe,z=0,ae=0,Ht=0,Ot=16,Tt=12)=>{let le=new Se(W,Ot,Tt);return le.applyMatrix4(new he().compose(me(mt,Wt,fe),new ln().setFromEuler(new cn(z,ae,Ht)),me(Z,ot,xt))),le};this.body=new Kt,this.body.position.y=b0,this.root.add(this.body);let n=mi([{z:-.36,y:.02,w:.07,top:.07,bot:.07},{z:-.3,y:.03,w:.115,top:.1,bot:.11},{z:-.23,y:.035,w:.112,top:.098,bot:.085},{z:-.15,y:.034,w:.098,top:.094,bot:.056},{z:-.07,y:.024,w:.118,top:.102,bot:.11},{z:.04,y:.018,w:.134,top:.118,bot:.19},{z:.15,y:.026,w:.134,top:.132,bot:.212},{z:.24,y:.042,w:.118,top:.134,bot:.17},{z:.33,y:.06,w:.075,top:.1,bot:.1}],{seg:40,ring:30,capStart:.1,capEnd:.14,squareness:1.85});this.furBody=this.fur({len:.009,density:[520,140],droop:.45,base:ks,tip:wo,tipAmt:.55,comb:[0,-.2,-1],combAmt:.92,clump:.8,featherDir:[0,-1,.1],featherAmt:2.4,shadeDir:[0,1,0],dark:Aa,darkAmt:.45,light:Hs,lightAmt:.35}),this.torso=this.part(n,t,this.furBody,this.body);let i=_o([e(.05,.42,1.7,1.2,-.1,.045,.2,-.45,0,-.1),e(.05,.42,1.7,1.2,.1,.045,.2,-.45,0,.1)]),s=mi([{z:.14,y:-.04,w:.1,top:.09,bot:.12},{z:.24,y:0,w:.1,top:.1,bot:.13},{z:.29,y:.02,w:.05,top:.05,bot:.07}],{seg:14,ring:20});this.part(s,t,this.fur({len:.028,density:[170,44],thin:1.3,wave:.3,droop:1.1,base:Mh,tip:Hs,comb:[0,-1,-.25],combAmt:.8,clump:1,featherDir:[0,-1,.4],featherAmt:.6,shadeDir:[0,1,0],dark:ks,darkAmt:.3,light:Hs,lightAmt:.5,longCoat:1}),this.body,1),this.neck=new Kt,this.neck.position.set(0,.06,.235),this.neck.rotation.x=-.92,this.body.add(this.neck);let r=mi([{z:-.09,w:.112,top:.11,bot:.13},{z:.04,w:.1,top:.094,bot:.11},{z:.13,w:.086,top:.082,bot:.092},{z:.2,y:.006,w:.074,top:.07,bot:.074},{z:.24,y:.012,w:.066,top:.06,bot:.062}],{seg:18,ring:22,capStart:.05,capEnd:.08});this.part(r,t,this.fur({len:.016,density:[380,110],droop:.6,base:ks,tip:wo,comb:[0,-.3,-1],combAmt:.9,clump:.8,featherDir:[0,-1,0],featherAmt:2.6,shadeDir:[0,1,0],dark:Aa,darkAmt:.35,light:Hs,lightAmt:.4}),this.neck);{let W=this.collarMetal?new Jt({color:this.collarColor,metalness:1,roughness:.28}):new Jt({color:this.collarColor,roughness:.55,sheen:.4,sheenColor:new At(16777215),clearcoat:.2}),Z=new tt(new Je(1,.14,10,56),W);Z.scale.set(.106*Vn.len**.25,.104,.1),Z.position.set(0,-.004,.115),Z.castShadow=!0,this.neck.add(Z),this.collar=Z;let ot=new Jt({color:14266970,metalness:1,roughness:.25}),xt=new tt(new ye(.016,.016,.004,20),ot);xt.rotation.z=Math.PI/2,xt.rotation.y=Math.PI/2,xt.position.set(0,-.128,.128),this.neck.add(xt)}this.head=new Kt,this.head.position.set(0,0,.215),this.neck.add(this.head),this.headTilt=new Kt,this.headTilt.scale.setScalar(1.27),this.head.add(this.headTilt);let a=this.headTilt,l=mi([{z:-.09,y:.05,w:.034,top:.026,bot:.03},{z:-.058,y:.054,w:.07,top:.048,bot:.058},{z:-.012,y:.053,w:.084,top:.052,bot:.07},{z:.028,y:.047,w:.076,top:.05,bot:.07},{z:.056,y:.03,w:.058,top:.046,bot:.062},{z:.078,y:.014,w:.053,top:.038,bot:.06},{z:.108,y:.008,w:.05,top:.034,bot:.056},{z:.128,y:.005,w:.046,top:.03,bot:.05},{z:.143,y:.003,w:.038,top:.025,bot:.04}],{seg:44,ring:32,capStart:.12,capEnd:.12,squareness:2.2}),c={len:.006,droop:.12,base:Mh,tip:Vn.faceTip,tipAmt:.4,comb:[0,.05,-1],combAmt:.9,clump:.25,wave:.04,shadeDir:[0,1,0],dark:ks,darkAmt:.3,light:Hs,lightAmt:.45,skinDark:.65},h=this.skin(Vn.faceSkin);this.headMesh=this.part(l,h,this.fur({...c,density:[360,140],thin:.95}),a,.55);let d=_o([e(.032,.2,.7,1.5,-.036,-.036,.086,-.08,.1,.02),e(.032,.2,.7,1.5,.036,-.036,.086,-.08,-.1,-.02)]);this.part(d,h,this.fur({...c,len:.005,density:[130,56],comb:[0,-.4,-1]}),a,.5);let u=new St({color:1839629,roughness:.55}),f=new tt(_o([e(.03,.1,.06,1.42,-.036,-.0565,.084,-.08,.1,.02),e(.03,.1,.06,1.42,.036,-.0565,.084,-.08,-.1,-.02),e(.006,.5,.8,1.2,-.035,-.05,.042,0,.3,.4),e(.006,.5,.8,1.2,.035,-.05,.042,0,-.3,-.4)]),u);a.add(f),this.brows=[];for(let W of[-1,1]){let Z=new tt(new Se(.02,14,10),t);Z.scale.set(1.05,.3,.62),Z.position.set(W*.04,.077,.049),Z.rotation.set(-.25,W*.45,W*-.3),a.add(Z),cr(Z,this.fur({...c,density:[90,44]}),Math.max(3,Math.round(this.shells*.5))),this.brows.push(Z)}let p=new Jt({color:1380366,roughness:.42,clearcoat:.5,clearcoatRoughness:.35}),x=new tt(e(.018,1.35,.84,.88,0,.012,.142),p);a.add(x);let g=new Pn({color:328451});a.add(new tt(_o([e(.0048,1,.55,.5,-.0088,.009,.1555,0,0,.5),e(.0048,1,.55,.5,.0088,.009,.1555,0,0,-.5)]),g));let m=new Jt({color:Vn.iris,roughness:.12,clearcoat:1,clearcoatRoughness:.03}),v=new Jt({color:393987,roughness:.1,clearcoat:1,clearcoatRoughness:.02}),M=new St({color:919558,roughness:.45});this.eyes=[];for(let W of[-1,1]){let Z=new Kt;Z.position.set(W*.044,.058,.056),Z.rotation.set(.05,W*.55,W*.16,"YXZ"),a.add(Z);let ot=new tt(new Se(.0098,18,12),M);ot.scale.set(1.3,.86,.62),Z.add(ot);let xt=new tt(new Se(.0091,22,16),m);xt.scale.set(1.1,.78,.62),xt.position.z=.0016,Z.add(xt);let mt=new tt(new Se(.0046,14,10),v);mt.scale.set(1,1,.5),mt.position.z=.0058,Z.add(mt);let Wt=new tt(new Je(.0094,.0026,10,32),M);Wt.scale.set(1.2,.82,1),Wt.position.z=.0022,Z.add(Wt),this.eyes.push(Z)}this.jaw=new Kt,this.jaw.position.set(0,-.028,.025),this.jaw.scale.set(.85,.9,.88),a.add(this.jaw);let y=mi([{z:-.02,y:-.006,w:.036,top:.012,bot:.026},{z:.06,y:-.008,w:.03,top:.01,bot:.021},{z:.12,y:-.008,w:.023,top:.008,bot:.015}],{seg:14,ring:16,capEnd:.22});this.part(y,h,this.fur({...c,len:.006,density:[160,40],lightAmt:.6}),this.jaw,.5);let w=new tt(e(.03,.95,.4,1.9,0,-.026,.085),new St({color:4001811,roughness:.5}));a.add(w),this.mouthSocket=new Kt,this.mouthSocket.position.set(0,-.036,.142),a.add(this.mouthSocket),this.ears=[];let S=mi([{z:0,w:.012,top:.03,bot:.026},{z:.05,w:.011,top:.046,bot:.044},{z:.13,w:.009,top:.047,bot:.042},{z:.2,w:.008,top:.034,bot:.03}],{seg:18,ring:16,capStart:.04,capEnd:.28});S.rotateX(Math.PI/2);let R=this.fur({len:.022,density:[130,38],droop:1,base:_0,tip:Vn.earTip,comb:[0,-1,-.2],combAmt:.85,clump:1,featherDir:[0,-.6,-1],featherAmt:1.3,shadeDir:[0,1,0],dark:Vn.earDark,darkAmt:.2,light:Vn.earLight,lightAmt:0,wave:.25,longCoat:.7});for(let W of[-1,1]){let Z=new Kt;Z.position.set(W*.074,.078,-.022),a.add(Z);let ot=new Kt;Z.add(ot),ot.rotation.order="ZXY";let xt=this.part(S,t,R,ot,.8);if(Vn.earsUp){xt.scale.set(1.5,.46,.82),Z.position.set(W*.06,.07,-.03);let mt=me(Math.PI-.22,0,-W*.34);this.ears.push({side:W,pivot:Z,flap:ot,ang:mt.clone(),vel:me(),rest:mt,k:520,c:34,up:!0})}else this.ears.push({side:W,pivot:Z,flap:ot,ang:me(),vel:me(),rest:me(.12,0,W*.2)})}let P=W=>{let Z=mi(W.map(ot=>({z:ot[0],w:ot[1]*1.18,top:ot[2]*1.15,bot:ot[3]*1.15,y:ot[4]||0})),{seg:14,ring:18,capStart:.18,capEnd:.18,squareness:2.05});return Z.rotateX(Math.PI/2),Z},b={droop:.5,base:Mh,tip:wo,tipAmt:.5,comb:[0,-1,0],combAmt:.85,clump:.7,shadeDir:[0,0,1],dark:Aa,darkAmt:0,light:Hs,lightAmt:.2},_=this.fur({...b,len:.008,density:[260,80],featherDir:[0,-.3,-1],featherAmt:2}),I=this.fur({...b,len:.0065,density:[240,80],featherDir:[0,-.2,-1],featherAmt:3.5,droop:.8,clump:.9}),F=this.fur({...b,len:.01,density:[300,90],featherDir:[0,-.4,-1],featherAmt:3,droop:.9,clump:.9}),N=this.fur({...b,len:.006,density:[240,80],featherDir:[0,0,-1],featherAmt:1.6,skinDark:.75});this.legFur=N;let U=this.fur({...b,len:.0055,density:[170,80],base:Vn.paw??ks,tip:Vn.paw??wo,tipAmt:.5,droop:.3,comb:[0,-.3,1],combAmt:.6,clump:.6,featherAmt:0,darkAmt:0,lightAmt:.05,skinDark:.7});this.pawFur=U,this.legFur0=N.color.clone(),this.pawFur0=U.color.clone(),this.pawFurs=[U,N];let B=_o([e(.02,1.35,.85,1.45,0,-Ln+.016,.004),e(.0122,.92,1.08,1.3,-.0198,-Ln+.0125,.024,.25,.12,0),e(.0126,.92,1.1,1.38,-.0068,-Ln+.0132,.032,.25,.04,0),e(.0126,.92,1.1,1.38,.0068,-Ln+.0132,.032,.25,-.04,0),e(.0122,.92,1.08,1.3,.0198,-Ln+.0125,.024,.25,-.12,0)]),T=new Jt({color:1708817,roughness:.62,clearcoat:.25,clearcoatRoughness:.5}),j=_o([e(.016,1.15,.32,.95,0,-Ln+.004,0),e(.007,1,.4,1.1,-.019,-Ln+.002,.026),e(.007,1,.4,1.1,-.0065,-Ln+.002,.034),e(.007,1,.4,1.1,.0065,-Ln+.002,.034),e(.007,1,.4,1.1,.019,-Ln+.002,.026),new Rs(.0034,.012,8).rotateX(Math.PI/2+.7).translate(-.0215,-Ln+.005,.043),new Rs(.0034,.012,8).rotateX(Math.PI/2+.7).translate(-.0074,-Ln+.005,.0525),new Rs(.0034,.012,8).rotateX(Math.PI/2+.7).translate(.0074,-Ln+.005,.0525),new Rs(.0034,.012,8).rotateX(Math.PI/2+.7).translate(.0215,-Ln+.005,.043)]),O=[{name:"FL",x:-.064,y:-.035,z:.25,front:!0},{name:"FR",x:.064,y:-.035,z:.25,front:!0},{name:"RL",x:-.07,y:.02,z:-.235,front:!1},{name:"RR",x:.07,y:.02,z:-.235,front:!1}];this.legs=[];for(let W of O){let Z=W.front?.2:.19,ot=W.front?.18:.19,xt=W.front?.07:.13,mt=W.front?.68:-.03,Wt=new Kt;Wt.position.set(W.x,W.y,W.z),Wt.rotation.order="ZXY",this.body.add(Wt);let fe,z,ae;W.front?(fe=P([[-.035,.028,.034,.038],[.03,.036,.046,.054],[.12,.034,.04,.05],[Z+.016,.034,.033,.046,-.004]]),z=P([[-.024,.044,.042,.05],[.04,.04,.04,.042],[.11,.027,.027,.026],[ot-.016,.023,.023,.023],[ot+.004,.031,.03,.033],[ot+.017,.026,.025,.028,-.003]]),ae=P([[-.006,.024,.023,.026],[xt*.5,.019,.018,.019],[xt+.006,.023,.021,.021]])):(fe=P([[-.07,.046,.056,.064,-.01],[0,.06,.07,.1],[.1,.05,.054,.076],[Z+.016,.038,.04,.042,.006]]),z=P([[-.02,.046,.042,.062],[.06,.039,.034,.056],[.14,.023,.02,.03],[ot-.006,.022,.02,.03],[ot+.012,.028,.024,.044,-.006]]),ae=P([[-.012,.024,.022,.032,-.004],[.04,.02,.018,.019],[xt+.006,.023,.021,.021]])),this.part(fe,t,W.front?_:F,Wt,.8);let Ht=new Kt;Ht.position.y=-Z,Wt.add(Ht),this.part(z,t,W.front?I:N,Ht,.7);let Ot=new Kt;Ot.position.y=-ot,Ht.add(Ot),this.part(ae,t,N,Ot,.6);let Tt=new Kt;Tt.position.y=-xt,Ot.add(Tt);let le=this.part(B,t,U,Tt,.5),Nt=new tt(j,T);Nt.castShadow=!0,Tt.add(Nt),le.scale.setScalar(1.14),Nt.scale.setScalar(1.14),this.legs.push({...W,a:Z,b:ot,c:xt,thC:mt,hip:Wt,knee:Ht,ankle:Ot,pawP:Tt,paw:le,world:me(),planted:me(),lift:me(),swing:!1,phase:0,home:me()})}this.tailN=12;let X=(W,Z,ot)=>{let xt=Math.sin(Math.PI*Math.min(1,Math.max(0,(ot-.08)/.9)))**.7,mt=Z<0?1+xt*2.3*Math.pow(-Z,1.4):1;return[W*(Z<0?1-.45*xt*Math.pow(-Z,2):1),Z*mt]};this.tailTube=new Sa(this.tailN,22,W=>.03*Math.pow(1-W,.8)+.009,1,X),this.tail=new tt(this.tailTube.geometry,this.skin(ks)),this.tail.castShadow=!0,this.tail.frustumCulled=!1,this.body.add(this.tail),cr(this.tail,this.fur({len:.016,density:[130,50],thin:1.2,droop:.9,base:ks,tip:wo,clump:1,comb:[0,-.5,-.8],combAmt:.85,featherDir:[0,-1,0],featherAmt:.8,shadeDir:[0,1,0],dark:Aa,darkAmt:.3,light:Hs,lightAmt:.55,wave:.3,longCoat:1}),this.shells),this.tail.userData.fur.frustumCulled=!1,this.tailPts=Array.from({length:this.tailN},()=>me()),this.wag=0,this.wagAmp=.5,this.tongueN=9,this.tongueSeg=.026,this.tongueRN=30;let st=(W,Z)=>{let ot=Math.sign(W)*Math.pow(Math.abs(W),.62),xt=Z*(.5+.5*(1-W*W));return Z>0&&(xt-=.55*Math.exp(-(W*W)/.03)*Z),xt+=1.7*Math.pow(Math.abs(W),5),[ot,xt]};this.tongueTube=new Sa(this.tongueRN,30,W=>(W<.15?.016+W*.05:.0235-W*.003)*(W>.88?Math.sqrt((1-W)/.12)*.6+.4:1),.13,st),this.tRender=Array.from({length:this.tongueRN},()=>me()),this.tCurve=new Cs(Array.from({length:this.tongueN},()=>me()),!1,"centripetal");let lt=document.createElement("canvas");lt.width=128,lt.height=256;let $=lt.getContext("2d");for(let W=0;W<128;W++){let Z=W/128,ot=Z*Math.PI*2,xt=Math.cos(ot),Wt=Math.sin(ot)>0?Math.exp(-(xt*xt)/.02):0,fe=Math.pow(Math.abs(xt),6),z=182-Wt*46+fe*16,ae=72-Wt*26+fe*10,Ht=80-Wt*22+fe*8;$.fillStyle=`rgb(${z|0},${ae|0},${Ht|0})`,$.fillRect(W,0,1,256)}for(let W=0;W<2600;W++){let Z=Math.random();$.fillStyle=Z<.5?"rgba(220,130,140,0.22)":"rgba(95,25,35,0.22)",$.fillRect(Math.random()*128,Math.random()*256,1.1,1.1)}let ft=$.createLinearGradient(0,0,0,256);ft.addColorStop(0,"rgba(70,15,25,0.28)"),ft.addColorStop(.35,"rgba(70,15,25,0)"),$.fillStyle=ft,$.fillRect(0,0,128,256);let zt=new En(lt);zt.colorSpace=Ie,zt.wrapS=vn,zt.anisotropy=4;let Qt=new Jt({map:zt,color:16777215,roughness:.56,clearcoat:.45,clearcoatRoughness:.3,sheen:.15,sheenColor:new At(14256786),sheenRoughness:.5,side:Oe});this.tongue=new tt(this.tongueTube.geometry,Qt),this.tongue.castShadow=!0,this.tongue.frustumCulled=!1,this.scene.add(this.tongue),this.tP=Array.from({length:this.tongueN},()=>me()),this.tPrev=Array.from({length:this.tongueN},()=>me()),this.tongueOut=1,this.tongueInit=!1,this.root.traverse(W=>{W.isMesh&&!W.isInstancedMesh&&(W.castShadow=!0)})}initGait(){this.phase=0,this.sit=0,this.jawOpen=0,this.lookYaw=0,this.lookPitch=0,this.bob=0,this.pitch=0,this.roll=0,this.squash=0,this.squashV=0,this.prevHeadPos=me(),this.headVel=me(),this.prevHeadVel=me(),this.wasGrounded=!0,this.tumbleAng=0,this.barkT=0,this.happy=.5}setQuality(t){let e=t>.6?this.shells:Math.max(4,Math.round(this.shells*.5));this.root.traverse(n=>{n.isInstancedMesh&&n.userData.maxShells&&(n.count=Math.min(n.userData.maxShells,e))}),this.tail.userData.fur&&(this.tail.userData.fur.count=Math.min(this.tail.userData.fur.userData.maxShells,e))}setDirt(t){this.dirt=t;let e=this.legFur0.clone().lerp(new At(this.pal.dirt),t*.85);this.legFur.color.copy(e),this.pawFur.color.copy(this.pawFur0.clone().lerp(new At(3876890),t))}bark(){this.barkT=.35}onStep(t){this.stepCb=t}update(t,e){this.t+=t;let n=this.t,i=e.speed;this.root.position.copy(e.pos),this.root.rotation.set(0,e.yaw,0);let s,r,a;i<1.1?(s={RL:0,FL:.25,RR:.5,FR:.75},r=.62,a=1+i*1.3):i<3.4?(s={FL:0,RR:.02,FR:.5,RL:.52},r=.5,a=1.6+i*.55):(s={RL:0,RR:.1,FL:.48,FR:.58},r=.32,a=2.2+i*.25);let l=i>.08,c=!1,h=!1;for(let T of this.legs){let j=T.x*(T.front?.86:.95),O=T.z+(T.front?-.06:-.15);Le.set(j,0,O).applyEuler(this.root.rotation).add(this.root.position),T.home.copy(Le),T.home.y=e.groundFn(Le.x,Le.z,e.pos.y+.4),T.swing&&(h=!0),T.planted.distanceTo(T.home)>.09&&(c=!0)}l||(a=c||h?2.2:0),this.phase+=a*t*(e.grounded?1:0);let d=this.sit=hs(this.sit,e.sit,6,t),u=!e.grounded,f=e.tumble||0;for(let T of this.legs){let j=((this.phase+s[T.name])%1+1)%1,O=j>=r;if(this._init||(T.planted.copy(T.home),T.world.copy(T.home),T.lift.copy(T.home)),u||f>0){let X=f>0?Math.sin(n*25+T.x*50)*.15:0,st=T.front?T.z+.17+X:T.z-.2-X,lt=T.front?.15:.18;Le.set(T.x,lt+X,st).applyEuler(this.root.rotation).add(this.root.position),T.world.lerp(Le,1-Math.exp(-14*t)),T.planted.copy(T.world),T.swing=!1;continue}if(this.wasAir&&(T.planted.copy(T.world),T.planted.y=e.groundFn(T.world.x,T.world.z,T.world.y+.3)),d>.5&&!T.front){Le.set(T.x*1.3,0,-.06).applyEuler(this.root.rotation).add(this.root.position),Le.y=e.groundFn(Le.x,Le.z,e.pos.y+.4),T.world.lerp(Le,1-Math.exp(-10*t)),T.planted.copy(T.world),T.swing=!1;continue}if(e.dig&&T.front){let X=n*9+(T.x>0?Math.PI:0);Le.set(T.x*.9,Math.max(0,Math.sin(X))*.09,T.z+.12+Math.cos(X)*.07).applyEuler(this.root.rotation).add(this.root.position),Le.y+=e.groundFn(Le.x,Le.z,e.pos.y+.4)-e.pos.y,T.world.lerp(Le,1-Math.exp(-20*t)),T.planted.copy(T.world),T.swing=!1;continue}if(O&&!T.swing&&(T.lift.copy(T.planted),T.swing=!0),!O&&T.swing&&(T.swing=!1,T.planted.copy(T.world),T.planted.y=e.groundFn(T.world.x,T.world.z,T.world.y+.3),this.stepCb&&this.stepCb(T,i)),T.swing){let X=Ta((j-r)/(1-r)),st=r/Math.max(a,.5);Vi.copy(e.vel).multiplyScalar(st*.55),Vi.y=0,Le.copy(T.home).add(Vi),Le.y=e.groundFn(Le.x,Le.z,e.pos.y+.4),T.world.lerpVectors(T.lift,Le,X),T.world.y+=Math.sin(X*Math.PI)*(.05+Math.min(i,6)*.018)}else T.world.copy(T.planted)}this._init=!0,this.wasAir=u;let p=l?Math.sin(this.phase*Math.PI*4):0,x=i>3.4?1:0,g=e.accelF||0;this.pitch=hs(this.pitch,_n(-g*.03,-.12,.12)+x*Math.sin(this.phase*Math.PI*2)*.12+(u?e.vy>0?-.25:.2:0)+(e.dig?.18:0)+(e.lick?.22:0),8,t),this.roll=hs(this.roll,_n(-(e.turnRate||0)*i*.035,-.3,.3),6,t),!u&&this.wasGroundedPrev===!1&&(this.squashV-=Math.min(2.5,Math.abs(e.landV||2))*.9),this.wasGroundedPrev=!u,this.squashV+=(-this.squash*140-this.squashV*14)*t,this.squash+=this.squashV*t,f>0?this.tumbleAng+=t*13:this.tumbleAng=hs(this.tumbleAng,Math.round(this.tumbleAng/(Math.PI*2))*Math.PI*2,10,t);let m=Math.sin(n*(l?7:3.2))*.006;this.body.position.set(0,b0+p*(.012+x*.03)+this.squash*.6-d*.13+m,d*.06),this.body.rotation.set(this.pitch-d*.62,0,this.roll+this.tumbleAng),this.torso.scale.set(1+m*2,1+m*2+this.squash*-.6,1-this.squash*.8),this.root.updateMatrixWorld(!0);for(let T of this.legs)this.solveLeg(T);let v=0,M=0;if(e.lookAt){this.head.getWorldPosition(Le),Vi.copy(e.lookAt).sub(Le);let T=Math.atan2(Vi.x,Vi.z)-e.yaw;v=_n(Math.atan2(Math.sin(T),Math.cos(T)),-.8,.8),M=_n(Math.atan2(Vi.y,Math.hypot(Vi.x,Vi.z)),-.7,.4)}(e.lick||e.dig||e.chew)&&(M=-.75),d>.5&&(M=.25),this.lookYaw=hs(this.lookYaw,v,5,t),this.lookPitch=hs(this.lookPitch,M,5,t);let y=-.95+d*.25-(x?-.35:0)*0+(e.lick?.7:0)+(e.dig?.45:0)+(x?.35:0);this.neck.rotation.set(y-this.lookPitch*.4,this.lookYaw*.5,0);let w=this.body.rotation.x,S=this.barkT>0?Math.sin((.35-this.barkT)/.35*Math.PI):0;this.head.rotation.set(-y-w-this.lookPitch*.6-S*.35,this.lookYaw*.5,0);let R=d*(.32+Math.sin(n*.8)*.05);this.headTilt.rotation.set(0,0,R+(e.chew?Math.sin(n*14)*.25:0));let P=1.15+d*.08;for(let T of this.eyes)T.scale.setScalar(P);for(let T of this.brows)T.position.y=.069+d*.005,T.rotation.z=Math.sign(T.position.x)*(-.25+d*.35);let b=.18;e.holding&&(b=.32),e.chew&&(b=.15+Math.abs(Math.sin(n*10))*.25),this.barkT>0&&(b=.55*S,this.barkT-=t),e.lick&&(b=.3),d>.5&&(b=.12),b+=Math.sin(n*9)*.03*(l?1:.4),this.jawOpen=hs(this.jawOpen,b,18,t),this.jaw.rotation.x=this.jawOpen,this.root.updateMatrixWorld(!0),this.head.getWorldPosition(Le),this.headVel.copy(Le).sub(this.prevHeadPos).divideScalar(Math.max(t,.001)),this.prevInit||(this.headVel.set(0,0,0),this.prevInit=!0);let _=Vi.copy(this.headVel).sub(this.prevHeadVel).divideScalar(Math.max(t,.001));this.prevHeadVel.copy(this.headVel),this.prevHeadPos.copy(Le),this.head.getWorldQuaternion(Ea);let I=_.applyQuaternion(Ea.invert()),F=this.headVel.clone().applyQuaternion(Ea);for(let T of this.ears){let j=T.k||70,O=T.c||3.2,X=_n(F.z*.22,-.2,1.2)*(i>2?1:.4),st=me(T.rest.x-X*.9,0,T.rest.z+T.side*X*.8),lt=-j*(T.ang.x-st.x)-O*T.vel.x+_n(I.z*.05-I.y*.04,-40,40),$=-j*(T.ang.z-st.z)-O*T.vel.z+_n(-I.x*.06*T.side+I.y*.05*T.side,-40,40);T.vel.x+=lt*t,T.vel.z+=$*t,T.ang.x+=T.vel.x*t,T.ang.z+=T.vel.z*t,T.up?(T.ang.x=_n(T.ang.x,Math.PI-.8,Math.PI+.25),T.ang.z=_n(T.ang.z*T.side,-.7,.2)*T.side):(T.ang.x=_n(T.ang.x,-2.2,.9),T.ang.z=_n(T.ang.z*T.side,-.3,2.4)*T.side),this.barkT>.25&&!T.up&&(T.vel.x-=15*t*10),T.flap.rotation.set(T.ang.x,0,T.ang.z)}this.wagAmp=hs(this.wagAmp,e.wag??(l?.35:.6),2,t),this.wag+=t*(8+this.wagAmp*6);let N=me(0,.06,-.335),U=me(0,-.05,-1).normalize(),B=d>.5?-.6:i>3.4?.25:0;for(let T=0;T<this.tailN;T++){this.tailPts[T].copy(N);let j=T/(this.tailN-1),O=Math.sin(this.wag-T*.45)*this.wagAmp*(.15+j*.25)*(d>.5?.5:1),X=.02-j*.12+B*.25-(e.vy||0)*.02;U.applyAxisAngle(me(0,1,0),O*.6),U.applyAxisAngle(me(1,0,0),-X*.6),U.normalize(),N=N.clone().addScaledVector(U,.042)}this.tailTube.update(this.tailPts,me(0,1,0)),this.updateTongue(t,e)}solveLeg(t){t.hip.rotation.set(0,0,0),t.hip.updateMatrixWorld(!0);let e=t.world;Le.copy(e);let n=t.hip.worldToLocal(Le.clone()),i=t.front?t.thC:t.thC+(1.25-t.thC)*Ta(_n((this.sit-.3)/.6,0,1)),s=n.clone().add(me(0,t.c*Math.cos(i)+Ln,-t.c*Math.sin(i))),r=Math.atan2(s.x,-s.y),a=Math.hypot(s.x,s.y),l=s.z,c=-a,h=t.a,d=t.b,u=Math.hypot(l,c);u=_n(u,Math.abs(h-d)+.01,h+d-.002);let f=Math.atan2(l,-c),p=Math.acos(_n((h*h+u*u-d*d)/(2*h*u),-1,1)),x=t.front?f-p:f+p,g=h*Math.sin(x),m=-h*Math.cos(x),v=Math.atan2(l-g,-(c-m));t.hip.rotation.set(-x,0,r),t.knee.rotation.x=-(v-x),t.ankle.rotation.x=-(i-v),t.hip.updateMatrixWorld(!0),t.pawP.parent.getWorldQuaternion(Ea);let M=new ln().setFromEuler(new cn(0,this.root.rotation.y,0));t.pawP.quaternion.copy(Ea.invert().multiply(M))}updateTongue(t,e){this.mouthSocket.updateMatrixWorld(!0);let i=this.headTilt.localToWorld(me(0,-.03,.06)),s=this.jaw.localToWorld(me(.036,.006,.07)),r=this.tongueSeg;if(!this.tongueInit){for(let f=0;f<this.tongueN;f++)this.tP[f].copy(s).y-=f*r,this.tPrev[f].copy(this.tP[f]);this.tongueInit=!0}let a=e.lick?1:e.holding||e.chew?.25:1;this.tongueOut=hs(this.tongueOut,a,6,t);let l=-9.8,c=Math.min(t,1/30);for(let f=2;f<this.tongueN;f++){let p=this.tP[f],x=this.tPrev[f],g=(p.x-x.x)*.985,m=(p.y-x.y)*.985,v=(p.z-x.z)*.985;x.copy(p),p.x+=g,p.y+=m+l*c*c,p.z+=v,f<4&&e.lick&&(p.x+=Math.sin(e.yaw)*.0026*(4-f),p.z+=Math.cos(e.yaw)*.0026*(4-f));let M=f/this.tongueN,y=Math.sin(this.t*2.3+f*.25)*5e-4*M*M;if(p.x+=Math.cos(e.yaw)*y,p.z-=Math.sin(e.yaw)*y,f>=this.tongueN-2&&(p.x+=Math.sin(e.yaw)*7e-4,p.z+=Math.cos(e.yaw)*7e-4),e.lick){let w=me(Math.sin(e.yaw),-.6,Math.cos(e.yaw));p.addScaledVector(w,.012*(f/this.tongueN)),p.x+=Math.sin(this.t*18)*.003}}this.tP[0].copy(i),this.tP[1].copy(s);let h=e.lick?0:Math.sin(this.t*10)*.05*this.tongueOut,d=r*(.35+.65*this.tongueOut)*(1+h),u=e.pos.y+.005;for(let f=0;f<6;f++){for(let p=1;p<this.tongueN;p++){let x=this.tP[p-1],g=this.tP[p],m=g.x-x.x,v=g.y-x.y,M=g.z-x.z,y=Math.hypot(m,v,M)||1e-6,w=(y-(p===1?x.distanceTo(g):d))/y;p<=1||(p===2?(g.x-=m*w,g.y-=v*w,g.z-=M*w):(x.x+=m*w*.5,x.y+=v*w*.5,x.z+=M*w*.5,g.x-=m*w*.5,g.y-=v*w*.5,g.z-=M*w*.5))}for(let p=2;p<this.tongueN-1;p++){let x=this.tP[p-1],g=this.tP[p],m=this.tP[p+1],v=(x.x+m.x)/2,M=(x.y+m.y)/2,y=(x.z+m.z)/2;g.x+=(v-g.x)*.012,g.y+=(M-g.y)*.012,g.z+=(y-g.z)*.012}if(!e.lick){let p=-.35,x=s.x,g=s.y,m=s.z,v=Math.sin(e.yaw),M=Math.cos(e.yaw);for(let y=2;y<this.tongueN;y++){let w=(y-1)/(this.tongueN-2);p=.25+1.2*Ta(_n((w-.15)/.45,0,1))-.25*Ta(_n((w-.8)/.2,0,1))+Math.sin(this.t*1.7+w*2)*.05;let S=(1-Ta(_n(w/.5,0,1)))*.75+.12,R=Math.cos(p)*d;x+=(v*.35+M*S)*R,m+=(M*.35-v*S)*R,g-=Math.sin(p)*d;let P=this.tP[y],b=.07*this.tongueOut;P.x+=(x-P.x)*b,P.y+=(g-P.y)*b,P.z+=(m-P.z)*b}}this.tP[0].copy(i),this.tP[1].copy(s);for(let p=2;p<this.tongueN;p++)this.tP[p].y<u&&(this.tP[p].y=u)}for(let f=0;f<this.tongueN;f++)this.tCurve.points[f].copy(this.tP[f]);for(let f=0;f<this.tongueRN;f++)this.tCurve.getPoint(f/(this.tongueRN-1),this.tRender[f]);this.tongueTube.update(this.tRender,me(Math.sin(e.yaw),0,Math.cos(e.yaw)))}mouthWorld(t=me()){return this.mouthSocket.updateMatrixWorld(!0),this.mouthSocket.getWorldPosition(t)}};var _h=class{constructor(){this.ctx=null,this.muted=!1}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{this.ctx=new(window.AudioContext||window.webkitAudioContext)}catch{return}let t=this.ctx;this.master=t.createGain(),this.master.gain.value=.8;let e=t.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=4,this.master.connect(e),e.connect(t.destination),this.verb=t.createConvolver();let n=t.sampleRate*1.1,i=t.createBuffer(2,n,t.sampleRate);for(let r=0;r<2;r++){let a=i.getChannelData(r);for(let l=0;l<n;l++)a[l]=(Math.random()*2-1)*Math.pow(1-l/n,3.2)}this.verb.buffer=i,this.verbGain=t.createGain(),this.verbGain.gain.value=.18,this.verb.connect(this.verbGain),this.verbGain.connect(this.master),this.noiseBuf=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let s=this.noiseBuf.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;this.ambience()}out(t){t.connect(this.master),t.connect(this.verb)}noise(t,{f:e=2e3,q:n=1,type:i="bandpass",gain:s=.5,attack:r=.002,decay:a=t,when:l=0,fEnd:c}={}){if(!this.ctx)return;let h=this.ctx,d=h.currentTime+l,u=h.createBufferSource();u.buffer=this.noiseBuf,u.playbackRate.value=.8+Math.random()*.4;let f=h.createBiquadFilter();f.type=i,f.frequency.setValueAtTime(e,d),f.Q.value=n,c&&f.frequency.exponentialRampToValueAtTime(c,d+t);let p=h.createGain();p.gain.setValueAtTime(0,d),p.gain.linearRampToValueAtTime(s,d+r),p.gain.exponentialRampToValueAtTime(8e-4,d+r+a),u.connect(f),f.connect(p),this.out(p),u.start(d,Math.random()*1.5),u.stop(d+r+a+.05)}tone(t,e,{type:n="sine",gain:i=.3,when:s=0,fEnd:r,attack:a=.003}={}){if(!this.ctx)return;let l=this.ctx,c=l.currentTime+s,h=l.createOscillator();h.type=n,h.frequency.setValueAtTime(t,c),r&&h.frequency.exponentialRampToValueAtTime(r,c+e);let d=l.createGain();d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(i,c+a),d.gain.exponentialRampToValueAtTime(8e-4,c+e),h.connect(d),this.out(d),h.start(c),h.stop(c+e+.05)}step(t,e){let n=Math.min(1,.25+e*.12);t==="tile"?(this.noise(.03,{f:4200+Math.random()*1500,q:6,gain:.12*n,decay:.03}),this.noise(.02,{f:6500,q:8,gain:.08*n,decay:.02,when:.012})):t==="rug"?this.noise(.05,{f:500,q:1,gain:.05*n,decay:.05,type:"lowpass"}):(this.noise(.03,{f:3e3+Math.random()*800,q:5,gain:.09*n,decay:.035}),this.noise(.05,{f:300,q:1,gain:.05*n,decay:.05,type:"lowpass"}))}bark(){if(!this.ctx)return;let t=this.ctx,e=t.currentTime,n=330+Math.random()*60,i=t.createOscillator();i.type="sawtooth",i.frequency.setValueAtTime(n*.8,e),i.frequency.linearRampToValueAtTime(n*1.25,e+.04),i.frequency.exponentialRampToValueAtTime(n*.55,e+.2);let s=t.createGain();s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(.5,e+.012),s.gain.exponentialRampToValueAtTime(.001,e+.24);let r=t.createGain();for(let[a,l,c]of[[700,6,1],[1300,7,.6],[2600,9,.25]]){let h=t.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(a*1.2,e),h.frequency.linearRampToValueAtTime(a*.8,e+.2),h.Q.value=l;let d=t.createGain();d.gain.value=c,i.connect(h),h.connect(d),d.connect(r)}r.connect(s),this.out(s),i.start(e),i.stop(e+.3),this.noise(.12,{f:1500,q:1.5,gain:.25,decay:.12})}shatter(t=1,e=!1){let n=Math.round(4+t*6);this.noise(.25*t,{f:2500,q:.6,gain:.5*Math.min(1.4,t),decay:.25*t+.05,type:"highpass"}),this.noise(.12,{f:220,q:1,gain:.5*t,decay:.18,type:"lowpass"});for(let i=0;i<n;i++){let s=(e?3500:1800)+Math.random()*(e?4500:2500);this.tone(s,.08+Math.random()*.25,{type:"sine",gain:.05+Math.random()*.05,when:Math.random()*.25*t}),this.noise(.03,{f:s,q:12,gain:.08,decay:.03,when:.05+Math.random()*.4*t})}}thud(t=1){this.noise(.15,{f:160+Math.random()*60,q:.8,gain:.45*Math.min(1.5,t),decay:.18,type:"lowpass"}),this.tone(70,.15,{gain:.25*Math.min(1.5,t),fEnd:40})}clink(){this.tone(2400+Math.random()*800,.12,{gain:.06})}chew(){this.noise(.06,{f:900+Math.random()*600,q:3,gain:.12,decay:.06})}rip(){this.noise(.35,{f:1800,q:.8,gain:.25,decay:.3,fEnd:4e3})}dig(){this.noise(.08,{f:700,q:1,gain:.18,decay:.09,type:"lowpass"})}lick(){this.noise(.07,{f:2200,q:2,gain:.1,decay:.06,fEnd:900})}paper(){this.noise(.08,{f:4e3,q:1,gain:.04,decay:.08})}point(t){this.tone(660*Math.pow(1.122,Math.min(t,8)),.12,{type:"triangle",gain:.07}),this.tone(990*Math.pow(1.122,Math.min(t,8)),.15,{type:"triangle",gain:.05,when:.06})}whoosh(){this.noise(.4,{f:400,q:.7,gain:.15,decay:.4,fEnd:2500})}keys(){for(let t=0;t<9;t++)this.tone(3e3+Math.random()*3e3,.15,{gain:.05,when:t*.07+Math.random()*.03});this.noise(.1,{f:900,q:4,gain:.3,decay:.08,when:.8}),this.noise(.12,{f:600,q:4,gain:.35,decay:.1,when:1})}door(){this.noise(.5,{f:300,q:2,gain:.2,decay:.5,fEnd:200}),this.thud(.6)}sting(t){(t?[523,659,784,1046]:[392,370,349,262]).forEach((n,i)=>this.tone(n,.35,{type:"triangle",gain:.12,when:i*.14}))}gasp(){this.noise(.4,{f:1200,q:2,gain:.2,decay:.4,fEnd:2200})}ambience(){let t=this.ctx,e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=220;let i=t.createGain();i.gain.value=.05,e.connect(n),n.connect(i),i.connect(this.master),e.start(),this.ambG=i;let s=()=>{if(!this.ctx)return;let r=2800+Math.random()*1500;for(let a=0;a<3;a++)this.tone(r+a*120,.07,{gain:.015,when:a*.09,fEnd:r*1.3});setTimeout(s,4e3+Math.random()*9e3)};setTimeout(s,3e3)}tick(t){this.tone(t?1400:1100,.04,{type:"square",gain:.025})}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.8)}};var us=(o,t,e,n)=>o+(t-o)*(1-Math.exp(-e*n)),ni=o=>(o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)),je=(o,t,e,n,i,s)=>Math.exp(-(((o-e)/i)**2)-((t-n)/s)**2),Ra=(o=0,t=0,e=0)=>new D(o,t,e);function S0(o,t,e){let n=o*.074,i=t*.104,s=e>0?.09*Math.pow(e,.78):e*.097,r=ni((-i-.01)/.09);n*=1-.2*r-.12*ni((-i-.07)/.035),e<0&&(s*=1-.42*ni((-i-.035)/.06)),e>0&&(s*=1-.12*r);let a=ni(e*3-.3),l=0;for(let c of[-1,1])l+=-.011*je(n,i,c*.031,.016,.016,.012),l+=.005*je(n,i,c*.03,.037,.024,.008),l+=.008*je(n,i,c*.046,-.008,.017,.016),l+=-.004*je(n,i,c*.045,-.046,.014,.015),l+=.007*je(n,i,c*.0135,-.029,.007,.008),l+=-.0035*je(n,i,c*.0068,-.037,.004,.003),l+=-.003*je(n,i,c*.023,-.058,.005,.005);return l+=.0055*je(n,i,0,.006,.0085,.02),l+=.017*je(n,i,0,-.024,.0125,.0125),l+=.006*je(n,i,0,-.049,.02,.0065),l+=-.0045*je(n,i,0,-.0565,.023,.0024),l+=.0075*je(n,i,0,-.064,.0175,.0058),l+=-.003*je(n,i,0,-.074,.02,.005),l+=.008*je(n,i,0,-.088,.022,.012),s+=l*a,[n,i,s]}function Jb(o=112){let t=new Se(1,o,Math.round(o*.75));t.deleteAttribute("uv"),t.deleteAttribute("normal"),t=M0(t);let e=t.attributes.position,n=[],i=new At(14724494),s=new At(12085862),r=new At(14456195),a=new At(13079416),l=new At;for(let c=0;c<e.count;c++){let h=Ra(e.getX(c),e.getY(c),e.getZ(c)).normalize(),[d,u,f]=S0(h.x,h.y,h.z);e.setXYZ(c,d,u,f),l.copy(i);let p=ni(h.z*3),x=Math.max(je(d,u,0,-.051,.019,.005),je(d,u,0,-.063,.017,.006))*p;l.lerp(s,Math.min(1,x*1.25)),l.lerp(r,.35*(je(d,u,.045,-.02,.02,.018)+je(d,u,-.045,-.02,.02,.018)+.6*je(d,u,0,-.024,.01,.01))*p),l.lerp(a,.35*(je(d,u,.031,.006,.014,.007)+je(d,u,-.031,.006,.014,.007))*p),n.push(l.r,l.g,l.b)}return t.setAttribute("color",new ne(n,3)),t.computeVertexNormals(),t}function Qb(){let o=new Se(1,96,72),t=o.attributes.position,e=new Uint8Array(t.count);for(let s=0;s<t.count;s++){let r=Ra(t.getX(s),t.getY(s),t.getZ(s)).normalize(),[a,l,c]=S0(r.x,r.y,r.z),h=Math.max(-1,Math.min(1,c/.09)),d=je(Math.abs(a),0,.04,0,.012,1)*ni(h*2),u=(h>0?-.004+.05*ni(h*1.4):-.004-.066*ni(-h*1.2))+d*.012-.004*Math.sin(a*90)*ni(h*2),f=je(Math.abs(a),l,.072,-.01,.02,.03),p=u+f*.035;e[s]=l>p-.004?1:0;let x=.003+.01*ni((l-p)/.03)+.016*ni((l-.02)/.08)*(1-.3*Math.max(0,h)),g=ni((l-.05)/.04)*ni(h*1.5)*(.6+.4*Math.cos(a*30));t.setXYZ(s,a+r.x*x+g*.004,l+r.y*x+g*.012,c+r.z*x+g*.008)}let n=o.index.array,i=[];for(let s=0;s<n.length;s+=3)e[n[s]]&&e[n[s+1]]&&e[n[s+2]]&&i.push(n[s],n[s+1],n[s+2]);return o.setIndex(i),o.computeVertexNormals(),o}function $b(){let o=document.createElement("canvas");o.width=512,o.height=256;let t=o.getContext("2d");t.fillStyle="#f2eee8",t.fillRect(0,0,512,256),t.strokeStyle="rgba(200,120,110,0.25)",t.lineWidth=1;for(let a=0;a<14;a++){t.beginPath();let l=Math.random()<.5?40:220;t.moveTo(l,128+(Math.random()-.5)*60),t.bezierCurveTo(l+30,128,100,120+(Math.random()-.5)*40,110,128),t.stroke()}let e=128,n=128,i=40,s=t.createRadialGradient(e,n,4,e,n,i);s.addColorStop(0,"#2a180c"),s.addColorStop(.35,"#5a3a1c"),s.addColorStop(.7,"#6b4a26"),s.addColorStop(.92,"#3a2412"),s.addColorStop(1,"#1c120a"),t.fillStyle=s,t.beginPath(),t.arc(e,n,i,0,Math.PI*2),t.fill();for(let a=0;a<90;a++){let l=Math.random()*Math.PI*2;t.strokeStyle=`rgba(${150+Math.random()*60},${110+Math.random()*40},60,0.35)`,t.beginPath(),t.moveTo(e+Math.cos(l)*13,n+Math.sin(l)*13),t.lineTo(e+Math.cos(l)*(i-4),n+Math.sin(l)*(i-4)),t.stroke()}t.fillStyle="#060404",t.beginPath(),t.arc(e,n,13,0,Math.PI*2),t.fill();let r=new En(o);return r.colorSpace=Ie,r.anisotropy=4,r}var Ca=class{constructor(t,e={}){this.root=new oe,this.root.visible=!1,t.add(this.root);let n=e.sweater||[.74,.55,.26],i=e.hair??2364942;e.scale&&this.root.scale.setScalar(e.scale);let s=new Jt({color:14724494,roughness:.5,sheen:.5,sheenColor:new At(16752262),sheenRoughness:.5,clearcoat:.08,clearcoatRoughness:.5}),r=new Jt({vertexColors:!0,roughness:.48,sheen:.5,sheenColor:new At(16752262),sheenRoughness:.5,clearcoat:.1,clearcoatRoughness:.45}),a=new St({...gn(e.jeans||[.17,.24,.38],512,160),roughness:.88}),l=gn(n,512,90),c=new St({...l,roughness:.95}),h=new St({...gn(n.map(B=>B*.89),256,40),roughness:.95}),d=new St({color:15987180,roughness:.55}),u=new St({...gn([.2,.22,.26],256,60),roughness:.75}),f=new St({color:15328990,roughness:.7}),p=new St({color:2759186,roughness:.8}),x=(B,T,j)=>{let O=new tt(B,T);return O.castShadow=!0,O.receiveShadow=!0,j.add(O),O},g=(B,T=22)=>{let j=mi(B.map(O=>({z:O[0],w:O[1],top:O[2],bot:O[3],y:O[4]||0})),{seg:22,ring:T,capStart:.12,capEnd:.12,squareness:2.1});return j.rotateX(Math.PI/2),j},m=(B,T)=>{let j=mi(B.map(O=>({z:O[0],w:O[1],top:O[2],bot:O[3],y:O[4]||0})),T);return j.rotateX(-Math.PI/2),j};this.hips=new Kt,this.hips.position.y=.95,this.root.add(this.hips),x(m([[-.13,.1,.075,.07],[-.06,.168,.1,.088],[0,.17,.1,.088],[.07,.156,.092,.086]],{seg:16,ring:28,capStart:.2,capEnd:.02,squareness:2.3}),a,this.hips);let v=x(new Je(1,.06,8,48),new St({color:3876376,roughness:.5}),this.hips);v.rotation.x=Math.PI/2,v.scale.set(.158,.091,.14),v.position.y=.045,this.spine=new Kt,this.spine.position.y=.05,this.hips.add(this.spine),x(m([[-.03,.158,.094,.09],[.1,.152,.095,.094],[.22,.168,.1,.112],[.34,.182,.104,.118],[.41,.192,.098,.104],[.47,.158,.08,.074],[.51,.08,.056,.05]],{seg:30,ring:34,capStart:.02,capEnd:.12,squareness:2.2}),c,this.spine);let M=x(new Je(1,.08,8,48),h,this.spine);M.rotation.x=Math.PI/2,M.scale.set(.162,.094,.16),M.position.y=-.02;let y=x(new Je(.062,.012,10,40),h,this.spine);y.rotation.x=Math.PI/2,y.scale.set(1,.85,1),y.position.set(0,.5,.005);for(let B of[-1,1]){let T=x(new Se(.064,24,16),c,this.spine);T.position.set(B*.172,.418,-.004),T.scale.set(.9,.74,.92)}this.neck=new Kt,this.neck.position.y=.5,this.spine.add(this.neck),x(m([[-.03,.062,.058,.056],[.04,.058,.056,.052],[.1,.058,.056,.05,.006]],{seg:10,ring:24,capStart:.02,capEnd:.02}),s,this.neck),this.head=new Kt,this.head.position.set(0,.07,.01),this.neck.add(this.head);let w=new Kt;w.position.set(0,.082,.012),w.scale.setScalar(1.04),this.head.add(w);let S=x(Jb(),r,w);S.updateMatrixWorld(!0);let R=new lo,P=(B,T)=>{R.set(Ra(B,T,.5),Ra(0,0,-1));let j=R.intersectObject(S,!1)[0];return j?j.point.z:.08},b=Qb(),_=new Jt({color:i,roughness:.55,sheen:1,sheenColor:new At(8018496),sheenRoughness:.35}),I=x(b,_,w);this.hairFur=yh({shells:12,len:.007,density:[520,90],droop:.3,base:i,tip:new At(i).lerp(new At(9072736),.35).getHex(),comb:[0,-.35,-1],combAmt:.9,clump:.9,wave:.3,skinDark:.6,sheen:1}),cr(I,this.hairFur,12);for(let B of[-1,1]){let T=x(new Se(1,20,16),s,w);T.scale.set(.009,.029,.018),T.position.set(B*.071,-.004,-.006),T.rotation.y=B*.35;let j=x(new Se(1,12,10),s,w);j.scale.set(.007,.009,.009),j.position.set(B*.07,-.03,-.002)}let F=$b(),N=new Jt({map:F,roughness:.15,clearcoat:1,clearcoatRoughness:.02}),U=new St({color:1313800,roughness:.9});this.eyes=[];for(let B of[-1,1]){let T=B*.031,j=.016,O=.0118,X=new oe;X.position.set(T,j,P(T,j)-O+.0042),w.add(X);let st=x(new Se(O,32,24),N,X);st.castShadow=!1,st.rotation.y=-B*.05;let lt=new Se(O*1.07,32,12,0,Math.PI*2,0,Math.PI*.5),$=x(lt,s,X);$.castShadow=!1;let ft=x(new Je(O*1.07,7e-4,5,32,Math.PI),U,$);ft.rotation.x=Math.PI/2,ft.castShadow=!1;let zt=x(lt,s,X);zt.castShadow=!1,zt.rotation.x=Math.PI;let Qt=[];for(let Z=0;Z<=8;Z++){let ot=Z/8,xt=B*(.012+ot*.036),mt=.036+Math.sin(ot*Math.PI*.85)*.006-ot*.004;Qt.push(Ra(xt,mt,P(xt,mt)+.0012))}let W=x(new Hr(new Cs(Qt),16,.0023,6,!1),p,w);W.castShadow=!1,W.scale.set(1,1,1),this.eyes.push({s:B,eg:X,up:$,lo:zt,brow:W})}this.mouth=x(new Se(1,20,12),new St({color:3806228,roughness:.8}),w),this.mouth.position.set(0,-.0575,P(0,-.0575)-.0035),this.mouth.scale.set(.016,.001,.006),this.mouth.castShadow=!1,this.mouthZ=this.mouth.position.z,this.arms=[];for(let B of[-1,1]){let T=new Kt;T.position.set(B*.185,.415,0),T.rotation.order="ZXY",this.spine.add(T),x(g([[-.04,.056,.056,.056],[.06,.054,.054,.052],[.18,.046,.046,.046],[.3,.043,.04,.042]]),c,T);let j=new Kt;j.position.y=-.29,T.add(j),x(g([[-.03,.044,.042,.044],[.08,.043,.042,.04],[.2,.036,.034,.034],[.235,.037,.035,.035]]),c,j);let O=x(new Je(.031,.009,8,24),h,j);O.rotation.x=Math.PI/2,O.position.y=-.235;let X=new Kt;X.position.y=-.255,j.add(X),x(g([[-.02,.022,.02,.02],[.02,.024,.02,.02]],16),s,X);let st=x(new Se(1,20,14),s,X);st.scale.set(.014,.046,.04),st.position.set(0,-.05,.002);for(let $=0;$<4;$++){let ft=[.046,.052,.05,.04][$],zt=x(new As(.0078,ft,4,10),s,X);zt.position.set(-B*.003,-.094-ft*.45,.026-$*.0165),zt.rotation.z=-B*.18,zt.rotation.x=.04*($-1.5)}let lt=x(new As(.0085,.036,4,10),s,X);lt.position.set(-B*.012,-.055,.036),lt.rotation.x=-.55,lt.rotation.z=-B*.3,this.arms.push({s:B,sh:T,el:j})}this.legs=[];for(let B of[-1,1]){let T=new Kt;T.position.set(B*.088,-.06,0),this.hips.add(T),x(g([[-.06,.088,.084,.09],[.1,.084,.08,.086],[.28,.066,.066,.064],[.43,.056,.058,.054]]),a,T);let j=new Kt;j.position.y=-.43,T.add(j),x(g([[-.04,.056,.056,.056],[.12,.056,.05,.064],[.3,.049,.046,.048],[.42,.052,.05,.05]]),a,j);let O=new Kt;O.position.y=-.445,j.add(O);let X=(lt,$)=>mi(lt.map(ft=>({z:ft[0],w:ft[1],top:ft[2],bot:ft[3],y:ft[4]||0})),{seg:24,ring:26,capStart:.2,capEnd:.25,squareness:2.6+$}),st=x(X([[-.065,.042,.012,.014,-.058],[0,.046,.012,.014,-.058],[.11,.05,.012,.014,-.058],[.19,.04,.01,.012,-.057]],.6),d,O);st.castShadow=!0,x(X([[-.06,.04,.05,.01,-.03],[0,.043,.05,.01,-.03],[.07,.045,.034,.01,-.04],[.16,.04,.022,.01,-.044],[.185,.03,.012,.01,-.046]],0),u,O);for(let lt=0;lt<4;lt++){let $=x(new Ne(.034,.004,.006),f,O);$.position.set(0,-.004-lt*.004,.035+lt*.019),$.rotation.x=-.35}this.legs.push({s:B,hp:T,kn:j,ft:O})}this.t=0,this.walk=0,this.pose="idle",this.lookYaw=0,this.eyesBig=0,this.blinkT=2.5}setPose(t){this.pose=t,this.poseT=0}update(t,e){this.t+=t,this.poseT=(this.poseT||0)+t,this.walk+=t*e*5.5;let n=Math.sin(this.walk)*Math.min(1,e);for(let u of this.legs)u.hp.rotation.x=n*.5*u.s,u.kn.rotation.x=Math.max(0,-n*u.s)*.8+.05,u.ft.rotation.x=-u.kn.rotation.x*.3;this.hips.position.y=.95+Math.abs(Math.cos(this.walk))*.025*Math.min(1,e),this.hips.rotation.y=n*.06;let i=[0,0],s=[.15,.15],r=[.08,.08];for(let u=0;u<2;u++)i[u]=-n*.4*this.arms[u].s;let a=0,l=0,c=this.lookYaw,h=0;if(this.pose==="doubletake"){let u=this.poseT;c=u<.4?.6:u<.7?-.1:0,l=u>.7?-.15:0,this.eyesBig=u>.7?1:0,h=u>.7?.5:0}else this.pose==="busted"?(i=[-2.6,-2.6],s=[1.6,1.6],r=[.5,.5],a=-.1,this.eyesBig=1,h=1):this.pose==="suspicious"?(i=[-.4,-.4],s=[1.9,1.9],r=[.6,.6],l=.25,c=Math.sin(this.t*1.3)*.25,this.eyesBig=-.6):this.pose==="goodboy"&&(i=[-1,-1],s=[1,1],r=[-.2,-.2],a=.35,l=.4,this.eyesBig=.2,h=.25);for(let u=0;u<2;u++){let f=this.arms[u];f.sh.rotation.x=us(f.sh.rotation.x,i[u],8,t),f.sh.rotation.z=us(f.sh.rotation.z,r[u]*f.s,8,t),f.el.rotation.x=us(f.el.rotation.x,-s[u],8,t)}this.spine.rotation.x=us(this.spine.rotation.x,a,6,t),this.spine.rotation.y=-n*.08,this.head.rotation.x=us(this.head.rotation.x,l,10,t),this.head.rotation.y=us(this.head.rotation.y,c,12,t),this.blinkT-=t,this.blinkT<-.14&&(this.blinkT=2.5+Math.random()*3);let d=this.blinkT<0?1:0;this._eb=us(this._eb??0,this.eyesBig,10,t);for(let u of this.eyes){let f=d?0:1;u.up.rotation.x=us(u.up.rotation.x,d?.35:-.68-this._eb*.3,d?40:14,t),u.lo.rotation.x=Math.PI+.62+Math.min(0,this._eb)*.2,u.brow.position.y=this._eb*.006}this._mo=us(this._mo??0,h,10,t),this.mouth.scale.set(.016-this._mo*.004,.001+this._mo*.012,.006)}};var E0="had-prog";function Id(){let o={};try{o=JSON.parse(localStorage.getItem(E0)||"{}")||{}}catch{}return{day:o.day||1,bank:o.bank||0,goalsDone:o.goalsDone||0,best:o.best||(()=>{try{return+localStorage.getItem("had-best")||0}catch{return 0}})(),breed:o.breed||"golden",collar:o.collar||"red",perksOff:o.perksOff||[],lastGoals:o.lastGoals||[],lastOwner:o.lastOwner||"",goodBoys:o.goodBoys||0}}function Nd(o){try{localStorage.setItem(E0,JSON.stringify(o))}catch{}}var Pa=[{id:"vase",text:"Smash the tall vase",bonus:450,test:o=>o.labels.has("Smashed the vase!")},{id:"plant",text:"Knock over the big plant",bonus:350,test:o=>o.labels.has("Toppled the plant!")},{id:"bin",text:"Raid the kitchen bin",bonus:350,test:o=>o.labels.has("Bin raid!")},{id:"sandwich",text:"Eat the sandwich on the island",bonus:500,test:o=>o.labels.has("Ate the sandwich!")},{id:"mail",text:"Shred the mail by the door",bonus:400,test:o=>o.labels.has("Shredded the mail!")},{id:"bed",text:"Get up on the forbidden bed",bonus:300,test:o=>!!o.firsts.bed},{id:"counter",text:"Get up on a kitchen counter",bonus:450,test:o=>!!(o.firsts.counter||o.firsts.island)},{id:"table",text:"Dance on the dining table",bonus:450,test:o=>!!o.firsts.table},{id:"duvet",text:"Drag the duvet off the bed",bonus:550,test:o=>o.duvetScored},{id:"tp",text:"Unroll 10 m of toilet paper",bonus:450,test:o=>o.tpMeters>=10},{id:"smash3",text:"Break 3 things",bonus:400,test:o=>o.stats.breaks>=3},{id:"smash6",text:"Break 6 things",bonus:750,test:o=>o.stats.breaks>=6},{id:"combo",text:"Hit a \xD73 combo",bonus:500,test:o=>o.stats.maxMult>=3},{id:"combo4",text:"Hit a \xD74 combo",bonus:800,test:o=>o.stats.maxMult>=4},{id:"cushion",text:"Rip open a sofa cushion",bonus:400,test:o=>o.labels.has("Cushion explosion!")},{id:"shoe",text:"Chew a shoe",bonus:350,test:o=>o.labels.has("Chewed a shoe")},{id:"remote",text:"Chew the TV remote",bonus:350,test:o=>o.labels.has("Chewed the TV remote")},{id:"tv",text:"Bring down the TV",bonus:650,test:o=>o.labels.has("TV DESTROYED!")},{id:"dig",text:"Dig in the plant pot",bonus:300,test:o=>o.labels.has("Digging to China")},{id:"wipeout",text:"Wipe out during zoomies",bonus:350,test:o=>o.labels.has("Wipeout!")},{id:"bark",text:"Wake the neighbours 3 times",bonus:300,test:o=>o.stats.barks>=3},{id:"chairs",text:"Knock down 2 chairs",bonus:400,test:o=>o.stats.chairs>=2},{id:"robot",text:"Ride the robot vacuum",bonus:500,test:o=>o.labels.has("Robot rodeo!")},{id:"chain",text:"Set off a chain reaction",bonus:450,test:o=>[...o.labels].some(t=>t.startsWith("Chain reaction"))},{id:"goodboy",text:"Still get a Good Boy",bonus:700,end:!0,test:o=>o.rating==="good"},{id:"underbed",text:"Hide something under the bed",bonus:400,end:!0,test:o=>o.hiddenIn.has("under the bed")},{id:"dogbed",text:"Stash something in your dog bed",bonus:350,end:!0,test:o=>o.hiddenIn.has("in your dog bed")}],hr=[{id:"usual",name:"Your usual human",short:"your human",blurb:"Notices the obvious. Good Boy pays \xD72.",look:{sweater:[.74,.55,.26],hair:2364942,jeans:[.17,.24,.38]},mult:{good:2,sus:1,busted:.5},scale:1},{id:"neat",name:"The neat freak",short:"the neat freak",blurb:"Notices every crumb and paw print. Good Boy pays \xD73.",look:{sweater:[.86,.88,.86],hair:1118224,jeans:[.1,.1,.12]},mult:{good:3,sus:1.2,busted:.4},scale:1,evMul:1.4,mess:2},{id:"dad",name:"The tired dad",short:"the tired dad",blurb:"Too tired to notice small stuff. Good Boy only pays \xD71.5.",look:{sweater:[.36,.42,.3],hair:5918792,jeans:[.32,.3,.27]},mult:{good:1.5,sus:1,busted:.6},scale:1.02,evMul:.6,ignoreUnder:3},{id:"teen",name:"The teenager",short:"the teenager",blurb:"Doesn't care about the kitchen. Touch the bed and you're done for.",look:{sweater:[.2,.2,.24],hair:3810328,jeans:[.12,.13,.15]},mult:{good:2,sus:1,busted:.5},scale:.95,noKitchen:!0,bedMul:3,noSit:!0}],ds=[{id:"golden",name:"Golden retriever",at:0,perk:"All-rounder."},{id:"lab",name:"Black Lab",at:2500,perk:"Chews twice as fast."},{id:"husky",name:"Husky",at:7e3,perk:"Zoomies last much longer."},{id:"choc",name:"Chocolate Lab",at:14e3,perk:"Bark is worth double."}],fs=[{id:"red",name:"Red collar",at:0,color:11545122},{id:"blue",name:"Blue collar",at:1e3,color:2381736},{id:"green",name:"Green collar",at:4e3,color:3115594},{id:"pink",name:"Pink collar",at:9e3,color:14707354},{id:"gold",name:"Gold collar",at:2e4,color:13935925,metal:!0}],Vs=[{id:"tongue",name:"Long tongue",goals:2,text:"Lick mess up twice as fast."},{id:"spring",name:"Spring legs",goals:5,text:"Jump a third higher."},{id:"sneaky",name:"Sneaky paws",goals:9,text:"No muddy paw prints."},{id:"charm",name:"Puppy eyes",goals:14,text:"Your human notices 20% less."}];function Gs(o,t){return o.filter(e=>e.at!==void 0?t.bank>=e.at:t.goalsDone>=e.goals)}function Ld(o){let t=[...ds.map(n=>({...n,kind:"dog"})),...fs.map(n=>({...n,kind:"collar"}))].filter(n=>n.at>o.bank).sort((n,i)=>n.at-i.at),e=Vs.find(n=>n.goals>o.goalsDone);return{score:t[0]||null,perk:e||null}}function wh(o){return new Set(Gs(Vs,o).map(t=>t.id).filter(t=>!o.perksOff.includes(t)))}function Dd(o,t=Math.random){let e=Pa.filter(l=>!o.lastGoals.includes(l.id)),n=[],i=0,s=[...e].sort(()=>t()-.5);for(let l of s){if(n.length>=3)break;l.end&&i>=1||n.some(c=>c.id.replace(/\d/g,"")===l.id.replace(/\d/g,""))||(n.push(l),l.end&&i++)}let r=o.day<=1?[hr[0]]:hr.filter(l=>l.id!==o.lastOwner),a=r[Math.floor(t()*r.length)];return{goals:n,owner:a}}var te=(o=0,t=0,e=0)=>new D(o,t,e),xi=(o,t,e)=>Math.max(t,Math.min(e,o)),Ti=(o,t,e,n)=>o+(t-o)*(1-Math.exp(-e*n)),Eh=(o,t)=>Math.atan2(Math.sin(t-o),Math.cos(t-o)),Ut=o=>document.getElementById(o),Wd=270,Th=60,ms=1,Fh=2,So=4,Na=8,Bn=new URLSearchParams(location.search),Rn=Bn.has("test"),si=(()=>{try{return localStorage.getItem("had-quality")||"high"}catch{return"high"}})();Rn&&(si=Bn.get("q")||"medium");var Ct=Id(),Xs=Dd(Ct);Rn&&Bn.get("owner")&&(Xs.owner=hr.find(o=>o.id===Bn.get("owner"))||Xs.owner);Rn&&Bn.has("goals")&&(Xs.goals=Bn.get("goals").split(",").map(o=>Pa.find(t=>t.id===o)).filter(Boolean));Rn&&Bn.get("breed")&&(Ct.breed=Bn.get("breed"));Rn&&Bn.get("bank")&&(Ct.bank=+Bn.get("bank"));Rn&&Bn.get("done")&&(Ct.goalsDone=+Bn.get("done"));var Ce=Xs.owner;!Gs(ds,Ct).some(o=>o.id===Ct.breed)&&!(Rn&&Bn.get("breed"))&&(Ct.breed="golden");Gs(fs,Ct).some(o=>o.id===Ct.collar)||(Ct.collar="red");var qs=wh(Ct),T0={...Ct,perksOff:[...Ct.perksOff]},Ph={get(){try{return JSON.parse(sessionStorage.getItem("had-practice")||"null")}catch{return null}},set(o){try{o?sessionStorage.setItem("had-practice",JSON.stringify(o)):sessionStorage.removeItem("had-practice")}catch{}}},oi=!1,P0=()=>!oi&&(!Rn||Bn.has("save")),Gn=Ut("c"),zn=new zc({canvas:Gn,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Rn});zn.setPixelRatio(Math.min(window.devicePixelRatio,si==="low"?1:1.5));zn.shadowMap.enabled=!0;zn.shadowMap.type=Dl;zn.toneMapping=Yo;zn.toneMappingExposure=1;zn.outputColorSpace=Ie;var rn=new io;rn.background=new At(13622246);var t_=new Qo(zn);rn.environment=t_.fromScene(new ch,.04).texture;rn.environmentIntensity=.45;var Qe=new an(55,innerWidth/innerHeight,.05,80),e_=new Ge(innerWidth,innerHeight,{type:sn,samples:si==="low"?0:4}),Ai=new nh(zn,e_);Ai.addPass(new ih(rn,Qe));var Eo=new or(rn,Qe,innerWidth,innerHeight);Eo.output=or.OUTPUT.Default;Eo.blendIntensity=.85;Eo.updateGtaoMaterial({radius:.45,distanceExponent:1.4,thickness:1.5,scale:1,samples:12});Eo.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12});Eo.enabled=si==="high";Ai.addPass(Eo);var I0=new rr(new _t(innerWidth/2,innerHeight/2),.22,.55,.92);Ai.addPass(I0);var Gi=new sr({uniforms:{tDiffuse:{value:null},time:{value:0},vig:{value:.32},panic:{value:0},grain:{value:.012},sat:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float time, vig, panic, grain, sat; varying vec2 vUv;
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
    }`});Ai.addPass(Gi);Ai.addPass(new rh);var qd=new lh(innerWidth*zn.getPixelRatio(),innerHeight*zn.getPixelRatio());qd.enabled=si!=="low";Ai.addPass(qd);var $e=new th({gravity:new E(0,-9.82,0)});$e.broadphase=new jc($e);$e.allowSleep=!0;$e.solver.iterations=12;var Ve={static:new Ui("static"),floor:new Ui("floor"),prop:new Ui("prop"),shard:new Ui("shard"),dog:new Ui("dog")},Ri=(o,t,e,n)=>$e.addContactMaterial(new nr(o,t,{friction:e,restitution:n}));Ri(Ve.dog,Ve.floor,0,0);Ri(Ve.dog,Ve.static,0,0);Ri(Ve.dog,Ve.prop,.2,.05);Ri(Ve.dog,Ve.shard,.1,0);Ri(Ve.prop,Ve.floor,.45,.15);Ri(Ve.prop,Ve.static,.4,.15);Ri(Ve.prop,Ve.prop,.4,.1);Ri(Ve.shard,Ve.floor,.6,.12);Ri(Ve.shard,Ve.static,.5,.1);Ri(Ve.shard,Ve.shard,.5,.05);Ri(Ve.shard,Ve.prop,.4,.1);var be=new _h,H={phase:"title",t:0,phaseT:0,score:0,combo:0,comboT:0,timeScale:1,slowT:0,hitStop:0,shake:0,log:[],firsts:{},barkCd:0,stamina:1,tpMeters:0,tpNext:5,duvetScored:!1,labels:new Set,stats:{breaks:0,barks:0,chairs:0,maxMult:1},bonus:0,hiddenIn:new Set,rating:null,goals:Xs.goals.map(o=>({...o,done:!1}))},N0=[];function n_(o,t,e,n){N0.push({type:o,p:t,pos:e,v:n})}var xn=new fh(rn,$e,Ve,n_),vi=new ph(rn),Fn=new mh(rn),dr=new gh(rn),ee=v0(rn,$e,Ve,xn),We=new Ca(rn,Ce.look);for(let o of ee.interiorWalls)o.material=o.material.clone(),o.material.transparent=!0,o.userData.fade=1;for(let o of $e.bodies)o.userData?.prop?(o.collisionFilterGroup=So,o.collisionFilterMask=ms|Fh|So|Na):o.mass===0&&(o.collisionFilterGroup=ms,o.collisionFilterMask=-1);var i_=$e.addBody.bind($e);$e.addBody=o=>(o.userData?.shard&&(o.collisionFilterGroup=Na,o.collisionFilterMask=ms|Fh|So|Na),i_(o));var A0=()=>fs.find(o=>o.id===Ct.collar)||fs[0],L0=()=>new bh(rn,si==="low"?.5:1,{breed:Ct.breed,collar:A0().color,collarMetal:A0().metal}),Ze=L0(),Lt=new qt({mass:30,material:Ve.dog,fixedRotation:!0,linearDamping:0});Lt.addShape(new Us(.2),new E(0,0,.24));Lt.addShape(new Us(.2),new E(0,0,-.24));Lt.addShape(new Us(.12),new E(0,.3,.42));Lt.position.set(ee.spawn.x,.2,ee.spawn.z);Lt.collisionFilterGroup=Fh;Lt.collisionFilterMask=ms|So|Na;Lt.allowSleep=!1;$e.addBody(Lt);Lt.addEventListener("collide",o=>{let t=o.body===Lt?o.target:o.body,e=t?.userData?.prop;if(!e||e.held||t.type!==qt.DYNAMIC)return;let n=Math.hypot(Lt.velocity.x,Lt.velocity.z);if(n<3.2||e.slamT&&H.t-e.slamT<.5)return;e.slamT=H.t;let i=Math.min(1.6,n/4)*Math.max(.5,t.mass)**.8*.9;t.wakeUp(),t.applyImpulse(new E(Lt.velocity.x/n*i,.3*i,Lt.velocity.z/n*i),new E(t.position.x,t.position.y+.3,t.position.z)),be.thud(Math.min(1,t.mass/4)),H.shake=Math.min(1,H.shake+.15)});var Q={yaw:ee.spawnYaw,vel:te(),grounded:!0,tumble:0,held:null,heldKind:null,chewT:0,digT:0,sit:0,turnRate:0,prevYaw:ee.spawnYaw,lastVy:0,dirt:0,surface:"wood",airT:0,onFurniture:null,swipeT:0};function D0(){Ze.onStep((o,t)=>{let e=ee.floorTypeAt(o.world.x,o.world.z);be.step(o.world.y>.1?"rug":e,t),Q.dirt>.08&&o.world.y<.1&&(qs.has("sneaky")||vi.add("paw",o.world.x,o.world.y,o.world.z,.09,.6,Q.yaw+Math.PI),Q.dirt=Math.max(0,Q.dirt-.012),Ze.setDirt(Q.dirt)),t>3.5&&ut()>.6&&Fn.spawn("dust",o.world.clone(),1,{color:[.9,.85,.75],size:.05,life:.8,speed:.4,up:.5})})}D0();function Ih(){let o=Ze;rn.remove(o.root),o.root.traverse(t=>{t.geometry&&t.geometry.dispose()}),Ze=L0(),D0(),Ze.setQuality(Da===2?.5:1)}var Xd=(()=>{let o=new oe,t=new Jt({color:1908514,roughness:.35,clearcoat:.8,clearcoatRoughness:.2}),e=new Jt({color:2764081,roughness:.25,metalness:.3,clearcoat:1}),n=new St({color:789517,roughness:.7}),i=new tt(new ye(.2,.205,.07,48),t);i.position.y=.045,o.add(i);let s=new tt(new ye(.185,.198,.016,48),e);s.position.y=.087,o.add(s);let r=new tt(new Je(.203,.012,8,48,Math.PI*1.1),n);r.rotation.x=Math.PI/2,r.rotation.z=Math.PI*.45-Math.PI*.55,r.position.y=.045,o.add(r);let a=new tt(new ye(.045,.048,.022,32),e);a.position.set(0,.104,.05),o.add(a);let l=new tt(new Se(.008,12,8),new Pn({color:6279423}));l.position.set(0,.096,.14),o.add(l);let c=new oe;c.position.set(.13,.012,.12),o.add(c);for(let d=0;d<3;d++){let u=new tt(new Ne(.075,.003,.006),new St({color:7829367}));u.rotation.y=d*2.09,u.position.x=Math.cos(d*2.09)*.03,u.position.z=-Math.sin(d*2.09)*.03,c.add(u)}o.traverse(d=>{d.isMesh&&(d.castShadow=!0,d.receiveShadow=!0)}),rn.add(o);let h=new qt({mass:0,type:qt.KINEMATIC});return h.addShape(new ir(.2,.2,.1,20),new E(0,.05,0)),h.position.set(-1,0,-.3),h.collisionFilterGroup=ms,h.collisionFilterMask=Fh|So|Na,$e.addBody(h),{g:o,body:h,yaw:2.2,turn:0,rideT:0,rideAcc:0,ridden:!1,led:l,brush:c,stuck:0,hum:0}})(),Fd=new cs;function F0(){let o=Xd.body.position,t=Lt.position;return Math.hypot(t.x-o.x,t.z-o.z)<.32&&t.y>.24&&t.y<.42&&Lt.velocity.y<1.5}function s_(o){let t=Xd,e=t.body,n=H.phase==="chaos"||H.phase==="panic",i=n?t.ridden?.42:.34:0,s=0;if(n)if(t.turn!==0)s=Math.sign(t.turn)*Math.min(Math.abs(t.turn),2.2*o),t.turn-=s;else{let f=Math.sin(t.yaw),p=Math.cos(t.yaw);Fd.reset(),$e.raycastClosest(new E(e.position.x+f*.22,.06,e.position.z+p*.22),new E(e.position.x+f*.42,.06,e.position.z+p*.42),{collisionFilterMask:ms|So,skipBackfaces:!0},Fd);let x=e.position.x+f*.3,g=e.position.z+p*.3,m=x<Hi.x0+.3||x>Hi.x1-.3||g<Hi.z0+.3||g>Hi.z1-.3;(Fd.hasHit||m||t.stuck>.6)&&(t.turn=(ut()<.5?-1:1)*(1.2+ut()*1.6),t.stuck=0)}t.yaw+=s;let r=t.turn===0?Math.sin(t.yaw)*i:0,a=t.turn===0?Math.cos(t.yaw)*i:0,l=e.position.x,c=e.position.z;e.position.x+=r*o,e.position.z+=a*o,e.aabbNeedsUpdate=!0,e.quaternion.setFromEuler(0,t.yaw,0),t.g.position.set(e.position.x,0,e.position.z),t.g.rotation.y=t.yaw,t.brush.rotation.y+=o*(n?18:0),t.led.material.color.setHex(n&&Math.sin(H.t*3)>0?6279423:2783912);let h=Lt.position.x-l,d=Lt.position.z-c;if(n&&F0()){let f=Math.cos(s),p=Math.sin(s);Lt.position.x=e.position.x+h*f+d*p,Lt.position.z=e.position.z-h*p+d*f,Q.yaw+=s,t.rideT+=o,t.rideAcc+=o,!t.ridden&&t.rideT>.6?(t.ridden=!0,t.rideAcc=0,gi(300,"Robot rodeo!",He(e.position).add(te(0,1,0)))):t.ridden&&t.rideAcc>4&&(t.rideAcc=0,gi(80,"Still riding the robot"))}else t.rideT=Math.max(0,t.rideT-o*2);n&&vi.clean(e.position.x,e.position.z,.22,o*.35)}var Wi=new cs;function Bh(o,t,e=2){return Wi.reset(),$e.raycastClosest(new E(o,e+.25,t),new E(o,-.5,t),{collisionFilterMask:ms,skipBackfaces:!0},Wi),Wi.hasHit?Wi.hitPointWorld.y:0}var Dn={},Re={mx:0,my:0,camDX:0,camDY:0,grab:!1,bark:!1,jump:!1,act:!1,sit:!1,zoom:!1};addEventListener("keydown",o=>{Dn[o.code]=!0,o.code==="Space"&&(Re.jump=!0,o.preventDefault()),o.code==="KeyF"&&(Re.grab=!0),o.code==="KeyB"&&(Re.bark=!0),o.code==="KeyM"&&be.setMuted(!be.muted),o.code==="Escape"&&H.phase!=="title"&&X0(),o.code==="KeyP"&&oi&&H.phase==="chaos"&&(H.phaseT=Wd)});addEventListener("keyup",o=>{Dn[o.code]=!1});Gn.addEventListener("contextmenu",o=>o.preventDefault());Gn.addEventListener("mousedown",o=>{if(!(H.phase==="title"||H.paused)){if(document.pointerLockElement!==Gn)try{Gn.requestPointerLock()?.catch?.(()=>{})}catch{}o.button===0&&(Re.grab=!0),o.button===2&&(Re.bark=!0)}});var Yd=!1,kd=0,Hd=0;Gn.addEventListener("pointerdown",o=>{Yd=!0,kd=o.clientX,Hd=o.clientY});addEventListener("pointerup",()=>{Yd=!1});addEventListener("mousemove",o=>{document.pointerLockElement===Gn?(Re.camDX+=o.movementX,Re.camDY+=o.movementY):Yd&&(Re.camDX+=o.clientX-kd,Re.camDY+=o.clientY-Hd,kd=o.clientX,Hd=o.clientY)});function Vd(){let o=navigator.getGamepads?[...navigator.getGamepads()].find(s=>s):null;if(!o)return null;let t=s=>Math.abs(s)<.15?0:s,e=s=>o.buttons[s]?.pressed,n=Vd.prev||{},i={x:t(o.axes[0]),y:t(o.axes[1]),cx:t(o.axes[2]),cy:t(o.axes[3]),a:e(0),b:e(1),x_:e(2),y_:e(3),rt:(o.buttons[7]?.value||0)>.4,lb:e(4)};return i.a&&!n.a&&(Re.jump=!0),i.b&&!n.b&&(Re.bark=!0),i.x_&&!n.x_&&(Re.grab=!0),Vd.prev=i,i}var pe={yaw:ee.spawnYaw+Math.PI,pitch:.55,dist:3.4,target:te(),pos:te(),idle:0,mode:"follow"},ur=new lo;function o_(o,t){if(pe.mode==="follow"){Re.camDX||Re.camDY?pe.idle=0:pe.idle+=t,pe.yaw-=Re.camDX*.0026,pe.pitch=xi(pe.pitch+Re.camDY*.0026*.7,.18,1.15),Re.camDX=Re.camDY=0;let i=Math.hypot(Q.vel.x,Q.vel.z);pe.idle>1.2&&i>1&&(pe.yaw+=Eh(pe.yaw,Q.yaw+Math.PI)*(1-Math.exp(-1.2*t)));let s=He(Lt.position).add(te(0,.45-Q.sit*.1,0));pe.target.lerp(s,1-Math.exp(-10*t));let r=pe.dist+(i>4?.5:0),a=te(Math.sin(pe.yaw)*Math.cos(pe.pitch),Math.sin(pe.pitch),Math.cos(pe.yaw)*Math.cos(pe.pitch)).multiplyScalar(r),l=pe.target.clone().add(a);l.x=xi(l.x,Hi.x0+.25,Hi.x1-.25),l.z=xi(l.z,Hi.z0+.3,Hi.z1-.25),l.y=xi(l.y,.4,3.6);let c=l.clone().sub(pe.target),h=c.length();c.normalize(),ur.set(pe.target,c),ur.far=h;let d=ur.intersectObjects(ee.walls,!1)[0],u=!1;if(d){let p=Math.max(.7,d.distance-.18);l.copy(pe.target).addScaledVector(c,p),u=p>d.distance-.1,u||pe.pos.lerp(l,.5)}pe.pos.lerp(l,1-Math.exp(-8*t)),Qe.position.copy(pe.pos),Qe.lookAt(pe.target),ur.set(pe.target,Qe.position.clone().sub(pe.target).normalize()),ur.far=Qe.position.distanceTo(pe.target);let f=new Set(ur.intersectObjects(ee.interiorWalls,!1).map(p=>p.object));for(let p of ee.interiorWalls){let x=f.has(p);p.userData.fade=Ti(p.userData.fade,x?0:1,10,t),p.visible=p.userData.fade>.04,p.material.opacity=p.userData.fade,p.material.depthWrite=p.userData.fade>.9,p.castShadow=!0}}if(H.shake>0){let n=H.shake*H.shake*.12;Qe.position.add(te((ut()-.5)*n,(ut()-.5)*n,(ut()-.5)*n)),H.shake=Math.max(0,H.shake-t*1.8)}let e=55+(Math.hypot(Q.vel.x,Q.vel.z)>4.5?8:0)-(H.timeScale<.6?6:0);Qe.fov=Ti(Qe.fov,e,4,t),Qe.updateProjectionMatrix()}var B0=Ut("pops");function gi(o,t,e){if(H.phase!=="chaos"&&H.phase!=="panic")return;H.comboT>0?H.combo++:H.combo=1,H.comboT=3.5;let n=Math.min(1+(H.combo-1)*.5,5),i=Math.round(o*n);H.score+=i,H.log.push({label:t,pts:i}),H.labels.add(t),H.stats.maxMult=Math.max(H.stats.maxMult,n),be.point(H.combo),Ze.happy=1;let s=document.createElement("div");s.className="pop",s.innerHTML=`<b>+${i}</b><span></span>`,s.querySelector("span").textContent=t+(H.combo>1?`  \xD7${n.toFixed(1)}`:""),s._pos=e?e.clone():He(Lt.position).add(te(0,1,0)),s._t=0,B0.appendChild(s),z0()}function z0(){let o=Ut("score");o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump")}function r_(o){for(let t of[...B0.children]){t._t+=o;let e=t._pos.clone().add(te(0,t._t*.5,0)).project(Qe);t.style.transform=`translate(${(e.x*.5+.5)*innerWidth}px, ${(-e.y*.5+.5)*innerHeight}px) translate(-50%,-50%)`,t.style.opacity=String(xi(1.6-t._t,0,1)),(t._t>1.6||e.z>1)&&t.remove()}}function a_(o=1.1,t=.22){H.slowT=o,H.slowScale=t}var l_={vase:"Smashed the vase!",frame:"Broke the photo frame",mug:"Mug down!",bowl:"Fruit bowl, gone",plate:"Plate smashed",glass:"Glass shattered",tlamp:"Lamp smashed",tv:"TV DESTROYED!",lamp:"Lamp toppled"};function c_(){for(let o of N0.splice(0)){let t=o.p;if((o.type==="break"||o.type==="knock"&&t.knockPts)&&H.phase!=="title"){let e=o.pos||He(t.body.position);Math.hypot(e.x-Lt.position.x,e.z-Lt.position.z)>1.3&&H.t-(H.lastHitT??-99)<2.5&&!t.held?(H.chainN=(H.chainN||0)+1,gi(150*Math.min(H.chainN,3),H.chainN>1?`Chain reaction \xD7${H.chainN}!`:"Chain reaction!",e.clone().add(te(0,.6,0)))):H.chainN=0,H.lastHitT=H.t}if(o.type==="break"){let e=t.breakable,n=t.kind==="glass"||t.kind==="frame",i=t.kind==="vase"||t.kind==="tv"?1.6:.8;be.shatter(i,n),H.stats.breaks++,gi(e.points,l_[t.kind]||"Smashed "+t.name,o.pos),H.shake=Math.min(1,H.shake+.35*i),H.hitStop=.05,e.slowmo&&a_(1.3,.2),Fn.spawn("dust",o.pos.clone(),6,{color:[.95,.95,.95],size:.06,life:.9,speed:1});let s=Bh(o.pos.x,o.pos.z,o.pos.y);(e.mess==="water"||t.kind==="vase")&&(vi.add("water",o.pos.x,s,o.pos.z,.6+ut()*.3,4),Fn.spawn("drop",o.pos.clone(),18,{color:[.75,.85,.95],size:.015,life:.8,speed:2}))}else if(o.type==="knock"){if(t.kind==="chair"&&H.stats.chairs++,t.knockPts&&gi(t.knockPts,t.kind==="plant"?"Toppled the plant!":t.kind==="trash"?"Bin raid!":t.kind==="chair"?"Chair down":"Knocked "+t.name,He(t.body.position)),t.kind!=="cushion"&&be.thud(t.body.mass/4),t.kind==="plant"){let e=He(t.body.position).add(te(0,.45,0).applyQuaternion(t.mesh.quaternion));for(let n=0;n<4;n++)vi.add("soil",e.x+(ut()-.5)*.5,0,e.z+(ut()-.5)*.5,.35+ut()*.3,3);Fn.spawn("chunk",e,40,{color:[.2,.14,.09],size:.025,life:8,speed:1.5}),H.shake=Math.min(1,H.shake+.4)}if(t.kind==="trash"){let e=He(t.body.position);for(let n=0;n<6;n++)vi.add("trash",e.x+(ut()-.5)*1.2,0,e.z+(ut()-.5)*1.2,.18+ut()*.15,1.5);Fn.spawn("chunk",e.add(te(0,.3,0)),25,{color:[.85,.82,.75],size:.04,life:12,speed:1.6})}}}}var dA=te();function U0(){let o=Ze.mouthWorld(te()),t=te(Math.sin(Q.yaw),0,Math.cos(Q.yaw)),e=null,n=.62,i=(r,a,l)=>{let c=a.x-o.x,h=a.z-o.z,d=a.y-(Lt.position.y-.2),u=Math.hypot(c,h);if(d<-.3||d>.85)return;let f=(c*t.x+h*t.z)/(u||1),p=u-f*.15+Math.abs(d-.2)*.2;u<.62&&p<n&&(n=p,e={obj:r,kind:l})};for(let r of xn.list)!r.removed&&!r.held&&r.grabbable&&i(r,He(r.body.position),"prop");for(let r of xn.shards)r.held||i(r,He(r.body.position),"shard");let s=ee.duvet.nearestIndex(o.clone().add(te(Math.sin(Q.yaw)*.1,-.25,Math.cos(Q.yaw)*.1)),.6);return s>=0&&(!e||n>.25)&&(e={obj:ee.duvet,kind:"duvet",index:s}),e}function O0(o){if(!o)return;if(o.kind==="duvet"){Q.held=o,ee.duvet.grab=o.index,be.rip();return}let t=o.obj;t.held=!0,$e.removeBody(t.body),t.onHolder&&(t.onHolder=!1,t.body.type=qt.DYNAMIC,t.body.mass=.15,t.body.updateMassProperties()),Q.held=o,be.chew()}function Nh(o=!1){let t=Q.held;if(!t)return;if(Q.held=null,Q.chewT=0,t.kind==="duvet"){ee.duvet.grab=-1;return}let e=t.obj;e.held=!1;let n=e.mesh;e.isShard?(e.body.position.set(n.position.x,Math.max(n.position.y,.06),n.position.z),e.body.quaternion.set(n.quaternion.x,n.quaternion.y,n.quaternion.z,n.quaternion.w)):xn.bodyFromMesh(e);let i=o?3:.6;e.body.velocity.set(Q.vel.x+Math.sin(Q.yaw)*i,o?1.6:.4,Q.vel.z+Math.cos(Q.yaw)*i),e.body.angularVelocity.set(ut()*3,ut()*3,ut()*3),$e.addBody(e.body),e.body.wakeUp()}function k0(){let o=te(Math.sin(Q.yaw),0,Math.cos(Q.yaw)),t=He(Lt.position),e=0,n=i=>{let s=He(i.position),r=s.clone().sub(t),a=s.y-(t.y-.2);r.y=0;let l=r.dot(o),c=Math.abs(r.x*o.z-r.z*o.x);if(l>.1&&l<1&&c<.45&&a>-.2&&a<1.05){let h=o.clone().multiplyScalar(2.4*Math.max(.6,i.mass)**.75).add(te(0,i.mass>2?.2:.8,0));i.wakeUp(),i.applyImpulse(new E(h.x,h.y,h.z),new E(s.x,i.mass>2?s.y+.35:Math.max(s.y+.05,t.y+.3),s.z)),e++}};for(let i of xn.list)!i.removed&&!i.held&&i.body.type!==qt.KINEMATIC&&n(i.body);for(let i of xn.shards)i.held||n(i.body);Q.swipeT=.35,Q.grounded&&(Lt.velocity.y=2.1),e?be.thud(.3):be.whoosh()}function La(o){for(let t of ee.hideZones)if(o.x>t.x0&&o.x<t.x1&&o.z>t.z0&&o.z<t.z1&&o.y<t.yMax)return t;return null}function jd(){let o=[],t=(h,d,u,f)=>{d=u_(d,u,f),d>.2&&o.push({label:h,w:d})},e={};for(let h of xn.shards){let d=He(h.body.position);if(!La(d)){let u=h.from.name;e[u]=e[u]||{w:0,pos:d},e[u].w+=.8}}for(let h in e)t(`Pieces of ${h} in plain sight`,e[h].w,e[h].pos);for(let h of xn.list){if(h.removed)continue;let d=He(h.body.position);if(!(La(d)&&!h.held)){if(h.chewed){t(h.kind==="sandwich"?"The sandwich is gone":h.kind==="mail"?"The mail, in shreds":`A chewed-up ${h.kind==="cushion"?"cushion":h.kind}`,8,d);continue}if(h.kind==="cushion"){let u=ee.sofaSeat;d.x>u.x0-.1&&d.x<u.x1+.2&&d.z>u.z0-.1&&d.z<u.z1+.1&&d.y>.35||t("A cushion on the floor",3,d);continue}if(h.kind==="tp"&&!h.onHolder){t("The toilet paper roll",2,d);continue}if(h.knocked){let u=xn.upness(h),f=d.distanceTo(h.startPos);(h.knock?.tip&&u<.7||!h.knock?.tip&&f>.4)&&t(h.kind==="plant"?"The plant, lying on its side":`${R0(h.name)} knocked over`,h.evidence||2,d)}}}let n=0,i=0,s=0,r=0;for(let h of vi.list){if(Ce.noKitchen&&H0(h.mesh.position))continue;let d=h.weight*h.amount;h.kind==="soil"?n+=d:h.kind==="water"?i+=d:h.kind==="paw"?s+=d:r+=d}t("Soil all over the floor",n,null,"mess"),t("Puddles",i,null,"mess"),t("Muddy paw prints",s,null,"mess"),t("Rubbish everywhere",r,null,"mess");let a=Fn.p.filter(h=>h.kind==="feather"&&h.landed).length;t("Feathers everywhere",a*.3,null,"mess"),t("A toilet paper river",dr.visibleLength()*.8,null,"mess");let l=W0();l>.3&&t("The duvet is on the floor",l*18,null,"bed"),Q.sit<.8&&t("You weren't sitting nicely",10,null,"sit"),Q.dirt>.15&&t("Your muddy paws",Q.dirt*14,null,"mess"),Q.held&&Q.held.kind!=="duvet"&&t(`${R0(Q.held.obj.name)} in your mouth`,8,null,"mouth"),o.sort((h,d)=>d.w-h.w);let c=o.reduce((h,d)=>h+d.w,0);return{items:o,total:c}}var R0=o=>o.charAt(0).toUpperCase()+o.slice(1),H0=o=>o.x>1.4&&o.z<1,h_=o=>o.x<-1.5&&o.z>1.1;function u_(o,t,e){return Ce.noKitchen&&t&&H0(t)||Ce.noSit&&e==="sit"||Ce.ignoreUnder&&o<Ce.ignoreUnder&&e!=="sit"&&e!=="mouth"?0:(Ce.mess&&e==="mess"&&(o*=Ce.mess),Ce.bedMul&&(e==="bed"||t&&h_(t))&&(o*=Ce.bedMul),o*=Ce.evMul||1,qs.has("charm")&&(o*=.8),o)}function Zd(o){let t=xi((o-9)/8,0,1),e=.2*Math.PI+t*.6*Math.PI,n=.16+.62*Math.sin(Math.PI*xi((o-8.2)/9.6,0,1)),i=te(Math.cos(e)*Math.cos(n),Math.sin(n),-Math.sin(e)*Math.cos(n));ee.sun.position.copy(i.multiplyScalar(22)),ee.sun.target.position.set(0,0,0);let s=1-Math.sin(xi(n/.78,0,1)*Math.PI/2);ee.sun.color.setRGB(1,.93-s*.2,.85-s*.38),ee.sun.intensity=3.2+(1-s)*1.6,rn.environmentIntensity=.38+(1-s)*.1;let r=xi((o-15.5)/1.5,0,1);for(let a of ee.lamps)a.light.intensity=.6+r*2.5}var Ws=new an(46,16/9,.1,60);Ws.position.set(.2,15.5,9.6);Ws.lookAt(0,0,.3);function V0(){let e=document.createElement("canvas");e.width=640,e.height=360;let n=Ws.aspect;Ws.aspect=Gn.width/Gn.height,Ws.updateProjectionMatrix();for(let h of ee.interiorWalls)h.material.opacity=1;We.root.visible=We.root.visible,zn.render(rn,Ws);let i=e.getContext("2d"),s=Gn.width,r=Gn.height,a=16/9,l=s,c=s/a;return c>r&&(c=r,l=r*a),i.drawImage(Gn,(s-l)/2,(r-c)/2,l,c,0,0,640,360),Ws.aspect=n,e.toDataURL("image/jpeg",.85)}function fr(o){H.phase=o,H.phaseT=0,document.body.dataset.phase=o}var Lh=()=>Ce.short.charAt(0).toUpperCase()+Ce.short.slice(1),ii=o=>String(o).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function Kd(o=!1){return H.goals.map(t=>`<li class="${t.done?"done":o?"missed":""}"><span>${ii(t.text)}${t.end&&!t.done&&!o?' <span class="end">(when they get home)</span>':""}</span><span class="b">+${t.bonus}</span></li>`).join("")}function G0(){Ut("todolist").innerHTML=Kd()}var Ah=0;function d_(o){let t=Ut("toast");t.innerHTML=o,t.className="show",Ah=2.8}function Jd(o=!1){let t=!1;for(let e of H.goals){if(e.done||!!e.end!==o)continue;let n=!1;try{n=e.test(H)}catch{}n&&(e.done=!0,H.bonus+=e.bonus,t=!0,o||(d_(`To-do done: ${ii(e.text)}<b>+${e.bonus}</b>`),be.point(9),Ze.happy=1,z0()))}t&&G0()}var Ei={x:0,z:0,ok:!1},f_=(o,t,e,n,[i,s,r,a])=>{let l=(e-o)*(a-s)-(n-t)*(r-i);if(Math.abs(l)<1e-9)return!1;let c=((i-o)*(a-s)-(s-t)*(r-i))/l,h=((i-o)*(n-t)-(s-t)*(e-o))/l;return c>=0&&c<=1&&h>=-.02&&h<=1.02};function p_(){let o=Lt.position,t=Lt.velocity,e=.22;if(!isFinite(o.x+o.y+o.z)){o.set(ee.spawn.x,.4,ee.spawn.z),t.set(0,0,0),Ei.ok=!1;return}Ei.ok&&o.y<2.3&&Math.hypot(o.x-Ei.x,o.z-Ei.z)<.6&&(ee.wallSegs||[]).some(n=>f_(Ei.x,Ei.z,o.x,o.z,n))&&(o.x=Ei.x,o.z=Ei.z,t.x*=-.2,t.z*=-.2),o.x<-7+e&&(o.x=-7+e,t.x=Math.max(0,t.x)),o.x>7-e&&(o.x=7-e,t.x=Math.min(0,t.x)),o.z<-5+e&&(o.z=-5+e,t.z=Math.max(0,t.z)),o.z>5-e&&(o.z=5-e,t.z=Math.min(0,t.z)),o.y<-.2&&(o.y=.3,t.y=0),Ei.x=o.x,Ei.z=o.z,Ei.ok=!0;for(let n of xn.list){let i=n.body;if(!i||i.type!==qt.DYNAMIC)continue;let s=i.position;if(!isFinite(s.x+s.y+s.z)){s.set(ee.spawn.x,.5,ee.spawn.z),i.velocity.set(0,0,0);continue}let r=!1;s.x<-6.9&&(s.x=-6.9,r=!0),s.x>6.9&&(s.x=6.9,r=!0),s.z<-4.9&&(s.z=-4.9,r=!0),s.z>4.9&&(s.z=4.9,r=!0),s.y<-.3&&(s.y=.3,r=!0),r&&(i.velocity.scale(.2,i.velocity),i.aabbNeedsUpdate=!0)}}function W0(){let o=Math.min(.6,H.duvBase||0);return Math.max(0,(ee.duvet.offBedFraction()-o)/(1-o))}function q0(){Ut("title").classList.add("hide"),be.start();try{Gn.requestPointerLock()?.catch?.(()=>{})}catch{}fr("intro"),be.door(),Gd(`${Ce.id==="usual"?"Your human":Lh()} just left.`,"Eight hours. Nobody watching. Three things on the to-do list."),G0(),Ut("ownerhint").textContent=Ce.id==="usual"?"":`${Lh()}: ${Ce.blurb.split(".")[0]}.`}var Rh=0;function Gd(o,t,e=""){let n=Ut("banner");n.querySelector("h2").textContent=o,n.querySelector("p").textContent=t,n.className="show "+e,Rh=3.2}function X0(){if(H.paused=!H.paused,Ut("pause").classList.toggle("show",H.paused),H.paused)document.pointerLockElement&&document.exitPointerLock();else try{Gn.requestPointerLock()?.catch?.(()=>{})}catch{}}Ut("resume").onclick=()=>X0();document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&(H.phase==="chaos"||H.phase==="panic")&&H.paused});function Y0(){return H.phase==="chaos"?9+H.phaseT/Wd*8:H.phase==="panic"||H.phase==="reveal"||H.phase==="results"?17:9}var j0=null;function m_(){fr("reveal"),document.pointerLockElement&&document.exitPointerLock(),Nh(!1),pe.mode="cine",We.root.visible=!0,We.root.position.set(4.45,0,5.7),We.root.rotation.y=Math.PI,be.door(),H.ev=jd();let o=H.ev.total;H.rating=o<=18?"good":o<=50?"sus":"busted";for(let t of xn.list){if(t.removed)continue;let e=He(t.body.position);if(t.startPos&&e.distanceTo(t.startPos)<.3)continue;let n=La(e);n&&H.hiddenIn.add(n.name)}for(let t of xn.shards){let e=La(He(t.body.position));e&&H.hiddenIn.add(e.name)}Jd(!0)}function g_(){fr("results");let o=V0(),t=Ce.mult[H.rating],e=Math.round(H.score*t)+H.bonus,n={good:"Good Boy",sus:"Suspicious",busted:"Busted"}[H.rating],i=Lh(),s={good:`${i} believes every word you didn't say.`,sus:`${i} is squinting at you. Hard.`,busted:`${i} saw everything. Everything.`}[H.rating];Ut("r-evh").textContent=`${i} noticed`,Ut("r-todo").innerHTML=Kd(!0),Ut("r-bonus").textContent="+"+H.bonus.toLocaleString(),Ut("r-title").textContent=n,Ut("r-line").textContent=s,Ut("r-chaos").textContent=H.score.toLocaleString(),Ut("r-mult").textContent="\xD7"+t,Ut("r-final").textContent=e.toLocaleString(),Ut("r-sus").textContent=Math.round(H.ev.total),Ut("r-before").src=j0||"",Ut("r-after").src=o;let r=Ut("r-ev");r.innerHTML="";for(let h of H.ev.items.slice(0,6)){let d=document.createElement("li");d.textContent=h.label,r.appendChild(d)}if(!H.ev.items.length){let h=document.createElement("li");h.textContent="Nothing. Not a thing.",r.appendChild(h)}let a=[...H.log].sort((h,d)=>d.pts-h.pts).slice(0,4),l=Ut("r-best");l.innerHTML="";for(let h of a){let d=document.createElement("li");d.textContent=`${h.label} (+${h.pts})`,l.appendChild(d)}let c=Math.max(Ct.best,(()=>{try{return+localStorage.getItem("had-best")||0}catch{return 0}})());if(P0())try{e>c&&localStorage.setItem("had-best",String(e))}catch{}Ut("r-hi").textContent=oi?"Test mode":e>c?"New best!":`Best: ${c.toLocaleString()}`,oi?(Ut("r-unlock").textContent="",Ut("r-unlock").className="",Ut("r-prog").textContent="Test mode: this run was not banked, and your real progress is untouched."):x_(e,c),Ut("results").className="show "+H.rating,be.sting(H.rating!=="busted")}function x_(o,t){let e=c=>Gs(c,Ct).map(h=>h.name),n=[...e(ds),...e(fs),...e(Vs)],i=H.goals.filter(c=>c.done).length,s=Ct.day;Ct.day++,Ct.bank+=o,Ct.goalsDone+=i,Ct.best=Math.max(t,o),Ct.lastGoals=H.goals.map(c=>c.id),Ct.lastOwner=Ce.id,H.rating==="good"&&Ct.goodBoys++,P0()&&Nd(Ct);let r=[...e(ds),...e(fs),...e(Vs)].filter(c=>!n.includes(c));H.unlockedNow=r,Ut("r-unlock").textContent=r.length?`Unlocked: ${r.join(", ")}!`:"",Ut("r-unlock").className=r.length?"show":"";let a=Ld(Ct),l=[`Day ${s} banked: +${o.toLocaleString()}, lifetime ${Ct.bank.toLocaleString()}.`];if(a.score&&l.push(`Next: ${a.score.name} at ${a.score.at.toLocaleString()}.`),a.perk){let c=a.perk.goals-Ct.goalsDone;l.push(`${c} more to-do${c===1?"":"s"} for the ${a.perk.name} trick.`)}Ut("r-prog").innerHTML=ii(l.join(" "))+(a.score?`<div class="bar"><i style="width:${Math.min(100,Ct.bank/a.score.at*100).toFixed(1)}%"></i></div>`:"")}Ut("again").onclick=()=>location.reload();function v_(o,t,e){let n=H.phase==="chaos"||H.phase==="panic",i=0,s=0;n&&((Dn.KeyW||Dn.ArrowUp)&&(s+=1),(Dn.KeyS||Dn.ArrowDown)&&(s-=1),(Dn.KeyA||Dn.ArrowLeft)&&(i-=1),(Dn.KeyD||Dn.ArrowRight)&&(i+=1),e&&(i+=e.x,s-=e.y,Re.camDX+=e.cx*14,Re.camDY+=e.cy*9));let r=Math.hypot(i,s);r>1&&(i/=r,s/=r);let a=n&&(Dn.ShiftLeft||Dn.ShiftRight||e?.rt)&&r>.1;a&&H.stamina>0?H.stamina=Math.max(0,H.stamina-o/(Ct.breed==="husky"?6.5:3.5)):H.stamina=Math.min(1,H.stamina+o/5);let l=a&&H.stamina>.02;Q.zoom=l;let c=te(-Math.sin(pe.yaw),0,-Math.cos(pe.yaw)),h=te(-c.z,0,c.x),d=c.multiplyScalar(s).add(h.multiplyScalar(i)),u=n&&(Dn.KeyC||e?.lb);Q.sitTarget=u&&Q.grounded&&r<.1?1:0;let f=l?6.8:2.9,p=Lt.velocity,x=te(p.x,0,p.z),g=ee.floorTypeAt(Lt.position.x,Lt.position.z),m=Lt.position.y<.3;Q.surface=g;let v=Q.grounded?g==="rug"?16:g==="tile"?9:11:2.5;l&&m&&g!=="rug"&&(v*=.45),Q.tumble>0&&(v=.6),Q.sitTarget&&d.set(0,0,0);let M=d.clone().multiplyScalar(f),y=x.length();if(Q.tumble<=0&&l&&m&&g!=="rug"&&y>4.6&&M.lengthSq()>1&&x.clone().normalize().dot(M.clone().normalize())<-.2&&(Q.tumble=.95,be.thud(.7),H.shake=Math.min(1,H.shake+.3),gi(120,"Wipeout!",He(Lt.position).add(te(0,.8,0)))),x.lerp(M,1-Math.exp(-v*o)),p.x=x.x,p.z=x.z,M.lengthSq()>.01&&Q.tumble<=0){let b=Math.atan2(M.x,M.z),_=l?7:9;Q.yaw+=xi(Eh(Q.yaw,b),-_*o,_*o)}else y>.6&&Q.tumble<=0&&(Q.yaw+=xi(Eh(Q.yaw,Math.atan2(x.x,x.z)),-4*o,4*o));Q.turnRate=Eh(Q.prevYaw,Q.yaw)/Math.max(o,1e-4),Q.prevYaw=Q.yaw,Lt.quaternion.setFromEuler(0,Q.yaw,0),Wi.reset(),$e.raycastClosest(new E(Lt.position.x,Lt.position.y+.05,Lt.position.z),new E(Lt.position.x,Lt.position.y-.27,Lt.position.z),{collisionFilterMask:ms|So,skipBackfaces:!0},Wi);let w=Wi.hasHit&&p.y<1.5;if(!w)for(let b of[.24,-.24]){let _=Math.sin(Q.yaw)*b,I=Math.cos(Q.yaw)*b;Wi.reset(),$e.raycastClosest(new E(Lt.position.x+_,Lt.position.y+.05,Lt.position.z+I),new E(Lt.position.x+_,Lt.position.y-.27,Lt.position.z+I),{collisionFilterMask:ms,skipBackfaces:!0},Wi),Wi.hasHit&&p.y<1.5&&(w=!0)}if(!w&&F0()&&(w=!0),!Q.grounded&&w&&(Q.landV=Math.abs(Q.lastVy),Q.landV>3&&(be.thud(.5),H.shake=Math.min(1,H.shake+.12))),Q.grounded=w,Q.lastVy=p.y,Re.jump&&w&&n&&Q.tumble<=0&&(p.y=(l?4.6:4.3)*(qs.has("spring")?1.15:1),Q.grounded=!1,be.whoosh()),Re.jump=!1,w&&p.y>0&&p.y<1.5&&!Q.swipeT&&(p.y=Math.min(p.y,.5)),w&&Lt.position.y>.5){let b=Lt.position,_=b.y>.95?b.x>5.5?"counter":"island":b.x<-2.5&&b.z>2.5?"bed":b.x<-2.6&&b.z<0&&b.x>-3.8?"sofa":b.x>.5&&b.x<2.6&&b.z<-3?"table":b.z<-4.2?"sideboard":"furniture",I={counter:[250,"Counter surfing!"],island:[250,"Up on the island!"],bed:[120,"The forbidden bed"],sofa:[60,"Sofa privileges"],table:[180,"Dancing on the table"],sideboard:[120,"Up on the sideboard"]}[_];I&&!H.firsts[_]&&(H.firsts[_]=1,gi(I[0],I[1]))}let S=vi.nearest(Lt.position.x,Lt.position.z,.3);if(S&&(S.kind==="soil"||S.kind==="water")&&Lt.position.y<.3&&(Q.dirt=Math.min(1,Q.dirt+o*(S.kind==="soil"?.5:.25)),Ze.setDirt(Q.dirt)),g==="rug"&&y>.5&&(Q.dirt=Math.max(0,Q.dirt-o*.08),Ze.setDirt(Q.dirt)),Q.tumble>0&&(Q.tumble-=o),Q.swipeT>0&&(Q.swipeT-=o),Q.vel.set(p.x,p.y,p.z),!n){Re.grab=Re.bark=!1;return}let R=Q.held?null:U0();if(Q.focus=R,Re.grab&&(Q.held?Nh(l):R?O0(R):k0()),Re.grab=!1,Re.bark){be.bark(),Ze.bark();for(let b of xn.list){if(b.removed||b.held||b.body.type===qt.KINEMATIC)continue;let _=b.body.position.distanceTo(Lt.position);_<2.2&&b.body.mass<1.5&&(b.body.wakeUp(),b.body.velocity.y+=.6*(1-_/2.2),b.body.angularVelocity.x+=(ut()-.5)*3)}H.barkCd<=0&&(gi(Ct.breed==="choc"?30:15,"Woke the neighbours"),H.barkCd=6,H.stats.barks++),Q.held&&Nh(!1)}Re.bark=!1,H.barkCd-=o;let P=Dn.KeyE||e?.y_;if(Q.action=null,P&&Q.tumble<=0){let b=He(Lt.position);if(Q.held&&Q.held.kind!=="duvet"&&Q.held.obj.chewable&&!Q.held.obj.chewed){if(Q.action="chew",Q.chewT+=o,Math.floor(Q.chewT*7)!==Math.floor((Q.chewT-o)*7)&&be.chew(),Q.chewT>(Ct.breed==="lab"?1.1:2.2)){let _=Q.held.obj;if(_.chewed=!0,_.mesh.children.forEach(I=>{I.material&&(I.material=I.material.clone(),I.material.color.multiplyScalar(.7))}),_.mesh.scale.set(1.08,.7,.92),gi(_.chewable,{cushion:"Cushion explosion!",sandwich:"Ate the sandwich!",mail:"Shredded the mail!"}[_.kind]||`Chewed ${_.name}`),_.kind==="sandwich"&&_.mesh.scale.set(.55,.45,.4),_.chewFx==="paper"){be.rip();let I=Ze.mouthWorld(te());Fn.spawn("chunk",I,40,{color:[.95,.93,.88],size:.03,life:1e9,speed:2.2,up:1.2});for(let F=0;F<4;F++)vi.add("trash",I.x+(ut()-.5)*.9,0,I.z+(ut()-.5)*.9,.14+ut()*.1,1.2)}else _.chewFx==="feathers"?(be.rip(),Fn.spawn("feather",Ze.mouthWorld(te()),70,{color:[1,1,.98],size:.025,life:1e9,speed:2.5,up:1.4,spread:.2})):Fn.spawn("chunk",Ze.mouthWorld(te()),12,{color:[.6,.5,.4],size:.015,life:1e9,speed:1.2});Q.chewT=0}}else{let _=ee.plant,I=He(_.body.position);if(I.distanceTo(b.clone().setY(I.y))<.9&&!Q.held){if(Q.action="dig",Q.digT+=o,Math.floor(Q.digT*5)!==Math.floor((Q.digT-o)*5)){be.dig();let N=Ze.mouthWorld(te());N.y=Math.max(.05,N.y),Fn.spawn("chunk",N,6,{color:[.2,.14,.09],size:.02,life:8,speed:1.6,vel:te(-Math.sin(Q.yaw)*1.5,1,-Math.cos(Q.yaw)*1.5)}),vi.add("soil",b.x-Math.sin(Q.yaw)*.5+(ut()-.5)*.4,0,b.z-Math.cos(Q.yaw)*.5+(ut()-.5)*.4,.25+ut()*.2,2.5),Q.dirt=Math.min(1,Q.dirt+.04),Ze.setDirt(Q.dirt)}Math.floor(Q.digT)!==Math.floor(Q.digT-o)&&Q.digT<6.5&&gi(110,"Digging to China")}else{let N=Ze.mouthWorld(te()),U=qs.has("tongue"),B=vi.clean(N.x+Math.sin(Q.yaw)*.1,N.z+Math.cos(Q.yaw)*.1,U?.5:.35,o*(U?1.2:.6)),T=dr.eatNear(N.x,N.z,U?.45:.3),j=0;for(let O=Fn.p.length-1;O>=0;O--){let X=Fn.p[O];X.landed&&(X.pos.x-N.x)**2+(X.pos.z-N.z)**2<.12&&(Fn.p.splice(O,1),j++)}Q.action="lick",(B||T||j)&&ut()<.2&&be.lick()}}}else Q.digT=Math.max(0,Q.digT-o*.2)}function y_(o){if(!Q.held)return;if(Q.held.kind==="duvet"){let a=Ze.mouthWorld(te());ee.duvet.grabPos=a,Lt.velocity.x*=.97,Lt.velocity.z*=.97;return}let t=Q.held.obj,e=Ze.mouthSocket;e.updateMatrixWorld(!0);let n=e.getWorldQuaternion(new ln),i=e.getWorldPosition(te());t.mesh.quaternion.copy(n),t.kind==="tp"&&t.mesh.quaternion.multiply(new ln().setFromEuler(new cn(0,Math.PI/2,0)));let r=new ci().setFromObject(t.mesh).getCenter(te()).sub(t.mesh.position);if(t.mesh.position.copy(i).sub(r),Q.action==="chew"&&t.mesh.position.add(te((ut()-.5)*.02,(ut()-.5)*.02,0)),t.isShard?t.body.position.set(t.mesh.position.x,t.mesh.position.y,t.mesh.position.z):xn.bodyFromMesh(t),t.kind==="tp"){let a=Bh(i.x,i.z,Lt.position.y),l=dr.add(te(i.x-Math.sin(Q.yaw)*.3,0,i.z-Math.cos(Q.yaw)*.3),a);if(l){ut()<.3&&be.paper(),H.tpMeters+=l;let c=Math.max(.025,.055-dr.length*8e-4);t.roll.scale.set(c/.055,1,c/.055),H.tpMeters>=H.tpNext&&(gi(Math.round(H.tpNext===5?250:150),H.tpNext===5?"Toilet paper river!":`${Math.round(H.tpNext)} m of toilet paper`),H.tpNext+=5)}}}function M_(){Ut("score").textContent=H.score.toLocaleString();let o=Ut("combo");H.combo>1&&H.comboT>0?(o.textContent=`Combo \xD7${Math.min(1+(H.combo-1)*.5,5).toFixed(1)}`,o.style.opacity=String(xi(H.comboT,0,1))):o.style.opacity="0";let t=Y0(),e=Math.floor(t),n=Math.floor((t-e)*60/5)*5,i=`${(e+11)%12+1}:${String(n).padStart(2,"0")} ${e>=12?"PM":"AM"}`;Ut("clock").textContent=H.phase==="panic"?`0:${String(Math.max(0,Math.ceil(Th-H.phaseT))).padStart(2,"0")}`:i,Ut("clocklab").textContent=H.phase==="panic"?"until your human walks in":H.phase==="chaos"?"home at 5:00 PM":"",Ut("stam").style.width=(H.stamina*100).toFixed(0)+"%",Ut("stamwrap").style.opacity=H.stamina<.99?"1":"0.35";let s="";if(H.phase==="chaos"||H.phase==="panic"){if(Q.held){let r=Q.held.kind==="duvet"?null:Q.held.obj;s="<kbd>Click</kbd> drop"+(r?.chewable&&!r.chewed?" &nbsp; <kbd>E</kbd> hold to chew":"")+(Q.zoom?"":" &nbsp; <kbd>Shift</kbd>+<kbd>Click</kbd> throw");let a=La(Q.held.kind==="duvet"?te(0,9,0):Q.held.obj.mesh.position);a&&(s+=` &nbsp; <span class="ok">Hidden ${a.name}</span>`)}else if(Q.focus)s=`<kbd>Click</kbd> grab ${Q.focus.kind==="duvet"?"the duvet":Q.focus.kind==="shard"?"a broken piece":Q.focus.obj.name}`;else{let r=He(ee.plant.body.position),a=He(Lt.position);r.distanceTo(a.setY(r.y))<.9?s="<kbd>E</kbd> hold to dig":vi.nearest(Lt.position.x,Lt.position.z,.6)||dr.pts.length?s="<kbd>E</kbd> hold to lick it clean":s="<kbd>Click</kbd> paw swipe &nbsp; <kbd>Right click</kbd> bark"}H.phase==="panic"&&(s+=" &nbsp; <kbd>C</kbd> sit innocently")}if(Ut("prompt").innerHTML=s,H.phase==="panic"){let r=jd();Ut("evcount").textContent=`Suspicion ${Math.round(r.total)}`,Ut("evcount").className=r.total<=18?"good":r.total<=50?"sus":"bad"}}var Z0=[];for(let o of ee.hideZones){let t=new Ae(o.x1-o.x0+.1,o.z1-o.z0+.1);t.rotateX(-Math.PI/2);let e=new tt(t,new Pn({color:8380576,transparent:!0,opacity:0,depthWrite:!1}));e.position.set((o.x0+o.x1)/2,.012,(o.z0+o.z1)/2),rn.add(e),Z0.push(e)}var Bd=0,zd=0,Da=si==="high"?0:si==="medium"?1:2,Ud=0;function Qd(o){Da=o,Eo.enabled=o===0,zn.setPixelRatio(Math.min(devicePixelRatio,o===0?1.5:o===1?1:.75));{let t=o===0?4096:o===1?2048:1024;ee.sun.shadow.mapSize.set(t,t)}ee.sun.shadow.map&&(ee.sun.shadow.map.dispose(),ee.sun.shadow.map=null),Ze.setQuality(o===2?.5:1),I0.enabled=o<2,qd.enabled=o<2,$d()}function b_(o){Rn||(Bd+=o,zd++,Ud+=o,Ud>2.5&&(zd/Bd<42&&Da<2&&H.phase!=="title"&&Qd(Da+1),Bd=0,zd=0,Ud=0))}function $d(){let o=innerWidth,t=innerHeight;zn.setSize(o,t,!1),Ai.setPixelRatio(zn.getPixelRatio()),Ai.setSize(o,t),Qe.aspect=o/t,Qe.updateProjectionMatrix()}addEventListener("resize",$d);$d();Qd(Da);var __=new ao,Sh=0,Ch=1/60,C0=0;Zd(9.5);function K0(){if(requestAnimationFrame(K0),Rn&&window.__manual)return;let o=Math.min(__.getDelta(),.05);if(Rn&&window.__fixedDt&&(o=window.__fixedDt),H.paused){Ai.render();return}J0(o)}function J0(o){b_(o),H.slowT>0?(H.slowT-=o,H.timeScale=Ti(H.timeScale,H.slowScale,12,o)):H.timeScale=Ti(H.timeScale,1,5,o);let t=o*H.timeScale;H.hitStop>0&&(H.hitStop-=o,t*=.05),H.t+=t,H.phaseT+=t,H.comboT>0&&(H.comboT-=o);let e=Vd();if(H.phase==="title"){C0+=o,pe.mode="orbit";let a=C0*.08+2.4;Qe.position.set(-3.2+Math.sin(a)*3.4,1.6,-1.4+Math.cos(a)*3),Qe.lookAt(-3,.45,-1.3)}else H.phase==="intro"?(pe.mode="follow",H.phaseT>2.5&&(fr("chaos"),j0=V0(),Gd("Chaos time","Wreck it for points. Chain mess together for combos."))):H.phase==="chaos"?(Zd(Y0()),(H.phaseT>Wd||Rn&&window.__skipChaos)&&(fr("panic"),be.keys(),Gd("Keys in the door!",`${Ce.id==="usual"?"Your human":Lh()} is home in 60 seconds. Hide the evidence under furniture or in your bed, lick up the mess, then sit (C).`,"panic"))):H.phase==="panic"?(Gi.uniforms.panic.value=.35+Math.sin(H.t*6)*.15,Math.floor(H.phaseT)!==Math.floor(H.phaseT-t)&&be.tick(Th-H.phaseT<10),Th-H.phaseT<3&&!H.keys2&&(H.keys2=1,be.keys()),H.phaseT>Th&&m_()):H.phase==="reveal"&&(Gi.uniforms.panic.value=Ti(Gi.uniforms.panic.value,0,3,o),w_(o));for(let[a,l]of Z0.entries())l.material.opacity=Ti(l.material.opacity,H.phase==="panic"?.18+Math.sin(H.t*4+a)*.06:0,4,o);v_(t,o,e),s_(t),Q.sit=Ti(Q.sit,Q.sitTarget||((H.phase==="reveal"||H.phase==="results")&&(H.rating==="good"||Q.sitAtReveal)?1:0),6,t),H.phase==="reveal"&&H.phaseT<.1&&(Q.sitAtReveal=Q.sit>.6),Sh+=t;let n=0;for(;Sh>=Ch&&n<4;)$e.step(Ch),Sh-=Ch,n++;n===4&&(Sh=0),p_(),xn.update(t),c_(),(H.phase==="chaos"||H.phase==="panic")&&Jd(!1),Ah>0&&(Ah-=o,Ah<=0&&(Ut("toast").className="")),y_(t),ee.duvet.dogSpheres=[{x:Lt.position.x+Math.sin(Q.yaw)*.2,y:Lt.position.y+.15,z:Lt.position.z+Math.cos(Q.yaw)*.2,r:.32},{x:Lt.position.x-Math.sin(Q.yaw)*.25,y:Lt.position.y+.12,z:Lt.position.z-Math.cos(Q.yaw)*.25,r:.3}],ee.duvet.update(t,Q.held?.kind==="duvet"?ee.duvet.grabPos:null),(H.phase==="intro"||H.phase==="title")&&(H.duvBase=Math.max(H.duvBase||0,ee.duvet.offBedFraction())),!H.duvetScored&&W0()>.45&&(H.duvetScored=!0,gi(500,"Stole the duvet!",ee.duvet.p[100].clone())),Fn.update(t);let i=He(Lt.position);i.y-=.2;let s=Math.hypot(Q.vel.x,Q.vel.z),r=null;Q.focus&&Q.focus.kind!=="duvet"?r=He(Q.focus.obj.body.position):(H.phase==="reveal"||H.phase==="results")&&(r=We.root.position.clone().add(te(0,1.6,0))),Ze.update(t,{pos:i,yaw:Q.yaw,vel:Q.vel,speed:s,grounded:Q.grounded,vy:Q.vel.y,landV:Q.landV,sit:Q.sit>.5?1:Q.sit,groundFn:Bh,turnRate:Q.turnRate,tumble:Q.tumble>0?1:0,lookAt:r,holding:!!Q.held,chew:Q.action==="chew",dig:Q.action==="dig",lick:Q.action==="lick",wag:H.combo>2?1.1:H.phase==="panic"?.15:void 0,accelF:0});for(let a of Ze.mats)a.userData.uniforms.windT.value=H.t;pe.mode==="follow"?o_(t,o):H.shake>0&&(H.shake=Math.max(0,H.shake-o)),Gi.uniforms.time.value=H.t%100,Gi.uniforms.sat.value=Ti(Gi.uniforms.sat.value,H.timeScale<.6?.75:1,6,o),H.phase!=="panic"&&H.phase!=="reveal"&&(Gi.uniforms.panic.value=Ti(Gi.uniforms.panic.value,0,3,o)),Rn&&window.__noRender||Ai.render(o),r_(o),Rh>0&&(Rh-=o,Rh<=0&&(Ut("banner").className="")),M_()}function w_(o){let t=H.phaseT,e=He(Lt.position);ee.door.rotation.y=Ti(ee.door.rotation.y,-1.7,3,o);let n=0;t>.6&&We.root.position.z>4&&(We.root.position.z-=o*1.1,n=1);let i=Math.atan2(e.x-We.root.position.x,e.z-We.root.position.z);t>2.4&&(We.root.rotation.y=Ti(We.root.rotation.y,i,4,o)),t>2.6&&!H.dt1&&(H.dt1=1,We.setPose("doubletake"),be.gasp()),t>4.4&&!H.dt2&&(H.dt2=1,We.setPose(H.rating==="good"?"goodboy":H.rating==="sus"?"suspicious":"busted")),We.update(o,n);let s=We.root.position.clone().add(te(0,1.62,0));if(t<2.4)Qe.position.lerp(te(3,1.3,2.2),1-Math.exp(-3*o)),Qe.lookAt(We.root.position.clone().add(te(0,1.2,0)));else if(t<4.4){let r=te(Math.sin(We.root.rotation.y),0,Math.cos(We.root.rotation.y)),a=s.clone().addScaledVector(r,1.1).add(te(.25,-.05,0));Qe.position.lerp(a,1-Math.exp(-6*o)),Qe.lookAt(s.clone().add(te(0,-.05,0)))}else{let r=te(-Math.sin(We.root.rotation.y),0,-Math.cos(We.root.rotation.y)),a=s.clone().addScaledVector(r,.7).add(te(.35,.1,0));Qe.position.lerp(a,1-Math.exp(-4*o)),Qe.lookAt(e.clone().add(te(0,.45,0)))}t>7.2&&g_()}Ut("play").onclick=()=>q0();for(let o of document.querySelectorAll("[data-q]"))o.onclick=()=>{si=o.dataset.q;try{localStorage.setItem("had-quality",si)}catch{}for(let t of document.querySelectorAll("[data-q]"))t.classList.toggle("on",t===o);Qd(si==="high"?0:si==="medium"?1:2)},o.classList.toggle("on",o.dataset.q===si);try{let o=+localStorage.getItem("had-best")||0;o&&(Ut("besttitle").textContent=`Your best: ${o.toLocaleString()}`)}catch{}function ps(){document.body.classList.toggle("practice",oi),Ut("practice").textContent=oi?"Leave test mode":"Test mode",Ut("d-day").textContent=oi?"Test mode":`Day ${Ct.day}`,Ut("d-who").innerHTML=`Coming home at 5 PM: <b>${ii(Ce.name)}</b>. ${ii(Ce.blurb)}`,Ut("d-todo").innerHTML=Kd();let o=Gs(ds,Ct),t=Gs(fs,Ct),e=Gs(Vs,Ct);Ut("d-breeds").innerHTML=ds.map(i=>`<button data-breed="${i.id}" class="${i.id===Ct.breed?"on":""}" ${o.includes(i)?"":"disabled"}>${ii(i.name)}${o.includes(i)?"":` \xB7 ${i.at.toLocaleString()}`}</button>`).join(""),Ut("d-breedsub").textContent=(ds.find(i=>i.id===Ct.breed)||ds[0]).perk,Ut("d-collars").innerHTML=fs.map(i=>`<button data-collar="${i.id}" class="${i.id===Ct.collar?"on":""}" ${t.includes(i)?"":"disabled"}><span class="sw" style="background:#${i.color.toString(16).padStart(6,"0")}"></span>${t.includes(i)?ii(i.name.replace(" collar","")):i.at.toLocaleString()}</button>`).join(""),Ut("d-perks").innerHTML=Vs.map(i=>`<button data-perk="${i.id}" class="${qs.has(i.id)?"on":""}" ${e.includes(i)?"":"disabled"} title="${ii(i.text)}">${ii(i.name)}${e.includes(i)?"":` \xB7 ${i.goals} to-dos`}</button>`).join(""),Ut("d-perksub").textContent=e.length?Vs.filter(i=>qs.has(i.id)).map(i=>i.text).join(" ")||"Tap a trick to switch it on.":"Finish to-dos to learn tricks.";let n=Ld(Ct);Ut("d-bank").textContent=`${Ct.bank.toLocaleString()}${Ct.goalsDone?` \xB7 ${Ct.goalsDone} to-dos done`:""}`,Ut("d-bar").style.width=n.score?Math.min(100,Ct.bank/n.score.at*100).toFixed(1)+"%":"100%",oi&&S_(),Ut("d-next").textContent=n.score?`Next unlock: ${n.score.name} at ${n.score.at.toLocaleString()}`:"Everything unlocked.";for(let i of document.querySelectorAll("[data-breed]"))i.onclick=()=>{Ct.breed!==i.dataset.breed&&(Ct.breed=i.dataset.breed,Od(),Ih(),ps())};for(let i of document.querySelectorAll("[data-collar]"))i.onclick=()=>{Ct.collar!==i.dataset.collar&&(Ct.collar=i.dataset.collar,Od(),Ih(),ps())};for(let i of document.querySelectorAll("[data-perk]"))i.onclick=()=>{let s=i.dataset.perk;Ct.perksOff=Ct.perksOff.includes(s)?Ct.perksOff.filter(r=>r!==s):[...Ct.perksOff,s],qs=wh(Ct),Od(),ps()}}function Od(){if(oi){Ia();return}if(Rn&&!Bn.has("save"))return;let o=Id();o.breed=Ct.breed,o.collar=Ct.collar,o.perksOff=Ct.perksOff,Nd(o)}function Dh(o){let t=hr.find(e=>e.id===o);!t||t===Ce||(Ce=t,rn.remove(We.root),We=new Ca(rn,Ce.look))}function Fa(o){H.goals=o.map(t=>Pa.find(e=>e.id===t)).filter(Boolean).map(t=>({...t,done:!1}))}function Ia(){Ph.set({owner:Ce.id,goals:H.goals.map(o=>o.id),breed:Ct.breed,collar:Ct.collar,perksOff:Ct.perksOff})}function tf(o,t){if(o===oi)return;oi=o;let e=Ct.breed,n=Ct.collar;o?(Object.assign(Ct,{bank:1e6,goalsDone:999}),t&&(Ct.breed=t.breed||Ct.breed,Ct.collar=t.collar||Ct.collar,Ct.perksOff=t.perksOff||[],Dh(t.owner),t.goals?.length&&Fa(t.goals)),Ia()):(Object.assign(Ct,{...T0,perksOff:[...T0.perksOff]}),Dh(Xs.owner.id),Fa(Xs.goals.map(i=>i.id)),Ph.set(null)),qs=wh(Ct),(Ct.breed!==e||Ct.collar!==n)&&Ih(),ps()}function S_(){Ut("d-who").innerHTML=`Everything is unlocked and nothing here is saved. Coming home: <b>${ii(Ce.name)}</b>. ${ii(Ce.blurb)}`,Ut("d-owners").innerHTML=hr.map(t=>`<button data-owner="${t.id}" class="${t===Ce?"on":""}">${{usual:"Usual human",neat:"Neat freak",dad:"Tired dad",teen:"Teenager"}[t.id]||ii(t.name)}</button>`).join("");let o=t=>Pa.map(e=>`<option value="${e.id}" ${e.id===t?"selected":""}>${ii(e.text)}</option>`).join("");Ut("d-goalpick").innerHTML=H.goals.map((t,e)=>`<select data-slot="${e}">${o(t.id)}</select>`).join("")+'<button id="d-reroll">Reroll the to-dos</button>';for(let t of document.querySelectorAll("[data-owner]"))t.onclick=()=>{Dh(t.dataset.owner),Ia(),ps()};for(let t of document.querySelectorAll("[data-slot]"))t.onchange=()=>{let e=H.goals.map(n=>n.id);e[+t.dataset.slot]=t.value,Fa(e),Ia(),ps()};Ut("d-reroll").onclick=()=>{Fa(Dd({...Ct,day:2,lastGoals:H.goals.map(t=>t.id)}).goals.map(t=>t.id)),Ia(),ps()}}Ut("practice").onclick=()=>tf(!oi);Ph.get()&&tf(!0,Ph.get());ps();Ut("loading").remove();for(let o=0;o<30;o++)$e.step(Ch);for(let o of xn.list)xn.sync(o),o.body.type===qt.DYNAMIC&&o.body.sleep();requestAnimationFrame(K0);window.__game={robot:Xd,prog:Ct,get OWN(){return Ce},get practice(){return oi},setPractice:tf,setOwner:Dh,setGoals:Fa,today:Xs,checkGoals:Jd,rebuildDog:Ih,renderDayCard:ps,render:()=>Ai.render(.016),finish:Gi,overview:Ws,renderer:zn,get owner(){return We},audio:be,particles:Fn,groundAt:Bh,findGrabTarget:U0,grab:O0,drop:Nh,swipe:k0,S:H,D:Q,get dog(){return Ze},dogBody:Lt,props:xn,keys:Dn,input:Re,startGame:q0,C:pe,W:ee,tick:J0,evidence:jd,setPhase:fr,decals:vi,ribbon:dr,camera:Qe,scene:rn,setTimeOfDay:Zd};
/*! Bundled license information:

three180/build/three.core.js:
three180/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
