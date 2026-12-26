export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-cloverfield", universe: "Cloverfield", lead: "field", recall: [2, 3],
    heroId: "rob_cloverfield", name: "Rob Hawkins",
    itemId: "cloverfield_sigil", item: { name: t("Caméscope de Hud", "Hud’s camcorder") },
    source: "DLC/Cloverfield/data/expandedUniverses.js#rob_cloverfield",
    sourceRefs: ["DLC/Cloverfield/data/expandedUniverses.js#rob_cloverfield", "DLC/Cloverfield/data/loreItemOverrides.js#Camescope de Hud", "src/game/mosaicPlaceProfiles.js#Cloverfield"],
    contentFile: "DLC/Cloverfield/data/mosaicCharacterMissions.js",
    title: t("Image par image", "Frame by frame"),
    premise: t("Le pont tremble hors champ.", "The bridge shakes off camera."),
    request: t("Repère les piétons.", "Spot the pedestrians."),
    dialogue: t("Commence par le repère « Lampadaire double de la bande médiane ». Il faudra comparer ton constat avec la vitrine.", "Start at Twin streetlight. Check your findings against the exhibit."),
    clue: t("Des ombres passent.", "Shadows pass."),
    site: field("beacon", point(1080, 1040, "Flash de détresse", "Distress strobe"),
      t("Poser « Flash de détresse » au repère « Lampadaire double de la bande médiane ».", "Place the distress strobe at Twin streetlight."),
      t("Trois silhouettes répondent.", "Three figures signal back.")),
    question: t("Quelle piste suivre pour « Image par image » ?", "Which lead should you follow for “Frame by frame”?"),
    paths: [
      route("arches", t("Guider en hauteur", "Guide from above"),
        t("Itinéraire retenu. Rejoins « Berline grenat abandonnée », puis « Fourgon gris à caisse de tôle nervurée » et termine au repère « Pylône de pont en maçonnerie ocre ».", "Route chosen. Go to Abandoned red sedan, then Grey panel van and finish at Stone bridge tower."),
        t("La foule suit les éclats.", "The crowd follows flashes."),
        point(550, 1000, "Berline grenat abandonnée", "Abandoned red sedan"),
        point(510, 550, "Fourgon gris à caisse de tôle nervurée", "Grey panel van"),
        point(820, 550, "Pylône de pont en maçonnerie ocre", "Stone bridge tower")),
      route("taxi", t("Allumer les phares", "Turn on headlights"),
        t("Itinéraire retenu. Rejoins « Gravats à l’entrée de la passerelle », puis « Camion rouge brun immobilisé en amont » et termine au repère « Taxi jaune de la chaussée nord ».", "Route chosen. Go to Footbridge debris, then Stranded lorry and finish at Yellow taxi."),
        t("Les familles gagnent la rive.", "Families reach shore."),
        point(1420, 790, "Gravats à l’entrée de la passerelle", "Footbridge debris"),
        point(1510, 305, "Camion rouge brun immobilisé en amont", "Stranded lorry"),
        point(1300, 380, "Taxi jaune de la chaussée nord", "Yellow taxi"))
    ],
    refused: [t("Filmer encore", "Keep filming"),
      t("Le tablier cède.", "The deck is collapsing.")]
  });
}
