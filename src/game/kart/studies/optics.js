import {ends} from '../kartMonumentKit.js';

function globe(k,shade){
  const {drum,ball,rim,deep}=k;
  drum(0,0,0,36,7,deep,31);
  drum(0,7,0,24,7,rim,29);
  ball(0,55,0,45,43,45,shade,16,10);
}

function instrument(k,glass){
  const {box,hoop,drum,ball,rail,rim,deep,mint,dark,metal,amber}=k;
  drum(0,0,0,42,8,deep,38);
  if(glass){
    hoop(0,43,0,31,34,10,37,metal,16,Math.PI*.38,Math.PI*1.52);
    rail([18,48,0],[-4,94,0],9,dark);
    rail([21,44,0],[17,53,0],10,mint);
    rail([-2,90,0],[-6,98,0],12,amber);
    box(4,27,0,67,6,56,rim);
    drum(9,8,0,13,16,metal,15);
    box(12,33,0,29,2,23,mint);
  }else{
    drum(0,8,0,4,50,metal,4);
    hoop(0,68,0,36,25,5,14,amber,16,Math.PI,Math.PI*2);
    ball(0,76,0,26,23,26,rim,9,6);
    for(let i=0;i<4;i++)drum(0,68+i*4,0,26,1.8,dark,26,10);
    box(0,55,0,14,12,22,deep);
    box(0,58,-11,6,5,3,mint);
  }
}

function phone(k,booth){
  const {box,pair,deep,metal,amber,dark,mint}=k;
  const red=booth?'#c23931':metal;
  box(0,0,0,83,6,84,dark);
  box(0,5,0,63,78,61,deep);
  for(const a of ends){
    for(const z of ends)box(a*32,0,z*31,7,88,7,red);
    for(let j=0;j<4;j++)box(0,14+j*14,a*33,56,11,3,booth?mint:amber);
    box(0,13,a*35,4,58,2,red);
  }
  box(0,71,0,73,4,79,red);
  box(0,74,0,67,12,66,deep);
  pair(7,0,75,0,62,10,68);
  k.taper(0,86,0,81,12,79,.74,red);
}

function car(k,paint,forHire=false){
  const {box,hoop,taper,pearl,deep,dark}=k;
  box(0,9,0,96,16,60,paint);
  box(0,6,0,99,5,61,dark);
  taper(-4,25,0,56,19,58,.68,deep);
  box(-4,43,0,40,4,41,paint);
  if(forHire)box(-4,47,0,16,5,19,pearl);
  for(const a of ends)for(const z of ends){
    hoop(a*31,9,z*30,10,9,6,7,dark,12);
    box(a*31,6,z*30,8,7,9,pearl);
    box(a*47,14,z*21,4,7,13,a>0?pearl:'#dc3838');
    if(forHire)for(let j=0;j<4;j++)box(a*(j*5+.5),19,z*30,5,4,2,j%2?dark:pearl);
  }
}

export const optics={
  phone:k=>phone(k,true),hutch:k=>phone(k,false),
  sphere:k=>globe(k,k.mint),eclipse:k=>globe(k,'#15141c'),
  scope:k=>instrument(k,true),mic:k=>instrument(k,false),
  cinema(k){
    const {box,hoop,pair,rail,deep,metal,dark,amber,rim}=k;
    box(0,0,0,95,12,84,dark);
    for(const a of ends){
      rail([a*33,6,0],[a*18,41,0],4,metal);
      hoop(a*22,77,-3,20,20,6,18,amber,14);
      hoop(a*22,77,-4,9,9,7,20,rim,10);
      box(a*22,52,0,4,22,6,deep);
    }
    box(-7,33,0,69,32,55,deep);
    box(34,40,0,14,17,29,metal);
    box(44,37,0,8,23,36,amber);
    pair(5,-9,36,0,50,26,56);
  },
  tape(k){
    const {box,hoop,pair,amber,metal,deep,dark}=k;
    box(0,0,0,98,67,47,dark);
    box(0,67,0,93,15,49,metal);
    pair(7,0,68,0,88,12,50);
    for(const z of ends){
      box(0,19,z*23,81,33,4,deep);
      for(const x of ends)hoop(x*26,35,z*24,13,12,8,6,amber,14);
      box(0,29,25*z,16,14,4,dark);
    }
  },
  coffee(k){
    const {box,pair,drum,metal,deep,amber,dark,pearl,mint}=k;
    box(0,0,0,90,97,74,deep);
    box(0,0,0,94,8,79,dark);
    box(0,10,-34,73,37,16,dark);
    pair(5,0,48,0,81,47,75);
    box(0,14,-38,75,5,20,metal);
    drum(2,19,-37,11,13,pearl,15);
    for(const a of ends)box(a*21,40,-41,9,4,4,a>0?amber:mint);
    box(0,95,0,92,5,77,metal);
  },
  letter(k){
    const {box,rail,metal,amber,pearl,deep}=k;
    box(0,0,0,82,12,75,deep);
    box(0,8,0,17,48,29,metal);
    box(0,47,0,98,51,43,deep);
    box(0,51,0,85,42,47,pearl);
    for(const a of ends)for(const z of ends)rail([a*41,91,z*25],[0,68,z*25],2.7,amber);
  },
  sedan:k=>car(k,k.metal),
  roseCar:k=>car(k,'#e87299'),
  taxi:k=>car(k,'#e6a51a',true),
  copier(k){
    const {box,rail,quad,pearl,dark,rim,metal,mint}=k;
    box(0,0,0,89,48,84,rim);
    for(const y of [5,23])box(0,y,-42,71,13,3,pearl);
    box(0,46,-7,68,17,75,dark);
    box(-11,46,-19,52,5,61,pearl);
    box(0,58,0,90,16,82,metal);
    box(21,62,-42,29,8,7,mint);
    box(0,74,0,69,2,68,mint);
    for(const a of ends)rail([a*41,78,38],[a*41,97,-37],3,dark);
    quad([-41,78,38],[41,78,38],[41,97,-37],[-41,97,-37],pearl);
  },
  cook(k){
    const {box,ball,drum,rail,deep,dark,rim,amber}=k;
    for(const x of ends)for(const z of ends)rail([x*24,59,z*19],[x*37,2,z*28],3,dark);
    box(0,11,0,66,5,59,rim);
    ball(0,64,0,45,29,43,'#bc4538',12,7);
    drum(0,65,0,46,5,deep,46,12);
    box(0,89,0,26,8,16,dark);
    box(0,93,0,29,5,18,amber);
  },
  roundTree(k,m){
    const {drum,ball,deep,mint,metal}=k;
    drum(0,0,0,9,73,deep,5);
    const start=m.colors.length;
    ball(0,77,0,41,23,41,metal,10,6);
    ball(-11,79,-10,28,17,28,mint,8,5);
    for(let i=start+3;i<m.colors.length;i+=4)m.colors[i]=-1.45;
  }
};
