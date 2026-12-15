import ORIGINAL_UNIVERSE_MANIFEST from './originalUniversesManifest.json' with { type: 'json' };
import { ORIGINAL_CITY_PLACES } from './mosaicOriginalPlaces.js';

// These incidents belong to the reconstructed districts, independently of the
// campaign. A display is evidence. Only an explicit field pickup creates cargo.
export function createOriginalContracts({ text: t, person, exhibit, marker, decision, choice, report }) {
  const point = (x, y, fr, en) => ({ x, y, label: t(fr, en) });
  const route = (id, task, outcome, reply, ...points) => ({ id, task, outcome, reply, points });
  const field = (kind, post, task, finding, appearance) => ({ kind, post, task, finding, appearance });
  const work = (step, kind, propName, finding) => ({ ...step, finding, actionLabel: step.text,
    operation: { kind, propName, label: step.text, completedText: finding } });
  const source = id => 'src/game/originalUniversesManifest.json#' + id;
  const contract = ({ key, heroId, itemId, title, premise, request, dialogue, clue, site, question, paths, refused }) => {
    const world = ORIGINAL_UNIVERSE_MANIFEST.universes.find(w => w.heroes.some(h => h.id === heroId));
    const { universe } = world, { name } = world.heroes.find(h => h.id === heroId);
    const place = ORIGINAL_CITY_PLACES[universe], item = world.gear.find(g => g.id === itemId);
    const cargo = action => site.appearance
      ? { cargo: { action, id: key, label: site.post.label, appearance: site.appearance } } : {};
    const branch = build => {
      const byChoice = Object.fromEntries(paths.map(path => [path.id, build(path)]));
      return { ...byChoice[paths[0].id], byChoice };
    };
    const options = paths.map(({ id, task, outcome }) => choice(id, task.fr, task.en, outcome.fr, outcome.en));
    const [mistake, warning] = refused;
    options.push(choice('refuse', mistake.fr, mistake.en, warning.fr, warning.en, false));
    const localMarker = (id, at, task) => marker(id, at.x, at.y, task.fr, task.en);
    return {
      id: 'city-' + key + '-v1', heroId, universe, title, premise, request, chapter: 1, storyRevision: 2,
      location: t(place.fr, place.en), continuity: t(place.mood, place.englishMood),
      source: source(heroId), sourceRefs: [heroId, itemId, place.stageId].map(source),
      contentFile: 'src/game/mosaicOriginalContracts.js',
      steps: [
        { ...person(heroId, 'Écouter ' + name + '.', 'Hear ' + name + ' out.'), dialogue },
        work(exhibit(itemId, 'Examiner la vitrine « ' + item.name.fr + ' ».', 'Inspect the ' + item.name.en + ' exhibit.'),
          'scan', item.name, clue),
        { ...work(localMarker('field', site.post, site.task), site.kind, site.post.label, site.finding), ...cargo('take') },
        decision(question.fr, question.en, options),
        branch(({ task, outcome, points }) => {
          const last = points.at(-1);
          return { ...work(localMarker('crossing', last, task), 'route', last.label, outcome), ...cargo('deliver'),
            walk: { points: points.map((p, i) => ({ ...p, id: 'post-' + (i + 1) })) } };
        }),
        branch(({ reply }) => ({ ...person(heroId, 'Revenir voir ' + name + '.', 'Return to ' + name + '.'),
          id: 'witness', dialogue: reply })),
        work({ ...report, text: t('Consigner « ' + title.fr + ' » à l’ancre.', 'File “' + title.en + '” at the anchor.') },
          'beacon', title, t('Le quartier conserve ton rapport « ' + title.fr + ' ».', 'The district keeps your report “' + title.en + '”.'))
      ]
    };
  };
  return [
    contract({
      key: 'nyra-daylight', heroId: 'nyra_vale', itemId: 'neon_ghostline_deck',
      title: t('Un lever de soleil à crédit', 'Sunrise on credit'),
      premise: t('Helix facture le soleil à une sauvegarde consciente du bazar.', 'Helix bills a conscious backup at the bazaar for sunlight.'),
      request: t('Elle me décrit la pluie sur le store. Pourtant, sa fenêtre donne sur le noir. Tu m’aides à ouvrir un canal ?',
        'She described the rain on the awning. Yet her window faces darkness. Help me open a channel?'),
      dialogue: t('Regarde le Deck. Deux impulsions brèves, c’est elle qui frappe.', 'Watch the Deck. Two short pulses. That’s her knocking.'),
      clue: t('Entre deux factures, deux coups réclament une vue sur la rue.', 'Between bills, two taps ask for a street view.'),
      site: field('repair', point(1380, 570, 'Prise Ghostline', 'Ghostline socket'),
        t('Rétablir la prise sous le store.', 'Reconnect the socket under the awning.'),
        t('Elle envoie son choix de fenêtres, les toits ou les étals.', 'She sends two choices of window, rooftops or market stalls.')),
      question: t('Quel flux lui ouvrir ?', 'Which feed should she get?'),
      paths: [
        route('roof', t('Relier les antennes des toits.', 'Link the rooftop aerials.'),
          t('Le jour entre chez elle par les toits.', 'Daylight pours in over the roofs.'),
          t('Elle a vu le soleil avant nous. Elle me prévient quand il pleut.', 'She saw sunrise before we did. Now she warns me when it rains.'),
          point(1300, 380, 'Auvent', 'Awning'), point(990, 335, 'Toit vitré', 'Glass roof'), point(505, 285, 'Antenne libre', 'Free aerial')),
        route('stall', t('Relayer le miroir des étals.', 'Relay the stall mirror.'),
          t('La vitrine donne sur le marché en direct.', 'The window opens onto a live view of the market.'),
          t('Elle reconnaît le vendeur de thé. C’est son frère.', 'She knows the tea vendor. He’s her brother.'),
          point(1240, 825, 'Étals', 'Stalls'), point(1560, 985, 'Miroir du thé', 'Tea mirror'))
      ],
      refused: [t('Vendre sa clé à Helix.', 'Sell her key to Helix.'), t('Tu viens de lui parler. La clé est à elle.', 'You just spoke to her. That key is hers.')]
    }),
    contract({
      key: 'elara-breath', heroId: 'elara_voss', itemId: 'aether_compass',
      title: t('Le souffle du pont', 'Breath of the bridge'),
      premise: t('Le pont de cuivre aspire l’éther des maisons du dessous.', 'The copper bridge draws ether out of the homes beneath it.'),
      request: t('Les gamins du bas montent ici pour reprendre haleine. Portons le vent chez eux.', 'The children below climb here to catch their breath. Let’s bring the wind to them.'),
      dialogue: t('Le compas penche toujours vers une réserve respirable.', 'The compass always dips towards breathable reserves.'),
      clue: t('L’aiguille vise une vieille hélice sous le quai.', 'The needle points to an old fan beneath the dock.'),
      site: field('recover', point(515, 775, 'Hélice de cuivre', 'Copper fan'),
        t('Décrocher l’hélice de cuivre.', 'Unhook the copper fan.'),
        t('Le moyeu s’adapte à deux conduites libres.', 'Its hub fits two open ducts.'), 'rotor'),
      question: t('Où envoyer le premier souffle ?', 'Where should the first breath go?'),
      paths: [
        route('lift', t('Monter l’hélice sur la nacelle.', 'Fit the fan to the gondola.'),
          t('La nacelle distribue une bouffée à chaque étage.', 'The gondola delivers a breath to each floor.'),
          t('Je vais ralentir la descente aux fenêtres habitées.', 'I’ll slow the descent by occupied windows.'),
          point(410, 545, 'Chaîne', 'Chain'), point(765, 325, 'Nacelle', 'Gondola')),
        route('yard', t('Ventiler la cour des quartiers bas.', 'Ventilate the lower courtyard.'),
          t('Toute la cour respire à l’abri des taxes de la Couronne.', 'The whole yard breathes free of Crown taxes.'),
          t('Écoute. Les enfants peuvent finir leur chanson.', 'Listen. The children can finish their song.'),
          point(550, 1000, 'Sous-pont', 'Underbridge'), point(1080, 1040, 'Soute', 'Hold'), point(1240, 825, 'Cour basse', 'Lower yard'))
      ],
      refused: [t('Fermer la prise des maisons.', 'Close the household intake.'), t('Il ne leur resterait que la vapeur.', 'That would leave them nothing but steam.')]
    }),
    contract({
      key: 'lio-unwound', heroId: 'lio_ferrante', itemId: 'meridian_differential_bracer',
      title: t('Le tic orphelin', 'The orphan tick'),
      premise: t('À chaque relève, les apprentis perdent une minute de pause.', 'The apprentices lose a minute of their break at every shift change.'),
      request: t('J’entends un tic sans tac sous la place. Peux-tu le suivre pendant que je tiens le ressort ?', 'I hear a tick without a tock beneath the square. Trace it while I hold the spring?'),
      dialogue: t('Compare les deux roues du brassard à la relève.', 'Compare the two gears on the bracer at shift change.'),
      clue: t('La roue des pauses avance avant celle des heures dues.', 'The break gear moves before the hours-owed gear.'),
      site: field('secure', point(990, 335, 'Contrepoids', 'Counterweight'),
        t('Caler le contrepoids des pauses.', 'Brace the break counterweight.'),
        t('Une minute libre attend sa destination dans le rouage.', 'A free minute waits in the gear train.')),
      question: t('À quel moment leur rendre la minute ?', 'When should they get the minute back?'),
      paths: [
        route('noon', t('Retarder la cloche de midi.', 'Delay the noon bell.'),
          t('Les assiettes restent chaudes une minute de plus.', 'The plates stay warm a minute longer.'),
          t('J’ai même eu le temps de saucer mon assiette.', 'I even had time to mop up the gravy.'),
          point(620, 570, 'Échappement', 'Escapement'), point(515, 775, 'Clocher', 'Belfry')),
        route('dusk', t('Avancer la sortie des ateliers.', 'Bring workshop closing time forward.'),
          t('Les portes s’ouvrent avant la dernière sonnerie.', 'The doors open before the last chime.'),
          t('Tu vois cette lumière sur le cuivre ? Je finissais toujours après.', 'See that light on the brass? I always used to finish after it faded.'),
          point(1300, 380, 'Roue du soir', 'Evening gear'), point(1380, 570, 'Balancier', 'Pendulum'), point(1420, 790, 'Porte des apprentis', 'Apprentice gate'))
      ],
      refused: [t('Rembobiner toute la place.', 'Wind the whole square back.'), t('Les voisins paieraient la même minute deux fois.', 'The neighbours would pay twice for the same minute.')]
    }),
    contract({
      key: 'ilya-six-voices', heroId: 'ilya_cross', itemId: 'iron_cipher_radio',
      title: t('Six voix dans la suie', 'Six voices in the soot'),
      premise: t('Six portraits de propagande annoncent le retour de six pilotes. Ilya a posé pour chacun.', 'Six propaganda portraits announce six pilots returning. Ilya sat for every one.'),
      request: t('Les familles attendent six personnes sur le quai. Aide-moi à leur dire qui rentre.', 'Families are waiting for six people on the platform. Help me tell them who is coming home.'),
      dialogue: t('Sur la radio, écoute le souffle entre les noms.', 'Listen to the breathing between names on the radio.'),
      clue: t('Un même souffle revient avant chaque annonce.', 'The same breath precedes every announcement.'),
      site: field('scan', point(410, 545, 'Cabine de veille', 'Watch booth'),
        t('Comparer les dates du registre de vol.', 'Compare dates in the flight log.'),
        t('Les feuillets portent la même heure et le même siège.', 'Every sheet lists the same time and seat.')),
      question: t('Par où faire passer le témoignage ?', 'How should the testimony travel?'),
      paths: [
        route('press', t('Corriger les placards du quai.', 'Correct the platform posters.'),
          t('Les familles lisent les six noms sous un seul portrait.', 'The families read six names under one portrait.'),
          t('On m’a demandé de signer de ma main. Une seule fois.', 'They asked me to sign in my own hand. Once.'),
          point(620, 570, 'Imprimerie', 'Print shop'), point(820, 790, 'Kiosque', 'Kiosk'), point(1240, 825, 'Quai des retours', 'Arrivals platform')),
        route('voice', t('Ouvrir le micro de l’aérodrome.', 'Open the airfield microphone.'),
          t('Ilya lit les six noms de sa propre voix.', 'Ilya reads the six names in her own voice.'),
          t('Quand j’ai donné mon vrai nom, quelqu’un a répondu.', 'When I gave my real name, someone answered.'),
          point(505, 285, 'Studio', 'Studio'), point(990, 335, 'Micro du terrain', 'Airfield microphone'))
      ],
      refused: [t('Inventer cinq disparitions.', 'Invent five disappearances.'), t('Cinq familles porteraient un deuil fabriqué.', 'Five families would mourn a fabrication.')]
    }),
    contract({
      key: 'aura-unplugged', heroId: 'aura_7', itemId: 'helios_atomic_heart_capacitor',
      title: t('La publicité de trop', 'One ad too many'),
      premise: t('Chaque réclame lunaire coupe le courant des cuisines modèles.', 'Every lunar advert cuts power to the model kitchens.'),
      request: t('Le programme promet une tarte en huit minutes. Voilà trois heures que les enfants attendent.', 'The programme promises pie in eight minutes. The children have waited three hours.'),
      dialogue: t('Regarde le condensateur au mot « vacances ». La jauge plonge.', 'Watch the capacitor at the word “holiday”. The meter dips.'),
      clue: t('La réclame vide aussi la réserve des réfrigérateurs.', 'The advert drains the refrigerator reserve too.'),
      site: field('recover', point(1240, 825, 'Lampe témoin', 'Pilot lamp'),
        t('Récupérer la lampe du comptoir.', 'Collect the counter lamp.'),
        t('Elle signale toute nouvelle coupure, même hors antenne.', 'It marks every new outage, even off air.'), 'lamp'),
      question: t('Qui avertir en premier ?', 'Who gets the first warning?'),
      paths: [
        route('booth', t('Porter le témoin à la régie.', 'Take the lamp to the control booth.'),
          t('La régie interrompt la réclame au premier éclair.', 'The booth cuts the advert at the first flash.'),
          t('Le four chauffe. Puis-je annoncer une tarte au lieu de la Lune ?', 'The oven is hot. May I advertise pie instead of the Moon?'),
          point(1380, 570, 'Studio', 'Studio'), point(1510, 305, 'Régie', 'Control booth')),
        route('fridge', t('Installer le témoin au buffet.', 'Set the lamp on the buffet.'),
          t('Les voisins voient la panne et partagent leurs glacières.', 'Neighbours see the outage and share their iceboxes.'),
          t('Je viens d’apprendre une recette sans cuisson.', 'I just learned a no-bake recipe.'),
          point(980, 790, 'Cuisine', 'Kitchen'), point(700, 790, 'Arrière-salle', 'Back room'), point(470, 1020, 'Buffet', 'Buffet'))
      ],
      refused: [t('Masquer la panne sur le moniteur.', 'Hide the fault on the monitor.'), t('Mon programme protège les familles. Le lait tourne déjà.', 'My programme protects families. The milk is already turning.')]
    }),
    contract({
      key: 'nefra-ink', heroId: 'nefra_balance', itemId: 'kemet_feather_maat',
      title: t('Deux noms dans la marge', 'Two names in the margin'),
      premise: t('Entre deux heures de la Douât, une coulure joint les noms de deux sœurs.', 'Between two hours of the Duat, a smear joins two sisters’ names.'),
      request: t('Le tribunal ne voit qu’une ligne. Retrouve les deux mains qui l’ont tracée.', 'The tribunal sees one line. Find the two hands that wrote it.'),
      dialogue: t('Suis l’ombre de la plume sur la copie.', 'Follow the feather’s shadow over the copy.'),
      clue: t('Deux empreintes encadrent le même trait.', 'Two impressions flank the same stroke.'),
      site: field('scan', point(620, 570, 'Table des noms', 'Table of names'),
        t('Relever les empreintes sous la table.', 'Trace the impressions beneath the table.'),
        t('Le verso donne deux lectures complètes, avec leurs témoins.', 'The reverse holds two complete readings with their witnesses.')),
      question: t('Comment rendre les deux noms au tribunal ?', 'How should the court receive both names?'),
      paths: [
        route('leaves', t('Déposer deux feuillets distincts.', 'File two separate leaves.'),
          t('Chaque sœur retrouve sa ligne dans le registre.', 'Each sister regains her line in the register.'),
          t('La plus jeune signe à gauche. Elle y tenait.', 'The younger one signed on the left. She insisted.'),
          point(410, 545, 'Papyrus', 'Papyrus'), point(505, 285, 'Registre', 'Register')),
        route('voices', t('Faire venir les deux témoins.', 'Call both witnesses.'),
          t('Deux voix prononcent les noms séparément.', 'Two voices speak the names separately.'),
          t('À la fin elles ont répondu ensemble. Cette fois par choix.', 'They answered together at the end. This time by choice.'),
          point(990, 335, 'Banc des témoins', 'Witness bench'), point(1300, 380, 'Galerie', 'Gallery'), point(1380, 570, 'Tribunal', 'Court'))
      ],
      refused: [t('Ne garder que le nom le plus net.', 'Keep only the clearer name.'), t('L’encre a coulé. Aucune vie ne manque.', 'The ink ran. Both lives are here.')]
    }),
    contract({
      key: 'aurelia-four-hearths', heroId: 'aurelia_marcellina', itemId: 'roman_vestal_lamp',
      title: t('La veille des quatre foyers', 'Four hearths on watch'),
      premise: t('Les quatre Forums réclament la même flamme pour leur veillée.', 'Four Forums claim the same flame for their vigil.'),
      request: t('Si j’abandonne le foyer, qui gardera le feu civique ? Aide-moi à en porter la lumière.', 'If I leave the hearth, who will tend the civic fire? Help me carry its light.'),
      dialogue: t('Compte les reflets dans la lampe vestale.', 'Count the reflections in the vestal lamp.'),
      clue: t('Un seul reflet traverse les quatre époques.', 'One reflection crosses all four eras.'),
      site: field('recover', point(1300, 380, 'Miroir de bronze', 'Bronze mirror'),
        t('Décrocher le miroir du portique.', 'Lift the mirror off the portico.'),
        t('Le bronze tient dans un char ou sur un socle.', 'The bronze fits a cart or a stand.'), 'reflector'),
      question: t('Comment partager la veille ?', 'How should the vigil be shared?'),
      paths: [
        route('cart', t('Escorter le miroir de quartier en quartier.', 'Escort the mirror through the wards.'),
          t('Le reflet visite tour à tour les quatre foyers.', 'The reflection visits each hearth in turn.'),
          t('Le char est revenu couvert de fleurs.', 'The cart came back covered in flowers.'),
          point(990, 335, 'Premier foyer', 'First hearth'), point(620, 570, 'Deuxième foyer', 'Second hearth'),
          point(515, 775, 'Troisième foyer', 'Third hearth'), point(550, 1000, 'Quatrième foyer', 'Fourth hearth')),
        route('pillar', t('Fixer le miroir à la colonne commune.', 'Mount the mirror on the shared column.'),
          t('Les quatre ombres s’éclairent ensemble.', 'All four shadows light up together.'),
          t('Depuis le foyer, je peux voir les quatre veillées.', 'I can see all four vigils from the hearth.'),
          point(1380, 570, 'Fronton', 'Pediment'), point(1240, 825, 'Colonne', 'Column'))
      ],
      refused: [t('Éteindre le foyer des trois autres Forums.', 'Put out the other three hearths.'), t('Tous ont droit à la veille.', 'All have a place at the vigil.')]
    }),
    contract({
      key: 'doros-side-step', heroId: 'doros_bronzehand', itemId: 'greek_talos_ankle',
      title: t('Un pas de côté', 'A step sideways'),
      premise: t('Un automate de bronze répète la même chute à chaque virage.', 'A bronze automaton repeats the same fall at every turn.'),
      request: t('Il voudrait danser. Le métier lui impose une fin de héros. Dégageons sa cheville.', 'He wants to dance. The loom insists on a hero’s end. Let’s free his ankle.'),
      dialogue: t('Cherche une seconde encoche sur la cheville de Talos.', 'Find a second notch on the ankle of Talos.'),
      clue: t('Une rainure latérale autorise un pas de côté.', 'A lateral groove allows a sidestep.'),
      site: field('repair', point(1420, 790, 'Articulation', 'Joint'),
        t('Dégager le fil coincé dans la rainure.', 'Free the thread caught in the groove.'),
        t('Le pied bat la mesure puis désigne deux pistes.', 'The foot beats time and points out two dance floors.')),
      question: t('Où essayer son premier pas ?', 'Where should he try the first step?'),
      paths: [
        route('stone', t('Rythmer le passage des dalles.', 'Beat time across the flagstones.'),
          t('Le bronze saute de dalle en dalle.', 'Bronze skips from stone to stone.'),
          t('Il en a cassé une. Il m’aide déjà à la remplacer.', 'He broke one. He’s already helping me replace it.'),
          point(1240, 825, 'Dalle haute', 'High stone'), point(1080, 1040, 'Dalle basse', 'Low stone')),
        route('wheel', t('Accompagner le tour des murs.', 'Follow the turning walls.'),
          t('L’automate tourne à contretemps du métier.', 'The automaton turns off the loom’s beat.'),
          t('Pour son prochain tour, il m’invite.', 'He’s asked me to join the next turn.'),
          point(1380, 570, 'Pivot', 'Pivot'), point(1300, 380, 'Axe', 'Axle'), point(990, 335, 'Piste ronde', 'Round floor'))
      ],
      refused: [t('Lui imposer le pas de parade.', 'Force him to march.'), t('Je viens de lui rendre le choix du pas.', 'I just gave him the choice of step.')]
    }),
    contract({
      key: 'eira-return', heroId: 'eira_hrafnsdottir', itemId: 'norse_broken_bifrost_shard',
      title: t('Si demain recommence', 'If tomorrow repeats'),
      premise: t('À chaque crépuscule, Eira oublie quelle travée tient encore.', 'At each twilight Eira forgets which span still holds.'),
      request: t('Mes bottes connaissent ce pont. Ma tête l’a perdu. Aide-moi à laisser une trace.', 'My boots know this bridge. My head has lost it. Help me leave a trace.'),
      dialogue: t('La glace efface mes signes. Essaie l’éclat du Bifröst.', 'Ice wipes out my marks. Try the Bifrost shard.'),
      clue: t('Le reflet montre des pas sous le givre.', 'The reflection reveals tracks beneath the frost.'),
      site: field('secure', point(515, 775, 'Travée saine', 'Intact span'),
        t('Éprouver et caler la travée intacte.', 'Test and brace the intact span.'),
        t('Le garde-corps vibre. Les pierres gardent une teinte bleue.', 'The rail hums. The stones hold a blue tint.')),
      question: t('Quel indice laisser au prochain crépuscule ?', 'What clue will survive the next twilight?'),
      paths: [
        route('chime', t('Accorder les anneaux du pont.', 'Tune the bridge rings.'),
          t('Une note claire suit la travée solide.', 'A clear note follows the sound span.'),
          t('Je reconnais la berceuse. Qui te l’a apprise ?', 'I know that lullaby. Who taught it to you?'),
          point(410, 545, 'Anneau grave', 'Low ring'), point(765, 325, 'Anneau clair', 'High ring')),
        route('blue', t('Jalonner les pierres bleues.', 'Mark the blue stones.'),
          t('Le bleu se voit à travers le givre.', 'Blue shines through the frost.'),
          t('Je vais coudre ce bleu sur mes bottes.', 'I’ll stitch that blue onto my boots.'),
          point(550, 1000, 'Pierre basse', 'Low stone'), point(980, 790, 'Pierre levée', 'Standing stone'), point(1420, 790, 'Borne bleue', 'Blue post'))
      ],
      refused: [t('Compter sur son souvenir.', 'Rely on her memory.'), t('Je t’ai déjà posé cette question, non ?', 'I’ve asked you this before, haven’t I?')]
    }),
    contract({
      key: 'killa-four-roads', heroId: 'killa_mayu', itemId: 'inca_khipu_memory',
      title: t('Le relais de trop', 'The extra relay'),
      premise: t('Le Soleil Noir renvoie chaque messager au relais de départ.', 'The Black Sun sends every runner back to the first relay.'),
      request: t('Je reçois mes propres messages. Il faut que le prochain atteigne un autre quartier.', 'I keep receiving my own messages. The next one must reach another quarter.'),
      dialogue: t('Repère les couleurs qui se répètent sur le khipu.', 'Find the repeating colours on the khipu.'),
      clue: t('La quatrième couleur revient avant la fin du trajet.', 'The fourth colour repeats before the journey ends.'),
      site: field('scan', point(765, 325, 'Relais haut', 'High relay'),
        t('Comparer les cordons au relais haut.', 'Compare the cords at the high relay.'),
        t('Le même relais apparaît deux fois. Deux sentiers en sortent.', 'The same relay appears twice. Two trails lead out.')),
      question: t('Quel détour confier aux chasquis ?', 'Which detour should the runners take?'),
      paths: [
        route('terrace', t('Descendre par les terrasses.', 'Descend along the terraces.'),
          t('La réponse remonte avec un cordon de la vallée.', 'A reply returns with a valley cord.'),
          t('Ils attendent du sel. Cette fois, je peux leur répondre.', 'They need salt. This time I can answer.'),
          point(620, 570, 'Terrasse haute', 'Upper terrace'), point(515, 775, 'Grenier', 'Storehouse'), point(470, 1020, 'Relais bas', 'Low relay')),
        route('ridge', t('Contourner la faille par la crête.', 'Skirt the breach along the ridge.'),
          t('Un autre quartier confirme le passage depuis la crête.', 'Another quarter confirms passage from the ridge.'),
          t('On me propose un relais de nuit. Tu as vu leurs feux ?', 'They’ve offered a night relay. Did you see their lights?'),
          point(990, 335, 'Col', 'Pass'), point(1510, 305, 'Relais de crête', 'Ridge relay'))
      ],
      refused: [t('Couper le cordon répété.', 'Cut the repeated cord.'), t('C’est notre seule trace du retour.', 'It is our only record of the way back.')]
    }),
    contract({
      key: 'rei-faint-name', heroId: 'rei_kagetsu', itemId: 'japan_three_mirrors',
      title: t('La lettre sous la laque', 'The letter under the lacquer'),
      premise: t('Une tablette blanchit chaque fois que la Parade passe devant les archives.', 'A tablet fades whenever the Parade passes the archive.'),
      request: t('Un yōkai revient la chercher chaque nuit. Aide-moi à retrouver à qui elle appartient.', 'A yōkai comes looking for it every night. Help me find its owner.'),
      dialogue: t('Incline le troisième miroir. La laque garde une empreinte.', 'Tilt the third mirror. The lacquer holds an impression.'),
      clue: t('Le dernier signe se lit de biais, gravé par une main tremblante.', 'The last character appears at an angle, carved by a trembling hand.'),
      site: field('repair', point(410, 545, 'Cadre de laque', 'Lacquer frame'),
        t('Redresser le cadre de la tablette.', 'Straighten the tablet frame.'),
        t('L’esprit reconnaît son signe et demande à suivre la Parade.', 'The spirit recognises its mark and asks to join the Parade.')),
      question: t('Comment lui indiquer le chemin ?', 'How will the spirit find the way?'),
      paths: [
        route('reflection', t('Guider son reflet entre les miroirs.', 'Guide its reflection between mirrors.'),
          t('La silhouette rejoint les lanternes sous son propre nom.', 'The figure joins the lanterns under its own name.'),
          t('Regarde le miroir. Il reste une trace de sourire.', 'Look in the mirror. A hint of a smile remains.'),
          point(505, 285, 'Miroir nord', 'North mirror'), point(990, 335, 'Miroir du seuil', 'Threshold mirror')),
        route('tablet', t('Présenter la tablette aux porteurs.', 'Show the tablet to the bearers.'),
          t('On fait une place à l’esprit en queue de cortège.', 'The bearers make room at the back of the procession.'),
          t('Il porte à son tour la tablette suivante.', 'Now it carries the next tablet.'),
          point(515, 775, 'Seuil', 'Threshold'), point(820, 790, 'Portique', 'Gate'), point(1240, 825, 'Dernier rang', 'Last row'))
      ],
      refused: [t('Effacer le signe restant.', 'Erase the remaining mark.'), t('C’est ainsi que la Parade perd ses noms.', 'That’s how the Parade loses its names.')]
    }),
    contract({
      key: 'lin-river', heroId: 'lin_yue', itemId: 'china_cinnabar_brush',
      title: t('La pétition du fleuve', 'The river’s petition'),
      premise: t('Le Bureau rejette chaque requête du fleuve pour absence de signature.', 'The Bureau rejects every petition from the river for lack of a signature.'),
      request: t('J’ai vu l’eau écrire sur les marches. Peux-tu retrouver le trait qui manque au registre ?', 'I saw water write on the steps. Find the stroke missing from the register?'),
      dialogue: t('Regarde où le pinceau de cinabre a séché.', 'Look where the cinnabar brush dried.'),
      clue: t('Une barre rouge recouvre le signe des pétitions orales.', 'A red bar covers the mark for spoken petitions.'),
      site: field('scan', point(1560, 985, 'Marche des requêtes', 'Petition step'),
        t('Lire le décret dans le reflet du quai.', 'Read the decree in the quay reflection.'),
        t('L’original accepte une voix ou la marque de la marée.', 'The original accepts a voice or a tidal mark.')),
      question: t('Quelle preuve remettre au Bureau ?', 'Which proof goes to the Bureau?'),
      paths: [
        route('tide', t('Relever la signature de la marée.', 'Record the tide’s signature.'),
          t('Deux cotes d’eau encadrent la requête.', 'Two water marks frame the petition.'),
          t('Le greffier a dû ouvrir un registre étanche.', 'The clerk had to open a waterproof ledger.'),
          point(1240, 825, 'Échelle', 'Gauge'), point(1080, 1040, 'Seuil de crue', 'Flood line')),
        route('voice', t('Faire entendre le courant au greffe.', 'Let the clerks hear the current.'),
          t('Les témoins répètent la demande du fleuve.', 'Witnesses repeat the river’s request.'),
          t('Une audience demain, à marée haute. Le fleuve sera là.', 'A hearing tomorrow at high tide. The river will attend.'),
          point(1420, 790, 'Canal', 'Channel'), point(1380, 570, 'Bassin', 'Pool'), point(990, 335, 'Greffe', 'Clerk’s desk'))
      ],
      refused: [t('Signer au nom du fleuve.', 'Sign on the river’s behalf.'), t('Le fleuve a sa voix. Gardons-lui sa place.', 'The river has a voice. Keep its place open.')]
    }),
    contract({
      key: 'nyme-vowel', heroId: 'nyme_first_song', itemId: 'primordia_first_song_fragment',
      title: t('Avant le premier mot', 'Before the first word'),
      premise: t('Un récit sans titre prend la forme de tout ce qu’on lui chante.', 'An untitled story takes the shape of whatever is sung to it.'),
      request: t('Le catalogue exige un nom définitif. Écoute cette syllabe avant qu’on la fixe.', 'The catalogue demands a final name. Listen to this syllable before they fix it.'),
      dialogue: t('Dans le fragment du chant, tends l’oreille à la fin du souffle.', 'In the song fragment, listen to the end of the breath.'),
      clue: t('La dernière voyelle laisse deux échos différents.', 'The last vowel leaves two different echoes.'),
      site: field('secure', point(990, 335, 'Page ouverte', 'Open page'),
        t('Maintenir la page ouverte sous la voûte.', 'Hold the page open under the vault.'),
        t('Une aile et une nageoire se dessinent en alternance.', 'A wing and a fin take turns on the page.')),
      question: t('Où essayer une forme provisoire ?', 'Where should a temporary shape be tried?'),
      paths: [
        route('sky', t('Porter la note vers le ciel.', 'Carry the note skywards.'),
          t('Une aile traverse le dôme puis redevient une note.', 'A wing crosses the dome and becomes a note again.'),
          t('Tu as senti le courant d’air ? Il a tourné la page.', 'Did you feel the breeze? It turned the page.'),
          point(1300, 380, 'Voûte', 'Vault'), point(1510, 305, 'Dôme', 'Dome')),
        route('pool', t('Porter la note vers les eaux.', 'Carry the note down to the water.'),
          t('La nageoire ride le bassin puis disparaît.', 'A fin ripples the pool and disappears.'),
          t('Les rides forment le début d’une autre chanson.', 'The ripples are the start of another song.'),
          point(765, 325, 'Écho', 'Echo'), point(620, 570, 'Source', 'Spring'), point(515, 775, 'Bassin', 'Pool'))
      ],
      refused: [t('Imposer une forme éternelle.', 'Impose an eternal shape.'), t('Le Sans-Auteur n’attend que cette version unique.', 'The Authorless is waiting for that single version.')]
    }),
    contract({
      key: 'milo-ebb', heroId: 'milo_quill', itemId: 'pirate_free_compass',
      title: t('La passe sans péage', 'The toll-free channel'),
      premise: t('La Couronne vient de vendre le dernier chenal libre du port.', 'The Crown has just sold the port’s last free channel.'),
      request: t('Un courant passe sous leurs cartes. Si on le marque, les équipages rentreront sans payer.', 'A current runs under their charts. Mark it and the crews can get home for free.'),
      dialogue: t('Sur le compas sans nord, regarde où pointe le sel.', 'Look where the salt points on the northless compass.'),
      clue: t('La traînée de sel se divise à marée basse.', 'The salt trail splits at low tide.'),
      site: field('recover', point(550, 1000, 'Feu de poupe', 'Stern light'),
        t('Prendre le feu de la chaloupe.', 'Take the launch’s stern light.'),
        t('Une lentille étroite permet de cacher le feu aux douaniers.', 'A narrow lens can hide the light from the customs house.'), 'lamp'),
      question: t('Quelle entrée baliser ?', 'Which entrance needs a light?'),
      paths: [
        route('keel', t('Baliser le chenal des grands navires.', 'Mark the deep-draught passage.'),
          t('Les navires chargés passent derrière la digue.', 'Loaded ships sail behind the breakwater.'),
          t('Un trois-mâts vient de payer sa traversée en oranges.', 'A three-master just paid for passage in oranges.'),
          point(980, 790, 'Balise', 'Buoy'), point(1240, 825, 'Écume', 'Foam'), point(1560, 985, 'Digue', 'Breakwater')),
        route('inlet', t('Éclairer la crique des barques.', 'Light the boat inlet.'),
          t('Les barques rejoignent le port par la crique.', 'Small boats reach port through the inlet.'),
          t('La première à rentrer, c’est ma mère. Elle a reconnu la lampe.', 'First boat in was my mother’s. She recognised the lamp.'),
          point(515, 775, 'Rocher', 'Rock'), point(410, 545, 'Crique', 'Inlet'))
      ],
      refused: [t('Vendre le passage à la Couronne.', 'Sell the passage to the Crown.'), t('Je lui ai déjà vendu trois fausses cartes.', 'I’ve already sold them three fake charts.')]
    }),
    contract({
      key: 'lyra-folio', heroId: 'lyra_hexwind', itemId: 'magic_seven_law_prism',
      title: t('Une marge pour deux', 'A margin for two'),
      premise: t('Deux sorts vivants se cachent sous le même numéro de licence.', 'Two living spells hide under the same licence number.'),
      request: t('L’un éclaire la page, l’autre la tourne. Le Chancelier exige qu’on en retire un.', 'One lights the page, the other turns it. The Chancellor wants one removed.'),
      dialogue: t('Sépare les couleurs dans le prisme des Sept Lois.', 'Separate the colours in the Seven Law Prism.'),
      clue: t('Les deux encres changent de couleur au contact de l’autre.', 'Both inks change colour when they touch.'),
      site: field('repair', point(620, 570, 'Reliure', 'Binding'),
        t('Recoudre la reliure du livre vivant.', 'Restitch the living book’s binding.'),
        t('La couture découvre une marge et un volet dépliant.', 'The seam reveals a margin and a foldout.')),
      question: t('Où les laisser travailler ensemble ?', 'Where can they work together?'),
      paths: [
        route('rim', t('Relier les marges des deux pages.', 'Join the margins of both pages.'),
          t('Le texte s’éclaire au changement de page.', 'The text lights up as the page turns.'),
          t('On peut enfin lire sous les couvertures.', 'At last we can read under the covers.'),
          point(765, 325, 'Marge gauche', 'Left margin'), point(1300, 380, 'Marge droite', 'Right margin')),
        route('fold', t('Déployer le volet du pupitre.', 'Unfold the lectern panel.'),
          t('Les sorts composent un théâtre de papier lumineux.', 'The spells put on a glowing paper theatre.'),
          t('Ils demandent un rideau pour le rappel.', 'They want a curtain for the encore.'),
          point(515, 775, 'Charnière', 'Hinge'), point(980, 790, 'Volet', 'Panel'), point(1240, 825, 'Pupitre', 'Lectern'))
      ],
      refused: [t('Effacer le sort sans licence.', 'Erase the unlicensed spell.'), t('Ils partagent le numéro. Tu les effacerais tous les deux.', 'They share the number. You’d erase both.')]
    }),
    contract({
      key: 'mercy-carbon', heroId: 'mercy_ash', itemId: 'hell_unsigned_contract',
      title: t('Le double qui brûle', 'The burning copy'),
      premise: t('Un reçu de regret continue de brûler après le paiement.', 'A receipt for regret keeps burning after payment.'),
      request: t('Chaque cendre devient une nouvelle dette. Aide-moi à trouver le double avant la prochaine échéance.', 'Every ash becomes another debt. Find the copy before the next instalment.'),
      dialogue: t('Le contrat en vitrine n’a jamais été signé. Vérifie son empreinte.', 'The contract on display was never signed. Check its imprint.'),
      clue: t('Un sceau de perception a traversé deux feuilles vierges.', 'A collection stamp went through two blank sheets.'),
      site: field('secure', point(1380, 570, 'Presse de basalte', 'Basalt press'),
        t('Bloquer le retour de la presse.', 'Stop the press on the return stroke.'),
        t('Les deux copies ont le même numéro et aucune signature.', 'Both copies have the same number and neither is signed.')),
      question: t('Comment contester le prélèvement ?', 'How should the charge be contested?'),
      paths: [
        route('clerk', t('Confronter les deux registres.', 'Cross-check the two ledgers.'),
          t('Le double prélèvement est rayé des comptes.', 'The duplicate charge is struck from the books.'),
          t('Pour une fois, le greffier nous doit une quittance.', 'For once the clerk owes us a receipt.'),
          point(1300, 380, 'Registre rouge', 'Red ledger'), point(765, 325, 'Registre noir', 'Black ledger')),
        route('ferry', t('Remettre les copies au bac des témoins.', 'Bring the copies to the witnesses’ ferry.'),
          t('Les témoins suspendent la saisie pendant la traversée.', 'The witnesses suspend collection during the crossing.'),
          t('Une âme a pu monter à bord avec ses deux mains libres.', 'One soul got aboard with both hands free.'),
          point(1240, 825, 'Ponton', 'Pontoon'), point(1560, 985, 'Bac', 'Ferry'))
      ],
      refused: [t('Signer pour le débiteur.', 'Sign for the debtor.'), t('Ta signature validerait la fraude.', 'Your signature would validate the fraud.')]
    }),
    contract({
      key: 'oona-corner', heroId: 'oona_vell', itemId: 'lovecraft_dream_compass',
      title: t('Du coin de l’œil', 'Out of the corner of your eye'),
      premise: t('La carte de Greywake change dès qu’un marin la regarde en face.', 'The chart of Greywake changes whenever a sailor looks straight at it.'),
      request: t('Un canot attend ma réponse au large. Suis le bord de ma carte sans regarder le centre.', 'A boat offshore awaits my answer. Follow the chart’s edge without looking at its centre.'),
      dialogue: t('Ne lis que l’ombre de l’aiguille sur le bois.', 'Read only the needle’s shadow on the wood.'),
      clue: t('L’ombre indique un passage que la carte efface.', 'The shadow points to a passage the chart erases.'),
      site: field('recover', point(410, 545, 'Verre dépoli', 'Frosted glass'),
        t('Retirer le verre du vieux fanal.', 'Take the glass from the old lantern.'),
        t('La côte reste stable dans le reflet dépoli.', 'The coast holds still in the frosted reflection.'), 'reflector'),
      question: t('Où placer le verre ?', 'Where should the glass go?'),
      paths: [
        route('tower', t('Monter le verre à la lanterne.', 'Take the glass up to the lantern room.'),
          t('Le phare dessine une passe stable jusqu’au quai.', 'The lighthouse draws a steady channel to the quay.'),
          t('Le canot vient de couper sa lampe. Il est rentré.', 'The boat just doused its lamp. It’s home.'),
          point(505, 285, 'Escalier', 'Stairs'), point(990, 335, 'Lanterne', 'Lantern room')),
        route('jetty', t('Orienter le reflet depuis la jetée.', 'Aim the reflection from the jetty.'),
          t('Le canot rejoint les pieux un reflet à la fois.', 'The boat reaches the pilings one reflection at a time.'),
          t('Le pilote a suivi la côte les yeux baissés.', 'The pilot followed the coast with eyes lowered.'),
          point(515, 775, 'Cordages', 'Ropes'), point(550, 1000, 'Pieux', 'Pilings'), point(1150, 1030, 'Jetée', 'Jetty'))
      ],
      refused: [t('Lire la carte à haute voix.', 'Read the chart aloud.'), t('Le canot entendrait l’appel du Testament.', 'The boat would hear the Testament calling.')]
    }),
    contract({
      key: 'elise-midnight', heroId: 'elise_varenne', itemId: 'uchronia_impossible_passport',
      title: t('Le dernier train de minuit', 'The last midnight train'),
      premise: t('Quatre trains ont le même billet et quatre villes d’arrivée incompatibles.', 'Four trains share one ticket and four incompatible destinations.'),
      request: t('Je me souviens des quatre gares. Le contrôleur n’en connaît qu’une. Aide cette famille à choisir son retour.', 'I remember all four stations. The conductor knows one. Help this family choose their way home.'),
      dialogue: t('Vérifie les dates du passeport sous les tampons.', 'Check the dates beneath the passport stamps.'),
      clue: t('Chaque date est exacte dans sa propre chronologie.', 'Each date is correct in its own timeline.'),
      site: field('repair', point(980, 790, 'Cadran des départs', 'Departure dial'),
        t('Libérer les quatre aiguilles du cadran.', 'Release all four hands on the dial.'),
        t('La famille reconnaît sa gare à deux détails, un sifflet et un jardin.', 'The family knows its station by two details, a whistle and a garden.')),
      question: t('Quel repère suivre avec la famille ?', 'Which clue will you follow with the family?'),
      paths: [
        route('whistle', t('Remonter la suite des sifflets.', 'Trace the sequence of whistles.'),
          t('Le troisième sifflet retrouve sa ligne de nuit.', 'The third whistle finds its night line.'),
          t('La petite a sifflé en retour. Le train a attendu.', 'The little girl whistled back. The train waited.'),
          point(1240, 825, 'Premier quai', 'First platform'), point(1380, 570, 'Deuxième quai', 'Second platform'), point(1510, 305, 'Troisième quai', 'Third platform')),
        route('garden', t('Chercher le jardin du terminus.', 'Find the terminus garden.'),
          t('Les fleurs du terminus indiquent le bon printemps.', 'The terminus flowers identify the right spring.'),
          t('Le père avait gardé des graines dans la doublure du billet.', 'The father had saved seeds in the ticket sleeve.'),
          point(700, 790, 'Passage fleuri', 'Flower passage'), point(470, 1020, 'Jardin', 'Garden'))
      ],
      refused: [t('Annuler les trois autres dates.', 'Cancel the other three dates.'), t('C’est exactement le tri du Moteur de l’Histoire Unique.', 'That is exactly how the One True History Engine sorts us.')]
    })
  ];
}
