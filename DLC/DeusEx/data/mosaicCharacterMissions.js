export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-deus-ex", universe: "Deus Ex", lead: "commission", recall: [3, 1],
    heroId: "deus_ex_adam_jensen", name: "Adam Jensen",
    itemId: "deus_ex_combat_rifle", item: { name: t("Fusil de combat", "Combat Rifle") },
    source: "DLC/DeusEx/data/canonRosterWavePartH.js#Adam Jensen",
    sourceRefs: ["DLC/DeusEx/data/canonRosterWavePartH.js#Adam Jensen", "DLC/DeusEx/data/canonRosterWavePartH.js#Combat Rifle", "src/game/mosaicPlaceProfiles.js#Deus Ex"],
    contentFile: "DLC/DeusEx/data/mosaicCharacterMissions.js",
    title: t("Double augmenté", "Augmented double"),
    premise: t("Sarif voit deux Jensen.", "Sarif sees two Jensens."),
    request: t("On hésite entre « Annexe des laboratoires » et « Caméra orientable ». Retrouve la bonne piste.", "We have two leads, Lab annex and Swivel camera. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Écran des augmentations ».", "Use the exhibit to pick a lead first. Then head for Augmentation display."),
    clue: t("Deux ombres identiques.", "Twin shadows."),
    site: field("scan", point(1480, 550, "Iris projeté", "Projected iris"),
      t("Examiner « Iris projeté » au repère « Écran des augmentations ».", "Inspect the projected iris at Augmentation display."),
      t("« Iris projeté » · Le relevé confirme les deux pistes.", "Projected iris · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Double augmenté » ?", "Which lead should you follow for “Augmented double”?"),
    paths: [
      route("lab", t("Vérifier la greffe", "Check the implant"),
        t("Itinéraire retenu. Rejoins « Totem génétique », puis « Butée du passage » et termine au repère « Annexe des laboratoires ».", "Route chosen. Go to Genetic totem, then Passage stop and finish at Lab annex."),
        t("Un seul porteur.", "One wearer."),
        point(990, 335, "Totem génétique", "Genetic totem"),
        point(700, 790, "Butée du passage", "Passage stop"),
        point(1300, 380, "Annexe des laboratoires", "Lab annex")),
      route("camera", t("Orienter la caméra", "Turn the camera"),
        t("Itinéraire retenu. Rejoins « Atrium de Sarif », puis « Flèche de Détroit » et termine au repère « Caméra orientable ».", "Route chosen. Go to Sarif atrium, then Detroit spire and finish at Swivel camera."),
        t("Le reflet disparaît.", "The reflection fades."),
        point(620, 570, "Atrium de Sarif", "Sarif atrium"),
        point(410, 545, "Flèche de Détroit", "Detroit spire"),
        point(1150, 1030, "Caméra orientable", "Swivel camera"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Iris projeté ».", "Go back and check “Projected iris”.")]
  });
}
