export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-godzilla-the-animated-series", universe: "Godzilla The Animated Series", lead: "commission", recall: [3, 1],
    heroId: "nick_tatopoulos_tas", name: "Nick Tatopoulos",
    itemId: "godzilla_tas_sigil", item: { name: t("Communicateur H.E.A.T.", "H.E.A.T. communicator") },
    source: "DLC/GodzillaTheAnimatedSeries/data/expandedUniverses.js#nick_tatopoulos_tas",
    sourceRefs: ["DLC/GodzillaTheAnimatedSeries/data/expandedUniverses.js#nick_tatopoulos_tas", "DLC/GodzillaTheAnimatedSeries/data/loreItemOverrides.js#Communicateur H.E.A.T.", "src/game/mosaicPlaceProfiles.js#Godzilla The Animated Series"],
    contentFile: "DLC/GodzillaTheAnimatedSeries/data/mosaicCharacterMissions.js",
    title: t("Écho de baie", "Bay echo"),
    premise: t("Deux géants sur le sonar.", "Two giants on sonar."),
    request: t("Confirme le second contact.", "Verify the second contact."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Grande parabole du quai ».", "Use the exhibit to pick a lead first. Then head for Dock dish."),
    clue: t("Même cri décalé.", "Same cry with a delay."),
    site: field("repair", point(1300, 380, "Récepteur côtier", "Coastal receiver"),
      t("Réparer « Récepteur côtier » au repère « Grande parabole du quai ».", "Repair the coastal receiver at Dock dish."),
      t("Le retard varie avec la marée.", "The delay follows the tide.")),
    question: t("Quelle piste suivre pour « Écho de baie » ?", "Which lead should you follow for “Bay echo”?"),
    paths: [
      route("sonar", t("Trianguler le cri", "Triangulate the call"),
        t("Itinéraire retenu. Rejoins « Grue de levage au portique orange », puis « Cabine du pilote » et termine au repère « Antenne du ponton sud ».", "Route chosen. Go to Orange gantry crane, then Pilot booth and finish at South pier aerial."),
        t("Un seul animal sous le ponton.", "One animal beneath the pier."),
        point(490, 550, "Grue de levage au portique orange", "Orange gantry crane"),
        point(550, 1000, "Cabine du pilote", "Pilot booth"),
        point(1150, 1030, "Antenne du ponton sud", "South pier aerial")),
      route("lab", t("Filtrer le retour", "Filter the echo"),
        t("Itinéraire retenu. Rejoins « Conteneurs de matériel océanographique », puis « Cabestan » et termine au repère « Laboratoire sur pilotis ».", "Route chosen. Go to Oceanography crates, then Capstan and finish at Stilt laboratory."),
        t("La coque amplifie son appel.", "The hull amplifies its call."),
        point(1420, 790, "Conteneurs de matériel océanographique", "Oceanography crates"),
        point(820, 790, "Cabestan", "Capstan"),
        point(1510, 305, "Laboratoire sur pilotis", "Stilt laboratory"))
    ],
    refused: [t("Sonner l’alerte", "Sound the alarm"),
      t("La baie paniquerait.", "The bay would panic.")]
  });
}
