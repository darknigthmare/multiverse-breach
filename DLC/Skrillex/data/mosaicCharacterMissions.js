export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-skrillex", universe: "Skrillex", lead: "commission", recall: [3, 1],
    heroId: "skrillex_avatar", name: "Skrillex Avatar",
    itemId: "skrillex_sigil", item: { name: t("Panneau Mothership", "Mothership Stage Panel") },
    source: "DLC/Skrillex/data/expandedUniverses.js#skrillex_avatar",
    sourceRefs: ["DLC/Skrillex/data/expandedUniverses.js#skrillex_avatar", "DLC/Skrillex/data/loreItemOverrides.js#Panneau Mothership", "src/game/mosaicPlaceProfiles.js#Skrillex"],
    contentFile: "DLC/Skrillex/data/mosaicCharacterMissions.js",
    title: t("Casse orbitale", "Orbital scrap"),
    premise: t("Les portières lévitent.", "Car doors float."),
    request: t("On hésite entre « Estrade des carcasses » et « Bloc moteur ». Retrouve la bonne piste.", "We have two leads, Wreckage stage and Engine block. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Grue à aimant ».", "Use the exhibit to pick a lead first. Then head for Magnetic crane."),
    clue: t("Le panneau vibre.", "The panel vibrates."),
    site: field("repair", point(410, 545, "Aimant du show", "Stage magnet"),
      t("Réparer « Aimant du show » au repère « Grue à aimant ».", "Repair the stage magnet at Magnetic crane."),
      t("« Aimant du show » · Le mécanisme repart.", "Stage magnet · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Casse orbitale » ?", "Which lead should you follow for “Orbital scrap”?"),
    paths: [
      route("tower", t("Monter la scène", "Raise the stage"),
        t("Itinéraire retenu. Rejoins « Empilement de portières », puis « Colonne d’essieux » et termine au repère « Estrade des carcasses ».", "Route chosen. Go to Car door stack, then Axle stack and finish at Wreckage stage."),
        t("La casse danse.", "The yard dances."),
        point(1120, 550, "Empilement de portières", "Car door stack"),
        point(765, 325, "Colonne d’essieux", "Axle stack"),
        point(990, 335, "Estrade des carcasses", "Wreckage stage")),
      route("motor", t("Relancer le moteur", "Restart the motor"),
        t("Itinéraire retenu. Rejoins « Coupé de la cour », puis « Capot de fortune » et termine au repère « Bloc moteur ».", "Route chosen. Go to Yard coupe, then Salvaged hood and finish at Engine block."),
        t("Les basses ronflent.", "Bass hums."),
        point(550, 1000, "Coupé de la cour", "Yard coupe"),
        point(1120, 790, "Capot de fortune", "Salvaged hood"),
        point(1420, 790, "Bloc moteur", "Engine block"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Grue à aimant » reste fragile.", "The mechanism at Magnetic crane is still fragile.")]
  });
}
