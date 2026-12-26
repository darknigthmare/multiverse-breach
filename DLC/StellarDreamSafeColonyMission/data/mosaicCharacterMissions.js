export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-stellar-dream-safe-colony-mission", universe: "Stellar Dream — Safe Colony Mission", lead: "exhibit", recall: [1, 2],
    heroId: "stellar_dream_safe_captain", name: "Colony Captain",
    itemId: "stellar_dream_safe_survey_scanner", item: { name: t("Scanner de relevé planétaire", "Planetary Survey Scanner") },
    source: "DLC/StellarDreamSafeColonyMission/data/canonRosterWavePartG.js#Colony Captain",
    sourceRefs: ["DLC/StellarDreamSafeColonyMission/data/canonRosterWavePartG.js#Colony Captain", "DLC/StellarDreamSafeColonyMission/data/canonRosterWavePartG.js#Planetary Survey Scanner", "src/game/mosaicPlaceProfiles.js#Stellar Dream — Safe Colony Mission"],
    contentFile: "DLC/StellarDreamSafeColonyMission/data/mosaicCharacterMissions.js",
    title: t("Planète jumelle", "Twin planet"),
    premise: t("La planète se dédouble.", "The planet doubles."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Console des relevés ».", "Help me understand what is happening near Survey console."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Console des relevés ».", "The display case holds a clue. Look for Survey console as well."),
    clue: t("Deux océans identiques.", "Twin oceans."),
    site: field("recover", point(1300, 380, "Sonde orbitale", "Orbital probe"),
      t("Récupérer « Sonde orbitale » au repère « Console des relevés ».", "Collect the orbital probe at Survey console."),
      t("« Sonde orbitale » · Objet en main. Transporte-le jusqu’au dernier repère.", "Orbital probe · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Planète jumelle » ?", "Which lead should you follow for “Twin planet”?"),
    paths: [
      route("lens", t("Ajuster la lunette", "Adjust the telescope"),
        t("Itinéraire retenu. Rejoins « Réservoir de bord », puis « Antenne du pont » et termine au repère « Télescope des crêtes ».", "Route chosen. Go to Ship tank, then Bridge antenna and finish at Ridge telescope."),
        t("Une lune apparaît.", "A moon appears."),
        point(1480, 550, "Réservoir de bord", "Ship tank"),
        point(410, 545, "Antenne du pont", "Bridge antenna"),
        point(1150, 1030, "Télescope des crêtes", "Ridge telescope")),
      route("planet", t("Comparer les horizons", "Compare horizons"),
        t("Itinéraire retenu. Rejoins « Vanne du pont », puis « Balise de navigation » et termine au repère « Baie de la planète bleue ».", "Route chosen. Go to Bridge valve, then Navigation beacon and finish at Blue planet viewport."),
        t("Le reflet disparaît.", "The reflection vanishes."),
        point(1420, 790, "Vanne du pont", "Bridge valve"),
        point(550, 1000, "Balise de navigation", "Navigation beacon"),
        point(820, 550, "Baie de la planète bleue", "Blue planet viewport"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Sonde orbitale » doit arriver à destination.", "The orbital probe must reach its destination.")]
  });
}
