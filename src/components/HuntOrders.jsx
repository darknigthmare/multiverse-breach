import React from 'react';
import './HuntOrders.css';

// React refreshes from the same HUD snapshot as the ATB bars. Reject a
// delayed command if a different telegraph has started in the meantime.
const feedback={
  ward:['Impact absorbé','Hit absorbed'],miss:['Impact subi','Hit taken'],
  block:['Riposte · +10 spécial','Counter · +10 special'],
  strike:['Frappe · −18 % PV','Strike · −18% HP'],
  rally:['Secours · +12 % PV','Rally · +12% HP'],
  risk:['Écho · −36 % PV','Echo · −36% HP']
};
const counters=[
  ['Frappe','Strike','−18 %','−18%'],
  ['Secours','Rally','+12 %','+12%'],
  ['Risque','Risk','×2','×2']
];
export default function HuntOrders({engine,lang,locked,refresh}){
  const hunt=engine.hunt;
  const {order,cursor,ticks,ward,turn,plan,rest,prey,result,step,armor}=hunt;
  const fr=lang==='fr',i=fr?0:1;
  const goal=hunt.escortOrder;
  const choice=!rest && step==='choice';
  const prompt=choice?(fr?'Riposte':'Counter'):step==='risk'?(fr?'Écho':'Echo'):fr?'Parade':'Parry';
  const objective=goal?goal.label[i]+' · '+counters[goal.pad][i]:(fr?'Ordre exécuté':'Order complete');
  const text=rest?feedback[result][i]:prompt+' · '+Math.ceil(ticks/60)+' s'+(ward?' ◆':'');
  return <section data-hunt-orders={turn} className="hunt-orders" data-rest={rest>0} data-danger={ticks<=90&&!rest}
    data-hunt-step={rest?'rest':step} data-hunt-armor={armor}
    aria-label={choice?(fr?'Choisir une riposte':'Choose a counter'):fr?'Reproduire la séquence de parade':'Match parry sequence'}>
    {plan.escort && <div className="ho-escort" role="status">{fr?'Escorte':'Escort'} {hunt.escorted}/3 · {objective}</div>}
    <div>
      <strong>{text}</strong>
      {!rest&&!choice&&<div className="ho-pattern">{order.map((k,j)=><b key={j} data-done={cursor>j} aria-current={cursor===j?'step':undefined}>{k+1}</b>)}</div>}
      <small>{rest?(fr?'Parades ':'Parries ')+hunt.blocks:choice?(fr?'Choisis un effet':'Choose an effect'):'→ '+(prey?.name||'—')}</small>
    </div>
    <div className="ho-pads">
      {plan.site.nodes.map((node,k)=><button type="button" key={k} data-hunt-pad={k} data-order={choice && goal?.pad===k || undefined}
        aria-keyshortcuts={String(k+1)} disabled={locked||!!rest||!hunt.active(engine)}
        aria-label={k+1+' · '+(choice?counters[k][i]+' '+counters[k][i+2]:node.label[i])}
        onClick={()=>{if(hunt.pick(engine,k,turn))refresh();}}>
        <b>{k+1}</b> {choice?<span>{counters[k][i]}<em>{counters[k][i+2]}</em></span>:<span>{node.label[i]}</span>}
      </button>)}
    </div>
  </section>;
}
