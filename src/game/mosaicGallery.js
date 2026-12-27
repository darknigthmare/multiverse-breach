import { galleryPlans } from './mosaicGalleryPlans.js';

// Family, three local jobs and the three materials on the workbench.
// The chosen direction exchanges the two customers at the end stalls.
export const galleryTrades=[
  [['Atelier des pièces','Parts workshop'],['Réparatrice','Repairer'],['Tourneur','Machinist'],['Livreuse','Courier'],
    ['Rivet','Rivet'],['Courroie','Belt'],['Pignon','Cog']],
  [['Chambre des marées','Tide room'],['Pilote','Pilot'],['Voilier','Sailmaker'],['Éclusière','Lock keeper'],
    ['Écoute','Sheet'],['Gaffe','Boat hook'],['Boussole','Compass']],
  [['Cabinet des archives','Archive office'],['Copiste','Scribe'],['Relieur','Binder'],['Archiviste','Archivist'],
    ['Parchemin','Parchment'],['Plume','Quill'],['Cire','Wax']],
  [['Loge des rites','Ritual lodge'],['Veilleuse','Warden'],['Ciseleur','Engraver'],['Officiante','Celebrant'],
    ['Encens','Incense'],['Ruban','Ribbon'],['Clochette','Bell']],
  [['Serre suspendue','Hanging nursery'],['Pépiniériste','Grower'],['Herboriste','Herbalist'],['Jardinière','Gardener'],
    ['Bulbe','Bulb'],['Bouture','Cutting'],['Graine','Seed']],
  [['Bureau des sondes','Probe office'],['Astronome','Astronomer'],['Opticien','Optician'],['Navigatrice','Navigator'],
    ['Prisme','Prism'],['Filtre','Filter'],['Lentille','Lens']],
  [['Régie des spectacles','Stage control'],['Éclairagiste','Lighting lead'],['Régisseur','Stage manager'],['Accordeuse','Tuner'],
    ['Diapason','Tuning fork'],['Bobine','Reel'],['Micro','Mic']],
  [['Salle des machines','Engine room'],['Chauffeuse','Stoker'],['Ajusteur','Fitter'],['Contremaîtresse','Forewoman'],
    ['Soupape','Valve'],['Piston','Piston'],['Joint','Seal']],
  [['Bureau de nuit','Night office'],['Standardiste','Operator'],['Technicien','Technician'],['Messagère','Messenger'],
    ['Clé','Key'],['Fusible','Fuse'],['Batterie','Battery']],
  [['Loge de garde','Watch lodge'],['Sentinelle','Sentry'],['Fourrier','Quartermaster'],['Éclaireuse','Scout'],
    ['Lanière','Strap'],['Sifflet','Whistle'],['Signal','Flare']]
];

// Two rows of three bits around each bay's axis. Leave the cross aisles
// open between bays and keep the three customer tiles one step from a desk.
export const footprints={
  w:[7,7],p:[5,5],k:[7,2],o:[2,7],r:[3,6],f:[2,5],s:[3,3],u:[3,4],
  t:[5,0],g:[2,2],l:[1,4],m:[6,1],d:[6,3],h:[4,1],v:[0,5]
};
export const galleryStair=9*17+8;

export function makeGallery(plan){
  const [theme,grid]=galleryPlans[plan.room.world];
  const cells=Array(17*11).fill('#'),stalls=[],features=[];
  for(let y=1;y<=9;y++)for(let x=1;x<=15;x++)cells[y*17+x]='.';
  for(const [j,key] of [...grid.replaceAll('/','')].entries()){
    const top=1+3*Math.floor(j/3),x=3+5*(j%3),p=top*17+x;
    const k='ABC'.indexOf(key);
    if(k>=0){
      cells[p-1]=cells[p]=cells[p+1]='desk';
      stalls[k]={at:p+17,actor:p,k,job:galleryTrades[theme][k+1],place:plan.shops[k].label};
    }else{
      for(const [row,mask] of footprints[key].entries())for(let d=0;d<3;d++){
        if(!(mask&(4>>d)))continue;
        const at=p+d-1+17*row;
        cells[at]=key;
        features.push({key,at});
      }
    }
  }
  return {theme,grid,cells,stalls,features,trade:galleryTrades[theme]};
}

export function galleryGoal(gallery,s){
  const n=s.favor||0;
  if(n===4)return {at:galleryStair,ready:true,stair:true};
  const k=n===0?2*s.wing:n===3?2-2*s.wing:1;
  return {...gallery.stalls[k],ready:true};
}

export function galleryAction(room,s,key){
  const goal=galleryGoal(room.gallery,s),turn=s.turn+1;
  if(s.court.at!==goal.at || goal.stair)return s;
  if(s.favor===2){
    if(key!==String(1+s.order))return s;
    return {...s,turn,favor:3};
  }
  if(key!=='E')return s;
  if(!s.favor)return {...s,turn,favor:1,order:(room.phase+s.turn+s.wing)%3};
  return {...s,turn,favor:s.favor+1};
}
