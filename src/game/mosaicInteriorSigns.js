// Floor plaques on the south wall, never a playable marker. Assign by
// universe so a translated or revised room title keeps its pictogram.
const rooms={
  sun:["Ado","Helios 56","Star Wars","Absolver: Downfall","E.Y.E: Divine Cybermancy","Within Temptation","Michael Jackson","Spawn","Prey","Horizon Zero Dawn","Altered Beast","The Mummy","BlazBlue","Heart of Darkness","Serious Sam","The Ball"],
  planet:["Babymetal","Stellar Dream — Safe Colony Mission","Les Tuche","Digimon Celestial Rift","Portal","Flashback","Mass Effect","Prometheus","Le Cinquième Element","Rick & Morty","No Man's Sky","Marathon","Mars Attacks","Prey (2006)","Solar Opposites"],
  levels:["Beat Banger — Safe Rhythm Studio","Tenacious D","Ultra Vomit","Jet Set Radio","Zero Escape: The Nonary Games","Metal: Hellsinger","Buckshot Roulette","Duke Nukem","Guitar Hero","BIT.TRIP"],
  masks:["Bella Poarch","Karune Cal","Meet the Feebles","Rocky Horror Picture Show","Repo! The Genetic Opera","Deadman Wonderland","Spy x Family","Squid Game","Parasite Eve","Finding Frankie","Predator: Killer of Killers","Rock of Ages","Skullgirls","The Batman Who Laughs"],
  mic:["Bigflo & Oli","Eminem","Noelle Perna","Daft Punk","Téléchat"],
  gem:["Black Eyed Peas","Blackpink","Queen Bee","Phantasmagoria","Rick Astley","Nyan Cat","PSY","Vocaloid","Evolution: The Animated Series","Peepoodo — Safe Educational Adaptation","Sartorius Stedim Biotech","Spyro","Banlieue 13","Solo Leveling","Inside Out","Overlord Anime","SUPERHOT","Hexen"],
  film:["Elvira","Heart Eyes","Last Action Hero","Les Inconnus","Superhero Movie","The Amazing Patate Show","Sinister","Trololo","Italian Brainrot","Blade Runner","The Wild Thornberrys","Bendy and the Ink Machine","Gremlins","La Cite de la Peur","Roger Rabbit","The Ring","Gex","Marble Hornets","The Truman Show"],
  lamp:["Guns N Roses","The Darkness","The Walking Dead — Telltale","The Conjuring","Halloween","Insidious","Night of the Living Dead"],
  bell:["Little Big","Zombi","Hazbin Hotel","Overgrowth","Alien: Covenant","Dandadan","Reflets d’Acide","Battle Royale","Goemon's Great Adventure","House of the Dead","Rival Schools"],
  eye:["Marilyn Manson","Adoprixtoxis","Interstellar Marines","MDK","Stargate","Wrong Turn","Gushing over Magical Girls — Safe Adult Reinterpretation","Skibidi","Cyberpunk","Evolution","How to Make a Monster","Splice","Kemet: The Devoured Sun","Exit 8","Gantz","Predator","Cthulhu","Deus Ex","SCP Foundation","The Dark Knight","M3GAN","Parasyte","Predator: Badlands","Remember Me","The Grudge","Tom Clancy’s Splinter Cell"],
  keys:["Moonwalker","ASMRZ","Aural Vampire","Crypt of the NecroDancer","Puppet Master","Splatterhouse"],
  star:["Oliver Tree","Sub Urban","Korn","The Aether Crown","Kazaam","Onechanbara","Nine Realms: Last Twilight","Final Fantasy XV","Cuphead","Digital Circus","JoJo's Bizarre Adventure","Mashle"],
  leaf:["Shaka Ponk","Squirrel with a Gun","Man with a Mission","Dragon Ball Z","Billie Eilish","Neon Requiem","Killer Tomatoes from Outer Space","Jersey Devil","Digimon","Goat Simulator","Palworld","Predators","Avatar (Na'vi)","Wakfu","Croc","Croc: Legend of the Gobbos","Evil Dead (2013)","Natural Selection 2","Plants vs. Zombies","The Smurfs","Turok","Zak et Crysta"],
  disc:["Spoof Movie","Iron Sky","Kyary Pamyu Pamyu","Tawantinsuyu: The Split Sun","Yu-Gi-Oh","Brütal Legend","Cool Spot"],
  tray:["System of a Down","Band-Maid","Secret of Monkey Island","Tintin","Dungeon Meshi","Les Aventuriers du Survivaure","The Simpsons","Friday the 13th","Camera Cafe","Shaun of the Dead","Tremors","Disenchantment","Family Guy","Tokyo Ghoul","Woodruff"],
  flower:["Tommy Heavenly6","Frieren: Beyond Journeys End","Rayman","HITMAN — World of Assassination","Silent Hill f","Kill Bill","Guilty Gear","Ristar"],
  cargo:["Dynamite Duke","The Expendables","Beyond Good & Evil","Metal Gear","Ghosts of Mars","Heavy Metal 2000","Les Chevaliers du Fiel","Redneck Rampage","Sausage Party","Chicken Run","28 Days Later","Die Antwoord","Crash Bandicoot","Stargate Infinity","Small Soldiers","Metal Slug","Dead Rising","PUBG","The Predator","R.E.P.O."],
  radio:["H2G2","Siren Head","Skyline","Soldier of Fortune","The Purge","Fantomas","Joker New 52","The Matrix","Ghost in the Shell","The Thing","Doom Sweeper — Safe Apocalypse","Inuyashiki","Alien: Romulus","Cloverfield","American Dad","Counter-Strike","Planete Hurlante","Wolfenstein"],
  shield:["Killing Floor 2","Marvel Zombies — MCU Animation","Subverse — Safe Galactic Rebellion","Halo","Police Squad","Rocky","Dino Crisis","Attack on Titan","Aliens","Gears of War","Neon Genesis Evangelion","RoboCop","Killzone","Tekken","Land of the Dead","Teen Titans","Toy Soldiers","Worms","Sanctum"],
  pill:["Nemesis — Awaken Realms","BioShock","Re-Animator","Spy Fox","Them!","Aliens vs Predator: Requiem","Elfen Lied","Alien Resurrection","Le Donjon de Naheulbeuk","Left 4 Dead","One Punch Man","REC","Cells at Work!","Day of the Dead","House of the Dead 3","Max Payne 2","GTFO"],
  storm:["Tanya the Evil","Back to the Future","Ghostbusters","Godzilla","Stranger Things","Extreme Ghostbusters"],
  snow:["Universal Soldier","Murder Drones","Pingu","Alien vs Predator","Borderlands 2","Home Alone","Ice Age","Crysis","Lost Planet 2","Oggy et les Cafards"],
  cog:["Alien","Deadmau5","Linkin Park","Rob Zombie","Sharknado","Torbahead","Nightwish","Skrillex","Spy Kids","Atomic Heart","Aegea: War of the Moirai","Deponia","Minecraft","Spider: The Video Game","Alien 3","Dead by Daylight","Titanfall 2","Oddworld","HAWKEN","Poppy Playtime","The Brave Little Toaster","Wallace & Gromit"],
  wheel:["Dead Space","Les Aventures de Saturnin","Pee-wee","Rubber","Terrifier","Toxic Avenger","Gorillaz","Invincible","Zootopia","Mad Max: Fury Road","Ash vs Evil Dead","Borderlands","Baby Cart","Choo-Choo Charles","Happy Wheels","Malcolm in the Middle","Putt-Putt","Twisted Metal","Gunnm"],
  moon:["Fallout","Nicolas et Pimprenelle","Demon Slayer","Yakuza","Viridienne Ultime","Lil Nas X","Shakira","Discworld","Boruto: Two Blue Vortex","Charmed","Legacy of Kain","NieR","Devilman","From","Like a Dragon","MediEvil"],
  scroll:["Iron Tempest","Cowboy Bebop","Infernum: Nine Pits","Another","Bible Black","Discipline: The Record of a Crusade","Richard au pays des livres magiques","The Last of Us","Naruto","Yomi no Kage","Aetherion: Seven Laws of Magic","The Drowned Testament","Les Kassos","Ilyr Concordat","Imperium Aeternum","Mythos Primordia","Death Note","Final Fantasy VIII","Noob","Buffy the Vampire Slayer","Mr. Bean","Necronomicon","Rurouni Kenshin"],
  hook:["Angels Fall First","Buckethead","Tomba","Assassin's Creed","LittleBigPlanet","Evolve","Hellraiser","Red Faction","Super Meat Boy","The Texas Chain Saw Massacre"],
  fan:["Bring Me the Horizon","Virus","Final Fantasy VII","Kung Pow","Ghost","Sonic","Predator 2","John Wick","Team Fortress 2","Chucky","Daikatana"],
  wave:["Commando","The Creator","Mandate of Nine Heavens","Hoshi","Indila","Lady Gaga","Seaman","Spermageddon","Thalassa Mnémique","Stargate Atlantis","Shadow Man","Zorro","Ecco the Dolphin","Sword Art Online: Gun Gale Online","Breaking Bad","Godzilla The Animated Series","Lilo & Stitch","Uzumaki","Zombies Ate My Neighbors","BRINK","Hotline Miami","House of the Dead 2","Rugrats","The Forest"],
  fire:["Despicer","Rammstein","La Petite Histoire de France","Asterix & Obelix","Ladybaby","Voyage de Chihiro","Stan Helsing","VelociPastor","The Lord of the Rings","Doom","Magicka","A Nightmare on Elm Street","Devil May Cry","Quake","Soul Calibur","Agony","Killer Instinct","Rambo","RRRrrrr!!!","Unreal Tournament 2004","Warhammer 40,000: Space Marine"],
  rocket:["Minions","Men in Black","Starship Troopers","Earthworm Jim","Les Zinzins de l’espace"],
  mail:["Postal","Helluva Boss","Harry Potter","Boruto: Naruto Next Generations","Naruto Shippuden","The Weeknd","Mirror's Edge","Futurama","Tail Concerto","F.E.A.R.","The Backrooms — Kane Pixels"],
  key:["The Collector","Hell House LLC","Scary Movie","The Silence of the Lambs","Silent Hill","Big Mouth","House of 1000 Corpses","Samantha Oups!","Slender Man","Atarashii Gakko","Rosario + Vampire","Haydee — Safe Adaptation","Dark Souls","Sam & Max","La Casa de Papel","Sword Art Online","Evil Dead","Les Visiteurs","Hello Neighbor","Payday","The Da Vinci Code"],
  clock:["Méridien Creux","Early Edition","MagiC JacK","The Horribly Slow Murderer","Negima","Meridian Clockwork","Aevum Fracture","Les Visiteurs du Futur","Stargate Universe","Chainsaw Man","Saw","Ben 10","Steins;Gate","The Big Bang Theory","Unreal Tournament"],
  scales:["Resident Evil","Kaamelott","Half-Life","Tomb Raider","Fullmetal Alchemist","Psycho-Pass","Mad Max"],
  bolt:["The Binding of Isaac: Rebirth","Defiance","Nexus de Convergence","Valedor: The Shattered Crown","Final Fantasy XIII","Cyberpunk: Edgerunners","Metal Gear Rising","Terminator","Streets of Rage","The Surge","Unreal","Chappie"],
  anchor:["Pirates of the Caribbean","The Crownless Sea","Freddi Fish","Famille Pirate","War of the Worlds","Dante's Inferno","Hellblade: Senua’s Sacrifice"],
};
const symbol=new Map(Object.entries(rooms).flatMap(([key,names])=>names.map(name=>[name,key])));

// Two-colour inlaid emblems on a 23 × 21 pixel panel.
function emblem(b,key){
  const {p,box,line,disc}=b;
  const [,,,ink,,,gold,light]=p;
  const ring=(x,y,r)=>{disc(x,y,r,gold);disc(x,y,r-2,ink);};
  const stroke=(x,y,u,v)=>line(x,y,u,v,gold,2);
  const rays=(lo,hi)=>{
    for(let i=0;i<8;i++){
      const sin=Math.sin(i*Math.PI/4),cos=Math.cos(i*Math.PI/4);
      stroke(Math.round(lo*cos),Math.round(lo*sin),Math.round(hi*cos),Math.round(hi*sin));
    }
  };
  switch(key) {
    case 'sun':
      rays(7,9);disc(0,0,5,gold);disc(-1,-1,3,light);break;
    case 'planet':
      disc(0,0,7,gold);line(-9,6,9,-5,ink,3);line(-10,6,9,-5,light,2);break;
    case 'levels':
      [2,5,7,3,6,8,2].forEach((h,i)=>box(i*3-9,-h,2,h*2,i%2?light:gold));
      break;
    case 'masks':
      box(-9,-7,19,10,gold);disc(0,1,7,gold);
      for(const x of [-7,2])box(x,-3,6,3,ink);
      box(-3,4,7,2,ink);break;
    case 'mic':
      for(const x of [-5,3]){
        disc(x,-3,4,gold);line(x,-3,x+4,7,gold,3);box(x-2,-5,4,1,ink);
      }
      break;
    case 'gem':
      box(-6,-6,13,2,gold);
      for(const d of [-1,1]){
        stroke(d*6,-6,d*9,-2);stroke(d*9,-2,0,8);
        line(d*3,-5,0,7,light);
      }
      box(-8,-2,18,2,gold);break;
    case 'film':
      ring(-1,0,9);disc(-1,0,2,light);
      for(const d of [-1,1]){
        disc(-1,d*4,2,gold);disc(-1+d*4,0,2,gold);
      }
      box(-1,8,12,2,gold);break;
    case 'lamp':
      disc(0,-2,6,gold);box(-3,3,7,3,light);box(-2,7,5,2,gold);
      for(const d of [-1,1])box(d*9-1,-3,3,2,light);break;
    case 'bell':
      disc(0,-2,6,gold);box(-6,-2,13,6,gold);
      box(-8,4,17,2,light);box(-2,7,5,2,gold);break;
    case 'eye':
      for(const d of [-1,1]){
        stroke(-10,0,-3,d*6);stroke(-3,d*6,3,d*6);stroke(3,d*6,10,0);
      }
      disc(0,0,4,light);disc(0,0,2,ink);break;
    case 'keys':
      for(let x=-10;x<=8;x+=3) box(x,-7,2,14,gold);
      for(const x of [-8,-5,1,4])box(x,-7,2,8,ink);break;
    case 'star':
      for(const d of [-1,1]){
        stroke(0,-9,2*d,-3);stroke(2*d,-3,9*d,-2);stroke(9*d,-2,4*d,2);
        stroke(4*d,2,6*d,8);stroke(6*d,8,0,5);
      }
      break;
    case 'leaf':
      disc(-1,1,7,gold);box(-1,-7,9,10,gold);
      line(-7,7,5,-4,ink,2);line(-9,9,1,0,light);break;
    case 'disc':
      ring(0,0,9);ring(0,0,4);disc(0,0,1,light);break;
    case 'tray':
      disc(0,1,8,gold);box(-8,2,17,7,ink);box(-10,4,21,2,light);box(-1,-9,3,3,gold);break;
    case 'flower':
      for(const d of [-1,1]) {
        disc(d*5,0,4,gold);disc(0,d*5,4,gold);
      }
      disc(0,0,4,ink);disc(0,0,2,light);break;
    case 'cargo':
      box(-9,-7,19,15,gold);box(-7,-5,15,11,ink);
      stroke(-7,-5,6,4);stroke(-7,4,6,-5);break;
    case 'radio':
      disc(0,0,2,gold);box(-1,0,3,8,gold);box(-5,7,11,2,light);
      for(const d of [-1,1]){
        stroke(6*d,-8,9*d,-3);stroke(9*d,-3,6*d,2);box(d*5-1,-5,2,5,gold);
      }
      break;
    case 'shield':
      box(-8,-8,17,11,gold);
      for(let i=1;i<=7;i++)box(-8+i,i+2,17-i*2,1,gold);
      box(-6,-6,13,7,ink);stroke(-6,0,0,-5);stroke(0,-5,5,0);break;
    case 'pill':
      disc(-5,4,5,gold);disc(5,-4,5,gold);
      line(-7,0,1,-7,gold,7);line(-4,-3,3,4,ink,2);break;
    case 'storm':
      disc(0,-4,5,gold);disc(5,-2,4,gold);disc(-5,-2,4,gold);
      for(let i=-1;i<=1;i++)line(i*5,4,i*5-2,8,light,2);break;
    case 'snow':
      rays(1,8);for(const d of [-1,1]){box(-2,6*d,5,1,light);box(6*d,-2,1,5,light);}
      break;
    case 'cog':
      rays(7,9);ring(0,0,7);disc(0,0,3,light);break;
    case 'wheel':
      rays(1,7);ring(0,0,9);disc(0,0,3,light);break;
    case 'moon':
      disc(0,0,9,gold);disc(4,-3,8,ink);disc(6,-6,1,light);break;
    case 'scroll':
      box(-8,-5,17,11,gold);
      for(const y of [-8,6])box(-10,y,21,2,light);
      for(const y of [-3,0,3])box(-5,y,y===3?6:11,1,ink);
      break;
    case 'hook':
      ring(0,2,6);box(-7,-5,7,7,ink);box(-1,-8,3,7,gold);box(-5,-8,11,2,light);break;
    case 'fan':
      disc(0,0,3,gold);
      for(const d of [-1,1]){disc(2*d,5*d,4,gold);disc(5*d,-2*d,4,gold);}
      disc(0,0,2,ink);break;
    case 'wave':
      for(const y of [-5,0,5]){
        stroke(-9,y,-4,y-2);stroke(-4,y-2,3,y+1);stroke(3,y+1,8,y-2);
      }
      break;
    case 'fire':
      disc(0,2,7,gold);line(0,-9,-3,-1,gold,4);line(6,-4,3,3,gold,2);
      disc(0,4,3,ink);box(-1,0,3,5,light);break;
    case 'rocket':
      disc(0,-3,4,gold);box(-4,-2,9,7,gold);disc(0,-2,2,ink);
      for(const d of [-1,1])stroke(3*d,1,7*d,7);
      box(-1,6,3,3,light);break;
    case 'mail':
      box(-10,-7,21,14,gold);box(-8,-5,17,10,ink);
      stroke(-8,-5,0,1);stroke(0,1,7,-5);break;
    case 'key':
      ring(-5,-2,5);box(-1,-3,12,3,gold);box(4,0,2,3,gold);box(8,0,3,5,gold);break;
    case 'clock':
      ring(0,0,9);stroke(0,-6,0,0);stroke(0,0,5,2);break;
    case 'scales':
      box(-9,-5,19,2,gold);box(-1,-8,3,16,gold);box(-5,7,11,2,gold);
      for(const d of [-1,1]) {
        const x=d*7;
        line(x,-4,x-3,2,gold);line(x,-4,x+3,2,gold);box(x-3,2,7,2,light);
      }
      break;
    case 'bolt':
      line(1,-8,-5,-1,gold,3);box(-5,0,11,2,gold);line(3,0,-2,7,light,3);break;
    case 'anchor':
      ring(0,-6,3);box(-1,-4,3,12,gold);box(-6,-2,13,2,gold);
      for(const d of [-1,1]){stroke(0,7,d*8,3);box(d*8-1,0,3,4,gold);}
      break;
  }
}

export function drawInteriorSign(ctx,b,world){
  const key=symbol.get(world);
  if(!key)return;
  const {p,box,panel}=b;
  const [,,,ink,body,cap,trim]=p;
  panel(173,258,70,29,body,cap,ink);
  panel(175,260,65,25,ink,trim,body);
  for(const d of [-1,1]) {
    const x=d===-1?178:223;
    for(let i=0;i<4;i++) {
      const w=4+((b.seed>>>(i*3))&7);
      box(d===-1?x+14-w:x,265+i*4,w,2,i===1?trim:cap);
    }
  }
  ctx.save();
  ctx.translate(208,272);
  emblem(b,key);
  ctx.restore();
}

export function interiorEmblem(world){
  return symbol.get(world);
}

// Banners occupy the two walls outside the playable columns. Pair the
// permanent guild symbol with the very colours sold at this counter.
export function drawArenaBanners(ctx,b,colors){
  const key=symbol.get(b.world);
  if(!key)return;
  const {box,disc}=b,ink='#10172a';
  for(const x of [16,400]){
    ctx.save();ctx.translate(x,143);
    box(-13,-26,26,47,ink);
    box(-12,-25,24,44,colors.shade);
    for(const d of [-1,1]){
      box(d<0?-12:10,-25,2,44,colors.coat);
      for(let j=0;j<12;j++)box(d<0?-12:12-j,19,j,12-j,colors.shade);
      disc(d*13,-26,2,colors.stitch);
    }
    box(-14,-27,28,2,colors.scarf);
    box(-10,-20,20,2,colors.stitch);box(-10,16,20,2,colors.stitch);
    disc(0,-1,12,ink);
    const p=b.p.slice();
    p[3]=ink;p[6]=colors.stitch;p[7]=colors.orbit;
    emblem({...b,p},key);
    ctx.restore();
  }
}
