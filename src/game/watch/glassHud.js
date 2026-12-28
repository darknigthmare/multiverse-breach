import { mismatch,restoredGlass } from './glassPieces.js';

const location=i=>'ABCDEFGHI'[i%9]+(1+Math.floor(i/9));
function pane(canvas,grid,name,color,flagged=[],ghost=null){
  const c=canvas.getContext('2d'),lit=[];
  c.fillStyle='#061725';
  c.fillRect(0,0,270,270);
  for(let i=0;i<81;i++){
    const u=i%9,v=Math.floor(i/9),bit=1<<(8-u);
    const x=30*u+3,y=30*v+3,on=grid[v]&bit;
    c.fillStyle=on?color:ghost&&(ghost[v]&bit)?'#446075':'#193042';
    c.fillRect(x,y,24,24);
    if(on){
      c.fillStyle='#ffffffb0';c.fillRect(x+1,y+1,22,3);
      c.fillStyle='#07172736';c.fillRect(x+1,y+20,22,3);
      lit.push(location(i));
    }
    if(flagged.includes(i)){
      c.lineWidth=5;c.strokeStyle='#ff876d';c.strokeRect(x,y,24,24);
    }
  }
  canvas.setAttribute('role','img');
  canvas.setAttribute('aria-label',name+' · '+(lit.join(', ')||'0'));
}

export function glassHud(refs,set,k){
  const t=(fr,en)=>k?en:fr;
  let previous='',last;
  return function update(room,visit){
    const {state,face,plaque,feedback}=visit;
    const {panels}=visit.pieces;
    const id=[plaque,face,state.lit,feedback,state.finish].join('/');
    if(previous===id&&last===room)return;
    previous=id;last=room;
    const finished=restoredGlass(room,state.lit),title=t('Vitrail','Window');
    if(state.finish) pane(refs.restored,finished,title,'#77f1d0');
    if(plaque<0)return;
    const {pattern,sides}=panels[plaque];
    const current=sides[face];
    const fitted=Boolean(state.lit&(1<<plaque)),hint=feedback==='compare';
    const diff=mismatch(current,pattern);
    const markers=hint?diff:feedback==='miss'?diff.slice(0,1):[];
    const label='Face '+(face+1);
    set('faceName',label);
    pane(refs.wanted,pattern,t('Modèle','Pattern'),'#ffd686',markers);
    pane(refs.shown,current,label,'#8ef6e6',markers);
    pane(refs.fitted,finished,title,'#8ef6e6',[],visit.pieces.mark);
    set('captionText',fitted?
      state.lit===15?t('Vitrail complet. Reviens signer au pupitre.','Window complete. Sign at the console.'):
        t('Fragment posé. Rejoins le prochain établi.','Pane fitted. Go to the next bench.'):
      hint?diff.length?t('Carreaux différents · ','Different panes · ')+diff.length:t('Les deux motifs coïncident.','The two patterns match.'):
      feedback==='miss'?t('Écart en ','Mismatch at ')+location(diff[0])+t('. Tourne le socle.','. Turn the base.'):
        t('Tourne le socle pour retrouver le modèle.','Turn the base to match the pattern.'));
  };
}
