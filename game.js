var mm=Object.defineProperty;var gm=(o,t)=>{for(var e in t)mm(o,e,{get:t[e],enumerable:!0})};var jf=0,Ou=1,Zf=2;var ku=1,Yl=2,Gi=3,as=0,Tn=1,Ve=2,on=0,lo=1,vo=2,Hu=3,Vu=4,jl=5,si=100,Kf=101,Jf=102,Qf=103,$f=104,yo=200,tp=201,ep=202,np=203,vl=204,yl=205,ca=206,ip=207,ha=208,sp=209,op=210,rp=211,ap=212,lp=213,cp=214,Zl=0,Kl=1,Jl=2,co=3,Ql=4,$l=5,tc=6,ec=7,nc=0,hp=1,up=2,hs=0,ic=1,sc=2,oc=3,sr=4,rc=5,ac=6,lc=7;var Gu=300,Mo=301,bo=302,cc=303,hc=304,ua=306,En=1e3,Is=1001,Ml=1002,sn=1003,dp=1004;var da=1005;var oi=1006,uc=1007;var Wi=1008;var ai=1009,Wu=1010,qu=1011,or=1012,dc=1013,ks=1014,Ni=1015,rn=1016,fc=1017,pc=1018,Hs=1020,Xu=35902,Yu=35899,ju=1021,Zu=1022,qn=1023,Qo=1026,Vs=1027,mc=1028,gc=1029,Ku=1030,xc=1031;var vc=1033,fa=33776,pa=33777,ma=33778,ga=33779,yc=35840,Mc=35841,bc=35842,wc=35843,_c=36196,Sc=37492,Ec=37496,Tc=37808,Ac=37809,Rc=37810,Cc=37811,Pc=37812,Ic=37813,Nc=37814,Lc=37815,Dc=37816,zc=37817,Fc=37818,Bc=37819,Uc=37820,Oc=37821,kc=36492,Hc=36494,Vc=36495,Gc=36283,Wc=36284,qc=36285,Xc=36286;var Br=2300,bl=2301,xl=2302,Cu=2400,Pu=2401,Iu=2402;var fp=3200,pp=3201;var xa=0,mp=1,us="",Te="srgb",ho="srgb-linear",Ur="linear",Ee="srgb";var ao=7680;var Nu=519,gp=512,xp=513,vp=514,Ju=515,yp=516,Mp=517,bp=518,wp=519,Lu=35044;var Qu="300 es",Ii=2e3,Or=2001;var ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var eu=Math.PI/180,kr=180/Math.PI;function va(){let o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function ue(o,t,e){return Math.max(t,Math.min(e,o))}function xm(o,t){return(o%t+t)%t}function nu(o,t,e){return(1-e)*o+e*t}function Ar(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Wn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}var wt=class o{constructor(t=0,e=0){o.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[r+0],f=s[r+1],p=s[r+2],x=s[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==p){let m=1-a,g=l*d+c*f+h*p+u*x,v=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){let w=Math.sqrt(M),S=Math.atan2(w,g*v);m=Math.sin(m*S)/w,a=Math.sin(a*S)/w}let y=a*v;if(l=l*m+d*y,c=c*m+f*y,h=h*m+p*y,u=u*m+x*y,m===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r],d=s[r+1],f=s[r+2],p=s[r+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),p=l(s/2);switch(r){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+i*c-s*l,this._y=i*h+r*l+s*a-n*c,this._z=s*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class o{constructor(t=0,e=0,n=0){o.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_f.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_f.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),h=2*(a*e-s*i),u=2*(s*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return iu.copy(this).projectOnVector(t),this.sub(iu)}reflect(t){return this.sub(iu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},iu=new U,_f=new hn,le=class o{constructor(t,e,n,i,s,r,a,l,c){o.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,c)}set(t,e,n,i,s,r,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],M=i[4],y=i[7],w=i[2],S=i[5],A=i[8];return s[0]=r*x+a*v+l*w,s[3]=r*m+a*M+l*S,s[6]=r*g+a*y+l*A,s[1]=c*x+h*v+u*w,s[4]=c*m+h*M+u*S,s[7]=c*g+h*y+u*A,s[2]=d*x+f*v+p*w,s[5]=d*m+f*M+p*S,s[8]=d*g+f*y+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*s*h+n*a*l+i*s*c-i*r*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,d=a*l-h*s,f=c*s-r*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*r)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*s-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(r*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(su.makeScale(t,e)),this}rotate(t){return this.premultiply(su.makeRotation(-t)),this}translate(t,e){return this.premultiply(su.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},su=new le;function $u(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Hr(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function _p(){let o=Hr("canvas");return o.style.display="block",o}var Sf={};function $o(o){o in Sf||(Sf[o]=!0,console.warn(o))}function Sp(o,t,e){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Ef=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tf=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vm(){let o={enabled:!0,workingColorSpace:ho,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Ee&&(i.r=rs(i.r),i.g=rs(i.g),i.b=rs(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ee&&(i.r=Jo(i.r),i.g=Jo(i.g),i.b=Jo(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===us?Ur:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return $o("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return $o("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[ho]:{primaries:t,whitePoint:n,transfer:Ur,toXYZ:Ef,fromXYZ:Tf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:Ef,fromXYZ:Tf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),o}var ge=vm();function rs(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Jo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}var Uo,wl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Uo===void 0&&(Uo=Hr("canvas")),Uo.width=t.width,Uo.height=t.height;let i=Uo.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Uo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=rs(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(rs(e[n]/255)*255):e[n]=rs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ym=0,tr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=va(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(ou(i[r].image)):s.push(ou(i[r]))}else s=ou(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function ou(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?wl.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mm=0,ru=new U,bn=class o extends ls{constructor(t=o.DEFAULT_IMAGE,e=o.DEFAULT_MAPPING,n=Is,i=Is,s=oi,r=Wi,a=qn,l=ai,c=o.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=va(),this.name="",this.source=new tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ru).x}get height(){return this.source.getSize(ru).y}get depth(){return this.source.getSize(ru).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case En:t.x=t.x-Math.floor(t.x);break;case Is:t.x=t.x<0?0:1;break;case Ml:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case En:t.y=t.y-Math.floor(t.y);break;case Is:t.y=t.y<0?0:1;break;case Ml:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Gu;bn.DEFAULT_ANISOTROPY=1;var Pe=class o{constructor(t=0,e=0,n=0,i=1){o.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,w=(g+1)/2,S=(h+d)/4,A=(u+x)/4,P=(p+m)/4;return M>y&&M>w?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=S/n,s=A/n):y>w?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=S/i,s=P/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=A/s,i=P/s),this.set(n,i,s,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_l=class extends ls{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let i={width:t,height:e,depth:n.depth},s=new bn(i);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new tr(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xe=class extends _l{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vr=class extends bn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends bn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Ri):Ri.fromBufferAttribute(s,r),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ja.copy(n.boundingBox)),Ja.applyMatrix4(t.matrixWorld),this.union(Ja)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rr),Qa.subVectors(this.max,Rr),Oo.subVectors(t.a,Rr),ko.subVectors(t.b,Rr),Ho.subVectors(t.c,Rr),Ss.subVectors(ko,Oo),Es.subVectors(Ho,ko),io.subVectors(Oo,Ho);let e=[0,-Ss.z,Ss.y,0,-Es.z,Es.y,0,-io.z,io.y,Ss.z,0,-Ss.x,Es.z,0,-Es.x,io.z,0,-io.x,-Ss.y,Ss.x,0,-Es.y,Es.x,0,-io.y,io.x,0];return!au(e,Oo,ko,Ho,Qa)||(e=[1,0,0,0,1,0,0,0,1],!au(e,Oo,ko,Ho,Qa))?!1:($a.crossVectors(Ss,Es),e=[$a.x,$a.y,$a.z],au(e,Oo,ko,Ho,Qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},es=[new U,new U,new U,new U,new U,new U,new U,new U],Ri=new U,Ja=new yi,Oo=new U,ko=new U,Ho=new U,Ss=new U,Es=new U,io=new U,Rr=new U,Qa=new U,$a=new U,so=new U;function au(o,t,e,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){so.fromArray(o,s);let a=i.x*Math.abs(so.x)+i.y*Math.abs(so.y)+i.z*Math.abs(so.z),l=t.dot(so),c=e.dot(so),h=n.dot(so);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var bm=new yi,Cr=new U,lu=new U,Ns=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bm.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);let e=Cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Cr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(lu)),this.expandByPoint(Cr.copy(t.center).sub(lu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ns=new U,cu=new U,tl=new U,Ts=new U,hu=new U,el=new U,uu=new U,Gr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ns)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ns.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ns.copy(this.origin).addScaledVector(this.direction,e),ns.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){cu.copy(t).add(e).multiplyScalar(.5),tl.copy(e).sub(t).normalize(),Ts.copy(this.origin).sub(cu);let s=t.distanceTo(e)*.5,r=-this.direction.dot(tl),a=Ts.dot(this.direction),l=-Ts.dot(tl),c=Ts.lengthSq(),h=Math.abs(1-r*r),u,d,f,p;if(h>0)if(u=r*l-a,d=r*a-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(cu).addScaledVector(tl,d),f}intersectSphere(t,e){ns.subVectors(t.center,this.origin);let n=ns.dot(this.direction),i=ns.dot(ns)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ns)!==null}intersectTriangle(t,e,n,i,s){hu.subVectors(e,t),el.subVectors(n,t),uu.crossVectors(hu,el);let r=this.direction.dot(uu),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Ts.subVectors(this.origin,t);let l=a*this.direction.dot(el.crossVectors(Ts,el));if(l<0)return null;let c=a*this.direction.dot(hu.cross(Ts));if(c<0||l+c>r)return null;let h=-a*Ts.dot(uu);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class o{constructor(t,e,n,i,s,r,a,l,c,h,u,d,f,p,x,m){o.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,c,h,u,d,f,p,x,m)}set(t,e,n,i,s,r,a,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=r,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new o().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Vo.setFromMatrixColumn(t,0).length(),s=1/Vo.setFromMatrixColumn(t,1).length(),r=1/Vo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=r*h,f=r*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=r*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=r*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*a,e[4]=-r*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=r*h,e[9]=x-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){let d=r*h,f=r*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){let d=r*l,f=r*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=r*l,f=r*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=r*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wm,t,_m)}lookAt(t,e,n){let i=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),As.crossVectors(n,ni),As.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),As.crossVectors(n,ni)),As.normalize(),nl.crossVectors(ni,As),i[0]=As.x,i[4]=nl.x,i[8]=ni.x,i[1]=As.y,i[5]=nl.y,i[9]=ni.y,i[2]=As.z,i[6]=nl.z,i[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],M=n[7],y=n[11],w=n[15],S=i[0],A=i[4],P=i[8],_=i[12],b=i[1],R=i[5],L=i[9],N=i[13],B=i[2],F=i[6],D=i[10],K=i[14],V=i[3],J=i[7],ut=i[11],gt=i[15];return s[0]=r*S+a*b+l*B+c*V,s[4]=r*A+a*R+l*F+c*J,s[8]=r*P+a*L+l*D+c*ut,s[12]=r*_+a*N+l*K+c*gt,s[1]=h*S+u*b+d*B+f*V,s[5]=h*A+u*R+d*F+f*J,s[9]=h*P+u*L+d*D+f*ut,s[13]=h*_+u*N+d*K+f*gt,s[2]=p*S+x*b+m*B+g*V,s[6]=p*A+x*R+m*F+g*J,s[10]=p*P+x*L+m*D+g*ut,s[14]=p*_+x*N+m*K+g*gt,s[3]=v*S+M*b+y*B+w*V,s[7]=v*A+M*R+y*F+w*J,s[11]=v*P+M*L+y*D+w*ut,s[15]=v*_+M*N+y*K+w*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15];return p*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+x*(+e*l*f-e*c*d+s*r*d-i*r*f+i*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*r*u+n*r*f+s*a*h-n*c*h)+g*(-i*a*h-e*l*u+e*a*d+i*r*u-n*r*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=u*m*c-x*d*c+x*l*f-a*m*f-u*l*g+a*d*g,M=p*d*c-h*m*c-p*l*f+r*m*f+h*l*g-r*d*g,y=h*x*c-p*u*c+p*a*f-r*x*f-h*a*g+r*u*g,w=p*u*l-h*x*l-p*a*d+r*x*d+h*a*m-r*u*m,S=e*v+n*M+i*y+s*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return t[0]=v*A,t[1]=(x*d*s-u*m*s-x*i*f+n*m*f+u*i*g-n*d*g)*A,t[2]=(a*m*s-x*l*s+x*i*c-n*m*c-a*i*g+n*l*g)*A,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*A,t[4]=M*A,t[5]=(h*m*s-p*d*s+p*i*f-e*m*f-h*i*g+e*d*g)*A,t[6]=(p*l*s-r*m*s-p*i*c+e*m*c+r*i*g-e*l*g)*A,t[7]=(r*d*s-h*l*s+h*i*c-e*d*c-r*i*f+e*l*f)*A,t[8]=y*A,t[9]=(p*u*s-h*x*s-p*n*f+e*x*f+h*n*g-e*u*g)*A,t[10]=(r*x*s-p*a*s+p*n*c-e*x*c-r*n*g+e*a*g)*A,t[11]=(h*a*s-r*u*s-h*n*c+e*u*c+r*n*f-e*a*f)*A,t[12]=w*A,t[13]=(h*x*i-p*u*i+p*n*d-e*x*d-h*n*m+e*u*m)*A,t[14]=(p*a*i-r*x*i-p*n*l+e*x*l+r*n*m-e*a*m)*A,t[15]=(r*u*i-h*a*i+h*n*l-e*u*l-r*n*d+e*a*d)*A,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,c=s*r,h=s*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,c=s+s,h=r+r,u=a+a,d=s*c,f=s*h,p=s*u,x=r*h,m=r*u,g=a*u,v=l*c,M=l*h,y=l*u,w=n.x,S=n.y,A=n.z;return i[0]=(1-(x+g))*w,i[1]=(f+y)*w,i[2]=(p-M)*w,i[3]=0,i[4]=(f-y)*S,i[5]=(1-(d+g))*S,i[6]=(m+v)*S,i[7]=0,i[8]=(p+M)*A,i[9]=(m-v)*A,i[10]=(1-(d+x))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Vo.set(i[0],i[1],i[2]).length(),r=Vo.set(i[4],i[5],i[6]).length(),a=Vo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Ci.copy(this);let c=1/s,h=1/r,u=1/a;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=h,Ci.elements[5]*=h,Ci.elements[6]*=h,Ci.elements[8]*=u,Ci.elements[9]*=u,Ci.elements[10]*=u,e.setFromRotationMatrix(Ci),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,i,s,r,a=Ii,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(l)p=s/(r-s),x=r*s/(r-s);else if(a===Ii)p=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(a===Or)p=-r/(r-s),x=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=Ii,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(l)p=1/(r-s),x=r/(r-s);else if(a===Ii)p=-2/(r-s),x=-(r+s)/(r-s);else if(a===Or)p=-1/(r-s),x=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vo=new U,Ci=new de,wm=new U(0,0,0),_m=new U(1,1,1),As=new U,nl=new U,ni=new U,Af=new de,Rf=new hn,un=class o{constructor(t=0,e=0,n=0,i=o.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ue(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Af.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Af,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rf.setFromEuler(this),this.setFromQuaternion(Rf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sm=0,Cf=new U,Go=new hn,is=new de,il=new U,Pr=new U,Em=new U,Tm=new hn,Pf=new U(1,0,0),If=new U(0,1,0),Nf=new U(0,0,1),Lf={type:"added"},Am={type:"removed"},Wo={type:"childadded",child:null},du={type:"childremoved",child:null},$t=class o extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=va(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=o.DEFAULT_UP.clone();let t=new U,e=new un,n=new hn,i=new U(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new de},normalMatrix:{value:new le}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=o.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=o.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Go.setFromAxisAngle(t,e),this.quaternion.multiply(Go),this}rotateOnWorldAxis(t,e){return Go.setFromAxisAngle(t,e),this.quaternion.premultiply(Go),this}rotateX(t){return this.rotateOnAxis(Pf,t)}rotateY(t){return this.rotateOnAxis(If,t)}rotateZ(t){return this.rotateOnAxis(Nf,t)}translateOnAxis(t,e){return Cf.copy(t).applyQuaternion(this.quaternion),this.position.add(Cf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pf,t)}translateY(t){return this.translateOnAxis(If,t)}translateZ(t){return this.translateOnAxis(Nf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?il.copy(t):il.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Pr,il,this.up):is.lookAt(il,Pr,this.up),this.quaternion.setFromRotationMatrix(is),i&&(is.extractRotation(i.matrixWorld),Go.setFromRotationMatrix(is),this.quaternion.premultiply(Go.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lf),Wo.child=t,this.dispatchEvent(Wo),Wo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Am),du.child=t,this.dispatchEvent(du),du.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lf),Wo.child=t,this.dispatchEvent(Wo),Wo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,Em),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Tm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),p=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};$t.DEFAULT_UP=new U(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pi=new U,ss=new U,fu=new U,os=new U,qo=new U,Xo=new U,Df=new U,pu=new U,mu=new U,gu=new U,xu=new Pe,vu=new Pe,yu=new Pe,Ps=class o{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Pi.subVectors(t,e),i.cross(Pi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Pi.subVectors(i,e),ss.subVectors(n,e),fu.subVectors(t,e);let r=Pi.dot(Pi),a=Pi.dot(ss),l=Pi.dot(fu),c=ss.dot(ss),h=ss.dot(fu),u=r*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(r*h-a*l)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(t,e,n,i,s,r,a,l){return this.getBarycoord(t,e,n,i,os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,os.x),l.addScaledVector(r,os.y),l.addScaledVector(a,os.z),l)}static getInterpolatedAttribute(t,e,n,i,s,r){return xu.setScalar(0),vu.setScalar(0),yu.setScalar(0),xu.fromBufferAttribute(t,e),vu.fromBufferAttribute(t,n),yu.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(xu,s.x),r.addScaledVector(vu,s.y),r.addScaledVector(yu,s.z),r}static isFrontFacing(t,e,n,i){return Pi.subVectors(n,e),ss.subVectors(t,e),Pi.cross(ss).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Pi.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return o.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return o.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return o.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return o.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return o.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;qo.subVectors(i,n),Xo.subVectors(s,n),pu.subVectors(t,n);let l=qo.dot(pu),c=Xo.dot(pu);if(l<=0&&c<=0)return e.copy(n);mu.subVectors(t,i);let h=qo.dot(mu),u=Xo.dot(mu);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(qo,r);gu.subVectors(t,s);let f=qo.dot(gu),p=Xo.dot(gu);if(p>=0&&f<=p)return e.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Xo,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Df.subVectors(s,i),a=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(Df,a);let g=1/(m+x+d);return r=x*g,a=d*g,e.copy(n).addScaledVector(qo,r).addScaledVector(Xo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},sl={h:0,s:0,l:0};function Mu(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}var Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ge.workingColorSpace){if(t=xm(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Mu(r,s,t+1/3),this.g=Mu(r,s,t),this.b=Mu(r,s,t-1/3)}return ge.colorSpaceToWorking(this,i),this}setStyle(t,e=Te){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){let n=Ep[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}copyLinearToSRGB(t){return this.r=Jo(t.r),this.g=Jo(t.g),this.b=Jo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return ge.workingToColorSpace(Nn.copy(this),t),Math.round(ue(Nn.r*255,0,255))*65536+Math.round(ue(Nn.g*255,0,255))*256+Math.round(ue(Nn.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(Nn.copy(this),e);let n=Nn.r,i=Nn.g,s=Nn.b,r=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+r)/2;if(a===r)l=0,c=0;else{let u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=Te){ge.workingToColorSpace(Nn.copy(this),t);let e=Nn.r,n=Nn.g,i=Nn.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Rs),this.setHSL(Rs.h+t,Rs.s+e,Rs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Rs),t.getHSL(sl);let n=nu(Rs.h,sl.h,e),i=nu(Rs.s,sl.s,e),s=nu(Rs.l,sl.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new Tt;Tt.NAMES=Ep;var Rm=0,ki=class extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=va(),this.name="",this.type="Material",this.blending=lo,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vl,this.blendDst=yl,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ao,this.stencilZFail=ao,this.stencilZPass=ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==lo&&(n.blending=this.blending),this.side!==as&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vl&&(n.blendSrc=this.blendSrc),this.blendDst!==yl&&(n.blendDst=this.blendDst),this.blendEquation!==si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==co&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ao&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ao&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ao&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let a in s){let l=s[a];delete l.metadata,r.push(l)}return r}if(e){let s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ln=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var nn=new U,ol=new wt,Cm=0,Ze=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lu,this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ol.fromBufferAttribute(this,e),ol.applyMatrix3(t),this.setXY(e,ol.x,ol.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ar(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Wn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ar(e,this.array)),e}setX(t,e){return this.normalized&&(e=Wn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ar(e,this.array)),e}setY(t,e){return this.normalized&&(e=Wn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ar(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Wn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ar(e,this.array)),e}setW(t,e){return this.normalized&&(e=Wn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Wn(e,this.array),n=Wn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Wn(e,this.array),n=Wn(n,this.array),i=Wn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Wn(e,this.array),n=Wn(n,this.array),i=Wn(i,this.array),s=Wn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lu&&(t.usage=this.usage),t}};var Wr=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qr=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},Pm=0,vi=new de,bu=new $t,Yo=new U,ii=new yi,Ir=new yi,Mn=new U,He=class o extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=va(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($u(t)?qr:Wr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new le().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,n){return vi.makeTranslation(t,e,n),this.applyMatrix4(vi),this}scale(t,e,n){return vi.makeScale(t,e,n),this.applyMatrix4(vi),this}lookAt(t){return bu.lookAt(t),bu.updateMatrix(),this.applyMatrix4(bu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yo).negate(),this.translate(Yo.x,Yo.y,Yo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];ii.setFromBufferAttribute(s),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(ii.min,Ir.min),ii.expandByPoint(Mn),Mn.addVectors(ii.max,Ir.max),ii.expandByPoint(Mn)):(ii.expandByPoint(Ir.min),ii.expandByPoint(Ir.max))}ii.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Mn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Mn));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mn.fromBufferAttribute(a,c),l&&(Yo.fromBufferAttribute(t,c),Mn.add(Yo)),i=Math.max(i,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new U,l[P]=new U;let c=new U,h=new U,u=new U,d=new wt,f=new wt,p=new wt,x=new U,m=new U;function g(P,_,b){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,b),d.fromBufferAttribute(s,P),f.fromBufferAttribute(s,_),p.fromBufferAttribute(s,b),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let R=1/(f.x*p.y-p.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(R),a[P].add(x),a[_].add(x),a[b].add(x),l[P].add(m),l[_].add(m),l[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,_=v.length;P<_;++P){let b=v[P],R=b.start,L=b.count;for(let N=R,B=R+L;N<B;N+=3)g(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new U,y=new U,w=new U,S=new U;function A(P){w.fromBufferAttribute(i,P),S.copy(w);let _=a[P];M.copy(_),M.sub(w.multiplyScalar(w.dot(_))).normalize(),y.crossVectors(S,_);let R=y.dot(l[P])<0?-1:1;r.setXYZW(P,M.x,M.y,M.z,R)}for(let P=0,_=v.length;P<_;++P){let b=v[P],R=b.start,L=b.count;for(let N=R,B=R+L;N<B;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new U,s=new U,r=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Ze(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new o,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zf=new de,oo=new Gr,rl=new Ns,Ff=new U,al=new U,ll=new U,cl=new U,wu=new U,hl=new U,Bf=new U,ul=new U,$=class extends $t{constructor(t=new He,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){hl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(wu.fromBufferAttribute(u,t),r?hl.addScaledVector(wu,h):hl.addScaledVector(wu.sub(e),h))}e.add(hl)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(s),oo.copy(t.ray).recast(t.near),!(rl.containsPoint(oo.origin)===!1&&(oo.intersectSphere(rl,Ff)===null||oo.origin.distanceToSquared(Ff)>(t.far-t.near)**2))&&(zf.copy(s).invert(),oo.copy(t.ray).applyMatrix4(zf),!(n.boundingBox!==null&&oo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oo)))}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=r[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,w=M;y<w;y+=3){let S=a.getX(y),A=a.getX(y+1),P=a.getX(y+2);i=dl(this,g,t,n,c,h,u,S,A,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);i=dl(this,r,t,n,c,h,u,v,M,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=r[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,w=M;y<w;y+=3){let S=y,A=y+1,P=y+2;i=dl(this,g,t,n,c,h,u,S,A,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,M=m+1,y=m+2;i=dl(this,r,t,n,c,h,u,v,M,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Im(o,t,e,n,i,s,r,a){let l;if(t.side===Tn?l=n.intersectTriangle(r,s,i,!0,a):l=n.intersectTriangle(i,s,r,t.side===as,a),l===null)return null;ul.copy(a),ul.applyMatrix4(o.matrixWorld);let c=e.ray.origin.distanceTo(ul);return c<e.near||c>e.far?null:{distance:c,point:ul.clone(),object:o}}function dl(o,t,e,n,i,s,r,a,l,c){o.getVertexPosition(a,al),o.getVertexPosition(l,ll),o.getVertexPosition(c,cl);let h=Im(o,t,e,n,al,ll,cl,Bf);if(h){let u=new U;Ps.getBarycoord(Bf,al,ll,cl,u),i&&(h.uv=Ps.getInterpolatedAttribute(i,a,l,c,u,new wt)),s&&(h.uv1=Ps.getInterpolatedAttribute(s,a,l,c,u,new wt)),r&&(h.normal=Ps.getInterpolatedAttribute(r,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};Ps.getNormal(al,ll,cl,d.normal),h.face=d,h.barycoord=u}return h}var De=class o extends He{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,r,s,0),p("z","y","x",1,-1,n,e,-t,r,s,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function p(x,m,g,v,M,y,w,S,A,P,_){let b=y/A,R=w/P,L=y/2,N=w/2,B=S/2,F=A+1,D=P+1,K=0,V=0,J=new U;for(let ut=0;ut<D;ut++){let gt=ut*R-N;for(let lt=0;lt<F;lt++){let Wt=lt*b-L;J[x]=Wt*v,J[m]=gt*M,J[g]=B,c.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[g]=S>0?1:-1,h.push(J.x,J.y,J.z),u.push(lt/A),u.push(1-ut/P),K+=1}}for(let ut=0;ut<P;ut++)for(let gt=0;gt<A;gt++){let lt=d+gt+F*ut,Wt=d+gt+F*(ut+1),Yt=d+(gt+1)+F*(ut+1),Xt=d+(gt+1)+F*ut;l.push(lt,Wt,Xt),l.push(Wt,Yt,Xt),V+=6}a.addGroup(f,V,_),f+=V,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function wo(o){let t={};for(let e in o){t[e]={};for(let n in o[e]){let i=o[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Dn(o){let t={};for(let e=0;e<o.length;e++){let n=wo(o[e]);for(let i in n)t[i]=n[i]}return t}function Nm(o){let t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function td(o){let t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var dn={clone:wo,merge:Dn},Lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lm,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wo(t.uniforms),this.uniformsGroups=Nm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Xr=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cs=new U,Uf=new wt,Of=new wt,cn=class extends Xr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(eu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(eu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,Uf,Of),e.subVectors(Of,Uf)}setViewOffset(t,e,n,i,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(eu*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},jo=-90,Zo=1,El=class extends $t{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new cn(jo,Zo,t,e);i.layers=this.layers,this.add(i);let s=new cn(jo,Zo,t,e);s.layers=this.layers,this.add(s);let r=new cn(jo,Zo,t,e);r.layers=this.layers,this.add(r);let a=new cn(jo,Zo,t,e);a.layers=this.layers,this.add(a);let l=new cn(jo,Zo,t,e);l.layers=this.layers,this.add(l);let c=new cn(jo,Zo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,l]=e;for(let c of e)this.remove(c);if(t===Ii)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,r,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Yr=class extends bn{constructor(t=[],e=Mo,n,i,s,r,a,l,c,h){super(t,e,n,i,s,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Tl=class extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Yr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new De(5,5,5),s=new Ae({name:"CubemapFromEquirect",uniforms:wo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:on});s.uniforms.tEquirect.value=e;let r=new $(i,s),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=oi),new El(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}},ae=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},zm={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zm)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var uo=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ls=class extends bn{constructor(t=null,e=1,n=1,i,s,r,a,l,c=sn,h=sn,u,d){super(null,r,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ds=class extends Ze{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ko=new de,kf=new de,fl=[],Hf=new yi,Fm=new de,Nr=new $,Lr=new Ns,cs=class extends ${constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Fm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ko),Hf.copy(t.boundingBox).applyMatrix4(Ko),this.boundingBox.union(Hf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ko),Lr.copy(t.boundingSphere).applyMatrix4(Ko),this.boundingSphere.union(Lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(n),t.ray.intersectsSphere(Lr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ko),kf.multiplyMatrices(n,Ko),Nr.matrixWorld=kf,Nr.raycast(t,fl);for(let r=0,a=fl.length;r<a;r++){let l=fl[r];l.instanceId=s,l.object=this,e.push(l)}fl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ls(new Float32Array(i*this.count),i,this.count,mc,Ni));let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let a=this.geometry.morphTargetsRelative?1:1-r,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_u=new U,Bm=new U,Um=new le,Oi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=_u.subVectors(n,e).cross(Bm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(_u),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Um.getNormalMatrix(t),i=this.coplanarPoint(_u).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ro=new Ns,Om=new wt(.5,.5),pl=new U,ir=class{constructor(t=new Oi,e=new Oi,n=new Oi,i=new Oi,s=new Oi,r=new Oi){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ii,n=!1){let i=this.planes,s=t.elements,r=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],x=s[9],m=s[10],g=s[11],v=s[12],M=s[13],y=s[14],w=s[15];if(i[0].setComponents(c-r,f-h,g-p,w-v).normalize(),i[1].setComponents(c+r,f+h,g+p,w+v).normalize(),i[2].setComponents(c+a,f+u,g+x,w+M).normalize(),i[3].setComponents(c-a,f-u,g-x,w-M).normalize(),n)i[4].setComponents(l,d,m,y).normalize(),i[5].setComponents(c-l,f-d,g-m,w-y).normalize();else if(i[4].setComponents(c-l,f-d,g-m,w-y).normalize(),e===Ii)i[5].setComponents(c+l,f+d,g+m,w+y).normalize();else if(e===Or)i[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ro.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ro.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ro)}intersectsSprite(t){ro.center.set(0,0,0);let e=Om.distanceTo(t.center);return ro.radius=.7071067811865476+e,ro.applyMatrix4(t.matrixWorld),this.intersectsSphere(ro)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(pl.x=i.normal.x>0?t.max.x:t.min.x,pl.y=i.normal.y>0?t.max.y:t.min.y,pl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(pl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var wn=class extends bn{constructor(t,e,n,i,s,r,a,l,c){super(t,e,n,i,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fo=class extends bn{constructor(t,e,n=ks,i,s,r,a=sn,l=sn,c,h=Qo,u=1){if(h!==Qo&&h!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,s,r,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},jr=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zs=class o extends He{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+s,x=i+1,m=new U,g=new U;for(let v=0;v<=p;v++){let M=0,y=0,w=0,S=0;if(v<=n){let _=v/n,b=_*Math.PI/2;y=-h-t*Math.cos(b),w=t*Math.sin(b),S=-t*Math.cos(b),M=_*u}else if(v<=n+s){let _=(v-n)/s;y=-h+_*e,w=t,S=0,M=u+_*d}else{let _=(v-n-s)/n,b=_*Math.PI/2;y=h+t*Math.sin(b),w=t*Math.cos(b),S=t*Math.sin(b),M=u+d+_*u}let A=Math.max(0,Math.min(1,M/f)),P=0;v===0?P=.5/i:v===p&&(P=-.5/i);for(let _=0;_<=i;_++){let b=_/i,R=b*Math.PI*2,L=Math.sin(R),N=Math.cos(R);g.x=-w*N,g.y=y,g.z=w*L,a.push(g.x,g.y,g.z),m.set(-w*N,S,w*L),m.normalize(),l.push(m.x,m.y,m.z),c.push(b+P,A)}if(v>0){let _=(v-1)*x;for(let b=0;b<i;b++){let R=_+b,L=_+b+1,N=v*x+b,B=v*x+b+1;r.push(R,L,N),r.push(L,B,N)}}}this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Zr=class o extends He{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],r=[],a=[],l=[],c=new U,h=new wt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xe=class o extends He{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;v(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function v(){let y=new U,w=new U,S=0,A=(e-t)/n;for(let P=0;P<=s;P++){let _=[],b=P/s,R=b*(e-t)+t;for(let L=0;L<=i;L++){let N=L/i,B=N*l+a,F=Math.sin(B),D=Math.cos(B);w.x=R*F,w.y=-b*n+m,w.z=R*D,u.push(w.x,w.y,w.z),y.set(F,A,D).normalize(),d.push(y.x,y.y,y.z),f.push(N,1-b),_.push(p++)}x.push(_)}for(let P=0;P<i;P++)for(let _=0;_<s;_++){let b=x[_][P],R=x[_+1][P],L=x[_+1][P+1],N=x[_][P+1];(t>0||_!==0)&&(h.push(b,R,N),S+=3),(e>0||_!==s-1)&&(h.push(R,L,N),S+=3)}c.addGroup(g,S,0),g+=S}function M(y){let w=p,S=new wt,A=new U,P=0,_=y===!0?t:e,b=y===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),p++;let R=p;for(let L=0;L<=i;L++){let B=L/i*l+a,F=Math.cos(B),D=Math.sin(B);A.x=_*D,A.y=m*b,A.z=_*F,u.push(A.x,A.y,A.z),d.push(0,b,0),S.x=F*.5+.5,S.y=D*.5*b+.5,f.push(S.x,S.y),p++}for(let L=0;L<i;L++){let N=w+L,B=R+L;y===!0?h.push(B,B+1,N):h.push(B+1,B,N),P+=3}c.addGroup(g,P,y===!0?1:2),g+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Hi=class o extends xe{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new o(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Al=class o extends He{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],r=[];a(i),c(n),h(),this.setAttribute("position",new oe(s,3)),this.setAttribute("normal",new oe(s.slice(),3)),this.setAttribute("uv",new oe(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new U,y=new U,w=new U;for(let S=0;S<e.length;S+=3)f(e[S+0],M),f(e[S+1],y),f(e[S+2],w),l(M,y,w,v)}function l(v,M,y,w){let S=w+1,A=[];for(let P=0;P<=S;P++){A[P]=[];let _=v.clone().lerp(y,P/S),b=M.clone().lerp(y,P/S),R=S-P;for(let L=0;L<=R;L++)L===0&&P===S?A[P][L]=_:A[P][L]=_.clone().lerp(b,L/R)}for(let P=0;P<S;P++)for(let _=0;_<2*(S-P)-1;_++){let b=Math.floor(_/2);_%2===0?(d(A[P][b+1]),d(A[P+1][b]),d(A[P][b])):(d(A[P][b+1]),d(A[P+1][b+1]),d(A[P+1][b]))}}function c(v){let M=new U;for(let y=0;y<s.length;y+=3)M.x=s[y+0],M.y=s[y+1],M.z=s[y+2],M.normalize().multiplyScalar(v),s[y+0]=M.x,s[y+1]=M.y,s[y+2]=M.z}function h(){let v=new U;for(let M=0;M<s.length;M+=3){v.x=s[M+0],v.y=s[M+1],v.z=s[M+2];let y=m(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;r.push(y,1-w)}p(),u()}function u(){for(let v=0;v<r.length;v+=6){let M=r[v+0],y=r[v+2],w=r[v+4],S=Math.max(M,y,w),A=Math.min(M,y,w);S>.9&&A<.1&&(M<.2&&(r[v+0]+=1),y<.2&&(r[v+2]+=1),w<.2&&(r[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,M){let y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let v=new U,M=new U,y=new U,w=new U,S=new wt,A=new wt,P=new wt;for(let _=0,b=0;_<s.length;_+=9,b+=6){v.set(s[_+0],s[_+1],s[_+2]),M.set(s[_+3],s[_+4],s[_+5]),y.set(s[_+6],s[_+7],s[_+8]),S.set(r[b+0],r[b+1]),A.set(r[b+2],r[b+3]),P.set(r[b+4],r[b+5]),w.copy(v).add(M).add(y).divideScalar(3);let R=m(w);x(S,b+0,v,R),x(A,b+2,M,R),x(P,b+4,y,R)}}function x(v,M,y,w){w<0&&v.x===1&&(r[M]=v.x-1),y.x===0&&y.z===0&&(r[M]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.vertices,t.indices,t.radius,t.details)}};var Mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;e?r=e:r=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);let h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),a=this.getPoint(s),l=e||(r.isVector2?new wt:new U);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,i=[],s=[],r=[],a=new U,l=new de;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new U)}s[0]=new U,r[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ue(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}r[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(ue(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Kr=class extends Mi{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new wt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rl=class extends Kr{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function ed(){let o=0,t=0,e=0,n=0;function i(s,r,a,l){o=s,t=a,e=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,c){i(r,a,c*(a-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,c,h,u){let d=(r-s)/c-(a-s)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,f*=h,i(r,a,d,f)},calc:function(s){let r=s*s,a=r*s;return o+t*s+e*r+n*a}}}var ml=new U,Su=new ed,Eu=new ed,Tu=new ed,Fs=class extends Mi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(ml.subVectors(i[0],i[1]).add(i[0]),c=ml);let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(ml.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=ml),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Su.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),Eu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),Tu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Su.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Eu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Tu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Su.calc(l),Eu.calc(l),Tu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vf(o,t,e,n,i){let s=(n-t)*.5,r=(i-e)*.5,a=o*o,l=o*a;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*a+s*o+e}function km(o,t){let e=1-o;return e*e*t}function Hm(o,t){return 2*(1-o)*o*t}function Vm(o,t){return o*o*t}function zr(o,t,e,n){return km(o,t)+Hm(o,e)+Vm(o,n)}function Gm(o,t){let e=1-o;return e*e*e*t}function Wm(o,t){let e=1-o;return 3*e*e*o*t}function qm(o,t){return 3*(1-o)*o*o*t}function Xm(o,t){return o*o*o*t}function Fr(o,t,e,n,i){return Gm(o,t)+Wm(o,e)+qm(o,n)+Xm(o,i)}var Cl=class extends Mi{constructor(t=new wt,e=new wt,n=new wt,i=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new wt){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Fr(t,i.x,s.x,r.x,a.x),Fr(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pl=class extends Mi{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Fr(t,i.x,s.x,r.x,a.x),Fr(t,i.y,s.y,r.y,a.y),Fr(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Il=class extends Mi{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nl=class extends Mi{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ll=class extends Mi{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(zr(t,i.x,s.x,r.x),zr(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends Mi{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(zr(t,i.x,s.x,r.x),zr(t,i.y,s.y,r.y),zr(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dl=class extends Mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Vf(a,l.x,c.x,h.x,u.x),Vf(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new wt().fromArray(i))}return this}},Ym=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:Fs,CubicBezierCurve:Cl,CubicBezierCurve3:Pl,EllipseCurve:Kr,LineCurve:Il,LineCurve3:Nl,QuadraticBezierCurve:Ll,QuadraticBezierCurve3:Jr,SplineCurve:Dl});var Qr=class o extends Al{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new o(t.radius,t.detail)}},bi=class o extends He{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ue(i,0,Math.PI*2);let s=[],r=[],a=[],l=[],c=[],h=1/e,u=new U,d=new wt,f=new U,p=new U,x=new U,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=e;v++){let M=n+v*h*i,y=Math.sin(M),w=Math.cos(M);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*w,r.push(u.x,u.y,u.z),d.x=v/e,d.y=S/(t.length-1),a.push(d.x,d.y);let A=l[3*S+0]*y,P=l[3*S+1],_=l[3*S+0]*w;c.push(A,P,_)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let y=M+v*t.length,w=y,S=y+t.length,A=y+t.length+1,P=y+1;s.push(w,S,P),s.push(A,P,S)}this.setIndex(s),this.setAttribute("position",new oe(r,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.points,t.segments,t.phiStart,t.phiLength)}};var Ie=class o extends He{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*d-r;for(let M=0;M<c;M++){let y=M*u-s;p.push(y,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let M=v+c*g,y=v+c*(g+1),w=v+1+c*(g+1),S=v+1+c*g;f.push(M,y,S),f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.width,t.height,t.widthSegments,t.heightSegments)}};var Se=class o extends He{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(r+a,Math.PI),c=0,h=[],u=new U,d=new U,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],M=g/n,y=0;g===0&&r===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let S=w/e;u.x=-t*Math.cos(i+S*s)*Math.sin(r+M*a),u.y=t*Math.cos(r+M*a),u.z=t*Math.sin(i+S*s)*Math.sin(r+M*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(S+y,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let M=h[g][v+1],y=h[g][v],w=h[g+1][v],S=h[g+1][v+1];(g!==0||r>0)&&f.push(M,y,S),(g!==n-1||l<Math.PI)&&f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ke=class o extends He{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let r=[],a=[],l=[],c=[],h=new U,u=new U,d=new U;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let x=p/i*s,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let x=(i+1)*f+p-1,m=(i+1)*(f-1)+p-1,g=(i+1)*(f-1)+p,v=(i+1)*f+p;r.push(x,m,v),r.push(m,g,v)}this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var $r=class o extends He{constructor(t=new Jr(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new U,l=new U,c=new wt,h=new U,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function x(){for(let M=0;M<e;M++)m(M);m(s===!1?e:0),v(),g()}function m(M){h=t.getPointAt(M/e,h);let y=r.normals[M],w=r.binormals[M];for(let S=0;S<=i;S++){let A=S/i*Math.PI*2,P=Math.sin(A),_=-Math.cos(A);l.x=_*y.x+P*w.x,l.y=_*y.y+P*w.y,l.z=_*y.z+P*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let y=1;y<=i;y++){let w=(i+1)*(M-1)+(y-1),S=(i+1)*M+(y-1),A=(i+1)*M+y,P=(i+1)*(M-1)+y;p.push(w,S,P),p.push(S,A,P)}}function v(){for(let M=0;M<=e;M++)for(let y=0;y<=i;y++)c.x=M/e,c.y=y/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new o(new Ym[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ta=class extends Ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_t=class extends ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xa,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Kt=class extends _t{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ea=class extends ki{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xa,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},na=class extends ki{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xa,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zl=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fl=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gl(o,t){return!o||o.constructor===t?o:typeof t.BYTES_PER_ELEMENT=="number"?new t(o):Array.prototype.slice.call(o)}function jm(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}var po=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let a=n+r>>>1;t<e[a]?r=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bl=class extends po{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case Pu:s=t,a=2*e-n;break;case Iu:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pu:r=t,l=2*n-e;break;case Iu:r=1,l=n+i[1]-i[0];break;default:r=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,y=f*m-f*x;for(let w=0;w!==a;++w)s[w]=g*r[h+w]+v*r[c+w]+M*r[l+w]+y*r[u+w];return s}},Ul=class extends po{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)s[d]=r[c+d]*u+r[l+d]*h;return s}},Ol=class extends po{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ri=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gl(e,this.TimeBufferType),this.values=gl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gl(t.times,Array),values:gl(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Br:e=this.InterpolantFactoryMethodDiscrete;break;case bl:e=this.InterpolantFactoryMethodLinear;break;case xl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return bl;case this.InterpolantFactoryMethodSmooth:return xl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(i!==void 0&&jm(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===xl,s=t.length-1,r=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];let u=a*n,d=r*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,l=r*n,c=0;c!==n;++c)e[l+c]=e[a+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=bl;var Bs=class extends ri{constructor(t,e,n){super(t,e,n)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Br;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends ri{constructor(t,e,n,i){super(t,e,n,i)}};kl.prototype.ValueTypeName="color";var Hl=class extends ri{constructor(t,e,n,i){super(t,e,n,i)}};Hl.prototype.ValueTypeName="number";var Vl=class extends po{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)hn.slerpFlat(s,0,r,c-a,r,c,l);return s}},ia=class extends ri{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends ri{constructor(t,e,n){super(t,e,n)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Br;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends ri{constructor(t,e,n,i){super(t,e,n,i)}};Gl.prototype.ValueTypeName="vector";var Wl=class{constructor(t,e,n){let i=this,s=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Tp=new Wl,ql=class{constructor(t){this.manager=t!==void 0?t:Tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=class extends $t{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},sa=class extends Os{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Au=new de,Gf=new U,Wf=new U,oa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gf),Wf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wf),e.updateMatrixWorld(),Au.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Au,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Au)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Du=class extends oa{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=kr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ra=class extends Os{constructor(t,e,n=0,i=Math.PI/3,s=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Du}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},qf=new de,Dr=new U,Ru=new U,zu=class extends oa{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new wt(4,2),this._viewportCount=6,this._viewports=[new Pe(2,1,1,1),new Pe(0,1,1,1),new Pe(3,1,1,1),new Pe(1,1,1,1),new Pe(3,0,1,1),new Pe(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Dr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Dr),Ru.copy(n.position),Ru.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ru),n.updateMatrixWorld(),i.makeTranslation(-Dr.x,-Dr.y,-Dr.z),qf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qf,n.coordinateSystem,n.reversedDepth)}},Vi=class extends Os{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new zu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},mo=class extends Xr{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fu=class extends oa{constructor(){super(new mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},aa=class extends Os{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Fu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var la=class extends Os{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}};var Xl=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},go=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var nd="\\[\\]\\.:\\/",Zm=new RegExp("["+nd+"]","g"),id="[^"+nd+"]",Km="[^"+nd.replace("\\.","")+"]",Jm=/((?:WC+[\/:])*)/.source.replace("WC",id),Qm=/(WCOD+)?/.source.replace("WCOD",Km),$m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",id),tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",id),eg=new RegExp("^"+Jm+Qm+$m+tg+"$"),ng=["material","materials","bones","map"],Bu=class{constructor(t,e,n){let i=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class o{constructor(t,e,n){this.path=e,this.parsedPath=n||o.parseTrackName(e),this.node=o.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new o.Composite(t,e,n):new o(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zm,"")}static parseTrackName(t){let e=eg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);ng.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=o.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[i];if(r===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Bu;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qw=new Float32Array(1);var Xf=new de,xo=class{constructor(t,e,n=0,i=1/0){this.ray=new Gr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xf),this}intersectObject(t,e=!0,n=[]){return Uu(t,this,n,e),n.sort(Yf),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Uu(t[i],this,n,e);return n.sort(Yf),n}};function Yf(o,t){return o.distance-t.distance}function Uu(o,t,e,n){let i=!0;if(o.layers.test(t.layers)&&o.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=o.children;for(let r=0,a=s.length;r<a;r++)Uu(s[r],t,e,!0)}}function sd(o,t,e,n){let i=ig(n);switch(e){case ju:return o*t;case mc:return o*t/i.components*i.byteLength;case gc:return o*t/i.components*i.byteLength;case Ku:return o*t*2/i.components*i.byteLength;case xc:return o*t*2/i.components*i.byteLength;case Zu:return o*t*3/i.components*i.byteLength;case qn:return o*t*4/i.components*i.byteLength;case vc:return o*t*4/i.components*i.byteLength;case fa:case pa:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Mc:case wc:return Math.max(o,16)*Math.max(t,8)/4;case yc:case bc:return Math.max(o,8)*Math.max(t,8)/2;case _c:case Sc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Ec:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case zc:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case kc:case Hc:case Vc:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Gc:case Wc:return Math.ceil(o/4)*Math.ceil(t/4)*8;case qc:case Xc:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ig(o){switch(o){case ai:case Wu:return{byteLength:1,components:1};case or:case qu:case rn:return{byteLength:2,components:1};case fc:case pc:return{byteLength:2,components:4};case ks:case dc:case Ni:return{byteLength:4,components:1};case Xu:case Yu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Kp(){let o=null,t=!1,e=null,n=null;function i(s,r){e(s,r),n=o.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=o.requestAnimationFrame(i),t=!0)},stop:function(){o.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function hg(o){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=o.createBuffer();o.bindBuffer(l,d),o.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=o.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=o.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=o.SHORT;else if(c instanceof Uint32Array)f=o.UNSIGNED_INT;else if(c instanceof Int32Array)f=o.INT;else if(c instanceof Int8Array)f=o.BYTE;else if(c instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(o.bindBuffer(c,a),u.length===0)o.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];o.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(o.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:r}}var ug=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dg=`#ifdef USE_ALPHAHASH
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
#endif`,fg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xg=`#ifdef USE_AOMAP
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
#endif`,vg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yg=`#ifdef USE_BATCHING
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
#endif`,Mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sg=`#ifdef USE_IRIDESCENCE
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
#endif`,Eg=`#ifdef USE_BUMPMAP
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
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ig=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dg=`#define PI 3.141592653589793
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
} // validated`,zg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fg=`vec3 transformedNormal = objectNormal;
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
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qg=`#ifdef USE_GRADIENTMAP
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
}`,$g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nx=`uniform bool receiveShadow;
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
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lx=`PhysicalMaterial material;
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
#endif`,cx=`struct PhysicalMaterial {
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
}`,hx=`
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
#endif`,ux=`#if defined( RE_IndirectDiffuse )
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
#endif`,dx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mx=`#if defined( USE_POINTS_UV )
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
#endif`,bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_x=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ax=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lx=`#ifdef USE_NORMALMAP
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
#endif`,Dx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zx=`float getShadowMask() {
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
}`,Kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jx=`#ifdef USE_SKINNING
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
#endif`,Qx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$x=`#ifdef USE_SKINNING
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
#endif`,tv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ev=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sv=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#ifdef USE_TRANSMISSION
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uv=`uniform sampler2D t2D;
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`#include <common>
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
}`,xv=`#if DEPTH_PACKING == 3200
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
}`,vv=`#define DISTANCE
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
}`,yv=`#define DISTANCE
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`uniform float scale;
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
}`,_v=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Tv=`#define LAMBERT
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
}`,Av=`#define LAMBERT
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
}`,Rv=`#define MATCAP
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
}`,Cv=`#define MATCAP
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
}`,Pv=`#define NORMAL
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
}`,Iv=`#define NORMAL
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
}`,Nv=`#define PHONG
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
}`,Lv=`#define PHONG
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
}`,Dv=`#define STANDARD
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
}`,zv=`#define STANDARD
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
}`,Fv=`#define TOON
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
}`,Bv=`#define TOON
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
}`,Uv=`uniform float size;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,kv=`#include <common>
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
}`,Hv=`uniform vec3 color;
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
}`,Vv=`uniform float rotation;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:ug,alphahash_pars_fragment:dg,alphamap_fragment:fg,alphamap_pars_fragment:pg,alphatest_fragment:mg,alphatest_pars_fragment:gg,aomap_fragment:xg,aomap_pars_fragment:vg,batching_pars_vertex:yg,batching_vertex:Mg,begin_vertex:bg,beginnormal_vertex:wg,bsdfs:_g,iridescence_fragment:Sg,bumpmap_pars_fragment:Eg,clipping_planes_fragment:Tg,clipping_planes_pars_fragment:Ag,clipping_planes_pars_vertex:Rg,clipping_planes_vertex:Cg,color_fragment:Pg,color_pars_fragment:Ig,color_pars_vertex:Ng,color_vertex:Lg,common:Dg,cube_uv_reflection_fragment:zg,defaultnormal_vertex:Fg,displacementmap_pars_vertex:Bg,displacementmap_vertex:Ug,emissivemap_fragment:Og,emissivemap_pars_fragment:kg,colorspace_fragment:Hg,colorspace_pars_fragment:Vg,envmap_fragment:Gg,envmap_common_pars_fragment:Wg,envmap_pars_fragment:qg,envmap_pars_vertex:Xg,envmap_physical_pars_fragment:ix,envmap_vertex:Yg,fog_vertex:jg,fog_pars_vertex:Zg,fog_fragment:Kg,fog_pars_fragment:Jg,gradientmap_pars_fragment:Qg,lightmap_pars_fragment:$g,lights_lambert_fragment:tx,lights_lambert_pars_fragment:ex,lights_pars_begin:nx,lights_toon_fragment:sx,lights_toon_pars_fragment:ox,lights_phong_fragment:rx,lights_phong_pars_fragment:ax,lights_physical_fragment:lx,lights_physical_pars_fragment:cx,lights_fragment_begin:hx,lights_fragment_maps:ux,lights_fragment_end:dx,logdepthbuf_fragment:fx,logdepthbuf_pars_fragment:px,logdepthbuf_pars_vertex:mx,logdepthbuf_vertex:gx,map_fragment:xx,map_pars_fragment:vx,map_particle_fragment:yx,map_particle_pars_fragment:Mx,metalnessmap_fragment:bx,metalnessmap_pars_fragment:wx,morphinstance_vertex:_x,morphcolor_vertex:Sx,morphnormal_vertex:Ex,morphtarget_pars_vertex:Tx,morphtarget_vertex:Ax,normal_fragment_begin:Rx,normal_fragment_maps:Cx,normal_pars_fragment:Px,normal_pars_vertex:Ix,normal_vertex:Nx,normalmap_pars_fragment:Lx,clearcoat_normal_fragment_begin:Dx,clearcoat_normal_fragment_maps:zx,clearcoat_pars_fragment:Fx,iridescence_pars_fragment:Bx,opaque_fragment:Ux,packing:Ox,premultiplied_alpha_fragment:kx,project_vertex:Hx,dithering_fragment:Vx,dithering_pars_fragment:Gx,roughnessmap_fragment:Wx,roughnessmap_pars_fragment:qx,shadowmap_pars_fragment:Xx,shadowmap_pars_vertex:Yx,shadowmap_vertex:jx,shadowmask_pars_fragment:Zx,skinbase_vertex:Kx,skinning_pars_vertex:Jx,skinning_vertex:Qx,skinnormal_vertex:$x,specularmap_fragment:tv,specularmap_pars_fragment:ev,tonemapping_fragment:nv,tonemapping_pars_fragment:iv,transmission_fragment:sv,transmission_pars_fragment:ov,uv_pars_fragment:rv,uv_pars_vertex:av,uv_vertex:lv,worldpos_vertex:cv,background_vert:hv,background_frag:uv,backgroundCube_vert:dv,backgroundCube_frag:fv,cube_vert:pv,cube_frag:mv,depth_vert:gv,depth_frag:xv,distanceRGBA_vert:vv,distanceRGBA_frag:yv,equirect_vert:Mv,equirect_frag:bv,linedashed_vert:wv,linedashed_frag:_v,meshbasic_vert:Sv,meshbasic_frag:Ev,meshlambert_vert:Tv,meshlambert_frag:Av,meshmatcap_vert:Rv,meshmatcap_frag:Cv,meshnormal_vert:Pv,meshnormal_frag:Iv,meshphong_vert:Nv,meshphong_frag:Lv,meshphysical_vert:Dv,meshphysical_frag:zv,meshtoon_vert:Fv,meshtoon_frag:Bv,points_vert:Uv,points_frag:Ov,shadow_vert:kv,shadow_frag:Hv,sprite_vert:Vv,sprite_frag:Gv},Ct={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},qi={basic:{uniforms:Dn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Dn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Tt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Dn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Dn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Dn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Tt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Dn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Dn([Ct.points,Ct.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Dn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Dn([Ct.common,Ct.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Dn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Dn([Ct.sprite,Ct.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:Dn([Ct.common,Ct.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:Dn([Ct.lights,Ct.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};qi.physical={uniforms:Dn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Yc={r:0,b:0,g:0},_o=new un,Wv=new de;function qv(o,t,e,n,i,s,r){let a=new Tt(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function p(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function x(M){let y=!1,w=p(M);w===null?g(a,l):w&&w.isColor&&(g(w,1),y=!0);let S=o.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(o.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function m(M,y){let w=p(y);w&&(w.isCubeTexture||w.mapping===ua)?(h===void 0&&(h=new $(new De(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:wo(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),_o.copy(y.backgroundRotation),_o.x*=-1,_o.y*=-1,_o.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(_o.y*=-1,_o.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(_o)),h.material.toneMapped=ge.getTransfer(w.colorSpace)!==Ee,(u!==w||d!==w.version||f!==o.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=o.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new $(new Ie(2,2),new Ae({name:"BackgroundMaterial",uniforms:wo(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ge.getTransfer(w.colorSpace)!==Ee,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==o.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,f=o.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,y){M.getRGB(Yc,td(o)),n.buffers.color.setClear(Yc.r,Yc.g,Yc.b,y,r)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,g(a,l)},render:x,addToRenderList:m,dispose:v}}function Xv(o,t){let e=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,r=!1;function a(b,R,L,N,B){let F=!1,D=u(N,L,R);s!==D&&(s=D,c(s.object)),F=f(b,N,L,B),F&&p(b,N,L,B),B!==null&&t.update(B,o.ELEMENT_ARRAY_BUFFER),(F||r)&&(r=!1,y(b,R,L,N),B!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return o.createVertexArray()}function c(b){return o.bindVertexArray(b)}function h(b){return o.deleteVertexArray(b)}function u(b,R,L){let N=L.wireframe===!0,B=n[b.id];B===void 0&&(B={},n[b.id]=B);let F=B[R.id];F===void 0&&(F={},B[R.id]=F);let D=F[N];return D===void 0&&(D=d(l()),F[N]=D),D}function d(b){let R=[],L=[],N=[];for(let B=0;B<e;B++)R[B]=0,L[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:N,object:b,attributes:{},index:null}}function f(b,R,L,N){let B=s.attributes,F=R.attributes,D=0,K=L.getAttributes();for(let V in K)if(K[V].location>=0){let ut=B[V],gt=F[V];if(gt===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(gt=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(gt=b.instanceColor)),ut===void 0||ut.attribute!==gt||gt&&ut.data!==gt.data)return!0;D++}return s.attributesNum!==D||s.index!==N}function p(b,R,L,N){let B={},F=R.attributes,D=0,K=L.getAttributes();for(let V in K)if(K[V].location>=0){let ut=F[V];ut===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor));let gt={};gt.attribute=ut,ut&&ut.data&&(gt.data=ut.data),B[V]=gt,D++}s.attributes=B,s.attributesNum=D,s.index=N}function x(){let b=s.newAttributes;for(let R=0,L=b.length;R<L;R++)b[R]=0}function m(b){g(b,0)}function g(b,R){let L=s.newAttributes,N=s.enabledAttributes,B=s.attributeDivisors;L[b]=1,N[b]===0&&(o.enableVertexAttribArray(b),N[b]=1),B[b]!==R&&(o.vertexAttribDivisor(b,R),B[b]=R)}function v(){let b=s.newAttributes,R=s.enabledAttributes;for(let L=0,N=R.length;L<N;L++)R[L]!==b[L]&&(o.disableVertexAttribArray(L),R[L]=0)}function M(b,R,L,N,B,F,D){D===!0?o.vertexAttribIPointer(b,R,L,B,F):o.vertexAttribPointer(b,R,L,N,B,F)}function y(b,R,L,N){x();let B=N.attributes,F=L.getAttributes(),D=R.defaultAttributeValues;for(let K in F){let V=F[K];if(V.location>=0){let J=B[K];if(J===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),J!==void 0){let ut=J.normalized,gt=J.itemSize,lt=t.get(J);if(lt===void 0)continue;let Wt=lt.buffer,Yt=lt.type,Xt=lt.bytesPerElement,q=Yt===o.INT||Yt===o.UNSIGNED_INT||J.gpuType===dc;if(J.isInterleavedBufferAttribute){let I=J.data,tt=I.stride,et=J.offset;if(I.isInstancedInterleavedBuffer){for(let ht=0;ht<V.locationSize;ht++)g(V.location+ht,I.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let ht=0;ht<V.locationSize;ht++)m(V.location+ht);o.bindBuffer(o.ARRAY_BUFFER,Wt);for(let ht=0;ht<V.locationSize;ht++)M(V.location+ht,gt/V.locationSize,Yt,ut,tt*Xt,(et+gt/V.locationSize*ht)*Xt,q)}else{if(J.isInstancedBufferAttribute){for(let I=0;I<V.locationSize;I++)g(V.location+I,J.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let I=0;I<V.locationSize;I++)m(V.location+I);o.bindBuffer(o.ARRAY_BUFFER,Wt);for(let I=0;I<V.locationSize;I++)M(V.location+I,gt/V.locationSize,Yt,ut,gt*Xt,gt/V.locationSize*I*Xt,q)}}else if(D!==void 0){let ut=D[K];if(ut!==void 0)switch(ut.length){case 2:o.vertexAttrib2fv(V.location,ut);break;case 3:o.vertexAttrib3fv(V.location,ut);break;case 4:o.vertexAttrib4fv(V.location,ut);break;default:o.vertexAttrib1fv(V.location,ut)}}}}v()}function w(){P();for(let b in n){let R=n[b];for(let L in R){let N=R[L];for(let B in N)h(N[B].object),delete N[B];delete R[L]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let L in R){let N=R[L];for(let B in N)h(N[B].object),delete N[B];delete R[L]}delete n[b.id]}function A(b){for(let R in n){let L=n[R];if(L[b.id]===void 0)continue;let N=L[b.id];for(let B in N)h(N[B].object),delete N[B];delete L[b.id]}}function P(){_(),r=!0,s!==i&&(s=i,c(s.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:_,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Yv(o,t,e){let n;function i(c){n=c}function s(c,h){o.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(o.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)r(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];e.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function jv(o,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=o.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){return!(A!==qn&&n.convert(A)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let P=A===rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ai&&n.convert(A)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ni&&!P)}function l(A){if(A==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),p=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=o.getParameter(o.MAX_TEXTURE_SIZE),m=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),g=o.getParameter(o.MAX_VERTEX_ATTRIBS),v=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),M=o.getParameter(o.MAX_VARYING_VECTORS),y=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,S=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:w,maxSamples:S}}function Zv(o){let t=this,e=null,n=0,i=!1,s=!1,r=new Oi,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=o.get(u);if(!i||p===null||p.length===0||s&&!m)s?h(null):c();else{let v=s?0:n,M=v*4,y=g.clippingState||null;l.value=y,y=h(p,d,M,f);for(let w=0;w!==M;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=f;M!==x;++M,y+=4)r.copy(u[M]).applyMatrix4(v,a),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Kv(o){let t=new WeakMap;function e(r,a){return a===cc?r.mapping=Mo:a===hc&&(r.mapping=bo),r}function n(r){if(r&&r.isTexture){let a=r.mapping;if(a===cc||a===hc)if(t.has(r)){let l=t.get(r).texture;return e(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new Tl(l.height);return c.fromEquirectangularTexture(o,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var ar=4,Ap=[.125,.215,.35,.446,.526,.582],To=20,od=new mo,Rp=new Tt,rd=null,ad=0,ld=0,cd=!1,Eo=(1+Math.sqrt(5))/2,rr=1/Eo,Cp=[new U(-Eo,rr,0),new U(Eo,rr,0),new U(-rr,0,Eo),new U(rr,0,Eo),new U(0,Eo,-rr),new U(0,Eo,rr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Jv=new U,cr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){let{size:r=256,position:a=Jv}=s;rd=this._renderer.getRenderTarget(),ad=this._renderer.getActiveCubeFace(),ld=this._renderer.getActiveMipmapLevel(),cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rd,ad,ld),this._renderer.xr.enabled=cd,t.scissorTest=!1,jc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Mo||t.mapping===bo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rd=this._renderer.getRenderTarget(),ad=this._renderer.getActiveCubeFace(),ld=this._renderer.getActiveMipmapLevel(),cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:rn,format:qn,colorSpace:ho,depthBuffer:!1},i=Pp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pp(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qv(s)),this._blurMaterial=$v(s,t,e)}return i}_compileMaterial(t){let e=new $(this._lodPlanes[0],t);this._renderer.compile(e,od)}_sceneToCubeUV(t,e,n,i,s){let l=new cn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Rp),u.toneMapping=hs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Ln({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),m=new $(new De,x),g=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,g=!0):(x.color.copy(Rp),g=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));let w=this._cubeSize;jc(i,y*w,M>2?w:0,w,w),u.setRenderTarget(i),g&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Mo||t.mapping===bo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Np()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ip());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new $(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;jc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,od)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Cp[(i-s-1)%Cp.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",s),this._halfBlur(r,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,r,a){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*To-1),x=s/p,m=isFinite(s)?1+Math.floor(h*x):To;m>To&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${To}`);let g=[],v=0;for(let A=0;A<To;++A){let P=A/x,_=Math.exp(-P*P/2);g.push(_),A===0?v+=_:A<m&&(v+=2*_)}for(let A=0;A<g.length;A++)g[A]=g[A]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=p,d.mipInt.value=M-n;let y=this._sizeLods[i],w=3*y*(i>M-ar?i-M+ar:0),S=4*(this._cubeSize-y);jc(e,w,S,3*y,2*y),l.setRenderTarget(e),l.render(u,od)}};function Qv(o){let t=[],e=[],n=[],i=o,s=o-ar+1+Ap.length;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let l=1/a;r>o-ar?l=Ap[r-o+ar-1]:r===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,m=2,g=1,v=new Float32Array(x*p*f),M=new Float32Array(m*p*f),y=new Float32Array(g*p*f);for(let S=0;S<f;S++){let A=S%3*2/3-1,P=S>2?0:-1,_=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];v.set(_,x*p*S),M.set(d,m*p*S);let b=[S,S,S,S,S,S];y.set(b,g*p*S)}let w=new He;w.setAttribute("position",new Ze(v,x)),w.setAttribute("uv",new Ze(M,m)),w.setAttribute("faceIndex",new Ze(y,g)),t.push(w),i>ar&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Pp(o,t,e){let n=new Xe(o,t,e);return n.texture.mapping=ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jc(o,t,e,n,i){o.viewport.set(t,e,n,i),o.scissor.set(t,e,n,i)}function $v(o,t,e){let n=new Float32Array(To),i=new U(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:To,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:yd(),fragmentShader:`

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
		`,blending:on,depthTest:!1,depthWrite:!1})}function Ip(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yd(),fragmentShader:`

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
		`,blending:on,depthTest:!1,depthWrite:!1})}function Np(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:on,depthTest:!1,depthWrite:!1})}function yd(){return`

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
	`}function ty(o){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===cc||l===hc,h=l===Mo||l===bo;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new cr(o)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new cr(o)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function ey(o){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&$o("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ny(o,t,e,n){let i={},s=new WeakMap;function r(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",r),delete i[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],o.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,p=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let M=0,y=v.length;M<y;M+=3){let w=v[M+0],S=v[M+1],A=v[M+2];d.push(w,S,S,A,A,w)}}else if(p!==void 0){let v=p.array;x=p.version;for(let M=0,y=v.length/3-1;M<y;M+=3){let w=M+0,S=M+1,A=M+2;d.push(w,S,S,A,A,w)}}else return;let m=new($u(d)?qr:Wr)(d,1);m.version=x;let g=s.get(u);g&&t.remove(g),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function iy(o,t,e){let n;function i(d){n=d}let s,r;function a(d){s=d.type,r=d.bytesPerElement}function l(d,f){o.drawElements(n,f,s,d*r),e.update(f,n,1)}function c(d,f,p){p!==0&&(o.drawElementsInstanced(n,f,s,d*r,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,p);let m=0;for(let g=0;g<p;g++)m+=f[g];e.update(m,n,1)}function u(d,f,p,x){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d.length;g++)c(d[g]/r,f[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,p);let g=0;for(let v=0;v<p;v++)g+=f[v]*x[v];e.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function sy(o){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case o.TRIANGLES:e.triangles+=a*(s/3);break;case o.LINES:e.lines+=a*(s/2);break;case o.LINE_STRIP:e.lines+=a*(s-1);break;case o.LINE_LOOP:e.lines+=a*s;break;case o.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function oy(o,t,e){let n=new WeakMap,i=new Pe;function s(r,a,l){let c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let _=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*w*4*u),A=new Vr(S,y,w,u);A.type=Ni,A.needsUpdate=!0;let P=M*4;for(let b=0;b<u;b++){let R=m[b],L=g[b],N=v[b],B=y*w*4*b;for(let F=0;F<R.count;F++){let D=F*P;f===!0&&(i.fromBufferAttribute(R,F),S[B+D+0]=i.x,S[B+D+1]=i.y,S[B+D+2]=i.z,S[B+D+3]=0),p===!0&&(i.fromBufferAttribute(L,F),S[B+D+4]=i.x,S[B+D+5]=i.y,S[B+D+6]=i.z,S[B+D+7]=0),x===!0&&(i.fromBufferAttribute(N,F),S[B+D+8]=i.x,S[B+D+9]=i.y,S[B+D+10]=i.z,S[B+D+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new wt(y,w)},n.set(a,d),a.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",r.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(o,"morphTargetBaseInfluence",p),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(o,"morphTargetsTextureSize",d.size)}return{update:s}}function ry(o,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,o.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}var Jp=new bn,Lp=new fo(1,1),Qp=new Vr,$p=new Sl,t0=new Yr,Dp=[],zp=[],Fp=new Float32Array(16),Bp=new Float32Array(9),Up=new Float32Array(4);function hr(o,t,e){let n=o[0];if(n<=0||n>0)return o;let i=t*e,s=Dp[i];if(s===void 0&&(s=new Float32Array(i),Dp[i]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,o[r].toArray(s,a)}return s}function fn(o,t){if(o.length!==t.length)return!1;for(let e=0,n=o.length;e<n;e++)if(o[e]!==t[e])return!1;return!0}function pn(o,t){for(let e=0,n=t.length;e<n;e++)o[e]=t[e]}function Jc(o,t){let e=zp[t];e===void 0&&(e=new Int32Array(t),zp[t]=e);for(let n=0;n!==t;++n)e[n]=o.allocateTextureUnit();return e}function ay(o,t){let e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function ly(o,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;o.uniform2fv(this.addr,t),pn(e,t)}}function cy(o,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;o.uniform3fv(this.addr,t),pn(e,t)}}function hy(o,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;o.uniform4fv(this.addr,t),pn(e,t)}}function uy(o,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;Up.set(n),o.uniformMatrix2fv(this.addr,!1,Up),pn(e,n)}}function dy(o,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;Bp.set(n),o.uniformMatrix3fv(this.addr,!1,Bp),pn(e,n)}}function fy(o,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;Fp.set(n),o.uniformMatrix4fv(this.addr,!1,Fp),pn(e,n)}}function py(o,t){let e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function my(o,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;o.uniform2iv(this.addr,t),pn(e,t)}}function gy(o,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;o.uniform3iv(this.addr,t),pn(e,t)}}function xy(o,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;o.uniform4iv(this.addr,t),pn(e,t)}}function vy(o,t){let e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function yy(o,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;o.uniform2uiv(this.addr,t),pn(e,t)}}function My(o,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;o.uniform3uiv(this.addr,t),pn(e,t)}}function by(o,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;o.uniform4uiv(this.addr,t),pn(e,t)}}function wy(o,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?(Lp.compareFunction=Ju,s=Lp):s=Jp,e.setTexture2D(t||s,i)}function _y(o,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||$p,i)}function Sy(o,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||t0,i)}function Ey(o,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Qp,i)}function Ty(o){switch(o){case 5126:return ay;case 35664:return ly;case 35665:return cy;case 35666:return hy;case 35674:return uy;case 35675:return dy;case 35676:return fy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return xy;case 5125:return vy;case 36294:return yy;case 36295:return My;case 36296:return by;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return Ey}}function Ay(o,t){o.uniform1fv(this.addr,t)}function Ry(o,t){let e=hr(t,this.size,2);o.uniform2fv(this.addr,e)}function Cy(o,t){let e=hr(t,this.size,3);o.uniform3fv(this.addr,e)}function Py(o,t){let e=hr(t,this.size,4);o.uniform4fv(this.addr,e)}function Iy(o,t){let e=hr(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function Ny(o,t){let e=hr(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function Ly(o,t){let e=hr(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function Dy(o,t){o.uniform1iv(this.addr,t)}function zy(o,t){o.uniform2iv(this.addr,t)}function Fy(o,t){o.uniform3iv(this.addr,t)}function By(o,t){o.uniform4iv(this.addr,t)}function Uy(o,t){o.uniform1uiv(this.addr,t)}function Oy(o,t){o.uniform2uiv(this.addr,t)}function ky(o,t){o.uniform3uiv(this.addr,t)}function Hy(o,t){o.uniform4uiv(this.addr,t)}function Vy(o,t,e){let n=this.cache,i=t.length,s=Jc(e,i);fn(n,s)||(o.uniform1iv(this.addr,s),pn(n,s));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Jp,s[r])}function Gy(o,t,e){let n=this.cache,i=t.length,s=Jc(e,i);fn(n,s)||(o.uniform1iv(this.addr,s),pn(n,s));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||$p,s[r])}function Wy(o,t,e){let n=this.cache,i=t.length,s=Jc(e,i);fn(n,s)||(o.uniform1iv(this.addr,s),pn(n,s));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||t0,s[r])}function qy(o,t,e){let n=this.cache,i=t.length,s=Jc(e,i);fn(n,s)||(o.uniform1iv(this.addr,s),pn(n,s));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Qp,s[r])}function Xy(o){switch(o){case 5126:return Ay;case 35664:return Ry;case 35665:return Cy;case 35666:return Py;case 35674:return Iy;case 35675:return Ny;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return zy;case 35668:case 35672:return Fy;case 35669:case 35673:return By;case 5125:return Uy;case 36294:return Oy;case 36295:return ky;case 36296:return Hy;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Wy;case 36289:case 36303:case 36311:case 36292:return qy}}var ud=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ty(e.type)}},dd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xy(e.type)}},fd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},hd=/(\w+)(\])?(\[|\.)?/g;function Op(o,t){o.seq.push(t),o.map[t.id]=t}function Yy(o,t,e){let n=o.name,i=n.length;for(hd.lastIndex=0;;){let s=hd.exec(n),r=hd.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Op(e,c===void 0?new ud(a,o,t):new dd(a,o,t));break}else{let u=e.map[a];u===void 0&&(u=new fd(a),Op(e,u)),e=u}}}var lr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),r=t.getUniformLocation(e,s.name);Yy(s,r,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.id in e&&n.push(r)}return n}};function kp(o,t,e){let n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),n}var jy=37297,Zy=0;function Ky(o,t){let e=o.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=i;r<s;r++){let a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}var Hp=new le;function Jy(o){ge._getMatrix(Hp,ge.workingColorSpace,o);let t=`mat3( ${Hp.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(o)){case Ur:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Vp(o,t,e){let n=o.getShaderParameter(t,o.COMPILE_STATUS),s=(o.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ky(o.getShaderSource(t),a)}else return s}function Qy(o,t){let e=Jy(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $y(o,t){let e;switch(t){case ic:e="Linear";break;case sc:e="Reinhard";break;case oc:e="Cineon";break;case sr:e="ACESFilmic";break;case ac:e="AgX";break;case lc:e="Neutral";break;case rc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zc=new U;function t1(){ge.getLuminanceCoefficients(Zc);let o=Zc.x.toFixed(4),t=Zc.y.toFixed(4),e=Zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e1(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function n1(o){let t=[];for(let e in o){let n=o[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function i1(o,t){let e={},n=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=o.getActiveAttrib(t,i),r=s.name,a=1;s.type===o.FLOAT_MAT2&&(a=2),s.type===o.FLOAT_MAT3&&(a=3),s.type===o.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:o.getAttribLocation(t,r),locationSize:a}}return e}function ya(o){return o!==""}function Gp(o,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wp(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s1=/^[ \t]*#include +<([\w\d./]+)>/gm;function pd(o){return o.replace(s1,r1)}var o1=new Map;function r1(o,t){let e=he[t];if(e===void 0){let n=o1.get(t);if(n!==void 0)e=he[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return pd(e)}var a1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qp(o){return o.replace(a1,l1)}function l1(o,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Xp(o){let t=`precision ${o.precision} float;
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
#define LOW_PRECISION`),t}function c1(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===ku?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===Yl?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Gi&&(t="SHADOWMAP_TYPE_VSM"),t}function h1(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Mo:case bo:t="ENVMAP_TYPE_CUBE";break;case ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function u1(o){let t="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===bo&&(t="ENVMAP_MODE_REFRACTION"),t}function d1(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case nc:t="ENVMAP_BLENDING_MULTIPLY";break;case hp:t="ENVMAP_BLENDING_MIX";break;case up:t="ENVMAP_BLENDING_ADD";break}return t}function f1(o){let t=o.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function p1(o,t,e,n){let i=o.getContext(),s=e.defines,r=e.vertexShader,a=e.fragmentShader,l=c1(e),c=h1(e),h=u1(e),u=d1(e),d=f1(e),f=e1(e),p=n1(s),x=i.createProgram(),m,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ya).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ya).join(`
`),g.length>0&&(g+=`
`)):(m=[Xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),g=[Xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hs?"#define TONE_MAPPING":"",e.toneMapping!==hs?he.tonemapping_pars_fragment:"",e.toneMapping!==hs?$y("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Qy("linearToOutputTexel",e.outputColorSpace),t1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ya).join(`
`)),r=pd(r),r=Gp(r,e),r=Wp(r,e),a=pd(a),a=Gp(a,e),a=Wp(a,e),r=qp(r),a=qp(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=v+m+r,y=v+g+a,w=kp(i,i.VERTEX_SHADER,M),S=kp(i,i.FRAGMENT_SHADER,y);i.attachShader(x,w),i.attachShader(x,S),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(R){if(o.debug.checkShaderErrors){let L=i.getProgramInfoLog(x)||"",N=i.getShaderInfoLog(w)||"",B=i.getShaderInfoLog(S)||"",F=L.trim(),D=N.trim(),K=B.trim(),V=!0,J=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(V=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,x,w,S);else{let ut=Vp(i,w,"vertex"),gt=Vp(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+ut+`
`+gt)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(D===""||K==="")&&(J=!1);J&&(R.diagnostics={runnable:V,programLog:F,vertexShader:{log:D,prefix:m},fragmentShader:{log:K,prefix:g}})}i.deleteShader(w),i.deleteShader(S),P=new lr(i,x),_=i1(i,x)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,jy)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=S,this}var m1=0,md=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gd(t),e.set(t,n)),n}},gd=class{constructor(t){this.id=m1++,this.code=t,this.usedTimes=0}};function g1(o,t,e,n,i,s,r){let a=new er,l=new md,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,b,R,L,N){let B=L.fog,F=N.geometry,D=_.isMeshStandardMaterial?L.environment:null,K=(_.isMeshStandardMaterial?e:t).get(_.envMap||D),V=K&&K.mapping===ua?K.image.height:null,J=p[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let ut=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,gt=ut!==void 0?ut.length:0,lt=0;F.morphAttributes.position!==void 0&&(lt=1),F.morphAttributes.normal!==void 0&&(lt=2),F.morphAttributes.color!==void 0&&(lt=3);let Wt,Yt,Xt,q;if(J){let pe=qi[J];Wt=pe.vertexShader,Yt=pe.fragmentShader}else Wt=_.vertexShader,Yt=_.fragmentShader,l.update(_),Xt=l.getVertexShaderID(_),q=l.getFragmentShaderID(_);let I=o.getRenderTarget(),tt=o.state.buffers.depth.getReversed(),et=N.isInstancedMesh===!0,ht=N.isBatchedMesh===!0,It=!!_.map,ee=!!_.matcap,O=!!K,re=!!_.aoMap,kt=!!_.lightMap,Vt=!!_.bumpMap,At=!!_.normalMap,fe=!!_.displacementMap,zt=!!_.emissiveMap,ne=!!_.metalnessMap,Ue=!!_.roughnessMap,Ne=_.anisotropy>0,z=_.clearcoat>0,T=_.dispersion>0,j=_.iridescence>0,at=_.sheen>0,ft=_.transmission>0,H=Ne&&!!_.anisotropyMap,nt=z&&!!_.clearcoatMap,Z=z&&!!_.clearcoatNormalMap,Q=z&&!!_.clearcoatRoughnessMap,dt=j&&!!_.iridescenceMap,st=j&&!!_.iridescenceThicknessMap,pt=at&&!!_.sheenColorMap,Nt=at&&!!_.sheenRoughnessMap,Et=!!_.specularMap,xt=!!_.specularColorMap,Ht=!!_.specularIntensityMap,G=ft&&!!_.transmissionMap,vt=ft&&!!_.thicknessMap,Mt=!!_.gradientMap,Rt=!!_.alphaMap,mt=_.alphaTest>0,ct=!!_.alphaHash,Lt=!!_.extensions,Jt=hs;_.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Jt=o.toneMapping);let we={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:Wt,fragmentShader:Yt,defines:_.defines,customVertexShaderID:Xt,customFragmentShaderID:q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:ht,batchingColor:ht&&N._colorsTexture!==null,instancing:et,instancingColor:et&&N.instanceColor!==null,instancingMorph:et&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:I===null?o.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ho,alphaToCoverage:!!_.alphaToCoverage,map:It,matcap:ee,envMap:O,envMapMode:O&&K.mapping,envMapCubeUVHeight:V,aoMap:re,lightMap:kt,bumpMap:Vt,normalMap:At,displacementMap:d&&fe,emissiveMap:zt,normalMapObjectSpace:At&&_.normalMapType===mp,normalMapTangentSpace:At&&_.normalMapType===xa,metalnessMap:ne,roughnessMap:Ue,anisotropy:Ne,anisotropyMap:H,clearcoat:z,clearcoatMap:nt,clearcoatNormalMap:Z,clearcoatRoughnessMap:Q,dispersion:T,iridescence:j,iridescenceMap:dt,iridescenceThicknessMap:st,sheen:at,sheenColorMap:pt,sheenRoughnessMap:Nt,specularMap:Et,specularColorMap:xt,specularIntensityMap:Ht,transmission:ft,transmissionMap:G,thicknessMap:vt,gradientMap:Mt,opaque:_.transparent===!1&&_.blending===lo&&_.alphaToCoverage===!1,alphaMap:Rt,alphaTest:mt,alphaHash:ct,combine:_.combine,mapUv:It&&x(_.map.channel),aoMapUv:re&&x(_.aoMap.channel),lightMapUv:kt&&x(_.lightMap.channel),bumpMapUv:Vt&&x(_.bumpMap.channel),normalMapUv:At&&x(_.normalMap.channel),displacementMapUv:fe&&x(_.displacementMap.channel),emissiveMapUv:zt&&x(_.emissiveMap.channel),metalnessMapUv:ne&&x(_.metalnessMap.channel),roughnessMapUv:Ue&&x(_.roughnessMap.channel),anisotropyMapUv:H&&x(_.anisotropyMap.channel),clearcoatMapUv:nt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:Z&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&x(_.sheenRoughnessMap.channel),specularMapUv:Et&&x(_.specularMap.channel),specularColorMapUv:xt&&x(_.specularColorMap.channel),specularIntensityMapUv:Ht&&x(_.specularIntensityMap.channel),transmissionMapUv:G&&x(_.transmissionMap.channel),thicknessMapUv:vt&&x(_.thicknessMap.channel),alphaMapUv:Rt&&x(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(At||Ne),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(It||Rt),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:tt,skinning:N.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:lt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:o.shadowMap.enabled&&R.length>0,shadowMapType:o.shadowMap.type,toneMapping:Jt,decodeVideoTexture:It&&_.map.isVideoTexture===!0&&ge.getTransfer(_.map.colorSpace)===Ee,decodeVideoTextureEmissive:zt&&_.emissiveMap.isVideoTexture===!0&&ge.getTransfer(_.emissiveMap.colorSpace)===Ee,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ve,flipSided:_.side===Tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Lt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&_.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function g(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)b.push(R),b.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(v(b,_),M(b,_),b.push(o.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function v(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function M(_,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let b=p[_.type],R;if(b){let L=qi[b];R=dn.clone(L.uniforms)}else R=_.uniforms;return R}function w(_,b){let R;for(let L=0,N=h.length;L<N;L++){let B=h[L];if(B.cacheKey===b){R=B,++R.usedTimes;break}}return R===void 0&&(R=new p1(o,b,_,s),h.push(R)),R}function S(_){if(--_.usedTimes===0){let b=h.indexOf(_);h[b]=h[h.length-1],h.pop(),_.destroy()}}function A(_){l.remove(_)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:P}}function x1(){let o=new WeakMap;function t(r){return o.has(r)}function e(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function n(r){o.delete(r)}function i(r,a,l){o.get(r)[a]=l}function s(){o=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function v1(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function Yp(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function jp(){let o=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function r(u,d,f,p,x,m){let g=o[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:m},o[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=x,g.group=m),t++,g}function a(u,d,f,p,x,m){let g=r(u,d,f,p,x,m);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):e.push(g)}function l(u,d,f,p,x,m){let g=r(u,d,f,p,x,m);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):e.unshift(g)}function c(u,d){e.length>1&&e.sort(u||v1),n.length>1&&n.sort(d||Yp),i.length>1&&i.sort(d||Yp)}function h(){for(let u=t,d=o.length;u<d;u++){let f=o[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function y1(){let o=new WeakMap;function t(n,i){let s=o.get(n),r;return s===void 0?(r=new jp,o.set(n,[r])):i>=s.length?(r=new jp,s.push(r)):r=s[i],r}function e(){o=new WeakMap}return{get:t,dispose:e}}function M1(){let o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Tt};break;case"SpotLight":e={position:new U,direction:new U,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new U,halfWidth:new U,halfHeight:new U};break}return o[t.id]=e,e}}}function b1(){let o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}var w1=0;function _1(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function S1(o){let t=new M1,e=b1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,s=new de,r=new de;function a(c){let h=0,u=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,v=0,M=0,y=0,w=0,S=0,A=0;c.sort(_1);for(let _=0,b=c.length;_<b;_++){let R=c[_],L=R.color,N=R.intensity,B=R.distance,F=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*N,u+=L.g*N,d+=L.b*N;else if(R.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(R.sh.coefficients[D],N);A++}else if(R.isDirectionalLight){let D=t.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,V=e.get(R);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=R.shadow.matrix,v++}n.directional[f]=D,f++}else if(R.isSpotLight){let D=t.get(R);D.position.setFromMatrixPosition(R.matrixWorld),D.color.copy(L).multiplyScalar(N),D.distance=B,D.coneCos=Math.cos(R.angle),D.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),D.decay=R.decay,n.spot[x]=D;let K=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,K.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[x]=K.matrix,R.castShadow){let V=e.get(R);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=F,y++}x++}else if(R.isRectAreaLight){let D=t.get(R);D.color.copy(L).multiplyScalar(N),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=D,m++}else if(R.isPointLight){let D=t.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),D.distance=R.distance,D.decay=R.decay,R.castShadow){let K=R.shadow,V=e.get(R);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=F,n.pointShadowMatrix[p]=R.shadow.matrix,M++}n.point[p]=D,p++}else if(R.isHemisphereLight){let D=t.get(R);D.skyColor.copy(R.color).multiplyScalar(N),D.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[g]=D,g++}}m>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==p||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==g||P.numDirectionalShadows!==v||P.numPointShadows!==M||P.numSpotShadows!==y||P.numSpotMaps!==w||P.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,P.directionalLength=f,P.pointLength=p,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=g,P.numDirectionalShadows=v,P.numPointShadows=M,P.numSpotShadows=y,P.numSpotMaps=w,P.numLightProbes=A,n.version=w1++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=h.matrixWorldInverse;for(let g=0,v=c.length;g<v;g++){let M=c[g];if(M.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(M.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),r.identity(),s.copy(M.matrixWorld),s.premultiply(m),r.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),p++}else if(M.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Zp(o){let t=new S1(o),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function E1(o){let t=new WeakMap;function e(i,s=0){let r=t.get(i),a;return r===void 0?(a=new Zp(o),t.set(i,[a])):s>=r.length?(a=new Zp(o),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var T1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A1=`uniform sampler2D shadow_pass;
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
}`;function R1(o,t,e){let n=new ir,i=new wt,s=new wt,r=new Pe,a=new zl({depthPacking:pp}),l=new Fl,c={},h=e.maxTextureSize,u={[as]:Tn,[Tn]:as,[Ve]:Ve},d=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:T1,fragmentShader:A1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new He;p.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ku;let g=this.type;this.render=function(S,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let _=o.getRenderTarget(),b=o.getActiveCubeFace(),R=o.getActiveMipmapLevel(),L=o.state;L.setBlending(on),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=g!==Gi&&this.type===Gi,B=g===Gi&&this.type!==Gi;for(let F=0,D=S.length;F<D;F++){let K=S[F],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let J=V.getFrameExtents();if(i.multiply(J),s.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/J.x),i.x=s.x*J.x,V.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/J.y),i.y=s.y*J.y,V.mapSize.y=s.y)),V.map===null||N===!0||B===!0){let gt=this.type!==Gi?{minFilter:sn,magFilter:sn}:{};V.map!==null&&V.map.dispose(),V.map=new Xe(i.x,i.y,gt),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}o.setRenderTarget(V.map),o.clear();let ut=V.getViewportCount();for(let gt=0;gt<ut;gt++){let lt=V.getViewport(gt);r.set(s.x*lt.x,s.y*lt.y,s.x*lt.z,s.y*lt.w),L.viewport(r),V.updateMatrices(K,gt),n=V.getFrustum(),y(A,P,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===Gi&&v(V,P),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,o.setRenderTarget(_,b,R)};function v(S,A){let P=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Xe(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,o.setRenderTarget(S.mapPass),o.clear(),o.renderBufferDirect(A,null,P,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,o.setRenderTarget(S.map),o.clear(),o.renderBufferDirect(A,null,P,f,x,null)}function M(S,A,P,_){let b=null,R=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)b=R;else if(b=P.isPointLight===!0?l:a,o.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=b.uuid,N=A.uuid,B=c[L];B===void 0&&(B={},c[L]=B);let F=B[N];F===void 0&&(F=b.clone(),B[N]=F,A.addEventListener("dispose",w)),b=F}if(b.visible=A.visible,b.wireframe=A.wireframe,_===Gi?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=o.properties.get(b);L.light=P}return b}function y(S,A,P,_,b){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Gi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);let N=t.update(S),B=S.material;if(Array.isArray(B)){let F=N.groups;for(let D=0,K=F.length;D<K;D++){let V=F[D],J=B[V.materialIndex];if(J&&J.visible){let ut=M(S,J,_,b);S.onBeforeShadow(o,S,A,P,N,ut,V),o.renderBufferDirect(P,null,N,ut,S,V),S.onAfterShadow(o,S,A,P,N,ut,V)}}}else if(B.visible){let F=M(S,B,_,b);S.onBeforeShadow(o,S,A,P,N,F,null),o.renderBufferDirect(P,null,N,F,S,null),S.onAfterShadow(o,S,A,P,N,F,null)}}let L=S.children;for(let N=0,B=L.length;N<B;N++)y(L[N],A,P,_,b)}function w(S){S.target.removeEventListener("dispose",w);for(let P in c){let _=c[P],b=S.target.uuid;b in _&&(_[b].dispose(),delete _[b])}}}var C1={[Zl]:Kl,[Jl]:tc,[Ql]:ec,[co]:$l,[Kl]:Zl,[tc]:Jl,[ec]:Ql,[$l]:co};function P1(o,t){function e(){let G=!1,vt=new Pe,Mt=null,Rt=new Pe(0,0,0,0);return{setMask:function(mt){Mt!==mt&&!G&&(o.colorMask(mt,mt,mt,mt),Mt=mt)},setLocked:function(mt){G=mt},setClear:function(mt,ct,Lt,Jt,we){we===!0&&(mt*=Jt,ct*=Jt,Lt*=Jt),vt.set(mt,ct,Lt,Jt),Rt.equals(vt)===!1&&(o.clearColor(mt,ct,Lt,Jt),Rt.copy(vt))},reset:function(){G=!1,Mt=null,Rt.set(-1,0,0,0)}}}function n(){let G=!1,vt=!1,Mt=null,Rt=null,mt=null;return{setReversed:function(ct){if(vt!==ct){let Lt=t.get("EXT_clip_control");ct?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),vt=ct;let Jt=mt;mt=null,this.setClear(Jt)}},getReversed:function(){return vt},setTest:function(ct){ct?I(o.DEPTH_TEST):tt(o.DEPTH_TEST)},setMask:function(ct){Mt!==ct&&!G&&(o.depthMask(ct),Mt=ct)},setFunc:function(ct){if(vt&&(ct=C1[ct]),Rt!==ct){switch(ct){case Zl:o.depthFunc(o.NEVER);break;case Kl:o.depthFunc(o.ALWAYS);break;case Jl:o.depthFunc(o.LESS);break;case co:o.depthFunc(o.LEQUAL);break;case Ql:o.depthFunc(o.EQUAL);break;case $l:o.depthFunc(o.GEQUAL);break;case tc:o.depthFunc(o.GREATER);break;case ec:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Rt=ct}},setLocked:function(ct){G=ct},setClear:function(ct){mt!==ct&&(vt&&(ct=1-ct),o.clearDepth(ct),mt=ct)},reset:function(){G=!1,Mt=null,Rt=null,mt=null,vt=!1}}}function i(){let G=!1,vt=null,Mt=null,Rt=null,mt=null,ct=null,Lt=null,Jt=null,we=null;return{setTest:function(pe){G||(pe?I(o.STENCIL_TEST):tt(o.STENCIL_TEST))},setMask:function(pe){vt!==pe&&!G&&(o.stencilMask(pe),vt=pe)},setFunc:function(pe,$n,Ui){(Mt!==pe||Rt!==$n||mt!==Ui)&&(o.stencilFunc(pe,$n,Ui),Mt=pe,Rt=$n,mt=Ui)},setOp:function(pe,$n,Ui){(ct!==pe||Lt!==$n||Jt!==Ui)&&(o.stencilOp(pe,$n,Ui),ct=pe,Lt=$n,Jt=Ui)},setLocked:function(pe){G=pe},setClear:function(pe){we!==pe&&(o.clearStencil(pe),we=pe)},reset:function(){G=!1,vt=null,Mt=null,Rt=null,mt=null,ct=null,Lt=null,Jt=null,we=null}}}let s=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,x=!1,m=null,g=null,v=null,M=null,y=null,w=null,S=null,A=new Tt(0,0,0),P=0,_=!1,b=null,R=null,L=null,N=null,B=null,F=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,K=0,V=o.getParameter(o.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),D=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),D=K>=2);let J=null,ut={},gt=o.getParameter(o.SCISSOR_BOX),lt=o.getParameter(o.VIEWPORT),Wt=new Pe().fromArray(gt),Yt=new Pe().fromArray(lt);function Xt(G,vt,Mt,Rt){let mt=new Uint8Array(4),ct=o.createTexture();o.bindTexture(G,ct),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Lt=0;Lt<Mt;Lt++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(vt,0,o.RGBA,1,1,Rt,0,o.RGBA,o.UNSIGNED_BYTE,mt):o.texImage2D(vt+Lt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,mt);return ct}let q={};q[o.TEXTURE_2D]=Xt(o.TEXTURE_2D,o.TEXTURE_2D,1),q[o.TEXTURE_CUBE_MAP]=Xt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[o.TEXTURE_2D_ARRAY]=Xt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),q[o.TEXTURE_3D]=Xt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),I(o.DEPTH_TEST),r.setFunc(co),Vt(!1),At(Ou),I(o.CULL_FACE),re(on);function I(G){h[G]!==!0&&(o.enable(G),h[G]=!0)}function tt(G){h[G]!==!1&&(o.disable(G),h[G]=!1)}function et(G,vt){return u[G]!==vt?(o.bindFramebuffer(G,vt),u[G]=vt,G===o.DRAW_FRAMEBUFFER&&(u[o.FRAMEBUFFER]=vt),G===o.FRAMEBUFFER&&(u[o.DRAW_FRAMEBUFFER]=vt),!0):!1}function ht(G,vt){let Mt=f,Rt=!1;if(G){Mt=d.get(vt),Mt===void 0&&(Mt=[],d.set(vt,Mt));let mt=G.textures;if(Mt.length!==mt.length||Mt[0]!==o.COLOR_ATTACHMENT0){for(let ct=0,Lt=mt.length;ct<Lt;ct++)Mt[ct]=o.COLOR_ATTACHMENT0+ct;Mt.length=mt.length,Rt=!0}}else Mt[0]!==o.BACK&&(Mt[0]=o.BACK,Rt=!0);Rt&&o.drawBuffers(Mt)}function It(G){return p!==G?(o.useProgram(G),p=G,!0):!1}let ee={[si]:o.FUNC_ADD,[Kf]:o.FUNC_SUBTRACT,[Jf]:o.FUNC_REVERSE_SUBTRACT};ee[Qf]=o.MIN,ee[$f]=o.MAX;let O={[yo]:o.ZERO,[tp]:o.ONE,[ep]:o.SRC_COLOR,[vl]:o.SRC_ALPHA,[op]:o.SRC_ALPHA_SATURATE,[ha]:o.DST_COLOR,[ca]:o.DST_ALPHA,[np]:o.ONE_MINUS_SRC_COLOR,[yl]:o.ONE_MINUS_SRC_ALPHA,[sp]:o.ONE_MINUS_DST_COLOR,[ip]:o.ONE_MINUS_DST_ALPHA,[rp]:o.CONSTANT_COLOR,[ap]:o.ONE_MINUS_CONSTANT_COLOR,[lp]:o.CONSTANT_ALPHA,[cp]:o.ONE_MINUS_CONSTANT_ALPHA};function re(G,vt,Mt,Rt,mt,ct,Lt,Jt,we,pe){if(G===on){x===!0&&(tt(o.BLEND),x=!1);return}if(x===!1&&(I(o.BLEND),x=!0),G!==jl){if(G!==m||pe!==_){if((g!==si||y!==si)&&(o.blendEquation(o.FUNC_ADD),g=si,y=si),pe)switch(G){case lo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case vo:o.blendFunc(o.ONE,o.ONE);break;case Hu:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Vu:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case lo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case vo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Hu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,M=null,w=null,S=null,A.set(0,0,0),P=0,m=G,_=pe}return}mt=mt||vt,ct=ct||Mt,Lt=Lt||Rt,(vt!==g||mt!==y)&&(o.blendEquationSeparate(ee[vt],ee[mt]),g=vt,y=mt),(Mt!==v||Rt!==M||ct!==w||Lt!==S)&&(o.blendFuncSeparate(O[Mt],O[Rt],O[ct],O[Lt]),v=Mt,M=Rt,w=ct,S=Lt),(Jt.equals(A)===!1||we!==P)&&(o.blendColor(Jt.r,Jt.g,Jt.b,we),A.copy(Jt),P=we),m=G,_=!1}function kt(G,vt){G.side===Ve?tt(o.CULL_FACE):I(o.CULL_FACE);let Mt=G.side===Tn;vt&&(Mt=!Mt),Vt(Mt),G.blending===lo&&G.transparent===!1?re(on):re(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),r.setFunc(G.depthFunc),r.setTest(G.depthTest),r.setMask(G.depthWrite),s.setMask(G.colorWrite);let Rt=G.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),zt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?I(o.SAMPLE_ALPHA_TO_COVERAGE):tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(G){b!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),b=G)}function At(G){G!==jf?(I(o.CULL_FACE),G!==R&&(G===Ou?o.cullFace(o.BACK):G===Zf?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):tt(o.CULL_FACE),R=G}function fe(G){G!==L&&(D&&o.lineWidth(G),L=G)}function zt(G,vt,Mt){G?(I(o.POLYGON_OFFSET_FILL),(N!==vt||B!==Mt)&&(o.polygonOffset(vt,Mt),N=vt,B=Mt)):tt(o.POLYGON_OFFSET_FILL)}function ne(G){G?I(o.SCISSOR_TEST):tt(o.SCISSOR_TEST)}function Ue(G){G===void 0&&(G=o.TEXTURE0+F-1),J!==G&&(o.activeTexture(G),J=G)}function Ne(G,vt,Mt){Mt===void 0&&(J===null?Mt=o.TEXTURE0+F-1:Mt=J);let Rt=ut[Mt];Rt===void 0&&(Rt={type:void 0,texture:void 0},ut[Mt]=Rt),(Rt.type!==G||Rt.texture!==vt)&&(J!==Mt&&(o.activeTexture(Mt),J=Mt),o.bindTexture(G,vt||q[G]),Rt.type=G,Rt.texture=vt)}function z(){let G=ut[J];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function j(){try{o.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function at(){try{o.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{o.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function H(){try{o.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{o.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Z(){try{o.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{o.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function dt(){try{o.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function st(){try{o.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pt(G){Wt.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),Wt.copy(G))}function Nt(G){Yt.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),Yt.copy(G))}function Et(G,vt){let Mt=c.get(vt);Mt===void 0&&(Mt=new WeakMap,c.set(vt,Mt));let Rt=Mt.get(G);Rt===void 0&&(Rt=o.getUniformBlockIndex(vt,G.name),Mt.set(G,Rt))}function xt(G,vt){let Rt=c.get(vt).get(G);l.get(vt)!==Rt&&(o.uniformBlockBinding(vt,Rt,G.__bindingPointIndex),l.set(vt,Rt))}function Ht(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},J=null,ut={},u={},d=new WeakMap,f=[],p=null,x=!1,m=null,g=null,v=null,M=null,y=null,w=null,S=null,A=new Tt(0,0,0),P=0,_=!1,b=null,R=null,L=null,N=null,B=null,Wt.set(0,0,o.canvas.width,o.canvas.height),Yt.set(0,0,o.canvas.width,o.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:I,disable:tt,bindFramebuffer:et,drawBuffers:ht,useProgram:It,setBlending:re,setMaterial:kt,setFlipSided:Vt,setCullFace:At,setLineWidth:fe,setPolygonOffset:zt,setScissorTest:ne,activeTexture:Ue,bindTexture:Ne,unbindTexture:z,compressedTexImage2D:T,compressedTexImage3D:j,texImage2D:dt,texImage3D:st,updateUBOMapping:Et,uniformBlockBinding:xt,texStorage2D:Z,texStorage3D:Q,texSubImage2D:at,texSubImage3D:ft,compressedTexSubImage2D:H,compressedTexSubImage3D:nt,scissor:pt,viewport:Nt,reset:Ht}}function I1(o,t,e,n,i,s,r){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(z,T){return f?new OffscreenCanvas(z,T):Hr("canvas")}function x(z,T,j){let at=1,ft=Ne(z);if((ft.width>j||ft.height>j)&&(at=j/Math.max(ft.width,ft.height)),at<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let H=Math.floor(at*ft.width),nt=Math.floor(at*ft.height);u===void 0&&(u=p(H,nt));let Z=T?p(H,nt):u;return Z.width=H,Z.height=nt,Z.getContext("2d").drawImage(z,0,0,H,nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+H+"x"+nt+")."),Z}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),z;return z}function m(z){return z.generateMipmaps}function g(z){o.generateMipmap(z)}function v(z){return z.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?o.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function M(z,T,j,at,ft=!1){if(z!==null){if(o[z]!==void 0)return o[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let H=T;if(T===o.RED&&(j===o.FLOAT&&(H=o.R32F),j===o.HALF_FLOAT&&(H=o.R16F),j===o.UNSIGNED_BYTE&&(H=o.R8)),T===o.RED_INTEGER&&(j===o.UNSIGNED_BYTE&&(H=o.R8UI),j===o.UNSIGNED_SHORT&&(H=o.R16UI),j===o.UNSIGNED_INT&&(H=o.R32UI),j===o.BYTE&&(H=o.R8I),j===o.SHORT&&(H=o.R16I),j===o.INT&&(H=o.R32I)),T===o.RG&&(j===o.FLOAT&&(H=o.RG32F),j===o.HALF_FLOAT&&(H=o.RG16F),j===o.UNSIGNED_BYTE&&(H=o.RG8)),T===o.RG_INTEGER&&(j===o.UNSIGNED_BYTE&&(H=o.RG8UI),j===o.UNSIGNED_SHORT&&(H=o.RG16UI),j===o.UNSIGNED_INT&&(H=o.RG32UI),j===o.BYTE&&(H=o.RG8I),j===o.SHORT&&(H=o.RG16I),j===o.INT&&(H=o.RG32I)),T===o.RGB_INTEGER&&(j===o.UNSIGNED_BYTE&&(H=o.RGB8UI),j===o.UNSIGNED_SHORT&&(H=o.RGB16UI),j===o.UNSIGNED_INT&&(H=o.RGB32UI),j===o.BYTE&&(H=o.RGB8I),j===o.SHORT&&(H=o.RGB16I),j===o.INT&&(H=o.RGB32I)),T===o.RGBA_INTEGER&&(j===o.UNSIGNED_BYTE&&(H=o.RGBA8UI),j===o.UNSIGNED_SHORT&&(H=o.RGBA16UI),j===o.UNSIGNED_INT&&(H=o.RGBA32UI),j===o.BYTE&&(H=o.RGBA8I),j===o.SHORT&&(H=o.RGBA16I),j===o.INT&&(H=o.RGBA32I)),T===o.RGB&&(j===o.UNSIGNED_INT_5_9_9_9_REV&&(H=o.RGB9_E5),j===o.UNSIGNED_INT_10F_11F_11F_REV&&(H=o.R11F_G11F_B10F)),T===o.RGBA){let nt=ft?Ur:ge.getTransfer(at);j===o.FLOAT&&(H=o.RGBA32F),j===o.HALF_FLOAT&&(H=o.RGBA16F),j===o.UNSIGNED_BYTE&&(H=nt===Ee?o.SRGB8_ALPHA8:o.RGBA8),j===o.UNSIGNED_SHORT_4_4_4_4&&(H=o.RGBA4),j===o.UNSIGNED_SHORT_5_5_5_1&&(H=o.RGB5_A1)}return(H===o.R16F||H===o.R32F||H===o.RG16F||H===o.RG32F||H===o.RGBA16F||H===o.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function y(z,T){let j;return z?T===null||T===ks||T===Hs?j=o.DEPTH24_STENCIL8:T===Ni?j=o.DEPTH32F_STENCIL8:T===or&&(j=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ks||T===Hs?j=o.DEPTH_COMPONENT24:T===Ni?j=o.DEPTH_COMPONENT32F:T===or&&(j=o.DEPTH_COMPONENT16),j}function w(z,T){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==sn&&z.minFilter!==oi?Math.log2(Math.max(T.width,T.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?T.mipmaps.length:1}function S(z){let T=z.target;T.removeEventListener("dispose",S),P(T),T.isVideoTexture&&h.delete(T)}function A(z){let T=z.target;T.removeEventListener("dispose",A),b(T)}function P(z){let T=n.get(z);if(T.__webglInit===void 0)return;let j=z.source,at=d.get(j);if(at){let ft=at[T.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&_(z),Object.keys(at).length===0&&d.delete(j)}n.remove(z)}function _(z){let T=n.get(z);o.deleteTexture(T.__webglTexture);let j=z.source,at=d.get(j);delete at[T.__cacheKey],r.memory.textures--}function b(z){let T=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(T.__webglFramebuffer[at]))for(let ft=0;ft<T.__webglFramebuffer[at].length;ft++)o.deleteFramebuffer(T.__webglFramebuffer[at][ft]);else o.deleteFramebuffer(T.__webglFramebuffer[at]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[at])}else{if(Array.isArray(T.__webglFramebuffer))for(let at=0;at<T.__webglFramebuffer.length;at++)o.deleteFramebuffer(T.__webglFramebuffer[at]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let at=0;at<T.__webglColorRenderbuffer.length;at++)T.__webglColorRenderbuffer[at]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[at]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let j=z.textures;for(let at=0,ft=j.length;at<ft;at++){let H=n.get(j[at]);H.__webglTexture&&(o.deleteTexture(H.__webglTexture),r.memory.textures--),n.remove(j[at])}n.remove(z)}let R=0;function L(){R=0}function N(){let z=R;return z>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+i.maxTextures),R+=1,z}function B(z){let T=[];return T.push(z.wrapS),T.push(z.wrapT),T.push(z.wrapR||0),T.push(z.magFilter),T.push(z.minFilter),T.push(z.anisotropy),T.push(z.internalFormat),T.push(z.format),T.push(z.type),T.push(z.generateMipmaps),T.push(z.premultiplyAlpha),T.push(z.flipY),T.push(z.unpackAlignment),T.push(z.colorSpace),T.join()}function F(z,T){let j=n.get(z);if(z.isVideoTexture&&ne(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&j.__version!==z.version){let at=z.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(j,z,T);return}}else z.isExternalTexture&&(j.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(o.TEXTURE_2D,j.__webglTexture,o.TEXTURE0+T)}function D(z,T){let j=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&j.__version!==z.version){q(j,z,T);return}e.bindTexture(o.TEXTURE_2D_ARRAY,j.__webglTexture,o.TEXTURE0+T)}function K(z,T){let j=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&j.__version!==z.version){q(j,z,T);return}e.bindTexture(o.TEXTURE_3D,j.__webglTexture,o.TEXTURE0+T)}function V(z,T){let j=n.get(z);if(z.version>0&&j.__version!==z.version){I(j,z,T);return}e.bindTexture(o.TEXTURE_CUBE_MAP,j.__webglTexture,o.TEXTURE0+T)}let J={[En]:o.REPEAT,[Is]:o.CLAMP_TO_EDGE,[Ml]:o.MIRRORED_REPEAT},ut={[sn]:o.NEAREST,[dp]:o.NEAREST_MIPMAP_NEAREST,[da]:o.NEAREST_MIPMAP_LINEAR,[oi]:o.LINEAR,[uc]:o.LINEAR_MIPMAP_NEAREST,[Wi]:o.LINEAR_MIPMAP_LINEAR},gt={[gp]:o.NEVER,[wp]:o.ALWAYS,[xp]:o.LESS,[Ju]:o.LEQUAL,[vp]:o.EQUAL,[bp]:o.GEQUAL,[yp]:o.GREATER,[Mp]:o.NOTEQUAL};function lt(z,T){if(T.type===Ni&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===oi||T.magFilter===uc||T.magFilter===da||T.magFilter===Wi||T.minFilter===oi||T.minFilter===uc||T.minFilter===da||T.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(z,o.TEXTURE_WRAP_S,J[T.wrapS]),o.texParameteri(z,o.TEXTURE_WRAP_T,J[T.wrapT]),(z===o.TEXTURE_3D||z===o.TEXTURE_2D_ARRAY)&&o.texParameteri(z,o.TEXTURE_WRAP_R,J[T.wrapR]),o.texParameteri(z,o.TEXTURE_MAG_FILTER,ut[T.magFilter]),o.texParameteri(z,o.TEXTURE_MIN_FILTER,ut[T.minFilter]),T.compareFunction&&(o.texParameteri(z,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(z,o.TEXTURE_COMPARE_FUNC,gt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===sn||T.minFilter!==da&&T.minFilter!==Wi||T.type===Ni&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");o.texParameterf(z,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Wt(z,T){let j=!1;z.__webglInit===void 0&&(z.__webglInit=!0,T.addEventListener("dispose",S));let at=T.source,ft=d.get(at);ft===void 0&&(ft={},d.set(at,ft));let H=B(T);if(H!==z.__cacheKey){ft[H]===void 0&&(ft[H]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,j=!0),ft[H].usedTimes++;let nt=ft[z.__cacheKey];nt!==void 0&&(ft[z.__cacheKey].usedTimes--,nt.usedTimes===0&&_(T)),z.__cacheKey=H,z.__webglTexture=ft[H].texture}return j}function Yt(z,T,j){return Math.floor(Math.floor(z/j)/T)}function Xt(z,T,j,at){let H=z.updateRanges;if(H.length===0)e.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,j,at,T.data);else{H.sort((st,pt)=>st.start-pt.start);let nt=0;for(let st=1;st<H.length;st++){let pt=H[nt],Nt=H[st],Et=pt.start+pt.count,xt=Yt(Nt.start,T.width,4),Ht=Yt(pt.start,T.width,4);Nt.start<=Et+1&&xt===Ht&&Yt(Nt.start+Nt.count-1,T.width,4)===xt?pt.count=Math.max(pt.count,Nt.start+Nt.count-pt.start):(++nt,H[nt]=Nt)}H.length=nt+1;let Z=o.getParameter(o.UNPACK_ROW_LENGTH),Q=o.getParameter(o.UNPACK_SKIP_PIXELS),dt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let st=0,pt=H.length;st<pt;st++){let Nt=H[st],Et=Math.floor(Nt.start/4),xt=Math.ceil(Nt.count/4),Ht=Et%T.width,G=Math.floor(Et/T.width),vt=xt,Mt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,Ht),o.pixelStorei(o.UNPACK_SKIP_ROWS,G),e.texSubImage2D(o.TEXTURE_2D,0,Ht,G,vt,Mt,j,at,T.data)}z.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Z),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Q),o.pixelStorei(o.UNPACK_SKIP_ROWS,dt)}}function q(z,T,j){let at=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(at=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(at=o.TEXTURE_3D);let ft=Wt(z,T),H=T.source;e.bindTexture(at,z.__webglTexture,o.TEXTURE0+j);let nt=n.get(H);if(H.version!==nt.__version||ft===!0){e.activeTexture(o.TEXTURE0+j);let Z=ge.getPrimaries(ge.workingColorSpace),Q=T.colorSpace===us?null:ge.getPrimaries(T.colorSpace),dt=T.colorSpace===us||Z===Q?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let st=x(T.image,!1,i.maxTextureSize);st=Ue(T,st);let pt=s.convert(T.format,T.colorSpace),Nt=s.convert(T.type),Et=M(T.internalFormat,pt,Nt,T.colorSpace,T.isVideoTexture);lt(at,T);let xt,Ht=T.mipmaps,G=T.isVideoTexture!==!0,vt=nt.__version===void 0||ft===!0,Mt=H.dataReady,Rt=w(T,st);if(T.isDepthTexture)Et=y(T.format===Vs,T.type),vt&&(G?e.texStorage2D(o.TEXTURE_2D,1,Et,st.width,st.height):e.texImage2D(o.TEXTURE_2D,0,Et,st.width,st.height,0,pt,Nt,null));else if(T.isDataTexture)if(Ht.length>0){G&&vt&&e.texStorage2D(o.TEXTURE_2D,Rt,Et,Ht[0].width,Ht[0].height);for(let mt=0,ct=Ht.length;mt<ct;mt++)xt=Ht[mt],G?Mt&&e.texSubImage2D(o.TEXTURE_2D,mt,0,0,xt.width,xt.height,pt,Nt,xt.data):e.texImage2D(o.TEXTURE_2D,mt,Et,xt.width,xt.height,0,pt,Nt,xt.data);T.generateMipmaps=!1}else G?(vt&&e.texStorage2D(o.TEXTURE_2D,Rt,Et,st.width,st.height),Mt&&Xt(T,st,pt,Nt)):e.texImage2D(o.TEXTURE_2D,0,Et,st.width,st.height,0,pt,Nt,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){G&&vt&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Rt,Et,Ht[0].width,Ht[0].height,st.depth);for(let mt=0,ct=Ht.length;mt<ct;mt++)if(xt=Ht[mt],T.format!==qn)if(pt!==null)if(G){if(Mt)if(T.layerUpdates.size>0){let Lt=sd(xt.width,xt.height,T.format,T.type);for(let Jt of T.layerUpdates){let we=xt.data.subarray(Jt*Lt/xt.data.BYTES_PER_ELEMENT,(Jt+1)*Lt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,mt,0,0,Jt,xt.width,xt.height,1,pt,we)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,mt,0,0,0,xt.width,xt.height,st.depth,pt,xt.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,mt,Et,xt.width,xt.height,st.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Mt&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,mt,0,0,0,xt.width,xt.height,st.depth,pt,Nt,xt.data):e.texImage3D(o.TEXTURE_2D_ARRAY,mt,Et,xt.width,xt.height,st.depth,0,pt,Nt,xt.data)}else{G&&vt&&e.texStorage2D(o.TEXTURE_2D,Rt,Et,Ht[0].width,Ht[0].height);for(let mt=0,ct=Ht.length;mt<ct;mt++)xt=Ht[mt],T.format!==qn?pt!==null?G?Mt&&e.compressedTexSubImage2D(o.TEXTURE_2D,mt,0,0,xt.width,xt.height,pt,xt.data):e.compressedTexImage2D(o.TEXTURE_2D,mt,Et,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Mt&&e.texSubImage2D(o.TEXTURE_2D,mt,0,0,xt.width,xt.height,pt,Nt,xt.data):e.texImage2D(o.TEXTURE_2D,mt,Et,xt.width,xt.height,0,pt,Nt,xt.data)}else if(T.isDataArrayTexture)if(G){if(vt&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Rt,Et,st.width,st.height,st.depth),Mt)if(T.layerUpdates.size>0){let mt=sd(st.width,st.height,T.format,T.type);for(let ct of T.layerUpdates){let Lt=st.data.subarray(ct*mt/st.data.BYTES_PER_ELEMENT,(ct+1)*mt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,ct,st.width,st.height,1,pt,Nt,Lt)}T.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,pt,Nt,st.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,Et,st.width,st.height,st.depth,0,pt,Nt,st.data);else if(T.isData3DTexture)G?(vt&&e.texStorage3D(o.TEXTURE_3D,Rt,Et,st.width,st.height,st.depth),Mt&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,pt,Nt,st.data)):e.texImage3D(o.TEXTURE_3D,0,Et,st.width,st.height,st.depth,0,pt,Nt,st.data);else if(T.isFramebufferTexture){if(vt)if(G)e.texStorage2D(o.TEXTURE_2D,Rt,Et,st.width,st.height);else{let mt=st.width,ct=st.height;for(let Lt=0;Lt<Rt;Lt++)e.texImage2D(o.TEXTURE_2D,Lt,Et,mt,ct,0,pt,Nt,null),mt>>=1,ct>>=1}}else if(Ht.length>0){if(G&&vt){let mt=Ne(Ht[0]);e.texStorage2D(o.TEXTURE_2D,Rt,Et,mt.width,mt.height)}for(let mt=0,ct=Ht.length;mt<ct;mt++)xt=Ht[mt],G?Mt&&e.texSubImage2D(o.TEXTURE_2D,mt,0,0,pt,Nt,xt):e.texImage2D(o.TEXTURE_2D,mt,Et,pt,Nt,xt);T.generateMipmaps=!1}else if(G){if(vt){let mt=Ne(st);e.texStorage2D(o.TEXTURE_2D,Rt,Et,mt.width,mt.height)}Mt&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,pt,Nt,st)}else e.texImage2D(o.TEXTURE_2D,0,Et,pt,Nt,st);m(T)&&g(at),nt.__version=H.version,T.onUpdate&&T.onUpdate(T)}z.__version=T.version}function I(z,T,j){if(T.image.length!==6)return;let at=Wt(z,T),ft=T.source;e.bindTexture(o.TEXTURE_CUBE_MAP,z.__webglTexture,o.TEXTURE0+j);let H=n.get(ft);if(ft.version!==H.__version||at===!0){e.activeTexture(o.TEXTURE0+j);let nt=ge.getPrimaries(ge.workingColorSpace),Z=T.colorSpace===us?null:ge.getPrimaries(T.colorSpace),Q=T.colorSpace===us||nt===Z?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let dt=T.isCompressedTexture||T.image[0].isCompressedTexture,st=T.image[0]&&T.image[0].isDataTexture,pt=[];for(let ct=0;ct<6;ct++)!dt&&!st?pt[ct]=x(T.image[ct],!0,i.maxCubemapSize):pt[ct]=st?T.image[ct].image:T.image[ct],pt[ct]=Ue(T,pt[ct]);let Nt=pt[0],Et=s.convert(T.format,T.colorSpace),xt=s.convert(T.type),Ht=M(T.internalFormat,Et,xt,T.colorSpace),G=T.isVideoTexture!==!0,vt=H.__version===void 0||at===!0,Mt=ft.dataReady,Rt=w(T,Nt);lt(o.TEXTURE_CUBE_MAP,T);let mt;if(dt){G&&vt&&e.texStorage2D(o.TEXTURE_CUBE_MAP,Rt,Ht,Nt.width,Nt.height);for(let ct=0;ct<6;ct++){mt=pt[ct].mipmaps;for(let Lt=0;Lt<mt.length;Lt++){let Jt=mt[Lt];T.format!==qn?Et!==null?G?Mt&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt,0,0,Jt.width,Jt.height,Et,Jt.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt,Ht,Jt.width,Jt.height,0,Jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Mt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt,0,0,Jt.width,Jt.height,Et,xt,Jt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt,Ht,Jt.width,Jt.height,0,Et,xt,Jt.data)}}}else{if(mt=T.mipmaps,G&&vt){mt.length>0&&Rt++;let ct=Ne(pt[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,Rt,Ht,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(st){G?Mt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,pt[ct].width,pt[ct].height,Et,xt,pt[ct].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Ht,pt[ct].width,pt[ct].height,0,Et,xt,pt[ct].data);for(let Lt=0;Lt<mt.length;Lt++){let we=mt[Lt].image[ct].image;G?Mt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt+1,0,0,we.width,we.height,Et,xt,we.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt+1,Ht,we.width,we.height,0,Et,xt,we.data)}}else{G?Mt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Et,xt,pt[ct]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Ht,Et,xt,pt[ct]);for(let Lt=0;Lt<mt.length;Lt++){let Jt=mt[Lt];G?Mt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt+1,0,0,Et,xt,Jt.image[ct]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt+1,Ht,Et,xt,Jt.image[ct])}}}m(T)&&g(o.TEXTURE_CUBE_MAP),H.__version=ft.version,T.onUpdate&&T.onUpdate(T)}z.__version=T.version}function tt(z,T,j,at,ft,H){let nt=s.convert(j.format,j.colorSpace),Z=s.convert(j.type),Q=M(j.internalFormat,nt,Z,j.colorSpace),dt=n.get(T),st=n.get(j);if(st.__renderTarget=T,!dt.__hasExternalTextures){let pt=Math.max(1,T.width>>H),Nt=Math.max(1,T.height>>H);ft===o.TEXTURE_3D||ft===o.TEXTURE_2D_ARRAY?e.texImage3D(ft,H,Q,pt,Nt,T.depth,0,nt,Z,null):e.texImage2D(ft,H,Q,pt,Nt,0,nt,Z,null)}e.bindFramebuffer(o.FRAMEBUFFER,z),zt(T)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,at,ft,st.__webglTexture,0,fe(T)):(ft===o.TEXTURE_2D||ft>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,at,ft,st.__webglTexture,H),e.bindFramebuffer(o.FRAMEBUFFER,null)}function et(z,T,j){if(o.bindRenderbuffer(o.RENDERBUFFER,z),T.depthBuffer){let at=T.depthTexture,ft=at&&at.isDepthTexture?at.type:null,H=y(T.stencilBuffer,ft),nt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Z=fe(T);zt(T)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Z,H,T.width,T.height):j?o.renderbufferStorageMultisample(o.RENDERBUFFER,Z,H,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,H,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,nt,o.RENDERBUFFER,z)}else{let at=T.textures;for(let ft=0;ft<at.length;ft++){let H=at[ft],nt=s.convert(H.format,H.colorSpace),Z=s.convert(H.type),Q=M(H.internalFormat,nt,Z,H.colorSpace),dt=fe(T);j&&zt(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,dt,Q,T.width,T.height):zt(T)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,dt,Q,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Q,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function ht(z,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,z),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let at=n.get(T.depthTexture);at.__renderTarget=T,(!at.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),F(T.depthTexture,0);let ft=at.__webglTexture,H=fe(T);if(T.depthTexture.format===Qo)zt(T)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ft,0,H):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ft,0);else if(T.depthTexture.format===Vs)zt(T)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ft,0,H):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function It(z){let T=n.get(z),j=z.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==z.depthTexture){let at=z.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),at){let ft=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,at.removeEventListener("dispose",ft)};at.addEventListener("dispose",ft),T.__depthDisposeCallback=ft}T.__boundDepthTexture=at}if(z.depthTexture&&!T.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let at=z.texture.mipmaps;at&&at.length>0?ht(T.__webglFramebuffer[0],z):ht(T.__webglFramebuffer,z)}else if(j){T.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[at]),T.__webglDepthbuffer[at]===void 0)T.__webglDepthbuffer[at]=o.createRenderbuffer(),et(T.__webglDepthbuffer[at],z,!1);else{let ft=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,H=T.__webglDepthbuffer[at];o.bindRenderbuffer(o.RENDERBUFFER,H),o.framebufferRenderbuffer(o.FRAMEBUFFER,ft,o.RENDERBUFFER,H)}}else{let at=z.texture.mipmaps;if(at&&at.length>0?e.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),et(T.__webglDepthbuffer,z,!1);else{let ft=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,H=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,H),o.framebufferRenderbuffer(o.FRAMEBUFFER,ft,o.RENDERBUFFER,H)}}e.bindFramebuffer(o.FRAMEBUFFER,null)}function ee(z,T,j){let at=n.get(z);T!==void 0&&tt(at.__webglFramebuffer,z,z.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),j!==void 0&&It(z)}function O(z){let T=z.texture,j=n.get(z),at=n.get(T);z.addEventListener("dispose",A);let ft=z.textures,H=z.isWebGLCubeRenderTarget===!0,nt=ft.length>1;if(nt||(at.__webglTexture===void 0&&(at.__webglTexture=o.createTexture()),at.__version=T.version,r.memory.textures++),H){j.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer[Z]=[];for(let Q=0;Q<T.mipmaps.length;Q++)j.__webglFramebuffer[Z][Q]=o.createFramebuffer()}else j.__webglFramebuffer[Z]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer=[];for(let Z=0;Z<T.mipmaps.length;Z++)j.__webglFramebuffer[Z]=o.createFramebuffer()}else j.__webglFramebuffer=o.createFramebuffer();if(nt)for(let Z=0,Q=ft.length;Z<Q;Z++){let dt=n.get(ft[Z]);dt.__webglTexture===void 0&&(dt.__webglTexture=o.createTexture(),r.memory.textures++)}if(z.samples>0&&zt(z)===!1){j.__webglMultisampledFramebuffer=o.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Z=0;Z<ft.length;Z++){let Q=ft[Z];j.__webglColorRenderbuffer[Z]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,j.__webglColorRenderbuffer[Z]);let dt=s.convert(Q.format,Q.colorSpace),st=s.convert(Q.type),pt=M(Q.internalFormat,dt,st,Q.colorSpace,z.isXRRenderTarget===!0),Nt=fe(z);o.renderbufferStorageMultisample(o.RENDERBUFFER,Nt,pt,z.width,z.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Z,o.RENDERBUFFER,j.__webglColorRenderbuffer[Z])}o.bindRenderbuffer(o.RENDERBUFFER,null),z.depthBuffer&&(j.__webglDepthRenderbuffer=o.createRenderbuffer(),et(j.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(H){e.bindTexture(o.TEXTURE_CUBE_MAP,at.__webglTexture),lt(o.TEXTURE_CUBE_MAP,T);for(let Z=0;Z<6;Z++)if(T.mipmaps&&T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)tt(j.__webglFramebuffer[Z][Q],z,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else tt(j.__webglFramebuffer[Z],z,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);m(T)&&g(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(nt){for(let Z=0,Q=ft.length;Z<Q;Z++){let dt=ft[Z],st=n.get(dt),pt=o.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(pt=z.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(pt,st.__webglTexture),lt(pt,dt),tt(j.__webglFramebuffer,z,dt,o.COLOR_ATTACHMENT0+Z,pt,0),m(dt)&&g(pt)}e.unbindTexture()}else{let Z=o.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Z=z.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(Z,at.__webglTexture),lt(Z,T),T.mipmaps&&T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)tt(j.__webglFramebuffer[Q],z,T,o.COLOR_ATTACHMENT0,Z,Q);else tt(j.__webglFramebuffer,z,T,o.COLOR_ATTACHMENT0,Z,0);m(T)&&g(Z),e.unbindTexture()}z.depthBuffer&&It(z)}function re(z){let T=z.textures;for(let j=0,at=T.length;j<at;j++){let ft=T[j];if(m(ft)){let H=v(z),nt=n.get(ft).__webglTexture;e.bindTexture(H,nt),g(H),e.unbindTexture()}}}let kt=[],Vt=[];function At(z){if(z.samples>0){if(zt(z)===!1){let T=z.textures,j=z.width,at=z.height,ft=o.COLOR_BUFFER_BIT,H=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,nt=n.get(z),Z=T.length>1;if(Z)for(let dt=0;dt<T.length;dt++)e.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+dt,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,nt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+dt,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer);let Q=z.texture.mipmaps;Q&&Q.length>0?e.bindFramebuffer(o.DRAW_FRAMEBUFFER,nt.__webglFramebuffer[0]):e.bindFramebuffer(o.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let dt=0;dt<T.length;dt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ft|=o.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ft|=o.STENCIL_BUFFER_BIT)),Z){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,nt.__webglColorRenderbuffer[dt]);let st=n.get(T[dt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,st,0)}o.blitFramebuffer(0,0,j,at,0,0,j,at,ft,o.NEAREST),l===!0&&(kt.length=0,Vt.length=0,kt.push(o.COLOR_ATTACHMENT0+dt),z.depthBuffer&&z.resolveDepthBuffer===!1&&(kt.push(H),Vt.push(H),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Vt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Z)for(let dt=0;dt<T.length;dt++){e.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+dt,o.RENDERBUFFER,nt.__webglColorRenderbuffer[dt]);let st=n.get(T[dt]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,nt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+dt,o.TEXTURE_2D,st,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let T=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function fe(z){return Math.min(i.maxSamples,z.samples)}function zt(z){let T=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ne(z){let T=r.render.frame;h.get(z)!==T&&(h.set(z,T),z.update())}function Ue(z,T){let j=z.colorSpace,at=z.format,ft=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||j!==ho&&j!==us&&(ge.getTransfer(j)===Ee?(at!==qn||ft!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),T}function Ne(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=F,this.setTexture2DArray=D,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=ee,this.setupRenderTarget=O,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=zt}function N1(o,t){function e(n,i=us){let s,r=ge.getTransfer(i);if(n===ai)return o.UNSIGNED_BYTE;if(n===fc)return o.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return o.UNSIGNED_SHORT_5_5_5_1;if(n===Xu)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===Yu)return o.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wu)return o.BYTE;if(n===qu)return o.SHORT;if(n===or)return o.UNSIGNED_SHORT;if(n===dc)return o.INT;if(n===ks)return o.UNSIGNED_INT;if(n===Ni)return o.FLOAT;if(n===rn)return o.HALF_FLOAT;if(n===ju)return o.ALPHA;if(n===Zu)return o.RGB;if(n===qn)return o.RGBA;if(n===Qo)return o.DEPTH_COMPONENT;if(n===Vs)return o.DEPTH_STENCIL;if(n===mc)return o.RED;if(n===gc)return o.RED_INTEGER;if(n===Ku)return o.RG;if(n===xc)return o.RG_INTEGER;if(n===vc)return o.RGBA_INTEGER;if(n===fa||n===pa||n===ma||n===ga)if(r===Ee)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===fa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===fa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yc||n===Mc||n===bc||n===wc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===yc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===Sc||n===Ec)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===_c||n===Sc)return r===Ee?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ec)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Nc||n===Lc||n===Dc||n===zc||n===Fc||n===Bc||n===Uc||n===Oc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Tc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ac)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ic)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oc)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kc||n===Hc||n===Vc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===kc)return r===Ee?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gc||n===Wc||n===qc||n===Xc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Gc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Wc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:e}}var L1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D1=`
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

}`,xd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ae({vertexShader:L1,fragmentShader:D1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $(new Ie(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vd=class extends ls{constructor(t,e){super();let n=this,i=null,s=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new xd,g={},v=e.getContextAttributes(),M=null,y=null,w=[],S=[],A=new wt,P=null,_=new cn;_.viewport=new Pe;let b=new cn;b.viewport=new Pe;let R=[_,b],L=new Xl,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let I=w[q];return I===void 0&&(I=new nr,w[q]=I),I.getTargetRaySpace()},this.getControllerGrip=function(q){let I=w[q];return I===void 0&&(I=new nr,w[q]=I),I.getGripSpace()},this.getHand=function(q){let I=w[q];return I===void 0&&(I=new nr,w[q]=I),I.getHandSpace()};function F(q){let I=S.indexOf(q.inputSource);if(I===-1)return;let tt=w[I];tt!==void 0&&(tt.update(q.inputSource,q.frame,c||r),tt.dispatchEvent({type:q.type,data:q.inputSource}))}function D(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",K);for(let q=0;q<w.length;q++){let I=S[q];I!==null&&(S[q]=null,w[q].disconnect(I))}N=null,B=null,m.reset();for(let q in g)delete g[q];t.setRenderTarget(M),f=null,d=null,u=null,i=null,y=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",D),i.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,et=null,ht=null;v.depth&&(ht=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=v.stencil?Vs:Qo,et=v.stencil?Hs:ks);let It={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(It),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Xe(d.textureWidth,d.textureHeight,{format:qn,type:ai,depthTexture:new fo(d.textureWidth,d.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let tt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,tt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Xe(f.framebufferWidth,f.framebufferHeight,{format:qn,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),Xt.setContext(i),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(q){for(let I=0;I<q.removed.length;I++){let tt=q.removed[I],et=S.indexOf(tt);et>=0&&(S[et]=null,w[et].disconnect(tt))}for(let I=0;I<q.added.length;I++){let tt=q.added[I],et=S.indexOf(tt);if(et===-1){for(let It=0;It<w.length;It++)if(It>=S.length){S.push(tt),et=It;break}else if(S[It]===null){S[It]=tt,et=It;break}if(et===-1)break}let ht=w[et];ht&&ht.connect(tt)}}let V=new U,J=new U;function ut(q,I,tt){V.setFromMatrixPosition(I.matrixWorld),J.setFromMatrixPosition(tt.matrixWorld);let et=V.distanceTo(J),ht=I.projectionMatrix.elements,It=tt.projectionMatrix.elements,ee=ht[14]/(ht[10]-1),O=ht[14]/(ht[10]+1),re=(ht[9]+1)/ht[5],kt=(ht[9]-1)/ht[5],Vt=(ht[8]-1)/ht[0],At=(It[8]+1)/It[0],fe=ee*Vt,zt=ee*At,ne=et/(-Vt+At),Ue=ne*-Vt;if(I.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ue),q.translateZ(ne),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ht[10]===-1)q.projectionMatrix.copy(I.projectionMatrix),q.projectionMatrixInverse.copy(I.projectionMatrixInverse);else{let Ne=ee+ne,z=O+ne,T=fe-Ue,j=zt+(et-Ue),at=re*O/z*Ne,ft=kt*O/z*Ne;q.projectionMatrix.makePerspective(T,j,at,ft,Ne,z),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function gt(q,I){I===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(I.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let I=q.near,tt=q.far;m.texture!==null&&(m.depthNear>0&&(I=m.depthNear),m.depthFar>0&&(tt=m.depthFar)),L.near=b.near=_.near=I,L.far=b.far=_.far=tt,(N!==L.near||B!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,B=L.far),L.layers.mask=q.layers.mask|6,_.layers.mask=L.layers.mask&3,b.layers.mask=L.layers.mask&5;let et=q.parent,ht=L.cameras;gt(L,et);for(let It=0;It<ht.length;It++)gt(ht[It],et);ht.length===2?ut(L,_,b):L.projectionMatrix.copy(_.projectionMatrix),lt(q,L,et)};function lt(q,I,tt){tt===null?q.matrix.copy(I.matrixWorld):(q.matrix.copy(tt.matrixWorld),q.matrix.invert(),q.matrix.multiply(I.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(I.projectionMatrix),q.projectionMatrixInverse.copy(I.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=kr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(q){return g[q]};let Wt=null;function Yt(q,I){if(h=I.getViewerPose(c||r),p=I,h!==null){let tt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let et=!1;tt.length!==L.cameras.length&&(L.cameras.length=0,et=!0);for(let O=0;O<tt.length;O++){let re=tt[O],kt=null;if(f!==null)kt=f.getViewport(re);else{let At=u.getViewSubImage(d,re);kt=At.viewport,O===0&&(t.setRenderTargetTextures(y,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(y))}let Vt=R[O];Vt===void 0&&(Vt=new cn,Vt.layers.enable(O),Vt.viewport=new Pe,R[O]=Vt),Vt.matrix.fromArray(re.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(re.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(kt.x,kt.y,kt.width,kt.height),O===0&&(L.matrix.copy(Vt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),et===!0&&L.cameras.push(Vt)}let ht=i.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let O=u.getDepthInformation(tt[0]);O&&O.isValid&&O.texture&&m.init(O,i.renderState)}if(ht&&ht.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let O=0;O<tt.length;O++){let re=tt[O].camera;if(re){let kt=g[re];kt||(kt=new jr,g[re]=kt);let Vt=u.getCameraImage(re);kt.sourceTexture=Vt}}}}for(let tt=0;tt<w.length;tt++){let et=S[tt],ht=w[tt];et!==null&&ht!==void 0&&ht.update(et,I,c||r)}Wt&&Wt(q,I),I.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:I}),p=null}let Xt=new Kp;Xt.setAnimationLoop(Yt),this.setAnimationLoop=function(q){Wt=q},this.dispose=function(){}}},So=new un,z1=new de;function F1(o,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,td(o)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,M,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(m,g):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,So.copy(y),So.x*=-1,So.y*=-1,So.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(So.y*=-1,So.z*=-1),m.envMapRotation.value.setFromMatrix4(z1.makeRotationFromEuler(So)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function B1(o,t,e,n){let i={},s={},r=[],a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){let y=M.program;n.uniformBlockBinding(v,y)}function c(v,M){let y=i[v.id];y===void 0&&(p(v),y=h(v),i[v.id]=y,v.addEventListener("dispose",m));let w=M.program;n.updateUBOMapping(v,w);let S=t.render.frame;s[v.id]!==S&&(d(v),s[v.id]=S)}function h(v){let M=u();v.__bindingPointIndex=M;let y=o.createBuffer(),w=v.__size,S=v.usage;return o.bindBuffer(o.UNIFORM_BUFFER,y),o.bufferData(o.UNIFORM_BUFFER,w,S),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,M,y),y}function u(){for(let v=0;v<a;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let M=i[v.id],y=v.uniforms,w=v.__cache;o.bindBuffer(o.UNIFORM_BUFFER,M);for(let S=0,A=y.length;S<A;S++){let P=Array.isArray(y[S])?y[S]:[y[S]];for(let _=0,b=P.length;_<b;_++){let R=P[_];if(f(R,S,_,w)===!0){let L=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],B=0;for(let F=0;F<N.length;F++){let D=N[F],K=x(D);typeof D=="number"||typeof D=="boolean"?(R.__data[0]=D,o.bufferSubData(o.UNIFORM_BUFFER,L+B,R.__data)):D.isMatrix3?(R.__data[0]=D.elements[0],R.__data[1]=D.elements[1],R.__data[2]=D.elements[2],R.__data[3]=0,R.__data[4]=D.elements[3],R.__data[5]=D.elements[4],R.__data[6]=D.elements[5],R.__data[7]=0,R.__data[8]=D.elements[6],R.__data[9]=D.elements[7],R.__data[10]=D.elements[8],R.__data[11]=0):(D.toArray(R.__data,B),B+=K.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,L,R.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(v,M,y,w){let S=v.value,A=M+"_"+y;if(w[A]===void 0)return typeof S=="number"||typeof S=="boolean"?w[A]=S:w[A]=S.clone(),!0;{let P=w[A];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return w[A]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function p(v){let M=v.uniforms,y=0,w=16;for(let A=0,P=M.length;A<P;A++){let _=Array.isArray(M[A])?M[A]:[M[A]];for(let b=0,R=_.length;b<R;b++){let L=_[b],N=Array.isArray(L.value)?L.value:[L.value];for(let B=0,F=N.length;B<F;B++){let D=N[B],K=x(D),V=y%w,J=V%K.boundary,ut=V+J;y+=J,ut!==0&&w-ut<K.storage&&(y+=w-ut),L.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=K.storage}}}let S=y%w;return S>0&&(y+=w-S),v.__size=y,v.__cache={},this}function x(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){let M=v.target;M.removeEventListener("dispose",m);let y=r.indexOf(M.__bindingPointIndex);r.splice(y,1),o.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function g(){for(let v in i)o.deleteBuffer(i[v]);r=[],i={},s={}}return{bind:l,update:c,dispose:g}}var Kc=class{constructor(t={}){let{canvas:e=_p(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let p=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=Te;let S=0,A=0,P=null,_=-1,b=null,R=new Pe,L=new Pe,N=null,B=new Tt(0),F=0,D=e.width,K=e.height,V=1,J=null,ut=null,gt=new Pe(0,0,D,K),lt=new Pe(0,0,D,K),Wt=!1,Yt=new ir,Xt=!1,q=!1,I=new de,tt=new U,et=new Pe,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function ee(){return P===null?V:1}let O=n;function re(C,X){return e.getContext(C,X)}try{let C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),O===null){let X="webgl2";if(O=re(X,C),O===null)throw re(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let kt,Vt,At,fe,zt,ne,Ue,Ne,z,T,j,at,ft,H,nt,Z,Q,dt,st,pt,Nt,Et,xt,Ht;function G(){kt=new ey(O),kt.init(),Et=new N1(O,kt),Vt=new jv(O,kt,t,Et),At=new P1(O,kt),Vt.reversedDepthBuffer&&d&&At.buffers.depth.setReversed(!0),fe=new sy(O),zt=new x1,ne=new I1(O,kt,At,zt,Vt,Et,fe),Ue=new Kv(y),Ne=new ty(y),z=new hg(O),xt=new Xv(O,z),T=new ny(O,z,fe,xt),j=new ry(O,T,z,fe),st=new oy(O,Vt,ne),Z=new Zv(zt),at=new g1(y,Ue,Ne,kt,Vt,xt,Z),ft=new F1(y,zt),H=new y1,nt=new E1(kt),dt=new qv(y,Ue,Ne,At,j,f,l),Q=new R1(y,j,Vt),Ht=new B1(O,fe,Vt,At),pt=new Yv(O,kt,fe),Nt=new iy(O,kt,fe),fe.programs=at.programs,y.capabilities=Vt,y.extensions=kt,y.properties=zt,y.renderLists=H,y.shadowMap=Q,y.state=At,y.info=fe}G();let vt=new vd(y,O);this.xr=vt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let C=kt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=kt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(D,K,!1))},this.getSize=function(C){return C.set(D,K)},this.setSize=function(C,X,it=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=C,K=X,e.width=Math.floor(C*V),e.height=Math.floor(X*V),it===!0&&(e.style.width=C+"px",e.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(D*V,K*V).floor()},this.setDrawingBufferSize=function(C,X,it){D=C,K=X,V=it,e.width=Math.floor(C*it),e.height=Math.floor(X*it),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(gt)},this.setViewport=function(C,X,it,ot){C.isVector4?gt.set(C.x,C.y,C.z,C.w):gt.set(C,X,it,ot),At.viewport(R.copy(gt).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(lt)},this.setScissor=function(C,X,it,ot){C.isVector4?lt.set(C.x,C.y,C.z,C.w):lt.set(C,X,it,ot),At.scissor(L.copy(lt).multiplyScalar(V).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(C){At.setScissorTest(Wt=C)},this.setOpaqueSort=function(C){J=C},this.setTransparentSort=function(C){ut=C},this.getClearColor=function(C){return C.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,it=!0){let ot=0;if(C){let Y=!1;if(P!==null){let bt=P.texture.format;Y=bt===vc||bt===xc||bt===gc}if(Y){let bt=P.texture.type,Dt=bt===ai||bt===ks||bt===or||bt===Hs||bt===fc||bt===pc,Gt=dt.getClearColor(),Ut=dt.getClearAlpha(),Qt=Gt.r,ie=Gt.g,jt=Gt.b;Dt?(p[0]=Qt,p[1]=ie,p[2]=jt,p[3]=Ut,O.clearBufferuiv(O.COLOR,0,p)):(x[0]=Qt,x[1]=ie,x[2]=jt,x[3]=Ut,O.clearBufferiv(O.COLOR,0,x))}else ot|=O.COLOR_BUFFER_BIT}X&&(ot|=O.DEPTH_BUFFER_BIT),it&&(ot|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),dt.dispose(),H.dispose(),nt.dispose(),zt.dispose(),Ue.dispose(),Ne.dispose(),j.dispose(),xt.dispose(),Ht.dispose(),at.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",Ui),vt.removeEventListener("sessionend",xf),eo.stop()};function Mt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let C=fe.autoReset,X=Q.enabled,it=Q.autoUpdate,ot=Q.needsUpdate,Y=Q.type;G(),fe.autoReset=C,Q.enabled=X,Q.autoUpdate=it,Q.needsUpdate=ot,Q.type=Y}function mt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ct(C){let X=C.target;X.removeEventListener("dispose",ct),Lt(X)}function Lt(C){Jt(C),zt.remove(C)}function Jt(C){let X=zt.get(C).programs;X!==void 0&&(X.forEach(function(it){at.releaseProgram(it)}),C.isShaderMaterial&&at.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,it,ot,Y,bt){X===null&&(X=ht);let Dt=Y.isMesh&&Y.matrixWorld.determinant()<0,Gt=cm(C,X,it,ot,Y);At.setMaterial(ot,Dt);let Ut=it.index,Qt=1;if(ot.wireframe===!0){if(Ut=T.getWireframeAttribute(it),Ut===void 0)return;Qt=2}let ie=it.drawRange,jt=it.attributes.position,me=ie.start*Qt,Le=(ie.start+ie.count)*Qt;bt!==null&&(me=Math.max(me,bt.start*Qt),Le=Math.min(Le,(bt.start+bt.count)*Qt)),Ut!==null?(me=Math.max(me,0),Le=Math.min(Le,Ut.count)):jt!=null&&(me=Math.max(me,0),Le=Math.min(Le,jt.count));let $e=Le-me;if($e<0||$e===1/0)return;xt.setup(Y,ot,Gt,it,Ut);let Oe,Fe=pt;if(Ut!==null&&(Oe=z.get(Ut),Fe=Nt,Fe.setIndex(Oe)),Y.isMesh)ot.wireframe===!0?(At.setLineWidth(ot.wireframeLinewidth*ee()),Fe.setMode(O.LINES)):Fe.setMode(O.TRIANGLES);else if(Y.isLine){let Zt=ot.linewidth;Zt===void 0&&(Zt=1),At.setLineWidth(Zt*ee()),Y.isLineSegments?Fe.setMode(O.LINES):Y.isLineLoop?Fe.setMode(O.LINE_LOOP):Fe.setMode(O.LINE_STRIP)}else Y.isPoints?Fe.setMode(O.POINTS):Y.isSprite&&Fe.setMode(O.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)$o("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Fe.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))Fe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Zt=Y._multiDrawStarts,Ye=Y._multiDrawCounts,_e=Y._multiDrawCount,ti=Ut?z.get(Ut).bytesPerElement:1,Bo=zt.get(ot).currentProgram.getUniforms();for(let ei=0;ei<_e;ei++)Bo.setValue(O,"_gl_DrawID",ei),Fe.render(Zt[ei]/ti,Ye[ei])}else if(Y.isInstancedMesh)Fe.renderInstances(me,$e,Y.count);else if(it.isInstancedBufferGeometry){let Zt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Ye=Math.min(it.instanceCount,Zt);Fe.renderInstances(me,$e,Ye)}else Fe.render(me,$e)};function we(C,X,it){C.transparent===!0&&C.side===Ve&&C.forceSinglePass===!1?(C.side=Tn,C.needsUpdate=!0,Ka(C,X,it),C.side=as,C.needsUpdate=!0,Ka(C,X,it),C.side=Ve):Ka(C,X,it)}this.compile=function(C,X,it=null){it===null&&(it=C),g=nt.get(it),g.init(X),M.push(g),it.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),C!==it&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),g.setupLights();let ot=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let bt=Y.material;if(bt)if(Array.isArray(bt))for(let Dt=0;Dt<bt.length;Dt++){let Gt=bt[Dt];we(Gt,it,Y),ot.add(Gt)}else we(bt,it,Y),ot.add(bt)}),g=M.pop(),ot},this.compileAsync=function(C,X,it=null){let ot=this.compile(C,X,it);return new Promise(Y=>{function bt(){if(ot.forEach(function(Dt){zt.get(Dt).currentProgram.isReady()&&ot.delete(Dt)}),ot.size===0){Y(C);return}setTimeout(bt,10)}kt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let pe=null;function $n(C){pe&&pe(C)}function Ui(){eo.stop()}function xf(){eo.start()}let eo=new Kp;eo.setAnimationLoop($n),typeof self<"u"&&eo.setContext(self),this.setAnimationLoop=function(C){pe=C,vt.setAnimationLoop(C),C===null?eo.stop():eo.start()},vt.addEventListener("sessionstart",Ui),vt.addEventListener("sessionend",xf),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(X),X=vt.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,X,P),g=nt.get(C,M.length),g.init(X),M.push(g),I.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Yt.setFromProjectionMatrix(I,Ii,X.reversedDepth),q=this.localClippingEnabled,Xt=Z.init(this.clippingPlanes,q),m=H.get(C,v.length),m.init(),v.push(m),vt.enabled===!0&&vt.isPresenting===!0){let bt=y.xr.getDepthSensingMesh();bt!==null&&$h(bt,X,-1/0,y.sortObjects)}$h(C,X,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(J,ut),It=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,It&&dt.addToRenderList(m,C),this.info.render.frame++,Xt===!0&&Z.beginShadows();let it=g.state.shadowsArray;Q.render(it,C,X),Xt===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset();let ot=m.opaque,Y=m.transmissive;if(g.setupLights(),X.isArrayCamera){let bt=X.cameras;if(Y.length>0)for(let Dt=0,Gt=bt.length;Dt<Gt;Dt++){let Ut=bt[Dt];yf(ot,Y,C,Ut)}It&&dt.render(C);for(let Dt=0,Gt=bt.length;Dt<Gt;Dt++){let Ut=bt[Dt];vf(m,C,Ut,Ut.viewport)}}else Y.length>0&&yf(ot,Y,C,X),It&&dt.render(C),vf(m,C,X);P!==null&&A===0&&(ne.updateMultisampleRenderTarget(P),ne.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(y,C,X),xt.resetDefaultState(),_=-1,b=null,M.pop(),M.length>0?(g=M[M.length-1],Xt===!0&&Z.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function $h(C,X,it,ot){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)it=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Yt.intersectsSprite(C)){ot&&et.setFromMatrixPosition(C.matrixWorld).applyMatrix4(I);let Dt=j.update(C),Gt=C.material;Gt.visible&&m.push(C,Dt,Gt,it,et.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Yt.intersectsObject(C))){let Dt=j.update(C),Gt=C.material;if(ot&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),et.copy(C.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),et.copy(Dt.boundingSphere.center)),et.applyMatrix4(C.matrixWorld).applyMatrix4(I)),Array.isArray(Gt)){let Ut=Dt.groups;for(let Qt=0,ie=Ut.length;Qt<ie;Qt++){let jt=Ut[Qt],me=Gt[jt.materialIndex];me&&me.visible&&m.push(C,Dt,me,it,et.z,jt)}}else Gt.visible&&m.push(C,Dt,Gt,it,et.z,null)}}let bt=C.children;for(let Dt=0,Gt=bt.length;Dt<Gt;Dt++)$h(bt[Dt],X,it,ot)}function vf(C,X,it,ot){let Y=C.opaque,bt=C.transmissive,Dt=C.transparent;g.setupLightsView(it),Xt===!0&&Z.setGlobalState(y.clippingPlanes,it),ot&&At.viewport(R.copy(ot)),Y.length>0&&Za(Y,X,it),bt.length>0&&Za(bt,X,it),Dt.length>0&&Za(Dt,X,it),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function yf(C,X,it,ot){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ot.id]===void 0&&(g.state.transmissionRenderTarget[ot.id]=new Xe(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?rn:ai,minFilter:Wi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));let bt=g.state.transmissionRenderTarget[ot.id],Dt=ot.viewport||R;bt.setSize(Dt.z*y.transmissionResolutionScale,Dt.w*y.transmissionResolutionScale);let Gt=y.getRenderTarget(),Ut=y.getActiveCubeFace(),Qt=y.getActiveMipmapLevel();y.setRenderTarget(bt),y.getClearColor(B),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),It&&dt.render(it);let ie=y.toneMapping;y.toneMapping=hs;let jt=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),g.setupLightsView(ot),Xt===!0&&Z.setGlobalState(y.clippingPlanes,ot),Za(C,it,ot),ne.updateMultisampleRenderTarget(bt),ne.updateRenderTargetMipmap(bt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let me=!1;for(let Le=0,$e=X.length;Le<$e;Le++){let Oe=X[Le],Fe=Oe.object,Zt=Oe.geometry,Ye=Oe.material,_e=Oe.group;if(Ye.side===Ve&&Fe.layers.test(ot.layers)){let ti=Ye.side;Ye.side=Tn,Ye.needsUpdate=!0,Mf(Fe,it,ot,Zt,Ye,_e),Ye.side=ti,Ye.needsUpdate=!0,me=!0}}me===!0&&(ne.updateMultisampleRenderTarget(bt),ne.updateRenderTargetMipmap(bt))}y.setRenderTarget(Gt,Ut,Qt),y.setClearColor(B,F),jt!==void 0&&(ot.viewport=jt),y.toneMapping=ie}function Za(C,X,it){let ot=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,bt=C.length;Y<bt;Y++){let Dt=C[Y],Gt=Dt.object,Ut=Dt.geometry,Qt=Dt.group,ie=Dt.material;ie.allowOverride===!0&&ot!==null&&(ie=ot),Gt.layers.test(it.layers)&&Mf(Gt,X,it,Ut,ie,Qt)}}function Mf(C,X,it,ot,Y,bt){C.onBeforeRender(y,X,it,ot,Y,bt),C.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(y,X,it,ot,C,bt),Y.transparent===!0&&Y.side===Ve&&Y.forceSinglePass===!1?(Y.side=Tn,Y.needsUpdate=!0,y.renderBufferDirect(it,X,ot,Y,C,bt),Y.side=as,Y.needsUpdate=!0,y.renderBufferDirect(it,X,ot,Y,C,bt),Y.side=Ve):y.renderBufferDirect(it,X,ot,Y,C,bt),C.onAfterRender(y,X,it,ot,Y,bt)}function Ka(C,X,it){X.isScene!==!0&&(X=ht);let ot=zt.get(C),Y=g.state.lights,bt=g.state.shadowsArray,Dt=Y.state.version,Gt=at.getParameters(C,Y.state,bt,X,it),Ut=at.getProgramCacheKey(Gt),Qt=ot.programs;ot.environment=C.isMeshStandardMaterial?X.environment:null,ot.fog=X.fog,ot.envMap=(C.isMeshStandardMaterial?Ne:Ue).get(C.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Qt===void 0&&(C.addEventListener("dispose",ct),Qt=new Map,ot.programs=Qt);let ie=Qt.get(Ut);if(ie!==void 0){if(ot.currentProgram===ie&&ot.lightsStateVersion===Dt)return wf(C,Gt),ie}else Gt.uniforms=at.getUniforms(C),C.onBeforeCompile(Gt,y),ie=at.acquireProgram(Gt,Ut),Qt.set(Ut,ie),ot.uniforms=Gt.uniforms;let jt=ot.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(jt.clippingPlanes=Z.uniform),wf(C,Gt),ot.needsLights=um(C),ot.lightsStateVersion=Dt,ot.needsLights&&(jt.ambientLightColor.value=Y.state.ambient,jt.lightProbe.value=Y.state.probe,jt.directionalLights.value=Y.state.directional,jt.directionalLightShadows.value=Y.state.directionalShadow,jt.spotLights.value=Y.state.spot,jt.spotLightShadows.value=Y.state.spotShadow,jt.rectAreaLights.value=Y.state.rectArea,jt.ltc_1.value=Y.state.rectAreaLTC1,jt.ltc_2.value=Y.state.rectAreaLTC2,jt.pointLights.value=Y.state.point,jt.pointLightShadows.value=Y.state.pointShadow,jt.hemisphereLights.value=Y.state.hemi,jt.directionalShadowMap.value=Y.state.directionalShadowMap,jt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,jt.spotShadowMap.value=Y.state.spotShadowMap,jt.spotLightMatrix.value=Y.state.spotLightMatrix,jt.spotLightMap.value=Y.state.spotLightMap,jt.pointShadowMap.value=Y.state.pointShadowMap,jt.pointShadowMatrix.value=Y.state.pointShadowMatrix),ot.currentProgram=ie,ot.uniformsList=null,ie}function bf(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=lr.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function wf(C,X){let it=zt.get(C);it.outputColorSpace=X.outputColorSpace,it.batching=X.batching,it.batchingColor=X.batchingColor,it.instancing=X.instancing,it.instancingColor=X.instancingColor,it.instancingMorph=X.instancingMorph,it.skinning=X.skinning,it.morphTargets=X.morphTargets,it.morphNormals=X.morphNormals,it.morphColors=X.morphColors,it.morphTargetsCount=X.morphTargetsCount,it.numClippingPlanes=X.numClippingPlanes,it.numIntersection=X.numClipIntersection,it.vertexAlphas=X.vertexAlphas,it.vertexTangents=X.vertexTangents,it.toneMapping=X.toneMapping}function cm(C,X,it,ot,Y){X.isScene!==!0&&(X=ht),ne.resetTextureUnits();let bt=X.fog,Dt=ot.isMeshStandardMaterial?X.environment:null,Gt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ho,Ut=(ot.isMeshStandardMaterial?Ne:Ue).get(ot.envMap||Dt),Qt=ot.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,ie=!!it.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),jt=!!it.morphAttributes.position,me=!!it.morphAttributes.normal,Le=!!it.morphAttributes.color,$e=hs;ot.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&($e=y.toneMapping);let Oe=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Fe=Oe!==void 0?Oe.length:0,Zt=zt.get(ot),Ye=g.state.lights;if(Xt===!0&&(q===!0||C!==b)){let Un=C===b&&ot.id===_;Z.setState(ot,C,Un)}let _e=!1;ot.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Ye.state.version||Zt.outputColorSpace!==Gt||Y.isBatchedMesh&&Zt.batching===!1||!Y.isBatchedMesh&&Zt.batching===!0||Y.isBatchedMesh&&Zt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Zt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Zt.instancing===!1||!Y.isInstancedMesh&&Zt.instancing===!0||Y.isSkinnedMesh&&Zt.skinning===!1||!Y.isSkinnedMesh&&Zt.skinning===!0||Y.isInstancedMesh&&Zt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Zt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Zt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Zt.instancingMorph===!1&&Y.morphTexture!==null||Zt.envMap!==Ut||ot.fog===!0&&Zt.fog!==bt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==Z.numPlanes||Zt.numIntersection!==Z.numIntersection)||Zt.vertexAlphas!==Qt||Zt.vertexTangents!==ie||Zt.morphTargets!==jt||Zt.morphNormals!==me||Zt.morphColors!==Le||Zt.toneMapping!==$e||Zt.morphTargetsCount!==Fe)&&(_e=!0):(_e=!0,Zt.__version=ot.version);let ti=Zt.currentProgram;_e===!0&&(ti=Ka(ot,X,Y));let Bo=!1,ei=!1,Tr=!1,je=ti.getUniforms(),gi=Zt.uniforms;if(At.useProgram(ti.program)&&(Bo=!0,ei=!0,Tr=!0),ot.id!==_&&(_=ot.id,ei=!0),Bo||b!==C){At.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),je.setValue(O,"projectionMatrix",C.projectionMatrix),je.setValue(O,"viewMatrix",C.matrixWorldInverse);let Gn=je.map.cameraPosition;Gn!==void 0&&Gn.setValue(O,tt.setFromMatrixPosition(C.matrixWorld)),Vt.logarithmicDepthBuffer&&je.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&je.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,ei=!0,Tr=!0)}if(Y.isSkinnedMesh){je.setOptional(O,Y,"bindMatrix"),je.setOptional(O,Y,"bindMatrixInverse");let Un=Y.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),je.setValue(O,"boneTexture",Un.boneTexture,ne))}Y.isBatchedMesh&&(je.setOptional(O,Y,"batchingTexture"),je.setValue(O,"batchingTexture",Y._matricesTexture,ne),je.setOptional(O,Y,"batchingIdTexture"),je.setValue(O,"batchingIdTexture",Y._indirectTexture,ne),je.setOptional(O,Y,"batchingColorTexture"),Y._colorsTexture!==null&&je.setValue(O,"batchingColorTexture",Y._colorsTexture,ne));let xi=it.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&st.update(Y,it,ti),(ei||Zt.receiveShadow!==Y.receiveShadow)&&(Zt.receiveShadow=Y.receiveShadow,je.setValue(O,"receiveShadow",Y.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(gi.envMap.value=Ut,gi.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&X.environment!==null&&(gi.envMapIntensity.value=X.environmentIntensity),ei&&(je.setValue(O,"toneMappingExposure",y.toneMappingExposure),Zt.needsLights&&hm(gi,Tr),bt&&ot.fog===!0&&ft.refreshFogUniforms(gi,bt),ft.refreshMaterialUniforms(gi,ot,V,K,g.state.transmissionRenderTarget[C.id]),lr.upload(O,bf(Zt),gi,ne)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(lr.upload(O,bf(Zt),gi,ne),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&je.setValue(O,"center",Y.center),je.setValue(O,"modelViewMatrix",Y.modelViewMatrix),je.setValue(O,"normalMatrix",Y.normalMatrix),je.setValue(O,"modelMatrix",Y.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){let Un=ot.uniformsGroups;for(let Gn=0,tu=Un.length;Gn<tu;Gn++){let no=Un[Gn];Ht.update(no,ti),Ht.bind(no,ti)}}return ti}function hm(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function um(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,X,it){let ot=zt.get(C);ot.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),zt.get(C.texture).__webglTexture=X,zt.get(C.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:it,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){let it=zt.get(C);it.__webglFramebuffer=X,it.__useDefaultFramebuffer=X===void 0};let dm=O.createFramebuffer();this.setRenderTarget=function(C,X=0,it=0){P=C,S=X,A=it;let ot=!0,Y=null,bt=!1,Dt=!1;if(C){let Ut=zt.get(C);if(Ut.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(O.FRAMEBUFFER,null),ot=!1;else if(Ut.__webglFramebuffer===void 0)ne.setupRenderTarget(C);else if(Ut.__hasExternalTextures)ne.rebindTextures(C,zt.get(C.texture).__webglTexture,zt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let jt=C.depthTexture;if(Ut.__boundDepthTexture!==jt){if(jt!==null&&zt.has(jt)&&(C.width!==jt.image.width||C.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(C)}}let Qt=C.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Dt=!0);let ie=zt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ie[X])?Y=ie[X][it]:Y=ie[X],bt=!0):C.samples>0&&ne.useMultisampledRTT(C)===!1?Y=zt.get(C).__webglMultisampledFramebuffer:Array.isArray(ie)?Y=ie[it]:Y=ie,R.copy(C.viewport),L.copy(C.scissor),N=C.scissorTest}else R.copy(gt).multiplyScalar(V).floor(),L.copy(lt).multiplyScalar(V).floor(),N=Wt;if(it!==0&&(Y=dm),At.bindFramebuffer(O.FRAMEBUFFER,Y)&&ot&&At.drawBuffers(C,Y),At.viewport(R),At.scissor(L),At.setScissorTest(N),bt){let Ut=zt.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ut.__webglTexture,it)}else if(Dt){let Ut=X;for(let Qt=0;Qt<C.textures.length;Qt++){let ie=zt.get(C.textures[Qt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Qt,ie.__webglTexture,it,Ut)}}else if(C!==null&&it!==0){let Ut=zt.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ut.__webglTexture,it)}_=-1},this.readRenderTargetPixels=function(C,X,it,ot,Y,bt,Dt,Gt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=zt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ut=Ut[Dt]),Ut){At.bindFramebuffer(O.FRAMEBUFFER,Ut);try{let Qt=C.textures[Gt],ie=Qt.format,jt=Qt.type;if(!Vt.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-ot&&it>=0&&it<=C.height-Y&&(C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Gt),O.readPixels(X,it,ot,Y,Et.convert(ie),Et.convert(jt),bt))}finally{let Qt=P!==null?zt.get(P).__webglFramebuffer:null;At.bindFramebuffer(O.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(C,X,it,ot,Y,bt,Dt,Gt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=zt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ut=Ut[Dt]),Ut)if(X>=0&&X<=C.width-ot&&it>=0&&it<=C.height-Y){At.bindFramebuffer(O.FRAMEBUFFER,Ut);let Qt=C.textures[Gt],ie=Qt.format,jt=Qt.type;if(!Vt.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,me),O.bufferData(O.PIXEL_PACK_BUFFER,bt.byteLength,O.STREAM_READ),C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Gt),O.readPixels(X,it,ot,Y,Et.convert(ie),Et.convert(jt),0);let Le=P!==null?zt.get(P).__webglFramebuffer:null;At.bindFramebuffer(O.FRAMEBUFFER,Le);let $e=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Sp(O,$e,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,me),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,bt),O.deleteBuffer(me),O.deleteSync($e),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,it=0){let ot=Math.pow(2,-it),Y=Math.floor(C.image.width*ot),bt=Math.floor(C.image.height*ot),Dt=X!==null?X.x:0,Gt=X!==null?X.y:0;ne.setTexture2D(C,0),O.copyTexSubImage2D(O.TEXTURE_2D,it,0,0,Dt,Gt,Y,bt),At.unbindTexture()};let fm=O.createFramebuffer(),pm=O.createFramebuffer();this.copyTextureToTexture=function(C,X,it=null,ot=null,Y=0,bt=null){bt===null&&(Y!==0?($o("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=Y,Y=0):bt=0);let Dt,Gt,Ut,Qt,ie,jt,me,Le,$e,Oe=C.isCompressedTexture?C.mipmaps[bt]:C.image;if(it!==null)Dt=it.max.x-it.min.x,Gt=it.max.y-it.min.y,Ut=it.isBox3?it.max.z-it.min.z:1,Qt=it.min.x,ie=it.min.y,jt=it.isBox3?it.min.z:0;else{let xi=Math.pow(2,-Y);Dt=Math.floor(Oe.width*xi),Gt=Math.floor(Oe.height*xi),C.isDataArrayTexture?Ut=Oe.depth:C.isData3DTexture?Ut=Math.floor(Oe.depth*xi):Ut=1,Qt=0,ie=0,jt=0}ot!==null?(me=ot.x,Le=ot.y,$e=ot.z):(me=0,Le=0,$e=0);let Fe=Et.convert(X.format),Zt=Et.convert(X.type),Ye;X.isData3DTexture?(ne.setTexture3D(X,0),Ye=O.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ne.setTexture2DArray(X,0),Ye=O.TEXTURE_2D_ARRAY):(ne.setTexture2D(X,0),Ye=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,X.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,X.unpackAlignment);let _e=O.getParameter(O.UNPACK_ROW_LENGTH),ti=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Bo=O.getParameter(O.UNPACK_SKIP_PIXELS),ei=O.getParameter(O.UNPACK_SKIP_ROWS),Tr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Oe.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Oe.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Qt),O.pixelStorei(O.UNPACK_SKIP_ROWS,ie),O.pixelStorei(O.UNPACK_SKIP_IMAGES,jt);let je=C.isDataArrayTexture||C.isData3DTexture,gi=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){let xi=zt.get(C),Un=zt.get(X),Gn=zt.get(xi.__renderTarget),tu=zt.get(Un.__renderTarget);At.bindFramebuffer(O.READ_FRAMEBUFFER,Gn.__webglFramebuffer),At.bindFramebuffer(O.DRAW_FRAMEBUFFER,tu.__webglFramebuffer);for(let no=0;no<Ut;no++)je&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,zt.get(C).__webglTexture,Y,jt+no),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,zt.get(X).__webglTexture,bt,$e+no)),O.blitFramebuffer(Qt,ie,Dt,Gt,me,Le,Dt,Gt,O.DEPTH_BUFFER_BIT,O.NEAREST);At.bindFramebuffer(O.READ_FRAMEBUFFER,null),At.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Y!==0||C.isRenderTargetTexture||zt.has(C)){let xi=zt.get(C),Un=zt.get(X);At.bindFramebuffer(O.READ_FRAMEBUFFER,fm),At.bindFramebuffer(O.DRAW_FRAMEBUFFER,pm);for(let Gn=0;Gn<Ut;Gn++)je?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xi.__webglTexture,Y,jt+Gn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xi.__webglTexture,Y),gi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Un.__webglTexture,bt,$e+Gn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Un.__webglTexture,bt),Y!==0?O.blitFramebuffer(Qt,ie,Dt,Gt,me,Le,Dt,Gt,O.COLOR_BUFFER_BIT,O.NEAREST):gi?O.copyTexSubImage3D(Ye,bt,me,Le,$e+Gn,Qt,ie,Dt,Gt):O.copyTexSubImage2D(Ye,bt,me,Le,Qt,ie,Dt,Gt);At.bindFramebuffer(O.READ_FRAMEBUFFER,null),At.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else gi?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(Ye,bt,me,Le,$e,Dt,Gt,Ut,Fe,Zt,Oe.data):X.isCompressedArrayTexture?O.compressedTexSubImage3D(Ye,bt,me,Le,$e,Dt,Gt,Ut,Fe,Oe.data):O.texSubImage3D(Ye,bt,me,Le,$e,Dt,Gt,Ut,Fe,Zt,Oe):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,bt,me,Le,Dt,Gt,Fe,Zt,Oe.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,bt,me,Le,Oe.width,Oe.height,Fe,Oe.data):O.texSubImage2D(O.TEXTURE_2D,bt,me,Le,Dt,Gt,Fe,Zt,Oe);O.pixelStorei(O.UNPACK_ROW_LENGTH,_e),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ti),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Bo),O.pixelStorei(O.UNPACK_SKIP_ROWS,ei),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Tr),bt===0&&X.generateMipmaps&&O.generateMipmap(Ye),At.unbindTexture()},this.initRenderTarget=function(C){zt.get(C).__webglFramebuffer===void 0&&ne.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ne.setTextureCube(C,0):C.isData3DTexture?ne.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ne.setTexture2DArray(C,0):ne.setTexture2D(C,0),At.unbindTexture()},this.resetState=function(){S=0,A=0,P=null,At.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var Ws=class o{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new E);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new E);let n=this.elements,i=t.x,s=t.y,r=t.z;return e.x=n[0]*i+n[1]*s+n[2]*r,e.y=n[3]*i+n[4]*s+n[5]*r,e.z=n[6]*i+n[7]*s+n[8]*r,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new o);let n=this.elements,i=t.elements,s=e.elements,r=n[0],a=n[1],l=n[2],c=n[3],h=n[4],u=n[5],d=n[6],f=n[7],p=n[8],x=i[0],m=i[1],g=i[2],v=i[3],M=i[4],y=i[5],w=i[6],S=i[7],A=i[8];return s[0]=r*x+a*v+l*w,s[1]=r*m+a*M+l*S,s[2]=r*g+a*y+l*A,s[3]=c*x+h*v+u*w,s[4]=c*m+h*M+u*S,s[5]=c*g+h*y+u*A,s[6]=d*x+f*v+p*w,s[7]=d*m+f*M+p*S,s[8]=d*g+f*y+p*A,e}scale(t,e){e===void 0&&(e=new o);let n=this.elements,i=e.elements;for(let s=0;s!==3;s++)i[3*s+0]=t.x*n[3*s+0],i[3*s+1]=t.y*n[3*s+1],i[3*s+2]=t.z*n[3*s+2];return e}solve(t,e){e===void 0&&(e=new E);let n=3,i=4,s=[],r,a;for(r=0;r<n*i;r++)s.push(0);for(r=0;r<3;r++)for(a=0;a<3;a++)s[r+i*a]=this.elements[r+3*a];s[3]=t.x,s[7]=t.y,s[11]=t.z;let l=3,c=l,h,u=4,d;do{if(r=c-l,s[r+i*r]===0){for(a=r+1;a<c;a++)if(s[r+i*a]!==0){h=u;do d=u-h,s[d+i*r]+=s[d+i*a];while(--h);break}}if(s[r+i*r]!==0)for(a=r+1;a<c;a++){let f=s[r+i*a]/s[r+i*r];h=u;do d=u-h,s[d+i*a]=d<=r?0:s[d+i*a]-s[d+i*r]*f;while(--h)}}while(--l);if(e.z=s[2*i+3]/s[2*i+2],e.y=(s[1*i+3]-s[1*i+2]*e.z)/s[1*i+1],e.x=(s[0*i+3]-s[0*i+2]*e.z-s[0*i+1]*e.y)/s[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new o);let e=3,n=6,i=U1,s,r;for(s=0;s<3;s++)for(r=0;r<3;r++)i[s+n*r]=this.elements[s+3*r];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3,l=a,c,h=n,u;do{if(s=l-a,i[s+n*s]===0){for(r=s+1;r<l;r++)if(i[s+n*r]!==0){c=h;do u=h-c,i[u+n*s]+=i[u+n*r];while(--c);break}}if(i[s+n*s]!==0)for(r=s+1;r<l;r++){let d=i[s+n*r]/i[s+n*s];c=h;do u=h-c,i[u+n*r]=u<=s?0:i[u+n*r]-i[u+n*s]*d;while(--c)}}while(--a);s=2;do{r=s-1;do{let d=i[s+n*r]/i[s+n*s];c=n;do u=n-c,i[u+n*r]=i[u+n*r]-i[u+n*s]*d;while(--c)}while(r--)}while(--s);s=2;do{let d=1/i[s+n*s];c=n;do u=n-c,i[u+n*s]=i[u+n*s]*d;while(--c)}while(s--);s=2;do{r=2;do{if(u=i[e+r+n*s],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,r,u)}while(r--)}while(s--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,s=t.w,r=e+e,a=n+n,l=i+i,c=e*r,h=e*a,u=e*l,d=n*a,f=n*l,p=i*l,x=s*r,m=s*a,g=s*l,v=this.elements;return v[0]=1-(d+p),v[1]=h-g,v[2]=u+m,v[3]=h+g,v[4]=1-(c+p),v[5]=f-x,v[6]=u-m,v[7]=f+x,v[8]=1-(c+d),this}transpose(t){t===void 0&&(t=new o);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},U1=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],E=class o{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new o);let n=t.x,i=t.y,s=t.z,r=this.x,a=this.y,l=this.z;return e.x=a*s-l*i,e.y=l*n-r*s,e.z=r*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new o(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new o(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new Ws([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new o);let e=this.x,n=this.y,i=this.z,s=Math.sqrt(e*e+n*n+i*i);return s>0?(s=1/s,t.x=e*s,t.y=n*s,t.z=i*s):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z;return Math.sqrt((s-e)*(s-e)+(r-n)*(r-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z;return(s-e)*(s-e)+(r-n)*(r-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new o);let n=this.x,i=this.y,s=this.z;return e.x=t*n,e.y=t*i,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new o),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new o),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new o),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=O1,s=1/n;i.set(this.x*s,this.y*s,this.z*s);let r=k1;Math.abs(i.x)<.9?(r.set(1,0,0),i.cross(r,t)):(r.set(0,1,0),i.cross(r,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,s=this.y,r=this.z;n.x=i+(t.x-i)*e,n.y=s+(t.y-s)*e,n.z=r+(t.z-r)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(e0),e0.almostEquals(t,e)}clone(){return new o(this.x,this.y,this.z)}};E.ZERO=new E(0,0,0);E.UNIT_X=new E(1,0,0);E.UNIT_Y=new E(0,1,0);E.UNIT_Z=new E(0,0,1);var O1=new E,k1=new E,e0=new E,li=class o{constructor(t){t===void 0&&(t={}),this.lowerBound=new E,this.upperBound=new E,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let s=this.lowerBound,r=this.upperBound,a=n;s.copy(t[0]),a&&a.vmult(s,s),r.copy(s);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,n0),c=n0),c.x>r.x&&(r.x=c.x),c.x<s.x&&(s.x=c.x),c.y>r.y&&(r.y=c.y),c.y<s.y&&(s.y=c.y),c.z>r.z&&(r.z=c.z),c.z<s.z&&(s.z=c.z)}return e&&(e.vadd(s,s),e.vadd(r,r)),i&&(s.x-=i,s.y-=i,s.z-=i,r.x+=i,r.y+=i,r.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new o().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound,r=i.x<=n.x&&n.x<=s.x||e.x<=s.x&&s.x<=n.x,a=i.y<=n.y&&n.y<=s.y||e.y<=s.y&&s.y<=n.y,l=i.z<=n.z&&n.z<=s.z||e.z<=s.z&&s.z<=n.z;return r&&a&&l}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound;return e.x<=i.x&&n.x>=s.x&&e.y<=i.y&&n.y>=s.y&&e.z<=i.z&&n.z>=s.z}getCorners(t,e,n,i,s,r,a,l){let c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),s.set(h.x,c.y,h.z),r.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){let n=i0,i=n[0],s=n[1],r=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(i,s,r,a,l,c,h,u);for(let d=0;d!==8;d++){let f=n[d];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=i0,i=n[0],s=n[1],r=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(i,s,r,a,l,c,h,u);for(let d=0;d!==8;d++){let f=n[d];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,s=1/e.y,r=1/e.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*s,h=(this.upperBound.y-n.y)*s,u=(this.lowerBound.z-n.z)*r,d=(this.upperBound.z-n.z)*r,f=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(u,d)),p=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(u,d));return!(p<0||f>p)}},n0=new E,i0=[new E,new E,new E,new E,new E,new E,new E,new E],ih=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:s}=e;if(s>i){let r=s;s=i,i=r}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},sh=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,t)}return this}},On=class o{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new E),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=H1,i=V1;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new o);let n=this.x,i=this.y,s=this.z,r=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+r*a+i*c-s*l,e.y=i*h+r*l+s*a-n*c,e.z=s*h+r*c+n*l-i*a,e.w=r*h-n*a-i*l-s*c,e}inverse(t){t===void 0&&(t=new o);let e=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(t);let r=1/(e*e+n*n+i*i+s*s);return t.x*=r,t.y*=r,t.z*=r,t.w*=r,t}conjugate(t){return t===void 0&&(t=new o),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new E);let n=t.x,i=t.y,s=t.z,r=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*s-l*i,u=c*i+l*n-r*s,d=c*s+r*i-a*n,f=-r*n-a*i-l*s;return e.x=h*c+f*-r+u*-l-d*-a,e.y=u*c+f*-a+d*-r-h*-l,e.z=d*c+f*-l+h*-a-u*-r,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,s,r=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":let h=r*a+l*c;if(h>.499&&(n=2*Math.atan2(r,c),i=Math.PI/2,s=0),h<-.499&&(n=-2*Math.atan2(r,c),i=-Math.PI/2,s=0),n===void 0){let u=r*r,d=a*a,f=l*l;n=Math.atan2(2*a*c-2*r*l,1-2*d-2*f),i=Math.asin(2*h),s=Math.atan2(2*r*c-2*a*l,1-2*u-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=s}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let s=Math.cos(t/2),r=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*r*a+s*c*h,this.y=s*c*a-l*r*h,this.z=s*r*h+l*c*a,this.w=s*r*a-l*c*h):i==="YXZ"?(this.x=l*r*a+s*c*h,this.y=s*c*a-l*r*h,this.z=s*r*h-l*c*a,this.w=s*r*a+l*c*h):i==="ZXY"?(this.x=l*r*a-s*c*h,this.y=s*c*a+l*r*h,this.z=s*r*h+l*c*a,this.w=s*r*a-l*c*h):i==="ZYX"?(this.x=l*r*a-s*c*h,this.y=s*c*a+l*r*h,this.z=s*r*h-l*c*a,this.w=s*r*a+l*c*h):i==="YZX"?(this.x=l*r*a+s*c*h,this.y=s*c*a+l*r*h,this.z=s*r*h-l*c*a,this.w=s*r*a-l*c*h):i==="XZY"&&(this.x=l*r*a-s*c*h,this.y=s*c*a-l*r*h,this.z=s*r*h+l*c*a,this.w=s*r*a+l*c*h),this}clone(){return new o(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new o);let i=this.x,s=this.y,r=this.z,a=this.w,l=t.x,c=t.y,h=t.z,u=t.w,d,f,p,x,m;return f=i*l+s*c+r*h+a*u,f<0&&(f=-f,l=-l,c=-c,h=-h,u=-u),1-f>1e-6?(d=Math.acos(f),p=Math.sin(d),x=Math.sin((1-e)*d)/p,m=Math.sin(e*d)/p):(x=1-e,m=e),n.x=x*i+m*l,n.y=x*s+m*c,n.z=x*r+m*h,n.w=x*a+m*u,n}integrate(t,e,n,i){i===void 0&&(i=new o);let s=t.x*n.x,r=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,h=this.z,u=this.w,d=e*.5;return i.x+=d*(s*u+r*h-a*c),i.y+=d*(r*u+a*l-s*h),i.z+=d*(a*u+s*c-r*l),i.w+=d*(-s*l-r*c-a*h),i}},H1=new E,V1=new E,G1={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Bt=class o{constructor(t){t===void 0&&(t={}),this.id=o.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Bt.idCounter=0;Bt.types=G1;var Re=class o{constructor(t){t===void 0&&(t={}),this.position=new E,this.quaternion=new On,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return o.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return o.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new E),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new E),n.vsub(t,i),e.conjugate(s0),s0.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new E),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new E),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new E),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},s0=new On,oh=class o extends Bt{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:r}=t;super({type:Bt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),r?this.boundingSphereRadius=r:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new E;for(let s=0;s!==t.length;s++){let r=t[s],a=r.length;for(let l=0;l!==a;l++){let c=(l+1)%a;e[r[l]].vsub(e[r[c]],i),i.normalize();let h=!1;for(let u=0;u!==n.length;u++)if(n[u].almostEquals(i)||n[u].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new E;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],s=this.vertices[n[1]],r=this.vertices[n[2]];o.computeNormal(i,s,r,e)}static computeNormal(t,e,n,i){let s=new E,r=new E;e.vsub(t,r),n.vsub(e,s),s.cross(r,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,s,r,a,l,c){let h=new E,u=-1,d=-Number.MAX_VALUE;for(let p=0;p<n.faces.length;p++){h.copy(n.faceNormals[p]),s.vmult(h,h);let x=h.dot(r);x>d&&(d=x,u=p)}let f=[];for(let p=0;p<n.faces[u].length;p++){let x=n.vertices[n.faces[u][p]],m=new E;m.copy(x),s.vmult(m,m),i.vadd(m,m),f.push(m)}u>=0&&this.clipFaceAgainstHull(r,t,e,f,a,l,c)}findSeparatingAxis(t,e,n,i,s,r,a,l){let c=new E,h=new E,u=new E,d=new E,f=new E,p=new E,x=Number.MAX_VALUE,m=this;if(m.uniqueAxes)for(let g=0;g!==m.uniqueAxes.length;g++){n.vmult(m.uniqueAxes[g],c);let v=m.testSepAxis(c,t,e,n,i,s);if(v===!1)return!1;v<x&&(x=v,r.copy(c))}else{let g=a?a.length:m.faces.length;for(let v=0;v<g;v++){let M=a?a[v]:v;c.copy(m.faceNormals[M]),n.vmult(c,c);let y=m.testSepAxis(c,t,e,n,i,s);if(y===!1)return!1;y<x&&(x=y,r.copy(c))}}if(t.uniqueAxes)for(let g=0;g!==t.uniqueAxes.length;g++){s.vmult(t.uniqueAxes[g],h);let v=m.testSepAxis(h,t,e,n,i,s);if(v===!1)return!1;v<x&&(x=v,r.copy(h))}else{let g=l?l.length:t.faces.length;for(let v=0;v<g;v++){let M=l?l[v]:v;h.copy(t.faceNormals[M]),s.vmult(h,h);let y=m.testSepAxis(h,t,e,n,i,s);if(y===!1)return!1;y<x&&(x=y,r.copy(h))}}for(let g=0;g!==m.uniqueEdges.length;g++){n.vmult(m.uniqueEdges[g],d);for(let v=0;v!==t.uniqueEdges.length;v++)if(s.vmult(t.uniqueEdges[v],f),d.cross(f,p),!p.almostZero()){p.normalize();let M=m.testSepAxis(p,t,e,n,i,s);if(M===!1)return!1;M<x&&(x=M,r.copy(p))}}return i.vsub(e,u),u.dot(r)>0&&r.negate(r),!0}testSepAxis(t,e,n,i,s,r){let a=this;o.project(a,t,n,i,Md),o.project(e,t,s,r,bd);let l=Md[0],c=Md[1],h=bd[0],u=bd[1];if(l<u||h<c)return!1;let d=l-u,f=h-c;return d<f?d:f}calculateLocalInertia(t,e){let n=new E,i=new E;this.computeLocalAABB(i,n);let s=n.x-i.x,r=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*r*2*r+2*a*2*a),e.y=1/12*t*(2*s*2*s+2*a*2*a),e.z=1/12*t*(2*r*2*r+2*s*2*s)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,s,r,a){let l=new E,c=new E,h=new E,u=new E,d=new E,f=new E,p=new E,x=new E,m=this,g=[],v=i,M=g,y=-1,w=Number.MAX_VALUE;for(let b=0;b<m.faces.length;b++){l.copy(m.faceNormals[b]),n.vmult(l,l);let R=l.dot(t);R<w&&(w=R,y=b)}if(y<0)return;let S=m.faces[y];S.connectedFaces=[];for(let b=0;b<m.faces.length;b++)for(let R=0;R<m.faces[b].length;R++)S.indexOf(m.faces[b][R])!==-1&&b!==y&&S.connectedFaces.indexOf(b)===-1&&S.connectedFaces.push(b);let A=S.length;for(let b=0;b<A;b++){let R=m.vertices[S[b]],L=m.vertices[S[(b+1)%A]];R.vsub(L,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),u.copy(this.faceNormals[y]),n.vmult(u,u),e.vadd(u,u),h.cross(u,d),d.negate(d),f.copy(R),n.vmult(f,f),e.vadd(f,f);let N=S.connectedFaces[b];p.copy(this.faceNormals[N]);let B=this.getPlaneConstantOfFace(N);x.copy(p),n.vmult(x,x);let F=B-x.dot(e);for(this.clipFaceAgainstPlane(v,M,x,F);v.length;)v.shift();for(;M.length;)v.push(M.shift())}p.copy(this.faceNormals[y]);let P=this.getPlaneConstantOfFace(y);x.copy(p),n.vmult(x,x);let _=P-x.dot(e);for(let b=0;b<v.length;b++){let R=x.dot(v[b])+_;if(R<=s&&(console.log(`clamped: depth=${R} to minDist=${s}`),R=s),R<=r){let L=v[b];if(R<=1e-6){let N={point:L,normal:x,depth:R};a.push(N)}}}}clipFaceAgainstPlane(t,e,n,i){let s,r,a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];s=n.dot(l)+i;for(let h=0;h<a;h++){if(c=t[h],r=n.dot(c)+i,s<0)if(r<0){let u=new E;u.copy(c),e.push(u)}else{let u=new E;l.lerp(c,s/(s-r),u),e.push(u)}else if(r<0){let u=new E;l.lerp(c,s/(s-r),u),e.push(u),e.push(c)}l=c,s=r}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new E);let n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(n[s],i[s]),t.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let s=n[i];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new E);let n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let s=this.vertices,r,a,l,c,h,u,d=new E;for(let f=0;f<s.length;f++){d.copy(s[f]),e.vmult(d,d),t.vadd(d,d);let p=d;(r===void 0||p.x<r)&&(r=p.x),(c===void 0||p.x>c)&&(c=p.x),(a===void 0||p.y<a)&&(a=p.y),(h===void 0||p.y>h)&&(h=p.y),(l===void 0||p.z<l)&&(l=p.z),(u===void 0||p.z>u)&&(u=p.z)}n.set(r,a,l),i.set(c,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new E);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let s=0;s<n;s++){let r=i[s];e.vmult(r,r)}for(let s=0;s<this.faceNormals.length;s++){let r=this.faceNormals[s];e.vmult(r,r)}}if(t)for(let s=0;s<n;s++){let r=i[s];r.vadd(t,r)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,s=null,r=new E;this.getAveragePointLocal(r);for(let a=0;a<this.faces.length;a++){let l=i[a],c=e[n[a][0]],h=new E;t.vsub(c,h);let u=l.dot(h),d=new E;r.vsub(c,d);let f=l.dot(d);if(u<0&&f>0||u>0&&f<0)return!1}return s?1:-1}static project(t,e,n,i,s){let r=t.vertices.length,a=q1,l=0,c=0,h=X1,u=t.vertices;h.setZero(),Re.vectorToLocalFrame(n,i,e,a),Re.pointToLocalFrame(n,i,h,h);let d=h.dot(a);c=l=u[0].dot(a);for(let f=1;f<r;f++){let p=u[f].dot(a);p>l&&(l=p),p<c&&(c=p)}if(c-=d,l-=d,c>l){let f=c;c=l,l=f}s[0]=l,s[1]=c}},Md=[],bd=[],W1=new E,q1=new E,X1=new E,an=class o extends Bt{constructor(t){super({type:Bt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=E,s=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],r=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new oh({vertices:s,faces:r,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new E),o.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let s=0;s!==n.length;s++)e.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let r=0;r<s.length;r++)Gs.set(s[r][0],s[r][1],s[r][2]),e.vmult(Gs,Gs),t.vadd(Gs,Gs),n(Gs.x,Gs.y,Gs.z)}calculateWorldAABB(t,e,n,i){let s=this.halfExtents;Xi[0].set(s.x,s.y,s.z),Xi[1].set(-s.x,s.y,s.z),Xi[2].set(-s.x,-s.y,s.z),Xi[3].set(-s.x,-s.y,-s.z),Xi[4].set(s.x,-s.y,-s.z),Xi[5].set(s.x,s.y,-s.z),Xi[6].set(-s.x,s.y,-s.z),Xi[7].set(s.x,-s.y,s.z);let r=Xi[0];e.vmult(r,r),t.vadd(r,r),i.copy(r),n.copy(r);for(let a=1;a<8;a++){let l=Xi[a];e.vmult(l,l),t.vadd(l,l);let c=l.x,h=l.y,u=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),u>i.z&&(i.z=u),c<n.x&&(n.x=c),h<n.y&&(n.y=h),u<n.z&&(n.z=u)}}},Gs=new E,Xi=[new E,new E,new E,new E,new E,new E,new E,new E],zd={DYNAMIC:1,STATIC:2,KINEMATIC:4},Fd={AWAKE:0,SLEEPY:1,SLEEPING:2},qt=class o extends sh{constructor(t){t===void 0&&(t={}),super(),this.id=o.idCounter++,this.index=-1,this.world=null,this.vlambda=new E,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new E,this.previousPosition=new E,this.interpolatedPosition=new E,this.initPosition=new E,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new E,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new E,this.force=new E;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?o.STATIC:o.DYNAMIC,typeof t.type==typeof o.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=o.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new E,this.quaternion=new On,this.initQuaternion=new On,this.previousQuaternion=new On,this.interpolatedQuaternion=new On,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new E,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new E,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new E,this.invInertia=new E,this.invInertiaWorld=new Ws,this.invMassSolve=0,this.invInertiaSolve=new E,this.invInertiaWorldSolve=new Ws,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new E(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new E(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new li,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new E,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=o.AWAKE,this.wakeUpAfterNarrowphase=!1,t===o.SLEEPING&&this.dispatchEvent(o.wakeupEvent)}sleep(){this.sleepState=o.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===o.AWAKE&&n<i?(this.sleepState=o.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(o.sleepyEvent)):e===o.SLEEPY&&n>i?this.wakeUp():e===o.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(o.sleepEvent))}}updateSolveMassProperties(){this.sleepState===o.SLEEPING||this.type===o.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new E),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new E),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new E),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new E),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new E,s=new On;return e&&i.copy(e),n&&s.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let s=0;s!==n;s++){let r=t[s];r.updateBoundingSphereRadius();let a=e[s].length(),l=r.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,s=Y1,r=j1,a=this.quaternion,l=this.aabb,c=Z1;for(let h=0;h!==i;h++){let u=t[h];a.vmult(e[h],s),s.vadd(this.position,s),a.mult(n[h],r),u.calculateWorldAABB(s,r,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=K1,i=J1;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new E),this.type!==o.DYNAMIC)return;this.sleepState===o.SLEEPING&&this.wakeUp();let n=$1;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new E),this.type!==o.DYNAMIC)return;let n=tM,i=eM;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===o.DYNAMIC&&(this.sleepState===o.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new E),this.type!==o.DYNAMIC)return;this.sleepState===o.SLEEPING&&this.wakeUp();let n=e,i=nM;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let s=iM;n.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new E),this.type!==o.DYNAMIC)return;let n=sM,i=oM;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=rM;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),an.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new E;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===o.DYNAMIC||this.type===o.KINEMATIC)||this.sleepState===o.SLEEPING)return;let i=this.velocity,s=this.angularVelocity,r=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,u=this.invInertiaWorld,d=this.linearFactor,f=h*t;i.x+=a.x*f*d.x,i.y+=a.y*f*d.y,i.z+=a.z*f*d.z;let p=u.elements,x=this.angularFactor,m=l.x*x.x,g=l.y*x.y,v=l.z*x.z;s.x+=t*(p[0]*m+p[1]*g+p[2]*v),s.y+=t*(p[3]*m+p[4]*g+p[5]*v),s.z+=t*(p[6]*m+p[7]*g+p[8]*v),r.x+=i.x*t,r.y+=i.y*t,r.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};qt.idCounter=0;qt.COLLIDE_EVENT_NAME="collide";qt.DYNAMIC=zd.DYNAMIC;qt.STATIC=zd.STATIC;qt.KINEMATIC=zd.KINEMATIC;qt.AWAKE=Fd.AWAKE;qt.SLEEPY=Fd.SLEEPY;qt.SLEEPING=Fd.SLEEPING;qt.wakeupEvent={type:"wakeup"};qt.sleepyEvent={type:"sleepy"};qt.sleepEvent={type:"sleep"};var Y1=new E,j1=new On,Z1=new li,K1=new Ws,J1=new Ws,Q1=new Ws,$1=new E,tM=new E,eM=new E,nM=new E,iM=new E,sM=new E,oM=new E,rM=new E,rh=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&qt.STATIC)!==0||t.sleepState===qt.SLEEPING)&&((e.type&qt.STATIC)!==0||e.sleepState===qt.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let s=aM;e.position.vsub(t.position,s);let r=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<r&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=lM,i=cM,s=hM,r=t.length;for(let a=0;a!==r;a++)i[a]=t[a],s[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==r;a++){let l=i[a].id,c=s[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(s[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new E;t.position.vsub(e.position,n);let i=t.shapes[0],s=e.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},aM=new E;new E;new On;new E;var lM={keys:[]},cM=[],hM=[];new E;var qE=new E;new E;var Td=class extends rh{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,s=i.length,r,a;for(let l=0;l!==s;l++)for(let c=0;c!==l;c++)r=i[l],a=i[c],this.needBroadphaseCollision(r,a)&&this.intersectionTest(r,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let s=t.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&n.push(s)}return n}},xs=class{constructor(){this.rayFromWorld=new E,this.rayToWorld=new E,this.hitNormalWorld=new E,this.hitPointWorld=new E,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,s,r,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=r,this.distance=a}},g0,x0,v0,y0,M0,b0,w0,Bd={CLOSEST:1,ANY:2,ALL:4};g0=Bt.types.SPHERE;x0=Bt.types.PLANE;v0=Bt.types.BOX;y0=Bt.types.CYLINDER;M0=Bt.types.CONVEXPOLYHEDRON;b0=Bt.types.HEIGHTFIELD;w0=Bt.types.TRIMESH;var wi=class o{get[g0](){return this._intersectSphere}get[x0](){return this._intersectPlane}get[v0](){return this._intersectBox}get[y0](){return this._intersectConvex}get[M0](){return this._intersectConvex}get[b0](){return this._intersectHeightfield}get[w0](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new E),e===void 0&&(e=new E),this.from=t.clone(),this.to=e.clone(),this.direction=new E,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=o.ANY,this.result=new xs,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||o.ANY,this.result=e.result||new xs,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(o0),wd.length=0,t.broadphase.aabbQuery(t,o0,wd),this.intersectBodies(wd),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=uM,s=dM;for(let r=0,a=t.shapes.length;r<a;r++){let l=t.shapes[r];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[r],s),t.quaternion.vmult(t.shapeOffsets[r],i),i.vadd(t.position,i),this.intersectShape(l,s,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let s=this.from;if(RM(s,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,s)}_intersectPlane(t,e,n,i,s){let r=this.from,a=this.to,l=this.direction,c=new E(0,0,1);e.vmult(c,c);let h=new E;r.vsub(n,h);let u=h.dot(c);a.vsub(n,h);let d=h.dot(c);if(u*d>0||r.distanceTo(a)<u)return;let f=c.dot(l);if(Math.abs(f)<this.precision)return;let p=new E,x=new E,m=new E;r.vsub(n,p);let g=-c.dot(p)/f;l.scale(g,x),r.vadd(x,m),this.reportIntersection(c,m,s,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,s=this.from;e.x=Math.min(i.x,s.x),e.y=Math.min(i.y,s.y),e.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(t,e,n,i,s){t.data,t.elementSize;let r=fM;r.from.copy(this.from),r.to.copy(this.to),Re.pointToLocalFrame(n,e,r.from,r.from),Re.pointToLocalFrame(n,e,r.to,r.to),r.updateDirection();let a=pM,l,c,h,u;l=c=0,h=u=t.data.length-1;let d=new li;r.getAABB(d),t.getIndexOfPosition(d.lowerBound.x,d.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(d.upperBound.x,d.upperBound.y,a,!0),h=Math.min(h,a[0]+1),u=Math.min(u,a[1]+1);for(let f=l;f<h;f++)for(let p=c;p<u;p++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,p,d),!!d.overlapsRay(r)){if(t.getConvexTrianglePillar(f,p,!1),Re.pointToWorldFrame(n,e,t.pillarOffset,Qc),this._intersectConvex(t.pillarConvex,e,Qc,i,s,r0),this.result.shouldStop)return;t.getConvexTrianglePillar(f,p,!0),Re.pointToWorldFrame(n,e,t.pillarOffset,Qc),this._intersectConvex(t.pillarConvex,e,Qc,i,s,r0)}}}_intersectSphere(t,e,n,i,s){let r=this.from,a=this.to,l=t.radius,c=(a.x-r.x)**2+(a.y-r.y)**2+(a.z-r.z)**2,h=2*((a.x-r.x)*(r.x-n.x)+(a.y-r.y)*(r.y-n.y)+(a.z-r.z)*(r.z-n.z)),u=(r.x-n.x)**2+(r.y-n.y)**2+(r.z-n.z)**2-l**2,d=h**2-4*c*u,f=mM,p=gM;if(!(d<0))if(d===0)r.lerp(a,d,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,s,i,-1);else{let x=(-h-Math.sqrt(d))/(2*c),m=(-h+Math.sqrt(d))/(2*c);if(x>=0&&x<=1&&(r.lerp(a,x,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,s,i,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(r.lerp(a,m,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,s,i,-1))}}_intersectConvex(t,e,n,i,s,r){let a=xM,l=a0,c=r&&r.faceList||null,h=t.faces,u=t.vertices,d=t.faceNormals,f=this.direction,p=this.from,x=this.to,m=p.distanceTo(x),g=c?c.length:h.length,v=this.result;for(let M=0;!v.shouldStop&&M<g;M++){let y=c?c[M]:M,w=h[y],S=d[y],A=e,P=n;l.copy(u[w[0]]),A.vmult(l,l),l.vadd(P,l),l.vsub(p,l),A.vmult(S,a);let _=f.dot(a);if(Math.abs(_)<this.precision)continue;let b=a.dot(l)/_;if(!(b<0)){f.scale(b,Xn),Xn.vadd(p,Xn),Li.copy(u[w[0]]),A.vmult(Li,Li),P.vadd(Li,Li);for(let R=1;!v.shouldStop&&R<w.length-1;R++){Yi.copy(u[w[R]]),ji.copy(u[w[R+1]]),A.vmult(Yi,Yi),A.vmult(ji,ji),P.vadd(Yi,Yi),P.vadd(ji,ji);let L=Xn.distanceTo(p);!(o.pointInTriangle(Xn,Li,Yi,ji)||o.pointInTriangle(Xn,Yi,Li,ji))||L>m||this.reportIntersection(a,Xn,s,i,y)}}}}_intersectTrimesh(t,e,n,i,s,r){let a=MM,l=TM,c=AM,h=a0,u=bM,d=wM,f=_M,p=EM,x=SM,m=t.indices;t.vertices;let g=this.from,v=this.to,M=this.direction;c.position.copy(n),c.quaternion.copy(e),Re.vectorToLocalFrame(n,e,M,u),Re.pointToLocalFrame(n,e,g,d),Re.pointToLocalFrame(n,e,v,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,d.x*=t.scale.x,d.y*=t.scale.y,d.z*=t.scale.z,f.vsub(d,u),u.normalize();let y=d.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let w=0,S=l.length;!this.result.shouldStop&&w!==S;w++){let A=l[w];t.getNormal(A,a),t.getVertex(m[A*3],Li),Li.vsub(d,h);let P=u.dot(a),_=a.dot(h)/P;if(_<0)continue;u.scale(_,Xn),Xn.vadd(d,Xn),t.getVertex(m[A*3+1],Yi),t.getVertex(m[A*3+2],ji);let b=Xn.distanceSquared(d);!(o.pointInTriangle(Xn,Yi,Li,ji)||o.pointInTriangle(Xn,Li,Yi,ji))||b>y||(Re.vectorToWorldFrame(e,a,x),Re.pointToWorldFrame(n,e,Xn,p),this.reportIntersection(x,p,s,i,A))}l.length=0}reportIntersection(t,e,n,i,s){let r=this.from,a=this.to,l=r.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case o.ALL:this.hasHit=!0,c.set(r,a,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case o.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(r,a,t,e,n,i,l));break;case o.ANY:this.hasHit=!0,c.hasHit=!0,c.set(r,a,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,Co),n.vsub(e,Ma),t.vsub(e,_d);let s=Co.dot(Co),r=Co.dot(Ma),a=Co.dot(_d),l=Ma.dot(Ma),c=Ma.dot(_d),h,u;return(h=l*a-r*c)>=0&&(u=s*c-r*a)>=0&&h+u<s*l-r*r}};wi.CLOSEST=Bd.CLOSEST;wi.ANY=Bd.ANY;wi.ALL=Bd.ALL;var o0=new li,wd=[],Ma=new E,_d=new E,uM=new E,dM=new On,Xn=new E,Li=new E,Yi=new E,ji=new E;new E;new xs;var r0={faceList:[0]},Qc=new E,fM=new wi,pM=[],mM=new E,gM=new E,xM=new E,vM=new E,yM=new E,a0=new E,MM=new E,bM=new E,wM=new E,_M=new E,SM=new E,EM=new E;new li;var TM=[],AM=new Re,Co=new E,$c=new E;function RM(o,t,e){e.vsub(o,Co);let n=Co.dot(t);return t.scale(n,$c),$c.vadd(o,$c),e.distanceTo($c)}var ah=class o extends rh{static checkBounds(t,e,n){let i,s;n===0?(i=t.position.x,s=e.position.x):n===1?(i=t.position.y,s=e.position.y):n===2&&(i=t.position.z,s=e.position.z);let r=t.boundingRadius,a=e.boundingRadius,l=i+r;return s-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.x<=i.aabb.lowerBound.x);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.y<=i.aabb.lowerBound.y);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.z<=i.aabb.lowerBound.z);s--)t[s+1]=t[s];t[s+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let i=this.axisList,s=i.length,r=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==s;a++){let c=i[a];for(l=a+1;l<s;l++){let h=i[l];if(this.needBroadphaseCollision(c,h)){if(!o.checkBounds(c,h,r))break;this.intersectionTest(c,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){let s=t[i];s.aabbNeedsUpdate&&s.updateAABB()}e===0?o.insertionSortX(t):e===1?o.insertionSortY(t):e===2&&o.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,s=0,r=0,a=this.axisList,l=a.length,c=1/l;for(let f=0;f!==l;f++){let p=a[f],x=p.position.x;t+=x,e+=x*x;let m=p.position.y;n+=m,i+=m*m;let g=p.position.z;s+=g,r+=g*g}let h=e-t*t*c,u=i-n*n*c,d=r-s*s*c;h>u?h>d?this.axisIndex=0:this.axisIndex=2:u>d?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,s="x";i===1&&(s="y"),i===2&&(s="z");let r=this.axisList;e.lowerBound[s],e.upperBound[s];for(let a=0;a<r.length;a++){let l=r[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}},lh=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},Ad=class o{constructor(t,e,n){n===void 0&&(n={}),n=lh.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=o.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};Ad.idCounter=0;var ch=class{constructor(){this.spatial=new E,this.rotational=new E}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},Sa=class o{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=o.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new ch,this.jacobianElementB=new ch,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,s=t,r=n;this.a=4/(r*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(r*r*s*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),s=this.computeGq(),r=this.computeGiMf();return-s*t-i*e-r*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,r=i.position;return t.spatial.dot(s)+e.spatial.dot(r)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,r=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(s,a)+e.multiplyVectors(r,l)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,r=i.vlambda,a=n.wlambda,l=i.wlambda;return t.multiplyVectors(s,a)+e.multiplyVectors(r,l)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,r=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return s.scale(c,l0),a.scale(h,c0),n.invInertiaWorldSolve.vmult(r,h0),i.invInertiaWorldSolve.vmult(l,u0),t.multiplyVectors(l0,h0)+e.multiplyVectors(c0,u0)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,r=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve,c=s+r;return a.vmult(t.rotational,th),c+=th.dot(t.rotational),l.vmult(e.rotational,th),c+=th.dot(e.rotational),c}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,r=CM;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,r),i.wlambda.addScaledVector(t,r,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,r),s.wlambda.addScaledVector(t,r,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};Sa.idCounter=0;var l0=new E,c0=new E,h0=new E,u0=new E,th=new E,CM=new E,Rd=class extends Sa{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new E,this.rj=new E,this.ni=new E}computeB(t){let e=this.a,n=this.b,i=this.bi,s=this.bj,r=this.ri,a=this.rj,l=PM,c=IM,h=i.velocity,u=i.angularVelocity;i.force,i.torque;let d=s.velocity,f=s.angularVelocity;s.force,s.torque;let p=NM,x=this.jacobianElementA,m=this.jacobianElementB,g=this.ni;r.cross(g,l),a.cross(g,c),g.negate(x.spatial),l.negate(x.rotational),m.spatial.copy(g),m.rotational.copy(c),p.copy(s.position),p.vadd(a,p),p.vsub(i.position,p),p.vsub(r,p);let v=g.dot(p),M=this.restitution+1,y=M*d.dot(g)-M*h.dot(g)+f.dot(c)-u.dot(l),w=this.computeGiMf();return-v*e-y*n-t*w}getImpactVelocityAlongNormal(){let t=LM,e=DM,n=zM,i=FM,s=BM;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,s),this.ni.dot(s)}},PM=new E,IM=new E,NM=new E,LM=new E,DM=new E,zM=new E,FM=new E,BM=new E;var XE=new E,YE=new E;var jE=new E,ZE=new E;new E;new E;var KE=new E,JE=new E;var QE=new E,$E=new E,hh=class extends Sa{constructor(t,e,n){super(t,e,-n,n),this.ri=new E,this.rj=new E,this.t=new E}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,s=UM,r=OM,a=this.t;n.cross(a,s),i.cross(a,r);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),s.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(r);let h=this.computeGW(),u=this.computeGiMf();return-h*e-t*u}},UM=new E,OM=new E,fr=class o{constructor(t,e,n){n=lh.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=o.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};fr.idCounter=0;var Zi=class o{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=o.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};Zi.idCounter=0;var tT=new E,eT=new E,nT=new E,iT=new E,sT=new E,oT=new E,rT=new E,aT=new E,lT=new E,cT=new E,hT=new E;var uT=new E,dT=new E;new E;new E;new E;var fT=new E,pT=new E,mT=new E;new wi;new E;var gT=new E,xT=new E,vT=[new E(1,0,0),new E(0,1,0),new E(0,0,1)],yT=new E;var MT=new E,bT=new E,wT=new E;var _T=new E,ST=new E,ET=new E,TT=new E;var AT=new E,RT=new E,CT=new E;var qs=class extends Bt{constructor(t){if(super({type:Bt.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new E);let n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,i){let s=this.radius,r=["x","y","z"];for(let a=0;a<r.length;a++){let l=r[a];n[l]=t[l]-s,i[l]=t[l]+s}}};var PT=new E,IT=new E;var NT=new E,LT=new E,DT=new E,zT=new E,FT=new E,BT=new E,UT=new E,pr=class extends oh{constructor(t,e,n,i){if(t===void 0&&(t=1),e===void 0&&(e=1),n===void 0&&(n=1),i===void 0&&(i=8),t<0)throw new Error("The cylinder radiusTop cannot be negative.");if(e<0)throw new Error("The cylinder radiusBottom cannot be negative.");let s=i,r=[],a=[],l=[],c=[],h=[],u=Math.cos,d=Math.sin;r.push(new E(-e*d(0),-n*.5,e*u(0))),c.push(0),r.push(new E(-t*d(0),n*.5,t*u(0))),h.push(1);for(let p=0;p<s;p++){let x=2*Math.PI/s*(p+1),m=2*Math.PI/s*(p+.5);p<s-1?(r.push(new E(-e*d(x),-n*.5,e*u(x))),c.push(2*p+2),r.push(new E(-t*d(x),n*.5,t*u(x))),h.push(2*p+3),l.push([2*p,2*p+1,2*p+3,2*p+2])):l.push([2*p,2*p+1,1,0]),(s%2===1||p<s/2)&&a.push(new E(-d(m),0,u(m)))}l.push(c),a.push(new E(0,1,0));let f=[];for(let p=0;p<h.length;p++)f.push(h[h.length-p-1]);l.push(f),super({vertices:r,faces:l,axes:a}),this.type=Bt.types.CYLINDER,this.radiusTop=t,this.radiusBottom=e,this.height=n,this.numSegments=i}};var uh=class extends Bt{constructor(){super({type:Bt.types.PLANE}),this.worldNormal=new E,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new E),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){ds.set(0,0,1),e.vmult(ds,ds);let s=Number.MAX_VALUE;n.set(-s,-s,-s),i.set(s,s,s),ds.x===1?i.x=t.x:ds.x===-1&&(n.x=t.x),ds.y===1?i.y=t.y:ds.y===-1&&(n.y=t.y),ds.z===1?i.z=t.z:ds.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},ds=new E;var OT=new E,kT=new E,HT=new E,VT=new E,GT=new E,WT=new E,qT=new E,XT=new E,YT=new E;var jT=new E,ZT=new li;var KT=new E,JT=new li,QT=new E,$T=new E,t2=new E,e2=new E,n2=new E,i2=new E,s2=new E,o2=new li,r2=new E,a2=new Re,l2=new li,Cd=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},Pd=class extends Cd{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,s=this.tolerance*this.tolerance,r=this.equations,a=r.length,l=e.bodies,c=l.length,h=t,u,d,f,p,x,m;if(a!==0)for(let y=0;y!==c;y++)l[y].updateSolveMassProperties();let g=HM,v=VM,M=kM;g.length=a,v.length=a,M.length=a;for(let y=0;y!==a;y++){let w=r[y];M[y]=0,v[y]=w.computeB(h),g[y]=1/w.computeC()}if(a!==0){for(let S=0;S!==c;S++){let A=l[S],P=A.vlambda,_=A.wlambda;P.set(0,0,0),_.set(0,0,0)}for(n=0;n!==i;n++){p=0;for(let S=0;S!==a;S++){let A=r[S];u=v[S],d=g[S],m=M[S],x=A.computeGWlambda(),f=d*(u-x-A.eps*m),m+f<A.minForce?f=A.minForce-m:m+f>A.maxForce&&(f=A.maxForce-m),M[S]+=f,p+=f>0?f:-f,A.addToWlambda(f)}if(p*p<s)break}for(let S=0;S!==c;S++){let A=l[S],P=A.velocity,_=A.angularVelocity;A.vlambda.vmul(A.linearFactor,A.vlambda),P.vadd(A.vlambda,P),A.wlambda.vmul(A.angularFactor,A.wlambda),_.vadd(A.wlambda,_)}let y=r.length,w=1/h;for(;y--;)r[y].multiplier=M[y]*w}return n}},kM=[],HM=[],VM=[];var c2=qt.STATIC;var Id=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},Nd=class extends Id{constructor(){super(...arguments),this.type=E}constructObject(){return new E}},Ge={sphereSphere:Bt.types.SPHERE,spherePlane:Bt.types.SPHERE|Bt.types.PLANE,boxBox:Bt.types.BOX|Bt.types.BOX,sphereBox:Bt.types.SPHERE|Bt.types.BOX,planeBox:Bt.types.PLANE|Bt.types.BOX,convexConvex:Bt.types.CONVEXPOLYHEDRON,sphereConvex:Bt.types.SPHERE|Bt.types.CONVEXPOLYHEDRON,planeConvex:Bt.types.PLANE|Bt.types.CONVEXPOLYHEDRON,boxConvex:Bt.types.BOX|Bt.types.CONVEXPOLYHEDRON,sphereHeightfield:Bt.types.SPHERE|Bt.types.HEIGHTFIELD,boxHeightfield:Bt.types.BOX|Bt.types.HEIGHTFIELD,convexHeightfield:Bt.types.CONVEXPOLYHEDRON|Bt.types.HEIGHTFIELD,sphereParticle:Bt.types.PARTICLE|Bt.types.SPHERE,planeParticle:Bt.types.PLANE|Bt.types.PARTICLE,boxParticle:Bt.types.BOX|Bt.types.PARTICLE,convexParticle:Bt.types.PARTICLE|Bt.types.CONVEXPOLYHEDRON,cylinderCylinder:Bt.types.CYLINDER,sphereCylinder:Bt.types.SPHERE|Bt.types.CYLINDER,planeCylinder:Bt.types.PLANE|Bt.types.CYLINDER,boxCylinder:Bt.types.BOX|Bt.types.CYLINDER,convexCylinder:Bt.types.CONVEXPOLYHEDRON|Bt.types.CYLINDER,heightfieldCylinder:Bt.types.HEIGHTFIELD|Bt.types.CYLINDER,particleCylinder:Bt.types.PARTICLE|Bt.types.CYLINDER,sphereTrimesh:Bt.types.SPHERE|Bt.types.TRIMESH,planeTrimesh:Bt.types.PLANE|Bt.types.TRIMESH},Ld=class{get[Ge.sphereSphere](){return this.sphereSphere}get[Ge.spherePlane](){return this.spherePlane}get[Ge.boxBox](){return this.boxBox}get[Ge.sphereBox](){return this.sphereBox}get[Ge.planeBox](){return this.planeBox}get[Ge.convexConvex](){return this.convexConvex}get[Ge.sphereConvex](){return this.sphereConvex}get[Ge.planeConvex](){return this.planeConvex}get[Ge.boxConvex](){return this.boxConvex}get[Ge.sphereHeightfield](){return this.sphereHeightfield}get[Ge.boxHeightfield](){return this.boxHeightfield}get[Ge.convexHeightfield](){return this.convexHeightfield}get[Ge.sphereParticle](){return this.sphereParticle}get[Ge.planeParticle](){return this.planeParticle}get[Ge.boxParticle](){return this.boxParticle}get[Ge.convexParticle](){return this.convexParticle}get[Ge.cylinderCylinder](){return this.convexConvex}get[Ge.sphereCylinder](){return this.sphereConvex}get[Ge.planeCylinder](){return this.planeConvex}get[Ge.boxCylinder](){return this.boxConvex}get[Ge.convexCylinder](){return this.convexConvex}get[Ge.heightfieldCylinder](){return this.heightfieldCylinder}get[Ge.particleCylinder](){return this.particleCylinder}get[Ge.sphereTrimesh](){return this.sphereTrimesh}get[Ge.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new Nd,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,s,r){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new Rd(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||t.material,h=i.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=s||n,a.sj=r||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,s=t.si,r=t.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=s.material||n.material,u=r.material||i.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(c=h.friction*u.friction),c>0){let d=c*(a.frictionGravity||a.gravity).length(),f=n.invMass+i.invMass;f>0&&(f=1/f);let p=this.frictionEquationPool,x=p.length?p.pop():new hh(n,i,d*f),m=p.length?p.pop():new hh(n,i,d*f);return x.bi=m.bi=n,x.bj=m.bj=i,x.minForce=m.minForce=-d*f,x.maxForce=m.maxForce=d*f,x.ri.copy(t.ri),x.rj.copy(t.rj),m.ri.copy(t.ri),m.rj.copy(t.rj),t.ni.tangents(x.t,m.t),x.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),x.enabled=m.enabled=t.enabled,e.push(x,m),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];Ro.setZero(),ur.setZero(),dr.setZero();let s=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==s?(Ro.vadd(e.ni,Ro),ur.vadd(e.ri,ur),dr.vadd(e.rj,dr)):(Ro.vsub(e.ni,Ro),ur.vadd(e.rj,ur),dr.vadd(e.ri,dr));let r=1/t;ur.scale(r,n.ri),dr.scale(r,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),Ro.normalize(),Ro.tangents(n.t,i.t)}getContacts(t,e,n,i,s,r,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=i,this.frictionResult=r;let l=qM,c=XM,h=GM,u=WM;for(let d=0,f=t.length;d!==f;d++){let p=t[d],x=e[d],m=null;p.material&&x.material&&(m=n.getContactMaterial(p.material,x.material)||null);let g=p.type&qt.KINEMATIC&&x.type&qt.STATIC||p.type&qt.STATIC&&x.type&qt.KINEMATIC||p.type&qt.KINEMATIC&&x.type&qt.KINEMATIC;for(let v=0;v<p.shapes.length;v++){p.quaternion.mult(p.shapeOrientations[v],l),p.quaternion.vmult(p.shapeOffsets[v],h),h.vadd(p.position,h);let M=p.shapes[v];for(let y=0;y<x.shapes.length;y++){x.quaternion.mult(x.shapeOrientations[y],c),x.quaternion.vmult(x.shapeOffsets[y],u),u.vadd(x.position,u);let w=x.shapes[y];if(!(M.collisionFilterMask&w.collisionFilterGroup&&w.collisionFilterMask&M.collisionFilterGroup)||h.distanceTo(u)>M.boundingSphereRadius+w.boundingSphereRadius)continue;let S=null;M.material&&w.material&&(S=n.getContactMaterial(M.material,w.material)||null),this.currentContactMaterial=S||m||n.defaultContactMaterial;let A=M.type|w.type,P=this[A];if(P){let _=!1;M.type<w.type?_=P.call(this,M,w,h,u,l,c,p,x,M,w,g):_=P.call(this,w,M,u,h,c,l,x,p,M,w,g),_&&g&&(n.shapeOverlapKeeper.set(M.id,w.id),n.bodyOverlapKeeper.set(p.id,x.id))}}}}}sphereSphere(t,e,n,i,s,r,a,l,c,h,u){if(u)return n.distanceSquared(i)<(t.radius+e.radius)**2;let d=this.createContactEquation(a,l,t,e,c,h);i.vsub(n,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(t.radius,d.ri),d.rj.scale(-e.radius,d.rj),d.ri.vadd(n,d.ri),d.ri.vsub(a.position,d.ri),d.rj.vadd(i,d.rj),d.rj.vsub(l.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(t,e,n,i,s,r,a,l,c,h,u){let d=this.createContactEquation(a,l,t,e,c,h);if(d.ni.set(0,0,1),r.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(t.radius,d.ri),n.vsub(i,eh),d.ni.scale(d.ni.dot(eh),d0),eh.vsub(d0,d.rj),-eh.dot(d.ni)<=t.radius){if(u)return!0;let f=d.ri,p=d.rj;f.vadd(n,f),f.vsub(a.position,f),p.vadd(i,p),p.vsub(l.position,p),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(t,e,n,i,s,r,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,s,r,a,l,t,e,u)}sphereBox(t,e,n,i,s,r,a,l,c,h,u){let d=this.v3pool,f=vb;n.vsub(i,nh),e.getSideNormals(f,r);let p=t.radius,x=!1,m=Mb,g=bb,v=wb,M=null,y=0,w=0,S=0,A=null;for(let D=0,K=f.length;D!==K&&x===!1;D++){let V=mb;V.copy(f[D]);let J=V.length();V.normalize();let ut=nh.dot(V);if(ut<J+p&&ut>0){let gt=gb,lt=xb;gt.copy(f[(D+1)%3]),lt.copy(f[(D+2)%3]);let Wt=gt.length(),Yt=lt.length();gt.normalize(),lt.normalize();let Xt=nh.dot(gt),q=nh.dot(lt);if(Xt<Wt&&Xt>-Wt&&q<Yt&&q>-Yt){let I=Math.abs(ut-J-p);if((A===null||I<A)&&(A=I,w=Xt,S=q,M=J,m.copy(V),g.copy(gt),v.copy(lt),y++,u))return!0}}}if(y){x=!0;let D=this.createContactEquation(a,l,t,e,c,h);m.scale(-p,D.ri),D.ni.copy(m),D.ni.negate(D.ni),m.scale(M,m),g.scale(w,g),m.vadd(g,m),v.scale(S,v),m.vadd(v,D.rj),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),D.rj.vadd(i,D.rj),D.rj.vsub(l.position,D.rj),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}let P=d.get(),_=yb;for(let D=0;D!==2&&!x;D++)for(let K=0;K!==2&&!x;K++)for(let V=0;V!==2&&!x;V++)if(P.set(0,0,0),D?P.vadd(f[0],P):P.vsub(f[0],P),K?P.vadd(f[1],P):P.vsub(f[1],P),V?P.vadd(f[2],P):P.vsub(f[2],P),i.vadd(P,_),_.vsub(n,_),_.lengthSquared()<p*p){if(u)return!0;x=!0;let J=this.createContactEquation(a,l,t,e,c,h);J.ri.copy(_),J.ri.normalize(),J.ni.copy(J.ri),J.ri.scale(p,J.ri),J.rj.copy(P),J.ri.vadd(n,J.ri),J.ri.vsub(a.position,J.ri),J.rj.vadd(i,J.rj),J.rj.vsub(l.position,J.rj),this.result.push(J),this.createFrictionEquationsFromContact(J,this.frictionResult)}d.release(P),P=null;let b=d.get(),R=d.get(),L=d.get(),N=d.get(),B=d.get(),F=f.length;for(let D=0;D!==F&&!x;D++)for(let K=0;K!==F&&!x;K++)if(D%3!==K%3){f[K].cross(f[D],b),b.normalize(),f[D].vadd(f[K],R),L.copy(n),L.vsub(R,L),L.vsub(i,L);let V=L.dot(b);b.scale(V,N);let J=0;for(;J===D%3||J===K%3;)J++;B.copy(n),B.vsub(N,B),B.vsub(R,B),B.vsub(i,B);let ut=Math.abs(V),gt=B.length();if(ut<f[J].length()&&gt<p){if(u)return!0;x=!0;let lt=this.createContactEquation(a,l,t,e,c,h);R.vadd(N,lt.rj),lt.rj.copy(lt.rj),B.negate(lt.ni),lt.ni.normalize(),lt.ri.copy(lt.rj),lt.ri.vadd(i,lt.ri),lt.ri.vsub(n,lt.ri),lt.ri.normalize(),lt.ri.scale(p,lt.ri),lt.ri.vadd(n,lt.ri),lt.ri.vsub(a.position,lt.ri),lt.rj.vadd(i,lt.rj),lt.rj.vsub(l.position,lt.rj),this.result.push(lt),this.createFrictionEquationsFromContact(lt,this.frictionResult)}}d.release(b,R,L,N,B)}planeBox(t,e,n,i,s,r,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,s,r,a,l,t,e,u)}convexConvex(t,e,n,i,s,r,a,l,c,h,u,d,f){let p=Bb;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,s,i,r,p,d,f)){let x=[],m=Ub;t.clipAgainstHull(n,s,e,i,r,p,-100,100,x);let g=0;for(let v=0;v!==x.length;v++){if(u)return!0;let M=this.createContactEquation(a,l,t,e,c,h),y=M.ri,w=M.rj;p.negate(M.ni),x[v].normal.negate(m),m.scale(x[v].depth,m),x[v].point.vadd(m,y),w.copy(x[v].point),y.vsub(n,y),w.vsub(i,w),y.vadd(n,y),y.vsub(a.position,y),w.vadd(i,w),w.vsub(l.position,w),this.result.push(M),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(M,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}}sphereConvex(t,e,n,i,s,r,a,l,c,h,u){let d=this.v3pool;n.vsub(i,_b);let f=e.faceNormals,p=e.faces,x=e.vertices,m=t.radius,g=!1;for(let v=0;v!==x.length;v++){let M=x[v],y=Ab;r.vmult(M,y),i.vadd(y,y);let w=Tb;if(y.vsub(n,w),w.lengthSquared()<m*m){if(u)return!0;g=!0;let S=this.createContactEquation(a,l,t,e,c,h);S.ri.copy(w),S.ri.normalize(),S.ni.copy(S.ri),S.ri.scale(m,S.ri),y.vsub(i,S.rj),S.ri.vadd(n,S.ri),S.ri.vsub(a.position,S.ri),S.rj.vadd(i,S.rj),S.rj.vsub(l.position,S.rj),this.result.push(S),this.createFrictionEquationsFromContact(S,this.frictionResult);return}}for(let v=0,M=p.length;v!==M&&g===!1;v++){let y=f[v],w=p[v],S=Rb;r.vmult(y,S);let A=Cb;r.vmult(x[w[0]],A),A.vadd(i,A);let P=Pb;S.scale(-m,P),n.vadd(P,P);let _=Ib;P.vsub(A,_);let b=_.dot(S),R=Nb;if(n.vsub(A,R),b<0&&R.dot(S)>0){let L=[];for(let N=0,B=w.length;N!==B;N++){let F=d.get();r.vmult(x[w[N]],F),i.vadd(F,F),L.push(F)}if(pb(L,S,n)){if(u)return!0;g=!0;let N=this.createContactEquation(a,l,t,e,c,h);S.scale(-m,N.ri),S.negate(N.ni);let B=d.get();S.scale(-b,B);let F=d.get();S.scale(-m,F),n.vsub(i,N.rj),N.rj.vadd(F,N.rj),N.rj.vadd(B,N.rj),N.rj.vadd(i,N.rj),N.rj.vsub(l.position,N.rj),N.ri.vadd(n,N.ri),N.ri.vsub(a.position,N.ri),d.release(B),d.release(F),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult);for(let D=0,K=L.length;D!==K;D++)d.release(L[D]);return}else for(let N=0;N!==w.length;N++){let B=d.get(),F=d.get();r.vmult(x[w[(N+1)%w.length]],B),r.vmult(x[w[(N+2)%w.length]],F),i.vadd(B,B),i.vadd(F,F);let D=Sb;F.vsub(B,D);let K=Eb;D.unit(K);let V=d.get(),J=d.get();n.vsub(B,J);let ut=J.dot(K);K.scale(ut,V),V.vadd(B,V);let gt=d.get();if(V.vsub(n,gt),ut>0&&ut*ut<D.lengthSquared()&&gt.lengthSquared()<m*m){if(u)return!0;let lt=this.createContactEquation(a,l,t,e,c,h);V.vsub(i,lt.rj),V.vsub(n,lt.ni),lt.ni.normalize(),lt.ni.scale(m,lt.ri),lt.rj.vadd(i,lt.rj),lt.rj.vsub(l.position,lt.rj),lt.ri.vadd(n,lt.ri),lt.ri.vsub(a.position,lt.ri),this.result.push(lt),this.createFrictionEquationsFromContact(lt,this.frictionResult);for(let Wt=0,Yt=L.length;Wt!==Yt;Wt++)d.release(L[Wt]);d.release(B),d.release(F),d.release(V),d.release(gt),d.release(J);return}d.release(B),d.release(F),d.release(V),d.release(gt),d.release(J)}for(let N=0,B=L.length;N!==B;N++)d.release(L[N])}}}planeConvex(t,e,n,i,s,r,a,l,c,h,u){let d=Lb,f=Db;f.set(0,0,1),s.vmult(f,f);let p=0,x=zb;for(let m=0;m!==e.vertices.length;m++)if(d.copy(e.vertices[m]),r.vmult(d,d),i.vadd(d,d),d.vsub(n,x),f.dot(x)<=0){if(u)return!0;let v=this.createContactEquation(a,l,t,e,c,h),M=Fb;f.scale(f.dot(x),M),d.vsub(M,M),M.vsub(n,v.ri),v.ni.copy(f),d.vsub(i,v.rj),v.ri.vadd(n,v.ri),v.ri.vsub(a.position,v.ri),v.rj.vadd(i,v.rj),v.rj.vsub(l.position,v.rj),this.result.push(v),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}boxConvex(t,e,n,i,s,r,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,s,r,a,l,t,e,u)}sphereHeightfield(t,e,n,i,s,r,a,l,c,h,u){let d=e.data,f=t.radius,p=e.elementSize,x=Kb,m=Zb;Re.pointToLocalFrame(i,r,n,m);let g=Math.floor((m.x-f)/p)-1,v=Math.ceil((m.x+f)/p)+1,M=Math.floor((m.y-f)/p)-1,y=Math.ceil((m.y+f)/p)+1;if(v<0||y<0||g>d.length||M>d[0].length)return;g<0&&(g=0),v<0&&(v=0),M<0&&(M=0),y<0&&(y=0),g>=d.length&&(g=d.length-1),v>=d.length&&(v=d.length-1),y>=d[0].length&&(y=d[0].length-1),M>=d[0].length&&(M=d[0].length-1);let w=[];e.getRectMinMax(g,M,v,y,w);let S=w[0],A=w[1];if(m.z-f>A||m.z+f<S)return;let P=this.result;for(let _=g;_<v;_++)for(let b=M;b<y;b++){let R=P.length,L=!1;if(e.getConvexTrianglePillar(_,b,!1),Re.pointToWorldFrame(i,r,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.sphereConvex(t,e.pillarConvex,n,x,s,r,a,l,t,e,u)),u&&L||(e.getConvexTrianglePillar(_,b,!0),Re.pointToWorldFrame(i,r,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.sphereConvex(t,e.pillarConvex,n,x,s,r,a,l,t,e,u)),u&&L))return!0;if(P.length-R>2)return}}boxHeightfield(t,e,n,i,s,r,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,s,r,a,l,t,e,u)}convexHeightfield(t,e,n,i,s,r,a,l,c,h,u){let d=e.data,f=e.elementSize,p=t.boundingSphereRadius,x=Yb,m=jb,g=Xb;Re.pointToLocalFrame(i,r,n,g);let v=Math.floor((g.x-p)/f)-1,M=Math.ceil((g.x+p)/f)+1,y=Math.floor((g.y-p)/f)-1,w=Math.ceil((g.y+p)/f)+1;if(M<0||w<0||v>d.length||y>d[0].length)return;v<0&&(v=0),M<0&&(M=0),y<0&&(y=0),w<0&&(w=0),v>=d.length&&(v=d.length-1),M>=d.length&&(M=d.length-1),w>=d[0].length&&(w=d[0].length-1),y>=d[0].length&&(y=d[0].length-1);let S=[];e.getRectMinMax(v,y,M,w,S);let A=S[0],P=S[1];if(!(g.z-p>P||g.z+p<A))for(let _=v;_<M;_++)for(let b=y;b<w;b++){let R=!1;if(e.getConvexTrianglePillar(_,b,!1),Re.pointToWorldFrame(i,r,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(R=this.convexConvex(t,e.pillarConvex,n,x,s,r,a,l,null,null,u,m,null)),u&&R||(e.getConvexTrianglePillar(_,b,!0),Re.pointToWorldFrame(i,r,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(R=this.convexConvex(t,e.pillarConvex,n,x,s,r,a,l,null,null,u,m,null)),u&&R))return!0}}sphereParticle(t,e,n,i,s,r,a,l,c,h,u){let d=Vb;if(d.set(0,0,1),i.vsub(n,d),d.lengthSquared()<=t.radius*t.radius){if(u)return!0;let p=this.createContactEquation(l,a,e,t,c,h);d.normalize(),p.rj.copy(d),p.rj.scale(t.radius,p.rj),p.ni.copy(d),p.ni.negate(p.ni),p.ri.set(0,0,0),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}}planeParticle(t,e,n,i,s,r,a,l,c,h,u){let d=Ob;d.set(0,0,1),a.quaternion.vmult(d,d);let f=kb;if(i.vsub(a.position,f),d.dot(f)<=0){if(u)return!0;let x=this.createContactEquation(l,a,e,t,c,h);x.ni.copy(d),x.ni.negate(x.ni),x.ri.set(0,0,0);let m=Hb;d.scale(d.dot(i),m),i.vsub(m,m),x.rj.copy(m),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}boxParticle(t,e,n,i,s,r,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,s,r,a,l,t,e,u)}convexParticle(t,e,n,i,s,r,a,l,c,h,u){let d=-1,f=Wb,p=qb,x=null,m=Gb;if(m.copy(i),m.vsub(n,m),s.conjugate(f0),f0.vmult(m,m),t.pointIsInside(m)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let g=0,v=t.faces.length;g!==v;g++){let M=[t.worldVertices[t.faces[g][0]]],y=t.worldFaceNormals[g];i.vsub(M[0],p0);let w=-y.dot(p0);if(x===null||Math.abs(w)<Math.abs(x)){if(u)return!0;x=w,d=g,f.copy(y)}}if(d!==-1){let g=this.createContactEquation(l,a,e,t,c,h);f.scale(x,p),p.vadd(i,p),p.vsub(n,p),g.rj.copy(p),f.negate(g.ni),g.ri.set(0,0,0);let v=g.ri,M=g.rj;v.vadd(i,v),v.vsub(l.position,v),M.vadd(n,M),M.vsub(a.position,M),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,s,r,a,l,c,h,u){return this.convexHeightfield(e,t,i,n,r,s,l,a,c,h,u)}particleCylinder(t,e,n,i,s,r,a,l,c,h,u){return this.convexParticle(e,t,i,n,r,s,l,a,c,h,u)}sphereTrimesh(t,e,n,i,s,r,a,l,c,h,u){let d=tb,f=eb,p=nb,x=ib,m=sb,g=ob,v=cb,M=$M,y=JM,w=hb;Re.pointToLocalFrame(i,r,n,m);let S=t.radius;v.lowerBound.set(m.x-S,m.y-S,m.z-S),v.upperBound.set(m.x+S,m.y+S,m.z+S),e.getTrianglesInAABB(v,w);let A=QM,P=t.radius*t.radius;for(let N=0;N<w.length;N++)for(let B=0;B<3;B++)if(e.getVertex(e.indices[w[N]*3+B],A),A.vsub(m,y),y.lengthSquared()<=P){if(M.copy(A),Re.pointToWorldFrame(i,r,M,A),A.vsub(n,y),u)return!0;let F=this.createContactEquation(a,l,t,e,c,h);F.ni.copy(y),F.ni.normalize(),F.ri.copy(F.ni),F.ri.scale(t.radius,F.ri),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),F.rj.copy(A),F.rj.vsub(l.position,F.rj),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}for(let N=0;N<w.length;N++)for(let B=0;B<3;B++){e.getVertex(e.indices[w[N]*3+B],d),e.getVertex(e.indices[w[N]*3+(B+1)%3],f),f.vsub(d,p),m.vsub(f,g);let F=g.dot(p);m.vsub(d,g);let D=g.dot(p);if(D>0&&F<0&&(m.vsub(d,g),x.copy(p),x.normalize(),D=g.dot(x),x.scale(D,g),g.vadd(d,g),g.distanceTo(m)<t.radius)){if(u)return!0;let V=this.createContactEquation(a,l,t,e,c,h);g.vsub(m,V.ni),V.ni.normalize(),V.ni.scale(t.radius,V.ri),V.ri.vadd(n,V.ri),V.ri.vsub(a.position,V.ri),Re.pointToWorldFrame(i,r,g,g),g.vsub(l.position,V.rj),Re.vectorToWorldFrame(r,V.ni,V.ni),Re.vectorToWorldFrame(r,V.ri,V.ri),this.result.push(V),this.createFrictionEquationsFromContact(V,this.frictionResult)}}let _=rb,b=ab,R=lb,L=KM;for(let N=0,B=w.length;N!==B;N++){e.getTriangleVertices(w[N],_,b,R),e.getNormal(w[N],L),m.vsub(_,g);let F=g.dot(L);if(L.scale(F,g),m.vsub(g,g),F=g.distanceTo(m),wi.pointInTriangle(g,_,b,R)&&F<t.radius){if(u)return!0;let D=this.createContactEquation(a,l,t,e,c,h);g.vsub(m,D.ni),D.ni.normalize(),D.ni.scale(t.radius,D.ri),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),Re.pointToWorldFrame(i,r,g,g),g.vsub(l.position,D.rj),Re.vectorToWorldFrame(r,D.ni,D.ni),Re.vectorToWorldFrame(r,D.ri,D.ri),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}}w.length=0}planeTrimesh(t,e,n,i,s,r,a,l,c,h,u){let d=new E,f=YM;f.set(0,0,1),s.vmult(f,f);for(let p=0;p<e.vertices.length/3;p++){e.getVertex(p,d);let x=new E;x.copy(d),Re.pointToWorldFrame(i,r,x,d);let m=jM;if(d.vsub(n,m),f.dot(m)<=0){if(u)return!0;let v=this.createContactEquation(a,l,t,e,c,h);v.ni.copy(f);let M=ZM;f.scale(m.dot(f),M),d.vsub(M,M),v.ri.copy(M),v.ri.vsub(a.position,v.ri),v.rj.copy(d),v.rj.vsub(l.position,v.rj),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}}},Ro=new E,ur=new E,dr=new E,GM=new E,WM=new E,qM=new On,XM=new On,YM=new E,jM=new E,ZM=new E,KM=new E,JM=new E;new E;var QM=new E,$M=new E,tb=new E,eb=new E,nb=new E,ib=new E,sb=new E,ob=new E,rb=new E,ab=new E,lb=new E,cb=new li,hb=[],eh=new E,d0=new E,ub=new E,db=new E,fb=new E;function pb(o,t,e){let n=null,i=o.length;for(let s=0;s!==i;s++){let r=o[s],a=ub;o[(s+1)%i].vsub(r,a);let l=db;a.cross(t,l);let c=fb;e.vsub(r,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var nh=new E,mb=new E,gb=new E,xb=new E,vb=[new E,new E,new E,new E,new E,new E],yb=new E,Mb=new E,bb=new E,wb=new E,_b=new E,Sb=new E,Eb=new E,Tb=new E,Ab=new E,Rb=new E,Cb=new E,Pb=new E,Ib=new E,Nb=new E;new E;new E;var Lb=new E,Db=new E,zb=new E,Fb=new E,Bb=new E,Ub=new E,Ob=new E,kb=new E,Hb=new E,Vb=new E,f0=new On,Gb=new E;new E;var Wb=new E,p0=new E,qb=new E,Xb=new E,Yb=new E,jb=[0],Zb=new E,Kb=new E,dh=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let r=i.length-1;r>=s;r--)i[r+1]=i[r];i[s]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,s=n.length,r=i.length,a=0;for(let l=0;l<s;l++){let c=!1,h=n[l];for(;h>i[a];)a++;c=h===i[a],c||m0(t,h)}a=0;for(let l=0;l<r;l++){let c=!1,h=i[l];for(;h>n[a];)a++;c=n[a]===h,c||m0(e,h)}}};function m0(o,t){o.push((t&4294901760)>>16,t&65535)}var Sd=(o,t)=>o<t?`${o}-${t}`:`${t}-${o}`,Dd=class{constructor(){this.data={keys:[]}}get(t,e){let n=Sd(t,e);return this.data[n]}set(t,e,n){let i=Sd(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=Sd(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},fh=class extends sh{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new E,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new E,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new Td,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new Pd,this.constraints=[],this.narrowphase=new Ld(this),this.collisionMatrix=new ih,this.collisionMatrixPrevious=new ih,this.bodyOverlapKeeper=new dh,this.shapeOverlapKeeper=new dh,this.contactmaterials=[],this.contactMaterialTable=new Dd,this.defaultMaterial=new Zi("default"),this.defaultContactMaterial=new fr(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof xs?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=wi.ALL,n.from=t,n.to=e,n.callback=i,Ed.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=wi.ANY,n.from=t,n.to=e,n.result=i,Ed.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=wi.CLOSEST,n.from=t,n.to=e,n.result=i,Ed.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof qt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let s=0;s<i.length;s++){let r=i[s];if(r.id===t)return r}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=mn.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=mn.now(),s=0;for(;this.accumulator>=t&&s<n&&(this.internalStep(t),this.accumulator-=t,s++,!(mn.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let r=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,r,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,r,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=ew,i=nw,s=this.bodies.length,r=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,u=qt.DYNAMIC,d=-1/0,f=this.constraints,p=tw;l.length();let x=l.x,m=l.y,g=l.z,v=0;for(c&&(d=mn.now()),v=0;v!==s;v++){let N=r[v];if(N.type===u){let B=N.force,F=N.mass;B.x+=F*x,B.y+=F*m,B.z+=F*g}}for(let N=0,B=this.subsystems.length;N!==B;N++)this.subsystems[N].update();c&&(d=mn.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=mn.now()-d);let M=f.length;for(v=0;v!==M;v++){let N=f[v];if(!N.collideConnected)for(let B=n.length-1;B>=0;B-=1)(N.bodyA===n[B]&&N.bodyB===i[B]||N.bodyB===n[B]&&N.bodyA===i[B])&&(n.splice(B,1),i.splice(B,1))}this.collisionMatrixTick(),c&&(d=mn.now());let y=$b,w=e.length;for(v=0;v!==w;v++)y.push(e[v]);e.length=0;let S=this.frictionEquations.length;for(v=0;v!==S;v++)p.push(this.frictionEquations[v]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,y,this.frictionEquations,p),c&&(h.narrowphase=mn.now()-d),c&&(d=mn.now()),v=0;v<this.frictionEquations.length;v++)a.addEquation(this.frictionEquations[v]);let A=e.length;for(let N=0;N!==A;N++){let B=e[N],F=B.bi,D=B.bj,K=B.si,V=B.sj,J;if(F.material&&D.material?J=this.getContactMaterial(F.material,D.material)||this.defaultContactMaterial:J=this.defaultContactMaterial,J.friction,F.material&&D.material&&(F.material.friction>=0&&D.material.friction>=0&&F.material.friction*D.material.friction,F.material.restitution>=0&&D.material.restitution>=0&&(B.restitution=F.material.restitution*D.material.restitution)),a.addEquation(B),F.allowSleep&&F.type===qt.DYNAMIC&&F.sleepState===qt.SLEEPING&&D.sleepState===qt.AWAKE&&D.type!==qt.STATIC){let ut=D.velocity.lengthSquared()+D.angularVelocity.lengthSquared(),gt=D.sleepSpeedLimit**2;ut>=gt*2&&(F.wakeUpAfterNarrowphase=!0)}if(D.allowSleep&&D.type===qt.DYNAMIC&&D.sleepState===qt.SLEEPING&&F.sleepState===qt.AWAKE&&F.type!==qt.STATIC){let ut=F.velocity.lengthSquared()+F.angularVelocity.lengthSquared(),gt=F.sleepSpeedLimit**2;ut>=gt*2&&(D.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(F,D,!0),this.collisionMatrixPrevious.get(F,D)||(ba.body=D,ba.contact=B,F.dispatchEvent(ba),ba.body=F,D.dispatchEvent(ba)),this.bodyOverlapKeeper.set(F.id,D.id),this.shapeOverlapKeeper.set(K.id,V.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=mn.now()-d,d=mn.now()),v=0;v!==s;v++){let N=r[v];N.wakeUpAfterNarrowphase&&(N.wakeUp(),N.wakeUpAfterNarrowphase=!1)}for(M=f.length,v=0;v!==M;v++){let N=f[v];N.update();for(let B=0,F=N.equations.length;B!==F;B++){let D=N.equations[B];a.addEquation(D)}}a.solve(t,this),c&&(h.solve=mn.now()-d),a.removeAllEquations();let P=Math.pow;for(v=0;v!==s;v++){let N=r[v];if(N.type&u){let B=P(1-N.linearDamping,t),F=N.velocity;F.scale(B,F);let D=N.angularVelocity;if(D){let K=P(1-N.angularDamping,t);D.scale(K,D)}}}this.dispatchEvent(Qb),c&&(d=mn.now());let b=this.stepnumber%(this.quatNormalizeSkip+1)===0,R=this.quatNormalizeFast;for(v=0;v!==s;v++)r[v].integrate(t,b,R);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=mn.now()-d),this.stepnumber+=1,this.dispatchEvent(Jb);let L=!0;if(this.allowSleep)for(L=!1,v=0;v!==s;v++){let N=r[v];N.sleepTick(this.time),N.sleepState!==qt.SLEEPING&&(L=!0)}this.hasActiveBodies=L}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(fs,ps),t){for(let s=0,r=fs.length;s<r;s+=2)wa.bodyA=this.getBodyById(fs[s]),wa.bodyB=this.getBodyById(fs[s+1]),this.dispatchEvent(wa);wa.bodyA=wa.bodyB=null}if(e){for(let s=0,r=ps.length;s<r;s+=2)_a.bodyA=this.getBodyById(ps[s]),_a.bodyB=this.getBodyById(ps[s+1]),this.dispatchEvent(_a);_a.bodyA=_a.bodyB=null}fs.length=ps.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(fs,ps),n){for(let s=0,r=fs.length;s<r;s+=2){let a=this.getShapeById(fs[s]),l=this.getShapeById(fs[s+1]);ms.shapeA=a,ms.shapeB=l,a&&(ms.bodyA=a.body),l&&(ms.bodyB=l.body),this.dispatchEvent(ms)}ms.bodyA=ms.bodyB=ms.shapeA=ms.shapeB=null}if(i){for(let s=0,r=ps.length;s<r;s+=2){let a=this.getShapeById(ps[s]),l=this.getShapeById(ps[s+1]);gs.shapeA=a,gs.shapeB=l,a&&(gs.bodyA=a.body),l&&(gs.bodyB=l.body),this.dispatchEvent(gs)}gs.bodyA=gs.bodyB=gs.shapeA=gs.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new li;var Ed=new wi,mn=globalThis.performance||{};if(!mn.now){let o=Date.now();mn.timing&&mn.timing.navigationStart&&(o=mn.timing.navigationStart),mn.now=()=>Date.now()-o}new E;var Jb={type:"postStep"},Qb={type:"preStep"},ba={type:qt.COLLIDE_EVENT_NAME,body:null,contact:null},$b=[],tw=[],ew=[],nw=[],fs=[],ps=[],wa={type:"beginContact",bodyA:null,bodyB:null},_a={type:"endContact",bodyA:null,bodyB:null},ms={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},gs={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var Ki={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var An=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},iw=new mo(-1,1,1,-1,0,1),Od=class extends He{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}},sw=new Od,_i=class{constructor(t){this._mesh=new $(sw,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,iw)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var mr=class extends An{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ae?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=dn.clone(t.uniforms),this.material=new Ae({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new _i(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ea=class extends An{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},ph=class extends An{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var mh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new wt);this._width=n.width,this._height=n.height,e=new Xe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:rn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new mr(Ki),this.copyPass.material.blending=on,this.clock=new go}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ea!==void 0&&(r instanceof Ea?n=!0:r instanceof ph&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var gh=class extends An{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Tt}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}};var Ta={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new wt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new de},cameraProjectionMatrixInverse:{value:new de},cameraWorldMatrix:{value:new de},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new U(-1,-1,-1)},sceneBoxMax:{value:new U(1,1,1)}},vertexShader:`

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
		}`},Aa={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},xh={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function _0(o=5){let t=Math.floor(o)%2===0?Math.floor(o)+1:Math.floor(o),e=ow(t),n=e.length,i=new Uint8Array(n*4);for(let r=0;r<n;++r){let a=e[r],l=2*Math.PI*a/n,c=new U(Math.cos(l),Math.sin(l),0).normalize();i[r*4]=(c.x*.5+.5)*255,i[r*4+1]=(c.y*.5+.5)*255,i[r*4+2]=127,i[r*4+3]=255}let s=new Ls(i,t,t);return s.wrapS=En,s.wrapT=En,s.needsUpdate=!0,s}function ow(o){let t=Math.floor(o)%2===0?Math.floor(o)+1:Math.floor(o),e=t*t,n=Array(e).fill(0),i=Math.floor(t/2),s=t-1;for(let r=1;r<=e;){if(i===-1&&s===t?(s=t-2,i=0):(s===t&&(s=0),i<0&&(i=t-1)),n[i*t+s]!==0){s-=2,i++;continue}else n[i*t+s]=r++;s++,i--}return n}var Ra={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:kd(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new wt},cameraProjectionMatrixInverse:{value:new de},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function kd(o,t,e){let n=rw(o,t,e),i="vec3[SAMPLES](";for(let s=0;s<o;s++){let r=n[s];i+=`vec3(${r.x}, ${r.y}, ${r.z})${s<o-1?",":")"}`}return i}function rw(o,t,e){let n=[];for(let i=0;i<o;i++){let s=2*Math.PI*t*i/o,r=Math.pow(i/(o-1),e);n.push(new U(Math.cos(s),Math.sin(s),r))}return n}var vh=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,i,s,r=.5*(Math.sqrt(3)-1),a=(t+e)*r,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,p=t-d,x=e-f,m,g;p>x?(m=1,g=0):(m=0,g=1);let v=p-m+h,M=x-g+h,y=p-1+2*h,w=x-1+2*h,S=l&255,A=c&255,P=this.perm[S+this.perm[A]]%12,_=this.perm[S+m+this.perm[A+g]]%12,b=this.perm[S+1+this.perm[A+1]]%12,R=.5-p*p-x*x;R<0?n=0:(R*=R,n=R*R*this._dot(this.grad3[P],p,x));let L=.5-v*v-M*M;L<0?i=0:(L*=L,i=L*L*this._dot(this.grad3[_],v,M));let N=.5-y*y-w*w;return N<0?s=0:(N*=N,s=N*N*this._dot(this.grad3[b],y,w)),70*(n+i+s)}noise3d(t,e,n){let i,s,r,a,c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),d=Math.floor(n+c),f=1/6,p=(h+u+d)*f,x=h-p,m=u-p,g=d-p,v=t-x,M=e-m,y=n-g,w,S,A,P,_,b;v>=M?M>=y?(w=1,S=0,A=0,P=1,_=1,b=0):v>=y?(w=1,S=0,A=0,P=1,_=0,b=1):(w=0,S=0,A=1,P=1,_=0,b=1):M<y?(w=0,S=0,A=1,P=0,_=1,b=1):v<y?(w=0,S=1,A=0,P=0,_=1,b=1):(w=0,S=1,A=0,P=1,_=1,b=0);let R=v-w+f,L=M-S+f,N=y-A+f,B=v-P+2*f,F=M-_+2*f,D=y-b+2*f,K=v-1+3*f,V=M-1+3*f,J=y-1+3*f,ut=h&255,gt=u&255,lt=d&255,Wt=this.perm[ut+this.perm[gt+this.perm[lt]]]%12,Yt=this.perm[ut+w+this.perm[gt+S+this.perm[lt+A]]]%12,Xt=this.perm[ut+P+this.perm[gt+_+this.perm[lt+b]]]%12,q=this.perm[ut+1+this.perm[gt+1+this.perm[lt+1]]]%12,I=.6-v*v-M*M-y*y;I<0?i=0:(I*=I,i=I*I*this._dot3(this.grad3[Wt],v,M,y));let tt=.6-R*R-L*L-N*N;tt<0?s=0:(tt*=tt,s=tt*tt*this._dot3(this.grad3[Yt],R,L,N));let et=.6-B*B-F*F-D*D;et<0?r=0:(et*=et,r=et*et*this._dot3(this.grad3[Xt],B,F,D));let ht=.6-K*K-V*V-J*J;return ht<0?a=0:(ht*=ht,a=ht*ht*this._dot3(this.grad3[q],K,V,J)),32*(i+s+r+a)}noise4d(t,e,n,i){let s=this.grad4,r=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,f,p,x=(t+e+n+i)*l,m=Math.floor(t+x),g=Math.floor(e+x),v=Math.floor(n+x),M=Math.floor(i+x),y=(m+g+v+M)*c,w=m-y,S=g-y,A=v-y,P=M-y,_=t-w,b=e-S,R=n-A,L=i-P,N=_>b?32:0,B=_>R?16:0,F=b>R?8:0,D=_>L?4:0,K=b>L?2:0,V=R>L?1:0,J=N+B+F+D+K+V,ut=r[J][0]>=3?1:0,gt=r[J][1]>=3?1:0,lt=r[J][2]>=3?1:0,Wt=r[J][3]>=3?1:0,Yt=r[J][0]>=2?1:0,Xt=r[J][1]>=2?1:0,q=r[J][2]>=2?1:0,I=r[J][3]>=2?1:0,tt=r[J][0]>=1?1:0,et=r[J][1]>=1?1:0,ht=r[J][2]>=1?1:0,It=r[J][3]>=1?1:0,ee=_-ut+c,O=b-gt+c,re=R-lt+c,kt=L-Wt+c,Vt=_-Yt+2*c,At=b-Xt+2*c,fe=R-q+2*c,zt=L-I+2*c,ne=_-tt+3*c,Ue=b-et+3*c,Ne=R-ht+3*c,z=L-It+3*c,T=_-1+4*c,j=b-1+4*c,at=R-1+4*c,ft=L-1+4*c,H=m&255,nt=g&255,Z=v&255,Q=M&255,dt=a[H+a[nt+a[Z+a[Q]]]]%32,st=a[H+ut+a[nt+gt+a[Z+lt+a[Q+Wt]]]]%32,pt=a[H+Yt+a[nt+Xt+a[Z+q+a[Q+I]]]]%32,Nt=a[H+tt+a[nt+et+a[Z+ht+a[Q+It]]]]%32,Et=a[H+1+a[nt+1+a[Z+1+a[Q+1]]]]%32,xt=.6-_*_-b*b-R*R-L*L;xt<0?h=0:(xt*=xt,h=xt*xt*this._dot4(s[dt],_,b,R,L));let Ht=.6-ee*ee-O*O-re*re-kt*kt;Ht<0?u=0:(Ht*=Ht,u=Ht*Ht*this._dot4(s[st],ee,O,re,kt));let G=.6-Vt*Vt-At*At-fe*fe-zt*zt;G<0?d=0:(G*=G,d=G*G*this._dot4(s[pt],Vt,At,fe,zt));let vt=.6-ne*ne-Ue*Ue-Ne*Ne-z*z;vt<0?f=0:(vt*=vt,f=vt*vt*this._dot4(s[Nt],ne,Ue,Ne,z));let Mt=.6-T*T-j*j-at*at-ft*ft;return Mt<0?p=0:(Mt*=Mt,p=Mt*Mt*this._dot4(s[Et],T,j,at,ft)),27*(h+u+d+f+p)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,i){return t[0]*e+t[1]*n+t[2]*i}_dot4(t,e,n,i,s){return t[0]*e+t[1]*n+t[2]*i+t[3]*s}};var gr=class o extends An{constructor(t,e,n=512,i=512,s,r,a){super(),this.width=n,this.height=i,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=_0(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Xe(this.width,this.height,{type:rn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Ae({defines:Object.assign({},Ta.defines),uniforms:dn.clone(Ta.uniforms),vertexShader:Ta.vertexShader,fragmentShader:Ta.fragmentShader,blending:on,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ea,this.normalMaterial.blending=on,this.pdMaterial=new Ae({defines:Object.assign({},Ra.defines),uniforms:dn.clone(Ra.uniforms),vertexShader:Ra.vertexShader,fragmentShader:Ra.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Ae({defines:Object.assign({},Aa.defines),uniforms:dn.clone(Aa.uniforms),vertexShader:Aa.vertexShader,fragmentShader:Aa.fragmentShader,blending:on}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Ae({uniforms:dn.clone(Ki.uniforms),vertexShader:Ki.vertexShader,fragmentShader:Ki.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ha,blendDst:yo,blendEquation:si,blendSrcAlpha:ca,blendDstAlpha:yo,blendEquationAlpha:si}),this.blendMaterial=new Ae({uniforms:dn.clone(xh.uniforms),vertexShader:xh.vertexShader,fragmentShader:xh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:jl,blendSrc:ha,blendDst:yo,blendEquation:si,blendSrcAlpha:ca,blendDstAlpha:yo,blendEquationAlpha:si}),this._fsQuad=new _i(null),this._originalClearColor=new Tt,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new fo,this.depthTexture.format=Vs,this.depthTexture.type=Hs,this.normalRenderTarget=new Xe(this.width,this.height,{minFilter:sn,magFilter:sn,type:rn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,i=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=kd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case o.OUTPUT.Off:break;case o.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=on,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case o.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case o.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case o.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case o.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case o.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=on,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,i,s){t.getClearColor(this._originalClearColor);let r=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i!=null&&(t.setClearColor(i),t.setClearAlpha(s||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(r)}_renderOverride(t,e,n,i,s){t.getClearColor(this._originalClearColor);let r=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i=e.clearColor||i,s=e.clearAlpha||s,i!=null&&(t.setClearColor(i),t.setClearAlpha(s||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(r)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new vh,n=t*t*4,i=new Uint8Array(n);for(let r=0;r<t;r++)for(let a=0;a<t;a++){let l=r,c=a;i[(r*t+a)*4]=(e.noise(l,c)*.5+.5)*255,i[(r*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,i[(r*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,i[(r*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let s=new Ls(i,t,t,qn,ai);return s.wrapS=En,s.wrapT=En,s.needsUpdate=!0,s}};gr.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var S0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Tt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var xr=class o extends An{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new wt(t.x,t.y):new wt(256,256),this.clearColor=new Tt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Xe(s,r,{type:rn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Xe(s,r,{type:rn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Xe(s,r,{type:rn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),r=Math.round(r/2)}let a=S0;this.highPassUniforms=dn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ae({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new wt(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=dn.clone(Ki.uniforms),this.blendMaterial=new Ae({uniforms:this.copyUniforms,vertexShader:Ki.vertexShader,fragmentShader:Ki.fragmentShader,blending:vo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Tt,this._oldClearAlpha=1,this._basic=new Ln,this._fsQuad=new _i(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new wt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=o.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=o.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ae({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new wt(.5,.5)},direction:{value:new wt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new Ae({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};xr.BlurDirectionX=new wt(1,0);xr.BlurDirectionY=new wt(0,1);var Ca={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var yh=class extends An{constructor(){super(),this.uniforms=dn.clone(Ca.uniforms),this.material=new ta({name:Ca.name,uniforms:this.uniforms,vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader}),this._fsQuad=new _i(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ge.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ic?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===oc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===sr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ac?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===lc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===rc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Pa={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new wt(1/1024,1/512)}},vertexShader:`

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

		}`},Ia={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new wt(1/1024,1/512)}},vertexShader:`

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

		}`},Mh={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new wt(1/1024,1/512)}},vertexShader:`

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

		}`};var bh=class extends An{constructor(){super(),this._edgesRT=new Xe(1,1,{depthBuffer:!1,type:rn}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new Xe(1,1,{depthBuffer:!1,type:rn}),this._weightsRT.texture.name="SMAAPass.weights";let t=this,e=new Image;e.src=this._getAreaTexture(),e.onload=function(){t._areaTexture.needsUpdate=!0},this._areaTexture=new bn,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=e,this._areaTexture.minFilter=oi,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){t._searchTexture.needsUpdate=!0},this._searchTexture=new bn,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=n,this._searchTexture.magFilter=sn,this._searchTexture.minFilter=sn,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=dn.clone(Pa.uniforms),this._materialEdges=new Ae({defines:Object.assign({},Pa.defines),uniforms:this._uniformsEdges,vertexShader:Pa.vertexShader,fragmentShader:Pa.fragmentShader}),this._uniformsWeights=dn.clone(Ia.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new Ae({defines:Object.assign({},Ia.defines),uniforms:this._uniformsWeights,vertexShader:Ia.vertexShader,fragmentShader:Ia.fragmentShader}),this._uniformsBlend=dn.clone(Mh.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new Ae({uniforms:this._uniformsBlend,vertexShader:Mh.vertexShader,fragmentShader:Mh.fragmentShader}),this._fsQuad=new _i(null)}render(t,e,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,t.setRenderTarget(this._edgesRT),this.clear&&t.clear(),this._fsQuad.render(t),this._fsQuad.material=this._materialWeights,t.setRenderTarget(this._weightsRT),this.clear&&t.clear(),this._fsQuad.render(t),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(),this._fsQuad.render(t))}setSize(t,e){this._edgesRT.setSize(t,e),this._weightsRT.setSize(t,e),this._materialEdges.uniforms.resolution.value.set(1/t,1/e),this._materialWeights.uniforms.resolution.value.set(1/t,1/e),this._materialBlend.uniforms.resolution.value.set(1/t,1/e)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}};var wh=class extends uo{constructor(){super();let t=new De;t.deleteAttribute("uv");let e=new _t({side:Tn}),n=new _t,i=new Vi(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new $(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new cs(t,n,6),a=new $t;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),r.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),r.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),r.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),r.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),r.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),r.setMatrixAt(5,a.matrix),this.add(r);let l=new $(t,vr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new $(t,vr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new $(t,vr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new $(t,vr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new $(t,vr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new $(t,vr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function vr(o){return new na({color:0,emissive:16777215,emissiveIntensity:o})}var Na=new U;function Si(o,t,e,n,i,s){let r=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;Na.copy(t),Na[n]=0,Na.normalize();let c=.5*r/(r+a),h=1-Na.angleTo(o)/l;return Math.sign(Na[e])===1?h*c:a/(r+a)+c+c*(1-h)}var zn=class o extends De{constructor(t=1,e=1,n=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,h=new U(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,x=new U,m=.5/r;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*s,u[g+1]=h.y*Math.sign(l.y)+c.y*s,u[g+2]=h.z*Math.sign(l.z)+c.z*s,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[v+0]=Si(x,c,"z","y",s,n),f[v+1]=1-Si(x,c,"y","z",s,e);break;case 1:x.set(-1,0,0),f[v+0]=1-Si(x,c,"z","y",s,n),f[v+1]=1-Si(x,c,"y","z",s,e);break;case 2:x.set(0,1,0),f[v+0]=1-Si(x,c,"x","z",s,t),f[v+1]=Si(x,c,"z","x",s,n);break;case 3:x.set(0,-1,0),f[v+0]=1-Si(x,c,"x","z",s,t),f[v+1]=1-Si(x,c,"z","x",s,n);break;case 4:x.set(0,0,1),f[v+0]=1-Si(x,c,"x","y",s,t),f[v+1]=1-Si(x,c,"y","x",s,e);break;case 5:x.set(0,0,-1),f[v+0]=Si(x,c,"x","y",s,t),f[v+1]=1-Si(x,c,"y","x",s,e);break}}static fromJSON(t){return new o(t.width,t.height,t.depth,t.segments,t.radius)}};var Ah={};gm(Ah,{artTexture:()=>Mr,beachView:()=>hw,blobTexture:()=>Po,cityView:()=>lw,fabric:()=>gn,fbm:()=>Fn,leafTexture:()=>Th,marble:()=>Vd,paperTexture:()=>za,pawTexture:()=>Wd,plaster:()=>Eh,rand:()=>rt,rug:()=>Gd,screenTexture:()=>qd,setSeed:()=>aw,snowView:()=>uw,solidNoise:()=>cw,stoneTiles:()=>yr,vnoise:()=>Hd,woodFloor:()=>Da});var Sh=1337;function rt(){return Sh=Sh*16807%2147483647,(Sh-1)/2147483646}function aw(o){Sh=o}function _h(o,t){let e=o*374761393+t*668265263;return e=(e^e>>>13)*1274126177,e=e^e>>>16,(e>>>0)/4294967295}function E0(o){return o*o*(3-2*o)}function Hd(o,t,e=1e9,n=1e9){let i=Math.floor(o),s=Math.floor(t),r=o-i,a=t-s,l=(i%e+e)%e,c=((i+1)%e+e)%e,h=(s%n+n)%n,u=((s+1)%n+n)%n,d=_h(l,h),f=_h(c,h),p=_h(l,u),x=_h(c,u),m=E0(r),g=E0(a);return d+(f-d)*m+(p-d)*g+(d-f-p+x)*m*g}function Fn(o,t,e=5,n=1e9,i=1e9){let s=0,r=.5,a=1,l=0;for(let c=0;c<e;c++)s+=r*Hd(o*a,t*a,n*a,i*a),l+=r,r*=.5,a*=2;return s/l}function _n(o,t){let e=document.createElement("canvas");return e.width=o,e.height=t,e}function Yn(o,{srgb:t=!0,repeat:e=[1,1],aniso:n=8}={}){let i=new wn(o);return i.wrapS=i.wrapT=En,i.repeat.set(e[0],e[1]),i.anisotropy=n,t&&(i.colorSpace=Te),i.generateMipmaps=!0,i.minFilter=Wi,i}function La(o,t,e,n=2){let i=_n(t,e),s=i.getContext("2d"),r=s.createImageData(t,e),a=r.data;for(let l=0;l<e;l++)for(let c=0;c<t;c++){let h=o[l*t+(c-1+t)%t],u=o[l*t+(c+1)%t],d=o[(l-1+e)%e*t+c],f=o[(l+1)%e*t+c],p=(h-u)*n,x=(f-d)*n,m=1,g=Math.hypot(p,x,m);p/=g,x/=g,m/=g;let v=(l*t+c)*4;a[v]=(p*.5+.5)*255,a[v+1]=(x*.5+.5)*255,a[v+2]=(m*.5+.5)*255,a[v+3]=255}return s.putImageData(r,0,0),i}function T0(o,t,e,n=i=>i){let i=_n(t,e),s=i.getContext("2d"),r=s.createImageData(t,e),a=r.data;for(let l=0;l<t*e;l++){let c=Math.max(0,Math.min(255,n(o[l])*255));a[l*4]=a[l*4+1]=a[l*4+2]=c,a[l*4+3]=255}return s.putImageData(r,0,0),i}function Da(o=1024){let t=o,e=o,n=_n(t,e),i=n.getContext("2d"),s=i.createImageData(t,e),r=s.data,a=new Float32Array(t*e),l=new Float32Array(t*e),c=6,h=t/c,u=e/1,d=[0,.37,.71,.18,.55,.86],f=[];for(let p=0;p<c*3;p++)f.push([.88+rt()*.24,rt(),rt()]);for(let p=0;p<e;p++)for(let x=0;x<t;x++){let m=Math.floor(x/h),g=(x-m*h)/h,v=(p/e+d[m])%1,M=Math.floor(v*2),y=v*2%1,w=f[(m*2+M)%f.length],S=(x+w[1]*500)/t*40,A=(p+w[2]*900)/e*2.5,P=Fn(S*.15,A*2,3)*6,_=Math.sin((S+P)*3.1)*.5+.5,b=Fn(x/t*160,p/e*6,3),R=.55+.25*Math.pow(_,3)+.2*b,L=Hd(x/t*6+w[1]*10,p/e*3+w[2]*10);L>.86&&(R-=(L-.86)*3);let N=.64*w[0],B=.45*w[0],F=.29*w[0],D=.72+.38*R;N*=D,B*=D,F*=D;let K=Math.min(g,1-g)*h,V=Math.min(y,1-y)*(e/2),J=.6+.1*b+.05*_;K<1.5||V<1.5?(N*=.35,B*=.35,F*=.35,J=.1):(K<4||V<4)&&(J-=.15,N*=.85,B*=.85,F*=.85);let ut=(p*t+x)*4;r[ut]=Math.min(255,N*255),r[ut+1]=Math.min(255,B*255),r[ut+2]=Math.min(255,F*255),r[ut+3]=255,a[p*t+x]=J,l[p*t+x]=.38+.18*b+(K<4?.3:0)-.08*_}return i.putImageData(s,0,0),{map:Yn(n),normalMap:Yn(La(a,t,e,3),{srgb:!1}),roughnessMap:Yn(T0(l,t,e),{srgb:!1})}}function yr(o=512,t=2,e=[.78,.77,.74]){let n=o,i=o,s=_n(n,i),r=s.getContext("2d"),a=r.createImageData(n,i),l=a.data,c=new Float32Array(n*i),h=new Float32Array(n*i),u=n/t;for(let d=0;d<i;d++)for(let f=0;f<n;f++){let p=Fn(f/n*6,d/i*6,5,6,6),x=Fn(f/n*3+p*2,d/i*3,4,3,3),m=Math.pow(1-Math.abs(Math.sin((f/n+d/i+x*.8)*9)),18),g=f%u,v=d%u,M=Math.min(g,u-g,v,u-v)<2,y=.94+.08*p-.18*m,w=e[0]*y,S=e[1]*y,A=e[2]*y,P=.7+p*.05;M&&(w=.55,S=.54,A=.52,P=.2);let _=(d*n+f)*4;l[_]=w*255,l[_+1]=S*255,l[_+2]=A*255,l[_+3]=255,c[d*n+f]=P,h[d*n+f]=M?.9:.22+.15*p}return r.putImageData(a,0,0),{map:Yn(s),normalMap:Yn(La(c,n,i,2),{srgb:!1}),roughnessMap:Yn(T0(h,n,i),{srgb:!1})}}function Vd(o=512){let t=o,e=o,n=_n(t,e),i=n.getContext("2d"),s=i.createImageData(t,e),r=s.data;for(let a=0;a<e;a++)for(let l=0;l<t;l++){let c=Fn(l/t*4,a/e*4,6,4,4),h=Math.sin((l/t*2+a/e*1+c*3.2)*Math.PI*2),d=.95-(Math.pow(1-Math.abs(h),14)*.5+Math.pow(1-Math.abs(Math.sin((l/t*5-a/e*3+c*4)*6.28)),40)*.3)*.45+(c-.5)*.05,f=(a*t+l)*4;r[f]=d*242,r[f+1]=d*240,r[f+2]=d*236,r[f+3]=255}return i.putImageData(s,0,0),{map:Yn(n)}}function gn(o=[.55,.56,.52],t=512,e=90){let n=t,i=t,s=_n(n,i),r=s.getContext("2d"),a=r.createImageData(n,i),l=a.data,c=new Float32Array(n*i);for(let h=0;h<i;h++)for(let u=0;u<n;u++){let d=u/n*e*Math.PI,f=h/i*e*Math.PI,p=Math.sin(d)*.5+.5,x=Math.sin(f)*.5+.5,g=(Math.floor(u/n*e)+Math.floor(h/i*e))%2?p:x,v=Fn(u/n*30,h/i*200,3,30,200)*.6+Fn(u/n*200,h/i*30,3,200,30)*.4,M=.78+.2*g+.12*(v-.5)+.06*(Fn(u/n*5,h/i*5,3,5,5)-.5),y=(h*n+u)*4;l[y]=Math.min(255,o[0]*M*255),l[y+1]=Math.min(255,o[1]*M*255),l[y+2]=Math.min(255,o[2]*M*255),l[y+3]=255,c[h*n+u]=g*.7+v*.3}return r.putImageData(a,0,0),{map:Yn(s),normalMap:Yn(La(c,n,i,1.6),{srgb:!1})}}function Eh(o=[.93,.92,.89],t=512){let e=t,n=t,i=_n(e,n),s=i.getContext("2d"),r=s.createImageData(e,n),a=r.data,l=new Float32Array(e*n);for(let c=0;c<n;c++)for(let h=0;h<e;h++){let u=Fn(h/e*16,c/n*16,5,16,16),d=.97+(u-.5)*.06,f=(c*e+h)*4;a[f]=o[0]*d*255,a[f+1]=o[1]*d*255,a[f+2]=o[2]*d*255,a[f+3]=255,l[c*e+h]=u}return s.putImageData(r,0,0),{map:Yn(i),normalMap:Yn(La(l,e,n,.6),{srgb:!1})}}function Gd(o=1024){let t=o,e=o,n=_n(t,e),i=n.getContext("2d"),s=i.createImageData(t,e),r=s.data,a=new Float32Array(t*e);for(let l=0;l<e;l++)for(let c=0;c<t;c++){let h=c/t,u=l/e,d=Fn(h*300,u*300,2)*.6+Fn(h*60,u*60,3)*.4,f=Math.sin((h*3+Math.sin(u*7)*.12)*Math.PI*2),p=Math.min(h,1-h,u,1-u),x;p<.035?x=[.18,.17,.16]:p<.045?x=[.82,.78,.7]:f>.82?x=[.62,.42,.3]:f<-.88?x=[.3,.33,.32]:x=[.84,.8,.72];let m=.78+.35*d,g=(l*t+c)*4;r[g]=Math.min(255,x[0]*m*255),r[g+1]=Math.min(255,x[1]*m*255),r[g+2]=Math.min(255,x[2]*m*255),r[g+3]=255,a[l*t+c]=d}return i.putImageData(s,0,0),{map:Yn(n,{repeat:[1,1]}),normalMap:Yn(La(a,t,e,3),{srgb:!1,repeat:[1,1]})}}function lw(o=3072,t=1152){let e=_n(o,t),n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#8fb8e6"),i.addColorStop(.55,"#cfe0ee"),i.addColorStop(.8,"#eee6da"),i.addColorStop(1,"#d9d2c6"),n.fillStyle=i,n.fillRect(0,0,o,t);for(let c=0;c<26;c++){let h=rt()*o,u=rt()*t*.4,d=40+rt()*120,f=n.createRadialGradient(h,u,0,h,u,d);f.addColorStop(0,"rgba(255,255,255,0.55)"),f.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=f,n.beginPath(),n.ellipse(h,u,d*2.2,d*.6,0,0,7),n.fill()}let s=[[196,188,172],[150,160,172],[120,132,150],[176,150,128],[210,206,198],[96,112,130]],r=[212,222,232],a=[[.6,.62,1.25],[.7,.38,1],[.83,.1,.8]];for(let[c,h,u]of a){let d=-20;for(;d<o;){let p=50+rt()*140,x=t*(.1+rt()*.42)*u,m=s[Math.floor(rt()*s.length)],g=(b,R)=>`rgb(${(b[0]*(1-h)+r[0]*h)*R|0},${(b[1]*(1-h)+r[1]*h)*R|0},${(b[2]*(1-h)+r[2]*h)*R|0})`,v=t*c-x,M=p*(.18+rt()*.12),y=n.createLinearGradient(0,v,0,t*c);y.addColorStop(0,g(m,1.06)),y.addColorStop(1,g(m,.9)),n.fillStyle=y,n.fillRect(d,v,p-M,x+t),n.fillStyle=g(m,.72+h*.2),n.fillRect(d+p-M,v,M,x+t),n.fillStyle=g(m,.8),n.fillRect(d+p*.2,v-6,p*.25,6);let w=rt()<.35,S=w?7:5,A=w?8:6,P=w?9:10,_=w?11:13;for(let b=v+7;b<t*c;b+=_)for(let R=d+5;R<d+p-6;R+=P){let L=R>d+p-M,N=rt()<.04,B=1-(b-v)/(x+1)*.3,F=N?250:(150+60*B)*(L?.7:1),D=N?220:(175+55*B)*(L?.72:1),K=N?160:(200+45*B)*(L?.75:1);n.fillStyle=g([F,D,K],1),n.fillRect(R,b,S,A)}n.globalAlpha=.12,n.fillStyle="#000";for(let b=v+7+A;b<t*c;b+=_)n.fillRect(d,b,p,1);n.globalAlpha=1,d+=p+rt()*14}let f=n.createLinearGradient(0,t*c-t*.15,0,t*c);f.addColorStop(0,"rgba(220,228,236,0)"),f.addColorStop(1,`rgba(220,228,236,${.35*h+.1})`),n.fillStyle=f,n.fillRect(0,t*c-t*.15,o,t*.15)}n.globalAlpha=1;for(let c=0;c<60;c++){let h=rt()*o,u=t*(.86+rt()*.08),d=20+rt()*40;n.fillStyle=`rgba(${60+rt()*30},${85+rt()*30},${50+rt()*20},0.95)`,n.beginPath(),n.arc(h,u,d,0,7),n.fill()}let l=new wn(e);return l.colorSpace=Te,l.anisotropy=8,l}function cw(o,t=256,e=8,n=.1){let i=t,s=_n(i,i),r=s.getContext("2d"),a=r.createImageData(i,i),l=a.data;for(let c=0;c<i;c++)for(let h=0;h<i;h++){let d=1+(Fn(h/i*e,c/i*e,4,e,e)-.5)*n*2,f=(c*i+h)*4;l[f]=Math.min(255,o[0]*d*255),l[f+1]=Math.min(255,o[1]*d*255),l[f+2]=Math.min(255,o[2]*d*255),l[f+3]=255}return r.putImageData(a,0,0),Yn(s)}function Po(o,t=256,e=.35,n=0){let i=t,s=_n(i,i),r=s.getContext("2d"),a=r.createImageData(i,i),l=a.data,c=rt()*100,h=rt()*100;for(let d=0;d<i;d++)for(let f=0;f<i;f++){let p=f/i-.5,x=d/i-.5,m=Math.atan2(x,p),g=Math.hypot(p,x)*2,v=.7+e*(Fn(Math.cos(m)*2+c,Math.sin(m)*2+h,4)-.5)*2,M=Math.max(0,Math.min(1,(v-g)*6)),y=Fn(p*20+c,x*20+h,4);n&&(M*=y>.5-n*.3?1:.3);let w=(d*i+f)*4;l[w]=o[0]*255*(.8+.4*y),l[w+1]=o[1]*255*(.8+.4*y),l[w+2]=o[2]*255*(.8+.4*y),l[w+3]=M*255}r.putImageData(a,0,0);let u=new wn(s);return u.colorSpace=Te,u}function Wd(){let t=_n(128,128),e=t.getContext("2d");e.fillStyle="rgba(70,50,30,0.85)",e.beginPath(),e.ellipse(64,80,26,22,0,0,7),e.fill();for(let[i,s,r]of[[30,44,11],[52,30,11],[76,30,11],[98,44,11]])e.beginPath(),e.ellipse(i,s,r*.85,r,0,0,7),e.fill();let n=new wn(t);return n.colorSpace=Te,n}function Th(){let t=_n(256,256),e=t.getContext("2d"),n=e.createLinearGradient(0,0,256,256);n.addColorStop(0,"#3f6b2c"),n.addColorStop(1,"#25451b"),e.fillStyle=n,e.beginPath(),e.moveTo(128,6),e.bezierCurveTo(230,40,240,170,128,250),e.bezierCurveTo(16,170,26,40,128,6),e.fill(),e.strokeStyle="rgba(190,210,140,0.55)",e.lineWidth=3,e.beginPath(),e.moveTo(128,10),e.lineTo(128,248),e.stroke(),e.lineWidth=1.5;for(let s=0;s<9;s++){let r=40+s*22;e.beginPath(),e.moveTo(128,r),e.quadraticCurveTo(160,r-6,200-s*4,r-22),e.stroke(),e.beginPath(),e.moveTo(128,r),e.quadraticCurveTo(96,r-6,56+s*4,r-22),e.stroke()}let i=new wn(t);return i.colorSpace=Te,i}function za(){let t=_n(256,64),e=t.getContext("2d");e.fillStyle="#f4f2ee",e.fillRect(0,0,256,64),e.fillStyle="rgba(0,0,0,0.05)";for(let i=0;i<256;i+=8)for(let s=4;s<64;s+=8)e.beginPath(),e.arc(i+4,s,1.4,0,7),e.fill();e.fillStyle="rgba(0,0,0,0.08)";for(let i=0;i<256;i+=64)e.fillRect(i,0,1,64);let n=new wn(t);return n.colorSpace=Te,n.wrapS=En,n}function Mr(o=0){let n=_n(512,640),i=n.getContext("2d");if(i.fillStyle="#efe9df",i.fillRect(0,0,512,640),o===0){let r=["#c96f4a","#2f4a5a","#e0b65a","#8aa39b"];for(let a=0;a<7;a++)i.fillStyle=r[a%4],i.globalAlpha=.85,i.beginPath(),i.arc(80+rt()*350,80+rt()*480,40+rt()*110,0,7),i.fill()}else{i.strokeStyle="#222",i.lineWidth=6,i.globalAlpha=.9,i.beginPath(),i.moveTo(40,500);for(let r=0;r<12;r++)i.lineTo(40+r*40,300+Math.sin(r*1.3)*120);i.stroke(),i.fillStyle="#c4553b",i.beginPath(),i.arc(360,180,70,0,7),i.fill()}let s=new wn(n);return s.colorSpace=Te,s}function qd(){let e=_n(512,288),n=e.getContext("2d"),i=n.createLinearGradient(0,0,512,288);i.addColorStop(0,"#0d1a2a"),i.addColorStop(1,"#1d3550"),n.fillStyle=i,n.fillRect(0,0,512,288),n.fillStyle="rgba(255,255,255,0.85)",n.font="bold 30px sans-serif",n.fillText("SQUIRREL TV",40,70),n.font="20px sans-serif",n.fillStyle="rgba(255,255,255,0.6)",n.fillText("24/7 \xB7 live from the park",40,104),n.fillStyle="#8a5a35",n.beginPath(),n.ellipse(360,200,50,34,0,0,7),n.fill(),n.beginPath(),n.ellipse(310,160,40,70,-.6,0,7),n.fill();let s=new wn(e);return s.colorSpace=Te,s}function hw(o=3072,t=1152){let e=_n(o,t),n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,t*.62);i.addColorStop(0,"#5f9fd8"),i.addColorStop(.7,"#a9d0ec"),i.addColorStop(1,"#e6eef0"),n.fillStyle=i,n.fillRect(0,0,o,t);for(let c=0;c<22;c++){let h=rt()*o,u=t*(.08+rt()*.38),d=30+rt()*110,f=n.createRadialGradient(h,u,0,h,u,d);f.addColorStop(0,"rgba(255,255,255,0.7)"),f.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=f,n.beginPath(),n.ellipse(h,u,d*2.6,d*.5,0,0,7),n.fill()}let s=t*.6,r=n.createLinearGradient(0,s,0,t*.82);r.addColorStop(0,"#2f6f9e"),r.addColorStop(.55,"#3f97b0"),r.addColorStop(1,"#7fd0cf"),n.fillStyle=r,n.fillRect(0,s,o,t*.22);for(let c=0;c<1800;c++){let h=s+Math.pow(rt(),1.6)*t*.22,u=4+(h-s)*.12*rt();n.fillStyle=`rgba(255,255,255,${.15+rt()*.35})`,n.fillRect(rt()*o,h,u,1+(h-s)/120)}for(let c=0;c<3;c++){n.fillStyle=`rgba(255,255,255,${.55-c*.15})`,n.beginPath();let h=t*(.815+c*.012);n.moveTo(0,h);for(let u=0;u<=o;u+=24)n.lineTo(u,h+Math.sin(u*.01+c)*4+(rt()-.5)*3);n.lineTo(o,h+8),n.lineTo(0,h+8),n.fill()}let a=n.createLinearGradient(0,t*.83,0,t);a.addColorStop(0,"#e9d7b4"),a.addColorStop(1,"#d8c094"),n.fillStyle=a,n.fillRect(0,t*.83,o,t*.17);for(let c=0;c<900;c++){let h=rt()*o,u=t*(.9+rt()*.1),d=18+rt()*40;n.strokeStyle=`rgba(${110+rt()*50},${130+rt()*40},${70+rt()*30},0.9)`,n.lineWidth=1.5,n.beginPath(),n.moveTo(h,u),n.quadraticCurveTo(h+(rt()-.5)*20,u-d*.6,h+(rt()-.5)*30,u-d),n.stroke()}let l=new wn(e);return l.colorSpace=Te,l.anisotropy=8,l}function uw(o=3072,t=1152){let e=_n(o,t),n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,t*.7);i.addColorStop(0,"#7b95b8"),i.addColorStop(.6,"#c3cfdc"),i.addColorStop(1,"#efe3d6"),n.fillStyle=i,n.fillRect(0,0,o,t);let s=(l,c,h,u,d)=>{n.fillStyle=h,n.beginPath(),n.moveTo(0,t);let f=[];for(let p=0;p<=o;p+=16){let x=Fn(p/o*d,l*3,5)-.5,m=t*l-c*t*(.5+x*1.6+Math.sin(p/o*9+d)*.2);f.push([p,m]),n.lineTo(p,m)}if(n.lineTo(o,t),n.fill(),u){n.fillStyle="rgba(248,250,252,0.92)";for(let[p,x]of f){let m=t*l-x;m>c*t*.55&&n.fillRect(p-8,x,17,(m-c*t*.55)*.8+4)}}};s(.5,.3,"#8d9bb0",!0,3.1),s(.62,.22,"#71819a",!0,5.7),s(.78,.1,"#e9eef3",!1,8.3);for(let l=0;l<260;l++){let c=rt()*o,h=t*(.74+rt()*.26),u=40+(h/t-.7)*380*(.6+rt()*.5),d=28+rt()*20;n.fillStyle=`rgb(${d},${d+22},${d+14})`,n.beginPath(),n.moveTo(c,h-u),n.lineTo(c-u*.26,h),n.lineTo(c+u*.26,h),n.fill(),n.fillStyle="rgba(245,248,252,0.85)";for(let f=1;f<4;f++){let p=h-u+u*f*.25;n.beginPath(),n.moveTo(c,p-u*.08),n.lineTo(c-u*.06*f,p),n.lineTo(c+u*.06*f,p),n.fill()}}let r=n.createLinearGradient(0,t*.9,0,t);r.addColorStop(0,"rgba(240,244,248,0)"),r.addColorStop(1,"rgba(240,244,248,1)"),n.fillStyle=r,n.fillRect(0,t*.9,o,t*.1);let a=new wn(e);return a.colorSpace=Te,a.anisotropy=8,a}var ci=(o=0,t=0,e=0)=>new U(o,t,e),ze=o=>new U(o.x,o.y,o.z),Rh=class{constructor(t,e,n,i){this.scene=t,this.world=e,this.mats=n,this.emit=i,this.list=[],this.shards=[],this.maxShards=260,this.time=0}add(t){let e={...t,broken:!1,held:!1,knocked:!1,chewed:0,scored:{},id:this.list.length},n=t.mesh;n.traverse(r=>{r.isMesh&&(r.castShadow=t.castShadow!==!1,r.receiveShadow=!0)}),this.scene.add(n);let i=new qt({mass:t.mass??1,material:t.physMat||this.mats.prop,linearDamping:t.linDamp??.05,angularDamping:t.angDamp??.1}),s=0;if(t.shapes.length&&t.autoCom!==!1){for(let r of t.shapes)s+=r.offset?r.offset[1]:0;s/=t.shapes.length,Math.abs(s)<.02&&(s=0)}e.com=ci(0,s,0);for(let r of t.shapes){let a=r.offset||[0,0,0];i.addShape(r.shape,new E(a[0],a[1]-s,a[2]),r.quat)}return i.position.set(t.pos[0],t.pos[1]+s,t.pos[2]),t.rotY&&i.quaternion.setFromEuler(0,t.rotY,0),t.quat&&i.quaternion.copy(t.quat),i.allowSleep=!0,i.sleepSpeedLimit=.08,i.sleepTimeLimit=.6,i.userData={prop:e},this.world.addBody(i),i.sleep(),e.body=i,e.startPos=ci(t.pos[0],t.pos[1]+s,t.pos[2]),e.lastSafe=0,i.addEventListener("collide",r=>this.onCollide(e,r)),this.list.push(e),this.sync(e),e}sync(t){t.mesh.quaternion.copy(t.body.quaternion),t.mesh.position.copy(t.body.position),t.com&&t.com.y&&t.mesh.position.sub(t.com.clone().applyQuaternion(t.mesh.quaternion))}bodyFromMesh(t){let e=t.com?t.com.clone().applyQuaternion(t.mesh.quaternion):ci();t.body.position.set(t.mesh.position.x+e.x,t.mesh.position.y+e.y,t.mesh.position.z+e.z),t.body.quaternion.set(t.mesh.quaternion.x,t.mesh.quaternion.y,t.mesh.quaternion.z,t.mesh.quaternion.w)}onCollide(t,e){if(t.broken||t.held||!t.breakable||this.time<1.5)return;let n=Math.abs(e.contact.getImpactVelocityAlongNormal());n>t.breakable.threshold&&(t.pendingBreak=Math.max(t.pendingBreak||0,n))}upness(t){let e=new E(0,1,0);return t.body.quaternion.vmult(e).y}update(t){this.time+=t;for(let e of this.list)if(!e.removed){if(e.pendingBreak){this.shatter(e,e.pendingBreak),e.pendingBreak=0;continue}if(e.held||this.sync(e),!e.knocked&&!e.held&&e.knock){let n=e.body.position.distanceTo(new E(e.startPos.x,e.startPos.y,e.startPos.z)),i=e.startPos.y-e.body.position.y>.25,s=this.upness(e)<.45;(e.knock.tip&&s||e.knock.fall&&i||e.knock.move&&n>e.knock.move)&&(e.knocked=!0,this.emit("knock",e))}e.body.position.y<-2&&(e.body.position.set(e.startPos.x,1,e.startPos.z),e.body.velocity.setZero())}for(let e of this.shards)(e.body.sleepState!==qt.SLEEPING||e.held)&&(e.held||(e.mesh.position.copy(e.body.position),e.mesh.quaternion.copy(e.body.quaternion)))}shatter(t,e=3){if(t.broken)return;t.broken=!0,t.removed=!0,this.sync(t);let n=t.mesh.position.clone(),i=new hn(t.body.quaternion.x,t.body.quaternion.y,t.body.quaternion.z,t.body.quaternion.w),s=ze(t.body.velocity);this.world.removeBody(t.body),this.scene.remove(t.mesh);let r=t.breakable,a=[];if(r.lathe){let l=r.lathe,c=r.bands||(l.length>8?3:2),h=Math.ceil((l.length-1)/c);for(let u=0;u<c;u++){let d=l.slice(u*h,Math.min(l.length,(u+1)*h+1));if(d.length<2)continue;let f=rt()*1,p=r.sectors||5;for(let x=0;x<p;x++){let m=Math.PI*2/p*(.7+rt()*.6),g=new bi(d,4,f,Math.min(m,Math.PI*2-(f-0)));f+=m,a.push({g,mat:r.mat})}}for(let u of r.extras||[])a.push({g:u.clone(),mat:r.extraMat||r.mat})}else{let l=r.count||9,c=r.size||.06;for(let h=0;h<l;h++){let u=new Qr(c*(.5+rt()*.8),0);u.scale(1,r.flat?.25:.6+rt()*.5,.6+rt()*.8),u.translate((rt()-.5)*(r.spread||.2),rt()*(r.height||.2),(rt()-.5)*(r.spread||.2)),a.push({g:u,mat:r.mat})}}for(let l of a){let c=l.g;c.computeBoundingBox();let h=c.boundingBox.getCenter(ci()),u=c.boundingBox.getSize(ci());c.translate(-h.x,-h.y,-h.z);let d=new $(c,l.mat);d.castShadow=!0,d.receiveShadow=!0;let f=h.clone().applyQuaternion(i).add(n);d.position.copy(f),d.quaternion.copy(i),this.scene.add(d);let p=new qt({mass:.05,material:this.mats.shard,linearDamping:.1,angularDamping:.2});p.addShape(new an(new E(Math.max(.008,u.x/2),Math.max(.006,u.y/2),Math.max(.008,u.z/2)))),p.position.set(f.x,f.y+.01,f.z),p.quaternion.set(i.x,i.y,i.z,i.w);let x=h.clone().applyQuaternion(i);x.y=0,x.normalize(),p.velocity.set(s.x*.4+x.x*(.6+rt()*1.4),Math.abs(s.y)*.2+rt()*1.6,s.z*.4+x.z*(.6+rt()*1.4)),p.angularVelocity.set((rt()-.5)*18,(rt()-.5)*18,(rt()-.5)*18),p.allowSleep=!0,p.sleepSpeedLimit=.06,p.sleepTimeLimit=.4,this.world.addBody(p);let m={mesh:d,body:p,from:t,isShard:!0,name:"a piece of "+t.name.replace(/^(the|a|an) /,"")};p.userData={shard:m},this.shards.push(m)}for(;this.shards.length>this.maxShards;){let l=this.shards.shift();this.world.removeBody(l.body),this.scene.remove(l.mesh)}this.emit("break",t,n,e)}removeShard(t){let e=this.shards.indexOf(t);e>=0&&this.shards.splice(e,1),this.world.removeBody(t.body),this.scene.remove(t.mesh)}},Ch=class{constructor(t){this.scene=t,this.list=[],this.tex={soil:[Po([.22,.15,.09],256,.5,.4),Po([.25,.17,.1],256,.6,.5)],water:[Po([.55,.6,.65],256,.4)],mud:[Po([.3,.2,.12],128,.5)],paw:[Wd()],trash:[Po([.45,.4,.3],128,.7,.6)]},this.geo=new Ie(1,1),this.geo.rotateX(-Math.PI/2)}add(t,e,n,i,s=.5,r=5,a=rt()*6.28){let l=this.tex[t],c=t==="water",h=new _t({map:l[Math.floor(rt()*l.length)],transparent:!0,depthWrite:!1,roughness:c?.05:.95,metalness:0,opacity:c?.55:.95,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),u=new $(this.geo,h);u.position.set(e,n+.003+this.list.length*1e-5,i),u.rotation.y=a,u.scale.set(s,1,s*(.8+rt()*.4)),u.receiveShadow=!0,this.scene.add(u);let d={mesh:u,kind:t,weight:r,amount:1,baseOpacity:h.opacity};return this.list.push(d),this.list.length>400&&this.remove(this.list[0]),d}remove(t){this.scene.remove(t.mesh),t.mesh.material.dispose(),this.list.splice(this.list.indexOf(t),1)}clean(t,e,n,i){let s=0;for(let r of[...this.list]){let a=r.mesh.position.x-t,l=r.mesh.position.z-e;a*a+l*l<(n+r.mesh.scale.x*.4)**2&&(r.amount-=i,s++,r.mesh.material.opacity=Math.max(0,r.amount)*r.baseOpacity,r.amount<=.02&&this.remove(r))}return s}nearest(t,e,n){let i=null,s=n*n;for(let r of this.list){let a=r.mesh.position.x-t,l=r.mesh.position.z-e,c=a*a+l*l;c<s&&(s=c,i=r)}return i}},Ph=class{constructor(t,e=900){this.max=e;let n=new Ie(1,1);this.mat=new _t({color:16777215,roughness:.9,side:Ve,vertexColors:!1}),this.mesh=new cs(n,this.mat,e),this.mesh.instanceColor=new Ds(new Float32Array(e*3),3),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,t.add(this.mesh),this.p=[],this.m=new de,this.q=new hn,this.e=new un,this.s=ci(),this.onLand=null}spawn(t,e,n,i={}){for(let s=0;s<n;s++){this.p.length>=this.max&&this.p.shift();let r=i.speed??2,a=i.color||[1,1,1],l=.85+rt()*.3;this.p.push({kind:t,pos:e.clone().add(ci((rt()-.5)*(i.spread||.1),rt()*.05,(rt()-.5)*(i.spread||.1))),vel:ci((rt()-.5)*r,rt()*r*(i.up??1),(rt()-.5)*r).add(i.vel||ci()),rot:ci(rt()*6,rt()*6,rt()*6),spin:ci((rt()-.5)*10,(rt()-.5)*10,(rt()-.5)*10),size:(i.size||.03)*(.6+rt()*.8),life:i.life??3,age:0,col:[a[0]*l,a[1]*l,a[2]*l],drag:t==="feather"?3.5:t==="dust"?2:.2,grav:t==="feather"?.6:t==="dust"?-.1:9.8,floor:i.floor??0,landed:!1})}}update(t){let e=performance.now()*.001,n=0;for(let i=this.p.length-1;i>=0;i--){let s=this.p[i];if(s.age+=t,s.age>s.life){this.p.splice(i,1);continue}s.landed||(s.vel.y-=s.grav*t,s.vel.multiplyScalar(Math.exp(-s.drag*t)),s.kind==="feather"&&(s.vel.x+=Math.sin(e*3+i)*t*.8,s.vel.z+=Math.cos(e*2.3+i)*t*.8),s.pos.addScaledVector(s.vel,t),s.rot.addScaledVector(s.spin,t),s.pos.y<s.floor+.004&&(s.pos.y=s.floor+.004,s.kind==="dust"?s.age=s.life:(s.landed=!0,s.rot.x=-Math.PI/2,s.rot.z=0,this.onLand&&this.onLand(s))))}for(let i of this.p){let s=i.kind==="dust"?1-i.age/i.life:Math.min(1,(i.life-i.age)*2);this.e.set(i.rot.x,i.rot.y,i.rot.z),this.q.setFromEuler(this.e);let r=i.size*(i.kind==="dust"?1+i.age*3:1)*Math.max(.01,s);this.s.set(r,i.kind==="feather"?r*2.2:r,r),this.m.compose(i.pos,this.q,this.s),this.mesh.setMatrixAt(n,this.m),this.mesh.instanceColor.setXYZ(n,i.col[0],i.col[1],i.col[2]),n++}this.mesh.count=n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}},Ih=class{constructor(t){this.max=700,this.pts=[];let e=new He;e.setAttribute("position",new Ze(new Float32Array(this.max*2*3),3)),e.setAttribute("normal",new Ze(new Float32Array(this.max*2*3),3)),e.setAttribute("uv",new Ze(new Float32Array(this.max*2*2),2));let n=[];for(let s=0;s<this.max-1;s++){let r=s*2;n.push(r,r+2,r+1,r+1,r+2,r+3)}e.setIndex(n),e.setDrawRange(0,0);let i=za();i.repeat.set(1,1),this.mesh=new $(e,new _t({map:i,roughness:.95,side:Ve,polygonOffset:!0,polygonOffsetFactor:-1})),this.mesh.receiveShadow=!0,this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),this.length=0}add(t,e){let n=this.pts[this.pts.length-1];if(n&&n.distanceTo(t)<.09||this.pts.length>=this.max)return 0;let i=n?n.distanceTo(t):0,s=t.clone();return s.y=e+.004+Math.max(0,Math.sin(this.pts.length*1.7))*.01,this.pts.push(s),this.length+=i,this.rebuild(),i}eatNear(t,e,n){let i=0;for(let s=this.pts.length-1;s>=0;s--){let r=this.pts[s];(r.x-t)**2+(r.z-e)**2<n*n&&(this.pts.splice(s,1),i++)}return i&&(this.length=Math.max(0,this.length-i*.1),this.rebuild()),i}visibleLength(){return this.pts.length*.1}rebuild(){let t=this.mesh.geometry.attributes.position.array,e=this.mesh.geometry.attributes.normal.array,n=this.mesh.geometry.attributes.uv.array,i=this.pts.length,s=0;for(let a=0;a<i;a++){let l=this.pts[a],c=this.pts[Math.max(0,a-1)],h=this.pts[Math.min(i-1,a+1)],u=h.x-c.x,d=h.z-c.z,f=Math.hypot(u,d)||1;u/=f,d/=f;let p=.055,x=Math.sin(a*.9)*.3;t[a*6]=l.x-d*p,t[a*6+1]=l.y+x*.01,t[a*6+2]=l.z+u*p,t[a*6+3]=l.x+d*p,t[a*6+4]=l.y-x*.01,t[a*6+5]=l.z-u*p;for(let m=0;m<2;m++)e[a*6+m*3]=0,e[a*6+m*3+1]=1,e[a*6+m*3+2]=0;a>0&&(s+=this.pts[a].distanceTo(this.pts[a-1])),n[a*4]=s*2,n[a*4+1]=0,n[a*4+2]=s*2,n[a*4+3]=1}let r=this.mesh.geometry;r.attributes.position.needsUpdate=!0,r.attributes.normal.needsUpdate=!0,r.attributes.uv.needsUpdate=!0,r.setDrawRange(0,Math.max(0,(i-1)*6))}},Nh=class{constructor(t,{cx:e,cz:n,w:i,d:s,top:r,bed:a,mat:l}){this.nx=15,this.nz=17,this.bed=a,this.geo=new Ie(i,s,this.nx-1,this.nz-1),this.geo.rotateX(-Math.PI/2),this.mesh=new $(this.geo,l),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh);let c=this.geo.attributes.position;this.p=[],this.o=[];for(let h=0;h<c.count;h++){let u=c.getX(h)+e,d=c.getZ(h)+n,f=r+.04,p=Math.max(a.x0-u,u-a.x1,0),x=Math.max(a.z0-d,d-a.z1,0);(p>0||x>0)&&(f=r-Math.max(p,x)*1),this.p.push(ci(u,f,d)),this.o.push(ci(u,f,d))}this.rest=i/(this.nx-1),this.restZ=s/(this.nz-1),this.grab=-1,this.dogSpheres=[];for(let h=0;h<40;h++)this.step(1/60);for(let h=0;h<this.p.length;h++)this.o[h].copy(this.p[h]);this.write()}idx(t,e){return e*this.nx+t}nearestIndex(t,e){let n=-1,i=e*e;for(let s=0;s<this.p.length;s++){let r=this.p[s].distanceToSquared(t);r<i&&(i=r,n=s)}return n}offBedFraction(){let t=this.bed,e=0;for(let n of this.p)(n.x<t.x0||n.x>t.x1||n.z<t.z0||n.z>t.z1||n.y<t.top-.15)&&e++;return e/this.p.length}step(t,e){let n=-9.8*t*t;for(let s=0;s<this.p.length;s++){if(s===this.grab&&e)continue;let r=this.p[s],a=this.o[s],l=(r.x-a.x)*.97,c=(r.y-a.y)*.97,h=(r.z-a.z)*.97;a.copy(r),r.x+=l,r.y+=c+n,r.z+=h}this.grab>=0&&e&&(this.p[this.grab].copy(e),this.o[this.grab].copy(e));let i=this.bed;for(let s=0;s<5;s++){for(let r=0;r<this.nz;r++)for(let a=0;a<this.nx;a++){let l=this.idx(a,r);a<this.nx-1&&this.constrain(l,this.idx(a+1,r),this.rest),r<this.nz-1&&this.constrain(l,this.idx(a,r+1),this.restZ),a<this.nx-2&&s%2===0&&this.constrain(l,this.idx(a+2,r),this.rest*2,.3),r<this.nz-2&&s%2===0&&this.constrain(l,this.idx(a,r+2),this.restZ*2,.3)}for(let r=0;r<this.p.length;r++){let a=this.p[r];if(a.y<.012){a.y=.012;let c=this.o[r];c.x+=(a.x-c.x)*.5,c.z+=(a.z-c.z)*.5}let l=.03;if(a.x>i.x0-l&&a.x<i.x1+l&&a.z>i.z0-l&&a.z<i.z1+l&&a.y<i.top+.02&&a.y>.12){let c=i.top+.02-a.y,h=a.x-(i.x0-l),u=i.x1+l-a.x,d=a.z-(i.z0-l),f=i.z1+l-a.z,p=Math.min(c,h,u,d,f);if(p===c){a.y=i.top+.02;let x=this.o[r];x.x+=(a.x-x.x)*.3,x.z+=(a.z-x.z)*.3}else p===h?a.x=i.x0-l:p===u?a.x=i.x1+l:p===d?a.z=i.z0-l:a.z=i.z1+l}for(let c of this.dogSpheres){let h=a.x-c.x,u=a.y-c.y,d=a.z-c.z,f=h*h+u*u+d*d;if(f<c.r*c.r&&f>1e-8){let p=Math.sqrt(f),x=(c.r-p)/p;a.x+=h*x,a.y+=u*x,a.z+=d*x}}}this.grab>=0&&e&&this.p[this.grab].copy(e)}}constrain(t,e,n,i=1){let s=this.p[t],r=this.p[e],a=r.x-s.x,l=r.y-s.y,c=r.z-s.z,h=Math.hypot(a,l,c)||1e-6;if(h<n*.9&&i<1)return;let u=(h-n)/h*.5*i,d=t===this.grab?0:1,f=e===this.grab?0:1,p=d+f||1;s.x+=a*u*2*d/p,s.y+=l*u*2*d/p,s.z+=c*u*2*d/p,r.x-=a*u*2*f/p,r.y-=l*u*2*f/p,r.z-=c*u*2*f/p}write(){let t=this.geo.attributes.position;for(let e=0;e<this.p.length;e++)t.setXYZ(e,this.p[e].x,this.p[e].y,this.p[e].z);t.needsUpdate=!0,this.geo.computeVertexNormals(),this.geo.computeBoundingSphere()}update(t,e){for(let i=0;i<2;i++)this.step(Math.min(t,1/30)/2*1,e);this.write()}};var vs=(o=0,t=0,e=0)=>new U(o,t,e),yt=(o,t)=>new wt(o,t),Lh=(o,t,e)=>new an(new E(o/2,t/2,e/2)),Ji={x0:-7,x1:7,z0:-5,z1:5,h:2.75},We=null,Je=null,dw={living:[-5,-1.9],dogbed:[-5.9,.25],plant:[-5.3,-3.65],credenza:[-1.6,-4.6],kitchen:[4.95,-1.95],dining:[1.6,-3.6],bedroom:[-5.2,3.15],bath:[.15,3.6],hall:[4.45,4.6]};function jn(o){let t=dw[o],e=We.blocks?.[o]||{},n=e.at||t,i=(e.rot||0)*Math.PI/2;Je={ax:t[0],az:t[1],tx:n[0],tz:n[1],a:i,c:Math.round(Math.cos(i)),s:Math.round(Math.sin(i))}}function br(o,t){if(!Je)return[o,t];let e=o-Je.ax,n=t-Je.az;return[Je.tx+e*Je.c+n*Je.s,Je.tz-e*Je.s+n*Je.c]}function Xd(o,t,e){let[n,i]=br(o,e);return[n,t,i]}function Fa(o,t,e,n){let[i,s]=br(o,e),[r,a]=br(t,n);return{x0:Math.min(i,r),x1:Math.max(i,r),z0:Math.min(s,a),z1:Math.max(s,a)}}function fw({W:o,add:t,mbox:e,solid:n,V:i}){let s=new $(new Se(1,40,16),new Kt({color:15921126,roughness:.25,clearcoat:1}));s.scale.set(.27,1.05,.035),s.position.set(-6.86,1.02,2.3),s.rotation.z=-.16,t(s);let r=new $(new Se(1,40,16),new Kt({color:3116976,roughness:.3,clearcoat:1}));r.scale.set(.06,1,.037),r.position.copy(s.position),r.rotation.copy(s.rotation),t(r),n([[.12,2,.6,-6.86,1,2.3]]);let a=new _t({color:16052714,roughness:.7}),l=new _t({color:13780271,roughness:.7});for(let c=0;c<4;c++){let h=new $(new Ke(.24,.07,14,24,Math.PI/2),c%2?l:a);h.rotation.set(0,-Math.PI/2,c*Math.PI/2),h.position.set(6.94,1.65,.45),t(h)}}function pw({W:o,add:t,mbox:e,solid:n,TX:i,V:s}){let l=i.stoneTiles(512,5,[.62,.6,.57]),c=new _t({...l,roughness:.95});e(1.7,1.15,.5,c,-4.8,.575,.72,.02),e(1.2,1.6,.36,c,-4.8,1.95,.72+.07,.02),e(1.9,.08,.6,new _t({color:5979174,roughness:.7}),-4.8,1.19,.72-.02,.01);let h=e(.9,.62,.06,new _t({color:854279,roughness:1}),-4.8,.45,.72-.23,.01);h.castShadow=!1;let u=new _t({color:4861725,roughness:.95});for(let[x,m]of[[-.18,.25],[.16,-.3],[0,.05]]){let g=new $(new xe(.06,.06,.6,10),u);g.rotation.z=Math.PI/2,g.rotation.y=m,g.position.set(-4.8+x,.2+(x===0?.08:0),.72-.33),t(g)}let d=new Ln({color:16752704,transparent:!0,opacity:.85,blending:vo,depthWrite:!1}),f=[];for(let x=0;x<5;x++){let m=new $(new Hi(.07+x%2*.03,.34,10),d);m.position.set(-4.8-.24+x*.12,.42,.72-.34),m.castShadow=!1,m.receiveShadow=!1,t(m),f.push(m)}let p=new Vi(16747068,3.2,6,2);p.position.set(-4.8,.55,.72-.7),t(p),n([[1.7,1.15,.5,-4.8,.575,.72]]);for(let x=0;x<6;x++){let m=new $(new xe(.055,.055,.45,9),u);m.rotation.x=Math.PI/2,m.position.set(-4.8+1.15+x%3*.12-(x>2?.06:0),.06+(x>2?.1:0),.72-.05),t(m)}n([[.4,.24,.45,-4.8+1.2,.12,.72-.05]]),o.fx=x=>{let m=.75+Math.sin(x*11)*.08+Math.sin(x*17.3)*.06+Math.sin(x*5.1)*.08;p.intensity=3.2*m,f.forEach((g,v)=>{g.scale.set(1,.75+Math.sin(x*(9+v)+v)*.25,1),g.position.y=.42+Math.sin(x*(7+v))*.02})}}var Ys={apartment:{id:"apartment",name:"City apartment",blurb:"Glass, marble and a view over the city.",view:"cityView",theme:{wall:[.94,.93,.9],accent:[.55,.6,.52],floor:16777215},accentWall:"w",spawn:[-2.2,0,-1.2],robot:[-1,-.3],titleLook:[-3,-1.3],rooms:{kitchen:{x0:1.4,x1:7,z0:-5,z1:1},bedroom:{x0:-7,x1:-1.5,z0:1.1,z1:5}},tiles:[[1.4,7,-5,1,"k"],[1.8,7,1,5,"k"],[-1.5,1.8,2.2,5,"b"]],walls:[[-7,1,-2.7,1],[-1.7,1,-1.44,1],[-2.7,1,-1.7,1,.6,2.15],[-1.5,1,-1.5,5],[-1.5,2.2,-.7,2.2],[.2,2.2,1.8,2.2],[-.7,2.2,.2,2.2,.6,2.15],[1.8,2.2,1.8,5]],blocks:{}},beach:{id:"beach",name:"Beach house",blurb:"White walls, a sea view and sand on everything.",view:"beachView",theme:{wall:[.97,.97,.95],accent:[.42,.62,.7],floor:16182492},accentWall:"e",spawn:[1.8,0,0],robot:[-1.4,.3],titleLook:[3,-2.5],rooms:{kitchen:{x0:-7,x1:-1.4,z0:-5,z1:1},bedroom:{x0:2.5,x1:7,z0:1,z1:5}},tiles:[[-7,-1.4,-5,1,"k"],[-7,-2.4,1,5,"k"],[-.8,2.5,2.2,5,"b"]],walls:[[2.5,1,2.5,5],[2.5,1,5.3,1],[6.3,1,7,1],[5.3,1,6.3,1,.6,2.15],[-.8,2.2,-.8,5],[-.8,2.2,0,2.2],[.9,2.2,2.5,2.2],[0,2.2,.9,2.2,.6,2.15]],blocks:{kitchen:{at:[-4.95,-1.95],rot:2},living:{at:[5,-1.9],rot:2},plant:{at:[5.4,-4.2]},dogbed:{at:[4.4,.45]},credenza:{at:[1,-4.6]},dining:{at:[.2,-2]},bedroom:{at:[4.3,3.15]},bath:{at:[.85,3.6]},hall:{at:[-4.6,4.6]}},extra:fw,mood:{sun:1.12,env:1.15,sky:15003898}},cabin:{id:"cabin",name:"Mountain cabin",blurb:"Snow outside, a log fire inside, wood everywhere.",view:"snowView",theme:{wall:[.62,.45,.3],accent:[.6,.58,.55],floor:11766376,planks:!0},accentWall:"w",spawn:[-1,0,-.6],robot:[.2,.4],titleLook:[-3.6,-1],rooms:{kitchen:{x0:1.3,x1:7,z0:.85,z1:5},bedroom:{x0:3.1,x1:7,z0:-5,z1:-.55}},tiles:[[1.3,7,.85,5,"k"],[-2.4,.9,2.2,5,"b"]],walls:[[-7,1,-3.4,1],[-2.4,1,-2.4,5],[-2.4,2.2,-1.6,2.2],[-.7,2.2,.9,2.2],[-1.6,2.2,-.7,2.2,.6,2.15],[.9,2.2,.9,5],[3.1,-5,3.1,-2.2],[3.1,-1.3,3.1,-.55],[3.1,-2.2,3.1,-1.3,.6,2.15],[3.1,-.55,7,-.55]],blocks:{kitchen:{at:[4.1,2.9],rot:3},bedroom:{at:[5.1,-2.4],rot:1},dining:{at:[.9,-2.2]},credenza:{at:[-1.2,-4.6]},dogbed:{at:[-6.3,.4]},bath:{at:[-.75,3.6]},hall:{at:[-4.86,4.6]}},extra:pw,mood:{sun:.72,env:.8,lamps:1.5,cool:!0}}};function hi(o,t,e){let n={};for(let i in o){let s=o[i].clone();s.needsUpdate=!0,s.repeat.set(t,e),s.wrapS=s.wrapT=En,n[i]=s}return n}function A0(o,t,e,n,i="apartment"){We=Ys[i]||Ys.apartment,Je=null;let s={mapId:We.id,mapName:We.name,hideZones:[],colliders:[],walls:[],lamps:[],floorRegions:[],surfaces:[],spawn:vs(...We.spawn),spawnYaw:We.spawnYaw??Math.PI,rooms:We.rooms,robotStart:We.robot,titleLook:We.titleLook,mood:We.mood||{}},r=new ae;o.add(r);let a=r,l=We.theme,c=H=>{let nt=Fa(H.x0,H.x1,H.z0,H.z1);s.hideZones.push({...H,...nt})},h=(H,nt,Z,Q,dt,st)=>s.surfaces.push({zone:H,...Fa(nt,Z,Q,dt),top:st}),u=(H,nt)=>{jn(H);let Z=new ae;Z.position.set(Je.tx,0,Je.tz),Z.rotation.y=Je.a,a.add(Z);let Q=new ae;Q.position.set(-Je.ax,0,-Je.az),Z.add(Q),a=Q,nt(),a=r,Je=null},d=Da(1024),f=new Kt({...hi(d,14/1.25,10/1.25),color:l.floor??16777215,roughness:1,clearcoat:.25,clearcoatRoughness:.35}),p=yr(512,2,[.8,.79,.76]),x=(H,nt)=>new Kt({...hi(p,H/1.2,nt/1.2),roughness:1,clearcoat:.15}),m=yr(512,4,[.42,.44,.43]),g=Eh(l.wall),v=new _t({...hi(g,3,1.5),roughness:.92}),M=Eh(l.accent),y=new _t({...hi(M,3,1.5),roughness:.9}),w=new Kt({map:Vd(512).map,roughness:.18,clearcoat:.5,clearcoatRoughness:.1}),S=new Kt({color:15724008,roughness:.38,clearcoat:.35,clearcoatRoughness:.3}),A=new Kt({color:4016704,roughness:.5,clearcoat:.2}),P=Da(512),_=new Kt({map:P.map,normalMap:P.normalMap,roughness:.55,clearcoat:.3}),b=new Kt({map:P.map,color:6965813,roughness:.5,clearcoat:.3}),R=new _t({color:1776411,roughness:.35,metalness:.85}),L=new _t({color:13148513,roughness:.28,metalness:1}),N=new _t({color:12106943,roughness:.25,metalness:1}),B=gn([.6,.58,.54],512,110),F=new _t({...hi(B,2,2),roughness:.95}),D=gn([.72,.52,.36],256,60),K=new _t({...D,roughness:.95}),V=gn([.28,.36,.38],256,60),J=new _t({...V,roughness:.95}),ut=gn([.9,.88,.84],512,140),gt=new _t({...hi(ut,2,2),roughness:.95,side:Ve}),lt=new _t({...hi(gn([.82,.84,.86],256,120),2,2),roughness:.95}),Wt=Gd(1024),Yt=new _t({...Wt,roughness:1}),Xt=new Kt({color:16777215,roughness:.02,metalness:0,transparent:!0,opacity:.12,envMapIntensity:1.5,depthWrite:!1}),q=H=>new Kt({color:H,roughness:.18,clearcoat:.8,clearcoatRoughness:.1}),I=new Kt({color:15660789,roughness:.03,transparent:!0,opacity:.28,side:Ve,depthWrite:!1,clearcoat:1}),tt=(H,nt=a)=>(H.castShadow=!0,H.receiveShadow=!0,nt.add(H),H),et=(H,nt,Z,Q,dt,st,pt,Nt=.01,Et=0)=>{let xt=Nt>0?new zn(H,nt,Z,2,Math.min(Nt,H/2,nt/2,Z/2)):new De(H,nt,Z),Ht=new $(xt,Q);return Ht.position.set(dt,st,pt),Ht.rotation.y=Et,tt(Ht)},ht=(H,nt={})=>{let Z=new qt({mass:0,material:nt.mat||e.static});for(let[Q,dt,st,pt,Nt,Et]of H){let[xt,Ht]=br(pt,Et),G=Je&&Je.s!==0;Z.addShape(Lh(G?st:Q,dt,G?Q:st),new E(xt,Nt,Ht))}return t.addBody(Z),s.colliders.push(Z),Z},It=new $(new Ie(14,10),f);It.rotation.x=-Math.PI/2,It.receiveShadow=!0,a.add(It);let ee=new qt({mass:0,material:e.floor});ee.addShape(new uh),ee.quaternion.setFromEuler(-Math.PI/2,0,0),t.addBody(ee);let O=(H,nt,Z,Q,dt)=>{let st=new $(new Ie(nt-H,Q-Z),dt);st.rotation.x=-Math.PI/2,st.position.set((H+nt)/2,.002,(Z+Q)/2),st.receiveShadow=!0,a.add(st),s.floorRegions.push({x0:H,x1:nt,z0:Z,z1:Q,type:"tile"})};for(let[H,nt,Z,Q,dt]of We.tiles)O(H,nt,Z,Q,dt==="b"?new Kt({...hi(m,(nt-H)/.6,(Q-Z)/.6),roughness:1,clearcoat:.2}):x(nt-H,Q-Z));let re=Ji.h;if(l.planks){let H=Da(1024);v.map=hi(H,2.2,3.2).map,v.normalMap=hi(H,2.2,3.2).normalMap,v.color.setHex(14135433),v.roughness=.85;let nt=yr(512,6,[.66,.64,.6]);y.map=hi(nt,4,1.4).map,y.color.setHex(16777215)}let kt=(H,nt,Z,Q,dt=v,st=.12,pt=re,Nt=0)=>{let Et=Math.hypot(Z-H,Q-nt),xt=new $(new De(Et,pt,st),dt);xt.position.set((H+Z)/2,Nt+pt/2,(nt+Q)/2),xt.rotation.y=-Math.atan2(Q-nt,Z-H),tt(xt);let Ht=new qt({mass:0,material:e.static});Ht.addShape(Lh(Et,pt,st)),Ht.position.copy(xt.position),Ht.quaternion.copy(xt.quaternion),t.addBody(Ht),s.walls.push(xt),Nt===0&&pt>1&&(s.wallSegs||=[]).push([H,nt,Z,Q]);let G=new $(new De(Et,.08,st+.02),S);return G.position.copy(xt.position),G.position.y=Nt+.04,G.rotation.copy(xt.rotation),Nt===0&&tt(G),xt};kt(-7,-5.06,7,-5.06,v,.12,.12,0),kt(-7,-5.06,7,-5.06,v,.12,.2,2.55);for(let H=-7;H<=7.01;H+=1.75){let nt=new $(new De(.06,2.45,.1),l.planks?b:R);nt.position.set(H,1.33,-5.04),tt(nt)}let Vt=new $(new De(14,.05,.08),l.planks?b:R);Vt.position.set(0,2.1,-5.04),tt(Vt);let At=new $(new Ie(14,2.45),Xt);At.position.set(0,1.33,-5.02),At.castShadow=!1,a.add(At);let fe=new qt({mass:0,material:e.static});fe.addShape(Lh(14,2.6,.1)),fe.position.set(0,1.3,-5.06),t.addBody(fe);let zt=new $(new Ie(40,15),new Ln({map:Ah[We.view](),toneMapped:!0}));zt.position.set(0,2.5,-16),a.add(zt);let ne=new $(new De(14,.15,2),We.id==="apartment"?new _t({color:10131088,roughness:.9}):We.id==="cabin"?new _t({color:15856887,roughness:.85}):new _t({color:13218707,roughness:.9}));ne.position.set(0,-.08,-6.1),ne.receiveShadow=!0,a.add(ne);let Ue=We.id==="apartment"?R:new _t({color:We.id==="cabin"?5979174:15921128,roughness:.7}),Ne=new $(new De(14,.04,.04),Ue);Ne.position.set(0,1,-7.05),tt(Ne);for(let H=-7;H<=7;H+=We.id==="apartment"?.12:.4){let nt=new $(new De(We.id==="apartment"?.015:.05,1,We.id==="apartment"?.015:.05),Ue);nt.position.set(H,.5,-7.05),a.add(nt)}kt(-7.06,-5,-7.06,5,We.accentWall==="w"?y:v),kt(7.06,-5,7.06,5,We.accentWall==="e"?y:v),kt(-7,5.06,7,5.06);let z=s.walls.length;for(let[H,nt,Z,Q,dt,st]of We.walls)kt(H,nt,Z,Q,v,.12,dt??re,st??0);s.interiorWalls=s.walls.slice(z-1);for(let[H,nt,Z,Q]of[[-7.7,0,1.2,12],[7.7,0,1.2,12],[0,5.7,16,1.2],[0,-5.7,16,1.2]]){let dt=new qt({mass:0,material:e.static});dt.addShape(Lh(Z,6,Q)),dt.position.set(H,3,nt),t.addBody(dt)}u("living",()=>{{let Z=new ae;Z.position.set(-3.2,0,-1.9),a.add(Z);let Q=(dt,st,pt,Nt,Et,xt,Ht=F,G=.06)=>{let vt=et(dt,st,pt,Ht,Nt,Et,xt,G);return a.remove(vt),Z.add(vt),vt};Q(.95,.2,2.5,0,.22,0,F,.05),Q(.82,.14,1.16,-.05,.38,-.6,F,.07),Q(.82,.14,1.16,-.05,.38,.6,F,.07),Q(.25,.5,2.5,.37,.55,0,F,.1),Q(.95,.35,.2,0,.42,-1.25,F,.08),Q(.95,.35,.2,0,.42,1.25,F,.08);for(let[dt,st]of[[-.4,-1.15],[.4,-1.15],[-.4,1.15],[.4,1.15]])Q(.04,.12,.04,dt,.06,st,b,.01);ht([[.95,.35,2.7,-3.2,.3,-1.9],[.25,.75,2.5,-3.2+.37,.55,-1.9]]),c({name:"under the sofa",x0:-3.2-.47,x1:-3.2+.47,z0:-1.9-1.3,z1:-1.9+1.3,yMax:.12}),s.sofaSeat={...Fa(-3.2-.48,-3.2+.3,-1.9-1.2,-1.9+1.2),y:.45},h("sofa",-3.2-.48,-3.2+.48,-1.9-1.35,-1.9+1.35,.45)}{et(.75,.05,1.3,b,-4.9,.4,-1.9,.02);for(let[Z,Q]of[[-.32,-.6],[.32,-.6],[-.32,.6],[.32,.6]])et(.04,.38,.04,R,-4.9+Z,.19,-1.9+Q,.005);ht([[.75,.05,1.3,-4.9,.4,-1.9],[.05,.38,.05,-4.9-.32,.19,-1.9-.6],[.05,.38,.05,-4.9+.32,.19,-1.9-.6],[.05,.38,.05,-4.9-.32,.19,-1.9+.6],[.05,.38,.05,-4.9+.32,.19,-1.9+.6]]),s.coffeeTop=.425}{et(.45,.42,2,_,-6.75,.36,-1.9,.02);for(let[Z,Q]of[[-.15,-.9],[.15,-.9],[-.15,.9],[.15,.9]])et(.03,.15,.03,R,-6.75+Z,.075,-1.9+Q,.005);ht([[.45,.42,2,-6.75,.36,-1.9]]),c({name:"under the TV stand",x0:-6.75-.23,x1:-6.75+.23,z0:-1.9-1,z1:-1.9+1,yMax:.14})}{let H=new $(new Ie(3.4,2.5),Yt);H.rotation.x=-Math.PI/2,H.rotation.z=Math.PI/2,H.position.set(-4.6,.006,-1.9),H.receiveShadow=!0,a.add(H),s.floorRegions.push({...Fa(-5.85,-3.35,-3.6,-.2),type:"rug"})}}),u("credenza",()=>{{et(1.9,.6,.45,b,-1.6,.45,-4.6,.015);for(let[Z,Q]of[[-.85,-.15],[.85,-.15],[-.85,.15],[.85,.15]])et(.03,.15,.03,L,-1.6+Z,.075,-4.6+Q,.005);ht([[1.9,.6,.45,-1.6,.45,-4.6]]),c({name:"under the sideboard",x0:-1.6-.95,x1:-1.6+.95,z0:-4.6-.23,z1:-4.6+.23,yMax:.14}),s.credenzaTop=.75,h("sideboard",-1.6-.98,-1.6+.98,-4.6-.26,-4.6+.26,.75)}}),u("dogbed",()=>{{let Z=new $(new Ke(.42,.13,14,32),new _t({...gn([.55,.45,.38],256,50),roughness:1}));Z.rotation.x=-Math.PI/2,Z.scale.set(1,.85,.9),Z.position.set(-5.9,.11,.25),tt(Z);let Q=new $(new xe(.4,.4,.08,32),new _t({...gn([.85,.8,.72],256,70),roughness:1}));Q.scale.set(1,1,.85),Q.position.set(-5.9,.04,.25),tt(Q),c({name:"in your dog bed",x0:-5.9-.42,x1:-5.9+.42,z0:.25-.36,z1:.25+.36,yMax:.6}),s.dogBed=vs(-5.9,0,.25)}}),u("living",()=>{{let H=new $(new Ie(.9,1.15),new _t({map:Mr(0),roughness:.8}));H.position.set(-6.975,1.7,-1.9),H.rotation.y=Math.PI/2,a.add(H),et(.04,1.2,.95,R,-7.02,1.7,-1.9,.005);let nt=new ae;nt.position.set(-6.95,1.05,-1.9),nt.rotation.y=Math.PI/2,a.add(nt)}}),u("kitchen",()=>{{et(.6,.86,4.6,S,6.68,.43,-2.3,.01),et(.64,.04,4.62,w,6.68-.02,.88,-2.3,.005);for(let st=0;st<7;st++){let pt=-4.45+st*.66;et(.01,.75,.003,new _t({color:13618374}),6.68-.3,.45,pt,0),et(.02,.02,.18,R,6.68-.31,.75,pt+.33,.005)}et(.35,.8,4.6,S,6.82,1.85,-2.3,.01);let nt=new $(new Ie(4.6,.55),new Kt({...hi(yr(256,8,[.92,.93,.92]),4,.5),roughness:.3,clearcoat:.6}));nt.position.set(6.99,1.18,-2.3),nt.rotation.y=-Math.PI/2,a.add(nt),et(.5,.012,.6,new Kt({color:789516,roughness:.1,clearcoat:1}),6.68-.02,.905,-3.1,.004),et(.01,.55,.58,new Kt({color:1118481,roughness:.15,clearcoat:1}),6.68-.305,.45,-3.1,0),et(.42,.02,.55,N,6.68-.02,.905,-1.6,.01);let Z=new $(new Ke(.12,.012,8,20,Math.PI),N);Z.position.set(6.82,1.02,-1.6),Z.rotation.y=Math.PI/2,tt(Z),et(.75,2,.85,new _t({color:13817044,roughness:.22,metalness:.75}),6.6,1,.45,.02),et(.02,.6,.03,N,6.21,1.2,.15,.005),ht([[.64,.92,4.6,6.68,.46,-2.3],[.75,2,.85,6.6,1,.45]]),s.counterTop=.9,h("counter",6.68-.35,6.68+.35,-4.6,0,.9);let Q=3.9,dt=-1;et(.95,.88,2.3,_,Q,.44,dt,.01),et(1.05,.04,2.4,w,Q,.9,dt,.005),et(.9,.06,2.2,A,Q,.03,dt,0),ht([[1.05,.92,2.4,Q,.46,dt]]),s.islandTop=.92,h("island",Q-.55,Q+.55,dt-1.2,dt+1.2,.92);for(let st of[-1.7,-.3]){let pt=new $(new xe(.004,.004,.9,4),R);pt.position.set(Q,2.3,dt+st*.5+(st<-1?-.3:.3)),a.add(pt);let Nt=new $(new Se(.16,24,12,0,Math.PI*2,0,Math.PI/2),new _t({color:13148513,metalness:1,roughness:.3,side:Ve}));Nt.position.set(Q,1.85,pt.position.z),tt(Nt);let Et=new $(new Se(.045,12,8),new _t({emissive:16767392,emissiveIntensity:6,color:16777215}));Et.position.set(Q,1.83,pt.position.z),a.add(Et),s.lamps.push({pos:vs(...Xd(Q,1.75,pt.position.z)),color:16763274})}s.stools=[];for(let st of[-1.8,-1,-.2])s.stools.push(vs(3.2,.33,dt+st+1-1))}}),u("dining",()=>{{et(1.7,.045,.9,_,1.6,.75,-3.6,.015);for(let[Z,Q]of[[-.75,-.38],[.75,-.38],[-.75,.38],[.75,.38]])et(.05,.73,.05,R,1.6+Z,.365,-3.6+Q,.005);ht([[1.7,.045,.9,1.6,.75,-3.6],...[[-.75,-.38],[.75,-.38],[-.75,.38],[.75,.38]].map(([Z,Q])=>[.05,.73,.05,1.6+Z,.365,-3.6+Q])]),s.diningTop=.775,s.dining=vs(1.6,0,-3.6),h("table",1.6-.88,1.6+.88,-3.6-.48,-3.6+.48,.775)}}),u("bedroom",()=>{{et(1.75,.28,2.15,_,-4.3,.32,3.85,.02);for(let[dt,st]of[[-.8,-1],[.8,-1],[-.8,1],[.8,1]])et(.05,.18,.05,_,-4.3+dt,.09,3.85+st,.005);et(1.62,.2,2,lt,-4.3,.52,3.85-.02,.06),et(1.8,1,.08,new _t({...hi(gn([.42,.45,.48],256,80),2,1),roughness:1}),-4.3,.6,4.96,.03);for(let dt of[-.42,.42])et(.6,.14,.38,lt,-4.3+dt,.68,4.6,.06);ht([[1.75,.45,2.15,-4.3,.405,3.85],[1.8,1,.08,-4.3,.6,4.96]]),s.bed={...Fa(-4.3-.81,-4.3+.81,3.85-1.02,3.85+.98),top:.62},h("bed",-4.3-.9,-4.3+.9,3.85-1.1,3.85+1.1,.62),c({name:"under the bed",x0:-4.3-.85,x1:-4.3+.85,z0:3.85-1.05,z1:3.85+1.05,yMax:.17});{let[dt,st]=br(-4.3,3.6),pt=Je.s!==0;s.duvet=new Nh(o,{cx:dt,cz:st,w:pt?1.75:2,d:pt?2:1.75,top:.62,bed:s.bed,mat:gt})}et(.5,.5,.42,b,-5.55,.25,4.72,.015),ht([[.5,.5,.42,-5.55,.25,4.72]]),s.nightTop=.5,et(.62,2.3,1.8,S,-6.65,1.15,2.2,.01),ht([[.62,2.3,1.8,-6.65,1.15,2.2]]);let Z=new $(new Ie(1.2,.8),new _t({map:Mr(1),roughness:.8}));Z.position.set(-4.3,1.75,4.99),Z.rotation.y=Math.PI,a.add(Z);let Q=new $(new Ie(1,2.2),new _t({...gn([.85,.83,.78],256,30),roughness:1}));Q.rotation.x=-Math.PI/2,Q.position.set(-3,.005,3.7),Q.receiveShadow=!0,a.add(Q)}}),u("bath",()=>{{let Z=q(16185075),Q=new $(new bi([yt(0,0),yt(.15,0),yt(.17,.25),yt(.2,.4),yt(.18,.41),yt(0,.41)],28),Z);Q.scale.set(1,1,1.25),Q.position.set(-.2,0,4.62-.08),tt(Q),et(.4,.4,.18,Z,-.2,.62,4.92,.04);let dt=new $(new Ke(.16,.025,10,28),Z);dt.rotation.x=-Math.PI/2,dt.scale.set(1,1.25,1),dt.position.set(-.2,.43,4.62-.08),tt(dt),ht([[.42,.42,.55,-.2,.21,4.62-.05],[.42,.42,.2,-.2,.62,4.92]]);let st=new $(new xe(.008,.008,.16,8),N);st.rotation.x=Math.PI/2,st.position.set(.35,.62,4.95),a.add(st),s.tpSpot=vs(.35,.62,4.85),et(.5,.75,.9,A,1.5,.45,3.4,.01),et(.52,.04,.92,w,1.5,.85,3.4,.005);let pt=new $(new xe(.2,.15,.12,24),Z);pt.position.set(1.48,.93,3.4),tt(pt);let Nt=new $(new Ie(.75,.9),new _t({color:16777215,roughness:.02,metalness:1}));Nt.position.set(1.73,1.6,3.4),Nt.rotation.y=-Math.PI/2,a.add(Nt),ht([[.52,.88,.92,1.5,.44,3.4]]);let Et=new $(new De(.02,2,1.1),Xt);Et.position.set(-.75,1,4.4),a.add(Et),ht([[.04,2,1.1,-.75,1,4.4]]);let xt=new $(new De(.72,.04,1.1),Z);xt.position.set(-1.12,.02,4.4),tt(xt)}}),u("hall",()=>{{et(1.1,.45,.35,_,6.3,.225,4.7,.015),ht([[1.1,.45,.35,6.3,.225,4.7]]),et(.9,.04,.06,R,6.3,1.7,4.98,.005);let dt=[yt(0,.34),yt(.05,.33),yt(.08,.3),yt(.19,.24),yt(.21,.18),yt(.19,0),yt(.2,-.3),yt(.23,-.52),yt(.22,-.55),yt(0,-.55)],st=new $(new bi(dt,40),new _t({...gn([.36,.33,.3],512,120),roughness:1}));st.scale.set(1,1,.42),st.position.set(6.05,1.36,4.86),tt(st);let pt=new $(new Ke(.09,.02,8,24,Math.PI),st.material);pt.rotation.z=Math.PI,pt.position.set(6.05,1.66,4.94),pt.scale.set(1,1.6,.6),tt(pt);let Nt=new $(new zn(.36,.4,.1,3,.03),new _t({...gn([.82,.74,.6],256,70),roughness:1}));Nt.position.set(6.55,1.32,4.9),tt(Nt);let Et=new $(new Ke(.14,.012,6,24,Math.PI),Nt.material);Et.position.set(6.55,1.5,4.9),tt(Et);let xt=new $(new Ie(.56,.74),new _t({map:Mr(1),roughness:.85}));xt.position.set(2.9,1.55,4.925),xt.rotation.y=Math.PI,a.add(xt),et(.64,.82,.03,_,2.9,1.55,4.945,.004);let Ht=new $(new bi([yt(0,0),yt(.06,.004),yt(.09,.03),yt(.095,.045),yt(.088,.045),yt(.055,.012),yt(0,.01)],32),new Kt({color:3095098,roughness:.35,clearcoat:.6}));Ht.position.set(2.65,.87,4.83),tt(Ht);let G=new $(new bi([yt(0,0),yt(.05,0),yt(.07,.08),yt(.05,.2),yt(.03,.24),yt(.034,.26),yt(.025,.26)],32),new Kt({color:14273460,roughness:.7,clearcoat:.15}));G.position.set(3.18,.87,4.83),tt(G);let vt=new _t({color:12098154,roughness:.9});for(let Mt=0;Mt<7;Mt++){let Rt=Mt*.9,mt=.45+rt()*.25,ct=new $(new xe(.003,.004,mt,4),vt);ct.position.set(3.18+Math.cos(Rt)*.03,.87+.24+mt/2-.05,4.83+Math.sin(Rt)*.03),ct.rotation.set(Math.sin(Rt)*.25,0,-Math.cos(Rt)*.25),tt(ct);let Lt=new $(new Se(.03,8,6),vt);Lt.scale.set(.6,1.6,.6),Lt.position.set(ct.position.x-Math.cos(Rt)*.25*mt/2*-1,.87+.24+mt-.05,ct.position.z+Math.sin(Rt)*.25*mt/2),tt(Lt)}{let Mt=new $(new bi([yt(0,0),yt(.13,0),yt(.16,.34),yt(.15,.34),yt(0,.32)],32),new Kt({color:2829099,roughness:.6,clearcoat:.2}));Mt.position.set(5.4,0,4.72),tt(Mt);let Rt=new _t({map:Th(),alphaTest:.5,side:Ve,roughness:.5,color:9416320});for(let mt=0;mt<9;mt++){let ct=.55+rt()*.45,Lt=new Ie(.09,ct,1,6);Lt.translate(0,ct/2,0);let Jt=Lt.attributes.position;for(let pe=0;pe<Jt.count;pe++){let $n=Jt.getY(pe)/ct;Jt.setX(pe,Jt.getX(pe)*(1-$n*.7)),Jt.setZ(pe,$n*$n*.06)}Lt.computeVertexNormals();let we=new $(Lt,Rt);we.position.set(5.4+(rt()-.5)*.12,.3,4.72+(rt()-.5)*.12),we.rotation.y=mt*.7+rt(),we.rotation.z=(rt()-.5)*.25,we.castShadow=!0,tt(we)}}{let Mt=new _t({color:1118481}),Rt=new $(new xe(.004,.004,.55,4),Mt);Rt.position.set(4.45,re-.275,4.2),a.add(Rt);let mt=new $(new Se(.14,24,12,0,Math.PI*2,0,Math.PI/2),new _t({color:14266986,metalness:.9,roughness:.3,side:Ve}));mt.position.set(4.45,re-.55,4.2),a.add(mt);let ct=new $(new Se(.045,12,8),new _t({emissive:16765600,emissiveIntensity:3}));ct.position.set(4.45,re-.58,4.2),a.add(ct);let Lt=new Vi(16765088,1.6,4.5,2);Lt.position.set(4.45,re-.65,4.2),a.add(Lt)}et(1,.04,.3,b,2.9,.85,4.83,.01),et(.03,.85,.03,R,2.45,.42,4.83,0),et(.03,.85,.03,R,3.35,.42,4.83,0),ht([[1,.04,.3,2.9,.85,4.83]]),s.hallTop=.87,h("furniture",2.4,3.4,4.65,5,.87)}let H=new $t;H.position.set(4,0,4.98),a.add(H);let nt=et(.95,2.15,.05,new Kt({color:3093811,roughness:.45,clearcoat:.3}),0,0,0,.005);a.remove(nt),H.add(nt),nt.position.set(.475,1.075,0);let Z=new $(new xe(.012,.012,.16,10),L);Z.rotation.z=Math.PI/2,Z.position.set(.82,1,-.05),nt.add(Z),s.door=H,s.doorPos=vs(...Xd(4.45,0,4.7)),s.ownerStart=vs(...Xd(4.45,0,5.7)),et(.06,2.2,.16,S,3.97,1.1,5,0),et(.06,2.2,.16,S,4.98,1.1,5,0),et(1.07,.06,.16,S,4.475,2.2,5,0);let Q=new $(new Ie(.9,.55),new _t({...gn([.35,.3,.24],256,40),roughness:1}));Q.rotation.x=-Math.PI/2,Q.position.set(4.47,.008,4.55),Q.receiveShadow=!0,a.add(Q)});{let H=new Kt({color:15986662,roughness:.9,transparent:!0,opacity:.55,side:Ve,sheen:.6,sheenColor:new Tt(16777215),depthWrite:!1});for(let nt of[-6.4,6.3]){let Z=new Ie(1.1,2.6,40,1),Q=Z.attributes.position;for(let st=0;st<Q.count;st++)Q.setZ(st,Math.sin(Q.getX(st)*22)*.05);Z.computeVertexNormals();let dt=new $(Z,H);dt.position.set(nt,1.32,-4.9),dt.castShadow=!1,a.add(dt)}}We.extra&&We.extra({W:s,curP:a,add:tt,mbox:et,solid:ht,scene:o,TX:Ah,wallM:v,accentM:y,oakM:_,walnutM:b,blackMetal:R,brass:L,lacquer:S,glassM:Xt,ceramic:q,V:vs,v2:yt});let T=new aa(16773596,4.2);T.castShadow=!0,T.shadow.mapSize.set(2048,2048);let j=T.shadow.camera;j.left=-9,j.right=9,j.top=8,j.bottom=-8,j.near=1,j.far=40,T.shadow.bias=-4e-4,T.shadow.normalBias=.02,T.shadow.radius=3,o.add(T),o.add(T.target),s.sun=T;let at=new sa(14674165,9074016,.55);o.add(at),s.hemi=at;let ft=(new la,null);for(let H of s.lamps){let nt=new Vi(H.color,2.5,4.5,2);nt.position.copy(H.pos),o.add(nt),H.light=nt}s.fills=[];for(let H of[-4.5,0,4.5]){let nt=new ra(14543103,6,9,1.1,.9,1.5);nt.position.set(H,2.4,-4.7),nt.target.position.set(H,0,-1.5),o.add(nt),o.add(nt.target),s.fills.push(nt)}return mw(s,n,{ceramic:q,glassM:Xt,wineGlassM:I,brass:L,blackMetal:R,steel:N,cushionM:K,cushionM2:J,oakM:_,walnutM:b,lacquer:S}),Je=null,s.floorTypeAt=(H,nt)=>{for(let Z=s.floorRegions.length-1;Z>=0;Z--){let Q=s.floorRegions[Z];if(H>Q.x0&&H<Q.x1&&nt>Q.z0&&nt<Q.z1)return Q.type}return"wood"},s.group=r,s}function Xs(o,t,e=32){let n=new bi(o,e);return new $(n,t)}var Rn=(o,t)=>new pr(o,o,t,12);function mw(o,t,e){let n=s=>{if(Je){let[r,a]=br(s.pos[0],s.pos[2]);s={...s,pos:[r,s.pos[1],a],rotY:(s.rotY||0)+Je.a}}return t.add(s)};jn("credenza");{let s=[yt(0,0),yt(.07,0),yt(.11,.06),yt(.13,.16),yt(.12,.26),yt(.07,.36),yt(.05,.42),yt(.065,.47),yt(.06,.475)],r=e.ceramic(4157034),a=new ae,l=Xs(s,r,40);a.add(l);let c=new _t({color:14272416,roughness:1});for(let h=0;h<6;h++){let u=new $(new xe(.004,.004,.55,4),c);u.position.set((rt()-.5)*.04,.68,(rt()-.5)*.04),u.rotation.set((rt()-.5)*.5,0,(rt()-.5)*.5),a.add(u);let d=new $(new Se(.06,10,8),new _t({color:15326400,roughness:1}));d.scale.set(.6,2.2,.6),d.position.set(u.position.x+Math.sin(u.rotation.z)*-.27,.95,u.position.z+Math.sin(u.rotation.x)*.27),a.add(d)}o.vase=n({name:"the vase",kind:"vase",mesh:a,mass:2.2,pos:[-1.05,o.credenzaTop+.001,-4.6],shapes:[{shape:Rn(.12,.47),offset:[0,.235,0]}],breakable:{threshold:2.2,lathe:s,mat:r,sectors:6,bands:3,points:600,slowmo:!0,mess:"water"},knock:{fall:!0},knockPts:0,evidence:4,grab:!1})}{let s=new ae,r=new $(new zn(.3,.38,.03,2,.006),e.blackMetal);s.add(r);let a=new $(new Ie(.24,.32),new _t({map:Mr(0),roughness:.5}));a.position.z=.016,s.add(a),r.position.y=.19,a.position.y=.19,s.rotation.x=-.15,n({name:"the photo frame",kind:"frame",mesh:s,mass:.6,pos:[-2.1,o.credenzaTop,-4.62],shapes:[{shape:new an(new E(.15,.19,.03)),offset:[0,.19,0]}],breakable:{threshold:2.6,count:10,size:.05,flat:!0,mat:e.glassM,points:250,spread:.3,height:.3},knock:{fall:!0},evidence:3,grabbable:!0})}let i=[9059118,3033692,14207395,3955259,2039583];for(let s=0;s<5;s++){let r=.2+rt()*.06,a=.15,l=.03+rt()*.02,c=new $(new zn(l,r,a,1,.004),new _t({color:i[s],roughness:.7}));c.position.y=r/2;let h=new ae;h.add(c),n({name:"a book",kind:"book",mesh:h,mass:.4,pos:[-2.45+s*.045,o.credenzaTop,-4.6],shapes:[{shape:new an(new E(l/2,r/2,a/2)),offset:[0,r/2,0]}],knock:{fall:!0},knockPts:40,evidence:1,grabbable:!0,chewable:150})}jn("plant");{let s=new ae,r=[yt(0,0),yt(.2,0),yt(.23,.04),yt(.25,.42),yt(.26,.45),yt(.23,.45),yt(.22,.43)],a=e.ceramic(14209734);a.roughness=.6,a.clearcoat=.1;let l=Xs(r,a,32);s.add(l);let c=new $(new Zr(.22,24),new _t({color:2891540,roughness:1}));c.rotation.x=-Math.PI/2,c.position.y=.41,s.add(c);let h=new _t({color:5916210,roughness:.9}),u=new _t({map:Th(),alphaTest:.5,side:Ve,roughness:.55}),d=new Ie(.2,.26);d.translate(0,.13,0);for(let f=0;f<3;f++){let p=f*2.1,x=1.1+f*.25,m=new $(new xe(.012,.018,x,6),h);m.position.set(Math.cos(p)*.06,.42+x/2,Math.sin(p)*.06),m.rotation.z=Math.cos(p)*.12,m.rotation.x=Math.sin(p)*.12,s.add(m);for(let g=0;g<9;g++){let v=new $(d,u),M=.42+x*(.35+g/12);v.position.set(m.position.x+Math.cos(p)*.12*(M-.4),M,m.position.z+Math.sin(p)*.12*(M-.4)),v.rotation.set(-.6-rt()*.6,g*2.4+rt(),0,"YXZ"),v.castShadow=!0,s.add(v)}}o.plant=n({name:"the big plant",kind:"plant",mesh:s,mass:6,pos:[-5.3,0,-3.65],shapes:[{shape:Rn(.25,.45),offset:[0,.225,0]},{shape:Rn(.3,.9),offset:[0,1.2,0]}],knock:{tip:!0},knockPts:450,evidence:12,diggable:!0,mess:"soil"})}jn("living");{let s=new ae,r=new $(new xe(.16,.18,.03,24),e.blackMetal);r.position.y=.015,s.add(r);let a=new $(new xe(.012,.012,1.45,8),e.brass);a.position.y=.75,s.add(a);let l=new $(new xe(.17,.23,.3,28,1,!0),new _t({color:15920093,roughness:.9,side:Ve,emissive:16767392,emissiveIntensity:.25}));l.position.y=1.5,s.add(l);let c=new $(new Se(.04,10,8),new _t({emissive:16765600,emissiveIntensity:4}));c.position.y=1.45,s.add(c),o.floorLamp=n({name:"the floor lamp",kind:"lamp",mesh:s,mass:4,pos:[-3.3,0,-3.5],shapes:[{shape:Rn(.17,.05),offset:[0,.025,0]},{shape:Rn(.03,1.3),offset:[0,.7,0]},{shape:Rn(.2,.3),offset:[0,1.5,0]}],knock:{tip:!0},knockPts:350,evidence:6,breakable:{threshold:6.5,count:8,size:.06,mat:new _t({color:15920093,roughness:.9}),points:200}}),o.lampLight=new Vi(16763274,1.5,3.5,2),s.add(o.lampLight),o.lampLight.position.y=1.45}{let a=new zn(.12,.42,.42,3,.06),l=[[-3.2+.2,.68,-1.9-.9,e.cushionM],[-3.2+.2,.68,-1.9+.9,e.cushionM2],[-3.2+.18,.66,-1.9+.1,e.cushionM]];o.cushions=[];for(let[c,h,u,d]of l){let f=new ae,p=new $(a,d);f.add(p),p.rotation.z=.25,o.cushions.push(n({name:"a cushion",kind:"cushion",mesh:f,mass:.5,pos:[c,h,u],shapes:[{shape:new an(new E(.08,.2,.2))}],grabbable:!0,chewable:400,chewFx:"feathers",evidence:4,homeZone:o.sofaSeat,knock:{move:.7},knockPts:60,angDamp:.4}))}}{let s=new ae,r=new $(new zn(.05,.02,.19,2,.008),new _t({color:1381653,roughness:.4}));r.position.y=.01,s.add(r),n({name:"the TV remote",kind:"remote",mesh:s,mass:.15,pos:[-4.8,o.coffeeTop,-1.6],rotY:.4,shapes:[{shape:new an(new E(.025,.01,.095)),offset:[0,.01,0]}],grabbable:!0,chewable:200,evidence:3,knock:{fall:!0},knockPts:30})}jn("kitchen");{let s=[yt(0,0),yt(.042,0),yt(.045,.005),yt(.046,.1),yt(.04,.1),yt(.039,.01),yt(0,.01)],r=[15921128,3100522,12935230];o.mugs=[];for(let a=0;a<3;a++){let l=e.ceramic(r[a]),c=new ae;c.add(Xs(s,l,24));let h=new $(new Ke(.028,.007,8,14,Math.PI),l);h.rotation.z=-Math.PI/2,h.position.set(.046,.05,0),c.add(h),o.mugs.push(n({name:"a mug",kind:"mug",mesh:c,mass:.3,pos:[3.75+(a-1)*.12,o.islandTop,-1.5+a*.35],rotY:rt()*6,shapes:[{shape:Rn(.046,.1),offset:[0,.05,0]}],breakable:{threshold:2.4,lathe:s,mat:l,sectors:4,bands:2,points:150,extras:[h.geometry]},knock:{fall:!0},evidence:2,grabbable:!0}))}}{let s=[yt(0,0),yt(.08,0),yt(.16,.05),yt(.19,.1),yt(.18,.1),yt(.15,.055),yt(0,.015)],r=e.ceramic(15328474),a=new ae;a.add(Xs(s,r,32)),n({name:"the fruit bowl",kind:"bowl",mesh:a,mass:.8,pos:[4.05,o.islandTop,-.5],shapes:[{shape:Rn(.17,.06),offset:[0,.03,0]}],breakable:{threshold:2.4,lathe:s,mat:r,sectors:5,bands:2,points:200},knock:{fall:!0},evidence:2});for(let l=0;l<4;l++){let c=new $(new Se(.04,16,12),new Kt({color:l%2?11740702:9417530,roughness:.35,clearcoat:.5})),h=new ae;h.add(c),n({name:"an apple",kind:"apple",mesh:h,mass:.15,pos:[4.05+Math.cos(l*1.6)*.07,o.islandTop+.07+(l>2?.05:0),-.5+Math.sin(l*1.6)*.07],shapes:[{shape:new qs(.04)}],grabbable:!0,chewable:80,evidence:1,knock:{fall:!0},knockPts:20})}}{let s=new ae,r=new _t({color:14264424,roughness:.85}),a=new _t({color:10116906,roughness:.8}),l=[8367676,14174010,15779402,15185568],c=d=>{let f=new $(new zn(.13,.022,.13,2,.008),r);f.position.y=d,s.add(f);let p=new $(new zn(.135,.018,.135,2,.007),a);p.position.y=d-.002,p.scale.set(1.02,.9,1.02),s.add(p)};c(.012),c(.062),l.forEach((d,f)=>{let p=new $(new zn(.135-f*.004,.008,.135-f%2*.01,1,.003),new _t({color:d,roughness:.6}));p.position.y=.027+f*.008,p.rotation.y=f*.12,s.add(p)}),s.rotation.z=0,o.sandwich=n({name:"the sandwich",kind:"sandwich",mesh:s,mass:.2,pos:[4.15,o.islandTop,-1.62],rotY:.5,shapes:[{shape:new an(new E(.065,.037,.065)),offset:[0,.037,0]}],grabbable:!0,chewable:300,chewFx:"crumbs",evidence:3,knock:{fall:!0},knockPts:30});let h=new ae,u=[16052196,15327692,14674158];for(let d=0;d<4;d++){let f=new $(new De(.22-d*.012,.006,.11+d%2*.02),new _t({color:u[d%3],roughness:.9}));f.position.set((d-1.5)*.02,.004+d*.006,(d%2-.5)*.02),f.rotation.y=(d-1.5)*.25,h.add(f)}jn("hall"),o.mail=n({name:"the mail",kind:"mail",mesh:h,mass:.2,pos:[4.75,0,4.55],rotY:.3,shapes:[{shape:new an(new E(.11,.014,.07)),offset:[0,.014,0]}],grabbable:!0,chewable:250,chewFx:"paper",evidence:4})}jn("dining");{let s=[yt(0,0),yt(.07,0),yt(.09,.008),yt(.13,.018),yt(.135,.022),yt(.128,.022),yt(.08,.012),yt(0,.01)],r=e.ceramic(16250352);for(let[l,c]of[[-.45,-.22],[.45,-.22],[-.45,.22],[.45,.22]]){let h=new ae;h.add(Xs(s,r,32)),n({name:"a plate",kind:"plate",mesh:h,mass:.4,pos:[o.dining.x+l,o.diningTop,o.dining.z+c],shapes:[{shape:Rn(.13,.022),offset:[0,.011,0]}],breakable:{threshold:2.2,lathe:s,mat:r,sectors:5,bands:2,points:150},knock:{fall:!0},evidence:2})}let a=[yt(0,0),yt(.035,0),yt(.036,.004),yt(.005,.01),yt(.005,.1),yt(.03,.12),yt(.04,.17),yt(.036,.21),yt(.035,.212)];for(let[l,c]of[[-.25,-.05],[.3,.08]]){let h=new ae;h.add(Xs(a,e.wineGlassM,24)),n({name:"a wine glass",kind:"glass",mesh:h,mass:.2,pos:[o.dining.x+l,o.diningTop,o.dining.z+c],shapes:[{shape:Rn(.035,.21),offset:[0,.105,0]}],breakable:{threshold:1.6,lathe:a,mat:e.wineGlassM,sectors:4,bands:3,points:220},knock:{fall:!0},evidence:2,castShadow:!1})}}{let s=e.oakM;for(let[r,a,l]of[[-.45,-.6,0],[.45,-.6,0],[-.45,.6,Math.PI],[.45,.6,Math.PI]]){let c=new ae,h=new $(new zn(.44,.04,.42,2,.01),s);h.position.y=.45,c.add(h);let u=new $(new zn(.44,.3,.03,2,.01),s);u.position.set(0,.72,-.2),c.add(u);for(let[d,f]of[[-.19,-.18],[.19,-.18],[-.19,.18],[.19,.18]]){let p=new $(new xe(.014,.012,.45,6),e.blackMetal);p.position.set(d,.225,f),c.add(p)}n({name:"a chair",kind:"chair",mesh:c,mass:4.5,pos:[o.dining.x+r,0,o.dining.z+a],rotY:l,shapes:[{shape:new an(new E(.22,.02,.21)),offset:[0,.45,0]},{shape:new an(new E(.22,.15,.015)),offset:[0,.72,-.2]},...[[-.19,-.18],[.19,-.18],[-.19,.18],[.19,.18]].map(([d,f])=>({shape:new an(new E(.015,.225,.015)),offset:[d,.225,f]}))],knock:{tip:!0},knockPts:80,evidence:2})}jn("kitchen");for(let r of o.stools){let a=new ae,l=new $(new xe(.18,.17,.05,24),e.walnutM);l.position.y=.68,a.add(l);for(let h=0;h<4;h++){let u=new $(new xe(.012,.014,.68,6),e.blackMetal),d=h*Math.PI/2+.78;u.position.set(Math.cos(d)*.12,.34,Math.sin(d)*.12),u.rotation.set(Math.sin(d)*-.12,0,Math.cos(d)*.12),a.add(u)}let c=new $(new Ke(.13,.008,6,20),e.blackMetal);c.rotation.x=Math.PI/2,c.position.y=.25,a.add(c),n({name:"a stool",kind:"chair",mesh:a,mass:3.5,pos:[r.x,0,r.z],shapes:[{shape:Rn(.18,.05),offset:[0,.68,0]},{shape:Rn(.12,.66),offset:[0,.33,0]}],knock:{tip:!0},knockPts:70,evidence:2})}}jn("kitchen");{let s=new ae,r=new $(new xe(.16,.15,.55,24),e.steel);r.position.y=.275,s.add(r);let a=new $(new xe(.165,.165,.03,24),e.blackMetal);a.position.y=.565,s.add(a),o.trash=n({name:"the bin",kind:"trash",mesh:s,mass:2.5,pos:[6.1,0,-4.6],shapes:[{shape:Rn(.16,.58),offset:[0,.29,0]}],knock:{tip:!0},knockPts:300,evidence:8,mess:"trash"})}jn("hall");{let s=new Kt({color:5978662,roughness:.45,clearcoat:.4}),r=new _t({color:15262422,roughness:.8});for(let[a,l]of[[5.6,.1],[5.85,-.15]]){let c=new ae,h=new $(new zs(.045,.18,6,12),s);h.rotation.x=Math.PI/2,h.scale.set(1,1,.9),h.position.y=.05,c.add(h);let u=new $(new zn(.1,.02,.28,2,.008),r);u.position.y=.01,c.add(u),n({name:"a shoe",kind:"shoe",mesh:c,mass:.4,pos:[a,0,4.2],rotY:l,shapes:[{shape:new an(new E(.05,.045,.14)),offset:[0,.045,0]}],grabbable:!0,chewable:350,evidence:6})}}jn("bedroom");{let s=new ae,r=[yt(0,0),yt(.08,0),yt(.1,.08),yt(.09,.2),yt(.03,.26),yt(.02,.3)],a=e.ceramic(9071439);s.add(Xs(r,a,28));let l=new $(new xe(.1,.14,.18,24,1,!0),new _t({color:15920093,roughness:.9,side:Ve,emissive:16767392,emissiveIntensity:.3}));l.position.y=.37,s.add(l),n({name:"the bedside lamp",kind:"tlamp",mesh:s,mass:1.2,pos:[-5.62,o.nightTop,4.75],shapes:[{shape:Rn(.1,.3),offset:[0,.15,0]},{shape:Rn(.13,.18),offset:[0,.37,0]}],breakable:{threshold:2.3,lathe:r,mat:a,sectors:4,bands:2,points:300},knock:{fall:!0},evidence:3});let c=[yt(0,0),yt(.035,0),yt(.038,.12),yt(.034,.12),yt(.031,.006),yt(0,.006)],h=new ae;h.add(Xs(c,e.wineGlassM,20));let u=new $(new xe(.031,.03,.08,16),new Kt({color:13625072,transparent:!0,opacity:.35,roughness:0}));u.position.y=.045,h.add(u),n({name:"the water glass",kind:"glass",mesh:h,mass:.25,pos:[-5.42,o.nightTop,4.62],shapes:[{shape:Rn(.037,.12),offset:[0,.06,0]}],breakable:{threshold:1.6,lathe:c,mat:e.wineGlassM,sectors:4,bands:2,points:150,mess:"water"},knock:{fall:!0},evidence:2,castShadow:!1})}jn("living");{let s=new ae,r=new $(new zn(.05,.72,1.25,2,.01),new Kt({color:657930,roughness:.15,clearcoat:1}));r.position.y=.45,s.add(r);let a=new $(new Ie(1.2,.67),new Ln({map:qd(),toneMapped:!0}));a.rotation.y=Math.PI/2,a.position.set(.026,.45,0),s.add(a);let l=new $(new De(.22,.02,.4),e.blackMetal);l.position.y=.01,s.add(l);let c=new $(new De(.03,.1,.06),e.blackMetal);c.position.y=.07,s.add(c),o.tv=n({name:"the TV",kind:"tv",mesh:s,mass:9,pos:[-6.78,.57,-1.9],shapes:[{shape:new an(new E(.11,.01,.2)),offset:[0,.01,0]},{shape:new an(new E(.03,.36,.62)),offset:[0,.45,0]}],breakable:{threshold:3.2,count:14,size:.12,flat:!0,mat:new Kt({color:657930,roughness:.15,clearcoat:1}),points:1200,spread:.6,height:.6,slowmo:!0},knock:{fall:!0},evidence:15})}jn("bath");{let s=new ae,r=new $(new xe(.055,.055,.1,24),new _t({map:za(),roughness:.95}));r.rotation.z=Math.PI/2,s.add(r),o.tp=n({name:"the toilet paper",kind:"tp",mesh:s,mass:.15,pos:[o.tpSpot.x,o.tpSpot.y,o.tpSpot.z],shapes:[{shape:new an(new E(.05,.055,.055))}],grabbable:!0,evidence:2}),o.tp.body.type=qt.KINEMATIC,o.tp.onHolder=!0,o.tp.roll=r}jn("living");{let s=new ae,r=new $(new xe(.04,.04,.1,16),new Kt({color:15524818,roughness:.6,transmission:0,sheen:.3}));r.position.y=.05,s.add(r),n({name:"a candle",kind:"candle",mesh:s,mass:.3,pos:[-5.05,o.coffeeTop,-2.3],shapes:[{shape:Rn(.04,.1),offset:[0,.05,0]}],grabbable:!0,chewable:120,knock:{fall:!0},knockPts:40,evidence:1})}}function gw(o,t){if(t<=o[0].t)return o[0];for(let e=1;e<o.length;e++)if(t<=o[e].t){let n=o[e-1],i=o[e],s=(t-n.t)/(i.t-n.t);s=s*s*(3-2*s);let r={};for(let a in i)r[a]=(n[a]??i[a])+((i[a]??0)-(n[a]??i[a]))*s;return r}return o[o.length-1]}function Ei(o,{seg:t=28,ring:e=22,capStart:n=.12,capEnd:i=.12,squareness:s=2.2}={}){let r=o.map((f,p)=>({t:p/(o.length-1),x:0,y:0,...f})),a=[],l=[],c=[],h=2/s;for(let f=0;f<=t;f++){let p=f/t,x=gw(r,p),m=1;p<n&&(m=Math.sqrt(Math.max(0,Math.sin(p/n*Math.PI/2)))),p>1-i&&(m=Math.sqrt(Math.max(0,Math.sin((1-p)/i*Math.PI/2)))),m=Math.max(m,.001);for(let g=0;g<=e;g++){let v=g/e*Math.PI*2,M=Math.cos(v),y=Math.sin(v),w=Math.sign(M)*Math.pow(Math.abs(M),h),S=Math.sign(y)*Math.pow(Math.abs(y),h),A=x.x+w*x.w*m,P=x.y+(S>0?S*x.top:S*x.bot)*m;a.push(A,P,x.z),l.push(g/e,p)}}for(let f=0;f<t;f++)for(let p=0;p<e;p++){let x=f*(e+1)+p,m=x+e+1;c.push(x,x+1,m,m,x+1,m+1)}let u=new He;u.setAttribute("position",new oe(a,3)),u.setAttribute("uv",new oe(l,2)),u.setIndex(c),u.computeVertexNormals();let d=u.attributes.normal;for(let f=0;f<=t;f++){let p=f*(e+1),x=p+e,m=(d.getX(p)+d.getX(x))/2,g=(d.getY(p)+d.getY(x))/2,v=(d.getZ(p)+d.getZ(x))/2,M=Math.hypot(m,g,v)||1;d.setXYZ(p,m/M,g/M,v/M),d.setXYZ(x,m/M,g/M,v/M)}return u}var Ba=class{constructor(t,e,n,i=1,s=null){this.count=t,this.ring=e,this.radiusFn=n,this.flat=i,this.profile=s;let r=new He,a=t*(e+1);r.setAttribute("position",new Ze(new Float32Array(a*3),3)),r.setAttribute("normal",new Ze(new Float32Array(a*3),3));let l=[];for(let h=0;h<t;h++)for(let u=0;u<=e;u++)l.push(u/e,h/(t-1));r.setAttribute("uv",new oe(l,2));let c=[];for(let h=0;h<t-1;h++)for(let u=0;u<e;u++){let d=h*(e+1)+u,f=d+e+1;c.push(d,f,d+1,f,f+1,d+1)}r.setIndex(c),this.geometry=r,this._t=new U,this._n=new U,this._b=new U,this._up=new U}update(t,e=new U(0,1,0)){let n=this.geometry.attributes.position.array,i=this.geometry.attributes.normal.array,{ring:s,count:r}=this,a=0;for(let l=0;l<r;l++){let c=t[l],h=t[Math.max(0,l-1)],u=t[Math.min(r-1,l+1)];this._t.subVectors(u,h).normalize(),this._b.crossVectors(this._t,e),this._b.lengthSq()<1e-6&&this._b.set(1,0,0),this._b.normalize(),this._n.crossVectors(this._b,this._t).normalize();let d=this.radiusFn(l/(r-1));for(let f=0;f<=s;f++){let p=f/s*Math.PI*2,x=Math.cos(p),m=Math.sin(p),g=this._b.x*x+this._n.x*m,v=this._b.y*x+this._n.y*m,M=this._b.z*x+this._n.z*m,y=d*(Math.abs(m)>0,1),w=x,S=m;if(this.profile){let b=this.profile(x,m,l/(r-1));w=b[0],S=b[1]}let A=this._b.x*w*d+this._n.x*S*d*this.flat,P=this._b.y*w*d+this._n.y*S*d*this.flat,_=this._b.z*w*d+this._n.z*S*d*this.flat;n[a*3]=c.x+A,n[a*3+1]=c.y+P,n[a*3+2]=c.z+_,i[a*3]=g,i[a*3+1]=v,i[a*3+2]=M,a++}}this.geometry.attributes.position.needsUpdate=!0,this.profile&&this.geometry.computeVertexNormals(),this.geometry.attributes.normal.needsUpdate=!0,this.geometry.computeBoundingSphere()}};function Dh({base:o=12880446,tip:t=15781775,density:e=[60,60],len:n=.03,droop:i=.6,tipAmt:s=.7,shells:r=14,clump:a=.5,sheen:l=1,comb:c=[0,0,-1],combAmt:h=.6,thin:u=1,featherDir:d=[0,-1,0],featherAmt:f=0,shadeDir:p=[0,1,0],dark:x=8013336,darkAmt:m=0,light:g=15783588,lightAmt:v=0,wave:M=.12,skinDark:y=.5,longCoat:w=0}={}){let S=new Kt({color:o,roughness:.6,sheen:l,sheenRoughness:.3,sheenColor:new Tt(t)});S.alphaToCoverage=!0,S.alphaTest=.5;let A={furLen:{value:n},shellsF:{value:r},furDensity:{value:new wt(...e)},droop:{value:i},tipColor:{value:new Tt(t)},tipAmt:{value:s},clump:{value:a},windT:{value:0},comb:{value:new U(...c).normalize()},combAmt:{value:h},thin:{value:u},featherDir:{value:new U(...d).normalize()},featherAmt:{value:f},shadeDir:{value:new U(...p).normalize()},darkCol:{value:new Tt(x)},darkAmt:{value:m},lightCol:{value:new Tt(g)},lightAmt:{value:v},wave:{value:M},skinDark:{value:y},longCoat:{value:w}};return S.userData.uniforms=A,S.onBeforeCompile=P=>{Object.assign(P.uniforms,A),P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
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
        diffuseColor.a = min(min(aLock, aH), aR);`)},S.customProgramCacheKey=()=>"fur7_"+r,S}function wr(o,t,e=14){let n=new cs(o.geometry,t,e),i=new de;for(let s=0;s<e;s++)n.setMatrixAt(s,i);return n.frustumCulled=!1,n.castShadow=!1,n.receiveShadow=!0,n.userData.maxShells=e,o.add(n),o.userData.fur=n,n}function Io(o,t=!1){let e=o[0].index!==null,n=new Set(Object.keys(o[0].attributes)),i=new Set(Object.keys(o[0].morphAttributes)),s={},r={},a=o[0].morphTargetsRelative,l=new He,c=0;for(let h=0;h<o.length;++h){let u=o[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<o.length;++d){let f=o[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=o[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=R0(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in r){let u=r[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<r[h].length;++x)f.push(r[h][x][d]);let p=R0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function R0(o){let t,e,n,i=-1,s=0;for(let c=0;c<o.length;++c){let h=o[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let r=new t(s),a=new Ze(r,e,n),l=0;for(let c=0;c<o.length;++c){let h=o[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else r.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function C0(o,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=o.getIndex(),i=o.getAttribute("position"),s=n?n.count:i.count,r=0,a=Object.keys(o.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let v=0,M=a.length;v<M;v++){let y=a[v],w=o.attributes[y];l[y]=new w.constructor(new w.array.constructor(w.count*w.itemSize),w.itemSize,w.normalized);let S=o.morphAttributes[y];S&&(c[y]||(c[y]=[]),S.forEach((A,P)=>{let _=new A.array.constructor(A.count*A.itemSize);c[y][P]=new A.constructor(_,A.itemSize,A.normalized)}))}let f=t*.5,p=Math.log10(1/t),x=Math.pow(10,p),m=f*x;for(let v=0;v<s;v++){let M=n?n.getX(v):v,y="";for(let w=0,S=a.length;w<S;w++){let A=a[w],P=o.getAttribute(A),_=P.itemSize;for(let b=0;b<_;b++)y+=`${~~(P[u[b]](M)*x+m)},`}if(y in e)h.push(e[y]);else{for(let w=0,S=a.length;w<S;w++){let A=a[w],P=o.getAttribute(A),_=o.morphAttributes[A],b=P.itemSize,R=l[A],L=c[A];for(let N=0;N<b;N++){let B=u[N],F=d[N];if(R[F](r,P[B](M)),_)for(let D=0,K=_.length;D<K;D++)L[D][F](r,_[D][B](M))}}e[y]=r,h.push(r),r++}}let g=o.clone();for(let v in o.attributes){let M=l[v];if(g.setAttribute(v,new M.constructor(M.array.slice(0,r*M.itemSize),M.itemSize,M.normalized)),v in c)for(let y=0;y<c[v].length;y++){let w=c[v][y];g.morphAttributes[v][y]=new w.constructor(w.array.slice(0,r*w.itemSize),w.itemSize,w.normalized)}}return g.setIndex(h),g}var Me=(o=0,t=0,e=0)=>new U(o,t,e),ye=Me(),Qi=Me(),Ua=new hn,xn=(o,t,e)=>Math.max(t,Math.min(e,o)),$i=(o,t,e,n)=>o+(t-o)*(1-Math.exp(-e*n)),ui=o=>o*o*(3-2*o),Yd={golden:{coat:10839082,tip:13406544,light:12420422,saddle:8275736,cream:14465150,ear:10840622,skin:9395240,faceTip:13605724,faceSkin:9855532,earTip:13209676,earDark:8210200,earLight:14263904,iris:3808266,len:1,dirt:4862498},lab:{coat:1775122,tip:3418916,light:2366744,saddle:920329,cream:3155743,ear:1511951,skin:1511951,faceTip:3089951,faceSkin:1906451,earTip:2892830,earDark:920329,earLight:3484451,iris:3808266,len:.55,dirt:3877404},choc:{coat:4991768,tip:7554088,light:6043167,saddle:3086862,cream:8145965,ear:4663062,skin:3941142,faceTip:7225638,faceSkin:4991768,earTip:6962724,earDark:3086862,earLight:8145965,iris:5911572,len:.55,dirt:3022870},husky:{coat:8026750,tip:11842742,light:15263457,saddle:2829102,cream:16184558,ear:3684411,skin:3814452,faceTip:15921386,faceSkin:13486272,earTip:5855581,earDark:2105379,earLight:15263457,iris:6263759,len:.8,earsUp:!0,paw:15263457,dirt:5916214}},Zn=Yd.golden,js,No,zh,Oa,Zs,I0,jd;function N0(o){Zn=Yd[o]||Yd.golden,{coat:js,tip:No,light:zh,saddle:Oa,cream:Zs,ear:I0,skin:jd}=Zn}N0("golden");var P0=.45,kn=.026,Fh=class{constructor(t,e=1,n={}){N0(n.breed||"golden"),this.breed=n.breed||"golden",this.collarColor=n.collar??11545122,this.collarMetal=!!n.collarMetal,this.scene=t,this.pal=Zn,this.root=new $t,t.add(this.root),this.shells=e>.6?22:12,this.mats=[],this.t=0,this.build(),this.initGait(),this.dirt=0}fur(t){let e=Dh({shells:this.shells,...t,len:(t.len??.03)*Zn.len});return this.mats.push(e),e}skin(t=jd){return new Kt({color:t,roughness:.85,sheen:.6,sheenColor:new Tt(No),sheenRoughness:.6})}part(t,e,n,i,s=1){let r=new $(t,e);return r.castShadow=!0,r.receiveShadow=!0,i.add(r),n&&wr(r,n,Math.max(3,Math.round(this.shells*s))),r}build(){let t=this.skin(jd);this.skinMat=t;let e=(q,I,tt,et,ht,It,ee,O=0,re=0,kt=0,Vt=16,At=12)=>{let fe=new Se(q,Vt,At);return fe.applyMatrix4(new de().compose(Me(ht,It,ee),new hn().setFromEuler(new un(O,re,kt)),Me(I,tt,et))),fe};this.body=new $t,this.body.position.y=P0,this.root.add(this.body);let n=Ei([{z:-.36,y:.02,w:.07,top:.07,bot:.07},{z:-.3,y:.03,w:.115,top:.1,bot:.11},{z:-.23,y:.035,w:.112,top:.098,bot:.085},{z:-.15,y:.034,w:.098,top:.094,bot:.056},{z:-.07,y:.024,w:.118,top:.102,bot:.11},{z:.04,y:.018,w:.134,top:.118,bot:.19},{z:.15,y:.026,w:.134,top:.132,bot:.212},{z:.24,y:.042,w:.118,top:.134,bot:.17},{z:.33,y:.06,w:.075,top:.1,bot:.1}],{seg:40,ring:30,capStart:.1,capEnd:.14,squareness:1.85});this.furBody=this.fur({len:.009,density:[520,140],droop:.45,base:js,tip:No,tipAmt:.55,comb:[0,-.2,-1],combAmt:.92,clump:.8,featherDir:[0,-1,.1],featherAmt:2.4,shadeDir:[0,1,0],dark:Oa,darkAmt:.45,light:Zs,lightAmt:.35}),this.torso=this.part(n,t,this.furBody,this.body);let i=Io([e(.05,.42,1.7,1.2,-.1,.045,.2,-.45,0,-.1),e(.05,.42,1.7,1.2,.1,.045,.2,-.45,0,.1)]),s=Ei([{z:.14,y:-.04,w:.1,top:.09,bot:.12},{z:.24,y:0,w:.1,top:.1,bot:.13},{z:.29,y:.02,w:.05,top:.05,bot:.07}],{seg:14,ring:20});this.part(s,t,this.fur({len:.028,density:[170,44],thin:1.3,wave:.3,droop:1.1,base:zh,tip:Zs,comb:[0,-1,-.25],combAmt:.8,clump:1,featherDir:[0,-1,.4],featherAmt:.6,shadeDir:[0,1,0],dark:js,darkAmt:.3,light:Zs,lightAmt:.5,longCoat:1}),this.body,1),this.neck=new $t,this.neck.position.set(0,.06,.235),this.neck.rotation.x=-.92,this.body.add(this.neck);let r=Ei([{z:-.09,w:.112,top:.11,bot:.13},{z:.04,w:.1,top:.094,bot:.11},{z:.13,w:.086,top:.082,bot:.092},{z:.2,y:.006,w:.074,top:.07,bot:.074},{z:.24,y:.012,w:.066,top:.06,bot:.062}],{seg:18,ring:22,capStart:.05,capEnd:.08});this.part(r,t,this.fur({len:.016,density:[380,110],droop:.6,base:js,tip:No,comb:[0,-.3,-1],combAmt:.9,clump:.8,featherDir:[0,-1,0],featherAmt:2.6,shadeDir:[0,1,0],dark:Oa,darkAmt:.35,light:Zs,lightAmt:.4}),this.neck);{let q=this.collarMetal?new Kt({color:this.collarColor,metalness:1,roughness:.28}):new Kt({color:this.collarColor,roughness:.55,sheen:.4,sheenColor:new Tt(16777215),clearcoat:.2}),I=new $(new Ke(1,.14,10,56),q);I.scale.set(.106*Zn.len**.25,.104,.1),I.position.set(0,-.004,.115),I.castShadow=!0,this.neck.add(I),this.collar=I;let tt=new Kt({color:14266970,metalness:1,roughness:.25}),et=new $(new xe(.016,.016,.004,20),tt);et.rotation.z=Math.PI/2,et.rotation.y=Math.PI/2,et.position.set(0,-.128,.128),this.neck.add(et)}this.head=new $t,this.head.position.set(0,0,.215),this.neck.add(this.head),this.headTilt=new $t,this.headTilt.scale.setScalar(1.27),this.head.add(this.headTilt);let a=this.headTilt,l=Ei([{z:-.09,y:.05,w:.034,top:.026,bot:.03},{z:-.058,y:.054,w:.07,top:.048,bot:.058},{z:-.012,y:.053,w:.084,top:.052,bot:.07},{z:.028,y:.047,w:.076,top:.05,bot:.07},{z:.056,y:.03,w:.058,top:.046,bot:.062},{z:.078,y:.014,w:.053,top:.038,bot:.06},{z:.108,y:.008,w:.05,top:.034,bot:.056},{z:.128,y:.005,w:.046,top:.03,bot:.05},{z:.143,y:.003,w:.038,top:.025,bot:.04}],{seg:44,ring:32,capStart:.12,capEnd:.12,squareness:2.2}),c={len:.006,droop:.12,base:zh,tip:Zn.faceTip,tipAmt:.4,comb:[0,.05,-1],combAmt:.9,clump:.25,wave:.04,shadeDir:[0,1,0],dark:js,darkAmt:.3,light:Zs,lightAmt:.45,skinDark:.65},h=this.skin(Zn.faceSkin);this.headMesh=this.part(l,h,this.fur({...c,density:[360,140],thin:.95}),a,.55);let u=Io([e(.032,.2,.7,1.5,-.036,-.036,.086,-.08,.1,.02),e(.032,.2,.7,1.5,.036,-.036,.086,-.08,-.1,-.02)]);this.part(u,h,this.fur({...c,len:.005,density:[130,56],comb:[0,-.4,-1]}),a,.5);let d=new _t({color:1839629,roughness:.55}),f=new $(Io([e(.03,.1,.06,1.42,-.036,-.0565,.084,-.08,.1,.02),e(.03,.1,.06,1.42,.036,-.0565,.084,-.08,-.1,-.02),e(.006,.5,.8,1.2,-.035,-.05,.042,0,.3,.4),e(.006,.5,.8,1.2,.035,-.05,.042,0,-.3,-.4)]),d);a.add(f),this.brows=[];for(let q of[-1,1]){let I=new $(new Se(.02,14,10),t);I.scale.set(1.05,.3,.62),I.position.set(q*.04,.077,.049),I.rotation.set(-.25,q*.45,q*-.3),a.add(I),wr(I,this.fur({...c,density:[90,44]}),Math.max(3,Math.round(this.shells*.5))),this.brows.push(I)}let p=new Kt({color:1380366,roughness:.42,clearcoat:.5,clearcoatRoughness:.35}),x=new $(e(.018,1.35,.84,.88,0,.012,.142),p);a.add(x);let m=new Ln({color:328451});a.add(new $(Io([e(.0048,1,.55,.5,-.0088,.009,.1555,0,0,.5),e(.0048,1,.55,.5,.0088,.009,.1555,0,0,-.5)]),m));let g=new Kt({color:Zn.iris,roughness:.12,clearcoat:1,clearcoatRoughness:.03}),v=new Kt({color:393987,roughness:.1,clearcoat:1,clearcoatRoughness:.02}),M=new _t({color:919558,roughness:.45});this.eyes=[];for(let q of[-1,1]){let I=new $t;I.position.set(q*.044,.058,.056),I.rotation.set(.05,q*.55,q*.16,"YXZ"),a.add(I);let tt=new $(new Se(.0098,18,12),M);tt.scale.set(1.3,.86,.62),I.add(tt);let et=new $(new Se(.0091,22,16),g);et.scale.set(1.1,.78,.62),et.position.z=.0016,I.add(et);let ht=new $(new Se(.0046,14,10),v);ht.scale.set(1,1,.5),ht.position.z=.0058,I.add(ht);let It=new $(new Ke(.0094,.0026,10,32),M);It.scale.set(1.2,.82,1),It.position.z=.0022,I.add(It),this.eyes.push(I)}this.jaw=new $t,this.jaw.position.set(0,-.028,.025),this.jaw.scale.set(.85,.9,.88),a.add(this.jaw);let y=Ei([{z:-.02,y:-.006,w:.036,top:.012,bot:.026},{z:.06,y:-.008,w:.03,top:.01,bot:.021},{z:.12,y:-.008,w:.023,top:.008,bot:.015}],{seg:14,ring:16,capEnd:.22});this.part(y,h,this.fur({...c,len:.006,density:[160,40],lightAmt:.6}),this.jaw,.5);let w=new $(e(.03,.95,.4,1.9,0,-.026,.085),new _t({color:4001811,roughness:.5}));a.add(w),this.mouthSocket=new $t,this.mouthSocket.position.set(0,-.036,.142),a.add(this.mouthSocket),this.ears=[];let S=Ei([{z:0,w:.012,top:.03,bot:.026},{z:.05,w:.011,top:.046,bot:.044},{z:.13,w:.009,top:.047,bot:.042},{z:.2,w:.008,top:.034,bot:.03}],{seg:18,ring:16,capStart:.04,capEnd:.28});S.rotateX(Math.PI/2);let A=this.fur({len:.022,density:[130,38],droop:1,base:I0,tip:Zn.earTip,comb:[0,-1,-.2],combAmt:.85,clump:1,featherDir:[0,-.6,-1],featherAmt:1.3,shadeDir:[0,1,0],dark:Zn.earDark,darkAmt:.2,light:Zn.earLight,lightAmt:0,wave:.25,longCoat:.7});for(let q of[-1,1]){let I=new $t;I.position.set(q*.074,.078,-.022),a.add(I);let tt=new $t;I.add(tt),tt.rotation.order="ZXY";let et=this.part(S,t,A,tt,.8);if(Zn.earsUp){et.scale.set(1.5,.46,.82),I.position.set(q*.06,.07,-.03);let ht=Me(Math.PI-.22,0,-q*.34);this.ears.push({side:q,pivot:I,flap:tt,ang:ht.clone(),vel:Me(),rest:ht,k:520,c:34,up:!0})}else this.ears.push({side:q,pivot:I,flap:tt,ang:Me(),vel:Me(),rest:Me(.12,0,q*.2)})}let P=q=>{let I=Ei(q.map(tt=>({z:tt[0],w:tt[1]*1.18,top:tt[2]*1.15,bot:tt[3]*1.15,y:tt[4]||0})),{seg:14,ring:18,capStart:.18,capEnd:.18,squareness:2.05});return I.rotateX(Math.PI/2),I},_={droop:.5,base:zh,tip:No,tipAmt:.5,comb:[0,-1,0],combAmt:.85,clump:.7,shadeDir:[0,0,1],dark:Oa,darkAmt:0,light:Zs,lightAmt:.2},b=this.fur({..._,len:.008,density:[260,80],featherDir:[0,-.3,-1],featherAmt:2}),R=this.fur({..._,len:.0065,density:[240,80],featherDir:[0,-.2,-1],featherAmt:3.5,droop:.8,clump:.9}),L=this.fur({..._,len:.01,density:[300,90],featherDir:[0,-.4,-1],featherAmt:3,droop:.9,clump:.9}),N=this.fur({..._,len:.006,density:[240,80],featherDir:[0,0,-1],featherAmt:1.6,skinDark:.75});this.legFur=N;let B=this.fur({..._,len:.0055,density:[170,80],base:Zn.paw??js,tip:Zn.paw??No,tipAmt:.5,droop:.3,comb:[0,-.3,1],combAmt:.6,clump:.6,featherAmt:0,darkAmt:0,lightAmt:.05,skinDark:.7});this.pawFur=B,this.legFur0=N.color.clone(),this.pawFur0=B.color.clone(),this.pawFurs=[B,N];let F=Io([e(.02,1.35,.85,1.45,0,-kn+.016,.004),e(.0122,.92,1.08,1.3,-.0198,-kn+.0125,.024,.25,.12,0),e(.0126,.92,1.1,1.38,-.0068,-kn+.0132,.032,.25,.04,0),e(.0126,.92,1.1,1.38,.0068,-kn+.0132,.032,.25,-.04,0),e(.0122,.92,1.08,1.3,.0198,-kn+.0125,.024,.25,-.12,0)]),D=new Kt({color:1708817,roughness:.62,clearcoat:.25,clearcoatRoughness:.5}),K=Io([e(.016,1.15,.32,.95,0,-kn+.004,0),e(.007,1,.4,1.1,-.019,-kn+.002,.026),e(.007,1,.4,1.1,-.0065,-kn+.002,.034),e(.007,1,.4,1.1,.0065,-kn+.002,.034),e(.007,1,.4,1.1,.019,-kn+.002,.026),new Hi(.0034,.012,8).rotateX(Math.PI/2+.7).translate(-.0215,-kn+.005,.043),new Hi(.0034,.012,8).rotateX(Math.PI/2+.7).translate(-.0074,-kn+.005,.0525),new Hi(.0034,.012,8).rotateX(Math.PI/2+.7).translate(.0074,-kn+.005,.0525),new Hi(.0034,.012,8).rotateX(Math.PI/2+.7).translate(.0215,-kn+.005,.043)]),V=[{name:"FL",x:-.064,y:-.035,z:.25,front:!0},{name:"FR",x:.064,y:-.035,z:.25,front:!0},{name:"RL",x:-.07,y:.02,z:-.235,front:!1},{name:"RR",x:.07,y:.02,z:-.235,front:!1}];this.legs=[];for(let q of V){let I=q.front?.2:.19,tt=q.front?.18:.19,et=q.front?.07:.13,ht=q.front?.68:-.03,It=new $t;It.position.set(q.x,q.y,q.z),It.rotation.order="ZXY",this.body.add(It);let ee,O,re;q.front?(ee=P([[-.035,.028,.034,.038],[.03,.036,.046,.054],[.12,.034,.04,.05],[I+.016,.034,.033,.046,-.004]]),O=P([[-.024,.044,.042,.05],[.04,.04,.04,.042],[.11,.027,.027,.026],[tt-.016,.023,.023,.023],[tt+.004,.031,.03,.033],[tt+.017,.026,.025,.028,-.003]]),re=P([[-.006,.024,.023,.026],[et*.5,.019,.018,.019],[et+.006,.023,.021,.021]])):(ee=P([[-.07,.046,.056,.064,-.01],[0,.06,.07,.1],[.1,.05,.054,.076],[I+.016,.038,.04,.042,.006]]),O=P([[-.02,.046,.042,.062],[.06,.039,.034,.056],[.14,.023,.02,.03],[tt-.006,.022,.02,.03],[tt+.012,.028,.024,.044,-.006]]),re=P([[-.012,.024,.022,.032,-.004],[.04,.02,.018,.019],[et+.006,.023,.021,.021]])),this.part(ee,t,q.front?b:L,It,.8);let kt=new $t;kt.position.y=-I,It.add(kt),this.part(O,t,q.front?R:N,kt,.7);let Vt=new $t;Vt.position.y=-tt,kt.add(Vt),this.part(re,t,N,Vt,.6);let At=new $t;At.position.y=-et,Vt.add(At);let fe=this.part(F,t,B,At,.5),zt=new $(K,D);zt.castShadow=!0,At.add(zt),fe.scale.setScalar(1.14),zt.scale.setScalar(1.14),this.legs.push({...q,a:I,b:tt,c:et,thC:ht,hip:It,knee:kt,ankle:Vt,pawP:At,paw:fe,world:Me(),planted:Me(),lift:Me(),swing:!1,phase:0,home:Me()})}this.tailN=12;let J=(q,I,tt)=>{let et=Math.sin(Math.PI*Math.min(1,Math.max(0,(tt-.08)/.9)))**.7,ht=I<0?1+et*2.3*Math.pow(-I,1.4):1;return[q*(I<0?1-.45*et*Math.pow(-I,2):1),I*ht]};this.tailTube=new Ba(this.tailN,22,q=>.03*Math.pow(1-q,.8)+.009,1,J),this.tail=new $(this.tailTube.geometry,this.skin(js)),this.tail.castShadow=!0,this.tail.frustumCulled=!1,this.body.add(this.tail),wr(this.tail,this.fur({len:.016,density:[130,50],thin:1.2,droop:.9,base:js,tip:No,clump:1,comb:[0,-.5,-.8],combAmt:.85,featherDir:[0,-1,0],featherAmt:.8,shadeDir:[0,1,0],dark:Oa,darkAmt:.3,light:Zs,lightAmt:.55,wave:.3,longCoat:1}),this.shells),this.tail.userData.fur.frustumCulled=!1,this.tailPts=Array.from({length:this.tailN},()=>Me()),this.wag=0,this.wagAmp=.5,this.tongueN=9,this.tongueSeg=.026,this.tongueRN=30;let ut=(q,I)=>{let tt=Math.sign(q)*Math.pow(Math.abs(q),.62),et=I*(.5+.5*(1-q*q));return I>0&&(et-=.55*Math.exp(-(q*q)/.03)*I),et+=1.7*Math.pow(Math.abs(q),5),[tt,et]};this.tongueTube=new Ba(this.tongueRN,30,q=>(q<.15?.016+q*.05:.0235-q*.003)*(q>.88?Math.sqrt((1-q)/.12)*.6+.4:1),.13,ut),this.tRender=Array.from({length:this.tongueRN},()=>Me()),this.tCurve=new Fs(Array.from({length:this.tongueN},()=>Me()),!1,"centripetal");let gt=document.createElement("canvas");gt.width=128,gt.height=256;let lt=gt.getContext("2d");for(let q=0;q<128;q++){let I=q/128,tt=I*Math.PI*2,et=Math.cos(tt),It=Math.sin(tt)>0?Math.exp(-(et*et)/.02):0,ee=Math.pow(Math.abs(et),6),O=182-It*46+ee*16,re=72-It*26+ee*10,kt=80-It*22+ee*8;lt.fillStyle=`rgb(${O|0},${re|0},${kt|0})`,lt.fillRect(q,0,1,256)}for(let q=0;q<2600;q++){let I=Math.random();lt.fillStyle=I<.5?"rgba(220,130,140,0.22)":"rgba(95,25,35,0.22)",lt.fillRect(Math.random()*128,Math.random()*256,1.1,1.1)}let Wt=lt.createLinearGradient(0,0,0,256);Wt.addColorStop(0,"rgba(70,15,25,0.28)"),Wt.addColorStop(.35,"rgba(70,15,25,0)"),lt.fillStyle=Wt,lt.fillRect(0,0,128,256);let Yt=new wn(gt);Yt.colorSpace=Te,Yt.wrapS=En,Yt.anisotropy=4;let Xt=new Kt({map:Yt,color:16777215,roughness:.56,clearcoat:.45,clearcoatRoughness:.3,sheen:.15,sheenColor:new Tt(14256786),sheenRoughness:.5,side:Ve});this.tongue=new $(this.tongueTube.geometry,Xt),this.tongue.castShadow=!0,this.tongue.frustumCulled=!1,this.scene.add(this.tongue),this.tP=Array.from({length:this.tongueN},()=>Me()),this.tPrev=Array.from({length:this.tongueN},()=>Me()),this.tongueOut=1,this.tongueInit=!1,this.root.traverse(q=>{q.isMesh&&!q.isInstancedMesh&&(q.castShadow=!0)})}initGait(){this.phase=0,this.sit=0,this.jawOpen=0,this.lookYaw=0,this.lookPitch=0,this.bob=0,this.pitch=0,this.roll=0,this.squash=0,this.squashV=0,this.prevHeadPos=Me(),this.headVel=Me(),this.prevHeadVel=Me(),this.wasGrounded=!0,this.tumbleAng=0,this.barkT=0,this.happy=.5}setQuality(t){let e=t>.6?this.shells:Math.max(4,Math.round(this.shells*.5));this.root.traverse(n=>{n.isInstancedMesh&&n.userData.maxShells&&(n.count=Math.min(n.userData.maxShells,e))}),this.tail.userData.fur&&(this.tail.userData.fur.count=Math.min(this.tail.userData.fur.userData.maxShells,e))}setDirt(t){this.dirt=t;let e=this.legFur0.clone().lerp(new Tt(this.pal.dirt),t*.85);this.legFur.color.copy(e),this.pawFur.color.copy(this.pawFur0.clone().lerp(new Tt(3876890),t))}bark(){this.barkT=.35}onStep(t){this.stepCb=t}update(t,e){this.t+=t;let n=this.t,i=e.biteT>0?xn(1-e.biteT/.42,0,1):-1,s=e.scratchT>0?xn(1-e.scratchT/.5,0,1):-1,r=e.scratchSide||1,a=i<0?0:i<.38?ui(i/.38):i<.52?1-ui((i-.38)/.14):0,l=i<0||i<.38?0:i<.55?ui((i-.38)/.17):1-ui((i-.55)/.45),c=s<0?0:Math.sin(s*Math.PI);this.chewU=e.chew?(this.chewU||0)+t*3.1:0;let h=this.chewU%1,u=e.chew?h<.62?ui(h/.62):Math.pow(1-(h-.62)/.38,2.2):0,d=e.chew?Math.max(0,Math.sin(n*1.35)-.82)/.18:0;this.chewSide=$i(this.chewSide||0,e.chew?Math.sin(n*.55)>0?1:-1:0,4,t);let f=e.speed;this.root.position.copy(e.pos),this.root.rotation.set(0,e.yaw,0);let p,x,m;f<1.1?(p={RL:0,FL:.25,RR:.5,FR:.75},x=.62,m=1+f*1.3):f<3.4?(p={FL:0,RR:.02,FR:.5,RL:.52},x=.5,m=1.6+f*.55):(p={RL:0,RR:.1,FL:.48,FR:.58},x=.32,m=2.2+f*.25);let g=f>.08,v=!1,M=!1;for(let I of this.legs){let tt=I.x*(I.front?.86:.95),et=I.z+(I.front?-.06:-.15);ye.set(tt,0,et).applyEuler(this.root.rotation).add(this.root.position),I.home.copy(ye),I.home.y=e.groundFn(ye.x,ye.z,e.pos.y+.4),I.swing&&(M=!0),I.planted.distanceTo(I.home)>.09&&(v=!0)}g||(m=v||M?2.2:0),this.phase+=m*t*(e.grounded?1:0);let y=this.sit=$i(this.sit,e.sit,6,t),w=!e.grounded,S=e.tumble||0;for(let I of this.legs){let tt=((this.phase+p[I.name])%1+1)%1,et=tt>=x;if(this._init||(I.planted.copy(I.home),I.world.copy(I.home),I.lift.copy(I.home)),w||S>0){let ht=S>0?Math.sin(n*25+I.x*50)*.15:0,It=I.front?I.z+.17+ht:I.z-.2-ht,ee=I.front?.15:.18;ye.set(I.x,ee+ht,It).applyEuler(this.root.rotation).add(this.root.position),I.world.lerp(ye,1-Math.exp(-14*t)),I.planted.copy(I.world),I.swing=!1;continue}if(this.wasAir&&(I.planted.copy(I.world),I.planted.y=e.groundFn(I.world.x,I.world.z,I.world.y+.3)),y>.5&&!I.front){ye.set(I.x*1.3,0,-.06).applyEuler(this.root.rotation).add(this.root.position),ye.y=e.groundFn(ye.x,ye.z,e.pos.y+.4),I.world.lerp(ye,1-Math.exp(-10*t)),I.planted.copy(I.world),I.swing=!1;continue}if(s>=0&&I.front&&Math.sign(I.x)===r){let ht,It;if(s<.3){let ee=ui(s/.3);ht=.03+ee*.25,It=.1+ee*.24}else if(s<.72){let ee=(s-.3)/.42,O=ee*ee*(3-2*ee);ht=.28-O*.27,It=.34-O*.36}else{let ee=ui((s-.72)/.28);ht=.01+Math.sin(ee*Math.PI)*.04,It=-.02+ee*.08}ye.set(I.x*.82,ht,I.z+It).applyEuler(this.root.rotation).add(this.root.position),ye.y+=e.groundFn(ye.x,ye.z,e.pos.y+.4)-e.pos.y,I.world.lerp(ye,1-Math.exp(-34*t)),I.planted.copy(I.world),I.swing=!1;continue}if(e.dig&&I.front){let ht=n*11.5+(I.x>0?Math.PI:0),It=Math.max(0,Math.sin(ht));ye.set(I.x*.85,It*It*.15,I.z+.14+Math.cos(ht)*.12).applyEuler(this.root.rotation).add(this.root.position),ye.y+=e.groundFn(ye.x,ye.z,e.pos.y+.4)-e.pos.y,I.world.lerp(ye,1-Math.exp(-20*t)),I.planted.copy(I.world),I.swing=!1;continue}if(et&&!I.swing&&(I.lift.copy(I.planted),I.swing=!0),!et&&I.swing&&(I.swing=!1,I.planted.copy(I.world),I.planted.y=e.groundFn(I.world.x,I.world.z,I.world.y+.3),this.stepCb&&this.stepCb(I,f)),I.swing){let ht=ui((tt-x)/(1-x)),It=x/Math.max(m,.5);Qi.copy(e.vel).multiplyScalar(It*.55),Qi.y=0,ye.copy(I.home).add(Qi),ye.y=e.groundFn(ye.x,ye.z,e.pos.y+.4),I.world.lerpVectors(I.lift,ye,ht),I.world.y+=Math.sin(ht*Math.PI)*(.05+Math.min(f,6)*.018)}else I.world.copy(I.planted)}this._init=!0,this.wasAir=w;let A=g?Math.sin(this.phase*Math.PI*4):0,P=f>3.4?1:0,_=e.accelF||0;this.pitch=$i(this.pitch,xn(-_*.03,-.12,.12)+P*Math.sin(this.phase*Math.PI*2)*.12+(w?e.vy>0?-.25:.2:0)+(e.dig?.22+Math.sin(n*23)*.03:0)+(e.lick?.22:0)-c*.16+l*.14-a*.05,8,t),this.roll=$i(this.roll,xn(-(e.turnRate||0)*f*.035,-.3,.3)-r*c*.13,6,t),!w&&this.wasGroundedPrev===!1&&(this.squashV-=Math.min(2.5,Math.abs(e.landV||2))*.9),this.wasGroundedPrev=!w,this.squashV+=(-this.squash*140-this.squashV*14)*t,this.squash+=this.squashV*t,S>0?this.tumbleAng+=t*13:this.tumbleAng=$i(this.tumbleAng,Math.round(this.tumbleAng/(Math.PI*2))*Math.PI*2,10,t);let b=Math.sin(n*(g?7:3.2))*.006;this.body.position.set(0,P0+A*(.012+P*.03)+this.squash*.6-y*.13+b+c*.03-l*.02,y*.06+l*.07-a*.03),this.body.rotation.set(this.pitch-y*.62,0,this.roll+this.tumbleAng),this.torso.scale.set(1+b*2,1+b*2+this.squash*-.6,1-this.squash*.8),this.root.updateMatrixWorld(!0);for(let I of this.legs)this.solveLeg(I);let R=0,L=0;if(e.lookAt){this.head.getWorldPosition(ye),Qi.copy(e.lookAt).sub(ye);let I=Math.atan2(Qi.x,Qi.z)-e.yaw;R=xn(Math.atan2(Math.sin(I),Math.cos(I)),-.8,.8),L=xn(Math.atan2(Qi.y,Math.hypot(Qi.x,Qi.z)),-.7,.4)}(e.lick||e.dig)&&(L=-.75),e.chew&&(L=-.35),c>0&&(L=-.45),y>.5&&(L=.25),this.lookYaw=$i(this.lookYaw,R,5,t),this.lookPitch=$i(this.lookPitch,L,5,t);let N=-.95+y*.25+(e.lick?.7:0)+(e.dig?.55:0)+(P?.35:0)-a*.32+l*.55+u*.06,B=d*Math.sin(n*31)*.38;this.neck.rotation.set(N-this.lookPitch*.4,this.lookYaw*.5+B*.6,0);let F=this.body.rotation.x,D=this.barkT>0?Math.sin((.35-this.barkT)/.35*Math.PI):0;this.head.rotation.set(-N-F-this.lookPitch*.6-D*.35-a*.42+l*.2+u*.1,this.lookYaw*.5+B,0);let K=y*(.32+Math.sin(n*.8)*.05);this.headTilt.rotation.set(0,0,K+this.chewSide*.38+u*this.chewSide*.06+c*r*.12);let V=1.15+y*.08;for(let I of this.eyes)I.scale.setScalar(V);let J=Math.max(a,l,e.chew?.6:0,c*.5);for(let I of this.brows)I.position.y=.069+y*.005-J*.006,I.rotation.z=Math.sign(I.position.x)*(-.25+y*.35-J*.3);let ut=.18;e.holding&&(ut=.32),e.chew&&(ut=.04+u*.4),this.barkT>0&&(ut=.55*D,this.barkT-=t),e.lick&&(ut=.3),y>.5&&(ut=.12),i>=0&&(ut=i<.47?.15+a*.62:i<.7?0:.18*ui((i-.7)/.3)),i<0&&!e.chew&&(ut+=Math.sin(n*9)*.03*(g?1:.4)),this.jawOpen=$i(this.jawOpen,ut,i>=.45&&i<.6?60:e.chew?30:18,t),this.jaw.rotation.x=this.jawOpen,this.root.updateMatrixWorld(!0),this.head.getWorldPosition(ye),this.headVel.copy(ye).sub(this.prevHeadPos).divideScalar(Math.max(t,.001)),this.prevInit||(this.headVel.set(0,0,0),this.prevInit=!0);let gt=Qi.copy(this.headVel).sub(this.prevHeadVel).divideScalar(Math.max(t,.001));this.prevHeadVel.copy(this.headVel),this.prevHeadPos.copy(ye),this.head.getWorldQuaternion(Ua);let lt=gt.applyQuaternion(Ua.invert()),Wt=this.headVel.clone().applyQuaternion(Ua);for(let I of this.ears){let tt=I.k||70,et=I.c||3.2,ht=xn(Wt.z*.22,-.2,1.2)*(f>2?1:.4),It=Me(I.rest.x-ht*.9,0,I.rest.z+I.side*ht*.8),ee=-tt*(I.ang.x-It.x)-et*I.vel.x+xn(lt.z*.05-lt.y*.04,-40,40),O=-tt*(I.ang.z-It.z)-et*I.vel.z+xn(-lt.x*.06*I.side+lt.y*.05*I.side,-40,40);I.vel.x+=ee*t,I.vel.z+=O*t,I.ang.x+=I.vel.x*t,I.ang.z+=I.vel.z*t,I.up?(I.ang.x=xn(I.ang.x,Math.PI-.8,Math.PI+.25),I.ang.z=xn(I.ang.z*I.side,-.7,.2)*I.side):(I.ang.x=xn(I.ang.x,-2.2,.9),I.ang.z=xn(I.ang.z*I.side,-.3,2.4)*I.side),this.barkT>.25&&!I.up&&(I.vel.x-=15*t*10),I.flap.rotation.set(I.ang.x,0,I.ang.z)}this.wagAmp=$i(this.wagAmp,e.wag??(g?.35:.6),2,t),this.wag+=t*(8+this.wagAmp*6);let Yt=Me(0,.06,-.335),Xt=Me(0,-.05,-1).normalize(),q=y>.5?-.6:f>3.4?.25:0;for(let I=0;I<this.tailN;I++){this.tailPts[I].copy(Yt);let tt=I/(this.tailN-1),et=Math.sin(this.wag-I*.45)*this.wagAmp*(.15+tt*.25)*(y>.5?.5:1),ht=.02-tt*.12+q*.25-(e.vy||0)*.02;Xt.applyAxisAngle(Me(0,1,0),et*.6),Xt.applyAxisAngle(Me(1,0,0),-ht*.6),Xt.normalize(),Yt=Yt.clone().addScaledVector(Xt,.042)}this.tailTube.update(this.tailPts,Me(0,1,0)),this.updateTongue(t,e)}solveLeg(t){t.hip.rotation.set(0,0,0),t.hip.updateMatrixWorld(!0);let e=t.world;ye.copy(e);let n=t.hip.worldToLocal(ye.clone()),i=t.front?t.thC:t.thC+(1.25-t.thC)*ui(xn((this.sit-.3)/.6,0,1)),s=n.clone().add(Me(0,t.c*Math.cos(i)+kn,-t.c*Math.sin(i))),r=Math.atan2(s.x,-s.y),a=Math.hypot(s.x,s.y),l=s.z,c=-a,h=t.a,u=t.b,d=Math.hypot(l,c);d=xn(d,Math.abs(h-u)+.01,h+u-.002);let f=Math.atan2(l,-c),p=Math.acos(xn((h*h+d*d-u*u)/(2*h*d),-1,1)),x=t.front?f-p:f+p,m=h*Math.sin(x),g=-h*Math.cos(x),v=Math.atan2(l-m,-(c-g));t.hip.rotation.set(-x,0,r),t.knee.rotation.x=-(v-x),t.ankle.rotation.x=-(i-v),t.hip.updateMatrixWorld(!0),t.pawP.parent.getWorldQuaternion(Ua);let M=new hn().setFromEuler(new un(0,this.root.rotation.y,0));t.pawP.quaternion.copy(Ua.invert().multiply(M))}updateTongue(t,e){this.mouthSocket.updateMatrixWorld(!0);let i=this.headTilt.localToWorld(Me(0,-.03,.06)),s=this.jaw.localToWorld(Me(.036,.006,.07)),r=this.tongueSeg;if(!this.tongueInit){for(let f=0;f<this.tongueN;f++)this.tP[f].copy(s).y-=f*r,this.tPrev[f].copy(this.tP[f]);this.tongueInit=!0}let a=e.lick?1:e.biteT>0?0:e.chew?.05:e.holding?.25:1;this.tongueOut=$i(this.tongueOut,a,e.biteT>0?22:6,t);let l=-9.8,c=Math.min(t,1/30);for(let f=2;f<this.tongueN;f++){let p=this.tP[f],x=this.tPrev[f],m=(p.x-x.x)*.985,g=(p.y-x.y)*.985,v=(p.z-x.z)*.985;x.copy(p),p.x+=m,p.y+=g+l*c*c,p.z+=v,f<4&&e.lick&&(p.x+=Math.sin(e.yaw)*.0026*(4-f),p.z+=Math.cos(e.yaw)*.0026*(4-f));let M=f/this.tongueN,y=Math.sin(this.t*2.3+f*.25)*5e-4*M*M;if(p.x+=Math.cos(e.yaw)*y,p.z-=Math.sin(e.yaw)*y,f>=this.tongueN-2&&(p.x+=Math.sin(e.yaw)*7e-4,p.z+=Math.cos(e.yaw)*7e-4),e.lick){let w=Me(Math.sin(e.yaw),-.6,Math.cos(e.yaw));p.addScaledVector(w,.012*(f/this.tongueN)),p.x+=Math.sin(this.t*18)*.003}}this.tP[0].copy(i),this.tP[1].copy(s);let h=e.lick?0:Math.sin(this.t*10)*.05*this.tongueOut,u=r*(.12+.88*this.tongueOut)*(1+h),d=e.pos.y+.005;for(let f=0;f<6;f++){for(let p=1;p<this.tongueN;p++){let x=this.tP[p-1],m=this.tP[p],g=m.x-x.x,v=m.y-x.y,M=m.z-x.z,y=Math.hypot(g,v,M)||1e-6,w=(y-(p===1?x.distanceTo(m):u))/y;p<=1||(p===2?(m.x-=g*w,m.y-=v*w,m.z-=M*w):(x.x+=g*w*.5,x.y+=v*w*.5,x.z+=M*w*.5,m.x-=g*w*.5,m.y-=v*w*.5,m.z-=M*w*.5))}for(let p=2;p<this.tongueN-1;p++){let x=this.tP[p-1],m=this.tP[p],g=this.tP[p+1],v=(x.x+g.x)/2,M=(x.y+g.y)/2,y=(x.z+g.z)/2;m.x+=(v-m.x)*.012,m.y+=(M-m.y)*.012,m.z+=(y-m.z)*.012}if(!e.lick){let p=-.35,x=s.x,m=s.y,g=s.z,v=Math.sin(e.yaw),M=Math.cos(e.yaw);for(let y=2;y<this.tongueN;y++){let w=(y-1)/(this.tongueN-2);p=.25+1.2*ui(xn((w-.15)/.45,0,1))-.25*ui(xn((w-.8)/.2,0,1))+Math.sin(this.t*1.7+w*2)*.05;let S=(1-ui(xn(w/.5,0,1)))*.75+.12,A=Math.cos(p)*u;x+=(v*.35+M*S)*A,g+=(M*.35-v*S)*A,m-=Math.sin(p)*u;let P=this.tP[y],_=.07*this.tongueOut;P.x+=(x-P.x)*_,P.y+=(m-P.y)*_,P.z+=(g-P.z)*_}}this.tP[0].copy(i),this.tP[1].copy(s);for(let p=2;p<this.tongueN;p++)this.tP[p].y<d&&(this.tP[p].y=d)}for(let f=0;f<this.tongueN;f++)this.tCurve.points[f].copy(this.tP[f]);for(let f=0;f<this.tongueRN;f++)this.tCurve.getPoint(f/(this.tongueRN-1),this.tRender[f]);this.tongueTube.update(this.tRender,Me(Math.sin(e.yaw),0,Math.cos(e.yaw)))}mouthWorld(t=Me()){return this.mouthSocket.updateMatrixWorld(!0),this.mouthSocket.getWorldPosition(t)}};var Bh=class{constructor(){this.ctx=null,this.muted=!1}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{this.ctx=new(window.AudioContext||window.webkitAudioContext)}catch{return}let t=this.ctx;this.master=t.createGain(),this.master.gain.value=.8;let e=t.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=4,this.master.connect(e),e.connect(t.destination),this.verb=t.createConvolver();let n=t.sampleRate*1.1,i=t.createBuffer(2,n,t.sampleRate);for(let r=0;r<2;r++){let a=i.getChannelData(r);for(let l=0;l<n;l++)a[l]=(Math.random()*2-1)*Math.pow(1-l/n,3.2)}this.verb.buffer=i,this.verbGain=t.createGain(),this.verbGain.gain.value=.18,this.verb.connect(this.verbGain),this.verbGain.connect(this.master),this.noiseBuf=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let s=this.noiseBuf.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;this.ambience()}out(t){t.connect(this.master),t.connect(this.verb)}noise(t,{f:e=2e3,q:n=1,type:i="bandpass",gain:s=.5,attack:r=.002,decay:a=t,when:l=0,fEnd:c}={}){if(!this.ctx)return;let h=this.ctx,u=h.currentTime+l,d=h.createBufferSource();d.buffer=this.noiseBuf,d.playbackRate.value=.8+Math.random()*.4;let f=h.createBiquadFilter();f.type=i,f.frequency.setValueAtTime(e,u),f.Q.value=n,c&&f.frequency.exponentialRampToValueAtTime(c,u+t);let p=h.createGain();p.gain.setValueAtTime(0,u),p.gain.linearRampToValueAtTime(s,u+r),p.gain.exponentialRampToValueAtTime(8e-4,u+r+a),d.connect(f),f.connect(p),this.out(p),d.start(u,Math.random()*1.5),d.stop(u+r+a+.05)}tone(t,e,{type:n="sine",gain:i=.3,when:s=0,fEnd:r,attack:a=.003}={}){if(!this.ctx)return;let l=this.ctx,c=l.currentTime+s,h=l.createOscillator();h.type=n,h.frequency.setValueAtTime(t,c),r&&h.frequency.exponentialRampToValueAtTime(r,c+e);let u=l.createGain();u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(i,c+a),u.gain.exponentialRampToValueAtTime(8e-4,c+e),h.connect(u),this.out(u),h.start(c),h.stop(c+e+.05)}step(t,e){let n=Math.min(1,.25+e*.12);t==="tile"?(this.noise(.03,{f:4200+Math.random()*1500,q:6,gain:.12*n,decay:.03}),this.noise(.02,{f:6500,q:8,gain:.08*n,decay:.02,when:.012})):t==="rug"?this.noise(.05,{f:500,q:1,gain:.05*n,decay:.05,type:"lowpass"}):(this.noise(.03,{f:3e3+Math.random()*800,q:5,gain:.09*n,decay:.035}),this.noise(.05,{f:300,q:1,gain:.05*n,decay:.05,type:"lowpass"}))}bark(){if(!this.ctx)return;let t=this.ctx,e=t.currentTime,n=330+Math.random()*60,i=t.createOscillator();i.type="sawtooth",i.frequency.setValueAtTime(n*.8,e),i.frequency.linearRampToValueAtTime(n*1.25,e+.04),i.frequency.exponentialRampToValueAtTime(n*.55,e+.2);let s=t.createGain();s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(.5,e+.012),s.gain.exponentialRampToValueAtTime(.001,e+.24);let r=t.createGain();for(let[a,l,c]of[[700,6,1],[1300,7,.6],[2600,9,.25]]){let h=t.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(a*1.2,e),h.frequency.linearRampToValueAtTime(a*.8,e+.2),h.Q.value=l;let u=t.createGain();u.gain.value=c,i.connect(h),h.connect(u),u.connect(r)}r.connect(s),this.out(s),i.start(e),i.stop(e+.3),this.noise(.12,{f:1500,q:1.5,gain:.25,decay:.12})}shatter(t=1,e=!1){let n=Math.round(4+t*6);this.noise(.25*t,{f:2500,q:.6,gain:.5*Math.min(1.4,t),decay:.25*t+.05,type:"highpass"}),this.noise(.12,{f:220,q:1,gain:.5*t,decay:.18,type:"lowpass"});for(let i=0;i<n;i++){let s=(e?3500:1800)+Math.random()*(e?4500:2500);this.tone(s,.08+Math.random()*.25,{type:"sine",gain:.05+Math.random()*.05,when:Math.random()*.25*t}),this.noise(.03,{f:s,q:12,gain:.08,decay:.03,when:.05+Math.random()*.4*t})}}thud(t=1){this.noise(.15,{f:160+Math.random()*60,q:.8,gain:.45*Math.min(1.5,t),decay:.18,type:"lowpass"}),this.tone(70,.15,{gain:.25*Math.min(1.5,t),fEnd:40})}clink(){this.tone(2400+Math.random()*800,.12,{gain:.06})}snap(){this.noise(.05,{f:1500,q:1.5,gain:.22,decay:.05,when:.16}),this.tone(190,.06,{type:"triangle",gain:.12,when:.16,fEnd:120})}scratch(){this.noise(.16,{f:2600,q:1.2,gain:.14,decay:.15,fEnd:1200,when:.14})}chew(){this.noise(.06,{f:900+Math.random()*600,q:3,gain:.12,decay:.06})}rip(){this.noise(.35,{f:1800,q:.8,gain:.25,decay:.3,fEnd:4e3})}dig(){this.noise(.08,{f:700,q:1,gain:.18,decay:.09,type:"lowpass"})}lick(){this.noise(.07,{f:2200,q:2,gain:.1,decay:.06,fEnd:900})}paper(){this.noise(.08,{f:4e3,q:1,gain:.04,decay:.08})}point(t){this.tone(660*Math.pow(1.122,Math.min(t,8)),.12,{type:"triangle",gain:.07}),this.tone(990*Math.pow(1.122,Math.min(t,8)),.15,{type:"triangle",gain:.05,when:.06})}whoosh(){this.noise(.4,{f:400,q:.7,gain:.15,decay:.4,fEnd:2500})}keys(){for(let t=0;t<9;t++)this.tone(3e3+Math.random()*3e3,.15,{gain:.05,when:t*.07+Math.random()*.03});this.noise(.1,{f:900,q:4,gain:.3,decay:.08,when:.8}),this.noise(.12,{f:600,q:4,gain:.35,decay:.1,when:1})}door(){this.noise(.5,{f:300,q:2,gain:.2,decay:.5,fEnd:200}),this.thud(.6)}sting(t){(t?[523,659,784,1046]:[392,370,349,262]).forEach((n,i)=>this.tone(n,.35,{type:"triangle",gain:.12,when:i*.14}))}gasp(){this.noise(.4,{f:1200,q:2,gain:.2,decay:.4,fEnd:2200})}ambience(){let t=this.ctx,e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=220;let i=t.createGain();i.gain.value=.05,e.connect(n),n.connect(i),i.connect(this.master),e.start(),this.ambG=i;let s=()=>{if(!this.ctx)return;let r=2800+Math.random()*1500;for(let a=0;a<3;a++)this.tone(r+a*120,.07,{gain:.015,when:a*.09,fEnd:r*1.3});setTimeout(s,4e3+Math.random()*9e3)};setTimeout(s,3e3)}tick(t){this.tone(t?1400:1100,.04,{type:"square",gain:.025})}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.8)}};var ys=(o,t,e,n)=>o+(t-o)*(1-Math.exp(-e*n)),di=o=>(o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)),Qe=(o,t,e,n,i,s)=>Math.exp(-(((o-e)/i)**2)-((t-n)/s)**2),ka=(o=0,t=0,e=0)=>new U(o,t,e);function L0(o,t,e){let n=o*.074,i=t*.104,s=e>0?.09*Math.pow(e,.78):e*.097,r=di((-i-.01)/.09);n*=1-.2*r-.12*di((-i-.07)/.035),e<0&&(s*=1-.42*di((-i-.035)/.06)),e>0&&(s*=1-.12*r);let a=di(e*3-.3),l=0;for(let c of[-1,1])l+=-.011*Qe(n,i,c*.031,.016,.016,.012),l+=.005*Qe(n,i,c*.03,.037,.024,.008),l+=.008*Qe(n,i,c*.046,-.008,.017,.016),l+=-.004*Qe(n,i,c*.045,-.046,.014,.015),l+=.007*Qe(n,i,c*.0135,-.029,.007,.008),l+=-.0035*Qe(n,i,c*.0068,-.037,.004,.003),l+=-.003*Qe(n,i,c*.023,-.058,.005,.005);return l+=.0055*Qe(n,i,0,.006,.0085,.02),l+=.017*Qe(n,i,0,-.024,.0125,.0125),l+=.006*Qe(n,i,0,-.049,.02,.0065),l+=-.0045*Qe(n,i,0,-.0565,.023,.0024),l+=.0075*Qe(n,i,0,-.064,.0175,.0058),l+=-.003*Qe(n,i,0,-.074,.02,.005),l+=.008*Qe(n,i,0,-.088,.022,.012),s+=l*a,[n,i,s]}function xw(o=112){let t=new Se(1,o,Math.round(o*.75));t.deleteAttribute("uv"),t.deleteAttribute("normal"),t=C0(t);let e=t.attributes.position,n=[],i=new Tt(14724494),s=new Tt(12085862),r=new Tt(14456195),a=new Tt(13079416),l=new Tt;for(let c=0;c<e.count;c++){let h=ka(e.getX(c),e.getY(c),e.getZ(c)).normalize(),[u,d,f]=L0(h.x,h.y,h.z);e.setXYZ(c,u,d,f),l.copy(i);let p=di(h.z*3),x=Math.max(Qe(u,d,0,-.051,.019,.005),Qe(u,d,0,-.063,.017,.006))*p;l.lerp(s,Math.min(1,x*1.25)),l.lerp(r,.35*(Qe(u,d,.045,-.02,.02,.018)+Qe(u,d,-.045,-.02,.02,.018)+.6*Qe(u,d,0,-.024,.01,.01))*p),l.lerp(a,.35*(Qe(u,d,.031,.006,.014,.007)+Qe(u,d,-.031,.006,.014,.007))*p),n.push(l.r,l.g,l.b)}return t.setAttribute("color",new oe(n,3)),t.computeVertexNormals(),t}function vw(){let o=new Se(1,96,72),t=o.attributes.position,e=new Uint8Array(t.count);for(let s=0;s<t.count;s++){let r=ka(t.getX(s),t.getY(s),t.getZ(s)).normalize(),[a,l,c]=L0(r.x,r.y,r.z),h=Math.max(-1,Math.min(1,c/.09)),u=Qe(Math.abs(a),0,.04,0,.012,1)*di(h*2),d=(h>0?-.004+.05*di(h*1.4):-.004-.066*di(-h*1.2))+u*.012-.004*Math.sin(a*90)*di(h*2),f=Qe(Math.abs(a),l,.072,-.01,.02,.03),p=d+f*.035;e[s]=l>p-.004?1:0;let x=.003+.01*di((l-p)/.03)+.016*di((l-.02)/.08)*(1-.3*Math.max(0,h)),m=di((l-.05)/.04)*di(h*1.5)*(.6+.4*Math.cos(a*30));t.setXYZ(s,a+r.x*x+m*.004,l+r.y*x+m*.012,c+r.z*x+m*.008)}let n=o.index.array,i=[];for(let s=0;s<n.length;s+=3)e[n[s]]&&e[n[s+1]]&&e[n[s+2]]&&i.push(n[s],n[s+1],n[s+2]);return o.setIndex(i),o.computeVertexNormals(),o}function yw(){let o=document.createElement("canvas");o.width=512,o.height=256;let t=o.getContext("2d");t.fillStyle="#f2eee8",t.fillRect(0,0,512,256),t.strokeStyle="rgba(200,120,110,0.25)",t.lineWidth=1;for(let a=0;a<14;a++){t.beginPath();let l=Math.random()<.5?40:220;t.moveTo(l,128+(Math.random()-.5)*60),t.bezierCurveTo(l+30,128,100,120+(Math.random()-.5)*40,110,128),t.stroke()}let e=128,n=128,i=40,s=t.createRadialGradient(e,n,4,e,n,i);s.addColorStop(0,"#2a180c"),s.addColorStop(.35,"#5a3a1c"),s.addColorStop(.7,"#6b4a26"),s.addColorStop(.92,"#3a2412"),s.addColorStop(1,"#1c120a"),t.fillStyle=s,t.beginPath(),t.arc(e,n,i,0,Math.PI*2),t.fill();for(let a=0;a<90;a++){let l=Math.random()*Math.PI*2;t.strokeStyle=`rgba(${150+Math.random()*60},${110+Math.random()*40},60,0.35)`,t.beginPath(),t.moveTo(e+Math.cos(l)*13,n+Math.sin(l)*13),t.lineTo(e+Math.cos(l)*(i-4),n+Math.sin(l)*(i-4)),t.stroke()}t.fillStyle="#060404",t.beginPath(),t.arc(e,n,13,0,Math.PI*2),t.fill();let r=new wn(o);return r.colorSpace=Te,r.anisotropy=4,r}var Ha=class{constructor(t,e={}){this.root=new ae,this.root.visible=!1,t.add(this.root);let n=e.sweater||[.74,.55,.26],i=e.hair??2364942;e.scale&&this.root.scale.setScalar(e.scale);let s=new Kt({color:14724494,roughness:.5,sheen:.5,sheenColor:new Tt(16752262),sheenRoughness:.5,clearcoat:.08,clearcoatRoughness:.5}),r=new Kt({vertexColors:!0,roughness:.48,sheen:.5,sheenColor:new Tt(16752262),sheenRoughness:.5,clearcoat:.1,clearcoatRoughness:.45}),a=new _t({...gn(e.jeans||[.17,.24,.38],512,160),roughness:.88}),l=gn(n,512,90),c=new _t({...l,roughness:.95}),h=new _t({...gn(n.map(F=>F*.89),256,40),roughness:.95}),u=new _t({color:15987180,roughness:.55}),d=new _t({...gn([.2,.22,.26],256,60),roughness:.75}),f=new _t({color:15328990,roughness:.7}),p=new _t({color:2759186,roughness:.8}),x=(F,D,K)=>{let V=new $(F,D);return V.castShadow=!0,V.receiveShadow=!0,K.add(V),V},m=(F,D=22)=>{let K=Ei(F.map(V=>({z:V[0],w:V[1],top:V[2],bot:V[3],y:V[4]||0})),{seg:22,ring:D,capStart:.12,capEnd:.12,squareness:2.1});return K.rotateX(Math.PI/2),K},g=(F,D)=>{let K=Ei(F.map(V=>({z:V[0],w:V[1],top:V[2],bot:V[3],y:V[4]||0})),D);return K.rotateX(-Math.PI/2),K};this.hips=new $t,this.hips.position.y=.95,this.root.add(this.hips),x(g([[-.13,.1,.075,.07],[-.06,.168,.1,.088],[0,.17,.1,.088],[.07,.156,.092,.086]],{seg:16,ring:28,capStart:.2,capEnd:.02,squareness:2.3}),a,this.hips);let v=x(new Ke(1,.06,8,48),new _t({color:3876376,roughness:.5}),this.hips);v.rotation.x=Math.PI/2,v.scale.set(.158,.091,.14),v.position.y=.045,this.spine=new $t,this.spine.position.y=.05,this.hips.add(this.spine),x(g([[-.03,.158,.094,.09],[.1,.152,.095,.094],[.22,.168,.1,.112],[.34,.182,.104,.118],[.41,.192,.098,.104],[.47,.158,.08,.074],[.51,.08,.056,.05]],{seg:30,ring:34,capStart:.02,capEnd:.12,squareness:2.2}),c,this.spine);let M=x(new Ke(1,.08,8,48),h,this.spine);M.rotation.x=Math.PI/2,M.scale.set(.162,.094,.16),M.position.y=-.02;let y=x(new Ke(.062,.012,10,40),h,this.spine);y.rotation.x=Math.PI/2,y.scale.set(1,.85,1),y.position.set(0,.5,.005);for(let F of[-1,1]){let D=x(new Se(.064,24,16),c,this.spine);D.position.set(F*.172,.418,-.004),D.scale.set(.9,.74,.92)}this.neck=new $t,this.neck.position.y=.5,this.spine.add(this.neck),x(g([[-.03,.062,.058,.056],[.04,.058,.056,.052],[.1,.058,.056,.05,.006]],{seg:10,ring:24,capStart:.02,capEnd:.02}),s,this.neck),this.head=new $t,this.head.position.set(0,.07,.01),this.neck.add(this.head);let w=new $t;w.position.set(0,.082,.012),w.scale.setScalar(1.04),this.head.add(w);let S=x(xw(),r,w);S.updateMatrixWorld(!0);let A=new xo,P=(F,D)=>{A.set(ka(F,D,.5),ka(0,0,-1));let K=A.intersectObject(S,!1)[0];return K?K.point.z:.08},_=vw(),b=new Kt({color:i,roughness:.55,sheen:1,sheenColor:new Tt(8018496),sheenRoughness:.35}),R=x(_,b,w);this.hairFur=Dh({shells:12,len:.007,density:[520,90],droop:.3,base:i,tip:new Tt(i).lerp(new Tt(9072736),.35).getHex(),comb:[0,-.35,-1],combAmt:.9,clump:.9,wave:.3,skinDark:.6,sheen:1}),wr(R,this.hairFur,12);for(let F of[-1,1]){let D=x(new Se(1,20,16),s,w);D.scale.set(.009,.029,.018),D.position.set(F*.071,-.004,-.006),D.rotation.y=F*.35;let K=x(new Se(1,12,10),s,w);K.scale.set(.007,.009,.009),K.position.set(F*.07,-.03,-.002)}let L=yw(),N=new Kt({map:L,roughness:.15,clearcoat:1,clearcoatRoughness:.02}),B=new _t({color:1313800,roughness:.9});this.eyes=[];for(let F of[-1,1]){let D=F*.031,K=.016,V=.0118,J=new ae;J.position.set(D,K,P(D,K)-V+.0042),w.add(J);let ut=x(new Se(V,32,24),N,J);ut.castShadow=!1,ut.rotation.y=-F*.05;let gt=new Se(V*1.07,32,12,0,Math.PI*2,0,Math.PI*.5),lt=x(gt,s,J);lt.castShadow=!1;let Wt=x(new Ke(V*1.07,7e-4,5,32,Math.PI),B,lt);Wt.rotation.x=Math.PI/2,Wt.castShadow=!1;let Yt=x(gt,s,J);Yt.castShadow=!1,Yt.rotation.x=Math.PI;let Xt=[];for(let I=0;I<=8;I++){let tt=I/8,et=F*(.012+tt*.036),ht=.036+Math.sin(tt*Math.PI*.85)*.006-tt*.004;Xt.push(ka(et,ht,P(et,ht)+.0012))}let q=x(new $r(new Fs(Xt),16,.0023,6,!1),p,w);q.castShadow=!1,q.scale.set(1,1,1),this.eyes.push({s:F,eg:J,up:lt,lo:Yt,brow:q})}this.mouth=x(new Se(1,20,12),new _t({color:3806228,roughness:.8}),w),this.mouth.position.set(0,-.0575,P(0,-.0575)-.0035),this.mouth.scale.set(.016,.001,.006),this.mouth.castShadow=!1,this.mouthZ=this.mouth.position.z,this.arms=[];for(let F of[-1,1]){let D=new $t;D.position.set(F*.185,.415,0),D.rotation.order="ZXY",this.spine.add(D),x(m([[-.04,.056,.056,.056],[.06,.054,.054,.052],[.18,.046,.046,.046],[.3,.043,.04,.042]]),c,D);let K=new $t;K.position.y=-.29,D.add(K),x(m([[-.03,.044,.042,.044],[.08,.043,.042,.04],[.2,.036,.034,.034],[.235,.037,.035,.035]]),c,K);let V=x(new Ke(.031,.009,8,24),h,K);V.rotation.x=Math.PI/2,V.position.y=-.235;let J=new $t;J.position.y=-.255,K.add(J),x(m([[-.02,.022,.02,.02],[.02,.024,.02,.02]],16),s,J);let ut=x(new Se(1,20,14),s,J);ut.scale.set(.014,.046,.04),ut.position.set(0,-.05,.002);for(let lt=0;lt<4;lt++){let Wt=[.046,.052,.05,.04][lt],Yt=x(new zs(.0078,Wt,4,10),s,J);Yt.position.set(-F*.003,-.094-Wt*.45,.026-lt*.0165),Yt.rotation.z=-F*.18,Yt.rotation.x=.04*(lt-1.5)}let gt=x(new zs(.0085,.036,4,10),s,J);gt.position.set(-F*.012,-.055,.036),gt.rotation.x=-.55,gt.rotation.z=-F*.3,this.arms.push({s:F,sh:D,el:K})}this.legs=[];for(let F of[-1,1]){let D=new $t;D.position.set(F*.088,-.06,0),this.hips.add(D),x(m([[-.06,.088,.084,.09],[.1,.084,.08,.086],[.28,.066,.066,.064],[.43,.056,.058,.054]]),a,D);let K=new $t;K.position.y=-.43,D.add(K),x(m([[-.04,.056,.056,.056],[.12,.056,.05,.064],[.3,.049,.046,.048],[.42,.052,.05,.05]]),a,K);let V=new $t;V.position.y=-.445,K.add(V);let J=(gt,lt)=>Ei(gt.map(Wt=>({z:Wt[0],w:Wt[1],top:Wt[2],bot:Wt[3],y:Wt[4]||0})),{seg:24,ring:26,capStart:.2,capEnd:.25,squareness:2.6+lt}),ut=x(J([[-.065,.042,.012,.014,-.058],[0,.046,.012,.014,-.058],[.11,.05,.012,.014,-.058],[.19,.04,.01,.012,-.057]],.6),u,V);ut.castShadow=!0,x(J([[-.06,.04,.05,.01,-.03],[0,.043,.05,.01,-.03],[.07,.045,.034,.01,-.04],[.16,.04,.022,.01,-.044],[.185,.03,.012,.01,-.046]],0),d,V);for(let gt=0;gt<4;gt++){let lt=x(new De(.034,.004,.006),f,V);lt.position.set(0,-.004-gt*.004,.035+gt*.019),lt.rotation.x=-.35}this.legs.push({s:F,hp:D,kn:K,ft:V})}this.t=0,this.walk=0,this.pose="idle",this.lookYaw=0,this.eyesBig=0,this.blinkT=2.5}setPose(t){this.pose=t,this.poseT=0}update(t,e){this.t+=t,this.poseT=(this.poseT||0)+t,this.walk+=t*e*5.5;let n=Math.sin(this.walk)*Math.min(1,e);for(let d of this.legs)d.hp.rotation.x=n*.5*d.s,d.kn.rotation.x=Math.max(0,-n*d.s)*.8+.05,d.ft.rotation.x=-d.kn.rotation.x*.3;this.hips.position.y=.95+Math.abs(Math.cos(this.walk))*.025*Math.min(1,e),this.hips.rotation.y=n*.06;let i=[0,0],s=[.15,.15],r=[.08,.08];for(let d=0;d<2;d++)i[d]=-n*.4*this.arms[d].s;let a=0,l=0,c=this.lookYaw,h=0;if(this.pose==="doubletake"){let d=this.poseT;c=d<.4?.6:d<.7?-.1:0,l=d>.7?-.15:0,this.eyesBig=d>.7?1:0,h=d>.7?.5:0}else this.pose==="busted"?(i=[-2.6,-2.6],s=[1.6,1.6],r=[.5,.5],a=-.1,this.eyesBig=1,h=1):this.pose==="suspicious"?(i=[-.4,-.4],s=[1.9,1.9],r=[.6,.6],l=.25,c=Math.sin(this.t*1.3)*.25,this.eyesBig=-.6):this.pose==="goodboy"&&(i=[-1,-1],s=[1,1],r=[-.2,-.2],a=.35,l=.4,this.eyesBig=.2,h=.25);for(let d=0;d<2;d++){let f=this.arms[d];f.sh.rotation.x=ys(f.sh.rotation.x,i[d],8,t),f.sh.rotation.z=ys(f.sh.rotation.z,r[d]*f.s,8,t),f.el.rotation.x=ys(f.el.rotation.x,-s[d],8,t)}this.spine.rotation.x=ys(this.spine.rotation.x,a,6,t),this.spine.rotation.y=-n*.08,this.head.rotation.x=ys(this.head.rotation.x,l,10,t),this.head.rotation.y=ys(this.head.rotation.y,c,12,t),this.blinkT-=t,this.blinkT<-.14&&(this.blinkT=2.5+Math.random()*3);let u=this.blinkT<0?1:0;this._eb=ys(this._eb??0,this.eyesBig,10,t);for(let d of this.eyes){let f=u?0:1;d.up.rotation.x=ys(d.up.rotation.x,u?.35:-.68-this._eb*.3,u?40:14,t),d.lo.rotation.x=Math.PI+.62+Math.min(0,this._eb)*.2,d.brow.position.y=this._eb*.006}this._mo=ys(this._mo??0,h,10,t),this.mouth.scale.set(.016-this._mo*.004,.001+this._mo*.012,.006)}};var D0="had-prog";function Zd(){let o={};try{o=JSON.parse(localStorage.getItem(D0)||"{}")||{}}catch{}return{day:o.day||1,bank:o.bank||0,goalsDone:o.goalsDone||0,best:o.best||(()=>{try{return+localStorage.getItem("had-best")||0}catch{return 0}})(),breed:o.breed||"golden",collar:o.collar||"red",perksOff:o.perksOff||[],lastGoals:o.lastGoals||[],lastOwner:o.lastOwner||"",goodBoys:o.goodBoys||0}}function Kd(o){try{localStorage.setItem(D0,JSON.stringify(o))}catch{}}var Va=[{id:"vase",text:"Smash the tall vase",bonus:450,test:o=>o.labels.has("Smashed the vase!")},{id:"plant",text:"Knock over the big plant",bonus:350,test:o=>o.labels.has("Toppled the plant!")},{id:"bin",text:"Raid the kitchen bin",bonus:350,test:o=>o.labels.has("Bin raid!")},{id:"sandwich",text:"Eat the sandwich on the island",bonus:500,test:o=>o.labels.has("Ate the sandwich!")},{id:"mail",text:"Shred the mail by the door",bonus:400,test:o=>o.labels.has("Shredded the mail!")},{id:"bed",text:"Get up on the forbidden bed",bonus:300,test:o=>!!o.firsts.bed},{id:"counter",text:"Get up on a kitchen counter",bonus:450,test:o=>!!(o.firsts.counter||o.firsts.island)},{id:"table",text:"Dance on the dining table",bonus:450,test:o=>!!o.firsts.table},{id:"duvet",text:"Drag the duvet off the bed",bonus:550,test:o=>o.duvetScored},{id:"tp",text:"Unroll 10 m of toilet paper",bonus:450,test:o=>o.tpMeters>=10},{id:"smash3",text:"Break 3 things",bonus:400,test:o=>o.stats.breaks>=3},{id:"smash6",text:"Break 6 things",bonus:750,test:o=>o.stats.breaks>=6},{id:"combo",text:"Hit a \xD73 combo",bonus:500,test:o=>o.stats.maxMult>=3},{id:"combo4",text:"Hit a \xD74 combo",bonus:800,test:o=>o.stats.maxMult>=4},{id:"cushion",text:"Rip open a sofa cushion",bonus:400,test:o=>o.labels.has("Cushion explosion!")},{id:"shoe",text:"Chew a shoe",bonus:350,test:o=>o.labels.has("Chewed a shoe")},{id:"remote",text:"Chew the TV remote",bonus:350,test:o=>o.labels.has("Chewed the TV remote")},{id:"tv",text:"Bring down the TV",bonus:650,test:o=>o.labels.has("TV DESTROYED!")},{id:"dig",text:"Dig in the plant pot",bonus:300,test:o=>o.labels.has("Digging to China")},{id:"wipeout",text:"Wipe out during zoomies",bonus:350,test:o=>o.labels.has("Wipeout!")},{id:"bark",text:"Wake the neighbours 3 times",bonus:300,test:o=>o.stats.barks>=3},{id:"chairs",text:"Knock down 2 chairs",bonus:400,test:o=>o.stats.chairs>=2},{id:"robot",text:"Ride the robot vacuum",bonus:500,test:o=>o.labels.has("Robot rodeo!")},{id:"chain",text:"Set off a chain reaction",bonus:450,test:o=>[...o.labels].some(t=>t.startsWith("Chain reaction"))},{id:"goodboy",text:"Still get a Good Boy",bonus:700,end:!0,test:o=>o.rating==="good"},{id:"underbed",text:"Hide something under the bed",bonus:400,end:!0,test:o=>o.hiddenIn.has("under the bed")},{id:"dogbed",text:"Stash something in your dog bed",bonus:350,end:!0,test:o=>o.hiddenIn.has("in your dog bed")}],_r=[{id:"usual",name:"Your usual human",short:"your human",blurb:"Notices the obvious. Good Boy pays \xD72.",look:{sweater:[.74,.55,.26],hair:2364942,jeans:[.17,.24,.38]},mult:{good:2,sus:1,busted:.5},scale:1},{id:"neat",name:"The neat freak",short:"the neat freak",blurb:"Notices every crumb and paw print. Good Boy pays \xD73.",look:{sweater:[.86,.88,.86],hair:1118224,jeans:[.1,.1,.12]},mult:{good:3,sus:1.2,busted:.4},scale:1,evMul:1.4,mess:2},{id:"dad",name:"The tired dad",short:"the tired dad",blurb:"Too tired to notice small stuff. Good Boy only pays \xD71.5.",look:{sweater:[.36,.42,.3],hair:5918792,jeans:[.32,.3,.27]},mult:{good:1.5,sus:1,busted:.6},scale:1.02,evMul:.6,ignoreUnder:3},{id:"teen",name:"The teenager",short:"the teenager",blurb:"Doesn't care about the kitchen. Touch the bed and you're done for.",look:{sweater:[.2,.2,.24],hair:3810328,jeans:[.12,.13,.15]},mult:{good:2,sus:1,busted:.5},scale:.95,noKitchen:!0,bedMul:3,noSit:!0}],Ms=[{id:"golden",name:"Golden retriever",at:0,perk:"All-rounder."},{id:"lab",name:"Black Lab",at:2500,perk:"Chews twice as fast."},{id:"husky",name:"Husky",at:7e3,perk:"Zoomies last much longer."},{id:"choc",name:"Chocolate Lab",at:14e3,perk:"Bark is worth double."}],bs=[{id:"red",name:"Red collar",at:0,color:11545122},{id:"blue",name:"Blue collar",at:1e3,color:2381736},{id:"green",name:"Green collar",at:4e3,color:3115594},{id:"pink",name:"Pink collar",at:9e3,color:14707354},{id:"gold",name:"Gold collar",at:2e4,color:13935925,metal:!0}],Ks=[{id:"tongue",name:"Long tongue",goals:2,text:"Lick mess up twice as fast."},{id:"spring",name:"Spring legs",goals:5,text:"Jump a third higher."},{id:"sneaky",name:"Sneaky paws",goals:9,text:"No muddy paw prints."},{id:"charm",name:"Puppy eyes",goals:14,text:"Your human notices 20% less."}];function Js(o,t){return o.filter(e=>e.at!==void 0?t.bank>=e.at:t.goalsDone>=e.goals)}function Jd(o){let t=[...Ms.map(n=>({...n,kind:"dog"})),...bs.map(n=>({...n,kind:"collar"}))].filter(n=>n.at>o.bank).sort((n,i)=>n.at-i.at),e=Ks.find(n=>n.goals>o.goalsDone);return{score:t[0]||null,perk:e||null}}function Uh(o){return new Set(Js(Ks,o).map(t=>t.id).filter(t=>!o.perksOff.includes(t)))}function Qd(o,t=Math.random){let e=Va.filter(l=>!o.lastGoals.includes(l.id)),n=[],i=0,s=[...e].sort(()=>t()-.5);for(let l of s){if(n.length>=3)break;l.end&&i>=1||n.some(c=>c.id.replace(/\d/g,"")===l.id.replace(/\d/g,""))||(n.push(l),l.end&&i++)}let r=o.day<=1?[_r[0]]:_r.filter(l=>l.id!==o.lastOwner),a=r[Math.floor(t()*r.length)];return{goals:n,owner:a}}var te=(o=0,t=0,e=0)=>new U(o,t,e),Qn=(o,t,e)=>Math.max(t,Math.min(e,o)),Kn=(o,t,e,n)=>o+(t-o)*(1-Math.exp(-e*n)),kh=(o,t)=>Math.atan2(Math.sin(t-o),Math.cos(t-o)),St=o=>document.getElementById(o),Zh=150,Lo=40,_s=1,Kh=2,Do=4,Wa=8,Pn=new URLSearchParams(location.search),Sn=Pn.has("test"),pi=(()=>{try{return localStorage.getItem("had-quality")||"high"}catch{return"high"}})();Sn&&(pi=Pn.get("q")||"medium");var Hh=(()=>{let o=Pn.get("map");if(!o)try{o=localStorage.getItem("had-map")}catch{}return Ys[o]?o:"apartment"})(),Pt=Zd(),to=Qd(Pt);Sn&&Pn.get("owner")&&(to.owner=_r.find(o=>o.id===Pn.get("owner"))||to.owner);Sn&&Pn.has("goals")&&(to.goals=Pn.get("goals").split(",").map(o=>Va.find(t=>t.id===o)).filter(Boolean));Sn&&Pn.get("breed")&&(Pt.breed=Pn.get("breed"));Sn&&Pn.get("bank")&&(Pt.bank=+Pn.get("bank"));Sn&&Pn.get("done")&&(Pt.goalsDone=+Pn.get("done"));var Ce=to.owner;!Js(Ms,Pt).some(o=>o.id===Pt.breed)&&!(Sn&&Pn.get("breed"))&&(Pt.breed="golden");Js(bs,Pt).some(o=>o.id===Pt.collar)||(Pt.collar="red");var $s=Uh(Pt),z0={...Pt,perksOff:[...Pt.perksOff]},qh={get(){try{return JSON.parse(sessionStorage.getItem("had-practice")||"null")}catch{return null}},set(o){try{o?sessionStorage.setItem("had-practice",JSON.stringify(o)):sessionStorage.removeItem("had-practice")}catch{}}},mi=!1,O0=()=>!mi&&(!Sn||Pn.has("save")),Jn=St("c"),Vn=new Kc({canvas:Jn,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Sn});Vn.setPixelRatio(Math.min(window.devicePixelRatio,pi==="low"?1:1.5));Vn.shadowMap.enabled=!0;Vn.shadowMap.type=Yl;Vn.toneMapping=sr;Vn.toneMappingExposure=1;Vn.outputColorSpace=Te;var ln=new uo;ln.background=new Tt(13622246);var Mw=new cr(Vn);ln.environment=Mw.fromScene(new wh,.04).texture;ln.environmentIntensity=.45;var tn=new cn(55,innerWidth/innerHeight,.05,80),bw=new Xe(innerWidth,innerHeight,{type:rn,samples:pi==="low"?0:4}),Fi=new mh(Vn,bw);Fi.addPass(new gh(ln,tn));var Fo=new gr(ln,tn,innerWidth,innerHeight);Fo.output=gr.OUTPUT.Default;Fo.blendIntensity=.85;Fo.updateGtaoMaterial({radius:.45,distanceExponent:1.4,thickness:1.5,scale:1,samples:12});Fo.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12});Fo.enabled=pi==="high";Fi.addPass(Fo);var k0=new xr(new wt(innerWidth/2,innerHeight/2),.22,.55,.92);Fi.addPass(k0);var Ti=new mr({uniforms:{tDiffuse:{value:null},time:{value:0},vig:{value:.32},panic:{value:0},grain:{value:.012},sat:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float time, vig, panic, grain, sat; varying vec2 vUv;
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
    }`});Fi.addPass(Ti);Fi.addPass(new yh);var lf=new bh(innerWidth*Vn.getPixelRatio(),innerHeight*Vn.getPixelRatio());lf.enabled=pi!=="low";Fi.addPass(lf);var en=new fh({gravity:new E(0,-9.82,0)});en.broadphase=new ah(en);en.allowSleep=!0;en.solver.iterations=12;var qe={static:new Zi("static"),floor:new Zi("floor"),prop:new Zi("prop"),shard:new Zi("shard"),dog:new Zi("dog")},Bi=(o,t,e,n)=>en.addContactMaterial(new fr(o,t,{friction:e,restitution:n}));Bi(qe.dog,qe.floor,0,0);Bi(qe.dog,qe.static,0,0);Bi(qe.dog,qe.prop,.2,.05);Bi(qe.dog,qe.shard,.1,0);Bi(qe.prop,qe.floor,.45,.15);Bi(qe.prop,qe.static,.4,.15);Bi(qe.prop,qe.prop,.4,.1);Bi(qe.shard,qe.floor,.6,.12);Bi(qe.shard,qe.static,.5,.1);Bi(qe.shard,qe.shard,.5,.05);Bi(qe.shard,qe.prop,.4,.1);var se=new Bh,k={phase:"title",t:0,phaseT:0,score:0,combo:0,comboT:0,timeScale:1,slowT:0,hitStop:0,shake:0,log:[],firsts:{},barkCd:0,stamina:1,tpMeters:0,tpNext:5,duvetScored:!1,labels:new Set,stats:{breaks:0,barks:0,chairs:0,maxMult:1},bonus:0,hiddenIn:new Set,rating:null,goals:to.goals.map(o=>({...o,done:!1}))},H0=[];function ww(o,t,e,n){H0.push({type:o,p:t,pos:e,v:n})}var yn=new Rh(ln,en,qe,ww),Ai=new Ch(ln),Cn=new Ph(ln),Er=new Ih(ln),Ot=A0(ln,en,qe,yn,Hh),ce=new Ha(ln,Ce.look);for(let o of Ot.interiorWalls)o.material=o.material.clone(),o.material.transparent=!0,o.userData.fade=1;for(let o of en.bodies)o.userData?.prop?(o.collisionFilterGroup=Do,o.collisionFilterMask=_s|Kh|Do|Wa):o.mass===0&&(o.collisionFilterGroup=_s,o.collisionFilterMask=-1);var _w=en.addBody.bind(en);en.addBody=o=>(o.userData?.shard&&(o.collisionFilterGroup=Wa,o.collisionFilterMask=_s|Kh|Do|Wa),_w(o));var F0=()=>bs.find(o=>o.id===Pt.collar)||bs[0],V0=()=>new Fh(ln,pi==="low"?.5:1,{breed:Pt.breed,collar:F0().color,collarMetal:F0().metal}),Be=V0(),Ft=new qt({mass:30,material:qe.dog,fixedRotation:!0,linearDamping:0});Ft.addShape(new qs(.2),new E(0,0,.24));Ft.addShape(new qs(.2),new E(0,0,-.24));Ft.addShape(new qs(.12),new E(0,.3,.42));Ft.position.set(Ot.spawn.x,.2,Ot.spawn.z);Ft.collisionFilterGroup=Kh;Ft.collisionFilterMask=_s|Do|Wa;Ft.allowSleep=!1;en.addBody(Ft);Ft.addEventListener("collide",o=>{let t=o.body===Ft?o.target:o.body,e=t?.userData?.prop;if(!e||e.held||t.type!==qt.DYNAMIC)return;let n=Math.hypot(Ft.velocity.x,Ft.velocity.z);if(n<3.2||e.slamT&&k.t-e.slamT<.5)return;e.slamT=k.t;let i=Math.min(1.6,n/4)*Math.max(.5,t.mass)**.8*.9;t.wakeUp(),t.applyImpulse(new E(Ft.velocity.x/n*i,.3*i,Ft.velocity.z/n*i),new E(t.position.x,t.position.y+.3,t.position.z)),se.thud(Math.min(1,t.mass/4)),k.shake=Math.min(1,k.shake+.15)});var W={yaw:Ot.spawnYaw,vel:te(),grounded:!0,tumble:0,held:null,heldKind:null,chewT:0,digT:0,sit:0,turnRate:0,prevYaw:Ot.spawnYaw,lastVy:0,dirt:0,surface:"wood",airT:0,onFurniture:null,swipeT:0,biteT:0,scratchT:0,scratchSide:1,scrHold:0,pendBite:0,pendScr:0,firstsScr:{}};function G0(){Be.onStep((o,t)=>{let e=Ot.floorTypeAt(o.world.x,o.world.z);se.step(o.world.y>.1?"rug":e,t),W.dirt>.08&&o.world.y<.1&&($s.has("sneaky")||Ai.add("paw",o.world.x,o.world.y,o.world.z,.09,.6,W.yaw+Math.PI),W.dirt=Math.max(0,W.dirt-.012),Be.setDirt(W.dirt)),t>3.5&&rt()>.6&&Cn.spawn("dust",o.world.clone(),1,{color:[.9,.85,.75],size:.05,life:.8,speed:.4,up:.5})})}G0();function Xh(){let o=Be;ln.remove(o.root),o.root.traverse(t=>{t.geometry&&t.geometry.dispose()}),Be=V0(),G0(),Be.setQuality(Ya===2?.5:1)}var cf=(()=>{let o=new ae,t=new Kt({color:1908514,roughness:.35,clearcoat:.8,clearcoatRoughness:.2}),e=new Kt({color:2764081,roughness:.25,metalness:.3,clearcoat:1}),n=new _t({color:789517,roughness:.7}),i=new $(new xe(.2,.205,.07,48),t);i.position.y=.045,o.add(i);let s=new $(new xe(.185,.198,.016,48),e);s.position.y=.087,o.add(s);let r=new $(new Ke(.203,.012,8,48,Math.PI*1.1),n);r.rotation.x=Math.PI/2,r.rotation.z=Math.PI*.45-Math.PI*.55,r.position.y=.045,o.add(r);let a=new $(new xe(.045,.048,.022,32),e);a.position.set(0,.104,.05),o.add(a);let l=new $(new Se(.008,12,8),new Ln({color:6279423}));l.position.set(0,.096,.14),o.add(l);let c=new ae;c.position.set(.13,.012,.12),o.add(c);for(let u=0;u<3;u++){let d=new $(new De(.075,.003,.006),new _t({color:7829367}));d.rotation.y=u*2.09,d.position.x=Math.cos(u*2.09)*.03,d.position.z=-Math.sin(u*2.09)*.03,c.add(d)}o.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),ln.add(o);let h=new qt({mass:0,type:qt.KINEMATIC});return h.addShape(new pr(.2,.2,.1,20),new E(0,.05,0)),h.position.set(Ot.robotStart[0],0,Ot.robotStart[1]),h.collisionFilterGroup=_s,h.collisionFilterMask=Kh|Do|Wa,en.addBody(h),{g:o,body:h,yaw:2.2,turn:0,rideT:0,rideAcc:0,ridden:!1,led:l,brush:c,stuck:0,hum:0}})(),$d=new xs;function W0(){let o=cf.body.position,t=Ft.position;return Math.hypot(t.x-o.x,t.z-o.z)<.32&&t.y>.24&&t.y<.42&&Ft.velocity.y<1.5}function Sw(o){let t=cf,e=t.body,n=k.phase==="chaos"||k.phase==="panic",i=n?t.ridden?.42:.34:0,s=0;if(n)if(t.turn!==0)s=Math.sign(t.turn)*Math.min(Math.abs(t.turn),2.2*o),t.turn-=s;else{let f=Math.sin(t.yaw),p=Math.cos(t.yaw);$d.reset(),en.raycastClosest(new E(e.position.x+f*.22,.06,e.position.z+p*.22),new E(e.position.x+f*.42,.06,e.position.z+p*.42),{collisionFilterMask:_s|Do,skipBackfaces:!0},$d);let x=e.position.x+f*.3,m=e.position.z+p*.3,g=x<Ji.x0+.3||x>Ji.x1-.3||m<Ji.z0+.3||m>Ji.z1-.3;($d.hasHit||g||t.stuck>.6)&&(t.turn=(rt()<.5?-1:1)*(1.2+rt()*1.6),t.stuck=0)}t.yaw+=s;let r=t.turn===0?Math.sin(t.yaw)*i:0,a=t.turn===0?Math.cos(t.yaw)*i:0,l=e.position.x,c=e.position.z;e.position.x+=r*o,e.position.z+=a*o,e.aabbNeedsUpdate=!0,e.quaternion.setFromEuler(0,t.yaw,0),t.g.position.set(e.position.x,0,e.position.z),t.g.rotation.y=t.yaw,t.brush.rotation.y+=o*(n?18:0),t.led.material.color.setHex(n&&Math.sin(k.t*3)>0?6279423:2783912);let h=Ft.position.x-l,u=Ft.position.z-c;if(n&&W0()){let f=Math.cos(s),p=Math.sin(s);Ft.position.x=e.position.x+h*f+u*p,Ft.position.z=e.position.z-h*p+u*f,W.yaw+=s,t.rideT+=o,t.rideAcc+=o,!t.ridden&&t.rideT>.6?(t.ridden=!0,t.rideAcc=0,Hn(300,"Robot rodeo!",ze(e.position).add(te(0,1,0)))):t.ridden&&t.rideAcc>4&&(t.rideAcc=0,Hn(80,"Still riding the robot"))}else t.rideT=Math.max(0,t.rideT-o*2);n&&Ai.clean(e.position.x,e.position.z,.22,o*.35)}var ts=new xs;function Jh(o,t,e=2){return ts.reset(),en.raycastClosest(new E(o,e+.25,t),new E(o,-.5,t),{collisionFilterMask:_s,skipBackfaces:!0},ts),ts.hasHit?ts.hitPointWorld.y:0}var Bn={},be={mx:0,my:0,camDX:0,camDY:0,grab:!1,bark:!1,jump:!1,act:!1,sit:!1,zoom:!1,scratch:!1};addEventListener("keydown",o=>{Bn[o.code]=!0,o.code==="Space"&&(be.jump=!0,o.preventDefault()),o.code==="KeyF"&&(be.grab=!0),o.code==="KeyB"&&(be.bark=!0),o.code==="KeyQ"&&!o.repeat&&(be.scratch=!0),o.code==="KeyM"&&se.setMuted(!se.muted),o.code==="Escape"&&k.phase!=="title"&&nm(),o.code==="KeyP"&&mi&&k.phase==="chaos"&&(k.phaseT=Zh)});addEventListener("keyup",o=>{Bn[o.code]=!1});Jn.addEventListener("contextmenu",o=>o.preventDefault());Jn.addEventListener("mousedown",o=>{if(!(k.phase==="title"||k.paused)){if(document.pointerLockElement!==Jn)try{Jn.requestPointerLock()?.catch?.(()=>{})}catch{}o.button===0&&(be.grab=!0),o.button===2&&(be.bark=!0)}});var hf=!1,of=0,rf=0;Jn.addEventListener("pointerdown",o=>{hf=!0,of=o.clientX,rf=o.clientY});addEventListener("pointerup",()=>{hf=!1});addEventListener("mousemove",o=>{document.pointerLockElement===Jn?(be.camDX+=o.movementX,be.camDY+=o.movementY):hf&&(be.camDX+=o.clientX-of,be.camDY+=o.clientY-rf,of=o.clientX,rf=o.clientY)});function af(){let o=navigator.getGamepads?[...navigator.getGamepads()].find(s=>s):null;if(!o)return null;let t=s=>Math.abs(s)<.15?0:s,e=s=>o.buttons[s]?.pressed,n=af.prev||{},i={x:t(o.axes[0]),y:t(o.axes[1]),cx:t(o.axes[2]),cy:t(o.axes[3]),a:e(0),b:e(1),x_:e(2),y_:e(3),rt:(o.buttons[7]?.value||0)>.4,lb:e(4),rb:e(5)};return i.a&&!n.a&&(be.jump=!0),i.b&&!n.b&&(be.bark=!0),i.x_&&!n.x_&&(be.grab=!0),i.rb&&!n.rb&&(be.scratch=!0),af.prev=i,i}var ve={yaw:Ot.spawnYaw+Math.PI,pitch:.55,dist:3.4,target:te(),pos:te(),idle:0,mode:"follow"},Sr=new xo;function Ew(o,t){if(ve.mode==="follow"){be.camDX||be.camDY?ve.idle=0:ve.idle+=t,ve.yaw-=be.camDX*.0026,ve.pitch=Qn(ve.pitch+be.camDY*.0026*.7,.18,1.15),be.camDX=be.camDY=0;let i=Math.hypot(W.vel.x,W.vel.z);ve.idle>1.2&&i>1&&(ve.yaw+=kh(ve.yaw,W.yaw+Math.PI)*(1-Math.exp(-1.2*t)));let s=ze(Ft.position).add(te(0,.45-W.sit*.1,0));ve.target.lerp(s,1-Math.exp(-10*t));let r=ve.dist+(i>4?.5:0),a=te(Math.sin(ve.yaw)*Math.cos(ve.pitch),Math.sin(ve.pitch),Math.cos(ve.yaw)*Math.cos(ve.pitch)).multiplyScalar(r),l=ve.target.clone().add(a);l.x=Qn(l.x,Ji.x0+.25,Ji.x1-.25),l.z=Qn(l.z,Ji.z0+.3,Ji.z1-.25),l.y=Qn(l.y,.4,3.6);let c=l.clone().sub(ve.target),h=c.length();c.normalize(),Sr.set(ve.target,c),Sr.far=h;let u=Sr.intersectObjects(Ot.walls,!1)[0],d=!1;if(u){let p=Math.max(.7,u.distance-.18);l.copy(ve.target).addScaledVector(c,p),d=p>u.distance-.1,d||ve.pos.lerp(l,.5)}ve.pos.lerp(l,1-Math.exp(-8*t)),tn.position.copy(ve.pos),tn.lookAt(ve.target),Sr.set(ve.target,tn.position.clone().sub(ve.target).normalize()),Sr.far=tn.position.distanceTo(ve.target);let f=new Set(Sr.intersectObjects(Ot.interiorWalls,!1).map(p=>p.object));for(let p of Ot.interiorWalls){let x=f.has(p);p.userData.fade=Kn(p.userData.fade,x?0:1,10,t),p.visible=p.userData.fade>.04,p.material.opacity=p.userData.fade,p.material.depthWrite=p.userData.fade>.9,p.castShadow=!0}}if(k.shake>0){let n=k.shake*k.shake*.12;tn.position.add(te((rt()-.5)*n,(rt()-.5)*n,(rt()-.5)*n)),k.shake=Math.max(0,k.shake-t*1.8)}let e=55+(Math.hypot(W.vel.x,W.vel.z)>4.5?8:0)-(k.timeScale<.6?6:0);tn.fov=Kn(tn.fov,e,4,t),tn.updateProjectionMatrix()}var q0=St("pops");function Hn(o,t,e){if(k.phase!=="chaos"&&k.phase!=="panic")return;k.comboT>0?k.combo++:k.combo=1,k.comboT=3.5;let n=Math.min(1+(k.combo-1)*.5,5),i=Math.round(o*n);k.score+=i,k.log.push({label:t,pts:i}),k.labels.add(t),k.stats.maxMult=Math.max(k.stats.maxMult,n),se.point(k.combo),Be.happy=1;let s=document.createElement("div");s.className="pop",s.innerHTML=`<b>+${i}</b><span></span>`,s.querySelector("span").textContent=t+(k.combo>1?`  \xD7${n.toFixed(1)}`:""),s._pos=e?e.clone():ze(Ft.position).add(te(0,1,0)),s._t=0,q0.appendChild(s),X0()}function X0(){let o=St("score");o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump")}function Tw(o){for(let t of[...q0.children]){t._t+=o;let e=t._pos.clone().add(te(0,t._t*.5,0)).project(tn);t.style.transform=`translate(${(e.x*.5+.5)*innerWidth}px, ${(-e.y*.5+.5)*innerHeight}px) translate(-50%,-50%)`,t.style.opacity=String(Qn(1.6-t._t,0,1)),(t._t>1.6||e.z>1)&&t.remove()}}function Aw(o=1.1,t=.22){k.slowT=o,k.slowScale=t}var Rw={vase:"Smashed the vase!",frame:"Broke the photo frame",mug:"Mug down!",bowl:"Fruit bowl, gone",plate:"Plate smashed",glass:"Glass shattered",tlamp:"Lamp smashed",tv:"TV DESTROYED!",lamp:"Lamp toppled"};function Cw(){for(let o of H0.splice(0)){let t=o.p;if((o.type==="break"||o.type==="knock"&&t.knockPts)&&k.phase!=="title"){let e=o.pos||ze(t.body.position);Math.hypot(e.x-Ft.position.x,e.z-Ft.position.z)>1.3&&k.t-(k.lastHitT??-99)<2.5&&!t.held?(k.chainN=(k.chainN||0)+1,Hn(150*Math.min(k.chainN,3),k.chainN>1?`Chain reaction \xD7${k.chainN}!`:"Chain reaction!",e.clone().add(te(0,.6,0)))):k.chainN=0,k.lastHitT=k.t}if(o.type==="break"){let e=t.breakable,n=t.kind==="glass"||t.kind==="frame",i=t.kind==="vase"||t.kind==="tv"?1.6:.8;se.shatter(i,n),k.stats.breaks++,Hn(e.points,Rw[t.kind]||"Smashed "+t.name,o.pos),k.shake=Math.min(1,k.shake+.35*i),k.hitStop=.05,e.slowmo&&Aw(1.3,.2),Cn.spawn("dust",o.pos.clone(),6,{color:[.95,.95,.95],size:.06,life:.9,speed:1});let s=Jh(o.pos.x,o.pos.z,o.pos.y);(e.mess==="water"||t.kind==="vase")&&(Ai.add("water",o.pos.x,s,o.pos.z,.6+rt()*.3,4),Cn.spawn("drop",o.pos.clone(),18,{color:[.75,.85,.95],size:.015,life:.8,speed:2}))}else if(o.type==="knock"){if(t.kind==="chair"&&k.stats.chairs++,t.knockPts&&Hn(t.knockPts,t.kind==="plant"?"Toppled the plant!":t.kind==="trash"?"Bin raid!":t.kind==="chair"?"Chair down":"Knocked "+t.name,ze(t.body.position)),t.kind!=="cushion"&&se.thud(t.body.mass/4),t.kind==="plant"){let e=ze(t.body.position).add(te(0,.45,0).applyQuaternion(t.mesh.quaternion));for(let n=0;n<4;n++)Ai.add("soil",e.x+(rt()-.5)*.5,0,e.z+(rt()-.5)*.5,.35+rt()*.3,3);Cn.spawn("chunk",e,40,{color:[.2,.14,.09],size:.025,life:8,speed:1.5}),k.shake=Math.min(1,k.shake+.4)}if(t.kind==="trash"){let e=ze(t.body.position);for(let n=0;n<6;n++)Ai.add("trash",e.x+(rt()-.5)*1.2,0,e.z+(rt()-.5)*1.2,.18+rt()*.15,1.5);Cn.spawn("chunk",e.add(te(0,.3,0)),25,{color:[.85,.82,.75],size:.04,life:12,speed:1.6})}}}}var OA=te();function Y0(){let o=Be.mouthWorld(te()),t=te(Math.sin(W.yaw),0,Math.cos(W.yaw)),e=null,n=.62,i=(r,a,l)=>{let c=a.x-o.x,h=a.z-o.z,u=a.y-(Ft.position.y-.2),d=Math.hypot(c,h);if(u<-.3||u>.85)return;let f=(c*t.x+h*t.z)/(d||1),p=d-f*.15+Math.abs(u-.2)*.2;d<.62&&p<n&&(n=p,e={obj:r,kind:l})};for(let r of yn.list)!r.removed&&!r.held&&r.grabbable&&i(r,ze(r.body.position),"prop");for(let r of yn.shards)r.held||i(r,ze(r.body.position),"shard");let s=Ot.duvet.nearestIndex(o.clone().add(te(Math.sin(W.yaw)*.1,-.25,Math.cos(W.yaw)*.1)),.6);return s>=0&&(!e||n>.25)&&(e={obj:Ot.duvet,kind:"duvet",index:s}),e}function j0(o){if(!o)return;if(o.kind==="duvet"){W.held=o,Ot.duvet.grab=o.index,se.rip();return}let t=o.obj;t.held=!0,en.removeBody(t.body),t.onHolder&&(t.onHolder=!1,t.body.type=qt.DYNAMIC,t.body.mass=.15,t.body.updateMassProperties()),W.held=o,se.chew()}function Yh(o=!1){let t=W.held;if(!t)return;if(W.held=null,W.chewT=0,t.kind==="duvet"){Ot.duvet.grab=-1;return}let e=t.obj;e.held=!1;let n=e.mesh;e.isShard?(e.body.position.set(n.position.x,Math.max(n.position.y,.06),n.position.z),e.body.quaternion.set(n.quaternion.x,n.quaternion.y,n.quaternion.z,n.quaternion.w)):yn.bodyFromMesh(e);let i=o?3:.6;e.body.velocity.set(W.vel.x+Math.sin(W.yaw)*i,o?1.6:.4,W.vel.z+Math.cos(W.yaw)*i),e.body.angularVelocity.set(rt()*3,rt()*3,rt()*3),en.addBody(e.body),e.body.wakeUp()}function Pw(){W.scratchSide=-W.scratchSide,W.scratchT=.5,W.pendScr=.17,W.swipeT=.35,se.scratch()}function Iw(){W.biteT=.42,W.pendBite=.18,se.snap()}function Nw(){let o=te(Math.sin(W.yaw),0,Math.cos(W.yaw)),t=Be.mouthWorld(te()),e=0;for(let n of yn.list){if(n.removed||n.held||n.body.type===qt.KINEMATIC)continue;if(ze(n.body.position).distanceTo(t)<.42){n.body.wakeUp();let r=o.clone().multiplyScalar(.9*Math.max(.5,n.body.mass)**.7).add(te(0,.5,0));n.body.applyImpulse(new E(r.x,r.y,r.z),n.body.position),e++}}e&&(se.thud(.2),Be.happy=Math.min(1,Be.happy+.1))}function Z0(){let o=te(Math.sin(W.yaw),0,Math.cos(W.yaw)),t=ze(Ft.position),e=0,n=i=>{let s=ze(i.position),r=s.clone().sub(t),a=s.y-(t.y-.2);r.y=0;let l=r.dot(o),c=Math.abs(r.x*o.z-r.z*o.x);if(l>.1&&l<1&&c<.45&&a>-.2&&a<1.05){let h=o.clone().multiplyScalar(2.4*Math.max(.6,i.mass)**.75).add(te(0,i.mass>2?.2:.8,0));i.wakeUp(),i.applyImpulse(new E(h.x,h.y,h.z),new E(s.x,i.mass>2?s.y+.35:Math.max(s.y+.05,t.y+.3),s.z)),e++}};for(let i of yn.list)!i.removed&&!i.held&&i.body.type!==qt.KINEMATIC&&n(i.body);for(let i of yn.shards)i.held||n(i.body);e&&se.thud(.3)}function qa(o){for(let t of Ot.hideZones)if(o.x>t.x0&&o.x<t.x1&&o.z>t.z0&&o.z<t.z1&&o.y<t.yMax)return t;return null}function Qh(){let o=[],t=(h,u,d,f)=>{u=Dw(u,d,f),u>.2&&o.push({label:h,w:u})},e={};for(let h of yn.shards){let u=ze(h.body.position);if(!qa(u)){let d=h.from.name;e[d]=e[d]||{w:0,pos:u},e[d].w+=.8}}for(let h in e)t(`Pieces of ${h} in plain sight`,e[h].w,e[h].pos);for(let h of yn.list){if(h.removed)continue;let u=ze(h.body.position);if(!(qa(u)&&!h.held)){if(h.chewed){t(h.kind==="sandwich"?"The sandwich is gone":h.kind==="mail"?"The mail, in shreds":`A chewed-up ${h.kind==="cushion"?"cushion":h.kind}`,8,u);continue}if(h.kind==="cushion"){let d=Ot.sofaSeat;u.x>d.x0-.1&&u.x<d.x1+.2&&u.z>d.z0-.1&&u.z<d.z1+.1&&u.y>.35||t("A cushion on the floor",3,u);continue}if(h.kind==="tp"&&!h.onHolder){t("The toilet paper roll",2,u);continue}if(h.knocked){let d=yn.upness(h),f=u.distanceTo(h.startPos);(h.knock?.tip&&d<.7||!h.knock?.tip&&f>.4)&&t(h.kind==="plant"?"The plant, lying on its side":`${B0(h.name)} knocked over`,h.evidence||2,u)}}}let n=0,i=0,s=0,r=0;for(let h of Ai.list){if(Ce.noKitchen&&J0(h.mesh.position))continue;let u=h.weight*h.amount;h.kind==="soil"?n+=u:h.kind==="water"?i+=u:h.kind==="paw"?s+=u:r+=u}t("Soil all over the floor",n,null,"mess"),t("Puddles",i,null,"mess"),t("Muddy paw prints",s,null,"mess"),t("Rubbish everywhere",r,null,"mess");let a=Cn.p.filter(h=>h.kind==="feather"&&h.landed).length;t("Feathers everywhere",a*.3,null,"mess"),t("A toilet paper river",Er.visibleLength()*.8,null,"mess");let l=tm();l>.3&&t("The duvet is on the floor",l*18,null,"bed"),W.sit<.8&&t("You weren't sitting nicely",10,null,"sit"),W.dirt>.15&&t("Your muddy paws",W.dirt*14,null,"mess"),W.held&&W.held.kind!=="duvet"&&t(`${B0(W.held.obj.name)} in your mouth`,8,null,"mouth"),k.peekSus&&o.push({label:"They already saw you at it earlier",w:k.peekSus}),o.sort((h,u)=>u.w-h.w);let c=o.reduce((h,u)=>h+u.w,0);return{items:o,total:c}}var B0=o=>o.charAt(0).toUpperCase()+o.slice(1),K0=(o,t)=>t&&o.x>t.x0&&o.x<t.x1&&o.z>t.z0&&o.z<t.z1,J0=o=>K0(o,Ot.rooms.kitchen),Lw=o=>K0(o,Ot.rooms.bedroom);function Dw(o,t,e){return Ce.noKitchen&&t&&J0(t)||Ce.noSit&&e==="sit"||Ce.ignoreUnder&&o<Ce.ignoreUnder&&e!=="sit"&&e!=="mouth"?0:(Ce.mess&&e==="mess"&&(o*=Ce.mess),Ce.bedMul&&(e==="bed"||t&&Lw(t))&&(o*=Ce.bedMul),o*=Ce.evMul||1,$s.has("charm")&&(o*=.8),o)}function uf(o){let t=Qn((o-9)/8,0,1),e=.2*Math.PI+t*.6*Math.PI,n=.16+.62*Math.sin(Math.PI*Qn((o-8.2)/9.6,0,1)),i=te(Math.cos(e)*Math.cos(n),Math.sin(n),-Math.sin(e)*Math.cos(n));Ot.sun.position.copy(i.multiplyScalar(22)),Ot.sun.target.position.set(0,0,0);let s=1-Math.sin(Qn(n/.78,0,1)*Math.PI/2);Ot.sun.color.setRGB(1,.93-s*.2,.85-s*.38);let r=Ot.mood||{};Ot.sun.intensity=(3.2+(1-s)*1.6)*(r.sun||1),r.cool&&Ot.sun.color.lerp(new Tt(.85,.9,1),.35),ln.environmentIntensity=(.38+(1-s)*.1)*(r.env||1);let a=Math.max(Qn((o-15.5)/1.5,0,1),r.lamps?.45:0);for(let l of Ot.lamps)l.light.intensity=(.6+a*2.5)*(r.lamps||1)}var Qs=new cn(46,16/9,.1,60);Qs.position.set(.2,15.5,9.6);Qs.lookAt(0,0,.3);function Q0(){let e=document.createElement("canvas");e.width=640,e.height=360;let n=Qs.aspect;Qs.aspect=Jn.width/Jn.height,Qs.updateProjectionMatrix();for(let h of Ot.interiorWalls)h.material.opacity=1;ce.root.visible=ce.root.visible,Vn.render(ln,Qs);let i=e.getContext("2d"),s=Jn.width,r=Jn.height,a=16/9,l=s,c=s/a;return c>r&&(c=r,l=r*a),i.drawImage(Jn,(s-l)/2,(r-c)/2,l,c,0,0,640,360),Qs.aspect=n,e.toDataURL("image/jpeg",.85)}function zo(o){k.phase=o,k.phaseT=0,document.body.dataset.phase=o}var Xa=()=>Ce.short.charAt(0).toUpperCase()+Ce.short.slice(1),fi=o=>String(o).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function df(o=!1){return k.goals.map(t=>`<li class="${t.done?"done":o?"missed":""}"><span>${fi(t.text)}${t.end&&!t.done&&!o?' <span class="end">(when they get home)</span>':""}</span><span class="b">+${t.bonus}</span></li>`).join("")}function $0(){St("todolist").innerHTML=df()}var Vh=0;function zw(o){let t=St("toast");t.innerHTML=o,t.className="show",Vh=2.8}function ff(o=!1){let t=!1;for(let e of k.goals){if(e.done||!!e.end!==o)continue;let n=!1;try{n=e.test(k)}catch{}n&&(e.done=!0,k.bonus+=e.bonus,t=!0,o||(zw(`To-do done: ${fi(e.text)}<b>+${e.bonus}</b>`),se.point(9),Be.happy=1,X0()))}t&&$0()}var Di={x:0,z:0,ok:!1},Fw=(o,t,e,n,[i,s,r,a])=>{let l=(e-o)*(a-s)-(n-t)*(r-i);if(Math.abs(l)<1e-9)return!1;let c=((i-o)*(a-s)-(s-t)*(r-i))/l,h=((i-o)*(n-t)-(s-t)*(e-o))/l;return c>=0&&c<=1&&h>=-.02&&h<=1.02};function Bw(){let o=Ft.position,t=Ft.velocity,e=.22;if(!isFinite(o.x+o.y+o.z)){o.set(Ot.spawn.x,.4,Ot.spawn.z),t.set(0,0,0),Di.ok=!1;return}Di.ok&&o.y<2.3&&Math.hypot(o.x-Di.x,o.z-Di.z)<.6&&(Ot.wallSegs||[]).some(n=>Fw(Di.x,Di.z,o.x,o.z,n))&&(o.x=Di.x,o.z=Di.z,t.x*=-.2,t.z*=-.2),o.x<-7+e&&(o.x=-7+e,t.x=Math.max(0,t.x)),o.x>7-e&&(o.x=7-e,t.x=Math.min(0,t.x)),o.z<-5+e&&(o.z=-5+e,t.z=Math.max(0,t.z)),o.z>5-e&&(o.z=5-e,t.z=Math.min(0,t.z)),o.y<-.2&&(o.y=.3,t.y=0),Di.x=o.x,Di.z=o.z,Di.ok=!0;for(let n of yn.list){let i=n.body;if(!i||i.type!==qt.DYNAMIC)continue;let s=i.position;if(!isFinite(s.x+s.y+s.z)){s.set(Ot.spawn.x,.5,Ot.spawn.z),i.velocity.set(0,0,0);continue}let r=!1;s.x<-6.9&&(s.x=-6.9,r=!0),s.x>6.9&&(s.x=6.9,r=!0),s.z<-4.9&&(s.z=-4.9,r=!0),s.z>4.9&&(s.z=4.9,r=!0),s.y<-.3&&(s.y=.3,r=!0),r&&(i.velocity.scale(.2,i.velocity),i.aabbNeedsUpdate=!0)}}function tm(){let o=Math.min(.6,k.duvBase||0);return Math.max(0,(Ot.duvet.offBedFraction()-o)/(1-o))}function Uw(){let o=Sn&&Pn.get("surprise");if(o)return o.split(",").map((i,s)=>({kind:i,at:8+s*14}));let t=["fake","peek","early"],e=t[Math.floor(rt()*3)],n=[{kind:e,at:e==="early"?100+rt()*28:45+rt()*45}];if(rt()<.6){let i=t.filter(s=>s!==e&&!(e==="early"&&s!=="fake"))[Math.floor(rt()*(e==="early"?1:2))];i&&n.push({kind:i,at:i==="early"?110+rt()*25:e==="early"?30+rt()*25:n[0].at<70?85+rt()*25:25+rt()*20})}return n.sort((i,s)=>i.at-s.at)}var vn={cur:null,t:0};function Ow(o){vn.cur=o,vn.t=0,vn.scored=!1,vn.caught=!1,o==="fake"&&(se.keys(),zi("Keys in the door?!","Quick, sit (C) and look innocent!","panic")),o==="peek"&&(se.keys(),zi("The door is opening!","Drop it and sit (C), or get caught red-pawed.","panic")),o==="early"&&(k.early=!0,zo("panic"),se.keys(),k.phaseT=Lo-30,zi("Home early!",`${Ce.id==="usual"?"Your human":Xa()} is back already. 30 seconds. Hide everything, then sit (C).`,"panic"),vn.cur=null)}function kw(o){if(k.phase==="chaos"&&!vn.cur&&k.surprises?.length&&k.phaseT>k.surprises[0].at&&Ow(k.surprises.shift().kind),!vn.cur)return;vn.t+=o;let t=vn.t;if(vn.cur==="fake")Ti.uniforms.panic.value=t<3.4?.3+Math.sin(k.t*6)*.12:Kn(Ti.uniforms.panic.value,0,3,o),t>3.4&&!vn.scored&&(vn.scored=!0,W.sit>.5?(Hn(150,"Played it cool"),zi("False alarm","Just the neighbour. Nerves of steel.")):zi("False alarm","Just the neighbour. Back to work.")),t>5&&(vn.cur=null);else if(vn.cur==="peek"){Ot.door.rotation.y=Kn(Ot.door.rotation.y,t<6.2?-1.2:0,3,o),t>1.6&&!ce.root.visible&&(ce.root.visible=!0,ce.root.position.copy(Ot.ownerStart),ce.root.rotation.y=Math.PI,ce.setPose("suspicious"),se.door());let e=0;if(ce.root.visible){let n=Ot.doorPos.z-.45;t<4.8&&ce.root.position.z>n&&(ce.root.position.z=Math.max(n,ce.root.position.z-o*1.2),e=1),t>=4.8&&ce.root.position.z<Ot.ownerStart.z&&(ce.root.position.z+=o*1.3,e=1);let i=ze(Ft.position),s=t<4.8?Math.atan2(i.x-ce.root.position.x,i.z-ce.root.position.z):0;ce.root.rotation.y=Kn(ce.root.rotation.y,s,4,o),ce.update(o,e)}if(t>3.6&&!vn.scored){vn.scored=!0;let n=Qh();W.held&&W.held.kind!=="duvet"?(k.peekSus=(k.peekSus||0)+12,se.gasp(),zi("Caught red-pawed!",`They saw ${W.held.obj.name}. They'll remember that at 5.`,"panic"),k.score=Math.max(0,k.score-150),k.log.push({label:"Caught red-pawed",pts:-150})):W.sit>.5?(Hn(n.total<25?300:180,"Innocent face"),zi("Phew","They bought it, and they're off again. Forgot their phone.")):zi("Phew","They grabbed their phone and left again.")}t>7.2&&(ce.root.visible=!1,Ot.door.rotation.y=0,vn.cur=null,se.door())}}function em(){k.surprises=Uw(),vn.cur=null,St("title").classList.add("hide"),se.start();try{Jn.requestPointerLock()?.catch?.(()=>{})}catch{}zo("intro"),se.door(),zi(`${Ce.id==="usual"?"Your human":Xa()} just left.`,"Eight hours. Nobody watching. Three things on the to-do list."),$0(),St("ownerhint").textContent=Ce.id==="usual"?"":`${Xa()}: ${Ce.blurb.split(".")[0]}.`}var Gh=0;function zi(o,t,e=""){let n=St("banner");n.querySelector("h2").textContent=o,n.querySelector("p").textContent=t,n.className="show "+e,Gh=3.2}function nm(){if(St("help").classList.contains("show")){St("help").classList.remove("show");return}if(k.paused=!k.paused,St("pause").classList.toggle("show",k.paused),k.paused){St("p-where").textContent=Ot.mapName;let o=k.phase==="panic"?`${Math.max(0,Math.ceil(Lo-k.phaseT))} s until your human walks in`:k.phase==="chaos"?`${Math.max(0,Math.ceil(Zh-k.phaseT))} s of chaos left`:"",t=k.goals?k.goals.filter(e=>e.done).length:0;St("p-stats").innerHTML=`Score <b>${k.score.toLocaleString()}</b>`+(o?`<br>${o}`:"")+(k.goals?`<br>${t} of ${k.goals.length} to-dos done`:""),St("p-mute").textContent=se.muted?"Sound: off":"Sound: on"}if(k.paused)document.pointerLockElement&&document.exitPointerLock();else try{Jn.requestPointerLock()?.catch?.(()=>{})}catch{}}St("resume").onclick=()=>nm();St("p-quit").onclick=()=>location.reload();St("p-mute").onclick=()=>{se.setMuted(!se.muted),St("p-mute").textContent=se.muted?"Sound: off":"Sound: on"};var im=()=>St("help").classList.add("show");St("p-help").onclick=im;St("helpbtn").onclick=im;St("helpclose").onclick=()=>St("help").classList.remove("show");St("r-menu").onclick=()=>location.reload();{let o=t=>`<button class="map${t===Hh?" on":""}" data-map="${t}"><span class="th"></span><span class="nm">${Ys[t].name}</span><span class="bl">${Ys[t].blurb}</span></button>`;St("maps").innerHTML=Object.keys(Ys).map(o).join("");for(let t of document.querySelectorAll("[data-map]"))t.onclick=()=>{if(t.dataset.map===Hh)return;try{localStorage.setItem("had-map",t.dataset.map)}catch{}let e=new URL(location.href);e.searchParams.delete("map"),Sn&&e.searchParams.set("map",t.dataset.map),location.href=e.toString()};St("lede").textContent=`Your human just left for work. You have eight hours, a very long tongue and no supervision. Wreck the ${Ys[Hh].name.toLowerCase()} for points, then hide the evidence before 5:00 PM.`}document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&(k.phase==="chaos"||k.phase==="panic")&&k.paused});function sm(){return k.phase==="chaos"?9+k.phaseT/Zh*8:k.phase==="panic"||k.phase==="reveal"||k.phase==="results"?17:9}var om=null;function Hw(){zo("reveal"),document.pointerLockElement&&document.exitPointerLock(),Yh(!1),ve.mode="cine",ce.root.visible=!0,ce.root.position.copy(Ot.ownerStart),ce.root.rotation.y=Math.PI,se.door(),k.ev=Qh();let o=k.ev.total;k.rating=o<=18?"good":o<=50?"sus":"busted";for(let t of yn.list){if(t.removed)continue;let e=ze(t.body.position);if(t.startPos&&e.distanceTo(t.startPos)<.3)continue;let n=qa(e);n&&k.hiddenIn.add(n.name)}for(let t of yn.shards){let e=qa(ze(t.body.position));e&&k.hiddenIn.add(e.name)}ff(!0)}function Vw(){zo("results");let o=Q0(),t=Ce.mult[k.rating],e=Math.round(k.score*t)+k.bonus,n={good:"Good Boy",sus:"Suspicious",busted:"Busted"}[k.rating],i=Xa(),s={good:`${i} believes every word you didn't say.`,sus:`${i} is squinting at you. Hard.`,busted:`${i} saw everything. Everything.`}[k.rating];St("r-evh").textContent=`${i} noticed`,St("r-todo").innerHTML=df(!0),St("r-bonus").textContent="+"+k.bonus.toLocaleString(),St("r-title").textContent=n,St("r-line").textContent=s,St("r-chaos").textContent=k.score.toLocaleString(),St("r-mult").textContent="\xD7"+t,St("r-final").textContent=e.toLocaleString(),St("r-sus").textContent=Math.round(k.ev.total),St("r-before").src=om||"",St("r-after").src=o;let r=St("r-ev");r.innerHTML="";for(let h of k.ev.items.slice(0,6)){let u=document.createElement("li");u.textContent=h.label,r.appendChild(u)}if(!k.ev.items.length){let h=document.createElement("li");h.textContent="Nothing. Not a thing.",r.appendChild(h)}let a=[...k.log].sort((h,u)=>u.pts-h.pts).slice(0,4),l=St("r-best");l.innerHTML="";for(let h of a){let u=document.createElement("li");u.textContent=`${h.label} (+${h.pts})`,l.appendChild(u)}let c=Math.max(Pt.best,(()=>{try{return+localStorage.getItem("had-best")||0}catch{return 0}})());if(O0())try{e>c&&localStorage.setItem("had-best",String(e))}catch{}St("r-hi").textContent=mi?"Test mode":e>c?"New best!":`Best: ${c.toLocaleString()}`,mi?(St("r-unlock").textContent="",St("r-unlock").className="",St("r-prog").textContent="Test mode: this run was not banked, and your real progress is untouched."):Gw(e,c),St("results").className="show "+k.rating,se.sting(k.rating!=="busted")}function Gw(o,t){let e=c=>Js(c,Pt).map(h=>h.name),n=[...e(Ms),...e(bs),...e(Ks)],i=k.goals.filter(c=>c.done).length,s=Pt.day;Pt.day++,Pt.bank+=o,Pt.goalsDone+=i,Pt.best=Math.max(t,o),Pt.lastGoals=k.goals.map(c=>c.id),Pt.lastOwner=Ce.id,k.rating==="good"&&Pt.goodBoys++,O0()&&Kd(Pt);let r=[...e(Ms),...e(bs),...e(Ks)].filter(c=>!n.includes(c));k.unlockedNow=r,St("r-unlock").textContent=r.length?`Unlocked: ${r.join(", ")}!`:"",St("r-unlock").className=r.length?"show":"";let a=Jd(Pt),l=[`Day ${s} banked: +${o.toLocaleString()}, lifetime ${Pt.bank.toLocaleString()}.`];if(a.score&&l.push(`Next: ${a.score.name} at ${a.score.at.toLocaleString()}.`),a.perk){let c=a.perk.goals-Pt.goalsDone;l.push(`${c} more to-do${c===1?"":"s"} for the ${a.perk.name} trick.`)}St("r-prog").innerHTML=fi(l.join(" "))+(a.score?`<div class="bar"><i style="width:${Math.min(100,Pt.bank/a.score.at*100).toFixed(1)}%"></i></div>`:"")}St("again").onclick=()=>location.reload();function Ww(o,t,e){let n=k.phase==="chaos"||k.phase==="panic",i=0,s=0;n&&((Bn.KeyW||Bn.ArrowUp)&&(s+=1),(Bn.KeyS||Bn.ArrowDown)&&(s-=1),(Bn.KeyA||Bn.ArrowLeft)&&(i-=1),(Bn.KeyD||Bn.ArrowRight)&&(i+=1),e&&(i+=e.x,s-=e.y,be.camDX+=e.cx*14,be.camDY+=e.cy*9));let r=Math.hypot(i,s);r>1&&(i/=r,s/=r);let a=n&&(Bn.ShiftLeft||Bn.ShiftRight||e?.rt)&&r>.1;a&&k.stamina>0?k.stamina=Math.max(0,k.stamina-o/(Pt.breed==="husky"?6.5:3.5)):k.stamina=Math.min(1,k.stamina+o/5);let l=a&&k.stamina>.02;W.zoom=l;let c=te(-Math.sin(ve.yaw),0,-Math.cos(ve.yaw)),h=te(-c.z,0,c.x),u=c.multiplyScalar(s).add(h.multiplyScalar(i)),d=n&&(Bn.KeyC||e?.lb);W.sitTarget=d&&W.grounded&&r<.1?1:0;let f=l?6.8:2.9,p=Ft.velocity,x=te(p.x,0,p.z),m=Ot.floorTypeAt(Ft.position.x,Ft.position.z),g=Ft.position.y<.3;W.surface=m;let v=W.grounded?m==="rug"?16:m==="tile"?9:11:2.5;l&&g&&m!=="rug"&&(v*=.45),W.tumble>0&&(v=.6),W.sitTarget&&u.set(0,0,0);let M=u.clone().multiplyScalar(f),y=x.length();if(W.tumble<=0&&l&&g&&m!=="rug"&&y>4.6&&M.lengthSq()>1&&x.clone().normalize().dot(M.clone().normalize())<-.2&&(W.tumble=.95,se.thud(.7),k.shake=Math.min(1,k.shake+.3),Hn(120,"Wipeout!",ze(Ft.position).add(te(0,.8,0)))),x.lerp(M,1-Math.exp(-v*o)),p.x=x.x,p.z=x.z,M.lengthSq()>.01&&W.tumble<=0){let R=Math.atan2(M.x,M.z),L=l?7:9;W.yaw+=Qn(kh(W.yaw,R),-L*o,L*o)}else y>.6&&W.tumble<=0&&(W.yaw+=Qn(kh(W.yaw,Math.atan2(x.x,x.z)),-4*o,4*o));W.turnRate=kh(W.prevYaw,W.yaw)/Math.max(o,1e-4),W.prevYaw=W.yaw,Ft.quaternion.setFromEuler(0,W.yaw,0),ts.reset(),en.raycastClosest(new E(Ft.position.x,Ft.position.y+.05,Ft.position.z),new E(Ft.position.x,Ft.position.y-.27,Ft.position.z),{collisionFilterMask:_s|Do,skipBackfaces:!0},ts);let w=ts.hasHit&&p.y<1.5;if(!w)for(let R of[.24,-.24]){let L=Math.sin(W.yaw)*R,N=Math.cos(W.yaw)*R;ts.reset(),en.raycastClosest(new E(Ft.position.x+L,Ft.position.y+.05,Ft.position.z+N),new E(Ft.position.x+L,Ft.position.y-.27,Ft.position.z+N),{collisionFilterMask:_s,skipBackfaces:!0},ts),ts.hasHit&&p.y<1.5&&(w=!0)}if(!w&&W0()&&(w=!0),!W.grounded&&w&&(W.landV=Math.abs(W.lastVy),W.landV>3&&(se.thud(.5),k.shake=Math.min(1,k.shake+.12))),W.grounded=w,W.lastVy=p.y,be.jump&&w&&n&&W.tumble<=0&&(p.y=(l?4.6:4.3)*($s.has("spring")?1.15:1),W.grounded=!1,se.whoosh()),be.jump=!1,w&&p.y>0&&p.y<1.5&&!W.swipeT&&(p.y=Math.min(p.y,.5)),W.onFurniture=null,w&&Ft.position.y>.5){let R=Ft.position,L="furniture";for(let B of Ot.surfaces)if(R.x>B.x0-.25&&R.x<B.x1+.25&&R.z>B.z0-.25&&R.z<B.z1+.25&&Math.abs(R.y-.2-B.top)<.4){L=B.zone;break}W.onFurniture=L;let N={counter:[250,"Counter surfing!"],island:[250,"Up on the island!"],bed:[120,"The forbidden bed"],sofa:[60,"Sofa privileges"],table:[180,"Dancing on the table"],sideboard:[120,"Up on the sideboard"]}[L];N&&!k.firsts[L]&&(k.firsts[L]=1,Hn(N[0],N[1]))}let S=Ai.nearest(Ft.position.x,Ft.position.z,.3);if(S&&(S.kind==="soil"||S.kind==="water")&&Ft.position.y<.3&&(W.dirt=Math.min(1,W.dirt+o*(S.kind==="soil"?.5:.25)),Be.setDirt(W.dirt)),m==="rug"&&y>.5&&(W.dirt=Math.max(0,W.dirt-o*.08),Be.setDirt(W.dirt)),W.tumble>0&&(W.tumble-=o),W.swipeT>0&&(W.swipeT-=o),W.biteT>0&&(W.biteT-=o),W.scratchT>0&&(W.scratchT-=o),W.pendBite>0&&(W.pendBite-=o)<=0&&Nw(),W.pendScr>0&&(W.pendScr-=o)<=0&&Z0(),W.vel.set(p.x,p.y,p.z),!n){be.grab=be.bark=!1;return}let A=W.held?null:Y0();W.focus=A,be.grab&&(W.held?Yh(l):A?(j0(A),W.biteT=.42,se.snap()):W.biteT<=.1&&Iw()),be.grab=!1;let P=Bn.KeyQ||e?.rb;if(be.scratch&&W.scratchT<=.12&&W.tumble<=0&&Pw(),be.scratch=!1,W.scrHold=P?W.scrHold+o:0,be.bark){se.bark(),Be.bark();for(let R of yn.list){if(R.removed||R.held||R.body.type===qt.KINEMATIC)continue;let L=R.body.position.distanceTo(Ft.position);L<2.2&&R.body.mass<1.5&&(R.body.wakeUp(),R.body.velocity.y+=.6*(1-L/2.2),R.body.angularVelocity.x+=(rt()-.5)*3)}k.barkCd<=0&&(Hn(Pt.breed==="choc"?30:15,"Woke the neighbours"),k.barkCd=6,k.stats.barks++),W.held&&Yh(!1)}be.bark=!1,k.barkCd-=o;let _=Bn.KeyE||e?.y_;if(W.action=null,P&&W.scrHold>.32&&!W.held&&W.tumble<=0){let R=ze(Ft.position),L=ze(Ot.plant.body.position);W.action="dig",W.digT+=o;let N=Math.floor(W.digT*5)!==Math.floor((W.digT-o)*5);if(L.distanceTo(R.clone().setY(L.y))<.9){if(N){se.dig();let B=Be.mouthWorld(te());B.y=Math.max(.05,B.y),Cn.spawn("chunk",B,6,{color:[.2,.14,.09],size:.02,life:8,speed:1.6,vel:te(-Math.sin(W.yaw)*1.5,1,-Math.cos(W.yaw)*1.5)}),Ai.add("soil",R.x-Math.sin(W.yaw)*.5+(rt()-.5)*.4,0,R.z-Math.cos(W.yaw)*.5+(rt()-.5)*.4,.25+rt()*.2,2.5),W.dirt=Math.min(1,W.dirt+.04),Be.setDirt(W.dirt)}Math.floor(W.digT)!==Math.floor(W.digT-o)&&W.digT<6.5&&Hn(110,"Digging to China")}else if(N){se.dig();let B=W.onFurniture,F=Be.mouthWorld(te());F.y=Math.max(.05,R.y-.15),B==="sofa"||B==="bed"?(Cn.spawn("feather",F,4,{color:[1,1,.98],size:.02,life:1e9,speed:1.4,up:1}),W.firstsScr[B]=(W.firstsScr[B]||0)+1,W.firstsScr[B]===8&&Hn(160,B==="sofa"?"Shredded the sofa":"Dug a nest in the bed")):Cn.spawn("dust",F,3,{color:[.85,.8,.72],size:.04,life:.8,speed:.6,up:.4})}}else if(_&&W.tumble<=0){let R=ze(Ft.position);if(W.held&&W.held.kind!=="duvet"&&W.held.obj.chewable&&!W.held.obj.chewed){if(W.action="chew",W.chewT+=o,Math.floor(W.chewT*7)!==Math.floor((W.chewT-o)*7)&&se.chew(),W.chewT>(Pt.breed==="lab"?1.1:2.2)){let L=W.held.obj;if(L.chewed=!0,L.mesh.children.forEach(N=>{N.material&&(N.material=N.material.clone(),N.material.color.multiplyScalar(.7))}),L.mesh.scale.set(1.08,.7,.92),Hn(L.chewable,{cushion:"Cushion explosion!",sandwich:"Ate the sandwich!",mail:"Shredded the mail!"}[L.kind]||`Chewed ${L.name}`),L.kind==="sandwich"&&L.mesh.scale.set(.55,.45,.4),L.chewFx==="paper"){se.rip();let N=Be.mouthWorld(te());Cn.spawn("chunk",N,40,{color:[.95,.93,.88],size:.03,life:1e9,speed:2.2,up:1.2});for(let B=0;B<4;B++)Ai.add("trash",N.x+(rt()-.5)*.9,0,N.z+(rt()-.5)*.9,.14+rt()*.1,1.2)}else L.chewFx==="feathers"?(se.rip(),Cn.spawn("feather",Be.mouthWorld(te()),70,{color:[1,1,.98],size:.025,life:1e9,speed:2.5,up:1.4,spread:.2})):Cn.spawn("chunk",Be.mouthWorld(te()),12,{color:[.6,.5,.4],size:.015,life:1e9,speed:1.2});W.chewT=0}}else{let L=Be.mouthWorld(te()),N=$s.has("tongue"),B=Ai.clean(L.x+Math.sin(W.yaw)*.1,L.z+Math.cos(W.yaw)*.1,N?.5:.35,o*(N?1.2:.6)),F=Er.eatNear(L.x,L.z,N?.45:.3),D=0;for(let K=Cn.p.length-1;K>=0;K--){let V=Cn.p[K];V.landed&&(V.pos.x-L.x)**2+(V.pos.z-L.z)**2<.12&&(Cn.p.splice(K,1),D++)}W.action="lick",(B||F||D)&&rt()<.2&&se.lick()}}else W.digT=Math.max(0,W.digT-o*.2)}function qw(o){if(!W.held)return;if(W.held.kind==="duvet"){let a=Be.mouthWorld(te());Ot.duvet.grabPos=a,Ft.velocity.x*=.97,Ft.velocity.z*=.97;return}let t=W.held.obj,e=Be.mouthSocket;e.updateMatrixWorld(!0);let n=e.getWorldQuaternion(new hn),i=e.getWorldPosition(te());t.mesh.quaternion.copy(n),t.kind==="tp"&&t.mesh.quaternion.multiply(new hn().setFromEuler(new un(0,Math.PI/2,0)));let r=new yi().setFromObject(t.mesh).getCenter(te()).sub(t.mesh.position);if(t.mesh.position.copy(i).sub(r),W.action==="chew"&&t.mesh.position.add(te((rt()-.5)*.02,(rt()-.5)*.02,0)),t.isShard?t.body.position.set(t.mesh.position.x,t.mesh.position.y,t.mesh.position.z):yn.bodyFromMesh(t),t.kind==="tp"){let a=Jh(i.x,i.z,Ft.position.y),l=Er.add(te(i.x-Math.sin(W.yaw)*.3,0,i.z-Math.cos(W.yaw)*.3),a);if(l){rt()<.3&&se.paper(),k.tpMeters+=l;let c=Math.max(.025,.055-Er.length*8e-4);t.roll.scale.set(c/.055,1,c/.055),k.tpMeters>=k.tpNext&&(Hn(Math.round(k.tpNext===5?250:150),k.tpNext===5?"Toilet paper river!":`${Math.round(k.tpNext)} m of toilet paper`),k.tpNext+=5)}}}function Xw(){St("score").textContent=k.score.toLocaleString();let o=St("combo");k.combo>1&&k.comboT>0?(o.textContent=`Combo \xD7${Math.min(1+(k.combo-1)*.5,5).toFixed(1)}`,o.style.opacity=String(Qn(k.comboT,0,1))):o.style.opacity="0";let t=sm(),e=Math.floor(t),n=Math.floor((t-e)*60/5)*5,i=`${(e+11)%12+1}:${String(n).padStart(2,"0")} ${e>=12?"PM":"AM"}`;St("clock").textContent=k.phase==="panic"?`0:${String(Math.max(0,Math.ceil(Lo-k.phaseT))).padStart(2,"0")}`:i,St("clocklab").textContent=k.phase==="panic"?"until your human walks in":k.phase==="chaos"?"home at 5:00 PM":"",St("stam").style.width=(k.stamina*100).toFixed(0)+"%",St("stamwrap").style.opacity=k.stamina<.99?"1":"0.35";let s="";if(k.phase==="chaos"||k.phase==="panic"){if(W.held){let r=W.held.kind==="duvet"?null:W.held.obj;s="<kbd>Click</kbd> drop"+(r?.chewable&&!r.chewed?" &nbsp; <kbd>E</kbd> hold to chew it":"")+(W.zoom?"":" &nbsp; <kbd>Shift</kbd>+<kbd>Click</kbd> throw");let a=qa(W.held.kind==="duvet"?te(0,9,0):W.held.obj.mesh.position);a&&(s+=` &nbsp; <span class="ok">Hidden ${a.name}</span>`)}else if(W.focus)s=`<kbd>Click</kbd> bite ${W.focus.kind==="duvet"?"the duvet":W.focus.kind==="shard"?"a broken piece":W.focus.obj.name}`;else{let r=ze(Ot.plant.body.position),a=ze(Ft.position);r.distanceTo(a.setY(r.y))<.9?s="<kbd>Q</kbd> hold to dig in the pot":W.onFurniture==="sofa"||W.onFurniture==="bed"?s=`<kbd>Q</kbd> hold to scratch up the ${W.onFurniture}`:Ai.nearest(Ft.position.x,Ft.position.z,.6)||Er.pts.length?s="<kbd>E</kbd> hold to lick it clean":s="<kbd>Click</kbd> bite &nbsp; <kbd>Q</kbd> paw scratch &nbsp; <kbd>Right click</kbd> bark"}k.phase==="panic"&&(s+=" &nbsp; <kbd>C</kbd> sit innocently")}if(St("prompt").innerHTML=s,k.phase==="panic"){let r=Qh();St("evcount").textContent=`Suspicion ${Math.round(r.total)}`,St("evcount").className=r.total<=18?"good":r.total<=50?"sus":"bad"}}var rm=[];for(let o of Ot.hideZones){let t=new Ie(o.x1-o.x0+.1,o.z1-o.z0+.1);t.rotateX(-Math.PI/2);let e=new $(t,new Ln({color:8380576,transparent:!0,opacity:0,depthWrite:!1}));e.position.set((o.x0+o.x1)/2,.012,(o.z0+o.z1)/2),ln.add(e),rm.push(e)}var tf=0,ef=0,Ya=pi==="high"?0:pi==="medium"?1:2,nf=0;function pf(o){Ya=o,Fo.enabled=o===0,Vn.setPixelRatio(Math.min(devicePixelRatio,o===0?1.5:o===1?1:.75));{let t=o===0?4096:o===1?2048:1024;Ot.sun.shadow.mapSize.set(t,t)}Ot.sun.shadow.map&&(Ot.sun.shadow.map.dispose(),Ot.sun.shadow.map=null),Be.setQuality(o===2?.5:1),k0.enabled=o<2,lf.enabled=o<2,mf()}function Yw(o){Sn||(tf+=o,ef++,nf+=o,nf>2.5&&(ef/tf<42&&Ya<2&&k.phase!=="title"&&pf(Ya+1),tf=0,ef=0,nf=0))}function mf(){let o=innerWidth,t=innerHeight;Vn.setSize(o,t,!1),Fi.setPixelRatio(Vn.getPixelRatio()),Fi.setSize(o,t),tn.aspect=o/t,tn.updateProjectionMatrix()}addEventListener("resize",mf);mf();pf(Ya);var jw=new go,Oh=0,Wh=1/60,U0=0;uf(9.5);function am(){if(requestAnimationFrame(am),Sn&&window.__manual)return;let o=Math.min(jw.getDelta(),.05);if(Sn&&window.__fixedDt&&(o=window.__fixedDt),k.paused){Fi.render();return}lm(o)}function lm(o){Yw(o),k.slowT>0?(k.slowT-=o,k.timeScale=Kn(k.timeScale,k.slowScale,12,o)):k.timeScale=Kn(k.timeScale,1,5,o);let t=o*k.timeScale;k.hitStop>0&&(k.hitStop-=o,t*=.05),k.t+=t,k.phaseT+=t,k.comboT>0&&(k.comboT-=o);let e=af();if(k.phase==="title"){U0+=o,ve.mode="orbit";let a=U0*.08+2.4,l=Ot.titleLook;tn.position.set(Qn(l[0]-.2+Math.sin(a)*3.4,-6.6,6.6),1.6,Qn(l[1]-.1+Math.cos(a)*3,-4.6,4.6)),tn.lookAt(l[0],.45,l[1])}else k.phase==="intro"?(ve.mode="follow",k.phaseT>2.5&&(zo("chaos"),om=Q0(),zi("Chaos time","Wreck it for points. Chain mess together for combos."))):k.phase==="chaos"?(uf(sm()),kw(t),!vn.cur&&(k.phaseT>Zh||Sn&&window.__skipChaos)&&(zo("panic"),se.keys(),zi("Keys in the door!",`${Ce.id==="usual"?"Your human":Xa()} is home in ${Lo} seconds. Hide the evidence under furniture or in your bed, lick up the mess, then sit (C).`,"panic"))):k.phase==="panic"?(Ti.uniforms.panic.value=.35+Math.sin(k.t*6)*.15,Math.floor(k.phaseT)!==Math.floor(k.phaseT-t)&&se.tick(Lo-k.phaseT<10),Lo-k.phaseT<3&&!k.keys2&&(k.keys2=1,se.keys()),k.phaseT>Lo&&Hw()):k.phase==="reveal"&&(Ti.uniforms.panic.value=Kn(Ti.uniforms.panic.value,0,3,o),Zw(o));for(let[a,l]of rm.entries())l.material.opacity=Kn(l.material.opacity,k.phase==="panic"?.18+Math.sin(k.t*4+a)*.06:0,4,o);Ww(t,o,e),Sw(t),Ot.fx?.(k.t),W.sit=Kn(W.sit,W.sitTarget||((k.phase==="reveal"||k.phase==="results")&&(k.rating==="good"||W.sitAtReveal)?1:0),6,t),k.phase==="reveal"&&k.phaseT<.1&&(W.sitAtReveal=W.sit>.6),Oh+=t;let n=0;for(;Oh>=Wh&&n<4;)en.step(Wh),Oh-=Wh,n++;n===4&&(Oh=0),Bw(),yn.update(t),Cw(),(k.phase==="chaos"||k.phase==="panic")&&ff(!1),Vh>0&&(Vh-=o,Vh<=0&&(St("toast").className="")),qw(t),Ot.duvet.dogSpheres=[{x:Ft.position.x+Math.sin(W.yaw)*.2,y:Ft.position.y+.15,z:Ft.position.z+Math.cos(W.yaw)*.2,r:.32},{x:Ft.position.x-Math.sin(W.yaw)*.25,y:Ft.position.y+.12,z:Ft.position.z-Math.cos(W.yaw)*.25,r:.3}],Ot.duvet.update(t,W.held?.kind==="duvet"?Ot.duvet.grabPos:null),(k.phase==="intro"||k.phase==="title")&&(k.duvBase=Math.max(k.duvBase||0,Ot.duvet.offBedFraction())),!k.duvetScored&&tm()>.45&&(k.duvetScored=!0,Hn(500,"Stole the duvet!",Ot.duvet.p[100].clone())),Cn.update(t);let i=ze(Ft.position);i.y-=.2;let s=Math.hypot(W.vel.x,W.vel.z),r=null;W.focus&&W.focus.kind!=="duvet"?r=ze(W.focus.obj.body.position):(k.phase==="reveal"||k.phase==="results")&&(r=ce.root.position.clone().add(te(0,1.6,0))),Be.update(t,{pos:i,yaw:W.yaw,vel:W.vel,speed:s,grounded:W.grounded,vy:W.vel.y,landV:W.landV,sit:W.sit>.5?1:W.sit,groundFn:Jh,turnRate:W.turnRate,tumble:W.tumble>0?1:0,lookAt:r,holding:!!W.held,chew:W.action==="chew",dig:W.action==="dig",lick:W.action==="lick",biteT:W.biteT,scratchT:W.scratchT,scratchSide:W.scratchSide,wag:k.combo>2?1.1:k.phase==="panic"?.15:void 0,accelF:0});for(let a of Be.mats)a.userData.uniforms.windT.value=k.t;ve.mode==="follow"?Ew(t,o):k.shake>0&&(k.shake=Math.max(0,k.shake-o)),Ti.uniforms.time.value=k.t%100,Ti.uniforms.sat.value=Kn(Ti.uniforms.sat.value,k.timeScale<.6?.75:1,6,o),k.phase!=="panic"&&k.phase!=="reveal"&&(Ti.uniforms.panic.value=Kn(Ti.uniforms.panic.value,0,3,o)),Sn&&window.__noRender||Fi.render(o),Tw(o),Gh>0&&(Gh-=o,Gh<=0&&(St("banner").className="")),Xw()}function Zw(o){let t=k.phaseT,e=ze(Ft.position);Ot.door.rotation.y=Kn(Ot.door.rotation.y,-1.7,3,o);let n=0;t>.6&&ce.root.position.z>Ot.doorPos.z-.7&&(ce.root.position.z-=o*1.1,n=1);let i=Math.atan2(e.x-ce.root.position.x,e.z-ce.root.position.z);t>2.4&&(ce.root.rotation.y=Kn(ce.root.rotation.y,i,4,o)),t>2.6&&!k.dt1&&(k.dt1=1,ce.setPose("doubletake"),se.gasp()),t>4.4&&!k.dt2&&(k.dt2=1,ce.setPose(k.rating==="good"?"goodboy":k.rating==="sus"?"suspicious":"busted")),ce.update(o,n);let s=ce.root.position.clone().add(te(0,1.62,0));if(t<2.4)tn.position.lerp(te(Ot.doorPos.x+(Ot.doorPos.x>0?-1.45:1.45),1.3,2.2),1-Math.exp(-3*o)),tn.lookAt(ce.root.position.clone().add(te(0,1.2,0)));else if(t<4.4){let r=te(Math.sin(ce.root.rotation.y),0,Math.cos(ce.root.rotation.y)),a=s.clone().addScaledVector(r,1.1).add(te(.25,-.05,0));tn.position.lerp(a,1-Math.exp(-6*o)),tn.lookAt(s.clone().add(te(0,-.05,0)))}else{let r=te(-Math.sin(ce.root.rotation.y),0,-Math.cos(ce.root.rotation.y)),a=s.clone().addScaledVector(r,.7).add(te(.35,.1,0));tn.position.lerp(a,1-Math.exp(-4*o)),tn.lookAt(e.clone().add(te(0,.45,0)))}t>7.2&&Vw()}St("play").onclick=()=>em();for(let o of document.querySelectorAll("[data-q]"))o.onclick=()=>{pi=o.dataset.q;try{localStorage.setItem("had-quality",pi)}catch{}for(let t of document.querySelectorAll("[data-q]"))t.classList.toggle("on",t===o);pf(pi==="high"?0:pi==="medium"?1:2)},o.classList.toggle("on",o.dataset.q===pi);try{let o=+localStorage.getItem("had-best")||0;o&&(St("besttitle").textContent=`Your best: ${o.toLocaleString()}`)}catch{}function ws(){document.body.classList.toggle("practice",mi),St("practice").textContent=mi?"Leave test mode":"Test mode",St("d-day").textContent=mi?"Test mode":`Day ${Pt.day}`,St("d-who").innerHTML=`Coming home at 5 PM: <b>${fi(Ce.name)}</b>. ${fi(Ce.blurb)}`,St("d-todo").innerHTML=df();let o=Js(Ms,Pt),t=Js(bs,Pt),e=Js(Ks,Pt);St("d-breeds").innerHTML=Ms.map(i=>`<button data-breed="${i.id}" class="${i.id===Pt.breed?"on":""}" ${o.includes(i)?"":"disabled"}>${fi(i.name)}${o.includes(i)?"":` \xB7 ${i.at.toLocaleString()}`}</button>`).join(""),St("d-breedsub").textContent=(Ms.find(i=>i.id===Pt.breed)||Ms[0]).perk,St("d-collars").innerHTML=bs.map(i=>`<button data-collar="${i.id}" class="${i.id===Pt.collar?"on":""}" ${t.includes(i)?"":"disabled"}><span class="sw" style="background:#${i.color.toString(16).padStart(6,"0")}"></span>${t.includes(i)?fi(i.name.replace(" collar","")):i.at.toLocaleString()}</button>`).join(""),St("d-perks").innerHTML=Ks.map(i=>`<button data-perk="${i.id}" class="${$s.has(i.id)?"on":""}" ${e.includes(i)?"":"disabled"} title="${fi(i.text)}">${fi(i.name)}${e.includes(i)?"":` \xB7 ${i.goals} to-dos`}</button>`).join(""),St("d-perksub").textContent=e.length?Ks.filter(i=>$s.has(i.id)).map(i=>i.text).join(" ")||"Tap a trick to switch it on.":"Finish to-dos to learn tricks.";let n=Jd(Pt);St("d-bank").textContent=`${Pt.bank.toLocaleString()}${Pt.goalsDone?` \xB7 ${Pt.goalsDone} to-dos done`:""}`,St("d-bar").style.width=n.score?Math.min(100,Pt.bank/n.score.at*100).toFixed(1)+"%":"100%",mi&&Kw(),St("d-next").textContent=n.score?`Next unlock: ${n.score.name} at ${n.score.at.toLocaleString()}`:"Everything unlocked.";for(let i of document.querySelectorAll("[data-breed]"))i.onclick=()=>{Pt.breed!==i.dataset.breed&&(Pt.breed=i.dataset.breed,sf(),Xh(),ws())};for(let i of document.querySelectorAll("[data-collar]"))i.onclick=()=>{Pt.collar!==i.dataset.collar&&(Pt.collar=i.dataset.collar,sf(),Xh(),ws())};for(let i of document.querySelectorAll("[data-perk]"))i.onclick=()=>{let s=i.dataset.perk;Pt.perksOff=Pt.perksOff.includes(s)?Pt.perksOff.filter(r=>r!==s):[...Pt.perksOff,s],$s=Uh(Pt),sf(),ws()}}function sf(){if(mi){Ga();return}if(Sn&&!Pn.has("save"))return;let o=Zd();o.breed=Pt.breed,o.collar=Pt.collar,o.perksOff=Pt.perksOff,Kd(o)}function jh(o){let t=_r.find(e=>e.id===o);!t||t===Ce||(Ce=t,ln.remove(ce.root),ce=new Ha(ln,Ce.look))}function ja(o){k.goals=o.map(t=>Va.find(e=>e.id===t)).filter(Boolean).map(t=>({...t,done:!1}))}function Ga(){qh.set({owner:Ce.id,goals:k.goals.map(o=>o.id),breed:Pt.breed,collar:Pt.collar,perksOff:Pt.perksOff})}function gf(o,t){if(o===mi)return;mi=o;let e=Pt.breed,n=Pt.collar;o?(Object.assign(Pt,{bank:1e6,goalsDone:999}),t&&(Pt.breed=t.breed||Pt.breed,Pt.collar=t.collar||Pt.collar,Pt.perksOff=t.perksOff||[],jh(t.owner),t.goals?.length&&ja(t.goals)),Ga()):(Object.assign(Pt,{...z0,perksOff:[...z0.perksOff]}),jh(to.owner.id),ja(to.goals.map(i=>i.id)),qh.set(null)),$s=Uh(Pt),(Pt.breed!==e||Pt.collar!==n)&&Xh(),ws()}function Kw(){St("d-who").innerHTML=`Everything is unlocked and nothing here is saved. Coming home: <b>${fi(Ce.name)}</b>. ${fi(Ce.blurb)}`,St("d-owners").innerHTML=_r.map(t=>`<button data-owner="${t.id}" class="${t===Ce?"on":""}">${{usual:"Usual human",neat:"Neat freak",dad:"Tired dad",teen:"Teenager"}[t.id]||fi(t.name)}</button>`).join("");let o=t=>Va.map(e=>`<option value="${e.id}" ${e.id===t?"selected":""}>${fi(e.text)}</option>`).join("");St("d-goalpick").innerHTML=k.goals.map((t,e)=>`<select data-slot="${e}">${o(t.id)}</select>`).join("")+'<button id="d-reroll">Reroll the to-dos</button>';for(let t of document.querySelectorAll("[data-owner]"))t.onclick=()=>{jh(t.dataset.owner),Ga(),ws()};for(let t of document.querySelectorAll("[data-slot]"))t.onchange=()=>{let e=k.goals.map(n=>n.id);e[+t.dataset.slot]=t.value,ja(e),Ga(),ws()};St("d-reroll").onclick=()=>{ja(Qd({...Pt,day:2,lastGoals:k.goals.map(t=>t.id)}).goals.map(t=>t.id)),Ga(),ws()}}St("practice").onclick=()=>gf(!mi);qh.get()&&gf(!0,qh.get());ws();St("loading").remove();for(let o=0;o<30;o++)en.step(Wh);for(let o of yn.list)yn.sync(o),o.body.type===qt.DYNAMIC&&o.body.sleep();requestAnimationFrame(am);window.__game={robot:cf,prog:Pt,get OWN(){return Ce},get practice(){return mi},setPractice:gf,setOwner:jh,setGoals:ja,today:to,checkGoals:ff,rebuildDog:Xh,renderDayCard:ws,render:()=>Fi.render(.016),finish:Ti,overview:Qs,renderer:Vn,get owner(){return ce},audio:se,particles:Cn,groundAt:Jh,findGrabTarget:Y0,grab:j0,drop:Yh,swipe:Z0,S:k,D:W,get dog(){return Be},dogBody:Ft,props:yn,keys:Bn,input:be,startGame:em,C:ve,W:Ot,tick:lm,evidence:Qh,setPhase:zo,decals:Ai,ribbon:Er,camera:tn,scene:ln,setTimeOfDay:uf};
/*! Bundled license information:

three180/build/three.core.js:
three180/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
