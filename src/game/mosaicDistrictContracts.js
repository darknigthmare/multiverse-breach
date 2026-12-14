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
  const transmit = (task, name, result) => operate({ ...report, text: task }, 'beacon', name, result);
  const local = contract => ({
    ...contract, storyRevision: 2, chapter: 1, contentFile: 'src/game/mosaicDistrictContracts.js',
    source: 'src/game/originalUniversesManifest.json#' + contract.heroId,
    sourceRefs: ['src/game/originalUniversesManifest.json#' + contract.heroId,
      'src/game/originalUniversesManifest.json#' + contract.steps[1].targetId]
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
    })
  ];
}
