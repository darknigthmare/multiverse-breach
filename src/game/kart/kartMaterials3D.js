import { KART_SHOP_MATERIAL } from './kartFinishes.js';
import { LIGHT_HALF,LIGHT_DISTANCE } from './kartLighting.js';
import { OPTICS } from '../sceneOptics.js';
// Surface detail is independent of the geometry and hero atlases. The same
// repeatable grain is shared by all courses and filtered at distance by WebGL.
export function makeKartSurfaceGrain(size = 128) {
  const data = new Uint8Array(size * size * 4);
  let seed = 3091;
  for (let i = 0; i < data.length; i += 4) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    const grain = seed >>> 24;
    data[i] = grain;
    data[i + 1] = grain > 247 ? 236 : grain < 15 ? 25 : 128;
    data[i + 2] = 128 + Math.round(48 * Math.sin((i / 4 % size) * Math.PI * 8 / size));
    data[i + 3] = 255;
  }
  return data;
}

export const KART_MATERIAL = { ground: 1, road: 2, horizon: 3, scenery: 4, chassis: 5, barrier: 6, ghost: 7, amber: 8, tunnel: 9, water: 10, frontage: 11, rider: 12 };

const FILM = `
#ifdef KART_FILM
uniform vec3 uSun;
// Approximate daylight single scattering. Rayleigh's phase is symmetric,
// the Mie lobe is concentrated around the visible direction of the sun.
vec3 airLight(float mu, float path) {
  float mie = 0.51 / pow(max(1.49 - 1.4 * mu, 0.09), 1.5);
  vec3 optical = path * vec3(0.22, 0.49, 1.0);
  return (1.0 - exp(-optical)) * (0.084 * (1.0 + mu * mu))
    + vec3(1.0, 0.75, 0.46) * (1.0 - exp(-path * 0.33)) * mie * 0.085;
}
// ACES filmic fit (Krzysztof Narkowicz), applied before display gamma.
vec3 filmic(vec3 radiance) {
  vec3 x = max(radiance, vec3(0.0)) * 0.83;
  vec3 y = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
  return pow(clamp(y, 0.0, 1.0), vec3(1.0 / 2.2));
}
#endif
`;

const SHADOW = `
#ifdef KART_DETAIL
${OPTICS}
uniform float uDistrict;
uniform vec3 uDaylight;
uniform float uNight;
uniform sampler2D uSea;
uniform vec2 uSize;
uniform float uMirror;
#endif
#ifdef KART_FILM
uniform mat4 uLight;
uniform sampler2D uShadow;
uniform float uTexel;
float visible(vec3 at) {
  vec2 packedDepth = texture2D(uShadow, at.xy).rg;
  return step(at.z, packedDepth.r + packedDepth.g / 255.0);
}
#ifdef KART_DETAIL
// Receivers use the same orthographic projection as the depth pass.
// Moving a tap changes its depth on a slope. Project the geometric
// normal before applying any bump map or wave perturbation.
vec3 kernel(float t){
  return vec3(.5*(.5-t)*(.5-t),.75-t*t,.5*(.5+t)*(.5+t));
}
float filteredDepth(vec3 coord,vec3 normal,float cosine){
  if(cosine<=.037)return 1.;
  vec2 slope=(mat3(uLight)*normal).xy*(${(LIGHT_HALF*LIGHT_HALF/LIGHT_DISTANCE).toFixed(7)}*uTexel/cosine);
  vec2 pixel=coord.xy/uTexel;
  bool coarse=uTexel>.0019;
  vec2 mid=floor(pixel-(coarse?.5:0.))+.5;
  vec2 f=pixel-mid;
  float h=coord.z-dot(slope,f)-.000023-uTexel*.067;
  vec3 c=vec3(mid*uTexel,h);
  vec3 u=vec3(uTexel,0.,slope.x);
  vec3 v=vec3(0.,uTexel,slope.y);
  float lit=0.;
  if(coarse){
    lit=mix(mix(visible(c),visible(c+u),f.x),
      mix(visible(c+v),visible(c+v+u),f.x),f.y);
  }else{
    vec3 a=kernel(f.x),b=kernel(f.y);
    for(int j=-1;j<=1;j++){
      vec3 row=c+float(j)*v;
      lit+=dot(vec3(visible(row-u),visible(row),visible(row+u)),a)*b[j+1];
    }
  }
  return mix(1.,lit,smoothstep(.037,.129,cosine));
}
#endif
float shade(vec3 coord, vec3 normal) {
  vec2 edge = abs(coord.xy - 0.5);
  if (max(edge.x, edge.y) > 0.498 || coord.z <= 0.0 || coord.z >= 1.0) return 1.0;
  float cosine=max(dot(uSun,normal),0.);
#ifdef KART_DETAIL
  if(uEffects.x>.5)return filteredDepth(coord,normal,cosine);
#endif
  coord.z -= (1.1 + (1.0 - cosine) * 2.0) * uTexel;
  vec3 tap = vec3(uTexel * 0.55, uTexel * 0.55, 0.0);
  return 0.25 * (visible(coord + tap) + visible(coord - tap)
    + visible(coord + vec3(tap.x,-tap.y,0.0)) + visible(coord + vec3(-tap.x,tap.y,0.0)));
}
// Integrate the sun visibility along the first section of the view ray.
// The same casters interrupt both the light shafts and the direct light.
float shafts(vec3 origin, vec3 end, float dist, float mu) {
  float through = min(1.0, 490.0 / max(dist, 1.0));
  float sum = 0.0;
  float taps = uTexel>.0019 ? 3.0 : 6.0;
  for (int i = 0; i < 6; ++i) {
    if(float(i)>=taps)break;
    vec3 at = mix(origin, end, through * (float(i) + 0.5) / taps);
    sum += visible(at);
  }
  return (sum / taps) * min(dist / 490.0, 1.0) * (0.032 + 0.16 * pow(max(mu, 0.0), 3.0));
}
#endif
`;

export const KART_MESH_FRAGMENT = FILM + SHADOW + KART_SHOP_MATERIAL + `
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vChassis;
uniform vec2 uRacePaint;
varying vec4 vColor;
uniform vec3 uEye;
uniform vec3 uFog;
uniform vec2 uFogRange;
uniform float uLightMix;
uniform float uMaterial;
uniform float uClearance;
uniform sampler2D uGrain;
void main() {
  vec3 delta = (uEye - vWorld) / 512.0;
  float distanceToEye = length(delta) * 512.0;
  vec3 view = normalize(delta);
  vec3 normal = normalize(vNormal);
  vec3 light = normalize(vec3(-0.35, 0.92, 0.4));
#ifdef KART_FILM
  light = uSun;
  vec3 coord = (uLight * vec4(vWorld, 1.0)).xyz * 0.5 + 0.5;
  float visibility = shade(coord, normal);
#else
  float visibility = 1.;
#endif
#ifdef KART_DETAIL
  bool paved=uMaterial==1.||uMaterial==2.;
  vec4 surface=texture2D(uDetail,vWorld.xz/54.);
  if(paved&&uEffects.x>.5){
    vec2 slope=(surface.rg*2.-1.)*(uMaterial==2.?.31:.58);
    normal=normalize(normal+vec3(slope.x,0.,slope.y));
  }
#endif
  // The cut of the suit stays in joint-local coordinates. Small relief
  // follows steering and head motion, without swimming over the visor.
#ifdef KART_DETAIL
  vec4 weave=vec4(.5,.5,1.,.5);
  if(uMaterial==12.&&uEffects.x>.5&&vColor.a<1.135&&distanceToEye<220.){
    vec2 uv=vec2(vChassis.x+vChassis.z*.45,vChassis.y-vChassis.z*.67);
    weave=texture2D(uDetail,uv*2.7);
    float weight=(1.-smoothstep(70.,220.,distanceToEye))*(vColor.a<1.02?.18:.064);
    vec3 grain=vec3(weave.xy-.5,.2*(weave.w-.5));
    normal=normalize(normal+weight*(grain-dot(normal,grain)*normal));
  }
#endif
  vec4 plaque=vec4(0.);
  vec4 relief=vec4(.5,.5,1.,0.);
  if(uMaterial==11.){
    plaque=texture2D(uGrain,vColor.rg);
#ifdef KART_DETAIL
    relief=texture2D(uGrain,vColor.rg+vec2(0.,.5));
    if(uEffects.x>.5){
      vec3 tangent=vec3(normal.z,0.,-normal.x);
      vec2 bump=relief.xy*2.-1.;
      normal=normalize(normal+(tangent*bump.x-vec3(0.,bump.y,0.))*.44);
    }
#endif
  }
  bool crafted=(uMaterial==4.||uMaterial==9.)&&vColor.a>1.008&&vColor.a<1.098;
#ifdef KART_DETAIL
  vec4 finish=vec4(1.,0.,0.,0.);
  if(crafted&&(uEffects.x>.5||uEffects.y>.5))finish=finishMaterial(vWorld,vColor.a,distanceToEye,normal);
#endif
  float sun = max(dot(normal, light), 0.0);
  float sky = normal.y * 0.5 + 0.5;
  vec3 ambient = mix(vec3(0.39,0.39,0.47), vec3(0.69,0.76,0.86), sky);
  vec3 lit = ambient + vec3(0.43,0.37,0.29) * sun;
  vec3 albedo = uMaterial==11.?plaque.rgb*vColor.b:vColor.rgb;
  vec3 reflection = vec3(0.0);
  bool plant=uMaterial==4. && vColor.a<-.99;
  bool beacon=(uMaterial==4.||uMaterial==9.)&&vColor.a>1.1&&vColor.a<1.4;
  float alpha = plant||beacon||crafted?1.:vColor.a;
  if (uMaterial == 1.0 || uMaterial == 2.0) {
    vec2 uv = vWorld.xz / 76.0;
    vec3 grain = texture2D(uGrain, uv).rgb - 0.5;
    float broad = texture2D(uGrain, uv * 0.124).r - 0.5;
    if (uMaterial == 2.0) {
      float grazing = pow(max(0.0, 1.0 - abs(dot(normal, view))), 3.0);
      albedo *= 0.87 + grain.x * 0.16 + grain.y * 0.29 + grain.z * 0.06 + broad * 0.035;
      reflection = grazing * (0.048 + uFog * 0.22);
    } else {
      albedo *= 0.91 + grain.x * 0.19 + grain.y * 0.34 + broad * 0.21;
    }
  }
  vec3 color = albedo * mix(vec3(1.0), lit, uLightMix) + reflection;
#ifdef KART_FILM
  vec3 linearAlbedo = pow(max(albedo, vec3(0.0)), vec3(2.2));
  vec3 direct = vec3(1.12,0.96,0.78) * sun * visibility;
  color = linearAlbedo * mix(vec3(1.0), ambient * 0.69 + direct, uLightMix) + reflection * 0.52;
#ifdef KART_DETAIL
  color*=mix(vec3(1.),uDaylight,uLightMix);
  if(uMaterial==2.){
    float strip=smoothstep(.57,.84,max(vColor.r,max(vColor.g,vColor.b)));
    color+=uNight*strip*vColor.rgb*.45;
    // A broad headlamp pool leaves the racing line readable at night.
    color+=uNight*linearAlbedo*.72*(1.-smoothstep(153.,350.,distanceToEye));
  }
  if(crafted){
    color*=finish.x;
    if(uEffects.y>.5){
      float f=fresnel(normal,view);
      vec3 halfVector=normalize(light+view);
      float exponent=mix(92.,18.,finish.z);
      float specular=pow(max(0.,dot(halfVector,normal)),exponent);
      vec3 skyColour=mix(vec3(.109,.065,.037),vec3(.31,.52,.71),.5+.5*reflect(-view,normal).y);
      color+=finish.y*finish.w*uDaylight*(f*skyColour+
        vec3(1.,.817,.568)*specular*visibility*smoothstep(.0,.23,sun));
    }
  }
  if(paved&&uEffects.x>.5)color*=mix(.45,1.,surface.b);
  if(uMaterial==11.){
    if(uEffects.x>.5)color*=relief.z;
    if(uEffects.y>.5)color+=vec3(.11,.18,.27)*fresnel(normal,view)*relief.a;
    color+=linearAlbedo*relief.a*(.22+1.25*uNight)*(uEffects.w>.5?1.7:1.);
  }
  if(uEffects.y>.5&&(paved||uMaterial==5.||uMaterial==6.)){
    float f=fresnel(normal,view);
    float wet=uMaterial==1.?.042:paved?.13+.42*smoothstep(.42,.66,texture2D(uDetail,vWorld.xz/259.).a):.68;
    float gloss=pow(max(0.,dot(normal,normalize(view+light))),mix(22.,88.,surface.a));
    color+=wet*(visibility*vec3(.85,.68,.46)*gloss+f*vec3(.19,.32,.49));
  }
  if(uDistrict==1.&&uMaterial==1.&&uEffects.y>.5){
    color+=vec3(.034,.21,.23)*caustic(vWorld.xz*.052)*visibility*(1.-smoothstep(0.,8.,vWorld.y));
  }
  if(uDistrict==2.&&abs(normal.y)<.1&&uMaterial==3.){
    // Only the skyline receives windows. Trackside signs and gantries use scenery.
    vec2 facade=vec2(dot(vWorld.xz,vec2(normal.z,-normal.x)),vWorld.y);
    vec2 cell=facade/vec2(8.,11.);
    vec2 edge=abs(fract(cell)-.5);
    float pane=(1.-smoothstep(.22,.31,edge.x))*(1.-smoothstep(.18,.28,edge.y));
    float room=texture2D(uDetail,(floor(cell)+.5)/128.).a;
    if(uEffects.x>.5)color*=.73+.27*smoothstep(.22,.45,edge.y);
    if(uEffects.w>.5)color+=pane*mix(vec3(.12,.59,.78),vec3(1.,.52,.17),step(.58,room))*smoothstep(.41,.6,room);
  }
  if(uEffects.w>.5&&(uMaterial==8.||uMaterial==6.))color+=linearAlbedo*.6;
#endif
  if (uMaterial == 8.0) {
    // Thin amber tips scatter more transmitted light than the dense core.
    float thickness = 1.0 - abs(vChassis.y);
    float back = max(dot(-light, view), 0.0);
    float wrap = max(0.0, 0.35 - dot(normal, light));
    color += vec3(1.0, 0.41, 0.085) * exp(-2.6 * thickness)
      * (0.34 + 1.9 * back * back) * wrap * visibility;
  }
#endif
  // The actual water plane sits below the bank and the roadway. The mirror
  // is a second view of opaque scenery with the vertical axis reversed.
  if(uMaterial==10.0){
    vec2 uv=vWorld.xz;
    float wave=sin(uv.y*.27+sin(uv.x*.12)*.8)+cos((uv.x-uv.y)*.083);
    color=mix(color,uFog*.65,.3+.11*wave);
#ifdef KART_DETAIL
    if(uEffects.y>.5){
      vec2 a=texture2D(uDetail,uv/92.+uClock*vec2(.014,-.023)).rg-.5;
      vec2 b=texture2D(uDetail,uv.yx/57.+uClock*vec2(-.021,.009)).rg-.5;
      vec2 slope=(a+b)*vec2(.55,.82);
      vec3 n=normalize(vec3(slope.x,1.,slope.y));
      float f=fresnel(n,view);
      vec3 reflected=uFog;
      if(uMirror>.5)reflected=texture2D(uSea,gl_FragCoord.xy/uSize+slope*vec2(.037,.068)).rgb;
      float sunDisk=pow(max(0.,dot(n,normalize(view+light))),110.);
      vec3 lagoon=mix(vec3(.003,.077,.124),vec3(.015,.40,.41),.41+wave*.15);
      color=mix(lagoon,pow(reflected,vec3(2.2)),.32+f*.61)*uDaylight;
      color+=visibility*(vec3(.025,.11,.14)*caustic(uv*.041)+vec3(1.,.77,.44)*sunDisk*3.1);
    }
#endif
  }
  if(uMaterial==9.0){
    // Cut away any rib between the chase camera and the driver.
    float fade=smoothstep(98.,148.,distanceToEye);
    if(fade<.035)discard;
    alpha*=fade;
    if(!crafted&&!beacon)color+=vColor.rgb*smoothstep(.68,.95,max(vColor.r,max(vColor.g,vColor.b)))*.42;
  }
  if (uMaterial == 4.0 || uMaterial == 11.0) {
    // Keep nearby gantries and non-solid scenery from blocking a chase camera
    // during a drift or a return from off-road. Overview has zero clearance.
    alpha *= smoothstep(uClearance * 0.62, uClearance + 0.1, distanceToEye);
    if (alpha < 0.03) discard;
  }
  if (uMaterial == 6.0) {
    float rim = 1.0 - abs(dot(normal, view));
    alpha *= 0.16 + rim * rim;
  }
  if (uMaterial == 7.0) {
    float rim = 1.0 - abs(dot(normal, view));
    float bands = smoothstep(0.7, 0.97, fract(vWorld.y * 0.46));
    color = mix(color, vec3(0.05, 0.75, 1.0), 0.76) + 0.48 * rim + bands * 0.28;
    alpha *= 0.42 + rim * rim * 0.45;
  }
  if(plant){
    // Leaf undersides transmit the sun. Keep them out of the emissive
    // building and polished metal paths, especially for snow or pale bark.
    float soft=.81+.18*smoothstep(-.4,.95,normal.y);
    float through=max(dot(-normal,light),0.)*pow(max(dot(-view,light),0.),2.);
#ifdef KART_FILM
    vec3 translucency=linearAlbedo*vec3(1.,.96,.68)*.59;
#ifdef KART_DETAIL
    translucency*=uDaylight*uEffects.z;
#endif
#else
    vec3 translucency=albedo*.31;
#endif
    color=color*soft+translucency*through*visibility;
  }
  if (uMaterial == 3.0 || (uMaterial == 4.0 && !plant && !crafted)) {
    color *= 0.85 + 0.26 * smoothstep(0.0, 65.0, vWorld.y);
    float emissive = smoothstep(0.56, 0.94, max(max(vColor.r, vColor.g), vColor.b));
    color = mix(color, vColor.rgb, emissive * 0.8);
  }
  if(beacon){
    color=vColor.rgb;
#ifdef KART_DETAIL
    color*=1.08+uNight*(uEffects.w>.5?1.67:.58);
#endif
  }
  if (vColor.a>1.5) {
    // Opaque launch bulbs are legible in standard mode and can bloom
    // under the same exposure as the rest of the physical gantry.
    alpha=1.;
    color=vColor.rgb;
#ifdef KART_FILM
    color*=1.62;
#ifdef KART_DETAIL
    if(uEffects.w>.5)color*=1.43;
#endif
#endif
  }
  if (uMaterial == 5.0 && uRacePaint.x > 0.5) {
    // Team marks are in model space. They follow all steering, rolling and
    // boost transforms. Player liveries and the original meshes stay untouched.
    float shell = smoothstep(.34,.48,vChassis.y) * (1.-smoothstep(1.05,1.3,vChassis.y));
    float rear = smoothstep(.63,1.22,vChassis.z);
    float side = abs(vChassis.x);
    float x = uRacePaint.x<1.5 ? side-.26 :
      (uRacePaint.x<2.5 ? side+.12*vChassis.z-.48 : min(abs(side-.11),abs(side-.53)));
    float band = abs(x);
    float trim = (1.-smoothstep(.069,.09,band))*shell;
    float mark = (1.-smoothstep(.038,.06,band))*shell;
    color = mix(color, vec3(.022,.035,.075),trim*.88);
    color = mix(color, vec3(.85,.96,1.)*.92,mark*.90);
    float edgeLight = (1.-smoothstep(.060,.105,abs(vChassis.y-.64))) *
      smoothstep(.39,.50,side)*(1.-smoothstep(.66,.77,side))*rear;
    float vent = (1.-smoothstep(.23,.29,side)) *
      (1.-smoothstep(.095,.132,abs(vChassis.y-.58)))*rear;
    color = mix(color,vec3(.025,.038,.06),vent*.90);
    color += edgeLight*mix(vec3(1.,.04,.01),vec3(.1,.77,1.),max(uRacePaint.y,0.));
  }
  if (uMaterial == 5.0 || (uMaterial == 4.0 && !plant)) {
    float rim = 1.0 - abs(dot(view, normal));
    float shine = pow(max(dot(normal, normalize(view + light)), 0.0), 26.0);
    color += vec3(0.52,0.81,1.0) * rim * rim * 0.14 + vec3(1.0,0.91,0.78) * shine * 0.25;
  }
  if(uMaterial==12.){
    alpha=uRacePaint.x;
    float kind=vColor.a;
    float edge=1.-clamp(dot(view,normal),0.,1.);
    float fresnel=edge*edge*(.5+.5*edge);
    float glossy=1.,detail=0.;
#ifdef KART_DETAIL
    glossy=uEffects.y;
    detail=uEffects.x;
    color*=mix(1.,.83+.17*weave.b,detail);
#endif
    float rough=kind<1.02?.83:(kind<1.06?.26:kind<1.10?.14:.43);
#ifdef KART_DETAIL
    rough=clamp(rough+detail*(weave.a-.5)*.24,.08,.95);
#endif
    vec3 glint=normalize(view+light);
    float specular=pow(max(0.,dot(glint,normal)),mix(116.,9.,rough));
    vec3 sky=mix(vec3(.09,.12,.19),vec3(.39,.75,.98),.5+.5*reflect(-view,normal).y);
    float window=step(1.06,kind)*(1.-step(1.10,kind));
    color+=glossy*(1.-rough)*(fresnel*sky*.57+visibility*specular*vec3(1.,.87,.66));
    color+=sky*glossy*window*(.15+.36*fresnel);
    if(kind>1.14){
      color=vColor.rgb;
      if(uRacePaint.y>.5)color=mix(color,vec3(.1,.86,1.),.43);
      if(uRacePaint.y<-.5)color=mix(color,vec3(1.,.32,.11),.38);
#ifdef KART_FILM
      color*=1.24;
#ifdef KART_DETAIL
      color*=1.+uEffects.w*(.58+.91*uNight);
#endif
#endif
    }
  }
  // Coach lenses carry material codes in an otherwise opaque channel.
  // Never apply them to the trial hologram, scenery or starting lights.
  if(uMaterial==5.&&vColor.a>1.2&&vColor.a<1.5){
    alpha=1.;
    bool tail=vColor.a<1.39;
    bool stop=uRacePaint.y<-.5;
    bool turbo=uRacePaint.y>.5;
    vec3 core=tail?(stop?vec3(1.,.095,.019):vec3(.84,.024,.009)):vColor.rgb;
    if(turbo)core=tail?vec3(.015,.6,1.):vec3(.29,.92,1.);
    color=core;
#ifdef KART_FILM
    color*=turbo||stop?2.54:1.04;
#ifdef KART_DETAIL
    if(uEffects.w>.5)color*=1.+.65*uNight;
#endif
#else
    if(stop&&tail)color=vec3(1.,.34,.091);
#endif
  }
  float fog = smoothstep(uFogRange.x, uFogRange.y, distanceToEye);
#ifdef KART_FILM
  if (uMaterial == 0.0 && uLightMix == 0.0) {
    gl_FragColor = vec4(mix(albedo, uFog, fog), alpha);
    return;
  }
  float mu = dot(-view, light);
  vec3 eye = (uLight * vec4(uEye, 1.0)).xyz * 0.5 + 0.5;
  float path = min(2.0, distanceToEye / uFogRange.y);
  vec3 scatter=vec3(0.);
#ifdef KART_DETAIL
  if(uEffects.z>.5){
#endif
    scatter=airLight(mu,path);
    if(uTexel>0.)scatter+=vec3(1.,.8,.48)*shafts(eye,coord,distanceToEye,mu);
#ifdef KART_DETAIL
    float density=0.;
    for(int j=0;j<5;j++){
      vec3 at=mix(uEye,vWorld,(float(j)+.5)/5.);
      float cloud=texture2D(uDetail,at.xz*.00145+vec2(.01*uClock,0.)).a;
      density+=smoothstep(.24,.69,cloud)*exp(-max(0.,at.y)*.012);
    }
    fog=1.-(1.-fog)*exp(-density*min(.21,distanceToEye*.00011));
  }
#endif
#ifdef KART_DETAIL
  scatter*=uDaylight;
#endif
  color = mix(color, pow(uFog, vec3(2.2)), fog) + scatter;
  gl_FragColor = vec4(filmic(color), alpha);
#else
  gl_FragColor = vec4(mix(color, uFog, fog), alpha);
#endif
}`;

// Orient the sky using the same lens and camera basis as the track, including
// the player's heading across ±pi. No baked background on the road mesh.
export const KART_SKY_FRAGMENT = FILM + `
varying vec2 vUv;
uniform vec3 uSky;
uniform vec3 uStripInfo;
uniform sampler2D uPanorama;
#ifdef KART_FILM
uniform float uNight;
#endif
uniform vec3 uFog;
uniform vec3 uForward;
uniform vec3 uHorizontal;
uniform vec3 uVertical;
void main() {
  vec2 screen = 2.0 * vUv - 1.0;
  vec3 ray = normalize(uForward + screen.x * uHorizontal + screen.y * uVertical);
  ray.y *= uStripInfo.z;
  float height = max(0.0, ray.y);
  float darkSky = 1.0 - smoothstep(0.13, 0.44, dot(uSky, vec3(0.21,0.72,0.07)));
  vec3 color = mix(uFog, uSky * (1.0 - 0.34 * height), smoothstep(0.0, 0.30, height));
  float azimuth = atan(ray.z, ray.x);
  float wave = 0.17 + sin(azimuth * 3.0) * 0.045 + sin(azimuth * 6.0 + 0.2) * 0.028;
  float arc = exp(-abs(height - wave) * 14.0);
  color += mix(vec3(0.065,0.25,0.23), vec3(0.2,0.069,0.23), 0.5 + 0.5 * sin(azimuth * 2.0)) * arc * darkSky;
  color += vec3(0.15,0.012,0.036) * exp(-abs(height - 0.08) * 15.0) * darkSky;
  vec2 grid = vec2(azimuth * 216.0 / 6.2831853, height * 38.0);
  vec2 tile = floor(grid);
  float seed = fract(sin(dot(vec2(mod(tile.x,216.0),tile.y),vec2(17.73,33.92))) * 3749.3);
  float point = 1.0 - smoothstep(0.01, 0.107, length(fract(grid) - vec2(0.5)));
  color += vec3(step(0.83,seed) * point * darkSky * smoothstep(0.04,0.21,height) * 0.85);
  vec3 light = normalize(vec3(0.91,0.25,-0.38));
#ifdef KART_FILM
  light = uSun;
  color = pow(max(vec3(0.0), color), vec3(2.2)) + (1.-.91*uNight)*airLight(dot(ray,light), 1.0 / (0.56 + height));
#endif
  float d = length(ray - light);
  color += vec3(1.0,0.8,0.58) * (0.68 * exp(-d * 9.0) + 0.84 * (1.0 - smoothstep(0.048,0.051,d)));
#ifdef KART_FILM
  color = filmic(color*mix(vec3(1.),vec3(.39,.66,1.),uNight));
#endif
  if (uStripInfo.x > .5 && ray.y > -.05 && ray.y < .34) {
    // The branch cut of atan would otherwise make adjacent fragments sample
    // the smallest mip level at the ±π seam. Keep it behind the camera.
    vec2 front = uForward.xz;
    float heading = dot(front,front)>.0001
      ? atan(front.y,front.x)+atan(front.x*ray.z-front.y*ray.x,dot(front,ray.xz))
      : azimuth;
    vec4 farLayer = texture2D(uPanorama, vec2(heading / 6.2831853 + uStripInfo.y, ray.y * 2.54648 + .13));
    float exposure = mix(.97, .61, darkSky);
    vec3 surface = farLayer.rgb * exposure + uFog * farLayer.a * .14;
    float visibility = smoothstep(-.05,-.005,ray.y) * (1.-smoothstep(.272,.34,height));
    color = color * (1.-farLayer.a*visibility) + surface*visibility;
  }
  gl_FragColor = vec4(color, 1.0);
}`;
