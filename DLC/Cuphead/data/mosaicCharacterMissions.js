export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-cuphead", universe: "Cuphead", lead: "field", recall: [2, 3],
    heroId: "cuphead_cuphead", name: "Cuphead",
    itemId: "cuphead_peashooter", item: { name: t("Lance-pois", "Peashooter") },
    source: "DLC/Cuphead/data/canonRosterWavePartH.js#Cuphead",
    sourceRefs: ["DLC/Cuphead/data/canonRosterWavePartH.js#Cuphead", "DLC/Cuphead/data/canonRosterWavePartH.js#Peashooter", "src/game/mosaicPlaceProfiles.js#Cuphead"],
    contentFile: "DLC/Cuphead/data/mosaicCharacterMissions.js",
    title: t("Dé pipé", "Loaded die"),
    premise: t("La fête tire toujours six.", "The fair always rolls six."),
    request: t("Vérifie la piste « Axe de carton » et reviens me raconter ce que tu as vu.", "Check the “Cardboard axle” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Rouet de la fête ». Il faudra comparer ton constat avec la vitrine.", "Start at Fair wheel. Check your findings against the exhibit."),
    clue: t("Un pois colle à la roue.", "A pea sticks to the wheel."),
    site: field("recover", point(1450, 550, "Axe de carton", "Cardboard axle"),
      t("Récupérer « Axe de carton » au repère « Rouet de la fête ».", "Collect the cardboard axle at Fair wheel."),
      t("« Axe de carton » · Objet en main. Transporte-le jusqu’au dernier repère.", "Cardboard axle · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Dé pipé » ?", "Which lead should you follow for “Loaded die”?"),
    paths: [
      route("shop", t("Rembourser les mises", "Refund the bets"),
        t("Itinéraire retenu. Rejoins « Chapiteau des berges », puis « Bosquet du pont » et termine au repère « Kiosque aux dés ».", "Route chosen. Go to River tent, then Bridge grove and finish at Dice kiosk."),
        t("Le kiosque déborde de pièces.", "The kiosk overflows with coins."),
        point(1120, 550, "Chapiteau des berges", "River tent"),
        point(550, 1000, "Bosquet du pont", "Bridge grove"),
        point(505, 285, "Kiosque aux dés", "Dice kiosk")),
      route("die", t("Relancer les dés", "Roll again"),
        t("Itinéraire retenu. Rejoins « Guérite du sentier », puis « Moulin du gué » et termine au repère « Dés de la rive sud ».", "Route chosen. Go to Trail booth, then Mill at the ford and finish at South bank dice."),
        t("Le sept fait rire la rive.", "Seven makes the shore laugh."),
        point(1480, 790, "Guérite du sentier", "Trail booth"),
        point(765, 325, "Moulin du gué", "Mill at the ford"),
        point(1150, 1030, "Dés de la rive sud", "South bank dice"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Axe de carton » doit arriver à destination.", "The cardboard axle must reach its destination.")]
  });
}
