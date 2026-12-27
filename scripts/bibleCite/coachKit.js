import { pilotActions, pilotCell, paintSeatedPilot } from '../../src/game/kart/kartPilotArt.js';
import { coachPlan } from '../../src/game/kart/kartCoachPlans.js';
import { buildCoachMesh } from '../../src/game/kart/kartCoachwork.js';
import { coachCamera, projectCoach } from '../../src/game/kart/kartCoachCamera.js';
import { paintCoach, coachMaps } from '../../src/game/kart/kartCoachLight.js';
import { coachFrame, coachPlane, composeCoach, driverRect } from '../../src/game/kart/kartCoachLayers.js';
import { rigCode } from '../../src/game/crossingParts.js';
import { packPatternArchive } from '../bibleCostumes/packPatterns.js';
import { coachModel } from './coachModel.js';
import { png, sheet } from './sheets.js';

export const coachLayers = ['all','back','backLight','driver','front','frontLight',...coachMaps];
export const coachSignal = action => action===6 ? -1 : action===5 ? 1 : 0;
const states = [['position',0],['frein',-1],['turbo',1]];
const encode = data => new TextEncoder().encode(JSON.stringify(data,null,2)+'\n');

export function coachPlate(doc, mesh, direction, size, mask, night, maps) {
  const view = projectCoach(mesh,direction,size);
  const painted = paintCoach(view,{mask,night,maps});
  const frame = coachFrame(doc,painted);
  return { frame, plates:painted.plates };
}

export function paintModel(c, sample, view, layer, action, signal) {
  const { frame, plates } = view;
  const { doc, suit, direction } = sample;
  if (coachMaps.includes(layer)) {
    c.drawImage(coachPlane(doc, plates[layer], frame.size),0,0);
    return;
  }
  let driver = null;
  if (layer === 'all' || layer === 'driver') {
    const image = sheet(doc,...pilotCell);
    const heading = (Math.round(direction)+8)%8;
    paintSeatedPilot(image.getContext('2d'),suit,heading,action);
    driver = { image, helmet:true };
  }
  composeCoach(c,frame,driver,signal,layer);
}

function coachNotes(spec, mesh) {
  const plan = coachPlan(spec);
  return { id:spec.heroId, name:spec.name, universe:spec.universe, kart:spec.kartName,
    badge:{ name:{fr:plan.fr,en:plan.en}, mark:plan.mark, fin:plan.fin },
    model:plan.model, file:spec.heroId+'.glb', driverAnchor:mesh.driverAnchor,
    palette:[spec.color,spec.accent,spec.detailColor], triangles:mesh.positions.length/9,
    parts:mesh.parts.map(p=>({ id:p.id, kind:p.kind, pivot:p.pivot, steering:p.steering, radius:p.radius })),
    recognition:spec.vehicleIdentity.recognition, references:spec.vehicleIdentity.sourceUrls };
}

const instructions = `Multiverse Breach · Carrosseries
Le GLB est en mètres, +Y en haut, -Z vers l'avant. Les normales et les couleurs
linéaires proviennent du modèle en course. Chaque roue tourne sur son axe X
local. Le nœud parent porte le pivot de direction sur Y. Une boucle de roulement
parcourt une circonférence à 1 m/s. Le disque en suspension n'a pas de roues.
Le nœud pilotSeat accueille un sprite indépendant. Les trois états de feux
utilisent KHR_materials_variants. Un éditeur sans cette extension montre
l'état choisi à l'export. Le pilote reste en 2D et n'est pas inclus dans le GLB.

The GLB uses metres, +Y up, -Z forward, linear vertex colours. Each wheel
spins around local X under a Y steering pivot. One loop rolls one circumference
at 1 m/s. The hovering disc has no wheels. Attach your separate 2D driver at
pilotSeat. Engines without KHR_materials_variants show the selected lights.
`;

export async function fleetArchive(records, progress) {
  const entries = [], files = [];
  for (const [index,{car}] of records.entries()) {
    await progress(index,records.length);
    const mesh = buildCoachMesh(car);
    files.push(coachNotes(car,mesh));
    entries.push([car.heroId+'.glb',coachModel(car,mesh)]);
  }
  entries.push(['index.json',encode(files)],['lire.txt',new TextEncoder().encode(instructions)]);
  await progress(records.length,records.length);
  return packPatternArchive(entries);
}

function spritesGuide(size) {
  return `
Chaque case mesure ${size} × ${size} px. Les directions suivent le sens du jeu,
du dos au profil droit, puis de face et au profil gauche. Assemble dans l'ordre
les cinq couches de index.json. Les trois planches pilote répartissent les neuf
manœuvres sur trois lignes chacune. Les fichiers de feux contiennent la lumière
seule. Un angle peut laisser un calque vide quand une pièce en cache une autre.
Le fichier vue.png réunit les huit angles dans la manœuvre sélectionnée.

La normale pointe à droite (+X), en haut (+Y) et vers la caméra (+Z). La profondeur
est en mètres dans l'axe de visée, avec zéro au gris moyen. Le pavage ORM stocke
l'occlusion en rouge, la rugosité en vert et le métal en bleu. Les cartes de
matière sont des projections de la coque seule et ne sont pas un dépliage UV.

Each cell is ${size} px square. Use the five layers in index.json from back to
front, in the same column. Three pilot sheets have three rows each. Lamps are
separate. Empty areas represent actual occlusion. The assembled sheet vue.png
shows the selected action. Normals are view space (+Y up, +Z towards camera).
Depth in metres is (6 * channel / 255) - 3. ORM packs occlusion, roughness and
metalness in RGB. Material sheets are body projections, not UV textures.
`;
}

function plateJobs(action) {
  const jobs = [['vue','all',[action]], ['dos','back',[0]], ['avant','front',[0]]];
  for (const [part,plane] of [['dos','backLight'],['avant','frontLight']]) {
    for (const [key,signal] of states) jobs.push([part+'-'+key,plane,[0],signal]);
  }
  for (let j=0; j<3; j++) jobs.push(['pilote-'+j,'driver',[j*3,j*3+1,j*3+2]]);
  for (const map of coachMaps) jobs.push([map,map,[0]]);
  return jobs;
}

export async function kartArchive({doc, spec, mesh, suit, action, mask, night, size}, progress) {
  const jobs = plateJobs(action);
  const views = [], columns = [], entries = [];
  const count = jobs.length+8;
  for (let direction=0; direction<8; direction++) {
    await progress(direction,count);
    views.push(coachPlate(doc,mesh,direction,size,mask,night,true));
    const camera = coachCamera(mesh,direction,size);
    const rect = driverRect(camera,{helmet:true});
    columns.push({direction, degrees:direction*45, pin:camera.pin, seat:camera.seat.slice(0,2), pilot:rect});
  }
  for (const [i,[name,layer,actions,signal]] of jobs.entries()) {
    await progress(i+8,count);
    const canvas = sheet(doc,size*8,size*actions.length), c = canvas.getContext('2d');
    for (let direction=0; direction<8; direction++) for (const [row,pose] of actions.entries()) {
      c.save();
      c.translate(direction*size,row*size);
      paintModel(c,{doc,suit,direction},views[direction],layer,pose,signal ?? coachSignal(pose));
      c.restore();
    }
    entries.push([name+'.png',await png(canvas)]);
    canvas.width = canvas.height = 1;
  }
  const info = {
    ...coachNotes(spec,mesh), cell:[size,size], suit:suit.id, rig:rigCode(suit.rig),
    action, mask, night, columns, depthMetres:'6 * grey / 255 - 3',
    maps:coachMaps.map(name=>name+'.png'),
    actions:pilotActions.map(([fr,en],index)=>{
      const state = states.find(([,value])=>value===coachSignal(index))[0];
      return { index,fr,en,state,layers:[
        ['dos.png',0], ['dos-'+state+'.png',0], ['pilote-'+Math.floor(index/3)+'.png',index%3],
        ['avant.png',0], ['avant-'+state+'.png',0]
      ] };
    })
  };
  const notes = instructions+spritesGuide(size);
  entries.push([info.file,coachModel(spec,mesh,coachSignal(action))],
    ['index.json',encode(info)], ['lire.txt',new TextEncoder().encode(notes)]);
  await progress(count,count);
  return packPatternArchive(entries);
}
