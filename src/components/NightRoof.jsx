import React from 'react';

// Three strips taper towards a common vanishing point. Collision and the
// danger paint use the very same bit in the simulation's next strike mask.
const at=(lane,height)=>320+(lane-1)*(104+height*.48);

function Wing({index,open,shade}){
  const tip=[108,91,116,100,124][index];
  const wing=['L84 -43 64 -21','Q105 -12 54 0','L96 -27 105 -5','Q92 -40 77 -5','L116 -34 91 -14'][index];
  return <g strokeLinejoin="round" strokeLinecap="round">
    <g className="nt-wing" style={{'--flap':open?'1.7s':'.92s'}}>
      <path d={'M3 0 Q20 -58 '+tip+' -62 '+wing+' Q71 15 38 11 Q93 23 68 55 L28 40 6 15Z'}
        fill={shade} stroke="#43161e" strokeWidth="6"/>
      <path d={'M3 0 Q20 -58 '+tip+' -62 '+wing+' Q71 15 38 11 Q93 23 68 55 L28 40 6 15Z'}
        fill="url(#ntGlass)" stroke="#ffce78" strokeWidth="2"/>
      <path d={'M8 3 Q32 -21 '+(tip-6)+' -60 M7 7 Q54 -15 64 -42 M12 9L63 47 M25 13Q45 21 68 24 M20 -9L32 -33'}
        stroke="#422439" strokeWidth="2.6" fill="none"/>
      <path d="M22 -1Q47 -13 86 -36L79 -21Q48 -8 29 5ZM27 17L65 32L64 40Z" fill="#ffe2aa"/>
      <path d="M31 0L82 -27 M45 27L65 35" stroke="#63242f" strokeWidth="3" strokeDasharray="1 6" fill="none"/>
      <circle cx="41" cy="-27" r="6" fill="#26132e" stroke="#fdd27b" strokeWidth="2"/>
      <circle cx="41" cy="-27" r="2" fill="#ffdb83"/>
    </g>
    {open&&<path d="M4 -8L24 -32L19 -46L34 -65L35 -43L17 -8M20 5L39 26L56 52L29 37L15 16" stroke="#ffce7e" strokeWidth="2" fill="#712445"/>}
    <path d="M8 3L38 23L72 18L86 29" stroke="#120e21" strokeWidth="9" fill="none"/>
    <path d="M8 3L38 23L72 18L86 29" stroke="#e6ab58" strokeWidth="4" fill="none"/>
    <path d="M72 18L93 12L125 18L91 21L104 45L85 30Z" fill="#ffd482" stroke="#481322" strokeWidth="2"/>
    {[38,71].map(n=><circle key={n} cx={n} cy={n===38?22:18} r="5" stroke="#ffc565" fill="#7f392c" strokeWidth="2"/>)}
  </g>;
}
function Pincer({fight,phase}){
  const shade=['#be2c62','#e96417','#953ac8','#197d9b','#d01f3d'][fight.sector];
  return <g className="nt-moth" style={{'--beat':phase?'.88s':'1.66s'}}>
    {[-1,1].map(side=><g key={side} transform={'scale('+side+' 1)'}>
      <Wing index={fight.sector} open={fight.guardian} shade={shade}/>
      <path d="M0 -8L15 -36" stroke="#edb85b" strokeWidth="3"/>
      <ellipse cx="16" cy="-42" rx="6" ry="12" stroke="#ffdc92" strokeWidth="3" fill="none" transform="rotate(18 16 -42)"/>
    </g>)}
    <path d="M0 -26Q46 -12 0 52Q-46 -12 0 -26Z" fill="#160f1d" stroke="#bb6e38" strokeWidth="4"/>
    <path d="M-12 25L0 41L12 25L0 30Z" fill="#d48849"/>
    <circle r="20" stroke="#ffce75" strokeWidth="4" fill="#793224"/>
    <circle r="15" stroke="#ffb043" strokeWidth="2" fill="url(#ntEye)"/>
    <path d="M-11 0H11 M0 -11V11 M-8 -8L8 8 M-8 8L8 -8" stroke="#802119" strokeWidth="1.5"/>
    <circle r="6" fill="#fffddd"/>
    {fight.final&&<path d="M-44 -53L-16 -23L0 -66L16 -23L44 -53L25 -15L0 -24L-25 -15Z" fill="#b63634" stroke="#ffdf91" strokeWidth="2"/>}
  </g>;
}

function PaperBird({guard}){
  return <g stroke="#61381f" strokeLinejoin="round" strokeWidth="1.4">
    {guard&&<circle r="43" fill="#66ffea25" stroke="#93ffe6" strokeWidth="3" strokeDasharray="6 3"/>}
    <path d="M-46 -18L-9 -5L0 -26L8 -6L46 -18L25 7L6 10L18 33L0 21L-18 33L-7 10L-27 6Z" fill="#ffb734"/>
    <path d="M-46 -18L-7 10L-9 -5ZM46 -18L6 10L8 -6ZM0 -26L0 18L-10 -4Z" fill="#fff2b0"/>
    <path d="M0 19L10 -5L7 9L18 33ZM-7 10L0 18L-18 33Z" fill="#c85a28"/>
  </g>;
}
export default function NightRoof({fight,state,cue,img}){
  const {lane,event,phase}=state;
  return <div className="nt-roof" data-night-lane={lane}>
    <img alt="" src={img} onError={e=>{e.currentTarget.hidden=true;}}/>
    <svg viewBox="0 0 640 360" aria-hidden="true">
      <defs>
        <linearGradient id="ntMetal" x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#0b182a"/><stop offset=".13" stopColor="#306572"/><stop offset=".19" stopColor="#1c4051"/>
          <stop offset=".5" stopColor="#102335"/><stop offset=".82" stopColor="#254b58"/><stop offset="1" stopColor="#0a1426"/>
        </linearGradient>
        <linearGradient id="ntGlass" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#111129" stopOpacity=".73"/><stop offset=".65" stopColor="#fdc5a6" stopOpacity=".12"/>
          <stop offset="1" stopColor="#ffde9a" stopOpacity=".65"/>
        </linearGradient>
        <radialGradient id="ntEye"><stop stopColor="#fff6ae"/><stop offset="1" stopColor="#ff7514"/></radialGradient>
        <pattern id="ntHatch" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(33)">
          <rect width="15" height="15" fill="#d31e43" fillOpacity=".53"/><path d="M0 0V15" stroke="#ff9482" strokeWidth="5" opacity=".56"/>
        </pattern>
      </defs>
      <path d="M204 120L0 265V360H640V265L436 120Z" fill="url(#ntMetal)" stroke="#f3cb7c" strokeWidth="4"/>
      <path d="M0 202L197 115H443L640 202 M0 223L204 125H436L640 223" stroke="#eac388" strokeWidth="2" fill="none"/>
      {[139,158,192,249,339].map((y,n)=>{
        const x=Math.max(0,at(-.5,y-120)-6);
        return <g key={y} stroke="#081323">
          <path d={'M'+x+' '+y+'H'+(640-x)} strokeWidth={2+n*1.35}/>
          <path d={'M'+x+' '+(y+3+n)+'H'+(640-x)} stroke="#7ab8b6" opacity=".45" strokeWidth={1+n*.4}/>
        </g>;
      })}
      {[0,1,2].map(n=>{
        const marked=cue.mask&(1<<n),target=n===cue.target;
        const line='M'+at(n-.49,0)+' 120L'+at(n-.49,240)+' 360H'+at(n+.49,240)+'L'+at(n+.49,0)+' 120Z';
        return <g key={n}>
          <path d={line} fill={marked?'url(#ntHatch)':'#00213455'} stroke={marked?'#ff8b79':'#88dccc'} strokeWidth="2.5"/>
          <path d={'M'+at(n,62)+' 175v36'} fill="none" stroke={marked?'#ffc9a9':'#8fc2bf'} strokeDasharray="6 6" strokeWidth="3" opacity=".65"/>
          <g transform={'translate('+at(n,96)+' 213)'}>
            <circle r="18" fill="#071729" stroke={marked?'#ffab98':'#79e5ce'} strokeWidth="2"/>
            {marked?<path d="M-7 -7L7 7M-7 7L7 -7" stroke="#ff9782" strokeWidth="4"/>:
              <path d="M-8 0L-2 6L9 -6" stroke="#a2ffe4" strokeWidth="4" fill="none"/>}
          </g>
          {target&&<path d={'M'+at(n,37)+' 175l-21 -23h42Z'} fill="#ffdc8a" stroke="#281322" strokeWidth="3"/>}
          <text x={at(n,216)} y="342" fontSize="21" fontWeight="bold" fill="#fff" textAnchor="middle">{n+1}</text>
        </g>;
      })}
      <g transform={'translate('+at(cue.target,0)+' 76) scale('+(fight.guardian?1.06:.86)+')'}>
        <Pincer fight={fight} phase={phase}/>
      </g>
      {event&&event.dealt>0&&<path key={state.path} className="nt-shot" d={'M'+at(lane,156)+' 265 Q320 215 '+at(event.target,0)+' 72'} stroke="#fff1a7" strokeWidth="7" strokeLinecap="round" fill="none"/>}
      <g className="nt-player" style={{transform:'translate('+at(lane,156)+'px,274px)'}}>
        <ellipse rx="55" ry="13" cy="27" fill="#00081888"/>
        <g key={state.path} className={event?.damage?'nt-hurt':'nt-glow'}><PaperBird guard={state.guarded}/></g>
      </g>
    </svg>
  </div>;
}
