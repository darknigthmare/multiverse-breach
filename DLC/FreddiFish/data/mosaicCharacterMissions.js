// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "cove-letter", universe: "Freddi Fish", lead: "field", recall: [1, 2],
    heroId: "freddi_fish_freddi", name: "Freddi Fish",
    itemId: "freddi_fish_message_bottle",
    item: { name: t("Bouteille à la mer", "Message Bottle"),
      inspection: t("Comparer la lettre à la gravure sur la bouteille de la vitrine.", "Compare the letter with the engraving on the bottle in the display case.") },
    source: "DLC/FreddiFish/data/canonRosterWavePartI.js#freddi_fish_freddi",
    sourceRefs: ["DLC/FreddiFish/data/canonRosterWavePartI.js#freddi_fish_freddi",
      "DLC/FreddiFish/data/canonRosterWavePartI.js#freddi_fish_message_bottle",
      "src/game/mosaicPlaceProfiles.js#Freddi Fish"],
    contentFile: "DLC/FreddiFish/data/mosaicCharacterMissions.js",
    title: t("Une adresse à marée basse", "A low-tide address"),
    premise: t("Une bouteille échouée devant la maison de Mamie Mérou contient une invitation à goûter. L’adresse s’est délavée.", "A bottle outside Grandma Grouper’s shell house holds an invitation to tea. The address has washed away."),
    request: t("Aide-moi à retrouver l’expéditeur avant que Luther mange tous les biscuits.", "Help me find the sender before Luther eats all the cookies."),
    dialogue: t("Il reste un dessin dans le coin de la lettre. On dirait une ancre avec des feuilles.", "There’s a drawing in the corner of the letter. It looks like an anchor with leaves."),
    clue: t("À travers le verre, le dessin apparaît à l’envers. L’ancre devient un bouquet de varech.", "The drawing appears upside down through the glass. The anchor becomes a bunch of kelp."),
    site: field("secure", point(505, 285, "Bouteille échouée", "Stranded bottle"),
      t("Mettre l’invitation à l’abri du courant.", "Shelter the invitation from the current."),
      t("Une miette orange et une feuille verte sont prises sous le bouchon.", "An orange crumb and a green leaf are caught under the cork.")),
    question: t("Quel indice suivre jusqu’au goûter ?", "Which clue will lead us to tea?"),
    paths: [
      route("crumb", t("Suivre les miettes à travers le récif.", "Follow the crumbs through the reef."),
        t("Les miettes mènent à un panier oublié derrière les éponges orange.", "The crumbs lead to a picnic basket left behind the orange sponges."),
        t("C’est le panier de Mamie ! Elle nous invite sur le récif. Luther portera la nappe.", "That’s Grandma’s basket! She wants us at the reef. Luther can carry the tablecloth."),
        point(410, 545, "Arche du récif", "Reef arch"),
        point(510, 760, "Refuge de l’étoile", "Starfish shelter"),
        point(550, 1000, "Éponges orange", "Orange sponges")),
      route("leaf", t("Chercher la feuille jumelle dans le jardin.", "Find the matching leaf in the garden."),
        t("Une feuille pliée sous la perle porte le même dessin et l’heure du goûter.", "A folded leaf under the pearl bears the same drawing and the time of the picnic."),
        t("C’est l’écriture de Mamie ! On a le temps de préparer une deuxième fournée.", "That’s Grandma’s handwriting! We have time to bake another batch."),
        point(765, 325, "Pétoncle violet", "Purple scallop"),
        point(1170, 580, "Jardin du varech", "Kelp garden"),
        point(980, 790, "Perle du courant", "Current pearl"))
    ],
    refused: [t("Laisser la bouteille repartir au large.", "Let the bottle drift out to sea."),
      t("Notre seule invitation partirait avec le courant.", "Our only invitation would float away.")]
  });
}
