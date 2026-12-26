import React from 'react';
import './HuntOrders.css';

// React refreshes from the same HUD snapshot as the ATB bars. Reject a
// delayed command if a different telegraph has started in the meantime.
export default function HuntOrders({engine,lang,locked,refresh}){
  const hunt=engine.hunt;
  const {order,cursor,ticks,ward,turn,plan,rest,prey,result}=hunt;
  const fr=lang==='fr';
  const i=fr?0:1;
  const outcome=result==='ward'?(fr?'Impact absorbé':'Hit absorbed'):result==='miss'?(fr?'Impact subi':'Hit taken'):(fr?'Riposte · +10 spécial':'Counter · +10 special');
  const text=rest?outcome:(fr?'Parade':'Parry')+' · '+Math.ceil(ticks/60)+' s'+(ward?' ◆':'');
  return <section data-hunt-orders={turn} className="hunt-orders" data-rest={rest>0} data-danger={ticks<=90&&!rest}
    aria-label={fr?'Reproduire la séquence de parade':'Match parry sequence'}>
    <div>
      <strong>{text}</strong>
      {!rest&&<div className="ho-pattern">{order.map((k,j)=><b key={j} data-done={cursor>j} aria-current={cursor===j?'step':undefined}>{k+1}</b>)}</div>}
      <small>{rest?(fr?'Parades ':'Parries ')+hunt.blocks:'→ '+(prey?.name||'—')}</small>
    </div>
    <div className="ho-pads">
      {plan.site.nodes.map((node,k)=><button type="button" key={k} data-hunt-pad={k}
        aria-keyshortcuts={String(k+1)} disabled={locked||!!rest||!hunt.active(engine)}
        onClick={()=>{if(hunt.pick(engine,k,turn))refresh();}}>
        <b>{k+1}</b> <span>{node.label[i]}</span>
      </button>)}
    </div>
  </section>;
}
