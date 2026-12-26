export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "desert-sun", universe: "Evolution", lead: "field", recall: [2, 3],
    heroId: "ira_kane", name: "Ira Kane",
    itemId: "evo_selenium_shampoo", item: { name: t("Shampooing au sélénium", "Selenium shampoo") },
    source: "DLC/Evolution/data/expandedUniverses.js#ira_kane",
    sourceRefs: ["DLC/Evolution/data/expandedUniverses.js#ira_kane", "DLC/Evolution/data/expandedUniverses.js#evo_selenium_shampoo", "src/game/mosaicPlaceProfiles.js#Evolution"],
    contentFile: "DLC/Evolution/data/mosaicCharacterMissions.js",
    title: t("La seconde ombre", "The second shadow"),
    premise: t("Une ombre remonte la paroi contre le soleil.", "A shadow climbs the rock against the sun."),
    request: t("Marque le niveau de la dernière secousse avant de redescendre.", "Mark the last tremor line before we head down."),
    dialogue: t("Commence par le repère « Balise des fouilles ». Il faudra comparer ton constat avec la vitrine.", "Start at Survey beacon. Check your findings against the exhibit."),
    clue: t("La poussière sur le bouchon dessine deux croissants.", "Dust on the cap forms two crescents."),
    site: field("beacon", point(1480, 790, "Témoin de profondeur", "Depth marker"),
      t("Poser « Témoin de profondeur » au repère « Balise des fouilles ».", "Place the depth marker at Survey beacon."),
      t("Le témoin sépare deux ombres superposées.", "The marker separates two overlapping shadows.")),
    question: t("Quelle piste suivre pour « La seconde ombre » ?", "Which lead should you follow for “The second shadow”?"),
    paths: [
      route("meteor", t("Suivre la faille du météore", "Follow the meteor crack"),
        t("Itinéraire retenu. Rejoins « Tente du camp », puis « Échafaudage des fouilles » et termine au repère « Météorite fendue ».", "Route chosen. Go to Field tent, then Excavation scaffold and finish at Split meteorite."),
        t("Le soleil passe par la fente. Le camp peut rester.", "Sunlight cuts through the crack. The camp can stay."),
        point(470, 1020, "Tente du camp", "Field tent"),
        point(1120, 550, "Échafaudage des fouilles", "Excavation scaffold"),
        point(820, 550, "Météorite fendue", "Split meteorite")),
      route("geode", t("Chercher le reflet dans la géode", "Trace the reflection to the geode"),
        t("Itinéraire retenu. Rejoins « Aiguilles violettes », puis « Creux irisé » et termine au repère « Géode ouverte ».", "Route chosen. Go to Violet needles, then Iridescent hollow and finish at Open geode."),
        t("Les facettes dédoublent nos lampes. Je vais les déplacer.", "Those facets double our lights. I’ll move them."),
        point(490, 550, "Aiguilles violettes", "Violet needles"),
        point(1510, 305, "Creux irisé", "Iridescent hollow"),
        point(505, 285, "Géode ouverte", "Open geode"))
    ],
    refused: [t("Retirer le repère", "Pull up the marker"),
      t("Sans ce point fixe, nos deux ombres vont se confondre.", "Without a fixed point our two shadows will merge.")]
  });
}
