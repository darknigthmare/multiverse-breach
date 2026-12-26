export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-mirrors-edge", universe: "Mirror's Edge", lead: "exhibit", recall: [1, 2],
    heroId: "mirrors_edge_faith_connors_gant_rouge", name: "Faith Connors",
    itemId: "mirrors_edge_runner_bag", item: { name: t("Sac de messagère", "Runner Bag") },
    source: "DLC/MirrorsEdge/data/canonRosterWavePartJ.js#Faith Connors - gant rouge",
    sourceRefs: ["DLC/MirrorsEdge/data/canonRosterWavePartJ.js#Faith Connors - gant rouge", "DLC/MirrorsEdge/data/canonRosterWavePartJ.js#Runner Bag", "src/game/mosaicPlaceProfiles.js#Mirror's Edge"],
    contentFile: "DLC/MirrorsEdge/data/mosaicCharacterMissions.js",
    title: t("Ligne rouge", "Red line"),
    premise: t("Le raccourci disparaît.", "The shortcut vanishes."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Piliers du raccourci ».", "Help me understand what is happening near Shortcut pillars."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Piliers du raccourci ».", "The display case holds a clue. Look for Shortcut pillars as well."),
    clue: t("Une sangle rouge.", "A red strap."),
    site: field("beacon", point(765, 325, "Marque de course", "Runner mark"),
      t("Poser « Marque de course » au repère « Piliers du raccourci ».", "Place the runner mark at Shortcut pillars."),
      t("« Marque de course » · Le signal est visible depuis les deux chemins.", "Runner mark · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Ligne rouge » ?", "Which lead should you follow for “Red line”?"),
    paths: [
      route("hoist", t("Longer la grue", "Skirt the crane"),
        t("Itinéraire retenu. Rejoins « Tour de bureaux », puis « Échappements de la tour » et termine au repère « Grue de chantier ».", "Route chosen. Go to Office tower, then Tower exhausts and finish at Site crane."),
        t("Faith retrouve le vide.", "Faith clears the gap."),
        point(1300, 380, "Tour de bureaux", "Office tower"),
        point(1100, 550, "Échappements de la tour", "Tower exhausts"),
        point(505, 285, "Grue de chantier", "Site crane")),
      route("heli", t("Traverser le hangar", "Cross the hangar"),
        t("Itinéraire retenu. Rejoins « Flèche de verre », puis « Coffre technique » et termine au repère « Hangar de l’héliport ».", "Route chosen. Go to Glass spire, then Equipment chest and finish at Helipad hangar."),
        t("Le paquet arrive.", "The bag arrives."),
        point(820, 550, "Flèche de verre", "Glass spire"),
        point(1480, 790, "Coffre technique", "Equipment chest"),
        point(1150, 1030, "Hangar de l’héliport", "Helipad hangar"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Piliers du raccourci ».", "Witnesses need to see the signal from Shortcut pillars.")]
  });
}
