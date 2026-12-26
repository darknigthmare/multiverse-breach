// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "paris-mask", universe: "Fantomas", lead: "field", recall: [2, 3],
    heroId: "commissaire_juve_fantomas", name: "Commissaire Juve",
    itemId: "fantomas_mask_scanner", item: { name: t("Scanner de masque", "Mask scanner") },
    source: "DLC/Fantomas/data/expandedUniverses.js#commissaire_juve_fantomas",
    sourceRefs: ["DLC/Fantomas/data/expandedUniverses.js#commissaire_juve_fantomas", "src/game/heroes.js#fantomas_mask_scanner", "src/game/mosaicPlaceProfiles.js#Fantomas"],
    contentFile: "DLC/Fantomas/data/mosaicCharacterMissions.js",
    title: t("Un toit pour deux", "Two on the roof"),
    premise: t("Deux silhouettes identiques traversent les toits.", "Two identical figures are crossing the rooftops."),
    request: t("Trouve-moi le vrai chapeau avant que les deux disparaissent.", "Find me the real hat before both of them disappear."),
    dialogue: t("Commence par le repère « Mallette du messager ». La vitrine permettra de vérifier ton intuition.", "Start at Leather briefcase. The exhibit will let you test your theory."),
    clue: t("Le scanner reçoit une image à l’envers.", "The scanner is picking up a reversed image."),
    site: field("recover", point(700, 790, "Filtre du scanner", "Scanner filter"),
      t("Récupérer « Filtre du scanner » au repère « Mallette du messager ».", "Collect the scanner filter at Leather briefcase."),
      t("Tu emportes « Filtre du scanner ». La pièce en vitrine reste sur place.", "You take the scanner filter. The exhibit stays in its case."), "reflector"),
    question: t("Quelle piste suivre pour « Un toit pour deux » ?", "Which lead should you follow for “Two on the roof”?"),
    paths: [
      route("skylight", t("Vérifier le reflet de la verrière", "Check the skylight reflection"),
        t("Le trajet passe par « Lucarne à pignon » et prend fin au repère « Verrière du versant ».", "The route passes Gabled dormer and ends at Five-pane skylight."),
        t("Une seule paire de chaussures a touché le zinc.", "Only one pair of shoes touched the roof."),
        point(765, 325, "Corde de traverse", "Coil of rope"),
        point(510, 550, "Lucarne à pignon", "Gabled dormer"),
        point(470, 1020, "Verrière du versant", "Five-pane skylight")),
      route("dish", t("Isoler le signal de la parabole", "Isolate the dish signal"),
        t("Le trajet passe par « Réserve des toits » et prend fin au repère « Parabole ».", "The route passes Rooftop water tank and ends at Satellite dish."),
        t("La doublure était une image retransmise.", "The double was a broadcast image."),
        point(820, 550, "Cheminées de zinc", "Zinc chimneys"),
        point(1300, 380, "Réserve des toits", "Rooftop water tank"),
        point(1150, 1030, "Parabole", "Satellite dish"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Filtre du scanner ».", "The case must stay intact. Use the scanner filter instead.")]
  });
}
