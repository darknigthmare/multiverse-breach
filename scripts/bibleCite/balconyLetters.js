import { getKartUniverseTracks } from '../../src/game/kart/kartTracks.js';
import { checkLap } from '../../src/game/kart/balconyBook.js';
import { postLap,postStamps } from '../../src/game/kart/balconyPost.js';
import { exportBalconyLap } from '../../src/game/kart/balconyEcho.js';
import gold from '../kart/balconyGold.json' with {type:'json'};

function cell(value){
  const text=String(value);
  return '"'+(/^[=+@\-\s]/.test(text)?"'":'')+text.replaceAll('"','""')+'"';
}

// Rebuild and replay both records before distributing them. Stable ASCII
// filenames keep them usable on case-insensitive and older filesystems.
export function balconyLetters(){
  const encode=new TextEncoder(),files=[];
  const row=items=>items.map(cell).join(';');
  const index=[row(['Quartier','Circuit','Fichier','Type','Points sur 900','Temps en centièmes','Identifiant'])];
  const tracks=Object.values(getKartUniverseTracks()).sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
  for(const [i,t] of tracks.entries()){
    const key=t.id.slice(-8);
    const courier=postLap(t.id);
    const star=checkLap(t.id,gold[key]);
    if(!courier||!postStamps(t.id,{best:star,quick:star}).every(Boolean))throw Error('Missing race '+t.id);
    for(const [name,lap] of [['courrier',courier],['timbres',star]]){
      const base=String(i+1).padStart(3,'0')+'-'+t.id.slice(5,-9)+'-'+name+'.json';
      files.push([base,encode.encode(exportBalconyLap(t.id,lap))]);
      index.push(row([t.universe,t.name.fr,base,name,lap.points,Math.round(lap.frames*100/60),t.id]));
    }
  }
  if(files.length!==1050)throw Error('Incomplete collection');
  files.push(['index.csv',encode.encode('\ufeff'+index.join('\r\n')+'\r\n')]);
  files.push(['LIRE.txt',encode.encode([
    'MULTIVERSE BREACH   /   Les neuf balcons',
    '',
    '1. Décompresse ce dossier. Retrouve ton quartier dans index.csv.',
    '2. Dans Les neuf balcons, sélectionne ce circuit au stand.',
    '3. Choisis Ouvrir un défi puis l’un des deux fichiers JSON du quartier.',
    '4. Voir le tour montre la trajectoire. Piloter te laisse prendre le volant.',
    '',
    'courrier    Le temps de référence à battre en passant les neuf balcons.',
    'timbres     Un tour qui obtient les trois timbres. Ce fichier montre une solution.',
    '',
    'À 60 Hz. Les positions et les scores sont recalculés à partir des commandes.',
    'Une relecture ne donne aucun timbre et ne remplace jamais ton record.',
    '',
    'NINE BALCONIES',
    'Unzip, find a district in index.csv, select that course at the pit,',
    'then Open challenge. Select a JSON file for the course and press View lap or Drive.',
    'courrier is the reference. timbres is one possible three-stamp lap.',
    'Playing a recording never earns a stamp or replaces your own best.',
    ''
  ].join('\n'))]);
  return files;
}
