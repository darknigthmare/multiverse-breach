// Couriers of Midnight. Each order specifies its own pattern, material,
// dyes, title and delivery. The identity rig comes from the same wearer's
// approved Nexus wardrobe, including the three marine helmets.
const orders={
  neris_vale:['41','23535d ffd774','Atlas de sel','Salt atlas','Neris grave le chemin du phare sur la doublure de sa veste.','Neris etches the way to the beacon into her jacket lining.'],
  oryn_pell:['17','333766 77ffdc','Cloche de relève','Relief bell','Oryn referme son scaphandre sur une lettre pleine d’air.','Oryn seals an air-filled letter inside his diving suit.'],
  sio_lume:['62','782e70 f29aab','Échos de la fosse','Trench echoes','Sio transmet le nom du dernier plongeur dans les reflets de sa traîne.','Sio flashes the last diver’s name in the folds of her train.'],
  arca_mirelle:['33','402e76 87fef9','Reliure des absents','Binding the absent','Mirelle recoud la page dont les lettres disparaissent à minuit.','Mirelle binds the page whose letters disappear at midnight.'],
  seraphine_meridius:['72','17517d ff9155','Pli de présidence','Presidential dispatch','Seraphine glisse une objection sous le sceau de la séance.','Seraphine slips a dissenting note beneath the session seal.'],
  arca_bastion:['11','26545a ffd278','Rempart des plis','Letter bastion','Bastion ouvre ses épaulières aux lettres que le vent rabat sur la porte.','Bastion catches letters blown against the gate in his open pauldrons.'],
  player_anchor:['04','293e70 6ff4b1','Minuit au poignet','Midnight at the wrist','L’Ancre porte la première adresse de Lise sous le gantelet gauche.','The Anchor carries Lise’s first address under the left gauntlet.'],
  arca_nova:['45','a93349 9ceafa','Courrier des astres','Star post','Nova dresse sa hampe au-dessus des toits pour guider les plis égarés.','Nova raises her pole above the roofs to guide lost letters.'],
  arca_marrow:['86','732c41 ffec9e','Foyer ambulant','Walking furnace','Marrow garde la cire chaude entre les plis du tablier.','Marrow keeps the sealing wax warm inside the apron folds.'],
  arca_sable:['26','645077 fed799','Piste des timbres','Stamp trail','Sable suit les timbres abandonnés aux carrefours des Marges.','Sable follows stamps scattered across the crossroads of the Margins.'],
  arca_loom:['53','134264 ff96cc','Ourlet de retour','Return hem','Loom confie au drone le fil qui ramène les coursiers à la maison.','Loom gives the drone a thread to lead couriers home.'],
  arca_tessera:['67','27557f f7c4ef','Verre de franchise','Franking glass','Tessera presse le vitrail contre la lettre pour y laisser sa lumière.','Tessera presses stained glass against the letter to leave its light behind.'],
  arca_quillon:['76','5b3555 ffd290','Acte de passage','Transit deed','Quillon certifie le premier détour sans déchirer le registre.','Quillon certifies the first detour without tearing the ledger.'],
  arca_nadir:['00','19547a ffaf42','Dernier sprint','Final sprint','Nadir dégrafe une aile du harnais pour franchir la fenêtre étroite.','Nadir unclips a harness wing to slip through the narrow window.'],
  arca_elyra:['37','4956a0 f8deb0','Encre du Seuil blanc','White Threshold ink','Elyra plie un refus en quatre et le remet en main propre.','Elyra folds a refusal in quarters and delivers it by hand.'],
  arca_oryn:['81','433757 ff7358','Plaques de la Route X','Route X plates','Oryn porte sur son tablier le nom des portes encore closes.','Oryn wears the names of doors still shut on his apron.'],
  nyra_vale:['05','273757 ff89a5','Verrière de pluie','Rain canopy','Nyra roule un coupon de soleil dans la manche qui reste sèche.','Nyra rolls a sunlight coupon into her one dry sleeve.'],
  jax_rook:['26','453c5e 6bfbd3','Chaîne du dernier métro','Last train chain','Jax attache chaque wagon à la promesse de rentrer avant le jour.','Jax binds each carriage to a promise to get home before dawn.'],
  imani_quell:['87','184554 ffa63f','Garde de la clinique','Clinic watch','Imani fixe le diagnostic sous le drone pour gagner un étage.','Imani straps the diagnosis under a drone to reach the next floor.'],
  elara_voss:['72','672e44 8eeec4','Voilure du verger','Orchard sails','Elara dévie la vapeur pour laisser passer les pommes du pont.','Elara vents the steam to let the deck apples through.'],
  bram_quill:['86','594164 f9d84a','Manche de soupape','Valve cuff','Bram isole la soupape avec la manche d’un uniforme de quart.','Bram insulates the valve with the sleeve of a watch uniform.'],
  merek_flint:['11','304458 fb974b','Poids des nacelles','Gondola weights','Merek équilibre la cabine avec le courrier des trois ponts.','Merek balances the cabin with mail from all three decks.'],
  lio_ferrante:['00','344369 ff9754','Le tour des cadrans','Dial circuit','Lio court à rebours pour rattraper une minute mal estampillée.','Lio runs backwards to recover a misprinted minute.'],
  brother_ors:['36','5f3d37 b4e9e9','Les heures creuses','Hollow hours','Ors dissimule le battant de la cloche sous sa pèlerine.','Ors hides the bell clapper beneath his cape.'],
  mara_veylan:['24','445f5c ffb36a','Dépêche de traverse','Sleeper dispatch','Mara relie le wagon de tête au poste de secours par une corde.','Mara runs a rope from the lead car to the aid post.'],
  anton_rook:['16','56384b fff39d','Acier des aiguilles','Switch steel','Anton redresse une aiguille avec le rebord de son brassard.','Anton straightens a track switch with the rim of his bracer.'],
  ilya_cross:['05','2c394d ff7366','Rotor de relève','Relief rotor','Ilya maintient le pli au-dessus des rails dans le souffle du rotor.','Ilya keeps the letter above the rails in the rotor wash.'],
  celeste_ray:['47','155d68 f7db94','Anamnèse lunaire','Moon history','Celeste inscrit une fréquence vitale sur la vitre du sas.','Celeste traces a vital signal on the airlock glass.'],
  nova_bell:['01','962d4c 92f6ff','Dérive sur Helios','Helios drift','Nova ajuste ses bottes au faible poids du sac postal.','Nova tunes her boots to the low gravity of the mailbag.'],
  aura_7:['17','365381 ff7c45','Batterie de secours','Backup cell','AURA-7 réserve sa dernière cellule pour la lampe du relais.','AURA-7 saves its last cell for the relay lamp.'],
  nefra_balance:['62','543957 f8d65b','Le poids de la plume','Weight of a feather','Nefra pèse la lettre avant d’y ajouter la plume du jugement.','Nefra weighs the letter before adding the feather of judgment.'],
  khepri_sen:['71','235270 ffcf52','La barque des noms','Barque of names','Khepri-Sen grave trois noms sur la coque que le soleil a quittée.','Khepri-Sen carves three names on the hull the sun abandoned.'],
  taset_lioness:['23','7a3a2f fce575','Griffes du matin','Morning claws','Taset griffe le sable pour indiquer le passage du messager.','Taset claws a path in the sand for the messenger.'],
  aurelia_marcellina:['34','803c47 ffe7a2','Lueur du Forum','Forum light','Aurelia apporte au Forum la liste des foyers encore allumés.','Aurelia carries a list of burning hearths to the Forum.'],
  cassian_varro:['11','713c4c ffab52','Écailles de la relève','Changing guard','Cassian cache un ordre de relève entre deux plaques de cuivre.','Cassian hides relief orders between two copper plates.'],
  numa_corvinus:['76','173f65 ffab63','Cire du tribun','Tribune wax','Numa réchauffe le sceau du tribun dans le pli de son manteau.','Numa warms the tribune’s seal in a fold of his coat.'],
  thaleia_naxos:['22','2f4d84 ffba79','Coursière du dédale','Maze runner','Thaleia marque les angles du dédale avec des bandes de sa ceinture.','Thaleia marks the maze corners with strips from her sash.'],
  melantho_seer:['63','784674 fbc587','Fils en suspens','Threads in waiting','Melantho laisse une boucle ouverte pour la réponse des Moires.','Melantho leaves a loop open for the Fates to reply.'],
  doros_bronzehand:['81','694a39 6ffae9','Sceau de bronze','Bronze seal','Doros frappe le cachet du revers de sa main de bronze.','Doros stamps the seal with the back of his bronze hand.'],
  eira_hrafnsdottir:['14','274a66 ece7ff','Cotte des racines','Root mail','Eira porte aux racines un éclat du pont brisé.','Eira brings a shard of the broken bridge to the roots.'],
  sten_ulfsson:['24','263e5a 9cd7ee','Pisteur du crépuscule','Twilight tracker','Sten double sa cape de laine pour que la lettre survive au gel.','Sten lines his cloak with wool to keep the letter from freezing.'],
  yrsa_rune_binder:['37','334775 a7fffd','Runes de dégel','Thaw runes','Yrsa libère le nom gelé dans la boucle de sa broche.','Yrsa frees the name frozen in the clasp of her brooch.'],
  killa_mayu:['50','843f3e ffe666','Pont du soleil fendu','Split sun bridge','Killa lance un fil au-delà du pont pour ramener le message.','Killa casts a thread over the bridge to draw the message back.'],
  rumi_illa:['16','563839 ffdf83','Ancre de montagne','Mountain anchor','Rumi ancre les lacets du sentier avec ses crochets.','Rumi secures the switchbacks with climbing hooks.'],
  sumaq_khipu:['53','72396a fcd85d','Le nœud de minuit','Midnight knot','Sumaq noue la réponse à côté de la question sur son khipu.','Sumaq knots the answer beside the question on the khipu.'],
  rei_kagetsu:['63','304377 ffafa0','Plis du sanctuaire','Shrine folds','Rei plie trois cartes pour que le sanctuaire reconnaisse le courrier.','Rei folds three cards so the shrine can recognise the post.'],
  aoi_mikazuki:['02','963451 ffd2a1','Croissant de veille','Watch crescent','Aoi découpe un croissant de papier au clair de lune.','Aoi cuts a paper crescent in the moonlight.'],
  daichi_kurogane:['11','263a55 ff694f','Heurtoir de fer','Iron knocker','Daichi annonce les plis de Yomi en frappant trois coups.','Daichi announces the letters of Yomi with three knocks.'],
  lin_yue:['32','17605d ffe1aa','Encre du fleuve','River ink','Lin Yue trempe son pinceau dans le reflet du neuvième ciel.','Lin Yue dips a brush in the reflection of the ninth heaven.'],
  wei_long:['71','2b5b54 f9b445','Grande voie céleste','High sky road','Wei Long replie son étendard pour emprunter la voie des toits.','Wei Long folds the banner to take the roof road.'],
  mei_zhen:['62','853568 94ffdc','Lame du reflet','Reflection blade','Mei Zhen lit dans sa lame les caractères inversés du pli.','Mei Zhen reads the reversed characters in her blade.'],
  astra_vey:['47','3e427d e1b9ff','Rose des premiers vents','First wind rose','Astra fixe l’aiguille sur le vent qui précède le Premier Chant.','Astra sets the needle to the wind before the First Song.'],
  korun_stoneborn:['16','544865 ffa463','Courrier de basalte','Basalt post','Korun scelle le message dans une veine de pierre creuse.','Korun seals the message in a vein of hollow stone.'],
  nyme_first_song:['63','693665 fbc0e4','Portée des origines','First stave','Nyme brode la première note au col de sa robe de veille.','Nyme sews the first note onto the collar of her watch gown.'],
  ysara_flint:['72','144364 feb559','Pavillon sans roi','Kingless flag','Ysara hisse le pavillon du courrier sur le mât sans couronne.','Ysara raises the mail flag on the crownless mast.'],
  milo_quill:['26','26445f 81e9e9','Sillage de papier','Paper wake','Milo dessine la route du retour sur la doublure du pli.','Milo charts the return voyage on the envelope lining.'],
  brann_crow:['84','5d3b39 f7d384','Ralingue des exilés','Exiles’ boltrope','Brann coud les adresses des exilés au bord de la voile.','Brann sews the exiles’ addresses along the sail.'],
  lyra_hexwind:['67','5d3678 aeeacf','La huitième marge','Eighth margin','Lyra laisse au pli la place de répondre aux sept lois.','Lyra leaves the letter room to answer the seven laws.'],
  orin_vale:['85','21397a e8db6c','Prisme de lecture','Reading prism','Orin décompose le sceau en sept raies de lumière.','Orin splits the seal into seven rays of light.'],
  nessa_vire:['05','433367 82edff','Passe-muraille','Wall walker','Nessa laisse sa cape au mur et passe par la couture du sort.','Nessa leaves her cape on the wall and slips through the spell seam.'],
  mercy_ash:['26','643046 ff9566','Droit de grâce','Pardon','Mercy soustrait une lettre au feu de la troisième fosse.','Mercy rescues a letter from the flames of the third pit.'],
  azael_vorn:['71','6d273d ffb652','Héraut de cendre','Ash herald','Azael ouvre la voie aux plis dont le sceau brûle encore.','Azael clears a path for letters whose seals still burn.'],
  morcant_bound:['16','3c4259 ff9d76','Anneaux affranchis','Freed links','Morcant remplace un maillon par une clef en cire.','Morcant replaces a link with a wax key.'],
  seyra_tal:['67','474788 98ffe4','Facettes de séance','Council facets','Seyra conserve une voix dans chaque facette de son col.','Seyra keeps one voice in each facet of her collar.'],
  korr_venn:['11','284974 ffbe54','Carapace consulaire','Consular shell','Korr abrite le texte du traité derrière sa crête.','Korr shelters the treaty behind his crest.'],
  ixo_9:['05','483875 7af5f3','Balise du dépôt','Depot beacon','Ixo-9 adresse ses premières coordonnées au dépôt.','Ixo-9 sends its first coordinates to the depot.'],
  mara_ell:['87','244c5d 73e9cd','Serrure des marées','Tide lock','Mara chauffe la clef rongée par le sel à la flamme de sa lampe.','Mara warms the salt-eaten key at her lamp.'],
  jonas_mire:['24','3e5669 fdd273','Guetteur du chenal','Channel lookout','Jonas tend la lettre au passage de la barque sans pilote.','Jonas holds out the letter as the unmanned boat passes.'],
  oona_vell:['63','533665 f695bf','Drap du songe','Dream shroud','Oona enveloppe le billet dans le dernier rêve de Greywake.','Oona wraps the ticket in the last dream of Greywake.'],
  aelwen_starbough:['50','1c5e4d ffdea9','Flèche du sous-bois','Woodland arrow','Aelwen lie le message à la flèche qui longe les cimes.','Aelwen binds the message to an arrow skimming the canopy.'],
  brokk_embervein:['81','713733 ffbe55','Forge des sept poignées','Seven grips forge','Brokk forge une agrafe pour chaque porteur du cercle.','Brokk forges a clasp for each bearer of the ring.'],
  goruk_ash_tusk:['14','535c33 ffb469','Défenses de garde','Guard tusks','Goruk cale le tube des serments entre ses défenses.','Goruk holds the oath scroll between his tusks.'],
  elise_varenne:['72','244a82 90ecfe','Le quai de demain','Tomorrow’s platform','Élise remet les billets avant que les quatre gares se séparent.','Élise hands out the tickets before the four stations part.'],
  tomas_grey:['26','374665 fdb475','Dépêche du Ciel','Sky dispatch','Tomas relie les rails suspendus avec la sangle de son sac.','Tomas ties the hanging rails together with a satchel strap.'],
  safiya_nadir:['37','493c8b f9adf8','Veille sans date','Dateless watch','Safiya éclaire une montre dont les aiguilles indiquent quatre heures.','Safiya lights a watch whose hands tell four different times.'],
  kael_venn:['00','723242 ffcb66','Messager de la seconde','Second courier','Kael glisse entre deux battements pour remettre son pli.','Kael slips between two beats to deliver a letter.'],
  ysolde_quarz:['87','325582 87f3fc','Cristal des minutes','Minute crystal','Ysolde fixe le temps d’un détour dans une pointe de quartz.','Ysolde traps the length of a detour in a quartz point.'],
  bramm_treize:['11','5e3d42 ffe8b7','Treizième coup','Thirteenth stroke','Bramm reçoit le dernier coup sur son bouclier de facteur.','Bramm takes the final blow on his courier shield.'],
  eira_solenne:['63','135a55 fcee82','Serre des étoiles','Star greenhouse','Eira sème chaque enveloppe après en avoir lu le vœu.','Eira plants each envelope after reading its wish.'],
  cael_rhizome:['50','225542 ffa761','Tresse des radicelles','Rootlet braid','Cael suit les racines qui ont poussé à travers le papier.','Cael follows the roots that grew through the paper.'],
  mousse_noeud:['57','435629 bafa74','Bourgeon postal','Postal bud','Mousse-Nœud transporte une graine de lumière sous sa coque.','Mousse-Knot carries a seed of light beneath its shell.']
};

export const midnightMaterials=[
  ['Soie huilée','Oiled silk'],['Cuivre battu','Hammered copper'],['Satin brodé','Embroidered satin'],
  ['Papier tissé','Woven paper'],['Laine bouillie','Felted wool'],['Laque','Lacquer'],
  ['Cuir repoussé','Tooled leather'],['Verre taillé','Cut glass']
];
// Order matches the shoulder brooches. Key by the origin of the bearer.
const seals=[
  'Thalassa Mnémique','Nexus de Convergence','Meridian Clockwork','Neon Requiem','The Aether Crown',
  'Iron Tempest','Helios 56','Kemet: The Devoured Sun','Imperium Aeternum','Aegea: War of the Moirai',
  'Nine Realms: Last Twilight','Tawantinsuyu: The Split Sun','Yomi no Kage','Mandate of Nine Heavens',
  'Mythos Primordia','The Crownless Sea','Aetherion: Seven Laws of Magic','Infernum: Nine Pits',
  'Ilyr Concordat','The Drowned Testament','Valedor: The Shattered Crown','Aevum Fracture',
  'Méridien Creux','Viridienne Ultime'
];
export function midnightFor(outfit){
  const {heroId,heroName,universe,patrol}=outfit;
  const [cut,dyes,fr,en,storyFr,storyEn]=orders[heroId];
  const key='minuit-'+heroId;
  const {face,hair,tool,mark}=patrol;
  const body=face==='dwarf'||hair==='sprout'?4:face==='metal'?5:face==='orc'||cut[0]==='1'?1:
    cut[0]==='0'||cut[0]==='2'?0:cut[0]==='8'||cut[0]==='5'?2:3;
  const material=midnightMaterials[+cut[1]];
  return Object.freeze({
    id:'nexus-outfit-v1:'+key,key,heroId,heroName,universe,
    name:{fr,en},story:{fr:storyFr,en:storyEn},material:{fr:material[0],en:material[1]},
    collection:'field',src:'/visuals/nexus/minuit/'+heroId+'.svg',
    nature:'animated-courier',provenance:'original',category:'other',equippable:true,canonical:false,
    patrol:Object.freeze({colours:dyes+' '+patrol.colours.split(' ')[2],face,hair,tool,mark,
      cut:'coat',back:'scarf',night:cut,body,brooch:seals.indexOf(universe)})
  });
}
