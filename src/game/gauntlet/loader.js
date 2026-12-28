// A removable ceramic cell. The left glove cups the terminal while the
// exposed collars retract. Neither hand moves independently of reload ticks.
export function loader(part,arm,drive) {
  arm.rod([-3.1,-.38,6.42],[-5.44,-.38,6.42],2.65,'deep',10,2.38);
  arm.rod([-5.43,-.38,6.42],[-5.81,-.38,6.42],2.57,'brass',10,2.35);
  const cell=part('cell','tool',[-5.77,-.38,6.42],arm);
  const ring=(x,len,r,t,cap=r)=>cell.rod([x,-.38,6.42],[x-len,-.38,6.42],r,t,10,cap);
  ring(-2.87,4,1.67,'glass');
  for(const x of [-3.02,-4.13,-5.24]) ring(x,.43,1.81,'fire');
  ring(-6.19,.84,2.08,'mid',1.96);
  ring(-7.03,.22,1.89,'wire');
  ring(-7.25,.36,1.71,'deep',1.49);
  ring(-7.61,.12,1.24,'brass');
  ring(-7.73,.14,.95,'ink');
  // Tool code is also engraved on the accessible end cap.
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4, y=-.38+.715*Math.sin(a), z=6.42+.715*Math.cos(a);
    cell.rod([-7.8,y,z],[-7.96,y,z],.18,i===drive?'core':'mid',5);
  }
  const left=part('loader','loader',[0,0,0],arm);
  left.band(9.2,34,0,-.17,4.43,3.8,'shade',1.49,-4.1,10);
  for(let i=0;i<4;i++) {
    left.band(9.1+i*3.58,12.41+i*3.58,0,-i*.58,4.47+i*.37,3.91+i*.3,
      i%2?'mid':'deep',1.056,-.59);
  }
  left.band(9,9.89,0,0,4.63,3.97,'rim');
  left.band(8.43,9.01,0,0,4.5,3.74,'brass');
  left.box(0,0,6.5,8.52,4.6,6.36,'deep',.83,'rim');
  left.box(0,2.15,6.5,7.44,1.19,4.71,'mid',.4,'brass');
  for(let i=0;i<4;i++) {
    const x=(i-1.5)*1.99, y=i===0||i===3?.48:.76, z=i===0||i===3?1.4:.77;
    left.rod([x,y,4.67],[x,y+1.01,z],1.07,'rim',7,.96);
    left.rod([x,y+1.01,z],[x,y+1.02,z-2.6],.97,'mid',7,.79);
    left.box(x,y+1.79,z+.88,1.53,.61,2.78,'brass',.21);
    left.box(x,y+2.09,z+.88,1.18,.19,.51,'wire',0);
  }
  left.rod([2.94,-1.13,5.64],[3.3,-1.53,1.77],1.49,'rim',7,1.14);
  left.rod([3.3,-1.53,1.77],[.7,-2,-1.12],1.14,'mid',7,.97);
}
