export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-within-temptation", universe: "Within Temptation", lead: "commission", recall: [3, 1],
    heroId: "within_temptation_avatar", name: "Symphonic Guardian",
    itemId: "within_temptation_sigil", item: { name: t("Pendentif Hydra", "Hydra Pendant") },
    source: "DLC/WithinTemptation/data/expandedUniverses.js#within_temptation_avatar",
    sourceRefs: ["DLC/WithinTemptation/data/expandedUniverses.js#within_temptation_avatar", "DLC/WithinTemptation/data/loreItemOverrides.js#Pendentif Hydra", "src/game/mosaicPlaceProfiles.js#Within Temptation"],
    contentFile: "DLC/WithinTemptation/data/mosaicCharacterMissions.js",
    title: t("Hydre végétale", "Green hydra"),
    premise: t("Les écrans bourgeonnent.", "Screens sprout."),
    request: t("On hésite entre « Écran des ruines » et « Écran du sous-bois ». Retrouve la bonne piste.", "We have two leads, Ruins display and Forest screen. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Arbre des racines ».", "Use the exhibit to pick a lead first. Then head for Root tree."),
    clue: t("Deux ombres poussent.", "Twin shadows grow."),
    site: field("recover", point(490, 550, "Racine vibrante", "Pulsing root"),
      t("Récupérer « Racine vibrante » au repère « Arbre des racines ».", "Collect the pulsing root at Root tree."),
      t("« Racine vibrante » · Objet en main. Transporte-le jusqu’au dernier repère.", "Pulsing root · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Hydre végétale » ?", "Which lead should you follow for “Green hydra”?"),
    paths: [
      route("vine", t("Réveiller les ruines", "Wake the ruins"),
        t("Itinéraire retenu. Rejoins « Cellule du panneau », puis « Champignons des pierres » et termine au repère « Écran des ruines ».", "Route chosen. Go to Panel cell, then Stone mushrooms and finish at Ruins display."),
        t("La pierre fleurit.", "Stone blooms."),
        point(1150, 1030, "Cellule du panneau", "Panel cell"),
        point(1460, 790, "Champignons des pierres", "Stone mushrooms"),
        point(820, 550, "Écran des ruines", "Ruins display")),
      route("screen", t("Rejoindre le sous-bois", "Enter the woods"),
        t("Itinéraire retenu. Rejoins « Fleurs de la scène », puis « Portique de la scène » et termine au repère « Écran du sous-bois ».", "Route chosen. Go to Stage flowers, then Stage arch and finish at Forest screen."),
        t("L’hydre se déploie.", "Hydra unfolds."),
        point(550, 1000, "Fleurs de la scène", "Stage flowers"),
        point(1480, 550, "Portique de la scène", "Stage arch"),
        point(1120, 550, "Écran du sous-bois", "Forest screen"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Racine vibrante » doit arriver à destination.", "The pulsing root must reach its destination.")]
  });
}
