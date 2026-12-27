// Each silhouette is placed by hand. The paired promenades describe the same
// objects at street level. Miniatures on the three roofs use the same shapes.
export function paintHorizonLandmark(b,key) {
  const {night,dusk,fog,accent,fire,deep,ink,light,path,rect,line,poly,place,
    ellipse,glow,star,bulb,crystal,linear}=b;
  const brass=linear([light,fire,dusk,night],-151,4);
  const wall=linear([dusk,deep,ink],-170,0);
  const metal=linear([deep,dusk,deep,ink],0,0,-103,102);
  const tau=Math.PI*2;
  const mirror=fn=>{for(const s of [-1,1])place(0,0,fn,s,0,1);};
  const point=(x,y,r,k)=>[x+Math.cos(k)*r,y+Math.sin(k)*r];
  function pier(x,y,w,h,top=accent) {
    rect(ink,x-w/2,y-h,w,h);
    rect(deep,x-w/2+1,y-h,w*.72,h);
    rect(dusk,x-w/2+2,y-h,w*.13,h);
    rect(top,x-w/2-2,y-h-2,w+4,3);
    rect(ink,x-w/2-3,y-h+1,w+6,3);
    rect(fog,x-w/2-1,y-h+5,w+2,1.3);
    rect(ink,x-w/2-3,y-9,w+6,9);
    rect(dusk,x-w/2-1,y-10,w+2,2);
  }
  function dots(x,y,n,gap,color=fire,height=4,width=2.2){
    for(let i=0;i<n;i++)rect(i%5===3?dusk:color,x+gap*i,y,width,height);
  }
  function rotunda(x,y,w,h,n){
    place(x,y,()=>{
      rect(wall,-w/2,-h,w,h);
      for(let j=0;j<n;j++){
        const px=-w/2+w*(j+.5)/n;
        pier(px,0,w/n*.5,h);
        rect(fire,px+w/n*.32,-h+13,2.4,h*.31);
      }
      rect(deep,-w*.58,-h-4,w*1.16,7);
      rect(fog,-w*.58,-h-5,w*1.16,2);
      poly(metal,-w*.58,-h-6,0,-h-6-w*.18,w*.58,-h-6);
      line(fire,2,-w*.58,-h-6,0,-h-6-w*.18,w*.58,-h-6);
      crystal(0,-h-6-w*.085,w*.055,fire);
    });
  }
  function dial(x,y,r,hour,minute=0){
    place(x,y,()=>{
      ellipse(ink,0,0,1.15);
      ellipse(brass,0,0,1.09);
      ellipse(deep,0,0,1);
      ellipse(accent,0,0,.79,.79,.03);
      ellipse(night,0,0,.71);
      for(let i=0;i<24;i++){
        const a=i*tau/24;
        line(i%2?dusk:light,i%2?.025:.043,...point(0,0,.94,a),...point(0,0,i%2?.84:.74,a));
      }
      line(fire,.087,0,0,...point(0,0,.54,(hour-3)*tau/12));
      line(light,.05,0,0,...point(0,0,.73,(minute-15)*tau/60));
      ellipse(fire,0,0,.13);ellipse(ink,0,0,.062);
    },r);
  }
  function pulley(x,y,r,teeth=12){
    place(x,y,()=>{
      for(let i=0;i<teeth;i++)place(0,0,()=>rect(fire,-.082,-1.13,.164,.25),1,tau*i/teeth);
      ellipse(ink,0,0,1);
      ellipse(fire,0,0,.91,.91,.084);
      for(let i=0;i<6;i++)line(dusk,.16,0,0,...point(0,0,.88,tau*i/6));
      ellipse(light,0,0,.29);ellipse(deep,0,0,.18);
    },r);
  }
  function vessel(x,y,scale,full=true) {
    place(x,y,()=>{
      path(ink,'M-79 -27 Q-13 -13 69 -29 L89 -32 L63 -3 Q-4 3 -60 -2Z');
      path(fire,'M-74 -23 Q0 -11 79 -27',2.4);
      dots(-56,-13,15,8,light,2,4);
      line(ink,3,68,-26,100,-47);
      for(const [u,v] of [[-45,-94],[0,-132],[43,-105]]){
        line(deep,4,u,-17,u,v);
        line(deep,1,-62,-22,u,v+3,64,-24);
        for(let i=0;i<3;i++){
          const top=v+11+i*23,span=12+i*3;
          line(ink,2,u-span-3,top,u+span+3,top);
          if(full){
            poly(i===2?fog:light,u-span,top,u+span,top,u+span+2,top+19,u-span-3,top+17);
            poly(dusk+'8d',u-span,top,u+span-4,top+1,u-span-3,top+17);
          }
        }
        bulb(u,v,2,accent);
      }
    },scale);
  }
  function pagoda(x,y,count,scale) {
    place(x,y,()=>{
      for(let i=0;i<count;i++){
        const w=57-i*6,py=-i*26;
        rect(ink,-w*.67,py-23,w*1.34,26);
        dots(-w*.54,py-16,6,w*.2,fire,11,4);
        rect(fire,-w*.7,py-3,w*1.4,2);
        place(0,py-20,()=>{
          path(night,'M-60 -9 Q-48 5 0 -19 Q48 5 60 -9 L49 4 H-49Z');
          path(accent,'M-60 -9 Q-48 5 0 -19 Q48 5 60 -9',2);
          path(ink,'M-53 -4 Q-25 -1 0 -15 Q28 -2 52 -4',2);
        },w/60,0,1);
        for(const s of [-1,1])bulb(s*w*.82,py-15,2.35);
      }
      const top=-count*26;
      line(ink,4,0,top,0,top-34);
      crystal(0,top-33,6);
    },scale);
  }
  function openBook(x,y,scale,a){
    place(x,y,()=>{
      path(deep,'M-24 -13 Q-10 -18 0 -10 Q6 -17 24 -14 L26 2 Q12 0 0 8 Q-9 0 -26 2Z');
      path(light,'M-22 -15 Q-10 -19 0 -11 Q9 -17 21 -15 L23 0 Q11 -2 0 5 Q-11 -2 -23 0Z');
      path(fire,'M0 -10 Q6 -17 21 -14 L23 0 Q11 -2 0 5Z');
      for(let j=0;j<3;j++)line(dusk,.8,-17,-11+4*j,-6,-9+4*j);
    },scale,a);
  }
  function arch(x,y,w,h) {
    place(x,y,()=>{
      path(ink,'M-50 0 V-66 Q0 -124 50 -66 V0 H31 V-60 Q0 -95 -31 -60 V0Z');
      path(fire,'M-48 0 V-66 Q0 -121 48 -66 V0',2.5);
      path(dusk,'M-35 0 V-63 Q0 -104 35 -63 V0',4);
      crystal(0,-84,6);
    },w/100,0,h/94);
  }
  switch(key) {
    case 'nexus': {
      glow(0,-94,97,accent);
      for(let j=0;j<4;j++)ellipse(j%2?fire:accent,0,-96,54+j*12,54+j*12,j===1?4:1);
      for(let j=0;j<16;j++)place(0,-96,()=>{
        line(deep,4,0,-79,0,j%2?-87:-91);
        bulb(0,-85,j%2?1.4:2.8);
      },1,j*tau/16);
      path(night,'M-141 30 L-116 -39 L-84 -61 L-66 -19 H69 L101 -64 L121 -40 L147 30Z');
      mirror(()=>{
        pier(79,24,17,127);pier(100,24,14,104,fire);
        poly(deep,66,-96,84,-156,88,-97);
        line(fire,2,81,-146,73,-110);bulb(84,-156,2);
        line(ink,6,56,-153,-44,-51);
        line(accent,2,56,-153,-44,-51);
        line(accent,1.6,108,-72,153,-42,174,-42);
        dots(139,-26,5,8);
      });
      ellipse(deep,0,-98,33);
      ellipse(accent,0,-98,29,29,3);
      crystal(0,-98,21);star(0,-101,10);
      arch(0,22,125,94);
      for(let j=0;j<6;j++)rect(j%2?accent:deep,-111-j*6,3+j*4,222+j*12,4);
      break;
    }
    case 'tide': {
      path(deep,'M-208 17 L-149 -12 L-112 -27 H97 L160 3 L192 15Z');
      for(const [x,y,r] of [[-108,-62,21],[97,-80,24],[-6,-132,38]]){
        glow(x,y,r*1.9,accent);
        pier(x,-6,r*.67,-y-6);
        for(let j=0;j<3;j++)ellipse(j%2?fire:accent,x,y,r+5*j,r+5*j,j===1?3:1);
        ellipse(deep,x,y,r-5);
        for(let i=0;i<8;i++){
          const theta=tau*i/8;
          bulb(...point(x,y,r,theta),2.3,i%2?fire:accent);
          line(dusk,1.3,x,y,...point(x,y,r-5,theta));
        }
        crystal(x,y,r*.54);
        for(let j=0;j<3;j++)ellipse(accent,x,y+r+7+j*7,r*.65+3*j,3.8,1.5);
        line(accent,2,x,y+r,x,-10);
      }
      path(fire,'M-108 -62 Q-50 -43 -6 -133 Q42 -37 97 -80',2);
      for(let i=0;i<4;i++)ellipse(i%2?deep:dusk,0,-14+i*8,124-i*9,13);
      dots(-93,-10,24,8,accent);
      for(const dir of [-1,1])place(dir*128,0,()=>{
        poly(ink,-3,0,12,-82,8,-17,32,-40,15,0);
        line(accent,2,2,-14,11,-70);
      },dir,0,1);
      break;
    }
    case 'bank':
      rect(metal,-104,-79,208,99);
      rotunda(0,8,211,89,12);
      arch(0,9,92,118);
      for(let j=0;j<7;j++)rect(j%2?deep:dusk,-130+j*7,12-j*4,260-j*14,4);
      mirror(()=>{
        pier(77,0,31,135);
        poly(deep,53,-134,77,-164,102,-134);
        line(fire,2,54,-134,77,-164,100,-134);
        line(ink,3,107,-138,107,-52);
        rect(fire,101,-86,12,25);
        crystal(107,-51,9);
      });
      glow(0,-117,74,fire);
      dial(0,-120,48,7,43);
      for(const x of [-21,0,21]){
        line(fire,1.2,x,-65,x,-13);
        crystal(x,x?-23:-51,9,fire);
      }
      dots(-64,-14,16,8);
      break;
    case 'seeds':
      glow(0,-113,104,accent);
      for(let j=0;j<3;j++)place(0,-115,()=>{
        ellipse(j?accent:fire,0,0,128+j*15,23+j*7,1.5);
        crystal(j===1?-130:122,-10+j*4,7,fire);
      },1,-.38+j*.28);
      path(ink,'M-151 0 Q-44 -6 -23 -64 L-111 -116 Q-28 -99 -9 -80 L-34 -169 L4 -125 L18 -178 L24 -91 L92 -145 L68 -101 L136 -113 Q29 -73 32 -43 Q73 -16 142 0Z');
      path(accent,'M-94 -4 Q-4 -26 -10 -72 L-73 -105 M46 -1 Q8 -29 18 -77 L88 -115 M5 -17 L8 -138',2);
      for(const [x,y,r] of [[-99,-119,31],[-44,-144,43],[46,-170,34],[100,-122,37],[17,-133,41]]){
        glow(x,y,46,accent);
        for(let j=0;j<8;j++){
          const a=j*tau/8;
          ellipse(j%2?night:dusk,...point(x,y,r*.52,a),r*.57,r*.38,0,a);
          ellipse(accent+'ac',...point(x,y,r*.52,a),r*.57,r*.38,1,a);
        }
        crystal(x,y,10,fire);
        bulb(x,y,3);
      }
      for(let i=0;i<8;i++)bulb(-118+i*31,-63+i%3*13,1.8);
      break;
    case 'rental': {
      for(let i=0;i<3;i++){
        const x=75*i-61,y=[-146,-181,-122][i];
        rect(wall,x-34,y,65,-y+7);
        rect(ink,x-33,y+4,16,-y);
        rect(accent,x-32,y+4,2,-y*.81);
        rect(fire,x+19,y+9,4,-y*.8);
        for(let j=0;j<8;j++)dots(x-10,y+13+11*j,4,6,j%3?accent:fire,7,3.8);
      }
      glow(5,-119,79,fire);
      ellipse(ink,4,-119,48);ellipse(fire,4,-119,45,45,3);
      ellipse(accent,4,-119,39,39,1);
      ellipse(linear([light,fire],-144,-102),4,-119,26);
      for(let i=0;i<4;i++)rect(ink,-24,-118+6*i,60,2);
      for(let j=0;j<9;j++)rect(j<4?accent:dusk,-19+j*6,-83,3,7);
      path(ink,'M-137 -67 L-29 -52 L-2 -67 L43 -53 L133 -81 L160 -44 L139 -23 L49 -27 L-26 -21 L-123 -27Z');
      for(const [x,y,a] of [[-130,-64,.13],[-14,-60,.11],[67,-57,-.28]]){
        place(x,y,()=>{
          for(let j=0;j<7;j++){
            poly(j%2?dusk:deep,j*12,0,j*12+11,0,j*13+14,21,j*13,21);
            bulb(j*13,24,1.8,j%2?accent:fire);
          }
          line(fire,2,0,0,86,0);
        },1,a);
      }
      rect(deep,-119,-19,275,29);
      dots(-107,-14,31,8,light,9,5);
      line(accent,3,-119,0,156,0);
      break;
    }
    case 'valves':
      poly(ink,-149,-21,139,-21,72,17,28,21,0,52,-66,18);
      for(let i=0;i<5;i++){
        const x=-107+53*i,h=[51,93,119,74,45][i];
        pier(x,-13,28,h);
        ellipse(dusk,x,-14-h,15,7);
        ellipse(deep,x,-14-h,11,4);
        for(let j=0;j<3;j++)rect(fire,x-17,-h+31*j,34,4);
        if(i===2)for(let k=0;k<3;k++){
          ellipse(light+'a6',x+9*k,-150+4*k,8+k*2,5);
          ellipse(fog+'75',x+10*k,-153,6.5,4);
        }
      }
      path(fire,'M-118 -18 V-65 Q-118 -80 -91 -80 H-47 Q-30 -80 -30 -59 V-12 M92 -10 V-41 Q92 -63 66 -63 H-16',5);
      rect(ink,-155,-21,305,11);rect(fire,-156,-23,307,3);
      for(const [x,y,r] of [[-59,-32,23],[0,-55,34],[49,-28,15]])pulley(x,y,r,12);
      for(const x of [-103,97]){
        for(const j of [0,19])line(ink,2,x+j,-16,x+j,43);
        rect(deep,x-3,36,26,15);dots(x,39,4,5,fire,7,2);
      }
      break;
    case 'twin':
      for(let j=0;j<4;j++)arch(-98+j*71,11,73,68+(j%2)*18);
      mirror(()=>{
        pier(55,8,67,153);
        poly(night,20,-145,51,-190,89,-145);
        line(fire,2,20,-145,51,-190,89,-145);
        bulb(51,-189,2);
        for(let i=0;i<3;i++){
          const x=35+i*17,y=-24-i*12;
          line(fire,1.3,x,-105,x,y);
          rect(deep,x-4,y-8,8,22);
          crystal(x,y,7,fire);
        }
      });
      pulley(0,-71,24);
      dial(-55,-114,42,6,9);dial(55,-114,42,6,9);
      line(accent,2,-55,-69,-19,-53,18,-54,55,-69);
      for(let i=0;i<18;i++)ellipse(light,94+Math.sin(i*.74)*8,-50-i*7,1.3);
      break;
    case 'moor':
      place(-6,-71,()=>{
        path(ink,'M-108 -8 L-135 -38 L-84 -32 L-61 -17 V17 L-136 32 L-120 0Z');
        path(fire,'M-124 -30 L-103 -15 L-77 -15 V-26Z');
        ellipse(metal,0,0,131,41);
        ellipse(ink,0,0,131,41,3);
        for(let k=0;k<9;k++){
          const x=-104+k*26,h=40*Math.sqrt(1-(x/131)**2);
          ellipse(k%2?dusk:deep,x,0,7,h,1.8);
        }
        path(fog,'M-127 -7 Q-11 -61 118 -16',4);
        path(deep,'M-126 8 Q15 56 127 4',8);
        line(fire,3,-131,0,127,0);
        rect(ink,-40,35,89,13);
        dots(-31,38,10,7,fire,5,4);
        bulb(132,0,4);bulb(-118,-26,2,accent);
      },1,-.078);
      for(const x of [-126,126]){
        line(ink,2,x,70,x,-44,x*.52,-37);
        for(let j=0;j<8;j++)line(ink,2,x-12,-39+13*j,x+12,-26+13*j,x-12,-13+13*j);
        bulb(x,-46,3,accent);
      }
      rect(ink,-148,40,296,27);
      rect(fog,-148,38,296,2);
      dots(-131,48,37,7,fire);
      break;
    case 'expo':
      ellipse(deep,-34,-56,97,32);
      ellipse(accent,-34,-56,85,23,2);
      ellipse(fire,-34,-56,76,15,2);
      ellipse(ink,-34,-44,61,13);
      pier(-34,13,16,65);
      path(deep,'M-88 -57 Q-34 -126 24 -57Z');
      path(fog,'M-79 -60 Q-40 -113 12 -60',3);
      for(let j=0;j<3;j++)ellipse(j%2?fire:accent,-34,-136,53,14,2,tau*j/3);
      bulb(-34,-136,8);star(-34,-135,15);
      line(deep,4,-34,-122,-34,-71);
      place(95,-82,()=>{
        path(fog,'M-4 -99 C-35 -73 -27 -16 -18 13 L14 13 Q36 -68 -4 -99Z');
        path(fire,'M-13 12 L-38 33 L-32 -11 L-22 -23 L-10 5 H10 L22 -22 L36 32 L14 12Z');
        poly(fire,-4,-99,-16,-80,10,-80);
        ellipse(night,-2,-45,15);
        ellipse(accent,-2,-45,10);
        path(light,'M-9 13 H7 L1 58Z');
        star(0,39,11,fire);
      },1,.19);
      path(deep,'M-156 -7 Q-16 -46 158 -14 L170 -11 V-4 Q-16 -34 -158 2Z');
      path(accent,'M-154 -8 Q-16 -46 158 -14',2.2);
      break;
    case 'barque':
      glow(0,-95,75,fire);
      path(deep,'M-150 -91 Q-102 -21 -16 -37 Q117 -30 145 -96 Q144 -2 0 -7 Q-127 -7 -150 -91Z');
      path(fire,'M-150 -91 Q-102 -21 -16 -37 Q117 -30 145 -96',4);
      path(accent,'M-127 -57 Q-22 8 122 -49',2);
      mirror(()=>{
        path(brass,'M116 -62 Q143 -111 145 -129 L164 -116 L152 -115 Q164 -71 127 -50Z');
        ellipse(accent,147,-117,2.4);
        for(let i=0;i<4;i++)line(fire,2,38+i*18,-39,18+i*19,3-i*2);
        pier(45,-38,11,53);
        poly(fire,28,-95,62,-95,55,-86,35,-86);
      });
      ellipse(fire,0,-103,35);
      ellipse(deep,0,-102,28);
      crystal(0,-102,17);
      line(brass,6,0,-74,0,-33);
      for(let j=0;j<4;j++)ellipse(j%2?fire:accent,0,9+j*5,93-j*14,4,1.3);
      break;
    case 'forum':
      for(let i=0;i<4;i++){
        const x=i*68-103;
        arch(x,8,72,65);
        rect(ink,x-36,-71,72,7);
        line(fog,1.5,x-36,-70,x+36,-70);
        pier(x,-74,9,38);
        // The four sundials share one sun but cast four different shadows.
        ellipse(deep,x,-115,18);ellipse(fire,x,-115,16,16,2);
        line(light,2,x,-115,x-10+i*7,-126);
        crystal(x,-115,4);
      }
      rotunda(0,0,156,76,8);
      mirror(()=>{
        pier(148,7,17,115);
        path(fire,'M134 -107 V-70 L141 -77 L150 -68 L151 -108Z');
        line(light,2,119,-108,164,-108);
        bulb(148,-111,2);
      });
      for(let j=0;j<4;j++)rect(j%2?deep:dusk,-99-j*5,j*4,198+j*10,3.8);
      break;
    case 'loom':
      arch(0,17,225,172);
      for(let i=0;i<3;i++){
        const x=-68+68*i;
        line(brass,6,x,0,x,-157);
        for(let j=0;j<6;j++)ellipse(j%2?fog:fire,x,-65-j*8,10+Math.sin(j*.6)*10,6);
        crystal(x,-148,22,fire);
        bulb(x,-148,4,light);
      }
      for(let i=0;i<11;i++)line(dusk,1.8,-93+i*18,-116,-93+i*18,10);
      rect(ink,-119,-127,238,8);line(fire,2,-119,-128,119,-128);
      path(accent,'M-148 4 Q-97 -8 -71 -96 Q-37 -8 0 -93 Q32 -4 64 -89 Q77 -70 147 -45',5);
      path(light,'M-148 4 Q-97 -8 -71 -96 Q-37 -8 0 -93 Q32 -4 64 -89 Q77 -70 147 -45',1.2);
      poly(accent,-16,-41,18,-50,60,-42,17,-34);
      poly(light,-12,-41,17,-44,40,-41,20,-40);
      pier(-129,28,13,104);pier(128,28,13,104);
      break;
    case 'span':
      mirror(()=>{
        poly(ink,23,-60,118,-60,145,-34,113,-32,102,25,76,25,61,-34,30,-40);
        line(light,3,22,-62,142,-62);
        for(let j=0;j<4;j++)line(j%2?accent:dusk,3,27,-57+5*j,138,-57+5*j);
        for(let i=0;i<9;i++){
          const x=30+i*12;
          poly(accent,x-2,-38,x+3,-40,x,-21+i%4*6);
        }
        pier(86,-63,19,80);
        poly(deep,65,-141,85,-176,105,-141);
        line(accent,2,66,-141,85,-176,105,-141);
        path(light,'M22 -67 Q66 -64 86 -135 Q117 -61 144 -69',2);
        crystal(86,-116,13);
      });
      for(let i=0;i<7;i++) {
        const a=tau*i/7;
        crystal(15*Math.sin(a),-62+19*Math.cos(a),4+i%3,accent);
      }
      glow(0,-64,51,accent);
      bulb(0,-64,5,light);
      break;
    case 'terraces':
      for(let j=0;j<6;j++){
        const w=143-j*19,x=-2+j*4,y=-j*23;
        rect(deep,x-w,y-24,2*w,23);
        rect(dusk,x-w,y-24,2*w,5);
        rect(accent,x-w,y-25,2*w,2);
        for(let i=x-w;i<x+w;i+=13)line(ink,1,i,y-19,i+1,y-2);
        for(let i=0;i<6;i++)rect(i%2?ink:fire,x-9,y-i*4-4,18,4);
      }
      for(let j=0;j<4;j++){
        const x=-117+j*77,y=-40-[1,5,5,1][j]*22;
        pier(x,y,21,32);
        poly(ink,x-24,y-31,x,y-54,x+23,y-31);
        line(fire,2,x-21,y-32,x,y-54,x+21,y-32);
        bulb(x,y-20,4);
      }
      path(fog,'M-134 -32 Q-110 -13 -50 -145 Q-2 -122 50 -148 Q101 -15 139 -31',2);
      for(let i=0;i<18;i++){
        const y=-125+5*i;
        line(fire,2,16,y,19+i%3*3,y);
        ellipse(i%2?fire:accent,18,y+1,2);
      }
      break;
    case 'parade':
      pagoda(70,0,4,.98);pagoda(-77,0,3,.67);
      mirror(()=>{
        line(deep,12,32,-91,42,16);
        line(fire,4.2,32,-91,42,17);
        line(ink,4,39,0,40,16);
      });
      path(deep,'M-76 -110 Q-50 -98 0 -100 Q50 -98 76 -110 L63 -95 L-63 -95Z');
      path(fire,'M-76 -109 Q-50 -98 0 -100 Q50 -98 76 -109',2);
      rect(ink,-56,-81,112,6);
      rect(fog,-6,-93,12,17);
      path(fire,'M-145 -68 Q0 -11 139 -70',1.8);
      for(let j=0;j<15;j++){
        const x=j*19-136,y=-32-x*x*.00142;
        line(deep,1.4,x,y-9,x,y);
        if(j%2) {
          rect(light,x-3,y,6,16);rect(deep,x-2,y+5,4,2);
        }else{
          glow(x,y+5,21,fire);
          ellipse(fire,x,y+5,5.4,8);rect(light,x-2,y,4,11);
        }
      }
      path(ink,'M-149 12 Q0 -23 149 12',10);
      path(fire,'M-149 4 Q0 -31 149 4',2);
      break;
    case 'bureau':
      for(let j=0;j<12;j++){
        rect(deep,-89+j*4,15-j*6,178-j*8,8);
        rect(j%2?fire:accent,-89+j*4,14-j*6,178-j*8,1.5);
      }
      pagoda(-80,-18,2,.81);pagoda(80,-18,2,.81);pagoda(0,-50,3,1.1);
      for(let i=0;i<9;i++){
        const x=i*36-144,y=-9-Math.cos(i*.9)*16;
        place(x,y,()=>{
          rect(fog,-8,-14,16,24);rect(fire,-9,-16,18,3);
          rect(deep,-5,-9,4,13);rect(accent,1,-9,4,7);
        },.81,.18*Math.sin(i));
      }
      mirror(()=>{
        path(accent,'M146 0 Q102 -82 128 -102 T132 -158',2.4);
        crystal(131,-148,8);
      });
      break;
    case 'voice':
      for(let i=0;i<7;i++){
        const x=-119+i*40,y=-60-Math.abs(3-i)*25;
        rect(wall,x-14,y,29,-y+18);
        for(let j=y;j<=10;j+=15) {
          rect(deep,x-16,j,34,11);rect(fog,x-16,j+10,34,1.4);
        }
        line(ink,2,x-16,y,x-16,12);
        line(ink,2,x+16,y,x+16,12);
      }
      glow(0,-101,85,accent);
      for(let j=0;j<4;j++)ellipse(j%2?accent:fire,0,-109,24+j*10,32+j*10,1.7,-.31);
      for(let j=0;j<7;j++){
        const x=j*22-66,d=Math.sin(j*1.6)*8;
        line(light,2.2,x,-109+d-4,x,-94-d);
      }
      openBook(0,-19,2.4,0);
      for(let j=0;j<9;j++)crystal(-40+j*10,-66+6*Math.cos(j*.9),3.7);
      break;
    case 'fleet':
      vessel(-85,-14,.6,false);
      vessel(85,-6,.76,false);
      vessel(0,5,1.24,false);
      path(fire,'M-137 -101 Q-82 -35 0 -115 Q63 -36 147 -94',1.8);
      for(let j=0;j<14;j++){
        const x=-130+j*20;
        bulb(x,-82+10*Math.sin(x*.045)-Math.cos(x*.042)*23,1.7,j%2?fire:light);
      }
      break;
    case 'seals':
      arch(0,24,176,185);
      pier(-84,8,17,142);pier(84,8,17,142);
      openBook(0,0,3.8,0);
      glow(0,-90,83,accent);
      ellipse(accent,0,-94,56,56,1.2);ellipse(fire,0,-94,61,61,1);
      for(let j=0;j<7;j++){
        const a=tau*j/7-Math.PI/2;
        const [x,y]=point(0,-94,60,a);
        ellipse(deep,x,y,14);ellipse(fire,x,y,12,12,1.7);
        line(j===4?accent:dusk,1,...point(0,-94,45,a),...point(0,-94,45,a+3*tau/7));
        crystal(x,y,7,j===4?accent:fire);
      }
      star(0,-94,17);
      for(let j=0;j<5;j++)openBook((j%2?-1:1)*(119+Math.sin(j)*13),-32-26*j,.7,(j%2?-1:1)*.52);
      break;
    case 'debt':
      poly(ink,-54,18,-23,-58,-3,-168,21,-90,46,18);
      line(fire,3,-12,-29,-6,-107,9,-58,10,3);
      path(fire,'M-141 -125 L-79 -103 L0 -115 L143 -150',6);
      line(ink,3,-141,-128,-79,-106,0,-118,143,-153);
      crystal(0,-116,13);
      for(const [x,y] of [[-94,-106],[89,-137]]){
        line(ink,3,x-51,y+73,x,y,x+51,y+73);
        line(fire,1.8,x,y,x,y+73);
        place(x,y+72,()=>{
          path(ink,'M-55 0 H55 Q0 54 -55 0Z');
          line(fire,3,-55,0,55,0);
          for(let j=0;j<8;j++){
            const t=j*9-32;
            poly(j%3?fire:accent,t,0,t+5,-6-j%4*7,t+11,0);
          }
          glow(0,-7,43,accent);
        });
      }
      for(let j=0;j<9;j++){
        const x=j*31-124;
        poly(deep,x-13,30,x,-11-j%3*13,x+16,31);
        line(accent,2,x,-10,x+6,25);
      }
      break;
    case 'choir':
      for(let i=0;i<5;i++){
        const x=54*i-108,h=157-31*Math.abs(i-2);
        poly(metal,x-23,-4,x-26,-h+31,x,-h,x+17,-h+45,x+26,6);
        poly(accent+'ac',x-24,-h+34,x,-h,x+5,-19);
        line(light,1.6,x-24,-h+34,x,-h,x+13,-h+39);
        crystal(x,-h-12,7,fire);
      }
      for(let j=0;j<5;j++) {
        const y=-j*9;
        path(deep,'M-152 '+(y-42)+' Q0 '+(y+69)+' 152 '+(y-42),9);
        path(j%2?accent:dusk,'M-152 '+(y-44)+' Q0 '+(y+67)+' 152 '+(y-44),1.8);
      }
      glow(0,-75,56,fire);
      ellipse(ink,0,-75,21);
      ellipse(accent,0,-75,22,22,2);
      for(let i=0;i<13;i++){
        const x=i*9-54,h=1+Math.pow(Math.sin(i*.72),2)*14;
        line(light,2,x,-75-h,x,-75+h);
      }
      break;
    case 'cape':
      // Solid beams stop at the edge of the plate, independently of the sky.
      poly(linear([fire+'ab',fire+'00'],0,0,4,363),0,-145,373,-181,388,-89);
      poly(linear([fire+'bb',fire+'00'],0,0,0,-134),0,-145,-132,-113,-132,-156);
      path(deep,'M-128 22 L-69 -20 L-36 -30 L45 -33 L105 -8 L134 21Z');
      poly(ink,-32,-26,-16,-133,19,-133,36,-26);
      poly(dusk,-27,-29,-13,-133,10,-133,11,-29);
      for(let j=0;j<3;j++){
        const w=17+4*j,y=-120+30*j;
        poly(deep,-w,y+9,w,y-8,w+2,y+7,-w-2,y+24);
        rect(fire,-4,y+1,7,8);
      }
      rect(ink,-28,-136,56,7);rect(deep,-21,-163,42,27);
      rect(fire,-17,-159,34,21);
      poly(ink,-29,-161,0,-181,30,-161);
      for(const x of [-10,10])rect(deep,x,-159,2,23);
      bulb(0,-148,6);
      path(accent,'M-115 18 Q-93 2 -71 15 T-32 13 M42 13 Q60 2 82 13 T127 10',2.4);
      break;
    case 'anvil':
      for(let j=0;j<7;j++){
        const x=-125+j*42,h=79+(j*4)%7*9;
        pier(x,6,22,h);
        rect(fire,x-4,-35,7,24);
        for(let i=0;i<4;i++)ellipse(deep+'ab',x-i*4,-h-i*10,8+2*i,9);
      }
      arch(0,12,162,183);
      glow(0,-78,83,fire);
      line(ink,8,0,-150,0,-129);
      path(brass,'M-53 -55 Q-28 -60 -28 -103 Q0 -159 28 -103 Q28 -60 53 -55Z');
      ellipse(ink,0,-55,53,9);
      ellipse(fire,0,-56,52,9,3);
      ellipse(fire,0,-47,7);
      path(ink,'M-29 -77 Q0 -71 30 -77',4);
      for(let k=0;k<3;k++)ellipse(light,0,-56,61+k*16,22+8*k,1);
      break;
    case 'station':
      for(let j=0;j<4;j++){
        const x=-111+j*74,h=[94,127,116,76][j];
        arch(x,12,84,h);
        dial(x,-h+11,25,0,0);
        rect(ink,x-24,-h+36,48,13);
        dots(x-13,-h+39,1+j,7,accent,7,4);
        line(accent,1.7,x,-h+56,x,6);
      }
      path(ink,'M-157 -21 H156 V8 H-157Z');
      path(fire,'M-157 -19 H156 M-157 5 H156',2);
      for(let j=0;j<4;j++){
        const x=-153+j*78;
        rect(deep,x,-49,71,29);
        rect(accent,x+3,-49,62,2);
        dots(x+5,-44,7,9,light,10,7);
        rect(fire,x+2,-29,66,2);
        for(let i=0;i<3;i++)ellipse(ink,x+9+i*25,-20,4);
      }
      for(let j=0;j<2;j++) {
        const y=-147-j*12;
        path(fog,'M-163 '+y+' Q-55 -112 -10 -160 T156 '+(y+9),1.1);
      }
      break;
  }
}
