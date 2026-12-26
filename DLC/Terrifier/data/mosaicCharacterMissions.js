export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "fairground-reflection", universe: "Terrifier", lead: "field", recall: [2, 3],
    heroId: "sienna_terrifier", name: "Sienna Shaw",
    itemId: "terrifier_sword", item: { name: t("Épée de valkyrie", "Valkyrie sword") },
    source: "DLC/Terrifier/data/expandedUniverses.js#sienna_terrifier",
    sourceRefs: ["DLC/Terrifier/data/expandedUniverses.js#sienna_terrifier", "DLC/Terrifier/data/expandedUniverses.js#terrifier_sword", "src/game/mosaicPlaceProfiles.js#Terrifier"],
    contentFile: "DLC/Terrifier/data/mosaicCharacterMissions.js",
    title: t("Fausses sorties", "False exits"),
    premise: t("Chaque miroir annonce une sortie différente de la fête.", "Every mirror shows a different way out of the fair."),
    request: t("Ramène cet éclat au seul panneau qui lui correspond.", "Take this shard to the one panel it fits."),
    dialogue: t("Commence par le repère « Lampes des coulisses ». Il faudra comparer ton constat avec la vitrine.", "Start at Backstage lights. Check your findings against the exhibit."),
    clue: t("La garde de l’épée renvoie un fanion à l’envers.", "The sword guard reflects an upside-down pennant."),
    site: field("recover", point(700, 790, "Éclat de miroir", "Mirror shard"),
      t("Récupérer « Éclat de miroir » au repère « Lampes des coulisses ».", "Collect the mirror shard at Backstage lights."),
      t("Le bord de l’éclat porte une marque de peinture.", "A fleck of paint clings to the edge of the shard."), "reflector"),
    question: t("Quelle piste suivre pour « Fausses sorties » ?", "Which lead should you follow for “False exits”?"),
    paths: [
      route("mirrors", t("Comparer les glaces du palais", "Compare the funhouse mirrors"),
        t("Itinéraire retenu. Rejoins « Fourgon du manège », puis « Roue des reflets » et termine au repère « Palais des glaces ».", "Route chosen. Go to Carousel van, then Reflection wheel and finish at Hall of mirrors."),
        t("La dernière glace cachait un passage de service.", "The last mirror hid a service passage."),
        point(470, 1020, "Fourgon du manège", "Carousel van"),
        point(1300, 380, "Roue des reflets", "Reflection wheel"),
        point(820, 550, "Palais des glaces", "Hall of mirrors")),
      route("arch", t("Restaurer le panneau des fanions", "Restore the pennant sign"),
        t("Itinéraire retenu. Rejoins « Chariot à friandises », puis « Caisse de la fête » et termine au repère « Portique aux fanions ».", "Route chosen. Go to Sweet cart, then Fair ticket booth and finish at Pennant arch."),
        t("On lit enfin la vraie sortie depuis la place.", "The true exit is visible from the square again."),
        point(1480, 550, "Chariot à friandises", "Sweet cart"),
        point(490, 550, "Caisse de la fête", "Fair ticket booth"),
        point(1510, 305, "Portique aux fanions", "Pennant arch"))
    ],
    refused: [t("Casser les autres glaces", "Break the other mirrors"),
      t("Les éclats au sol bloqueraient les sorties.", "The broken glass would block the exits.")]
  });
}
