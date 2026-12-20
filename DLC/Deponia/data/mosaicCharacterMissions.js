// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "kuvaq-pressure", universe: "Deponia", lead: "commission", recall: [1, 3],
    heroId: "deponia_goal", name: "Goal",
    itemId: "deponia_espresso_kit", item: { name: t("Espresso Kit", "Espresso Kit") },
    source: "DLC/Deponia/data/canonRosterWavePartH.js#deponia_goal",
    sourceRefs: ["DLC/Deponia/data/canonRosterWavePartH.js#deponia_goal", "DLC/Deponia/data/canonRosterWavePartH.js#deponia_espresso_kit",
      "src/game/mosaicPlaceProfiles.js#Deponia"],
    contentFile: "DLC/Deponia/data/mosaicCharacterMissions.js",
    title: t("Café en altitude", "Coffee at altitude"),
    premise: t("Une cafetière de Kuvaq aspire tous les écrous de la colline.", "A Kuvaq coffee maker is sucking up every nut on the hill."),
    request: t("Il me reste une tasse et trois boulons. Fais vite.", "I have one cup and three bolts left. Hurry."),
    dialogue: t("Rufus a promis un espresso assez fort pour déplacer des montagnes.", "Rufus promised espresso strong enough to move mountains."),
    clue: t("Le filtre de démonstration porte une flèche tournée vers la tasse.", "The display filter has an arrow pointing at the cup."),
    site: field("recover", point(505, 285, "Turbine du treuil", "Winch turbine"),
      t("Démonter la turbine à contre-pression.", "Remove the back-pressure turbine."),
      t("La turbine est montée à l’envers depuis le premier café.", "The turbine has run backwards since the first brew."), "rotor"),
    question: t("Que faire de cette aspiration ?", "What can we do with all this suction?"),
    paths: [
      route("sort", t("Rebrancher la turbine au moulin.", "Refit the turbine at the mill."),
        t("Le moulin trie les écrous par taille.", "The mill sorts the nuts by size."),
        t("La colline tient debout. Maintenant je cherche une clé de douze.", "The hill is standing. Now I need a twelve-millimeter wrench."),
        point(410, 545, "Tuyau", "Pipe"),
        point(470, 1020, "Boulons", "Bolts"),
        point(590, 690, "Moulin", "Mill")),
      route("brew", t("Régler la pression de la bouilloire.", "Adjust the kettle pressure."),
        t("Le réservoir cesse de trembler et livre une tasse entière.", "The tank stops shaking and pours a full cup."),
        t("C’est presque buvable. Il reste un ressort dans la mousse.", "Almost drinkable. There’s a spring in the foam."),
        point(620, 570, "Treuil", "Winch"),
        point(820, 550, "Tas de ferraille", "Scrap heap"),
        point(990, 335, "Bouilloire", "Kettle"))
    ],
    refused: [t("Boucher la soupape avec la tasse.", "Plug the valve with the cup."),
      t("C’est notre dernière tasse.", "It’s our last cup.")]
  });
}
