// Original incidents in the two reconstructed districts. Exhibit inspections
// use the archive's item identity and never require or grant inventory.
export function createDistrictContracts({ text: t, person, exhibit, marker, decision, choice, report }) {
  const operate = (step, kind, propName, finding) => ({ ...step, finding, actionLabel: step.text,
    operation: { kind, propName, label: step.text, completedText: finding } });
  const contact = (id, task, dialogue) => ({ ...person(id, task.fr, task.en), dialogue });
  const walk = (id, propName, task, result, points) => ({
    ...operate(marker(id, points.at(-1)[1], points.at(-1)[2], task.fr, task.en, result.fr, result.en),
      'route', propName, result),
    walk: { points: points.map(([key, x, y, fr, en]) => ({ id: key, x, y, label: t(fr, en) })) }
  });
  const branch = byChoice => ({ ...Object.values(byChoice)[0], byChoice });
  const inherited = byOriginChoice => ({ ...Object.values(byOriginChoice)[0], byOriginChoice });
  const transmit = (task, name, result) => operate({ ...report, text: task }, 'beacon', name, result);
  const local = contract => ({
    ...contract, storyRevision: 2, chapter: contract.requiresMissionId ? 2 : 1, contentFile: 'src/game/mosaicDistrictContracts.js',
    source: 'src/game/originalUniversesManifest.json#' + contract.heroId,
    sourceRefs: ['src/game/originalUniversesManifest.json#' + contract.heroId,
      'src/game/originalUniversesManifest.json#' + contract.steps.find(step => step.type === 'exhibit').targetId]
  });
  return [
    local({
      id: 'city-ixo-late-voice-v1', heroId: 'ixo_9', universe: 'Ilyr Concordat',
      title: t('Un temps de retard', 'One beat late'),
      location: t('Ilyr · Vitrine Nym et relais du chœur', 'Ilyr · Nym exhibit and choir relays'),
      premise: t('À chaque consultation, le chœur Nym se tait une pulsation trop tôt. Ixo-9 entend encore une voix dans le silence qui suit.',
        'At every consultation the Nym choir falls silent one beat too soon. Ixo-9 can still hear a voice in the silence that follows.'),
      request: t('Nous avons chanté oui. Puis j’ai entendu non. Suis ce son pour moi, je dois garder le chœur ouvert.',
        'We sang yes. Then I heard no. Follow that sound for me. I have to keep the choir open.'),
      continuity: t('Consultation locale du collectif Nym, relayée par son avatar Ixo-9.', 'A local consultation of the Nym collective through its avatar Ixo-9.'),
      steps: [
        contact('ixo_9', t('Écouter les deux réponses avec Ixo-9.', 'Listen to both replies with Ixo-9.'),
          t('Le nœud en vitrine garde la cadence de notre dernière consultation. Pose ta main sur la vitre.',
            'The node on display holds the rhythm of our last consultation. Put your hand on the glass.')),
        operate(exhibit('alien_nym_consensus_node', 'Mesurer les pulsations du nœud de consensus Nym.', 'Time the pulses of the Nym Consensus Node.'),
          'scan', t('Nœud de consensus', 'Consensus node'),
          t('Neuf impulsions ouvrent le vote. Le sceau tombe à la huitième. Le relais oriental continue de vibrer.',
            'Nine pulses open the vote. The seal falls on the eighth. The eastern relay keeps vibrating.')),
        operate({ id: 'east-resonator', type: 'marker', x: 1380, y: 570,
          text: t('Libérer la membrane du résonateur est.', 'Free the membrane of the eastern resonator.') },
        'repair', t('Résonateur est', 'East resonator'),
        t('La membrane émet un refus après la clôture. Le chœur peut prolonger la mesure ou faire une place à cette voix hors du chant.',
          'The membrane sounds a dissenting note after the vote closes. The choir can extend the beat or give this voice a channel of its own.')),
        decision('Où faire entendre le neuvième écho ?', 'Where should the ninth echo be heard?', [
          choice('long-beat', 'Prolonger la mesure commune.', 'Extend the shared beat.',
            'Le chœur attend les neuf réponses. La dernière reste discordante et le vote demeure ouvert.',
            'The choir waits for all nine replies. The last note still clashes and the vote stays open.'),
          choice('solo', 'Réserver une voie à la voix isolée.', 'Give the lone voice a separate channel.',
            'Ixo-9 fait entendre les deux avis côte à côte. Le désaccord garde son timbre.',
            'Ixo-9 plays both replies side by side. The dissenting voice keeps its own tone.'),
          choice('erase', 'Effacer la réponse tardive.', 'Erase the late reply.',
            'Ixo-9 retient ta main. « Tu viens de l’entendre. Comment pourrais-je la déclarer absente ? »',
            'Ixo-9 stays your hand. “You just heard that voice. How could I mark it absent?”', false)
        ]),
        branch({
          'long-beat': walk('carry-echo', t('Mesure commune', 'Shared beat'),
            t('Suivre les trois pulsations du nord et régler la mesure.', 'Follow three northern pulses and set the beat.'),
            t('Les trois relais restent ouverts jusqu’à la neuvième impulsion.', 'All three relays stay open through the ninth pulse.'),
            [['east', 1510, 305, 'Onde orientale', 'Eastern wave'], ['crest', 990, 335, 'Crête du chœur', 'Choir crest'],
              ['west', 505, 285, 'Mesure occidentale', 'Western beat']]),
          solo: walk('carry-echo', t('Canal solitaire', 'Solo channel'),
            t('Suivre les résonances du quai et accorder le canal séparé.', 'Trace the quay echoes and tune the separate channel.'),
            t('La voix isolée atteint le quai sans se fondre dans le chœur.', 'The lone voice reaches the quay without blending into the choir.'),
            [['low', 1240, 825, 'Note grave', 'Low note'], ['quay', 1150, 1030, 'Écho du quai', 'Quay echo'],
              ['solo', 550, 1000, 'Récepteur isolé', 'Lone receiver']])
        }),
        { ...contact('ixo_9', t('Revenir écouter le chœur avec Ixo-9.', 'Return to hear the choir with Ixo-9.'),
          t('Nous ne sommes toujours pas d’accord. Cette fois, chacun peut entendre pourquoi.', 'We still disagree. This time everyone can hear why.')),
        id: 'hear-choir' },
        transmit(t('Transmettre les deux réponses à l’ancre d’Ilyr.', 'Send both replies to the Ilyr anchor.'),
          t('Accord du chœur', 'Choir link'), t('L’ancre conserve les deux réponses et leur cadence.', 'The anchor preserves both replies and their timing.'))
      ]
    }),
    local({
      id: 'city-brokk-oath-bell-v1', heroId: 'brokk_embervein', universe: 'Valedor: The Shattered Crown',
      title: t('La cloche des sept', 'The bell of seven'),
      location: t('Valedor · Enclume, halle et quai des artisans', 'Valedor · Anvil, guildhall and artisans’ quay'),
      premise: t('La cloche du port appelle encore les artisans au couronnement. Brokk reconnaît dans le bronze la marque de son clan. Il veut rendre le signal aux gens du port.',
        'The harbour bell still summons the artisans to a coronation. Brokk recognises his clan mark in the bronze. He wants to give the signal back to the harbour folk.'),
      request: t('Mon clan a forgé une part de cette couronne. Aujourd’hui, j’aimerais que nos marteaux appellent les voisins à s’entraider.',
        'My clan forged part of that crown. Today I want our hammers to call neighbours to each other’s aid.'),
      continuity: t('Travail de quartier à Valedor. La Couronne demeure brisée.', 'A local commission in Valedor. The Crown remains shattered.'),
      steps: [
        contact('brokk_embervein', t('Retrouver Brokk devant la forge.', 'Meet Brokk at the forge.'),
          t('Cherche les sept entailles sur l’éclat d’enclume. Mon père y lisait les premiers serments.',
            'Find the seven grooves on the anvil shard. My father could read the first oaths in them.')),
        operate(exhibit('fantasy_mithral_anvil_shard', 'Relever les sept entailles de l’éclat d’enclume de mithral.', 'Trace the seven grooves of the Mithral Anvil Shard.'),
          'scan', t('Éclat de mithral', 'Mithral shard'),
          t('Une huitième marque, celle du roi, coupe les sept sillons. Sa forme est celle du fermoir de la cloche.',
            'An eighth mark, the king’s, cuts across the seven grooves. It matches the clasp on the bell.')),
        operate({ id: 'bell-clasp', type: 'marker', x: 515, y: 775,
          text: t('Dégager le fermoir royal sur le beffroi ouest.', 'Release the royal clasp at the western belfry.') },
        'repair', t('Cloche du port', 'Harbour bell'),
        t('Sept lames de bronze vibrent librement. Le son s’arrête aux murs de la halle. Il faut choisir où le porter.',
          'Seven bronze reeds vibrate freely. The sound stops at the guildhall walls. Choose where to carry it.')),
        decision('À qui confier le premier appel ?', 'Who should sound the first call?', [
          choice('guild', 'Réunir les artisans sous la halle.', 'Gather the artisans in the guildhall.',
            'Les ateliers se relaient pour sonner la cloche. Chaque métier répond par sa propre cadence.',
            'The workshops take turns ringing the bell. Each trade answers in its own rhythm.'),
          choice('harbour', 'Confier la veille aux bateliers.', 'Give the watch to the boat crews.',
            'Le quai peut appeler les sept ateliers dès qu’une embarcation a besoin d’aide.',
            'The quay can call all seven workshops whenever a boat needs help.'),
          choice('crown', 'Sceller de nouveau les lames au nom du roi.', 'Seal the reeds again in the king’s name.',
            '« J’ai promis de réparer un serment. Le trône peut attendre. » Brokk refuse le sceau.',
            '“I promised to mend an oath. The throne can wait.” Brokk refuses the seal.', false)
        ]),
        branch({
          guild: walk('test-chime', t('Timbre de la halle', 'Guildhall chime'),
            t('Éprouver la portée du son jusqu’à la halle et fixer le timbre.', 'Test the sound on the way to the hall and fit the chime.'),
            t('À la troisième arche, les sept notes portent au-delà des établis.', 'At the third arch all seven notes carry past the benches.'),
            [['arch', 410, 545, 'Arche des fondeurs', 'Founders’ arch'], ['vault', 765, 325, 'Voûte de pierre', 'Stone vault'],
              ['hall', 1300, 380, 'Halle commune', 'Guildhall']]),
          harbour: walk('test-chime', t('Timbre des quais', 'Quayside chime'),
            t('Suivre le son le long du port et fixer le timbre au débarcadère.', 'Follow the sound along the harbour and fit the chime at the landing.'),
            t('Les sept notes se distinguent du clapotis au bout du quai.', 'All seven notes rise above the lapping water at the end of the quay.'),
            [['slip', 470, 1020, 'Cale basse', 'Lower slip'], ['pier', 1080, 1040, 'Jetée de bois', 'Timber pier'],
              ['landing', 1560, 985, 'Débarcadère', 'Landing']])
        }),
        { ...contact('brokk_embervein', t('Revenir donner la réplique à Brokk.', 'Return to answer Brokk’s call.'),
          t('Tu entends ? Sept notes, puis les marteaux qui répondent. Voilà le serment que je reconnais.',
            'Hear that? Seven notes, then the hammers answering. That’s the oath I remember.')),
        id: 'answer-brokk' },
        transmit(t('Enregistrer le nouvel appel à l’ancre de Valedor.', 'Record the new call at the Valedor anchor.'),
          t('Registre des serments', 'Oath register'), t('La cadence des sept rejoint le registre de Valedor.', 'The rhythm of the seven enters Valedor’s register.'))
      ]
    }),
    local({
      id: 'city-ixo-rest-v1', requiresMissionId: 'city-ixo-late-voice-v1',
      heroId: 'ixo_9', universe: 'Ilyr Concordat',
      title: t('Un silence à soi', 'A silence of one’s own'),
      location: t('Ilyr · Nœud Nym et jardins d’écoute', 'Ilyr · Nym node and listening gardens'),
      premise: t('Le neuvième écho traverse enfin le quartier. À la consultation suivante, une voix demande à se taire. Le nœud rejoue son dernier vote.',
        'The ninth echo finally reaches the whole district. At the next consultation one voice asks for silence. The node replays its last vote.'),
      request: t('J’ai reconnu la note avant même qu’elle commence. C’est notre enregistrement. Aide-moi à trouver où il tourne encore.',
        'I recognised the note before it started. It’s our recording. Help me find where it’s still playing.'),
      continuity: t('Après la neuvième réponse, le collectif Nym révise la façon de compter ses voix.',
        'After the ninth reply the Nym collective revisits how it counts its voices.'),
      steps: [
        contact('ixo_9', t('Reprendre le refrain avec Ixo-9.', 'Pick up the refrain with Ixo-9.'),
          t('Écoute la fin. Un souffle, un clic et le même souffle. Le chœur est vivant. Il ne se répète jamais aussi bien.',
            'Listen to the ending. A breath, a click and the same breath. The choir is alive. It never repeats itself that perfectly.')),
        inherited({
          'long-beat': operate(marker('stop-repeat', 505, 285, 'Arrêter la boucle sur la mesure occidentale.', 'Stop the loop on the western beat.'),
            'repair', t('Mesure occidentale', 'Western beat'),
            t('La mesure dure bien neuf temps. Au dernier, le relais remplit chaque pause avec le vote précédent.',
              'The beat lasts all nine counts. On the last count the relay fills each rest with the previous vote.')),
          solo: operate(marker('stop-repeat', 550, 1000, 'Couper la répétition au récepteur isolé.', 'Turn off repeat at the lone receiver.'),
            'repair', t('Récepteur isolé', 'Lone receiver'),
            t('Le canal séparé porte encore le refus d’hier. Sa mémoire tampon le répète dès que la voix se tait.',
              'The separate channel still carries yesterday’s dissent. Its buffer repeats it whenever the voice falls silent.'))
        }),
        operate(exhibit('alien_nym_consensus_node', 'Chercher le signe de repos sur le nœud Nym.', 'Find the rest sign on the Nym node.'),
          'scan', t('Signe de repos', 'Rest sign'),
          t('Sous le verre, deux arcs ouverts entourent un espace vide. Les Nym ont déjà un signe pour dire « je passe ». Seul le relais l’ignore.',
            'Behind the glass, two open arcs frame a gap. The Nym already have a sign for “I pass”. Only the relay cannot read it.')),
        decision('Comment laisser une place au silence ?', 'How can the choir make room for silence?', [
          choice('apply', 'Rendre le signe visible dans les jardins.', 'Show the sign in the gardens.',
            'Les jardins dessinent deux arcs, sans nom ni voix. Chacun peut voir qu’une place reste libre.',
            'Two arcs appear in the gardens without a name or voice. Everyone can see that a place is being held.'),
          choice('hold', 'Confier une mesure de repos aux chefs de pupitre.', 'Give the section leaders a rest to conduct.',
            'Les pupitres comptent la pause ensemble. Chaque voix garde pour elle le moment où elle a choisi de se taire.',
            'The sections count the rest together. Each voice keeps the moment it chose silence to itself.'),
          choice('repeat', 'Compter le dernier refus une seconde fois.', 'Count the last dissent twice.',
            '« Cette voix a pris la peine de nous demander du repos. Écoutons-la. »', '“That voice took the trouble to ask for rest. Let’s listen.”', false)
        ]),
        branch({
          apply: walk('place-rest', t('Arcs de lumière', 'Arcs of light'),
            t('Vérifier les trois reflets et ouvrir les arcs du jardin.', 'Check three reflections and open the garden arcs.'),
            t('La lumière laisse un vide entre les deux arcs. Le compteur reste immobile.', 'There is a gap between the two arcs of light. The counter stays still.'),
            [['mirror', 1300, 380, 'Miroir haut', 'Upper mirror'], ['pool', 1380, 570, 'Bassin Nym', 'Nym pool'],
              ['garden', 1240, 825, 'Jardin d’écoute', 'Listening garden']]),
          hold: walk('place-rest', t('Pupitre du repos', 'Rest stand'),
            t('Battre la mesure aux trois pupitres et marquer la pause.', 'Keep time at three stands and mark the rest.'),
            t('Les trois pupitres lèvent ensemble leur battue. Le nœud attend la note suivante.', 'All three stands lift their batons together. The node waits for the next note.'),
            [['first', 990, 335, 'Premier pupitre', 'First stand'], ['strings', 620, 570, 'Cordes basses', 'Low strings'],
              ['rest', 515, 775, 'Pupitre du repos', 'Rest stand']])
        }),
        branch({
          apply: { ...contact('ixo_9', t('Montrer les deux arcs à Ixo-9.', 'Show both arcs to Ixo-9.'),
            t('Il y a de la place entre les deux pour une voix. Ou pour un banc. J’y poserai un banc.',
              'There’s room between those two for a voice. Or a bench. I’ll put a bench there.')), id: 'listen-again' },
          hold: { ...contact('ixo_9', t('Compter une dernière pause avec Ixo-9.', 'Count one last rest with Ixo-9.'),
            t('Un, deux… Tu vois, ma main sait continuer même quand je ne chante pas.', 'One, two… See? My hand can keep going even when I stop singing.')), id: 'listen-again' }
        }),
        transmit(t('Inscrire le repos dans la partition à l’ancre d’Ilyr.', 'Write the rest into the score at the Ilyr anchor.'),
          t('Partition du chœur', 'Choir score'), t('Le repos a sa propre marque. Le vote précédent reste daté.', 'The rest has its own mark. The previous vote retains its date.'))
      ]
    }),
    local({
      id: 'city-brokk-fog-v1', requiresMissionId: 'city-brokk-oath-bell-v1',
      heroId: 'brokk_embervein', universe: 'Valedor: The Shattered Crown',
      title: t('Quand la brume étouffe le bronze', 'When the fog muffles bronze'),
      location: t('Valedor · Forge du port et cale basse', 'Valedor · Harbour forge and lower slip'),
      premise: t('Les sept notes appellent à l’entraide. Sous les planches du port, les calfats ne les entendent pas à travers les coups de maillet.',
        'Seven notes call the harbour to help. Beneath the planks the caulkers cannot hear them over the blows of their mallets.'),
      request: t('Hier, une calfate est sortie de la cale quand tout était fini. Elle m’a tendu son gant. « Fais-moi entendre ta cloche là-dedans. » On essaie ?',
        'Yesterday a caulker came up the slip after it was all over. She handed me her glove. “Let me hear your bell in this.” Shall we try?'),
      continuity: t('Le port de Valedor adapte l’appel des sept aux équipes de la cale.', 'Valedor harbour adapts the call of the seven for the slip crews.'),
      steps: [
        contact('brokk_embervein', t('Enfiler le gant que garde Brokk.', 'Try on the glove Brokk is holding.'),
          t('Ferme les doigts autour du bois. Si le métal y transmet les sept coups, le cuir te les rendra.',
            'Close your fingers around the wood. If the metal carries all seven strikes into it, you’ll feel them through the leather.')),
        inherited({
          guild: operate(marker('find-buzz', 1300, 380, 'Palper la poutre sous le timbre de la halle.', 'Feel the beam under the guildhall chime.'),
            'scan', t('Poutre de la halle', 'Guildhall beam'),
            t('Les sept ateliers répondent. Une cheville en cuivre transmet leurs coups à la charpente.',
              'All seven workshops answer. A copper peg carries their blows into the beams.')),
          harbour: operate(marker('find-buzz', 1560, 985, 'Saisir la rambarde du débarcadère des bateliers.', 'Grip the handrail at the crews’ landing.'),
            'scan', t('Rambarde des bateliers', 'Boat crews’ rail'),
            t('La rambarde vibre à chaque appel du quai. Sa dernière cheville touche directement le bronze.',
              'The rail trembles with each call from the quay. Its last peg touches the bronze itself.'))
        }),
        operate(exhibit('fantasy_mithral_anvil_shard', 'Comparer les rivets au dos de l’éclat de mithral.', 'Compare the rivets on the back of the mithral shard.'),
          'scan', t('Rivets de guilde', 'Guild rivets'),
          t('Une rainure dans le métal prolonge la vibration. Brokk sait reproduire ce rivet pour une main courante ou un plancher.',
            'A groove in the metal sustains the vibration. Brokk can make a rivet like this for a handrail or a floor.')),
        decision('Où faire vibrer le premier rivet ?', 'Where should the first rivet carry the beat?', [
          choice('apply', 'Équiper la main courante de la descente.', 'Fit the handrail down the ramp.',
            'En descendant à la cale, les calfats peuvent lire les sept coups à travers leurs gants.', 'On the way down the slip, the caulkers can read all seven strikes through their gloves.'),
          choice('hold', 'Fixer le rivet sous le plancher des établis.', 'Fit the rivet under the workshop floor.',
            'Les équipes sentent l’appel dans leurs semelles même quand leurs deux mains sont prises.', 'The crews can feel the call through their soles even when both hands are full.'),
          choice('strike', 'Frapper le bronze jusqu’à couvrir les maillets.', 'Strike the bronze until it drowns out the mallets.',
            '« Et demain, qui viendra me rapporter les morceaux ? » Brokk repose le marteau.',
            '“And who’s bringing me the pieces tomorrow?” Brokk sets down his hammer.', false)
        ]),
        branch({
          apply: walk('fit-rivet', t('Main courante', 'Handrail'),
            t('Descendre le long de la rampe et sertir le rivet au dernier montant.', 'Follow the ramp down and seat the rivet in the last post.'),
            t('Le septième coup atteint le bas de la rampe sans perdre sa force.', 'The seventh strike reaches the foot of the ramp at full strength.'),
            [['top', 410, 545, 'Tête de rampe', 'Top of ramp'], ['post', 515, 775, 'Montant du coude', 'Elbow post'],
              ['foot', 470, 1020, 'Pied de la rampe', 'Foot of ramp']]),
          hold: walk('fit-rivet', t('Plancher des calfats', 'Caulkers’ floor'),
            t('Suivre les solives et sertir le rivet sous le dernier établi.', 'Follow the joists and seat the rivet under the last bench.'),
            t('Les sept coups traversent le plancher. Les copeaux dessinent sept petits cercles.', 'The seven strikes travel through the floor. The shavings form seven little circles.'),
            [['beam', 1380, 570, 'Poutre maîtresse', 'Main beam'], ['joist', 1240, 825, 'Solive', 'Joist'],
              ['bench', 1080, 1040, 'Établi des calfats', 'Caulkers’ bench']])
        }),
        branch({
          apply: { ...contact('brokk_embervein', t('Rendre le gant à Brokk.', 'Give the glove back to Brokk.'),
            t('Garde-le un peu. Je voudrais que tu sentes la réponse qui monte de la cale.', 'Keep it a moment longer. I want you to feel the answer coming up the slip.')), id: 'return-glove' },
          hold: { ...contact('brokk_embervein', t('Faire sentir les coups à Brokk.', 'Let Brokk feel the strikes.'),
            t('Regarde mes bottes. Je me suis mis à battre la mesure sans y penser.', 'Look at my boots. I started tapping along without even thinking about it.')), id: 'return-glove' }
        }),
        transmit(t('Déposer le dessin du rivet à l’ancre de Valedor.', 'Leave the rivet drawing at the Valedor anchor.'),
          t('Plan de la forge', 'Forge drawing'), t('Le port conserve la cote de la rainure pour la prochaine coulée.', 'The harbour keeps the groove dimensions for the next casting.'))
      ]
    })
  ];
}
