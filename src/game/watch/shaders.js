import { OPTICS } from '../sceneOptics.js';

// Materials come from mesh.surface. The same geometry is reused across
// colour, the one-sided planar mirror and the dynamic sun depth pass.
export const watchVertex=`
precision highp float;
attribute vec3 aPoint;
attribute vec3 aNormal;
attribute vec4 aData;
attribute vec3 aOrigin;
attribute vec2 aBasis;
uniform mat4 uMatrix;
uniform vec3 uSun;
uniform float uClock;
uniform float uWind;
uniform float uDepth;
uniform float uSpan;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec4 vData;
void main(){
  vec3 p=aOrigin+vec3(dot(aPoint.xz,aBasis),aPoint.y*length(aBasis),
    dot(aPoint.zx,aBasis*vec2(1.,-1.)));
  if(aData.w<0.){
    float bend=(-aData.w-1.)*uWind;
    p.xz+=bend*vec2(.127*sin(uClock*1.6+p.z*.42),.074*cos(uClock*1.34+p.x*.72));
  }
  vNormal=normalize(vec3(dot(aNormal.xz,aBasis),aNormal.y*length(aBasis),
    dot(aNormal.zx,aBasis*vec2(1.,-1.))));
  vData=aData;
  vWorld=p;
  if(uDepth>.5){
    vec2 uv=(p.xz-uSun.xz*p.y/uSun.y)*(2./uSpan);
    gl_Position=vec4(uv,-p.y/32.,1.);
  }else gl_Position=uMatrix*vec4(p,1.);
}`;

export const watchDepth=`
precision highp float;
varying vec3 vWorld;
void main(){
  float y=clamp((vWorld.y+12.)/48.,0.,1.);
  float a=floor(y*255.)/255.;
  gl_FragColor=vec4(a,fract(y*255.),0.,1.);
}`;

export const watchSkyVertex=`
attribute vec2 aPoint;
varying vec2 vScreen;
void main(){
  gl_Position=vec4(aPoint,0.,1.);
  vScreen=aPoint;
}`;

const sunFilm=`
uniform vec3 uSun;
uniform vec3 uHaze;
uniform vec3 uSky;
uniform vec3 uLight;
uniform float uNight;
uniform float uGrade;
vec3 film(vec3 hdr){
  vec3 x=max(vec3(0.),hdr);
  // ACES approximation on a linear signal, with a conservative blend so
  // night-time registration lamps stay legible on a small display.
  vec3 c=x*x*.96;
  vec3 aces=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
  return mix(x,sqrt(clamp(aces,0.,1.)),uGrade*.48);
}`;

export const watchSkyFragment=`
precision highp float;
varying vec2 vScreen;
uniform sampler2D uBackdrop;
uniform vec3 uForward;
uniform vec3 uUp;
uniform vec3 uRight;
uniform float uAir;
${sunFilm}
void main(){
  vec3 ray=normalize(uForward+vScreen.x*uRight+vScreen.y*uUp);
  vec3 rgb=mix(uHaze,uSky,clamp(.06+ray.y*1.73,0.,1.));
  float facing=max(0.,dot(ray,uSun));
  float halo=pow(facing,22.)*.28+pow(facing,380.)*.59;
  float sunDisc=smoothstep(.99828,.99897,facing);
  vec3 sunColor=mix(vec3(1.,.817,.57),vec3(.46,.61,.89),uNight);
  rgb+=sunColor*(sunDisc+halo*uAir);
  float u=atan(ray.x,-ray.z)*.159154943+.5;
  float y=.99-ray.y*1.654;
  vec4 roof=texture2D(uBackdrop,vec2(fract(u),clamp(y,.001,.999)));
  roof.rgb*=mix(vec3(1.),vec3(.47,.52,.79),uNight);
  rgb=mix(rgb,roof.rgb,.88*roof.a*step(.0,y)*step(y,1.));
  gl_FragColor=vec4(film(rgb),1.);
}`;

export const watchFragment=`
precision highp float;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec4 vData;
uniform sampler2D uFront;
uniform sampler2D uField;
uniform sampler2D uShadow;
uniform sampler2D uSea;
uniform vec3 uEye;
uniform vec3 uAmber;
uniform vec3 uMint;
uniform vec2 uSize;
uniform float uMirror;
uniform float uPlane;
uniform float uSpan;
uniform float uPixel;
uniform float uPost;
uniform float uRain;
${sunFilm}
${OPTICS}

float block(vec2 uv,float h){
  vec2 q=texture2D(uShadow,uv).rg;
  return step(h,dot(q,vec2(1.,1./255.))*48.-12.);
}
// Sample the plane, not a constant height. Moving the sample by one
// texel along projected XZ changes its height by the receiver slope.
// A quadratic B-spline keeps the nine depth reads continuous at a seam.
vec3 weights(float t){
  return vec3(.5*(.5-t)*(.5-t),.75-t*t,.5*(.5+t)*(.5+t));
}
float visibility(vec3 p,vec3 normal){
  float cosine=dot(normal,uSun);
  if(cosine<=.025)return 1.;
  vec2 uv=.5+(p.xz-uSun.xz*p.y/uSun.y)/uSpan;
  if(max(abs(uv.x-.5),abs(uv.y-.5))>.5-1.5*uPixel)return 1.;
  vec2 pixel=uv/uPixel;
  vec2 mid=floor(pixel)+.5;
  vec2 f=pixel-mid;
  vec3 u=weights(f.x),v=weights(f.y);
  vec2 centre=mid*uPixel;
  vec2 gradient=-normal.xz*(uSpan*uPixel*uSun.y/cosine);
  float h=p.y+max(.0022,.373*uSpan*uPixel)-dot(gradient,f);
  vec2 e=vec2(uPixel,0.);
  float occlusion=0.;
  for(int j=-1;j<=1;j++){
    float q=float(j),height=h+q*gradient.y;
    vec2 sampleAt=centre+e.yx*q;
    float row=block(sampleAt-e.xy,height-gradient.x)*u.x
      +block(sampleAt,height)*u.y+block(sampleAt+e.xy,height+gradient.x)*u.z;
    occlusion+=row*v[j+1];
  }
  return 1.-occlusion*.46*smoothstep(.025,.219,cosine);
}

void main(){
  float kind=floor(vData.w+.5);
  bool glazing=kind==2.;
  bool floorStone=kind==3.||kind==4.;
  bool water=kind==7.;
  if(uMirror<-.5&&(water||vWorld.y<uPlane))discard;
  vec3 n=normalize(vNormal);
  vec3 delta=uEye-vWorld;
  float dist=length(delta);
  vec3 eye=delta/max(.0001,dist);
  vec2 coords=vWorld.xz;
  vec4 field=texture2D(uField,.5+coords/uSpan);
  vec3 albedo=vData.rgb;
  float emission=0.,ao=1.,spec=0.,scatter=0.,coat=0.,rough=.5;
  float relief=uEffects.x;
  vec4 grain=texture2D(uDetail,coords*.31);
  if(glazing){
    vec2 uv=vData.xy;
    albedo=texture2D(uFront,uv).rgb*vData.z;
    vec4 maps=texture2D(uFront,uv+vec2(0.,.5));
    emission=maps.a*(.22+uNight*.9);
    vec3 tangent=normalize(vec3(n.z+.00001,0.,-n.x));
    n=normalize(n+relief*.71*((maps.x-.5)*tangent+vec3(0.,.5-maps.y,0.)));
    ao*=mix(1.,maps.z,relief*.73);
    spec=relief*(.068+.165*maps.a);
  }else if(floorStone||kind==8.){
    bool wall=kind==8.;
    vec2 q=wall?vec2(coords.x+coords.y,vWorld.y):coords;
    vec2 tile=q*(kind==4.?vec2(.38,3.5):vec2(.844,wall?1.53:1.5));
    tile.x+=mod(floor(tile.y),2.)*.5;
    vec2 f=fract(tile+.5)-.5;
    float seam=min(abs(f.x),abs(f.y));
    float stone=fract(dot(floor(tile),vec2(.618,.733)));
    float fade=1.-smoothstep(5.,30.,dist);
    float joint=1.-smoothstep(.012,.036+dist*.0009,seam);
    float edge=1.-smoothstep(.036,.073+dist*.0009,seam);
    albedo*=1.+(.071*edge-.338*joint+(stone-.5)*.11)*fade;
    if(wall)grain=texture2D(uDetail,q*.29);
    if(relief>.5){
      vec2 bevel=abs(f.x)<abs(f.y)?vec2(sign(f.x),0.):vec2(0.,sign(f.y));
      vec2 warp=(grain.xy-.5)*.28-bevel*.18*edge*fade;
      n=normalize(n+(wall?vec3(warp.x*n.z,warp.y,-warp.x*n.x):vec3(warp.x,0.,warp.y)));
      albedo*=.93+grain.a*.152;
      ao*=.655+.345*grain.b;
    }
    spec=relief*(.036+uRain*.26);
  }else if(kind==5.)emission=.964;
  else if(kind==6.||kind==1.){
    bool metal=kind==6.;
    spec=metal?.341*relief:0.;
    coat=relief*(1.-smoothstep(5.,20.,dist))*(metal?1.:uSpan<64.?.26:0.);
    if(coat>.0){
      // Project onto the major surface. The data texture contains a
      // tangent normal in RG, cavity in B and a height signal in A.
      vec3 axis=abs(n.y)>.73?vec3(0.,0.,1.):vec3(0.,1.,0.);
      vec3 across=normalize(cross(axis,n)),along=cross(n,across);
      vec2 uv=vec2(dot(vWorld,across),dot(vWorld,along));
      vec4 brush=texture2D(uDetail,uv*(metal?vec2(1.59,7.36):vec2(.83)));
      rough=clamp(.24+(brush.a-.5)*.329,.115,.47);
      vec2 scratch=(brush.xy-.5)*vec2(.059,.121)*coat;
      n=normalize(n+scratch.x*across+scratch.y*along);
      ao*=1.-coat*.185*(1.-brush.b);
      albedo*=1.+coat*((brush.a-.5)*.092-.093);
      spec+=coat*.157;
    }
  }
  else if(kind>=10.){
    float slot=kind>=20.?kind-20.:kind-10.;
    float activeSlot=1.-step(.25,abs(slot-uPost));
    float completed=step(slot+.5,uPost);
    albedo=mix(mix(vec3(.452,.633,.848),vec3(1.,.794,.298),activeSlot),vec3(.258,1.,.76),completed);
    emission=.22+.774*activeSlot+.648*completed;
  }else if(kind<0.){
    // A back-lit thin frond lets a small fraction of the incident light
    // through its opposite face. Rigid ironwork never takes this branch.
    scatter=relief*max(0.,dot(-n,uSun))*.205;
  }
  float direct=max(0.,dot(n,uSun));
  float sun=1.;
  if(relief>.5&&dist<89.&&!water){
    if(uPixel>0.)sun=visibility(vWorld,normalize(vNormal));
    if(vWorld.y<=field.a*31.875-7.81)ao*=max(.42,field.r);
  }
  if(water){
    vec2 waves=texture2D(uDetail,coords*.126+uClock*vec2(.014,.006)).xy-.5;
    n=normalize(vec3(.118*waves.x,1.,.118*waves.y));
    float fres=fresnel(n,eye);
    vec3 mirrored=uHaze;
    if(uMirror>.5){
      vec2 uv=gl_FragCoord.xy/uSize;
      mirrored=texture2D(uSea,vec2(uv.x,1.-uv.y)+waves*.019).rgb;
    }
    albedo=mix(albedo,mirrored,(.188+.77*fres)*uEffects.y);
    albedo+=uEffects.z*.177*caustic(coords)*vec3(.52,1.,.97);
    spec=.42*relief;
  }
  vec3 diffuse=vec3(.17,.18,.22)+uLight*vec3(.91,.89,.86);
  float irradiance=.43+max(0.,n.y)*.106+direct*.493+max(0.,dot(-n,uSun))*.11;
  vec3 rgb=albedo*(diffuse*irradiance*sun*ao*(1.-.415*emission)+scatter*uLight);
  float rim=fresnel(n,eye);
  float glint=pow(max(0.,dot(n,normalize(uSun+eye))),kind==6.?35.:64.);
  rgb+=spec*(sun*glint*uLight+rim*uHaze*.48);
  if(coat>0.){
    // Reflected skylight, warm below the cornice and cool over the roof.
    // The soft aperture travels with the camera, so a curved rim reads
    // even against the workshop's dark back wall.
    vec3 bounced=reflect(-eye,n);
    float slot=abs(bounced.y+.174*bounced.x-.453);
    float windowLight=1.-smoothstep(.03,rough+.083,slot);
    float horizon=smoothstep(-.48,.63,bounced.y);
    vec3 ceiling=mix(uHaze,vec3(.69,.85,.98),.59);
    vec3 reflected=mix(albedo*vec3(.17,.113,.091),ceiling*.225,horizon);
    reflected+=windowLight*mix(albedo,uLight,.33)*(.368-.377*rough);
    rgb+=coat*sun*ao*(reflected*(.68+rim*.36)-.056*albedo);
  }
  rgb+=albedo*emission*(.9+.201*uEffects.w);
  vec3 indoor=field.g*uAmber+field.b*uMint;
  rgb+=indoor*(.22+uNight*.97)*clamp((10.-vWorld.y)*.38,0.,1.)*(.214+rgb*.33);
  float fog=clamp((dist-4.)*mix(.011,.0175,uEffects.z),0.,1.);
  if(uEffects.z>.5){
    float density=exp(-max(0.,vWorld.y)*.156);
    float wisps=texture2D(uDetail,coords*.024+vec2(.002,-.001)*uClock).a;
    fog=clamp(fog*(.9+density*wisps*.34),0.,1.);
    float shaft=pow(max(0.,dot(-eye,uSun)),10.);
    rgb+=shaft*fog*sun*uLight*vec3(.201,.152,.096);
  }
  rgb=mix(rgb,uHaze,fog*fog*(2.-fog)*.84);
  gl_FragColor=vec4(film(rgb),1.);
}`;
