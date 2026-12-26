export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-voyage-de-chihiro", universe: "Voyage de Chihiro", lead: "commission", recall: [3, 1],
    heroId: "chihiro_ogino", name: "Chihiro",
    itemId: "spirited_away_sigil", item: { name: t("Jeton de bain", "Bath token") },
    source: "DLC/VoyageDeChihiro/data/expandedUniverses.js#chihiro_ogino",
    sourceRefs: ["DLC/VoyageDeChihiro/data/expandedUniverses.js#chihiro_ogino", "DLC/VoyageDeChihiro/data/loreItemOverrides.js#Jeton de bain", "src/game/mosaicPlaceProfiles.js#Voyage de Chihiro"],
    contentFile: "DLC/VoyageDeChihiro/data/mosaicCharacterMissions.js",
    title: t("Un bain de boue", "Mud bath"),
    premise: t("Un client encombre les bains.", "A guest fills the baths."),
    request: t("Prépare son eau.", "Prepare his water."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Moulin des bains ».", "Use the exhibit to pick a lead first. Then head for Bath mill."),
    clue: t("Le jeton sent la vase.", "The token smells muddy."),
    site: field("recover", point(505, 285, "Roue des bains", "Bath wheel"),
      t("Récupérer « Roue des bains » au repère « Moulin des bains ».", "Collect the bath wheel at Bath mill."),
      t("La roue charrie des déchets.", "The wheel carries rubbish."), "rotor"),
    question: t("Quelle piste suivre pour « Un bain de boue » ?", "Which lead should you follow for “Mud bath”?"),
    paths: [
      route("boiler", t("Chauffer la cuve", "Heat the tub"),
        t("Itinéraire retenu. Rejoins « Régulateur de la porte », puis « Pavillon des passeurs » et termine au repère « Chaufferie du nord ».", "Route chosen. Go to Gate regulator, then Ferry pavilion and finish at North boiler."),
        t("La boue se détache.", "Mud comes loose."),
        point(1480, 550, "Régulateur de la porte", "Gate regulator"),
        point(1510, 305, "Pavillon des passeurs", "Ferry pavilion"),
        point(990, 335, "Chaufferie du nord", "North boiler")),
      route("cedar", t("Rincer à grande eau", "Flush with water"),
        t("Itinéraire retenu. Rejoins « Auberge du sud », puis « Foyer du pont » et termine au repère « Pavillon des cinq gouttes ».", "Route chosen. Go to South inn, then Bridge hearth and finish at Pavilion of five drops."),
        t("Une rivière retrouve son lit.", "A river finds its bed."),
        point(550, 1000, "Auberge du sud", "South inn"),
        point(1120, 550, "Foyer du pont", "Bridge hearth"),
        point(820, 550, "Pavillon des cinq gouttes", "Pavilion of five drops"))
    ],
    refused: [t("Refuser le client", "Refuse the guest"),
      t("Il attend depuis cent ans.", "He waited a century.")]
  });
}
