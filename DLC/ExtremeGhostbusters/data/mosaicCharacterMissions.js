export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-extreme-ghostbusters", universe: "Extreme Ghostbusters", lead: "exhibit", recall: [1, 2],
    heroId: "extreme_ghostbusters_kylie_griffin", name: "Kylie Griffin",
    itemId: "extreme_ghostbusters_proton_pistol", item: { name: t("Pistolet à protons de Kylie", "Kylie’s Proton Pistol") },
    source: "DLC/ExtremeGhostbusters/data/canonRosterWavePartF.js#Kylie Griffin",
    sourceRefs: ["DLC/ExtremeGhostbusters/data/canonRosterWavePartF.js#Kylie Griffin", "DLC/ExtremeGhostbusters/data/canonRosterWavePartF.js#Pistolet à protons de Kylie", "src/game/mosaicPlaceProfiles.js#Extreme Ghostbusters"],
    contentFile: "DLC/ExtremeGhostbusters/data/mosaicCharacterMissions.js",
    title: t("Retour spectral", "Ghost return"),
    premise: t("Un spectre rentre avec nous.", "A ghost follows us."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Coffret de retour ».", "Help me understand what is happening near Return case."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Coffret de retour ».", "The display case holds a clue. Look for Return case as well."),
    clue: t("Le canon givre.", "The barrel frosts."),
    site: field("secure", point(1480, 790, "Piège vibrant", "Shaking trap"),
      t("Sécuriser « Piège vibrant » au repère « Coffret de retour ».", "Secure the shaking trap at Return case."),
      t("« Piège vibrant » · La voie est sûre. Les deux itinéraires sont praticables.", "Shaking trap · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Retour spectral » ?", "Which lead should you follow for “Ghost return”?"),
    paths: [
      route("probes", t("Tester les sondes", "Test the probes"),
        t("Itinéraire retenu. Rejoins « Tour de séchage », puis « Remise de secours » et termine au repère « Banc de sondes ».", "Route chosen. Go to Drying tower, then Rescue shed and finish at Probe bench."),
        t("Un fantôme enregistré.", "One ghost logged."),
        point(765, 325, "Tour de séchage", "Drying tower"),
        point(510, 550, "Remise de secours", "Rescue shed"),
        point(550, 1000, "Banc de sondes", "Probe bench")),
      route("van", t("Fouiller le fourgon", "Search the van"),
        t("Itinéraire retenu. Rejoins « Fûts de la remise », puis « Façade de la caserne » et termine au repère « Fourgon d’intervention ».", "Route chosen. Go to Shed drums, then Firehouse facade and finish at Response van."),
        t("Le siège flotte.", "A seat floats."),
        point(1150, 1030, "Fûts de la remise", "Shed drums"),
        point(820, 550, "Façade de la caserne", "Firehouse facade"),
        point(1480, 550, "Fourgon d’intervention", "Response van"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Coffret de retour » doit rester sûr.", "The route past Return case must stay safe.")]
  });
}
