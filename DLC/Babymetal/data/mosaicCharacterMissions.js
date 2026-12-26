export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-babymetal", universe: "Babymetal", lead: "exhibit", recall: [1, 2],
    heroId: "babymetal_unit", name: "Babymetal Unit",
    itemId: "babymetal_sigil", item: { name: t("Masque de renard", "Fox Mask") },
    source: "DLC/Babymetal/data/expandedUniverses.js#babymetal_unit",
    sourceRefs: ["DLC/Babymetal/data/expandedUniverses.js#babymetal_unit", "DLC/Babymetal/data/loreItemOverrides.js#Masque de renard", "src/game/mosaicPlaceProfiles.js#Babymetal"],
    contentFile: "DLC/Babymetal/data/mosaicCharacterMissions.js",
    title: t("Renard solaire", "Solar fox"),
    premise: t("Le masque perd sa lueur.", "The mask dims."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Fragment de comète ».", "Help me understand what is happening near Comet shard."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Fragment de comète ».", "The display case holds a clue. Look for Comet shard as well."),
    clue: t("La comète bat en rythme.", "The comet pulses in time."),
    site: field("recover", point(550, 1000, "Braise astrale", "Star ember"),
      t("Récupérer « Braise astrale » au repère « Fragment de comète ».", "Collect the star ember at Comet shard."),
      t("« Braise astrale » · Objet en main. Transporte-le jusqu’au dernier repère.", "Star ember · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Renard solaire » ?", "Which lead should you follow for “Solar fox”?"),
    paths: [
      route("fox", t("Illuminer la porte", "Light the gate"),
        t("Itinéraire retenu. Rejoins « Batterie de poursuites », puis « Foyer de l’arène » et termine au repère « Porte du renard ».", "Route chosen. Go to Spotlight array, then Arena brazier and finish at Fox gate."),
        t("Le renard passe.", "The fox crosses."),
        point(1480, 550, "Batterie de poursuites", "Spotlight array"),
        point(1510, 305, "Foyer de l’arène", "Arena brazier"),
        point(820, 550, "Porte du renard", "Fox gate")),
      route("drum", t("Battre le rappel", "Beat the drum"),
        t("Itinéraire retenu. Rejoins « Ascenseur de la fosse », puis « Aiguille du couchant » et termine au repère « Tambour du zénith ».", "Route chosen. Go to Pit elevator, then Sunset spire and finish at Zenith drum."),
        t("La fosse s’embrase.", "The pit glows."),
        point(1080, 1040, "Ascenseur de la fosse", "Pit elevator"),
        point(765, 325, "Aiguille du couchant", "Sunset spire"),
        point(410, 545, "Tambour du zénith", "Zenith drum"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Braise astrale » doit arriver à destination.", "The star ember must reach its destination.")]
  });
}
