export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-croc", universe: "Croc", lead: "commission", recall: [3, 1],
    heroId: "croc_hero", name: "Croc",
    itemId: "crystal_heart", item: { name: t("Cœur de cristal", "Crystal heart") },
    source: "DLC/Croc/data/expandedUniverses.js#croc_hero",
    sourceRefs: ["DLC/Croc/data/expandedUniverses.js#croc_hero", "DLC/Croc/data/expandedUniverses.js#crystal_heart", "src/game/mosaicPlaceProfiles.js#Croc"],
    contentFile: "DLC/Croc/data/mosaicCharacterMissions.js",
    title: t("Pommes à flot", "Floating apples"),
    premise: t("Le goûter dérive.", "Our snack floats away."),
    request: t("Sauve les pommes.", "Save the apples."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Moulin de la rive ».", "Use the exhibit to pick a lead first. Then head for River mill."),
    clue: t("Des pépins brillent.", "Pips sparkle."),
    site: field("repair", point(505, 285, "Roue à aubes", "Waterwheel"),
      t("Réparer « Roue à aubes » au repère « Moulin de la rive ».", "Repair the waterwheel at River mill."),
      t("La roue brasse le jus.", "The wheel churns juice.")),
    question: t("Quelle piste suivre pour « Pommes à flot » ?", "Which lead should you follow for “Floating apples”?"),
    paths: [
      route("apple", t("Secouer les branches", "Shake the branches"),
        t("Itinéraire retenu. Rejoins « Château sur la chaussée », puis « Débarcadère du verger » et termine au repère « Pommier du quai ».", "Route chosen. Go to Castle on the causeway, then Orchard landing and finish at Dock apple tree."),
        t("Une seconde récolte !", "A second harvest!"),
        point(820, 550, "Château sur la chaussée", "Castle on the causeway"),
        point(1150, 1030, "Débarcadère du verger", "Orchard landing"),
        point(550, 1000, "Pommier du quai", "Dock apple tree")),
      route("eaves", t("Presser le reste", "Press the rest"),
        t("Itinéraire retenu. Rejoins « Tour de guet solitaire », puis « Haie du chemin bas » et termine au repère « Maison du verger ».", "Route chosen. Go to Watchtower, then Hedge by the lower path and finish at Orchard house."),
        t("Du jus pour tous !", "Juice for everyone!"),
        point(1120, 550, "Tour de guet solitaire", "Watchtower"),
        point(1480, 790, "Haie du chemin bas", "Hedge by the lower path"),
        point(1420, 550, "Maison du verger", "Orchard house"))
    ],
    refused: [t("Tout manger", "Eat everything"),
      t("Et les Gobbos ?", "What about the Gobbos?")]
  });
}
