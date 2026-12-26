export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-metal-hellsinger", universe: "Metal: Hellsinger", lead: "field", recall: [2, 3],
    heroId: "metal_hellsinger_unknown", name: "The Unknown",
    itemId: "metal_hellsinger_terminus", item: { name: t("Terminus", "Terminus") },
    source: "DLC/MetalHellsinger/data/canonRosterWavePartD.js#The Unknown",
    sourceRefs: ["DLC/MetalHellsinger/data/canonRosterWavePartD.js#The Unknown", "DLC/MetalHellsinger/data/canonRosterWavePartD.js#Terminus", "src/game/mosaicPlaceProfiles.js#Metal: Hellsinger"],
    contentFile: "DLC/MetalHellsinger/data/mosaicCharacterMissions.js",
    title: t("Discorde infernale", "Infernal discord"),
    premise: t("L’arène perd le rythme.", "The arena loses time."),
    request: t("Vérifie la piste « Diapason brûlant » et reviens me raconter ce que tu as vu.", "Check the “Burning fork” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Carillon de l’arène ». Il faudra comparer ton constat avec la vitrine.", "Start at Arena chime. Check your findings against the exhibit."),
    clue: t("Terminus tremble.", "Terminus shakes."),
    site: field("recover", point(490, 580, "Diapason brûlant", "Burning fork"),
      t("Récupérer « Diapason brûlant » au repère « Carillon de l’arène ».", "Collect the burning fork at Arena chime."),
      t("« Diapason brûlant » · Objet en main. Transporte-le jusqu’au dernier repère.", "Burning fork · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Discorde infernale » ?", "Which lead should you follow for “Infernal discord”?"),
    paths: [
      route("gong", t("Frapper le gong", "Strike the gong"),
        t("Itinéraire retenu. Rejoins « Tuyaux graves », puis « Enclume de feu » et termine au repère « Gong infernal ».", "Route chosen. Go to Bass pipes, then Burning anvil and finish at Infernal gong."),
        t("Les flammes dansent.", "Flames dance."),
        point(505, 285, "Tuyaux graves", "Bass pipes"),
        point(1480, 790, "Enclume de feu", "Burning anvil"),
        point(1110, 790, "Gong infernal", "Infernal gong")),
      route("box", t("Défier le juge", "Challenge the judge"),
        t("Itinéraire retenu. Rejoins « Tuyaux de feu », puis « Crocs du parterre » et termine au repère « Tribune du Juge rouge ».", "Route chosen. Go to Flaming pipes, then Twin fangs and finish at Red Judge’s gallery."),
        t("Le silence éclate.", "Silence bursts."),
        point(1300, 380, "Tuyaux de feu", "Flaming pipes"),
        point(700, 790, "Crocs du parterre", "Twin fangs"),
        point(820, 550, "Tribune du Juge rouge", "Red Judge’s gallery"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Diapason brûlant » doit arriver à destination.", "The burning fork must reach its destination.")]
  });
}
