import { meshBuilder,addBox,addQuad,addSphere,mergePlaced } from './kartMeshPrimitives.js';
import { paintStartPanels } from './kartFrontageMesh.js';
import { sculptGantry } from './kartGantryCrowns.js';
import { colorRgba } from './kart3DMath.js';

export function startGantry(track,environment,plan){
  const half=track.roadWidth/2,signs=meshBuilder();
  const gate = meshBuilder();
  for (const side of [-1, 1]) {
    const x = side * (half + 10);
    addBox(gate, x, -14, 0, 9, 75, 8, '#273a53');
    addBox(gate, x, 0, 0, 12, 12, 10, '#344a60');
    addBox(gate, x - side * 4.5, 10, 0, 1.8, 43, 8, environment.shoulder);
  }
  addBox(gate, 0, 55, 0, track.roadWidth + 30, 10, 8, '#25374b');
  for (const y of [55, 64]) addBox(gate, 0, y, 0, track.roadWidth + 30, 1.3, 8.4, environment.shoulder);
  for (let i = -6; i <= 6; i++) {
    for (let j = 0; j < 2; j++) {
      addBox(gate, i * 3.6, 56.5 + j * 3.5, 0, 3.6, 3.5, 8.4, (i + j) % 2 ? '#162332' : '#edfaff');
    }
  }
  if(plan){
    const {frame,stone,tip}=plan;
    paintStartPanels(signs,half);
    for(const sign of [-1,1]){
      const x=sign*(half+10);
      addBox(gate,x,11,0,10,3,11,frame);
      addBox(gate,x,44,0,11,5,11,frame);
      addBox(gate,x,65,0,14,4,10,stone);
      addBox(gate,x,69,0,7,3,7,environment.accent);
      const flag=x+sign*24;
      addBox(gate,x+sign*11.5,60,0,26,2,2,frame);
      for(const z of [-1,1]){
        addQuad(gate,[x+sign*9,59,z],[flag,59,z],[flag,36,z],[x+sign*9,28,z],stone);
        addQuad(gate,[x+sign*9,41,z*1.1],[flag,49,z*1.1],[flag,44,z*1.1],[x+sign*9,36,z*1.1],tip);
      }
      for(let j=0;j<3;j++){
        const pad=sign*(29+j*7);
        addQuad(gate,[pad,61,4.2],[pad+sign*4,61,4.2],[pad+sign*1,57,4.2],[pad-sign*3,57,4.2],environment.accent);
      }
    }
  }
  if(plan){
    const carving=meshBuilder(),insignia=meshBuilder();
    sculptGantry(carving,insignia,track,environment,plan);
    addBox(gate,0,65,0,55,2.4,8.5,plan.frame);
    addBox(gate,0,67,0,49,1.3,9.3,environment.accent);
    mergePlaced(gate,carving,0,68,0);
    mergePlaced(signs,insignia,0,68,0);
    // Values 2, 3 and 4 identify the three solid starting lights. The
    // vertex programme resolves them without changing the shadow mesh.
    addBox(gate,0,45,0,36,10,7,'#102438');
    for(let i=0;i<3;i++){
      const x=(i-1)*11;
      addSphere(gate,x,50,0,4.87,4.87,5.57,'#405369',10,4);
      for(const dir of [-1,1]){
        addSphere(gate,x,50,dir*4.29,3.54,3.54,2.4,colorRgba('#263846',2+i),10,4);
      }
    }
  }
  return {gate,signs};
}
