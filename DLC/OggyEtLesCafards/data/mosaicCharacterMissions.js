export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-oggy-et-les-cafards", universe: "Oggy et les Cafards", lead: "commission", recall: [3, 1],
    heroId: "oggy_cockroaches_oggy", name: "Oggy",
    itemId: "oggy_cockroaches_fly_swatter", item: { name: t("Tapette à mouches", "Fly Swatter") },
    source: "DLC/OggyEtLesCafards/data/canonRosterWavePartL.js#Oggy",
    sourceRefs: ["DLC/OggyEtLesCafards/data/canonRosterWavePartL.js#Oggy", "DLC/OggyEtLesCafards/data/canonRosterWavePartL.js#Fly Swatter", "src/game/mosaicPlaceProfiles.js#Oggy et les Cafards"],
    contentFile: "DLC/OggyEtLesCafards/data/mosaicCharacterMissions.js",
    title: t("Gâteau assiégé", "Cake siege"),
    premise: t("Trois cafards creusent.", "Three roaches dig."),
    request: t("On hésite entre « Réfrigérateur menthe à coins biseautés et poignées chromées » et « Pot de confiture framboise près de la coulure ». Retrouve la bonne piste.", "We have two leads, Mint green fridge and Raspberry jam. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Pièce montée de trois génoises chocolat framboise ».", "Use the exhibit to pick a lead first. Then head for Triple chocolate cake."),
    clue: t("Des miettes collent.", "Crumbs stick."),
    site: field("recover", point(1100, 550, "Pilier biscuit", "Biscuit pillar"),
      t("Récupérer « Pilier biscuit » au repère « Pièce montée de trois génoises chocolat framboise ».", "Collect the biscuit pillar at Triple chocolate cake."),
      t("« Pilier biscuit » · Objet en main. Transporte-le jusqu’au dernier repère.", "Biscuit pillar · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Gâteau assiégé » ?", "Which lead should you follow for “Cake siege”?"),
    paths: [
      route("fridge", t("Réfrigérer la tour", "Chill the cake"),
        t("Itinéraire retenu. Rejoins « Four géant couleur biscuit », puis « Tasse violette à demi pleine de chocolat » et termine au repère « Réfrigérateur menthe à coins biseautés et poignées chromées ».", "Route chosen. Go to Biscuit oven, then Purple cocoa cup and finish at Mint green fridge."),
        t("Le chocolat durcit.", "Chocolate sets."),
        point(505, 285, "Four géant couleur biscuit", "Biscuit oven"),
        point(410, 545, "Tasse violette à demi pleine de chocolat", "Purple cocoa cup"),
        point(765, 325, "Réfrigérateur menthe à coins biseautés et poignées chromées", "Mint green fridge")),
      route("jam", t("Détourner les gourmands", "Divert the diners"),
        t("Itinéraire retenu. Rejoins « Bocal de pâte à tartiner brun foncé, couvercle blanc et médaillon sur la grande étiquette », puis « Évier bleu à grande cuve ovale » et termine au repère « Pot de confiture framboise près de la coulure ».", "Route chosen. Go to Jar of chocolate spread, then Blue sink and finish at Raspberry jam."),
        t("La confiture disparaît.", "Jam vanishes."),
        point(1480, 550, "Bocal de pâte à tartiner brun foncé, couvercle blanc et médaillon sur la grande étiquette", "Jar of chocolate spread"),
        point(1300, 380, "Évier bleu à grande cuve ovale", "Blue sink"),
        point(700, 790, "Pot de confiture framboise près de la coulure", "Raspberry jam"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Pilier biscuit » doit arriver à destination.", "The biscuit pillar must reach its destination.")]
  });
}
