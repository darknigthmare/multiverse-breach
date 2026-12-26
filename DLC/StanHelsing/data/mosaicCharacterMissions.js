export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-stan-helsing", universe: "Stan Helsing", lead: "commission", recall: [3, 1],
    heroId: "stan_helsing", name: "Stan Helsing",
    itemId: "stan_helsing_karaoke_mic", item: { name: t("Micro de karaoké monstrueux", "Monster Karaoke Microphone") },
    source: "DLC/StanHelsing/data/expandedUniverses.js#stan_helsing",
    sourceRefs: ["DLC/StanHelsing/data/expandedUniverses.js#stan_helsing", "DLC/StanHelsing/data/expandedUniverses.js#Micro de karaoke monstrueux", "src/game/mosaicPlaceProfiles.js#Stan Helsing"],
    contentFile: "DLC/StanHelsing/data/mosaicCharacterMissions.js",
    title: t("Minuit sucré", "Sweet midnight"),
    premise: t("Le karaoké hante la rue.", "Karaoke haunts the street."),
    request: t("On hésite entre « Arche aux citrouilles » et « Maison aux bonbons ». Retrouve la bonne piste.", "We have two leads, Pumpkin arch and Candy house. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Clocher de minuit ».", "Use the exhibit to pick a lead first. Then head for Midnight bell tower."),
    clue: t("Du sucre colle.", "Sugar sticks."),
    site: field("recover", point(1510, 305, "Citrouille sonore", "Singing pumpkin"),
      t("Récupérer « Citrouille sonore » au repère « Clocher de minuit ».", "Collect the singing pumpkin at Midnight bell tower."),
      t("« Citrouille sonore » · Objet en main. Transporte-le jusqu’au dernier repère.", "Singing pumpkin · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Minuit sucré » ?", "Which lead should you follow for “Sweet midnight”?"),
    paths: [
      route("pumpkin", t("Animer l’arche", "Wake the arch"),
        t("Itinéraire retenu. Rejoins « Borne du carrefour », puis « Chariot des masques » et termine au repère « Arche aux citrouilles ».", "Route chosen. Go to Corner hydrant, then Mask cart and finish at Pumpkin arch."),
        t("Les citrouilles chantent.", "Pumpkins sing."),
        point(1420, 790, "Borne du carrefour", "Corner hydrant"),
        point(1080, 1040, "Chariot des masques", "Mask cart"),
        point(820, 550, "Arche aux citrouilles", "Pumpkin arch")),
      route("house", t("Réclamer des bonbons", "Claim the sweets"),
        t("Itinéraire retenu. Rejoins « Coupé du lotissement », puis « Veilleuses du parc » et termine au repère « Maison aux bonbons ».", "Route chosen. Go to Neighbourhood coupe, then Park votives and finish at Candy house."),
        t("Stan reçoit du miel.", "Stan gets honey."),
        point(1300, 380, "Coupé du lotissement", "Neighbourhood coupe"),
        point(700, 790, "Veilleuses du parc", "Park votives"),
        point(490, 550, "Maison aux bonbons", "Candy house"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Citrouille sonore » doit arriver à destination.", "The singing pumpkin must reach its destination.")]
  });
}
