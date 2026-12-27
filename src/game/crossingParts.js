export const crossingParts=[
  [
    ['Balises droites','Upright antennae'],['Nageoires','Fins'],['Calotte de fonderie','Foundry cap'],
    ['Auréole facettée','Faceted halo'],['Cornes recourbées','Curved horns'],['Balises ouvertes','Splayed antennae'],
    ['Ailettes doubles','Split fins'],['Diadème à crans','Notched diadem'],['Pointes de garde','Guard spikes'],
    ['Coiffe à pans','Folded crown'],['Auréole blindée','Armoured halo'],['Cimier de vent','Windswept crest']
  ],[
    ['Double vigie','Twin beacons'],['Voile de poupe','Stern sail'],['Cadran à rayons','Spoked dial'],
    ['Trois feuilles','Triple leaf'],['Faisceau de sondes','Probe array'],['Réservoirs jumeaux','Twin tanks'],
    ['Anneau orbital','Orbital ring'],['Éventail de lames','Vane array'],['Carapace','Carapace'],
    ['Deux rubans','Twin ribbons'],['Trois sceaux','Three seals'],['Archives pliantes','Folding archive']
  ],[
    ['Diapason des marées','Tide fork'],['Crochet','Hook'],['Lanterne','Lantern'],['Compas','Compass'],
    ['Riveteuse','Riveter'],['Navette de tissage','Weaving shuttle'],['Éventail','Fan'],['Pavois','Shield']
  ]
];
export function crossingLabels(item,lang='fr'){
  return crossingParts.map((row,i)=>row[item.rig[i]][lang==='fr'?0:1]);
}

// The same three numbers can travel between the pattern book and the game.
// No colour, guild mark, seam phase, name, or character ID is imported.
export function rigCode(rig) {
  return [rig[0]+1,rig[1]+1].map(n=>String(n).padStart(2,'0')).join('-')+'-'+(rig[2]+1);
}
export function readRigCode(value) {
  if(typeof value!=='string'||value.length!==7||!/^\d\d-\d\d-\d$/.test(value))return null;
  const rig=value.split('-').map(x=>Number(x)-1);
  return rig.every((part,i)=>part>=0&&part<crossingParts[i].length)?rig:null;
}
export function fitRig(stock,code) {
  const parts=readRigCode(code);
  if(!parts||code===rigCode(stock.rig))return stock;
  return Object.freeze({...stock,rig:Object.freeze([...parts,stock.rig[3]]),fitting:code});
}

// A woven field pass. The square at (25,25) is the same 5x5 inlay worn
// on the shell. Keep transparent margins around its pointed lower hem.
export function paintWovenBadge(c,mark,colours){
  const {ink,mid,bright,rim,shade,light,wire}=colours;
  const scale=Math.min(c.canvas.width,c.canvas.height)/100;
  c.save();
  c.setTransform(scale,0,0,scale,0,0);
  c.clearRect(0,0,100,100);
  c.lineJoin='round';
  function shield(d,fill,edge,width){
    c.beginPath();
    c.moveTo(50,5+d);
    c.lineTo(90-d,14+d);c.lineTo(90-d,62);
    c.quadraticCurveTo(87-d,80-d,50,95-d);
    c.quadraticCurveTo(13+d,80-d,10+d,62);
    c.lineTo(10+d,14+d);c.closePath();
    c.fillStyle=fill;c.fill();
    c.strokeStyle=edge;c.lineWidth=width;c.stroke();
  }
  shield(0,shade,ink,3);
  shield(2.4,mid,rim,2);
  shield(6,ink,bright,1);
  c.setLineDash([2.5,2.4]);shield(9,shade,wire,1.35);c.setLineDash([]);
  c.save();c.clip();c.lineWidth=.85;
  for(let i=0;i<75;i++){
    c.strokeStyle=i%2?ink+'47':rim+'28';
    c.beginPath();c.moveTo(i*2-50,86);c.lineTo(i*2+10,9);c.stroke();
  }
  c.restore();
  for(let y=0;y<5;y++)for(let x=0;x<5;x++){
    if(!(mark[y]&(1<<(4-x))))continue;
    const u=25+x*10,v=25+y*10;
    c.fillStyle=ink;c.fillRect(u,v+1,10,10);
    c.fillStyle=y<2?light:wire;c.fillRect(u+.25,v+.25,9.5,9.5);
    c.fillStyle='#ffffffad';c.fillRect(u+.25,v+.25,9.5,1.2);
    c.fillStyle=ink+'4f';
    for(let i=0;i<4;i++)c.fillRect(u+1+i*2.35,v+2,.85,7);
  }
  c.restore();
}
