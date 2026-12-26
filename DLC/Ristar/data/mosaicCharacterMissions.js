export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-ristar", universe: "Ristar", lead: "commission", recall: [3, 1],
    heroId: "ristar_hero", name: "Ristar",
    itemId: "ristar_sigil", item: { name: t("Poignée étoilée", "Star Handle") },
    source: "DLC/Ristar/data/expandedUniverses.js#ristar_hero",
    sourceRefs: ["DLC/Ristar/data/expandedUniverses.js#ristar_hero", "DLC/Ristar/data/loreItemOverrides.js#Poignee etoile", "src/game/mosaicPlaceProfiles.js#Ristar"],
    contentFile: "DLC/Ristar/data/mosaicCharacterMissions.js",
    title: t("Prise étoilée", "Star grip"),
    premise: t("Les lianes se rétractent.", "Vines retract."),
    request: t("On hésite entre « Fleur de rosée » et « Treillis des baies ». Retrouve la bonne piste.", "We have two leads, Dew flower and Berry trellis. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Anneau suspendu de la canopée ».", "Use the exhibit to pick a lead first. Then head for Hanging canopy ring."),
    clue: t("La poignée s’allonge.", "The grip stretches."),
    site: field("beacon", point(820, 550, "Étoile guide", "Guiding star"),
      t("Poser « Étoile guide » au repère « Anneau suspendu de la canopée ».", "Place the guiding star at Hanging canopy ring."),
      t("« Étoile guide » · Le signal est visible depuis les deux chemins.", "Guiding star · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Prise étoilée » ?", "Which lead should you follow for “Star grip”?"),
    paths: [
      route("frost", t("Attraper la rosée", "Catch the dew"),
        t("Itinéraire retenu. Rejoins « Échelle de la rive », puis « Rideau végétal » et termine au repère « Fleur de rosée ».", "Route chosen. Go to Riverbank ladder, then Leaf curtain and finish at Dew flower."),
        t("La fleur s’ouvre.", "Flowers open."),
        point(1480, 790, "Échelle de la rive", "Riverbank ladder"),
        point(1300, 380, "Rideau végétal", "Leaf curtain"),
        point(980, 790, "Fleur de rosée", "Dew flower")),
      route("net", t("Relever le treillis", "Lift the trellis"),
        t("Itinéraire retenu. Rejoins « Barreaux de traversée », puis « Plante carnivore » et termine au repère « Treillis des baies ».", "Route chosen. Go to Crossing bars, then Carnivorous plant and finish at Berry trellis."),
        t("Les baies tombent.", "Berries fall."),
        point(550, 1000, "Barreaux de traversée", "Crossing bars"),
        point(510, 550, "Plante carnivore", "Carnivorous plant"),
        point(1150, 1030, "Treillis des baies", "Berry trellis"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Anneau suspendu de la canopée ».", "Witnesses need to see the signal from Hanging canopy ring.")]
  });
}
