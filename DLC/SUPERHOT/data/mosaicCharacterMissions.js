export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-superhot", universe: "SUPERHOT", lead: "commission", recall: [3, 1],
    heroId: "superhot_hotswitch_build", name: "Hotswitch Build",
    itemId: "superhot_katana", item: { name: t("Katana", "Katana") },
    source: "DLC/SUPERHOT/data/canonRosterWavePartK.js#Hotswitch Build",
    sourceRefs: ["DLC/SUPERHOT/data/canonRosterWavePartK.js#Hotswitch Build", "DLC/SUPERHOT/data/canonRosterWavePartK.js#Katana", "src/game/mosaicPlaceProfiles.js#SUPERHOT"],
    contentFile: "DLC/SUPERHOT/data/mosaicCharacterMissions.js",
    title: t("Pas de verre", "Glass step"),
    premise: t("Le temps suit nos pas.", "Time follows footsteps."),
    request: t("On hésite entre « Prisme latéral » et « Bifurcation de verre ». Retrouve la bonne piste.", "We have two leads, Side prism and Glass fork. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Éclats en suspension ».", "Use the exhibit to pick a lead first. Then head for Floating shards."),
    clue: t("Le sabre fige un reflet.", "Steel freezes reflections."),
    site: field("scan", point(610, 570, "Éclat rouge", "Red shard"),
      t("Examiner « Éclat rouge » au repère « Éclats en suspension ».", "Inspect the red shard at Floating shards."),
      t("« Éclat rouge » · Le relevé confirme les deux pistes.", "Red shard · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Pas de verre » ?", "Which lead should you follow for “Glass step”?"),
    paths: [
      route("prism", t("Tourner le prisme", "Turn the prism"),
        t("Itinéraire retenu. Rejoins « Rupture du couloir », puis « Débris du virage » et termine au repère « Prisme latéral ».", "Route chosen. Go to Corridor break, then Bend debris and finish at Side prism."),
        t("Les éclats avancent.", "Shards advance."),
        point(505, 285, "Rupture du couloir", "Corridor break"),
        point(1480, 790, "Débris du virage", "Bend debris"),
        point(1510, 305, "Prisme latéral", "Side prism")),
      route("split", t("Marquer une pause", "Stand still"),
        t("Itinéraire retenu. Rejoins « Verrière en rupture », puis « Panneau couché » et termine au repère « Bifurcation de verre ».", "Route chosen. Go to Fractured glass wall, then Fallen panel and finish at Glass fork."),
        t("Le couloir se fige.", "The corridor freezes."),
        point(990, 335, "Verrière en rupture", "Fractured glass wall"),
        point(1150, 1030, "Panneau couché", "Fallen panel"),
        point(1300, 380, "Bifurcation de verre", "Glass fork"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Éclat rouge ».", "Go back and check “Red shard”.")]
  });
}
