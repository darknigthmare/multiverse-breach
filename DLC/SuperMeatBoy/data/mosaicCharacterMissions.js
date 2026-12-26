export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-super-meat-boy", universe: "Super Meat Boy", lead: "field", recall: [2, 3],
    heroId: "super_meat_boy_meat_boy", name: "Meat Boy",
    itemId: "super_meat_boy_bandage_patch", item: { name: t("Pansement", "Bandage Patch") },
    source: "DLC/SuperMeatBoy/data/canonRosterWavePartI.js#Meat Boy",
    sourceRefs: ["DLC/SuperMeatBoy/data/canonRosterWavePartI.js#Meat Boy", "DLC/SuperMeatBoy/data/canonRosterWavePartI.js#Bandage Patch", "src/game/mosaicPlaceProfiles.js#Super Meat Boy"],
    contentFile: "DLC/SuperMeatBoy/data/mosaicCharacterMissions.js",
    title: t("Pansement express", "Express patch"),
    premise: t("La plateforme fuit.", "The platform slips."),
    request: t("Vérifie la piste « Planche souple » et reviens me raconter ce que tu as vu.", "Check the “Flexible board” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Souche du ravin ». Il faudra comparer ton constat avec la vitrine.", "Start at Ravine stump. Check your findings against the exhibit."),
    clue: t("Le bandage colle.", "The patch sticks."),
    site: field("recover", point(1120, 550, "Planche souple", "Flexible board"),
      t("Récupérer « Planche souple » au repère « Souche du ravin ».", "Collect the flexible board at Ravine stump."),
      t("« Planche souple » · Objet en main. Transporte-le jusqu’au dernier repère.", "Flexible board · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Pansement express » ?", "Which lead should you follow for “Express patch”?"),
    paths: [
      route("wedge", t("Amortir les marches", "Cushion the steps"),
        t("Itinéraire retenu. Rejoins « Chute du sous-bois », puis « Lame de scierie » et termine au repère « Escalier de mousse ».", "Route chosen. Go to Forest drop, then Mill blade and finish at Moss steps."),
        t("Meat Boy rebondit.", "Meat Boy bounces."),
        point(1080, 1040, "Chute du sous-bois", "Forest drop"),
        point(410, 545, "Lame de scierie", "Mill blade"),
        point(490, 790, "Escalier de mousse", "Moss steps")),
      route("ledge", t("Renforcer le balcon", "Brace the balcony"),
        t("Itinéraire retenu. Rejoins « Récolte du chemin », puis « Bosquet suspendu » et termine au repère « Balcon des sauts ».", "Route chosen. Go to Trailside berries, then Hanging grove and finish at Jump ledge."),
        t("Le dernier saut passe.", "Final jump cleared."),
        point(1510, 305, "Récolte du chemin", "Trailside berries"),
        point(620, 570, "Bosquet suspendu", "Hanging grove"),
        point(765, 325, "Balcon des sauts", "Jump ledge"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Planche souple » doit arriver à destination.", "The flexible board must reach its destination.")]
  });
}
