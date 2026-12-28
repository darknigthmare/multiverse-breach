// The race vertex alpha is free between opaque paint and the beacon
// flag. Only the local quarter mesh uses these codes. A full half-turn
// of plank direction is encoded so the grain turns with each building.
export const raceFinish={stone:1.015625,wood:1.046875,turn:.015625,metal:1.078125};

export function woodGrain(yaw){
  return raceFinish.wood+raceFinish.turn*(yaw/Math.PI-Math.floor(yaw/Math.PI));
}

export const KART_SHOP_MATERIAL=`
#ifdef KART_DETAIL
vec4 finishMaterial(vec3 p,float tag,float dist,inout vec3 n){
  float nearWeight=1.-smoothstep(185.,428.,dist);
  bool plank=tag>1.031&&tag<1.07;
  bool metal=tag>=1.07;
  vec3 tangent;
  if(abs(n.y)>.773){
    if(plank){
      float a=(tag-${raceFinish.wood})*${(Math.PI/raceFinish.turn).toFixed(7)};
      tangent=vec3(cos(a),0.,-sin(a));
    }else tangent=vec3(1.,0.,0.);
  }else tangent=plank?vec3(0.,1.,0.):vec3(n.z,0.,-n.x);
  tangent=normalize(tangent-n*dot(tangent,n));
  vec3 second=cross(n,tangent);
  vec2 st=vec2(dot(tangent,p),dot(second,p));
  vec2 scale=plank?vec2(62.,8.5):metal?vec2(25.,57.):vec2(28.,28.);
  vec4 grain=texture2D(uDetail,st/scale);
  vec2 slope=grain.rg*2.-1.;
  float luminance=1.,ao=1.;
  if(uEffects.x>.5){
    float cavity=.0;
    if(!plank&&!metal){
      // Alternating courses of dressed stone. Fade the split joints
      // before they are narrower than a pixel at race speed.
      vec2 uv=st/vec2(13.71,6.42);
      uv.x+=.5*mod(floor(uv.y),2.);
      vec2 edge=fract(uv)-.5;
      vec2 mortar=smoothstep(vec2(.42,.364),vec2(.497,.497),abs(edge));
      float seams=1.-smoothstep(164.,362.,dist);
      cavity=max(mortar.x,mortar.y)*seams;
      slope+=sign(edge)*mortar*(1.71*seams);
    }
    float strength=plank?.275:metal?.147:.327;
    slope*=plank?vec2(.27,1.):vec2(1.);
    n=normalize(n+(tangent*slope.x+second*slope.y)*strength*nearWeight);
    luminance=1.+(grain.a-.41)*(plank?.59:metal?.31:.413)*nearWeight;
    ao=1.-(.41*cavity+.49*(1.-grain.b))*nearWeight;
  }
  return vec4(luminance*ao,metal?.73:plank?.19:.071,grain.a,nearWeight);
}
#endif
`;
