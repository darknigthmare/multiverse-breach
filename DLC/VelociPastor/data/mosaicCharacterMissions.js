export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-veloci-pastor", universe: "VelociPastor", lead: "exhibit", recall: [1, 2],
    heroId: "doug_velocipastor", name: "Doug Jones Pastor",
    itemId: "vp_claw_rosary", item: { name: t("Rosaire à griffes", "Clawed Rosary") },
    source: "DLC/VelociPastor/data/expandedUniverses.js#doug_velocipastor",
    sourceRefs: ["DLC/VelociPastor/data/expandedUniverses.js#doug_velocipastor", "DLC/VelociPastor/data/expandedUniverses.js#vp_claw_rosary", "src/game/mosaicPlaceProfiles.js#VelociPastor"],
    contentFile: "DLC/VelociPastor/data/mosaicCharacterMissions.js",
    title: t("Griffe sacrée", "Sacred claw"),
    premise: t("Les lanternes fuient Doug.", "Lanterns flee Doug."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Porche de Chinatown ».", "Help me understand what is happening near Chinatown gateway."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Porche de Chinatown ».", "The display case holds a clue. Look for Chinatown gateway as well."),
    clue: t("Le rosaire accroche.", "The rosary catches."),
    site: field("recover", point(490, 550, "Lanterne lacérée", "Torn lantern"),
      t("Récupérer « Lanterne lacérée » au repère « Porche de Chinatown ».", "Collect the torn lantern at Chinatown gateway."),
      t("« Lanterne lacérée » · Objet en main. Transporte-le jusqu’au dernier repère.", "Torn lantern · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Griffe sacrée » ?", "Which lead should you follow for “Sacred claw”?"),
    paths: [
      route("booth", t("Rendre la lanterne", "Return the lantern"),
        t("Itinéraire retenu. Rejoins « Jardinière de la paroisse », puis « Paroisse aux lanternes » et termine au repère « Échoppe des lanternes ».", "Route chosen. Go to Parish flowers, then Lantern parish and finish at Lantern shop."),
        t("Le marchand pardonne.", "The merchant forgives."),
        point(550, 1000, "Jardinière de la paroisse", "Parish flowers"),
        point(820, 550, "Paroisse aux lanternes", "Lantern parish"),
        point(1480, 550, "Échoppe des lanternes", "Lantern shop")),
      route("candles", t("Veiller aux bougies", "Keep a vigil"),
        t("Itinéraire retenu. Rejoins « Maison de la sacristie », puis « Caisses du marché » et termine au repère « Bougies de la sacristie ».", "Route chosen. Go to Sacristy house, then Market crates and finish at Sacristy candles."),
        t("Les griffes rentrent.", "Claws retract."),
        point(1300, 380, "Maison de la sacristie", "Sacristy house"),
        point(1420, 790, "Caisses du marché", "Market crates"),
        point(1150, 1030, "Bougies de la sacristie", "Sacristy candles"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Lanterne lacérée » doit arriver à destination.", "The torn lantern must reach its destination.")]
  });
}
