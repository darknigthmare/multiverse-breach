export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-worms", universe: "Worms", lead: "commission", recall: [3, 1],
    heroId: "worms_boggy_b", name: "Boggy B",
    itemId: "worms_bazooka", item: { name: t("Bazooka", "Bazooka") },
    source: "DLC/Worms/data/canonRosterWavePartL.js#Boggy B",
    sourceRefs: ["DLC/Worms/data/canonRosterWavePartL.js#Boggy B", "DLC/Worms/data/canonRosterWavePartL.js#Bazooka", "src/game/mosaicPlaceProfiles.js#Worms"],
    contentFile: "DLC/Worms/data/mosaicCharacterMissions.js",
    title: t("Vent de secours", "Rescue wind"),
    premise: t("La trousse dérive.", "The kit drifts."),
    request: t("On hésite entre « Caisse de secours » et « Canot de poche ». Retrouve la bonne piste.", "We have two leads, Rescue crate and Pocket dinghy. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Manche à air ».", "Use the exhibit to pick a lead first. Then head for Windsock."),
    clue: t("Le tube siffle.", "The tube whistles."),
    site: field("beacon", point(510, 550, "Fanion gonflable", "Inflatable pennant"),
      t("Poser « Fanion gonflable » au repère « Manche à air ».", "Place the inflatable pennant at Windsock."),
      t("« Fanion gonflable » · Le signal est visible depuis les deux chemins.", "Inflatable pennant · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Vent de secours » ?", "Which lead should you follow for “Rescue wind”?"),
    paths: [
      route("box", t("Guider la caisse", "Guide the crate"),
        t("Itinéraire retenu. Rejoins « Corniche friable », puis « Touffe de crête » et termine au repère « Caisse de secours ».", "Route chosen. Go to Crumbling ledge, then Ridge tuft and finish at Rescue crate."),
        t("Boggy récupère la trousse.", "Boggy recovers the kit."),
        point(820, 550, "Corniche friable", "Crumbling ledge"),
        point(470, 1020, "Touffe de crête", "Ridge tuft"),
        point(980, 790, "Caisse de secours", "Rescue crate")),
      route("boat", t("Gonfler le canot", "Inflate the boat"),
        t("Itinéraire retenu. Rejoins « Parabole », puis « Anse des courants » et termine au repère « Canot de poche ».", "Route chosen. Go to Satellite dish, then Current cove and finish at Pocket dinghy."),
        t("La troupe embarque.", "The squad boards."),
        point(1300, 380, "Parabole", "Satellite dish"),
        point(1420, 790, "Anse des courants", "Current cove"),
        point(1120, 790, "Canot de poche", "Pocket dinghy"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Manche à air ».", "Witnesses need to see the signal from Windsock.")]
  });
}
