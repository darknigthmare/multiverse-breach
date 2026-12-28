import { courtGlass } from '../mosaicCourtGlass.js';
import { watches } from './round.js';

const bayNames=[
  ['Maquette','Vitrail','Transmission','Pupitre'],
  ['Scale model','Stained glass','Gear train','Console']
];

export function displayLabels(plan,room,k){
  const {post}=room,fr=!k,t=(a,b)=>fr?a:b;
  const {notes}=plan.street.view;
  const note=notes?.[post.index];
  const art=courtGlass(plan.world);
  let glass=0;
  for(const row of art)for(let bit=1;bit<512;bit*=2)if(bit&row)glass++;
  const device=watches[post.code];
  const rules=device.gears.map((row,i)=>{
    const drivers=row.flatMap((n,j)=>n?[device.parts[j][k]+' '+(n>0?'+':'−')+Math.abs(n)]:[]);
    return ['I','II','III'][i]+' → '+drivers.join(', ');
  });
  const locale=note?t(note.fr,note.en)+'. '+t(note.noteFr,note.noteEn):plan.street.final[k];
  return {
    names:bayNames[k],
    titles:[post.name[k],plan.world,device.name[k]],
    notes:[
      room.card.note[k],
      t(glass+' éclats éclairés. ',glass+' lit panes. ')+locale,
      t('Un cran à droite par molette. ','One clockwise notch per dial. ')+rules.join(' · ')
    ]
  };
}
