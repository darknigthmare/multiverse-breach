import { roofJournal } from './windowRoutes.js';
import { dies } from './sealDecks.js';

// Each row of the loom holds five pieces, A–E through P–T. The pins at
// both ends are fixed. Every segment must light before a reply can be sent.
const event=(line,question,publicReply,privateReply)=>({line,question,answers:[publicReply,privateReply]});
export const festivals={
  neon_requiem:event('AFGBCDIHMLQRST',
    ['On m’offre un wagon entier. Qui aura droit au soleil ce soir ?','They gave me a whole carriage. Who gets the sunlight tonight?'],
    ['La rame s’arrête à tous les étages du bazar. Les auvents deviennent des jardins.','The train stops on every level of the bazaar. The awnings become gardens.'],
    ['Nyra montre à la marchande comment garder un matin dans sa poche.','Nyra shows the vendor how to keep a morning in her pocket.']),
  aether_crown:event('PKLGHINOT',
    ['Les racines soulèvent la soupape. Où replanter le verger ?','The roots are lifting the valve. Where shall we plant the orchard?'],
    ['Elara amarre la nacelle au marché. Le pont laisse tomber des pommes dans les paniers.','Elara moors the gondola by the market. Apples fall from the bridge into baskets.'],
    ['La dernière île reçoit ses trois arbres. Chacun siffle dans un ton différent.','The last island receives three trees. Each whistles a different note.']),
  meridian_clockwork:event('EJIHGFABCD',
    ['Il reste une minute dans le ressort. À qui la rendre ?','The spring has a minute left. Who should get it back?'],
    ['La place entière s’arrête pour entendre la fin de l’histoire.','The entire piazza stops to hear the end of the story.'],
    ['Seraphine remonte une seule montre. Père et fils ont le temps de se dire au revoir.','Seraphine winds a single watch. Father and son have time to say goodbye.']),
  iron_tempest:event('BAFKPQRMHIJ',
    ['Huit paires de lunettes, sept pilotes. Qui manque à l’appel ?','Eight pairs of goggles, seven pilots. Who is missing?'],
    ['Mara ouvre le hangar aux apprentis. Le huitième avion vole à nouveau.','Mara opens the hangar to the apprentices. The eighth plane flies again.'],
    ['Le veilleur reçoit les lunettes. Il aperçoit enfin la silhouette qu’il guidait dans le grain.','The watchman receives the goggles. He finally sees the shape he guided through the squall.']),
  helios_56:event('JEDCHGLMNST',
    ['Le monorail repart en 1956. Quel âge faut-il avoir pour monter ?','The monorail leaves for 1956. How old must you be to board?'],
    ['Le guichet accepte tous les âges. Les visiteurs de demain se reconnaissent au rire.','The booth accepts all ages. Tomorrow’s visitors recognise each other by their laughter.'],
    ['Celeste réunit les trois fillettes sur le banc de leur première photo.','Celeste seats the three girls on the bench from their first photograph.']),
  kemet_devoured_sun:event('OTSRQPKFGBC',
    ['La perle pèse autant que la plume. Où dois-je la poser ?','The bead weighs as much as the feather. Where should I put it?'],
    ['Sur la proue, la perle guide toutes les barques vers la rive des noms retrouvés.','On the prow the bead guides every boat to the shore of recovered names.'],
    ['Nefra la pose dans la paume du scribe. Son ombre signe le registre.','Nefra puts it in the scribe’s palm. His shadow signs the register.']),
  imperium_aeternum:event('DCBGLKPQRSTO',
    ['Quatre dates pour un seul jugement. Laquelle doit faire foi ?','Four dates for one verdict. Which should stand?'],
    ['Les quatre dates restent aux Rostres. Le Forum inscrit le droit de faire appel.','All four dates stay on the Rostra. The Forum adopts a right of appeal.'],
    ['Aurelia remet au garçon la tessère sans date. Il grave celle de son choix.','Aurelia gives the boy an undated token. He engraves the date he chooses.']),
  aegea_moirai:event('KFGHCBA',
    ['Le fil traversera encore une fois le seuil. Qui le tiendra ?','The thread will cross the threshold once more. Who will hold it?'],
    ['Les tisserands nouent une rampe le long du passage. Chacun peut sortir seul.','The weavers knot a handrail along the passage. Anyone can walk out alone.'],
    ['Thaleia relie les poignets des deux frères. Un seul pas les ramène sur la plage.','Thaleia ties the brothers’ wrists together. One step takes them back to the beach.']),
  nine_realms_last_twilight:event('QRMHIDEJON',
    ['Un dernier clou suffit. Que faut-il réparer avant la nuit ?','One nail left. What shall we mend before night?'],
    ['Le pont tient jusqu’au passage de la neuvième famille.','The bridge holds until the ninth family crosses.'],
    ['Eira répare le banc de la passeuse. Une rame se range à côté de la sienne.','Eira mends the ferrywoman’s bench. Another oar slides beside hers.']),
  tawantinsuyu_split_sun:event('TOJIHMLKFA',
    ['Les nouvelles des deux versants se contredisent. Quelle corde tendre ?','News from the two slopes conflicts. Which cord should we stretch?'],
    ['Les messagères tressent les deux couleurs. On peut lire les nouvelles des deux vallées.','The couriers braid both colours. People can read news from either valley.'],
    ['Killa noue les deux bouts au relais. Les témoins se parlent au milieu du pont.','Killa knots both ends at the relay. The witnesses meet halfway across the bridge.']),
  yomi_no_kage:event('AFKLGHINMRST',
    ['Le ruban attend deux noms. Le laisserai-je blanc ?','Two names belong on this ribbon. Should I leave it blank?'],
    ['Les lanternes portent deux signes choisis par les voix. La cour les salue.','The lanterns bear two signs chosen by the voices. The courtyard greets them.'],
    ['Rei ferme le ruban vierge autour du portique. Seul le vent entend les noms.','Rei ties the blank ribbon around the gate. Only the wind hears the names.']),
  mandate_nine_heavens:event('BCDEJONMLGF',
    ['Il ne reste qu’un trait d’encre pour dix mille signatures.','One stroke of ink remains for ten thousand signatures.'],
    ['Lin trace la route des greniers ouverts. Le riz retrouve chaque village.','Lin draws a route between the open granaries. Rice reaches every village.'],
    ['Au dos du panier, Lin dessine le toit du premier donateur.','On the back of the basket Lin sketches the first donor’s roof.']),
  mythos_primordia:event('FGLQRSNID',
    ['La phrase a pondu une étoile. Où doit-elle éclore ?','The sentence laid a star. Where should it hatch?'],
    ['Au-dessus de l’embarcadère, un essaim de verbes accueille les voyageurs.','Over the landing a swarm of verbs greets the travellers.'],
    ['L’enfant glisse l’étoile dans la reliure. Le livre respire.','The child slips the star into the binding. The book breathes.']),
  crownless_sea:event('JEDIHGLQP',
    ['La soupe est prête et la marée monte. À qui servir la première louche ?','Soup is ready and the tide is rising. Who gets the first bowl?'],
    ['Ysara dresse la table sur la digue. Les navires en rade allument leurs cuisines.','Ysara sets the table on the seawall. Ships at anchor light their stoves.'],
    ['La brodeuse goûte sa propre recette. Elle y reconnaît la mer de son enfance.','The embroiderer tastes her recipe. She recognises the sea of her childhood.']),
  aetherion_seven_laws:event('SNMLGBCDIJ',
    ['Le signet traverse le verre. Quelle page lui confier ?','The bookmark passes through glass. Which page should it carry?'],
    ['Sept lectrices donnent chacune une ligne. Le règlement accueille une huitième voix.','Seven readers each give one line. The code admits an eighth voice.'],
    ['Lyra ouvre le livre à la dédicace. Une réponse apparaît dans la marge.','Lyra opens the book at its dedication. An answer appears in the margin.']),
  infernum_nine_pits:event('AFKPQLMNIJ',
    ['Le reçu brûle encore. Où renverser l’encrier ?','The receipt still burns. Where should I spill the ink?'],
    ['La pluie noire efface le prix de passage à la grille.','Black rain washes away the toll painted on the gate.'],
    ['Mercy couvre le nom du débiteur. Les collecteurs passent sans le voir.','Mercy covers the debtor’s name. The collectors walk past him.']),
  ilyr_concordat:event('RMHGBCDINOT',
    ['La capsule ne peut porter qu’une voix à la fois. Qui ouvre la séance ?','The capsule can carry only one voice at a time. Who opens the session?'],
    ['Seyra lance une rotation. À chaque tour de l’anneau, une colonie prend la parole.','Seyra starts a rotation. At each turn of the ring another colony speaks.'],
    ['Le siège vide livre son dernier message. L’assemblée en respecte le silence final.','The empty seat delivers its last message. The assembly honours the silence at its end.']),
  drowned_testament:event('EJOTSNMHCB',
    ['La clef ne tournera qu’une fois. Quelle porte ouvrir ?','The key will only turn once. Which door should open?'],
    ['Le phare s’ouvre. Chaque famille suspend une adresse à la rampe.','The lighthouse opens. Every family hangs an address from the rail.'],
    ['À la maison de la jetée, Mara tire la chaise restée vide depuis la crue.','At the house by the pier Mara pulls out the chair left empty since the flood.']),
  valedor_shattered_crown:event('PKFABCHGLMR',
    ['La première poignée s’est détachée du cercle. Où la river ?','The first handle came off the ring. Where should we rivet it?'],
    ['Brokk la fixe aux pavés. Les enfants soulèvent la trappe de la vieille forge.','Brokk fixes it to the paving. The children lift the trapdoor to the old forge.'],
    ['Le plus jeune apprenti reçoit sa première poignée de marteau.','The youngest apprentice gets a first hammer handle.']),
  aevum_fracture:event('BGLMNSTOJED',
    ['La montre indique deux départs. Lequel annoncer ?','The watch shows two departures. Which should I announce?'],
    ['Les deux quais partagent une horloge. Les voyageurs choisissent leur lendemain.','Both platforms share one clock. Travellers choose their tomorrow.'],
    ['Élise garde une place à côté de l’enfant. La montre s’arrête au premier rire.','Élise keeps a seat beside the child. The watch stops at the first laugh.']),
  quai_zero:event('KLGBCDINST',
    ['Mon écriture, mon timbre… Est-ce que je peux enfin décacheter cette lettre ?','My handwriting, my stamp… Can I finally open this letter?'],
    ['Sous la marquise, Lise lit vingt invitations. La presse ferme pour son premier jour de congé.','Under the canopy Lise reads twenty invitations. The press closes for her first day off.'],
    ['Dans sa loge, Lise trouve un billet aller simple. Au dos, elle a écrit « quand tu voudras ».','In her booth Lise finds a one-way ticket. On the back she has written “whenever you like”.'])
};

// NESW bits match quarter turns in SVG space. A path has no branches.
// Test the actual connected chain, rather than a fixed click sequence.
const offsets=[-5,1,5,-1];
const rotate=n=>((n<<1)&15)|(n>>>3);
export function loom(post){
  const chain=[...festivals[post.id].line].map(c=>c.charCodeAt(0)-65);
  return Array.from({length:20},(_,cell)=>{
    const i=chain.indexOf(cell);
    if(i<0)return null;
    const ends=i===0||i===chain.length-1;
    const target=[chain[i-1],chain[i+1]].reduce((bits,n)=>n===undefined?bits:bits|1<<offsets.indexOf(n-cell),0);
    const start=ends?target:(i+cell)%3===0?rotate(rotate(rotate(target))):rotate(target);
    return {start,target,ends,first:!i};
  });
}
export function circuit(board,turns){
  if(typeof turns!=='string'||turns.length!==20||/[^0-3]/.test(turns))return null;
  const tiles=board.map((piece,i)=>{
    let code=piece?.start||0;
    for(let n=0;n<Number(turns[i]);n++)code=rotate(code);
    return code;
  });
  const lit=new Set();
  let at=board.findIndex(p=>p?.first);
  let broken=at;
  while(at>=0&&!lit.has(at)){
    lit.add(at);
    broken=at;
    let next=-1;
    for(let d=0;d<4;d++){
      if(!(tiles[at]&(1<<d)))continue;
      const to=at+offsets[d];
      if(lit.has(to)||Math.abs(to%5-at%5)>1||!(tiles[to]&(1<<((d+2)%4))))continue;
      next=to;
    }
    at=next;
  }
  const done=lit.size===board.filter(Boolean).length;
  const hint=done?-1:board.findIndex((p,i)=>p&&p.target!==tiles[i]&&
    (lit.has(i)||offsets.some(step=>i+step===broken)));
  return {lit,tiles,done,hint};
}
export function turnPiece(board,turns,i){
  if(!board[i]||board[i].ends)return turns;
  return turns.slice(0,i)+(Number(turns[i])+1)%4+turns.slice(i+1);
}
export const emptyTurns='0'.repeat(20);
export function festivalBook(progress,post,jobs=roofJournal(progress,post)){
  if(!jobs.anchor?.best||!jobs.relay?.best)return null;
  const row=progress?.festivalLine?.[post.id],board=loom(post);
  const won=[0,1].map(n=>Boolean(circuit(board,row?.proofs?.[n])?.done));
  const worn=[0,1].includes(row?.worn)&&won[row.worn]?row.worn:null;
  return {won,worn,draft:circuit(board,row?.draft)?row.draft:emptyTurns};
}
export function saveFestival(progress,post,turns,answer=null){
  const net=circuit(loom(post),turns);
  if(!net||answer!==null&&(!net.done||![0,1].includes(answer)))return progress;
  const book=festivalBook(progress,post);
  if(!book)return progress;
  const all=progress.festivalLine,row=all?.[post.id];
  const proofs={...row?.proofs};
  if(answer!==null)proofs[answer]=turns;
  return {...progress,festivalLine:{...all,[post.id]:{proofs,worn:answer??book.worn,draft:answer===null?turns:emptyTurns}}};
}
export function pinFestival(progress,post,choice){
  const current=festivalBook(progress,post);
  if(!current||choice!==null&&(![0,1].includes(choice)||!current.won[choice]))return progress;
  const all=progress.festivalLine;
  if(!all?.[post.id])return progress;
  return {...progress,festivalLine:{...all,[post.id]:{...all[post.id],worn:choice}}};
}
export function badge(post,choice){
  const frame=choice===0?'M48 4L87 25V69L48 92L9 69V25Z':'M48 4L78 15L92 49L72 75L48 92L24 75L4 49L18 15Z';
  const rim=choice===0?'#ffd27d':'#83fff4';
  const [,metal,mark,detail]=dies[post.id];
  return '<svg xmlns="http://www.w3.org/2000/svg" width="384" height="432" viewBox="0 0 96 108">'+
    '<path d="M22 64V105L48 91L74 105V64" fill="'+post.color+'" stroke="#061629" stroke-width="4"/>'+
    '<path d="'+frame+'" fill="#102337" stroke="'+rim+'" stroke-width="4"/>'+
    '<circle cx="48" cy="47" r="32" fill="#061528" stroke="'+post.color+'" stroke-width="2"/>'+
    '<g transform="translate(24 31)" fill="none" stroke-linejoin="round"><path stroke="'+metal+'" stroke-width="3" d="'+mark+'"/>'+
    '<path stroke="'+rim+'" stroke-width="2" d="'+detail+'"/></g></svg>';
}
