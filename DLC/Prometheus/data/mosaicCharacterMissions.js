export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-prometheus", universe: "Prometheus", lead: "field", recall: [2, 3],
    heroId: "shaw_prometheus", name: "Elizabeth Shaw",
    itemId: "prometheus_map_orb", item: { name: t("Orbe cartographique des Ingénieurs", "Engineer Map Orb") },
    source: "DLC/Prometheus/data/expandedUniverses.js#shaw_prometheus",
    sourceRefs: ["DLC/Prometheus/data/expandedUniverses.js#shaw_prometheus", "DLC/Prometheus/data/expandedUniverses.js#prometheus_map_orb", "src/game/mosaicPlaceProfiles.js#Prometheus"],
    contentFile: "DLC/Prometheus/data/mosaicCharacterMissions.js",
    title: t("Carte du dôme", "Dome map"),
    premise: t("La carte omet une salle.", "Map skips a chamber."),
    request: t("Vérifie la piste « Sonde rouge » et reviens me raconter ce que tu as vu.", "Check the “Red probe” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Sonde de terrain ». Il faudra comparer ton constat avec la vitrine.", "Start at Field probe. Check your findings against the exhibit."),
    clue: t("L’orbe projette des urnes.", "The orb projects urns."),
    site: field("recover", point(1480, 790, "Sonde rouge", "Red probe"),
      t("Récupérer « Sonde rouge » au repère « Sonde de terrain ».", "Collect the red probe at Field probe."),
      t("« Sonde rouge » · Objet en main. Transporte-le jusqu’au dernier repère.", "Red probe · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Carte du dôme » ?", "Which lead should you follow for “Dome map”?"),
    paths: [
      route("idol", t("Contourner le monolithe", "Skirt the monolith"),
        t("Itinéraire retenu. Rejoins « Réserve du puits », puis « Rangée du déversoir » et termine au repère « Monolithe du dôme ».", "Route chosen. Go to Well store, then Spillway row and finish at Monolith under the dome."),
        t("Un seuil caché.", "A hidden threshold."),
        point(1120, 550, "Réserve du puits", "Well store"),
        point(510, 550, "Rangée du déversoir", "Spillway row"),
        point(820, 550, "Monolithe du dôme", "Monolith under the dome")),
      route("eggs", t("Compter les urnes", "Count the urns"),
        t("Itinéraire retenu. Rejoins « Montant du déversoir », puis « Alcôve respiratoire » et termine au repère « Urnes du chenal ».", "Route chosen. Go to Spillway post, then Breathing alcove and finish at Channel urns."),
        t("Shaw corrige le plan.", "Shaw corrects the map."),
        point(1480, 550, "Montant du déversoir", "Spillway post"),
        point(1510, 305, "Alcôve respiratoire", "Breathing alcove"),
        point(700, 790, "Urnes du chenal", "Channel urns"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Sonde rouge » doit arriver à destination.", "The red probe must reach its destination.")]
  });
}
