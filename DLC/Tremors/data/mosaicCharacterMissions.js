export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-tremors", universe: "Tremors", lead: "exhibit", recall: [1, 2],
    heroId: "val_tremors", name: "Valentine McKee",
    itemId: "tremors_sensor", item: { name: t("Capteur sismique", "Seismic sensor") },
    source: "DLC/Tremors/data/expandedUniverses.js#val_tremors",
    sourceRefs: ["DLC/Tremors/data/expandedUniverses.js#val_tremors", "DLC/Tremors/data/expandedUniverses.js#tremors_sensor", "src/game/mosaicPlaceProfiles.js#Tremors"],
    contentFile: "DLC/Tremors/data/mosaicCharacterMissions.js",
    title: t("Silence en ville", "Quiet town"),
    premise: t("Chaque pas réveille le sable.", "Each step wakes the sand."),
    request: t("Détourne les vers.", "Divert the worms."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Éolienne de pompage ».", "The display case holds a clue. Look for Pump windmill as well."),
    clue: t("L’aiguille saute.", "The needle jumps."),
    site: field("beacon", point(1460, 550, "Leurre vibrant", "Vibrating decoy"),
      t("Poser « Leurre vibrant » au repère « Éolienne de pompage ».", "Place the vibrating decoy at Pump windmill."),
      t("Le vent couvre nos pas.", "Wind masks our steps.")),
    question: t("Quelle piste suivre pour « Silence en ville » ?", "Which lead should you follow for “Quiet town”?"),
    paths: [
      route("tower", t("Grimper à la tour", "Climb the tower"),
        t("Itinéraire retenu. Rejoins « Petit réservoir du jardin », puis « Livraison de fourrage » et termine au repère « Château d’eau de Perfection ».", "Route chosen. Go to Garden tank, then Hay delivery and finish at Perfection water tower."),
        t("La rue se vide.", "The street empties."),
        point(700, 790, "Petit réservoir du jardin", "Garden tank"),
        point(470, 1020, "Livraison de fourrage", "Hay delivery"),
        point(410, 545, "Château d’eau de Perfection", "Perfection water tower")),
      route("shop", t("Longer les toits", "Follow rooftops"),
        t("Itinéraire retenu. Rejoins « Remise de la rue », puis « Pompes à essence » et termine au repère « Épicerie du village ».", "Route chosen. Go to Street shed, then Petrol pumps and finish at Village grocery store."),
        t("L’épicier ouvre la lucarne.", "The grocer opens the skylight."),
        point(1120, 550, "Remise de la rue", "Street shed"),
        point(1150, 1030, "Pompes à essence", "Petrol pumps"),
        point(765, 325, "Épicerie du village", "Village grocery store"))
    ],
    refused: [t("Courir au sol", "Run below"),
      t("Ils nous entendraient.", "They’d hear us.")]
  });
}
