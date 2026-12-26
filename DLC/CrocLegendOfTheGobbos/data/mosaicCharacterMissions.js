export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-croc-legend-of-the-gobbos", universe: "Croc: Legend of the Gobbos", lead: "field", recall: [2, 3],
    heroId: "croc_croc", name: "Croc",
    itemId: "croc_croc_backpack", item: { name: t("Sac à dos de Croc", "Croc’s Backpack") },
    source: "DLC/CrocLegendOfTheGobbos/data/canonRosterWavePartD.js#Croc",
    sourceRefs: ["DLC/CrocLegendOfTheGobbos/data/canonRosterWavePartD.js#Croc", "DLC/CrocLegendOfTheGobbos/data/canonRosterWavePartD.js#Sac à dos de Croc", "src/game/mosaicPlaceProfiles.js#Croc: Legend of the Gobbos"],
    contentFile: "DLC/CrocLegendOfTheGobbos/data/mosaicCharacterMissions.js",
    title: t("Gobbo perché", "Treetop Gobbo"),
    premise: t("La cage pend trop haut.", "The cage hangs too high."),
    request: t("Vérifie la piste « Marche de bois » et reviens me raconter ce que tu as vu.", "Check the “Wooden step” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Cage de la clairière ». Il faudra comparer ton constat avec la vitrine.", "Start at Cage in the clearing. Check your findings against the exhibit."),
    clue: t("Des aiguilles percent le sac.", "Needles pierce the bag."),
    site: field("recover", point(820, 550, "Marche de bois", "Wooden step"),
      t("Récupérer « Marche de bois » au repère « Cage de la clairière ».", "Collect the wooden step at Cage in the clearing."),
      t("« Marche de bois » · Objet en main. Transporte-le jusqu’au dernier repère.", "Wooden step · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Gobbo perché » ?", "Which lead should you follow for “Treetop Gobbo”?"),
    paths: [
      route("cedar", t("Escalader le cèdre", "Climb the cedar"),
        t("Itinéraire retenu. Rejoins « Foyer dans la souche », puis « Saule de la rivière » et termine au repère « Cèdre du hameau ».", "Route chosen. Go to Stump hearth, then Riverside willow and finish at Hamlet cedar."),
        t("Le Gobbo saute dans le sac.", "The Gobbo hops into the bag."),
        point(1120, 550, "Foyer dans la souche", "Stump hearth"),
        point(1480, 790, "Saule de la rivière", "Riverside willow"),
        point(1510, 305, "Cèdre du hameau", "Hamlet cedar")),
      route("fern", t("Tresser un filet", "Weave a net"),
        t("Itinéraire retenu. Rejoins « Réserve du passage bas », puis « Champignons du sentier » et termine au repère « Rideau de fougères ».", "Route chosen. Go to Lower passage stores, then Trail mushrooms and finish at Fern curtain."),
        t("Les fougères amortissent la chute.", "Ferns cushion the fall."),
        point(505, 285, "Réserve du passage bas", "Lower passage stores"),
        point(510, 550, "Champignons du sentier", "Trail mushrooms"),
        point(1150, 1030, "Rideau de fougères", "Fern curtain"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Marche de bois » doit arriver à destination.", "The wooden step must reach its destination.")]
  });
}
