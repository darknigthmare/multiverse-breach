export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-beyond-good-evil", universe: "Beyond Good & Evil", lead: "exhibit", recall: [1, 2],
    heroId: "beyond_good_evil_jade", name: "Jade",
    itemId: "beyond_good_evil_jade_camera", item: { name: t("Appareil photo de Jade", "Jade’s Camera") },
    source: "DLC/BeyondGoodEvil/data/canonRosterWavePartD.js#Jade",
    sourceRefs: ["DLC/BeyondGoodEvil/data/canonRosterWavePartD.js#Jade", "DLC/BeyondGoodEvil/data/canonRosterWavePartD.js#Appareil photo de Jade", "src/game/mosaicPlaceProfiles.js#Beyond Good & Evil"],
    contentFile: "DLC/BeyondGoodEvil/data/mosaicCharacterMissions.js",
    title: t("Cliché sous écluse", "Lock snapshot"),
    premise: t("Un convoi disparaît.", "A convoy vanishes."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Tour des vannes ».", "Help me understand what is happening near Sluice tower."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Tour des vannes ».", "The display case holds a clue. Look for Sluice tower as well."),
    clue: t("Une immatriculation surnage.", "A number floats up."),
    site: field("scan", point(1450, 550, "Plaque immergée", "Submerged plate"),
      t("Examiner « Plaque immergée » au repère « Tour des vannes ».", "Inspect the submerged plate at Sluice tower."),
      t("« Plaque immergée » · Le relevé confirme les deux pistes.", "Submerged plate · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Cliché sous écluse » ?", "Which lead should you follow for “Lock snapshot”?"),
    paths: [
      route("quay", t("Fouiller les casiers", "Search the lockers"),
        t("Itinéraire retenu. Rejoins « Citerne du vieux quai », puis « Butée de l’écluse » et termine au repère « Casiers d’embarquement ».", "Route chosen. Go to Old dock tank, then Lock stop and finish at Boarding lockers."),
        t("Jade retrouve le manifeste.", "Jade finds the manifest."),
        point(505, 285, "Citerne du vieux quai", "Old dock tank"),
        point(490, 580, "Butée de l’écluse", "Lock stop"),
        point(550, 1000, "Casiers d’embarquement", "Boarding lockers")),
      route("stack", t("Comparer les registres", "Check the records"),
        t("Itinéraire retenu. Rejoins « Cale de réparation », puis « Remise du canal » et termine au repère « Rangement des douanes ».", "Route chosen. Go to Hovercraft repair dock, then Canal shed and finish at Customs storage crates."),
        t("Une escale manque.", "One stop is missing."),
        point(820, 550, "Cale de réparation", "Hovercraft repair dock"),
        point(1120, 550, "Remise du canal", "Canal shed"),
        point(1510, 305, "Rangement des douanes", "Customs storage crates"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Plaque immergée ».", "Go back and check “Submerged plate”.")]
  });
}
