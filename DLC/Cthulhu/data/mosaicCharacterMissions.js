export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-cthulhu", universe: "Cthulhu", lead: "exhibit", recall: [1, 2],
    heroId: "investigator_cthulhu", name: "Mythos Investigator",
    itemId: "cthulhu_sigil", item: { name: t("Idole de Cthulhu", "Idol of Cthulhu") },
    source: "DLC/Cthulhu/data/expandedUniverses.js#investigator_cthulhu",
    sourceRefs: ["DLC/Cthulhu/data/expandedUniverses.js#investigator_cthulhu", "DLC/Cthulhu/data/loreItemOverrides.js#Idole de Cthulhu", "src/game/mosaicPlaceProfiles.js#Cthulhu"],
    contentFile: "DLC/Cthulhu/data/mosaicCharacterMissions.js",
    title: t("Le quatrième angle", "The fourth angle"),
    premise: t("Un triangle projette quatre ombres.", "A triangle casts four shadows."),
    request: t("Mesure la cité.", "Measure the city."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Seuil des trois angles ».", "The display case holds a clue. Look for Threshold of three angles as well."),
    clue: t("Le socle penche.", "The base tilts."),
    site: field("scan", point(620, 570, "Équerre marine", "Marine square"),
      t("Examiner « Équerre marine » au repère « Seuil des trois angles ».", "Inspect the marine square at Threshold of three angles."),
      t("La verticale change à marée haute.", "Vertical shifts at high tide.")),
    question: t("Quelle piste suivre pour « Le quatrième angle » ?", "Which lead should you follow for “The fourth angle”?"),
    paths: [
      route("lintel", t("Marcher au plafond", "Walk the ceiling"),
        t("Itinéraire retenu. Rejoins « Croc du seuil », puis « Lame de la côte » et termine au repère « Linteau oblique ».", "Route chosen. Go to Threshold fang, then Coastal blade and finish at Slanted lintel."),
        t("La quatrième ombre est la nôtre.", "The fourth shadow is ours."),
        point(410, 545, "Croc du seuil", "Threshold fang"),
        point(1510, 305, "Lame de la côte", "Coastal blade"),
        point(1300, 380, "Linteau oblique", "Slanted lintel")),
      route("rune", t("Relever la côte", "Chart the coast"),
        t("Itinéraire retenu. Rejoins « Quille de la cité », puis « Dents de la marée » et termine au repère « Borne de la rive droite ».", "Route chosen. Go to City keel, then Tide teeth and finish at Right bank post."),
        t("Le rivage passe au-dessus de nous.", "The shore passes overhead."),
        point(990, 335, "Quille de la cité", "City keel"),
        point(550, 1000, "Dents de la marée", "Tide teeth"),
        point(510, 760, "Borne de la rive droite", "Right bank post"))
    ],
    refused: [t("Redresser l’idole", "Straighten the idol"),
      t("La ville basculerait.", "The city would tip.")]
  });
}
