export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-absolver-downfall", universe: "Absolver: Downfall", lead: "field", recall: [2, 3],
    heroId: "absolver_downfall_windfall", name: "Windfall Prospect",
    itemId: "absolver_downfall_prospect_mask", item: { name: t("Masque d’aspirant", "Prospect Mask") },
    source: "DLC/AbsolverDownfall/data/canonRosterWavePartG.js#Windfall Prospect",
    sourceRefs: ["DLC/AbsolverDownfall/data/canonRosterWavePartG.js#Windfall Prospect", "DLC/AbsolverDownfall/data/canonRosterWavePartG.js#Prospect Mask", "src/game/mosaicPlaceProfiles.js#Absolver: Downfall"],
    contentFile: "DLC/AbsolverDownfall/data/mosaicCharacterMissions.js",
    title: t("Masque de cendre", "Ash mask"),
    premise: t("Un novice erre sans visage.", "A novice wanders faceless."),
    request: t("Suis la trace de cendre pour ramener le novice au gué.", "Follow the ash trail and bring the novice back to the ford."),
    dialogue: t("Commence par le repère « Pont de la Guidance ». Il faudra comparer ton constat avec la vitrine.", "Start at Bridge of Guidance. Check your findings against the exhibit."),
    clue: t("La cendre trace une garde.", "Ash traces a stance."),
    site: field("beacon", point(990, 335, "Signe du gué", "Ford sign"),
      t("Poser « Signe du gué » au repère « Pont de la Guidance ».", "Place the ford sign at Bridge of Guidance."),
      t("« Signe du gué » · Le signal est visible depuis les deux chemins.", "Ford sign · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Masque de cendre » ?", "Which lead should you follow for “Ash mask”?"),
    paths: [
      route("brazier", t("Saluer le feu", "Greet the fire"),
        t("Itinéraire retenu. Rejoins « Arc en ruine », puis « Puits de pierre » et termine au repère « Brasier rituel ».", "Route chosen. Go to Ruined arch, then Stone well and finish at Ritual brazier."),
        t("Le masque apparaît.", "The mask appears."),
        point(1300, 380, "Arc en ruine", "Ruined arch"),
        point(1480, 550, "Puits de pierre", "Stone well"),
        point(470, 1020, "Brasier rituel", "Ritual brazier")),
      route("marker", t("Imiter la garde", "Copy the stance"),
        t("Itinéraire retenu. Rejoins « Embrasure de mine », puis « Cairn de la Guidance » et termine au repère « Autel du gué ».", "Route chosen. Go to Mine opening, then Guidance cairn and finish at Ford altar."),
        t("Le novice répond.", "The novice answers."),
        point(505, 285, "Embrasure de mine", "Mine opening"),
        point(765, 325, "Cairn de la Guidance", "Guidance cairn"),
        point(1150, 1030, "Autel du gué", "Ford altar"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Pont de la Guidance ».", "Witnesses need to see the signal from Bridge of Guidance.")]
  });
}
