export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-lost-planet2", universe: "Lost Planet 2", lead: "exhibit", recall: [1, 2],
    heroId: "lost_planet_2_snow_pirate_gunner", name: "Snow Pirate Gunner",
    itemId: "lost_planet_2_anchor", item: { name: t("Ancre", "Anchor") },
    source: "DLC/LostPlanet2/data/canonRosterWavePartJ.js#Snow Pirate Gunner",
    sourceRefs: ["DLC/LostPlanet2/data/canonRosterWavePartJ.js#Snow Pirate Gunner", "DLC/LostPlanet2/data/loreItemOverrides.js#Anchor", "src/game/mosaicPlaceProfiles.js#Lost Planet 2"],
    contentFile: "DLC/LostPlanet2/data/mosaicCharacterMissions.js",
    title: t("Chaleur en transit", "Heat transit"),
    premise: t("Le convoi refroidit.", "The convoy cools."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Treuil à minerai ».", "Help me understand what is happening near Ore winch."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Treuil à minerai ».", "The display case holds a clue. Look for Ore winch as well."),
    clue: t("L’ancre givre.", "The anchor freezes."),
    site: field("recover", point(505, 285, "Crochet thermique", "Thermal hook"),
      t("Récupérer « Crochet thermique » au repère « Treuil à minerai ».", "Collect the thermal hook at Ore winch."),
      t("« Crochet thermique » · Objet en main. Transporte-le jusqu’au dernier repère.", "Thermal hook · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Chaleur en transit » ?", "Which lead should you follow for “Heat transit”?"),
    paths: [
      route("pods", t("Charger les gousses", "Load the pods"),
        t("Itinéraire retenu. Rejoins « Filon incandescent », puis « Bobine minière » et termine au repère « Gousses thermiques ».", "Route chosen. Go to Glowing seam, then Mining reel and finish at Thermal pods."),
        t("Les moteurs repartent.", "Engines restart."),
        point(1150, 1030, "Filon incandescent", "Glowing seam"),
        point(550, 1000, "Bobine minière", "Mining reel"),
        point(490, 580, "Gousses thermiques", "Thermal pods")),
      route("car", t("Haler la queue", "Tow the rear car"),
        t("Itinéraire retenu. Rejoins « Convoi minier », puis « Palmier du talus » et termine au repère « Wagon de queue ».", "Route chosen. Go to Mining convoy, then Palm on the embankment and finish at Rear wagon."),
        t("Le train se reforme.", "The train reconnects."),
        point(820, 550, "Convoi minier", "Mining convoy"),
        point(1510, 305, "Palmier du talus", "Palm on the embankment"),
        point(1450, 790, "Wagon de queue", "Rear wagon"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Crochet thermique » doit arriver à destination.", "The thermal hook must reach its destination.")]
  });
}
