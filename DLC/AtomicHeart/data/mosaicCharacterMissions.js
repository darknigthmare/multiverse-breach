export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-atomic-heart", universe: "Atomic Heart", lead: "exhibit", recall: [1, 2],
    heroId: "atomic_heart_p3", name: "Major Sergey “P-3” Nechaev",
    itemId: "atomic_heart_charles_glove", item: { name: t("Gant CHAR-les", "CHAR-les Glove") },
    source: "DLC/AtomicHeart/data/canonRosterWavePartG.js#Major Sergey “P-3” Nechaev",
    sourceRefs: ["DLC/AtomicHeart/data/canonRosterWavePartG.js#Major Sergey “P-3” Nechaev", "DLC/AtomicHeart/data/canonRosterWavePartG.js#CHAR-les Glove", "src/game/mosaicPlaceProfiles.js#Atomic Heart"],
    contentFile: "DLC/AtomicHeart/data/mosaicCharacterMissions.js",
    title: t("Robot modèle", "Model robot"),
    premise: t("Un automate salue sans fin.", "A robot salutes endlessly."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Automate de présentation ».", "Help me understand what is happening near Display automaton."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Automate de présentation ».", "The display case holds a clue. Look for Display automaton as well."),
    clue: t("Le gant répond au geste.", "The glove answers back."),
    site: field("recover", point(820, 550, "Puce de parade", "Parade chip"),
      t("Récupérer « Puce de parade » au repère « Automate de présentation ».", "Collect the parade chip at Display automaton."),
      t("« Puce de parade » · Objet en main. Transporte-le jusqu’au dernier repère.", "Parade chip · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Robot modèle » ?", "Which lead should you follow for “Model robot”?"),
    paths: [
      route("atom", t("Reprendre la démo", "Restart the demo"),
        t("Itinéraire retenu. Rejoins « Fusée de démonstration », puis « Jardinière de cérémonie » et termine au repère « Pavillon du VDNH ».", "Route chosen. Go to Demo rocket, then Ceremonial planter and finish at VDNH pavilion."),
        t("La foule applaudit.", "Crowds applaud."),
        point(410, 545, "Fusée de démonstration", "Demo rocket"),
        point(505, 285, "Jardinière de cérémonie", "Ceremonial planter"),
        point(1100, 550, "Pavillon du VDNH", "VDNH pavilion")),
      route("left", t("Changer d’orbite", "Change orbit"),
        t("Itinéraire retenu. Rejoins « Atome du côté des jardins », puis « Arche du défilé » et termine au repère « Atome du côté des bassins ».", "Route chosen. Go to Atom by the gardens, then Parade arch and finish at Poolside atom."),
        t("Le robot danse.", "The robot dances."),
        point(1480, 790, "Atome du côté des jardins", "Atom by the gardens"),
        point(1480, 550, "Arche du défilé", "Parade arch"),
        point(1380, 660, "Atome du côté des bassins", "Poolside atom"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Puce de parade » doit arriver à destination.", "The parade chip must reach its destination.")]
  });
}
