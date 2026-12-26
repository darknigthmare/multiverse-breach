export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-ladybaby", universe: "Ladybaby", lead: "commission", recall: [3, 1],
    heroId: "ladybaby_unit", name: "Ladybaby Unit",
    itemId: "ladybaby_sigil", item: { name: t("Microphone métal", "Metal Microphone") },
    source: "DLC/Ladybaby/data/expandedUniverses.js#ladybaby_unit",
    sourceRefs: ["DLC/Ladybaby/data/expandedUniverses.js#ladybaby_unit", "DLC/Ladybaby/data/loreItemOverrides.js#Microphone metal", "src/game/mosaicPlaceProfiles.js#Ladybaby"],
    contentFile: "DLC/Ladybaby/data/mosaicCharacterMissions.js",
    title: t("Riz amplifié", "Amplified rice"),
    premise: t("La pâte couvre le micro.", "Paste coats the mic."),
    request: t("On hésite entre « Chaudron de pâte sucrée » et « Boîtes de dégustation ». Retrouve la bonne piste.", "We have two leads, Sweet bean cauldron and Tasting boxes. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Mortier à riz ».", "Use the exhibit to pick a lead first. Then head for Rice mortar."),
    clue: t("Le riz vibre.", "Rice vibrates."),
    site: field("recover", point(550, 1000, "Pilon tournant", "Spinning pestle"),
      t("Récupérer « Pilon tournant » au repère « Mortier à riz ».", "Collect the spinning pestle at Rice mortar."),
      t("« Pilon tournant » · Objet en main. Transporte-le jusqu’au dernier repère.", "Spinning pestle · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Riz amplifié » ?", "Which lead should you follow for “Amplified rice”?"),
    paths: [
      route("pot", t("Battre la pâte", "Beat the paste"),
        t("Itinéraire retenu. Rejoins « Cerisier du marché », puis « Sacs de haricots » et termine au repère « Chaudron de pâte sucrée ».", "Route chosen. Go to Market cherry tree, then Bean sacks and finish at Sweet bean cauldron."),
        t("Le chaudron résonne.", "The pot rings."),
        point(1150, 1030, "Cerisier du marché", "Market cherry tree"),
        point(505, 285, "Sacs de haricots", "Bean sacks"),
        point(610, 570, "Chaudron de pâte sucrée", "Sweet bean cauldron")),
      route("box", t("Distribuer les douceurs", "Share treats"),
        t("Itinéraire retenu. Rejoins « Brochettes du marché », puis « Boutique des emballages » et termine au repère « Boîtes de dégustation ».", "Route chosen. Go to Dumpling skewers, then Wrapping shop and finish at Tasting boxes."),
        t("Le marché applaudit.", "The market applauds."),
        point(1480, 550, "Brochettes du marché", "Dumpling skewers"),
        point(1300, 380, "Boutique des emballages", "Wrapping shop"),
        point(1450, 790, "Boîtes de dégustation", "Tasting boxes"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Pilon tournant » doit arriver à destination.", "The spinning pestle must reach its destination.")]
  });
}
