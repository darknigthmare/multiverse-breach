export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-hawken", universe: "HAWKEN", lead: "field", recall: [2, 3],
    heroId: "hawken_crt_recruit", name: "CR-T Recruit",
    itemId: "hawken_repair_charge", item: { name: t("Charge de réparation", "Repair Charge") },
    source: "DLC/HAWKEN/data/canonRosterWavePartI.js#CR-T Recruit",
    sourceRefs: ["DLC/HAWKEN/data/canonRosterWavePartI.js#CR-T Recruit", "DLC/HAWKEN/data/canonRosterWavePartI.js#Repair Charge", "src/game/mosaicPlaceProfiles.js#HAWKEN"],
    contentFile: "DLC/HAWKEN/data/mosaicCharacterMissions.js",
    title: t("Blindage poreux", "Porous armour"),
    premise: t("Le mécha perd des plaques.", "The mech sheds plates."),
    request: t("Vérifie la piste « Charge magnétique » et reviens me raconter ce que tu as vu.", "Check the “Magnetic pack” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Relais du bazar ». Il faudra comparer ton constat avec la vitrine.", "Start at Bazaar relay. Check your findings against the exhibit."),
    clue: t("Un grain de grès.", "A sandstone grain."),
    site: field("recover", point(490, 550, "Charge magnétique", "Magnetic pack"),
      t("Récupérer « Charge magnétique » au repère « Relais du bazar ».", "Collect the magnetic pack at Bazaar relay."),
      t("« Charge magnétique » · Objet en main. Transporte-le jusqu’au dernier repère.", "Magnetic pack · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Blindage poreux » ?", "Which lead should you follow for “Porous armour”?"),
    paths: [
      route("mill", t("Moudre les dépôts", "Grind the deposits"),
        t("Itinéraire retenu. Rejoins « Ballots ficelés », puis « Barque de potier » et termine au repère « Moulin du bas ».", "Route chosen. Go to Tied bales, then Potter’s boat and finish at Lower mill."),
        t("Les joints adhèrent.", "Seals bond."),
        point(550, 1000, "Ballots ficelés", "Tied bales"),
        point(1150, 1030, "Barque de potier", "Potter’s boat"),
        point(700, 790, "Moulin du bas", "Lower mill")),
      route("sandstone", t("Éprouver le sol", "Test the ground"),
        t("Itinéraire retenu. Rejoins « Terrasse du marché », puis « Butte orientale » et termine au repère « Terrasse de grès ».", "Route chosen. Go to Market terrace, then Eastern knoll and finish at Sandstone terrace."),
        t("Le grès porte le mécha.", "Sandstone supports the mech."),
        point(820, 550, "Terrasse du marché", "Market terrace"),
        point(1480, 550, "Butte orientale", "Eastern knoll"),
        point(1450, 790, "Terrasse de grès", "Sandstone terrace"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Charge magnétique » doit arriver à destination.", "The magnetic pack must reach its destination.")]
  });
}
