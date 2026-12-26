export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-texas-chain-saw-massacre", universe: "The Texas Chain Saw Massacre", lead: "exhibit", recall: [1, 2],
    heroId: "texas_chain_saw_sally_hardesty", name: "Sally Hardesty",
    itemId: "texas_chain_saw_flash_camera", item: { name: t("Appareil photo à flash", "Flash Camera") },
    source: "DLC/TheTexasChainSawMassacre/data/canonRosterWavePartM.js#Sally Hardesty",
    sourceRefs: ["DLC/TheTexasChainSawMassacre/data/canonRosterWavePartM.js#Sally Hardesty", "DLC/TheTexasChainSawMassacre/data/canonRosterWavePartM.js#Flash Camera", "src/game/mosaicPlaceProfiles.js#The Texas Chain Saw Massacre"],
    contentFile: "DLC/TheTexasChainSawMassacre/data/mosaicCharacterMissions.js",
    title: t("Flash rural", "Rural flash"),
    premise: t("La route disparaît.", "The road vanishes."),
    request: t("Aide-moi à retrouver la nationale avant la nuit.", "Help me find the main road before nightfall."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Éolienne de la ferme ».", "The display case holds a clue. Look for Farm windmill as well."),
    clue: t("Un reflet métallique.", "A metallic glint."),
    site: field("recover", point(765, 325, "Ampoule du flash", "Flash bulb"),
      t("Récupérer « Ampoule du flash » au repère « Éolienne de la ferme ».", "Collect the flash bulb at Farm windmill."),
      t("« Ampoule du flash » · Objet en main. Transporte-le jusqu’au dernier repère.", "Flash bulb · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Flash rural » ?", "Which lead should you follow for “Rural flash”?"),
    paths: [
      route("tank", t("Éclairer les cuves", "Light the tanks"),
        t("Itinéraire retenu. Rejoins « Figuier de Barbarie », puis « Herbes de la barrière » et termine au repère « Cuves de la route ».", "Route chosen. Go to Prickly pear, then Gate grass and finish at Roadside tanks."),
        t("Sally reconnaît la route.", "Sally recognises the road."),
        point(550, 1000, "Figuier de Barbarie", "Prickly pear"),
        point(1300, 380, "Herbes de la barrière", "Gate grass"),
        point(1150, 1030, "Cuves de la route", "Roadside tanks")),
      route("cactus", t("Signaler la station", "Signal the station"),
        t("Itinéraire retenu. Rejoins « Balles des pâtures », puis « Ferme de la nationale » et termine au repère « Cactus de la station ».", "Route chosen. Go to Pasture bales, then Highway farmhouse and finish at Station cactus."),
        t("Une voiture ralentit.", "A car slows."),
        point(1480, 790, "Balles des pâtures", "Pasture bales"),
        point(990, 335, "Ferme de la nationale", "Highway farmhouse"),
        point(490, 550, "Cactus de la station", "Station cactus"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Ampoule du flash » doit arriver à destination.", "The flash bulb must reach its destination.")]
  });
}
