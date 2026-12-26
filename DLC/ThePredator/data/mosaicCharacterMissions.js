export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-predator", universe: "The Predator", lead: "exhibit", recall: [1, 2],
    heroId: "quinn_predator", name: "Quinn McKenna",
    itemId: "tp_predator_killer_mask", item: { name: t("Masque Predator Killer", "Predator Killer Mask") },
    source: "DLC/ThePredator/data/expandedUniverses.js#quinn_predator",
    sourceRefs: ["DLC/ThePredator/data/expandedUniverses.js#quinn_predator", "DLC/ThePredator/data/expandedUniverses.js#tp_predator_killer_mask", "src/game/mosaicPlaceProfiles.js#The Predator"],
    contentFile: "DLC/ThePredator/data/mosaicCharacterMissions.js",
    title: t("Charge inconnue", "Unknown load"),
    premise: t("La caisse résiste.", "The crate resists."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Caisse de levage ».", "Help me understand what is happening near Lifting crate."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Caisse de levage ».", "The display case holds a clue. Look for Lifting crate as well."),
    clue: t("Le masque vise la coque.", "The mask targets the hull."),
    site: field("recover", point(700, 790, "Sangle blindée", "Armoured sling"),
      t("Récupérer « Sangle blindée » au repère « Caisse de levage ».", "Collect the armoured sling at Lifting crate."),
      t("« Sangle blindée » · Objet en main. Transporte-le jusqu’au dernier repère.", "Armoured sling · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Charge inconnue » ?", "Which lead should you follow for “Unknown load”?"),
    paths: [
      route("hoist", t("Actionner le treuil", "Start the winch"),
        t("Itinéraire retenu. Rejoins « Stock du hangar », puis « Palan est » et termine au repère « Treuil ouest ».", "Route chosen. Go to Hangar stock, then East hoist and finish at West winch."),
        t("Le colis remonte.", "The package rises."),
        point(1450, 550, "Stock du hangar", "Hangar stock"),
        point(1300, 380, "Palan est", "East hoist"),
        point(505, 285, "Treuil ouest", "West winch")),
      route("hull", t("Arrimer la capsule", "Dock the capsule"),
        t("Itinéraire retenu. Rejoins « Extraction de la fosse », puis « Matériel de piste » et termine au repère « Coque de récupération ».", "Route chosen. Go to Pit extractor, then Runway equipment and finish at Salvaged hull."),
        t("Quinn stabilise la charge.", "Quinn steadies cargo."),
        point(410, 545, "Extraction de la fosse", "Pit extractor"),
        point(1280, 780, "Matériel de piste", "Runway equipment"),
        point(820, 550, "Coque de récupération", "Salvaged hull"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Sangle blindée » doit arriver à destination.", "The armoured sling must reach its destination.")]
  });
}
