export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-woodruff", universe: "Woodruff", lead: "field", recall: [2, 3],
    heroId: "woodruff_hero", name: "Woodruff",
    itemId: "woodruff_tobozon", item: { name: t("Communicateur Tobozon", "Tobozon Communicator") },
    source: "DLC/Woodruff/data/featuredUniversePacks.js#woodruff_hero",
    sourceRefs: ["DLC/Woodruff/data/featuredUniversePacks.js#woodruff_hero", "DLC/Woodruff/data/featuredUniversePacks.js#woodruff_tobozon", "src/game/mosaicPlaceProfiles.js#Woodruff"],
    contentFile: "DLC/Woodruff/data/mosaicCharacterMissions.js",
    title: t("Tuyaux bavards", "Talking pipes"),
    premise: t("La pompe imite Woodruff.", "The pump mimics Woodruff."),
    request: t("Vérifie la piste « Volant bavard » et reviens me raconter ce que tu as vu.", "Check the “Chatty wheel” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Volant de réglage ». Il faudra comparer ton constat avec la vitrine.", "Start at Control wheel. Check your findings against the exhibit."),
    clue: t("Le Tobozon siffle.", "The Tobozon whistles."),
    site: field("recover", point(505, 285, "Volant bavard", "Chatty wheel"),
      t("Récupérer « Volant bavard » au repère « Volant de réglage ».", "Collect the chatty wheel at Control wheel."),
      t("« Volant bavard » · Objet en main. Transporte-le jusqu’au dernier repère.", "Chatty wheel · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Tuyaux bavards » ?", "Which lead should you follow for “Talking pipes”?"),
    paths: [
      route("pump", t("Actionner la pompe", "Start the pump"),
        t("Itinéraire retenu. Rejoins « Forêt de tuyaux », puis « Vigie mécanique » et termine au repère « Pompe du quai ».", "Route chosen. Go to Forest of pipes, then Mechanical lookout and finish at Dock pump."),
        t("Le quai répond.", "The pier answers."),
        point(820, 550, "Forêt de tuyaux", "Forest of pipes"),
        point(490, 550, "Vigie mécanique", "Mechanical lookout"),
        point(550, 1000, "Pompe du quai", "Dock pump")),
      route("gear", t("Régler la transmission", "Tune the transmission"),
        t("Itinéraire retenu. Rejoins « Échoppe de la ville basse », puis « Refroidisseur » et termine au repère « Transmission du quai ».", "Route chosen. Go to Lower city shop, then Cooler and finish at Dock transmission."),
        t("La voix revient.", "Voice returns."),
        point(1510, 305, "Échoppe de la ville basse", "Lower city shop"),
        point(1480, 550, "Refroidisseur", "Cooler"),
        point(1150, 1030, "Transmission du quai", "Dock transmission"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Volant bavard » doit arriver à destination.", "The chatty wheel must reach its destination.")]
  });
}
