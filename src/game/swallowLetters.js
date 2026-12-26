import manifest from './originalUniversesManifest.json' with {type:'json'};
import { ORIGINAL_CITY_PLACES } from './mosaicOriginalPlaces.js';
import { flightMaps } from './swallowMaps.js';
import { makeFlight } from './swallows.js';

// New correspondence following the three observations on each originalWalk.
// A returns a public copy. B hands the letter to its intended witness.
const mail=(fr,en,publicFr,publicEn,privateFr,privateEn,mark)=>({
  message:[fr,en], A:[publicFr,publicEn], B:[privateFr,privateEn], mark
});
const letters={
  neon_requiem:mail(
    'La vendeuse de Nadir-9 a déplié un coupon de soleil. Au verso, son fils lui demande de garder la lumière jusqu’au dernier train.',
    'A Nadir-9 vendor unfolded a daylight coupon. On the back her son asks her to keep the lights on until the last train.',
    'Ghostline affiche la recette du pliage. Un oiseau s’allume à chaque fenêtre du train.',
    'Ghostline posts the folding pattern. A bird lights up in every window on the train.',
    'La vendeuse suspend le coupon à son auvent. Sous la pluie, deux ombres se rejoignent.',
    'The vendor hangs the coupon from her awning. Two shadows meet in the rain.',
    'M5 26H43M11 26a13 13 0 0 1 26 0M24 4v5M6 10l5 5M42 10l-5 5M10 32h28M17 38h14'),
  aether_crown:mail(
    'Elara a retrouvé une soupape du quartier bas dans un panier vide. Sa chaîne tremble trois fois. Une équipe travaille encore sous les nuages.',
    'Elara found a lower district valve in an empty basket. Its chain shakes three times. A crew is still at work below the clouds.',
    'Les purgeurs impriment le code des coups sur les chaudières. Les paniers descendent ensemble.',
    'The valve crew stamps the knock code on the boilers. All the baskets descend together.',
    'Un mécanicien reçoit le dessin de sa soupape. Trois coups, une pause, trois coups. Elara remonte son panier.',
    'A mechanic gets the drawing of his valve. Three knocks, a pause, three more. Elara hauls up his basket.',
    'M8 7l12 22M40 7L28 29M12 30h24l-4 11H16zM24 5v17M18 10h12'),
  meridian_clockwork:mail(
    'À Méridiana, une mère réclame la seconde que le cadran a prise à la première bougie de son enfant.',
    'In Meridiana a mother asks for the second the clock took from her child’s first birthday candle.',
    'Les apprentis inscrivent la dette au cadran public. Toute la place retient son souffle pendant une seconde.',
    'Apprentices mark the debt on the public dial. The whole square holds its breath for a second.',
    'La poussière remonte dans le sablier. La mèche se rallume juste assez longtemps pour un deuxième vœu.',
    'Dust climbs the hourglass. The wick lights again just long enough for a second wish.',
    'M10 6h28M10 42h28M14 6Q14 19 24 24Q34 29 34 42M34 6Q34 19 24 24Q14 29 14 42M18 36l6-4 6 4'),
  iron_tempest:mail(
    'Mara gratte la suie du dirigeable. Sous le numéro de coque, un opérateur a gravé sa dernière demande de relève il y a quarante ans.',
    'Mara scrapes soot off the airship. Below its hull number a radio operator carved a request for relief forty years ago.',
    'La tour transmet la date de l’ordre. Les équipages coupent enfin la boucle radio.',
    'The tower broadcasts the date of the order. The crews finally cut the radio loop.',
    'Le casque de relève repose sur le siège. Un long soupir passe dans le câble avant le silence.',
    'A fresh headset rests on the seat. A long sigh travels down the cable before it falls silent.',
    'M6 20Q20 3 42 17Q35 33 8 24L3 29V14zM17 27v7h11l4-7M15 19l21-2'),
  helios_56:mail(
    'Celeste ouvre la valise lunaire. Une famille de Tomorrowville avait réservé le même siège pour tous les dimanches de 1956.',
    'Celeste opens the lunar suitcase. A Tomorrowville family booked the same seat for every Sunday in 1956.',
    'Au pavillon de l’Expo, les voyageurs alignent leurs billets. Le guichet cesse de revendre le dimanche.',
    'At the Expo the travellers line up their tickets. The desk stops reselling Sunday.',
    'La famille reçoit une poignée de poussière lunaire. Dans la vitrine, une petite lune s’éteint.',
    'The family gets a handful of moon dust. A tiny moon goes dark in the display.',
    'M27 6A18 18 0 1 0 42 27Q20 30 27 6M37 5v12M31 11h12M6 33l20-13'),
  kemet_devoured_sun:mail(
    'Sous la plume de la balance, Nefra distingue un nom tracé à l’encre pâle. La barque solaire va quitter les roseaux.',
    'Beneath the feather on the scales Nefra sees a name in pale ink. The solar barque is about to leave the reeds.',
    'Le scribe repeint le nom sur la corniche. La lumière le porte jusqu’à l’autre rive.',
    'The scribe paints the name back on the cornice. Light carries it to the far bank.',
    'Nefra glisse le nom sous la natte de la passeuse. La plume revient à l’équilibre.',
    'Nefra slips the name under the ferry keeper’s mat. The feather returns to balance.',
    'M4 23q18 14 40 0Q33 45 4 23M24 29V15M17 13a7 7 0 1 0 14 0a7 7 0 1 0-14 0M12 40h24'),
  imperium_aeternum:mail(
    'Quatre décrets rebaptisent la même place. Le boulanger a adressé une miche à sa sœur dans chacune des quatre époques.',
    'Four decrees rename one square. The baker addressed a loaf to his sister in each of the four eras.',
    'Aurelia fait graver les quatre adresses sur la borne. Pour la première fois, le facteur arrive avant le soir.',
    'Aurelia has all four addresses carved on the milestone. For once the post arrives before dusk.',
    'À la bonne porte une main prend le pain encore chaud. Trois ombres restent sur le seuil.',
    'A hand takes the warm bread at the right door. Three shadows linger on the step.',
    'M4 16L24 5l20 11zM8 40h32M12 21v14M20 21v14M28 21v14M36 21v14'),
  aegea_moirai:mail(
    'Une tisseuse a laissé une boucle libre dans le fil du labyrinthe. Elle demande où mène le couloir qui grince.',
    'A weaver left a loose loop in the labyrinth thread. She asks where the creaking corridor leads.',
    'Thaleia noue le plan au métier. Les prochains marcheurs auront le temps de sortir entre deux battements.',
    'Thaleia ties the map to the loom. The next walkers can get out between two beats.',
    'Le fil revient à sa tisseuse. Elle en fait une poignée pour ouvrir la porte depuis l’intérieur.',
    'The thread returns to its weaver. She makes a handle to open the door from the inside.',
    'M7 39V8h34v31H15V16h18v15H23v-7h3'),
  nine_realms_last_twilight:mail(
    'Eira pose la main dans une empreinte tiède du pont. Sous le gel, des voyageurs ont compté les retours du même couchant.',
    'Eira places her hand in a warm print on the bridge. Beneath the ice travellers counted each return of the same dusk.',
    'Les neuf couleurs du givre indiquent désormais les neuf haltes sûres. Les familles reprennent le pont.',
    'Nine colours in the frost now mark nine safe stops. Families cross the bridge again.',
    'Une moufle attend sur la rambarde. Ce soir, une autre main rejoint l’empreinte.',
    'A mitten waits on the rail. Tonight another hand joins the print.',
    'M24 4v40M7 14l34 20M7 34l34-20M15 8l9 8 9-8M15 40l9-8 9 8'),
  tawantinsuyu_split_sun:mail(
    'Killa Mayu réunit quatre cordelettes au relais. Un nœud manque là où la route haute longe le précipice.',
    'Killa Mayu joins four cords at the relay. A knot is missing where the high road skirts the cliff.',
    'Les messagers reportent la déviation sur les quatre brins. Le prochain relais prépare de l’eau.',
    'The runners record the detour on all four cords. The next relay prepares water.',
    'Le dernier chasqui ajoute son nœud et descend par la crête. En contrebas, sa fille agite un ruban.',
    'The last chasqui adds his knot and takes the ridge. Below, his daughter waves a ribbon.',
    'M5 9Q24 17 43 9M10 12v23M19 14v27M29 14v20M38 12v26M6 24h8M15 30h8M25 21h8M34 28h8'),
  yomi_no_kage:mail(
    'La Parade s’arrête devant une tablette blanche. Rei a recueilli la goutte où se reflète le dernier trait du nom.',
    'The Parade stops at a blank tablet. Rei caught the drop that reflects the final stroke of a name.',
    'Le nom sèche sur le bois. La Parade repart et chaque ombre s’incline à son tour.',
    'The name dries on the wood. The Parade moves on, each shadow bowing in turn.',
    'Rei rend la goutte au vieil encrier. La nuit suivante, sa propriétaire signe elle-même.',
    'Rei returns the drop to the old inkpot. The next night its owner signs for herself.',
    'M8 17l16-10 16 10v24H8zM24 19Q9 35 24 36Q39 35 24 19'),
  mandate_nine_heavens:mail(
    'Lin Yue ouvre la plus longue pétition du Bureau. Le fleuve demande qu’on laisse une arche libre sous le nouveau pont.',
    'Lin Yue opens the Bureau’s longest petition. The river asks for one free arch under the new bridge.',
    'La requête trouve sa place au registre. Le plan du pont laisse une arche au courant.',
    'The petition enters the register. The plans leave one arch to the current.',
    'Sur la rive une batelière reçoit le rouleau. Au matin elle montre aux maçons la marque des crues.',
    'A boatwoman receives the scroll. In the morning she shows the masons the high water mark.',
    'M4 25Q24-6 44 25H4M15 25q9-17 18 0M5 33q5-5 10 0t10 0t10 0t9 0M13 40h22'),
  mythos_primordia:mail(
    'Astra a gardé le son d’une île disparue dans un coquillage. Une vague minuscule arrive à l’Archive toutes les heures.',
    'Astra kept the sound of a vanished island in a shell. A tiny wave reaches the Archive every hour.',
    'L’étiquette du rayon porte enfin une saison. À chaque lecture, une plage apparaît un instant.',
    'The shelf label finally bears a season. A beach appears for an instant with every reading.',
    'Le coquillage retourne à la voix qui a nommé l’île. Sur le sable, une seconde vague rejoint la première.',
    'The shell returns to the voice that named the island. A second wave meets the first on the sand.',
    'M7 39Q-2 14 18 8Q39 1 41 23Q41 40 23 37Q8 34 17 20Q26 12 32 23Q34 30 24 29'),
  crownless_sea:mail(
    'Une chaloupe a voté après la fermeture du scrutin. Ysara reconnaît le nœud du plus jeune mousse.',
    'A longboat voted after the poll closed. Ysara recognises the youngest deckhand’s knot.',
    'On recompte sur le quai. Les prochaines élections attendront la dernière chaloupe.',
    'The quay holds a recount. Future elections will wait for the last longboat.',
    'La corde tombe dans la main du mousse. Il remonte à bord et demande lui-même la parole.',
    'The rope drops into the deckhand’s hand. He climbs aboard and asks to speak for himself.',
    'M5 31h38l-8 9H13zM24 31V5L8 25h16M30 11l10 14H30z'),
  aetherion_seven_laws:mail(
    'Un huitième tampon se cache sous les sept visas d’un traité. Lyra voit une aile battre dans la marge.',
    'An eighth stamp hides under seven permits on a treaty. Lyra sees a wing beating in the margin.',
    'Les bibliothécaires classent le feuillet parmi les sorts vivants. La marge lui sert de perchoir.',
    'The librarians file the page among the living spells. Its margin becomes a perch.',
    'Lyra rend le feuillet à son apprentie. À la fenêtre ouverte, le sort déplie sa deuxième aile.',
    'Lyra returns the page to her apprentice. By the open window the spell unfolds a second wing.',
    'M24 39Q13 31 5 34V10q10-2 19 6q9-8 19-6v24Q34 31 24 39V16M11 18l7 3M37 18l-7 3'),
  infernum_nine_pits:mail(
    'Mercy reconnaît deux fois le même regret sur la balance. La première quittance se consume déjà.',
    'Mercy spots the same regret twice on the scales. The first receipt is already burning.',
    'Les cendres sont versées au dossier. Le marché doit revoir chaque dette pesée ce soir.',
    'The ashes enter the case file. The market must review every debt weighed tonight.',
    'Le débiteur souffle sur la cendre. Le montant s’efface de son poignet, et lui seul sait pourquoi.',
    'The debtor blows on the ash. The sum fades from his wrist, and only he knows why.',
    'M24 5v35M14 40h20M6 13h36M11 13L4 29h14zM37 13l-7 16h14z'),
  ilyr_concordat:mail(
    'La pause du chœur dure une page entière. Seyra sent la vitre vibrer sous son siège. La colonie a répondu pendant le silence.',
    'The choir rests for an entire page. Seyra feels the glass beneath her seat vibrate. The colony answered during the silence.',
    'La transcription réserve une portée à la vitre. Une nouvelle voix siège à l’Assemblée.',
    'The transcript gives the glass its own stave. A new voice sits in the Assembly.',
    'Seyra pose la lettre sur le verre. De très loin, cinq coups légers lui reviennent.',
    'Seyra sets the letter on the glass. From far away five soft taps come back.',
    'M4 24h5l4-11 5 20 6-28 6 38 5-27 4 8h5'),
  drowned_testament:mail(
    'La cloche sous les planches de Greywake sonne avant le clocher du cap. Mara a relevé l’écart sur une carte encore salée.',
    'The bell below the Greywake pier rings before the one on the headland. Mara timed the gap on a salt-stained chart.',
    'La carte sèche à la capitainerie. Les pilotes prennent le large dès la première note.',
    'The chart dries at the harbour office. Pilots head out at the very first note.',
    'La gardienne du phare reçoit la carte. Cette nuit elle répond à la cloche en éteignant sa lampe.',
    'The lighthouse keeper receives the chart. Tonight she answers the bell by turning off her lamp.',
    'M10 34Q15 31 15 19Q15 8 24 8Q33 8 33 19Q33 31 38 34zM20 40h8M7 15l-3 9M41 15l3 9'),
  valedor_shattered_crown:mail(
    'Brokk retrouve la note de la cloche dans une enclume fêlée. Les sept ateliers veulent savoir quand reprendre le travail.',
    'Brokk hears the bell’s note in a cracked anvil. The seven workshops ask when they can resume work.',
    'La note retentit au parvis. Du port à la forge, les sept marteaux repartent ensemble.',
    'The note rings across the square. From harbour to forge all seven hammers resume together.',
    'Une apprentie reçoit la recette de l’alliage. Elle tire de la fêlure un son qui lui appartient.',
    'An apprentice gets the alloy recipe. She draws a sound of her own from the crack.',
    'M4 14h40L32 26H17Q8 25 4 14M18 26l-5 12h24l-6-12M28 14l-5 6 3 4'),
  aevum_fracture:mail(
    'Le voyageur du guichet fermé attend toujours sa monnaie. Élise compare les trous des billets d’hier et de demain.',
    'The traveller at the closed window still waits for change. Élise compares the punches on yesterday’s and tomorrow’s tickets.',
    'Les quatre gares adoptent un poinçon commun. L’heure de départ tient enfin sur une seule ligne.',
    'Four stations adopt one punch. The departure time finally fits on a single line.',
    'Le voyageur reçoit sa pièce. Il la glisse dans la fente d’hier et monte dans le train de demain.',
    'The traveller gets his coin. He slips it into yesterday’s slot and boards tomorrow’s train.',
    'M5 11h38v9q-8 4 0 8v9H5v-9q8-4 0-8zM29 13v5M29 22v4M29 30v5M12 24h10'),
  quai_zero:mail(
    'Au fond du sac, Lise retrouve la demande qui a lancé les oiseaux. « Quand le courrier reprendra, comment saurez-vous que nous sommes arrivés ? » La presse des retours balaie le quai.',
    'Lise finds the note that sent the birds out in the first place. “When the mail runs again, how will you know we made it?” The returns press sweeps the platform.',
    'Lise accroche les accusés de réception à la balustrade. Avec la brise, les feuilles applaudissent la dernière arrivée.',
    'Lise hangs the receipts on the rail. In the breeze the sheets applaud the last arrival.',
    'Lise glisse les réponses dans le sac de la passagère. Elle revient une minute plus tard pour remercier l’Ancre.',
    'Lise slips the replies into the passenger’s bag. A minute later she returns to thank the Anchor.',
    'M4 11l19 11L43 7l-8 17 5 13-16-9-13 13 2-17zM23 22l1 6')
};
export const lastPost='quai_zero';
const originals=new Map(manifest.universes.map(w=>[w.key,w]));
export const posts=Object.entries(letters).map(([id,note],n)=>{
  const world=originals.get(id);
  const city=ORIGINAL_CITY_PLACES[world?.universe];
  return {id,note,world:world?.universe||'Nexus de Convergence',
    place:city?[city.fr,city.en]:['La presse des retours','The returns press'],
    author:id==='valedor_shattered_crown'?'Brokk Embervein':world?.heroes[0].name||'Lise',
    image:city?'images/oc-worlds/v2/'+id+'/stages/'+city.stageId+'.png':null,
    color:world?.visual.colors.grid||'#ffcb7c',sector:Math.floor(n/5),
    field:makeFlight(id,flightMaps[id],n>=15)};
});

export const sectors=[
  ['Les lumières louées','Borrowed lights'],
  ['Les chemins du soleil','Paths of the sun'],
  ['La marge et le vent','Wind in the margins'],
  ['L’heure des retours','Return to sender'],
  ['La dernière passagère','The last passenger']
];
