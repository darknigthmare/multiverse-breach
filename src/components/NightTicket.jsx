import React from 'react';
import { posts } from '../game/swallowLetters.js';
import { boarding,playTurn } from '../game/nightTrain.js';

// A portable, self-contained record. Each punch is a real turn, read left to
// right. The strip marks the lane and damage after moving, never a forecast.
export default function NightTicket({post,fight,result,i}){
  const open=result.fork==='C';
  const ink='#18263c',paper=open?'#ffe1a5':'#bdf1e6',stamp=open?'#8f3227':'#11566a';
  const serial=String(posts.indexOf(post)+1).padStart(2,'0')+' · '+fight.box+' · '+result.fork;
  const town=post.place[i],title=i?'PLATFORM ZERO':'QUAI ZÉRO';
  const caption=post.author+' · '+fight.script.name[i];
  const punches=[];
  let s=boarding(fight);
  for(const key of result.path){
    s=playTurn(fight,s,key);
    if(s.event)punches.push(s);
  }
  function save(e){
    const svg=e.currentTarget.querySelector('svg');
    const data=new XMLSerializer().serializeToString(svg);
    e.currentTarget.href='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(data);
  }
  return <a className="nt-ticket" data-night-ticket={result.fork} download={'quai-zero-'+post.id+'-'+fight.box+'-'+result.fork+'.svg'}
    onClick={save} href="#billet">
    <svg xmlns="http://www.w3.org/2000/svg" width="1000" height="404" viewBox="0 0 500 202" role="img"
      aria-label={title+' · '+town+' · '+serial} fontFamily="system-ui,sans-serif" fill={ink}>
      <path fill={paper} d="M12 0H488Q500 0 500 12V86a15 15 0 0 0 0 30V190Q500 202 488 202H12Q0 202 0 190V116a15 15 0 0 0 0-30V12Q0 0 12 0Z"/>
      <path d="M22 10H478V192H22Z M374 10V192" fill="none" stroke={stamp} strokeWidth="1.5"/>
      <path d="M382 0V202" stroke={stamp} strokeDasharray="3 6"/>
      <g fontSize="16" fontWeight="bold" fill={stamp}>
        <text x="35" y="35" letterSpacing="2">{title}</text>
        <text x="359" y="35" textAnchor="end">{serial}</text>
      </g>
      <text x="34" y="68" fontFamily="Georgia,serif" fontSize={Math.min(25,510/town.length)} fontWeight="bold">{town}</text>
      <text x="35" y="93" fontSize={Math.min(16,550/caption.length)}>{caption}</text>
      <path d="M35 113H360M35 130H360M35 147H360" stroke={stamp} opacity=".45"/>
      {punches.map((step,k)=><circle key={k} cx={43+310*k/(result.turn-1)} cy={113+17*step.lane} r={step.event.damage?6:5}
        fill={step.event.damage?'#bb3924':ink}/>)}
      <text x="35" y="177" fontFamily="monospace" fontSize="16" fontWeight="bold" letterSpacing="2">{result.path}</text>
      <g fill={stamp} textAnchor="middle" fontSize="17" fontWeight="bold">
        <text x="430" y="39">{result.hits===0?'★ ★ ★':'★'}</text>
        <g transform="translate(430 86) rotate(-8)" fill="none" stroke={stamp} strokeWidth="2">
          <circle r="35"/><circle r="30" strokeDasharray="2 3"/>
          <path d="M-25 -14L-5 -6L0 -20L5 -6L25 -14L8 4L12 20L0 9L-12 20L-8 4Z" fill={stamp}/>
          <path d="M0 -12V7L17 -8Z" fill={paper} stroke="none"/>
        </g>
        <text x="430" y="150" fontSize="24">{result.turn}</text>
        <text x="430" y="175" fontSize="14">{i?'TURNS':'TOURS'}</text>
      </g>
    </svg>
    <span>{i?'Download ticket':'Télécharger le billet'} · SVG ↓</span>
  </a>;
}
