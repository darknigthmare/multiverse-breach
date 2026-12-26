export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-last-of-us", universe: "The Last of Us", lead: "exhibit", recall: [1, 2],
    heroId: "ellie_tlou", name: "Ellie",
    itemId: "shiv", item: { name: t("Cisaille", "Shears") },
    source: "DLC/TheLastOfUs/data/expandedUniverses.js#ellie_tlou",
    sourceRefs: ["DLC/TheLastOfUs/data/expandedUniverses.js#ellie_tlou", "DLC/TheLastOfUs/data/expandedUniverses.js#shiv", "src/game/mosaicPlaceProfiles.js#The Last of Us"],
    contentFile: "DLC/TheLastOfUs/data/mosaicCharacterMissions.js",
    title: t("Dessin de craie", "Chalk drawing"),
    premise: t("Des enfants passent la clôture.", "Kids cross the fence."),
    request: t("Retrouve leur chemin.", "Find their path."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Raccord barbelé ».", "The display case holds a clue. Look for Wire splice as well."),
    clue: t("Craie sur le manche.", "Chalk on the handle."),
    site: field("secure", point(990, 335, "Brèche du grillage", "Fence breach"),
      t("Sécuriser « Brèche du grillage » au repère « Raccord barbelé ».", "Secure the fence breach at Wire splice."),
      t("Des flèches à hauteur d’enfant.", "Arrows at child height.")),
    question: t("Quelle piste suivre pour « Dessin de craie » ?", "Which lead should you follow for “Chalk drawing”?"),
    paths: [
      route("coach", t("Inspecter les sièges", "Inspect seats"),
        t("Itinéraire retenu. Rejoins « Mirador de contrôle », puis « Ruine de la gare routière » et termine au repère « Car scolaire immobilisé ».", "Route chosen. Go to Checkpoint tower, then Bus station ruins and finish at Stalled school bus."),
        t("Un cartable désigne l’école.", "A backpack names the school."),
        point(1120, 550, "Mirador de contrôle", "Checkpoint tower"),
        point(1150, 1030, "Ruine de la gare routière", "Bus station ruins"),
        point(550, 1000, "Car scolaire immobilisé", "Stalled school bus")),
      route("school", t("Lire le tableau", "Read the board"),
        t("Itinéraire retenu. Rejoins « Camion de ravitaillement », puis « Immeuble des avis » et termine au repère « Ancienne école ».", "Route chosen. Go to Supply truck, then Brick building with posted notices and finish at Old school."),
        t("Le plan indique un refuge.", "A map shows a shelter."),
        point(1460, 550, "Camion de ravitaillement", "Supply truck"),
        point(820, 550, "Immeuble des avis", "Brick building with posted notices"),
        point(510, 550, "Ancienne école", "Old school"))
    ],
    refused: [t("Alerter la garde", "Alert guards"),
      t("Les enfants se cacheraient.", "The kids would hide.")]
  });
}
