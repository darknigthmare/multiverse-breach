export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-shaun-of-the-dead", universe: "Shaun of the Dead", lead: "field", recall: [2, 3],
    heroId: "shaun_sotd", name: "Shaun",
    itemId: "shaun_cricket_bat", item: { name: t("Batte de cricket de Shaun", "Shaun’s cricket bat") },
    source: "DLC/ShaunOfTheDead/data/expandedUniverses.js#shaun_sotd",
    sourceRefs: ["DLC/ShaunOfTheDead/data/expandedUniverses.js#shaun_sotd", "DLC/ShaunOfTheDead/data/expandedUniverses.js#shaun_cricket_bat", "src/game/mosaicPlaceProfiles.js#Shaun of the Dead"],
    contentFile: "DLC/ShaunOfTheDead/data/mosaicCharacterMissions.js",
    title: t("Un dernier détour", "One last detour"),
    premise: t("Le groupe tourne en rond.", "The group walks in circles."),
    request: t("Rappelle le plan.", "Remind them of the plan."),
    dialogue: t("Commence par le repère « Cabine téléphonique ». Il faudra comparer ton constat avec la vitrine.", "Start at Phone box. Check your findings against the exhibit."),
    clue: t("Un sous-bock collé.", "A coaster sticks to it."),
    site: field("beacon", point(490, 550, "Pancarte de rendez-vous", "Meeting sign"),
      t("Poser « Pancarte de rendez-vous » au repère « Cabine téléphonique ».", "Place the meeting sign at Phone box."),
      t("La flèche vise le pub.", "The arrow points to the pub.")),
    question: t("Quelle piste suivre pour « Un dernier détour » ?", "Which lead should you follow for “One last detour”?"),
    paths: [
      route("pub", t("Rejoindre le comptoir", "Head to the bar"),
        t("Itinéraire retenu. Rejoins « Berline devant les pavillons », puis « Clôture des jardins » et termine au repère « Façade du Winchester ».", "Route chosen. Go to Suburban sedan, then Garden fence and finish at Winchester pub."),
        t("Tout le monde est là.", "Everyone’s here."),
        point(470, 1020, "Berline devant les pavillons", "Suburban sedan"),
        point(510, 760, "Clôture des jardins", "Garden fence"),
        point(820, 550, "Façade du Winchester", "Winchester pub")),
      route("shop", t("Acheter des glaces", "Buy ice creams"),
        t("Itinéraire retenu. Rejoins « Tonneaux du pub », puis « Alignement de logements » et termine au repère « Épicerie du quartier ».", "Route chosen. Go to Pub barrels, then Terraced houses and finish at Corner shop."),
        t("Les retardataires suivent.", "Stragglers follow."),
        point(980, 790, "Tonneaux du pub", "Pub barrels"),
        point(1480, 790, "Alignement de logements", "Terraced houses"),
        point(1300, 380, "Épicerie du quartier", "Corner shop"))
    ],
    refused: [t("Crier dans la rue", "Shout in the street"),
      t("Les morts aussi suivent.", "The dead follow too.")]
  });
}
