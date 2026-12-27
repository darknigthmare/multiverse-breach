import { stationBay, stationGoal } from '../game/mosaicArcadesStation.js';

export function stationText(plan,s,lang){
  const fr=lang==='fr',t=(a,b)=>fr?a:b;
  const g=stationGoal(plan,s),hall=s.level==='hall';
  const step=!s.ticket?0:s.stop==null?1:!s.tool?2:!s.repaired?3:4;
  const shift=g.shift;
  const shifts=[t('Guichet','Desk'),t('Inspection','Inspection'),t('Pause','Break'),t('En route','Walking')];
  const clock=shift?shifts[shift.duty]+' · '+shift.remaining+' t':'';
  const location=plan.shops[g.dest??g.stop?.k??stationBay(s)].label[fr?0:1];
  const wait=t('Attendre','Wait'),turns=g.wait===1?t('1 tour','1 turn'):g.wait+' '+t('tours','turns');
  const tasks={
    ticket:[t('Billet','Ticket'),t('Receveuse','Conductor')+' · '+clock,
      t('Demande un billet pour les trois arrêts.','Ask for a pass to all three stops.')],
    up:[t('Remonter','Go up'),t('Halle','Hall'),s.repaired?
      t('Courant rétabli. Termine ta livraison pour valider la ligne.','Power restored. Finish the delivery to log the line.'):
      t('Prends un billet dans la halle.','Get a ticket in the hall.')],
    down:[t('Descendre','Go down'),t('Quais','Platforms'),s.stop==null?
      t('Billet validé. Descends au quai pour prendre la navette.','Ticket validated. Take the stairs to the shuttle.'):
      t('Redescends au quai pour rétablir le courant.','Go back to the platform to restore power.')],
    ride:[g.wait?wait:t('Embarquer','Board'),t('Vers ','To ')+location,g.wait?
      t('Départ dans ','Departs in ')+turns+t('. Attends avec T.','. Wait with T.'):
      t('1 à 3 · trajet direct. 4 à 6 · pilote et capte les trois lentilles.','1–3 · direct trip. 4–6 · take the controls and collect all three lenses.')],
    tool:[t('Parler','Talk'),t('Aiguilleur','Signal operator')+' · '+clock,
      t('Panne à l’arrêt ','Outage at stop ')+(s.stop+1)+t('. Récupère le fusible.','. Get a fuse.')],
    repair:[g.wait?wait:t('Réparer','Repair'),t('Relais','Relay')+' · '+location,g.wait?
      t('Surtension. Coupure dans ','Power surge. Safe in ')+turns+'.':
      t('Insère le fusible pendant la coupure !','Fit the fuse while the power is off!')],
    leave:[t('Sortir','Exit'),t('Vers les Arcades','Back to the Arcades'),
      t('Ligne rétablie. Termine la livraison pour garder ton insigne.','Line restored. Finish the delivery to keep the badge.')]
  };
  const [task,name,notice]=tasks[g.kind];
  return {task,name,notice,step,action:g.action,worker:g.worker,activity:hall?t('Halle','Hall'):t('Quai','Platform'),
    guide:hall?t('N · rue. H · quais. Le billet reste valable pendant toute la tournée.',
      'N · street. H · platforms. Your pass lasts the entire trip.'):
      t('N · embarcadère. H · halle. Le phare des toits permet de voyager sans attendre.',
        'N · boarding. H · hall. Light the rooftop beacon to skip waiting.')};
}
