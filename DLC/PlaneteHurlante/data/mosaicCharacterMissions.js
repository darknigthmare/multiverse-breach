export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-planete-hurlante", universe: "Planete Hurlante", lead: "commission", recall: [3, 1],
    heroId: "hendricksson_screamers", name: "Commander Joseph A. “Joe” Hendricksson",
    itemId: "planete_hurlante_tab_tracker", item: { name: t("Détecteur TAB de Screamers", "TAB Screamer Tracker") },
    source: "DLC/PlaneteHurlante/data/expandedUniverses.js#hendricksson_screamers",
    sourceRefs: ["DLC/PlaneteHurlante/data/expandedUniverses.js#hendricksson_screamers", "DLC/PlaneteHurlante/data/canonRosterWavePartC.js#Détecteur TAB de Screamers", "src/game/mosaicPlaceProfiles.js#Planete Hurlante"],
    contentFile: "DLC/PlaneteHurlante/data/mosaicCharacterMissions.js",
    title: t("Cri sous neige", "Cry beneath snow"),
    premise: t("La neige hurle.", "Snow screams."),
    request: t("On hésite entre « Parabole ouest » et « Parabole est ». Retrouve la bonne piste.", "We have two leads, West dish and East dish. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Capsule de surveillance ».", "Use the exhibit to pick a lead first. Then head for Surveillance pod."),
    clue: t("Le TAB oscille.", "The TAB oscillates."),
    site: field("recover", point(490, 580, "Détecteur enfoui", "Buried detector"),
      t("Récupérer « Détecteur enfoui » au repère « Capsule de surveillance ».", "Collect the buried detector at Surveillance pod."),
      t("« Détecteur enfoui » · Objet en main. Transporte-le jusqu’au dernier repère.", "Buried detector · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Cri sous neige » ?", "Which lead should you follow for “Cry beneath snow”?"),
    paths: [
      route("dish", t("Écouter l’ouest", "Monitor the west"),
        t("Itinéraire retenu. Rejoins « Réserve du secteur sud », puis « Abri des sentinelles » et termine au repère « Parabole ouest ».", "Route chosen. Go to South stores, then Sentry bunker and finish at West dish."),
        t("Le signal descend.", "The signal descends."),
        point(1110, 790, "Réserve du secteur sud", "South stores"),
        point(820, 550, "Abri des sentinelles", "Sentry bunker"),
        point(505, 285, "Parabole ouest", "West dish")),
      route("radar", t("Pointer vers l’est", "Point to the east"),
        t("Itinéraire retenu. Rejoins « Entrepôt de veille », puis « Chasse-neige » et termine au repère « Parabole est ».", "Route chosen. Go to Watch store, then Snowplow and finish at East dish."),
        t("Un leurre émerge.", "A decoy emerges."),
        point(1420, 550, "Entrepôt de veille", "Watch store"),
        point(1510, 305, "Chasse-neige", "Snowplow"),
        point(1300, 380, "Parabole est", "East dish"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Détecteur enfoui » doit arriver à destination.", "The buried detector must reach its destination.")]
  });
}
