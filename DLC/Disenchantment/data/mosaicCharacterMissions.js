export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-disenchantment", universe: "Disenchantment", lead: "commission", recall: [3, 1],
    heroId: "bean_disenchantment", name: "Bean",
    itemId: "bean_axe", item: { name: t("Hache royale de Bean", "Bean Royal Axe") },
    source: "DLC/Disenchantment/data/expandedUniverses.js#bean_disenchantment",
    sourceRefs: ["DLC/Disenchantment/data/expandedUniverses.js#bean_disenchantment", "DLC/Disenchantment/data/expandedUniverses.js#bean_axe", "src/game/mosaicPlaceProfiles.js#Disenchantment"],
    contentFile: "DLC/Disenchantment/data/mosaicCharacterMissions.js",
    title: t("Banquet roulant", "Rolling feast"),
    premise: t("Le festin dévale Dreamland.", "Dinner rolls downhill."),
    request: t("On hésite entre « Taverne de la cour de Dreamland » et « Beffroi à cadran crème et aiguilles brunes sous un toit pointu écarlate ». Retrouve la bonne piste.", "We have two leads, Dreamland courtyard tavern and Scarlet clock tower. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Charrette de la taverne chargée de fruits dorés ».", "Use the exhibit to pick a lead first. Then head for Golden fruit cart."),
    clue: t("Du cidre sur la hache.", "Cider on the axe."),
    site: field("recover", point(410, 545, "Frein royal", "Royal brake"),
      t("Récupérer « Frein royal » au repère « Charrette de la taverne chargée de fruits dorés ».", "Collect the royal brake at Golden fruit cart."),
      t("« Frein royal » · Objet en main. Transporte-le jusqu’au dernier repère.", "Royal brake · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Banquet roulant » ?", "Which lead should you follow for “Rolling feast”?"),
    paths: [
      route("tavern", t("Livrer la taverne", "Deliver to the tavern"),
        t("Itinéraire retenu. Rejoins « Éperon rocheux du ravin au sud, crêtes basses, base noire presque horizontale », puis « Flèche penchée vers la droite » et termine au repère « Taverne de la cour de Dreamland ».", "Route chosen. Go to Outcrop by the southern ravine, then Right-leaning spire and finish at Dreamland courtyard tavern."),
        t("Bean ouvre le bal.", "Bean starts dancing."),
        point(470, 1020, "Éperon rocheux du ravin au sud, crêtes basses, base noire presque horizontale", "Outcrop by the southern ravine"),
        point(765, 325, "Flèche penchée vers la droite", "Right-leaning spire"),
        point(505, 285, "Taverne de la cour de Dreamland", "Dreamland courtyard tavern")),
      route("belfry", t("Sonner le repas", "Ring the dinner bell"),
        t("Itinéraire retenu. Rejoins « Galerie royale en pierre abricot », puis « Sanctuaire de la route basse en pierre rosée » et termine au repère « Beffroi à cadran crème et aiguilles brunes sous un toit pointu écarlate ».", "Route chosen. Go to Royal gallery, then Rose stone shrine and finish at Scarlet clock tower."),
        t("La cour accourt.", "Courtiers rush in."),
        point(990, 335, "Galerie royale en pierre abricot", "Royal gallery"),
        point(1480, 790, "Sanctuaire de la route basse en pierre rosée", "Rose stone shrine"),
        point(1300, 380, "Beffroi à cadran crème et aiguilles brunes sous un toit pointu écarlate", "Scarlet clock tower"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Frein royal » doit arriver à destination.", "The royal brake must reach its destination.")]
  });
}
