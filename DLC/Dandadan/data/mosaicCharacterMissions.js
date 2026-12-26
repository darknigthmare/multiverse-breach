export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-dandadan", universe: "Dandadan", lead: "commission", recall: [3, 1],
    heroId: "momo_ayase", name: "Momo Ayase",
    itemId: "dandadan_sigil", item: { name: t("Maneki-neko Turbo Granny", "Turbo Granny lucky cat") },
    source: "DLC/Dandadan/data/expandedUniverses.js#momo_ayase",
    sourceRefs: ["DLC/Dandadan/data/expandedUniverses.js#momo_ayase", "DLC/Dandadan/data/loreItemOverrides.js#Maneki-neko Turbo Granny", "src/game/mosaicPlaceProfiles.js#Dandadan"],
    contentFile: "DLC/Dandadan/data/mosaicCharacterMissions.js",
    title: t("Cent à l’heure", "Flat out"),
    premise: t("Une voix double les vélos.", "A voice overtakes bicycles."),
    request: t("Chronomètre sa course.", "Time its run."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Lanterne du chemin sacré ».", "Use the exhibit to pick a lead first. Then head for Lantern on the sacred path."),
    clue: t("La patte bat la mesure.", "The paw keeps time."),
    site: field("beacon", point(1480, 790, "Ruban votif", "Votive ribbon"),
      t("Poser « Ruban votif » au repère « Lanterne du chemin sacré ».", "Place the votive ribbon at Lantern on the sacred path."),
      t("Le ruban claque avant le départ.", "The ribbon snaps before the start.")),
    question: t("Quelle piste suivre pour « Cent à l’heure » ?", "Which lead should you follow for “Flat out”?"),
    paths: [
      route("portal", t("Attendre au tunnel", "Wait at the tunnel"),
        t("Itinéraire retenu. Rejoins « Cèdres de montagne », puis « Porche du sanctuaire » et termine au repère « Bouche de Shono ».", "Route chosen. Go to Mountain cedars, then Shrine gate and finish at Shono tunnel entrance."),
        t("La voix court à reculons.", "The voice runs backwards."),
        point(1120, 550, "Cèdres de montagne", "Mountain cedars"),
        point(1510, 305, "Porche du sanctuaire", "Shrine gate"),
        point(820, 550, "Bouche de Shono", "Shono tunnel entrance")),
      route("drums", t("Battre le rappel", "Beat the drum"),
        t("Itinéraire retenu. Rejoins « Balisage du virage », puis « Oratoire de la famille Ayase » et termine au repère « Tambour votif ».", "Route chosen. Go to Bend markers, then Ayase family shrine and finish at Votive drum."),
        t("Le dernier coup rattrape le premier.", "The last beat catches the first."),
        point(1150, 1030, "Balisage du virage", "Bend markers"),
        point(505, 285, "Oratoire de la famille Ayase", "Ayase family shrine"),
        point(490, 580, "Tambour votif", "Votive drum"))
    ],
    refused: [t("La défier seul", "Race her alone"),
      t("Elle adore ça.", "She loves that.")]
  });
}
