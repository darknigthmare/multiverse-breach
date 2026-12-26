export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-one-punch-man", universe: "One Punch Man", lead: "field", recall: [2, 3],
    heroId: "saitama_opm", name: "Saitama",
    itemId: "saitama_glove", item: { name: t("Gant de héros de Saitama", "Saitamas Hero Glove") },
    source: "DLC/OnePunchMan/data/requestedUniverseWave.js#saitama_opm",
    sourceRefs: ["DLC/OnePunchMan/data/requestedUniverseWave.js#saitama_opm", "DLC/OnePunchMan/data/requestedUniverseWave.js#saitama_glove", "src/game/mosaicPlaceProfiles.js#One Punch Man"],
    contentFile: "DLC/OnePunchMan/data/mosaicCharacterMissions.js",
    title: t("Danger en retard", "Late danger"),
    premise: t("L’alerte arrive après le coup.", "Alarm comes after impact."),
    request: t("Vérifie la piste « Balise jaune » et reviens me raconter ce que tu as vu.", "Check the “Yellow beacon” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Balise d’alerte ». Il faudra comparer ton constat avec la vitrine.", "Start at Warning beacon. Check your findings against the exhibit."),
    clue: t("Le gant fume.", "The glove smokes."),
    site: field("beacon", point(1480, 550, "Balise jaune", "Yellow beacon"),
      t("Poser « Balise jaune » au repère « Balise d’alerte ».", "Place the yellow beacon at Warning beacon."),
      t("« Balise jaune » · Le signal est visible depuis les deux chemins.", "Yellow beacon · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Danger en retard » ?", "Which lead should you follow for “Late danger”?"),
    paths: [
      route("bars", t("Fermer le chantier", "Close the site"),
        t("Itinéraire retenu. Rejoins « Monte-charge du rempart », puis « Tour de bureaux » et termine au repère « Interdiction de chantier ».", "Route chosen. Go to Rampart lift, then Office tower and finish at Site warning."),
        t("La poussière retombe.", "Dust settles."),
        point(1380, 660, "Monte-charge du rempart", "Rampart lift"),
        point(505, 285, "Tour de bureaux", "Office tower"),
        point(490, 580, "Interdiction de chantier", "Site warning")),
      route("hospital", t("Guider les secours", "Guide the medics"),
        t("Itinéraire retenu. Rejoins « Alignement du parc », puis « Tour de l’Association » et termine au repère « Hôpital de quartier ».", "Route chosen. Go to Park trees, then Hero Association tower and finish at Local hospital."),
        t("Aucun blessé.", "No injuries."),
        point(1450, 790, "Alignement du parc", "Park trees"),
        point(765, 325, "Tour de l’Association", "Hero Association tower"),
        point(1100, 550, "Hôpital de quartier", "Local hospital"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Balise d’alerte ».", "Witnesses need to see the signal from Warning beacon.")]
  });
}
