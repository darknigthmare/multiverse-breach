// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "ice-mail", universe: "Pingu", lead: "commission", recall: [1, 3],
    heroId: "pingu", name: "Pingu",
    itemId: "pingu_armor",
    item: { name: t("Luge rouge", "Red Sled"),
      inspection: t("Comparer les deux patins de la luge rouge en vitrine.", "Compare the two runners of the red sled on display.") },
    source: "DLC/Pingu/data/expandedUniverses.js#pingu",
    sourceRefs: ["DLC/Pingu/data/expandedUniverses.js#pingu",
      "DLC/Pingu/data/loreItemOverrides.js#pingu_armor",
      "src/game/mosaicPlaceProfiles.js#Pingu"],
    contentFile: "DLC/Pingu/data/mosaicCharacterMissions.js",
    title: t("La luge qui écrivait", "The sled that wrote letters"),
    premise: t("Dans le village, les doubles traces de la luge postale dessinent des boucles autour du trou de pêche. Le courrier du matin attend encore.", "In the village the mail sled’s twin tracks curl around the fishing hole. The morning mail is still waiting."),
    request: t("Pingu brandit deux enveloppes et désigne un patin de travers.", "Pingu holds up two envelopes and points to a crooked runner."),
    dialogue: t("Il mime une grande glissade, un virage serré et une chute dans un tas de neige.", "He acts out a long slide, a sharp turn and a tumble into a snowbank."),
    clue: t("Une petite traverse maintient les deux patins à la même distance.", "A short crossbar keeps the runners evenly spaced."),
    site: field("recover", point(560, 580, "Traverse de rechange", "Spare crossbar"),
      t("Prendre la traverse posée devant la poste.", "Pick up the crossbar outside the post office."),
      t("Une enveloppe porte le dessin d’une cloche, l’autre celui d’un phare.", "One envelope bears a drawing of a bell, the other a lighthouse."), "brace"),
    question: t("Quelle lettre livrer pour essayer la traverse ?", "Which letter should go on the test run?"),
    paths: [
      route("school", t("Tester la luge sur la piste de l’école.", "Test the sled on the school run."),
        t("La luge file tout droit jusqu’à l’école. La classe ouvre une invitation à la pêche.", "The sled runs straight to school. The class opens an invitation to go fishing."),
        t("Pingu compte les cannes, recompte les élèves et court chercher une canne de plus.", "Pingu counts the rods, counts the pupils again and runs off for one more rod."),
        point(490, 790, "Traîneau de pêche", "Fishing sled"),
        point(470, 1020, "Luge de la baie", "Bay sled"),
        point(820, 790, "École", "School")),
      route("light", t("Porter le courrier au gardien du phare.", "Take the mail to the lighthouse keeper."),
        t("Le gardien reçoit un dessin du village et pose la lettre contre la vitre du phare.", "The keeper receives a picture of the village and props the letter against the lighthouse window."),
        t("Pingu regarde le dessin éclairé depuis son igloo. Il agite les deux ailes au-dessus de sa tête.", "Pingu sees the drawing lit up from his igloo and waves both flippers over his head."),
        point(820, 550, "Grand igloo", "Great igloo"),
        point(1110, 790, "Trou de pêche", "Fishing hole"),
        point(1560, 985, "Phare", "Lighthouse"))
    ],
    refused: [t("Faire glisser les enveloppes sur la glace.", "Slide the envelopes across the ice."),
      t("Le vent les pousse vers le trou de pêche.", "The wind blows them toward the fishing hole.")]
  });
}
