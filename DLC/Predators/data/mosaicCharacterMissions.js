export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-predators", universe: "Predators", lead: "commission", recall: [3, 1],
    heroId: "royce_predators", name: "Royce",
    itemId: "predators_falconer", item: { name: t("Œil du drone fauconnier", "Falconer Drone Eye") },
    source: "DLC/Predators/data/expandedUniverses.js#royce_predators",
    sourceRefs: ["DLC/Predators/data/expandedUniverses.js#royce_predators", "DLC/Predators/data/expandedUniverses.js#predators_falconer", "src/game/mosaicPlaceProfiles.js#Predators"],
    contentFile: "DLC/Predators/data/mosaicCharacterMissions.js",
    title: t("Œil perché", "Perched eye"),
    premise: t("Le piège observe Royce.", "The trap watches Royce."),
    request: t("On hésite entre « Portique des trophées » et « Rideau de jungle ». Retrouve la bonne piste.", "We have two leads, Trophy gate and Jungle curtain. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Piège à cadran ».", "Use the exhibit to pick a lead first. Then head for Dial trap."),
    clue: t("L’œil reflète des feuilles.", "The eye reflects leaves."),
    site: field("recover", point(1510, 305, "Verre de drone", "Drone glass"),
      t("Récupérer « Verre de drone » au repère « Piège à cadran ».", "Collect the drone glass at Dial trap."),
      t("« Verre de drone » · Objet en main. Transporte-le jusqu’au dernier repère.", "Drone glass · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Œil perché » ?", "Which lead should you follow for “Perched eye”?"),
    paths: [
      route("rack", t("Révéler les trophées", "Reveal the trophies"),
        t("Itinéraire retenu. Rejoins « Feu de la chasse », puis « Abri des pistes basses » et termine au repère « Portique des trophées ».", "Route chosen. Go to Hunting fire, then Lower shelter and finish at Trophy gate."),
        t("Un casque manque.", "A mask is missing."),
        point(1300, 380, "Feu de la chasse", "Hunting fire"),
        point(550, 1000, "Abri des pistes basses", "Lower shelter"),
        point(505, 285, "Portique des trophées", "Trophy gate")),
      route("veil", t("Percer le feuillage", "Scan the canopy"),
        t("Itinéraire retenu. Rejoins « Totems du camp », puis « Séchoir de l’enclos » et termine au repère « Rideau de jungle ».", "Route chosen. Go to Camp totems, then Pen drying rack and finish at Jungle curtain."),
        t("Le drone recule.", "The drone retreats."),
        point(820, 550, "Totems du camp", "Camp totems"),
        point(1480, 550, "Séchoir de l’enclos", "Pen drying rack"),
        point(1150, 1030, "Rideau de jungle", "Jungle curtain"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Verre de drone » doit arriver à destination.", "The drone glass must reach its destination.")]
  });
}
