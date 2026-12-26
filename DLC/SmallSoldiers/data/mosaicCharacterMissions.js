export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-small-soldiers", universe: "Small Soldiers", lead: "exhibit", recall: [1, 2],
    heroId: "archer_gorgonite", name: "Archer",
    itemId: "small_soldiers_x1000_chip", item: { name: t("Puce militaire X1000", "X1000 military chip") },
    source: "DLC/SmallSoldiers/data/expandedUniverses.js#archer_gorgonite",
    sourceRefs: ["DLC/SmallSoldiers/data/expandedUniverses.js#archer_gorgonite", "DLC/SmallSoldiers/data/expandedUniverses.js#Puce militaire X1000", "src/game/mosaicPlaceProfiles.js#Small Soldiers"],
    contentFile: "DLC/SmallSoldiers/data/mosaicCharacterMissions.js",
    title: t("Évasion en vitrine", "Window escape"),
    premise: t("Les boîtes encerclent les Gorgonites.", "Boxes surround the Gorgonites."),
    request: t("Organise leur fuite.", "Plan their escape."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Avion verni ».", "The display case holds a clue. Look for Varnished plane as well."),
    clue: t("Un ordre tourne en boucle.", "An order loops."),
    site: field("recover", point(700, 790, "Hélice miniature", "Toy propeller"),
      t("Récupérer « Hélice miniature » au repère « Avion verni ».", "Collect the toy propeller at Varnished plane."),
      t("Le moteur appelle du renfort.", "The motor calls for backup."), "rotor"),
    question: t("Quelle piste suivre pour « Évasion en vitrine » ?", "Which lead should you follow for “Window escape”?"),
    paths: [
      route("train", t("Embarquer en train", "Board the train"),
        t("Itinéraire retenu. Rejoins « Ballon gonflable », puis « Vitrine aux cinq étoiles » et termine au repère « Locomotive de bois ».", "Route chosen. Go to Beach ball, then Five-star toy window and finish at Wooden engine."),
        t("Les fugitifs quittent le rayon.", "The fugitives leave the aisle."),
        point(410, 545, "Ballon gonflable", "Beach ball"),
        point(820, 550, "Vitrine aux cinq étoiles", "Five-star toy window"),
        point(505, 285, "Locomotive de bois", "Wooden engine")),
      route("drum", t("Couvrir les pas", "Mask footsteps"),
        t("Itinéraire retenu. Rejoins « Caisse à touches », puis « Rayon de boîtes » et termine au repère « Tambour du rayon musique ».", "Route chosen. Go to Keyed till, then Box shelf and finish at Music drum."),
        t("Le tambour couvre la retraite.", "The drum covers the retreat."),
        point(1300, 380, "Caisse à touches", "Keyed till"),
        point(1480, 550, "Rayon de boîtes", "Box shelf"),
        point(1080, 1040, "Tambour du rayon musique", "Music drum"))
    ],
    refused: [t("Défiler en rang", "March in line"),
      t("Les commandos guettent.", "Commandos are watching.")]
  });
}
