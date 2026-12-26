export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-marble-hornets", universe: "Marble Hornets", lead: "exhibit", recall: [1, 2],
    heroId: "mh_jay_merrick", name: "Jay Merrick",
    itemId: "mh_camcorder", item: { name: t("Caméscope MiniDV", "MiniDV Camcorder") },
    source: "DLC/MarbleHornets/data/canonRosterWavePartA.js#mh_jay_merrick",
    sourceRefs: ["DLC/MarbleHornets/data/canonRosterWavePartA.js#mh_jay_merrick", "DLC/MarbleHornets/data/canonRosterWavePartA.js#mh_camcorder", "src/game/mosaicPlaceProfiles.js#Marble Hornets"],
    contentFile: "DLC/MarbleHornets/data/mosaicCharacterMissions.js",
    title: t("Coupe à Rosswood", "Rosswood cut"),
    premise: t("Une silhouette gagne du terrain.", "A figure closes in."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Caméra de Rosswood ».", "Help me understand what is happening near Rosswood camera."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Caméra de Rosswood ».", "The display case holds a clue. Look for Rosswood camera as well."),
    clue: t("La cassette saute.", "The tape skips."),
    site: field("scan", point(990, 335, "Image déchirée", "Torn frame"),
      t("Examiner « Image déchirée » au repère « Caméra de Rosswood ».", "Inspect the torn frame at Rosswood camera."),
      t("« Image déchirée » · Le relevé confirme les deux pistes.", "Torn frame · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Coupe à Rosswood » ?", "Which lead should you follow for “Rosswood cut”?"),
    paths: [
      route("pack", t("Comparer les bandes", "Compare the tapes"),
        t("Itinéraire retenu. Rejoins « Sapin de la lisière », puis « Pin de la clairière » et termine au repère « Sac de tournage ».", "Route chosen. Go to Fir at the forest edge, then Pine in the clearing and finish at Film bag."),
        t("Jay découvre une coupure.", "Jay finds a cut."),
        point(1510, 305, "Sapin de la lisière", "Fir at the forest edge"),
        point(765, 325, "Pin de la clairière", "Pine in the clearing"),
        point(490, 550, "Sac de tournage", "Film bag")),
      route("shadow", t("Cadrer l’arbre", "Frame the tree"),
        t("Itinéraire retenu. Rejoins « Bosquet du sentier », puis « Affleurement de la crête » et termine au repère « Arbre dénudé ».", "Route chosen. Go to Trail grove, then Ridge outcrop and finish at Bare tree."),
        t("La silhouette grandit.", "The figure grows."),
        point(1300, 380, "Bosquet du sentier", "Trail grove"),
        point(1150, 1030, "Affleurement de la crête", "Ridge outcrop"),
        point(550, 1000, "Arbre dénudé", "Bare tree"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Image déchirée ».", "Go back and check “Torn frame”.")]
  });
}
