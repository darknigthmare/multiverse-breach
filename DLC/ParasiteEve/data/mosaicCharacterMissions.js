export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-parasite-eve", universe: "Parasite Eve", lead: "exhibit", recall: [1, 2],
    heroId: "aya_brea", name: "Aya Brea",
    itemId: "club_2_tonfa", item: { name: t("Tonfa Club 2", "Club 2 baton") },
    source: "DLC/ParasiteEve/data/expandedUniverses.js#aya_brea",
    sourceRefs: ["DLC/ParasiteEve/data/expandedUniverses.js#aya_brea", "DLC/ParasiteEve/data/expandedUniverses.js#club_2_tonfa", "src/game/mosaicPlaceProfiles.js#Parasite Eve"],
    contentFile: "DLC/ParasiteEve/data/mosaicCharacterMissions.js",
    title: t("Fièvre de scène", "Stage fever"),
    premise: t("Le piano chauffe sans pianiste.", "The piano heats without a pianist."),
    request: t("Localise la source.", "Trace the source."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Piano à queue ».", "The display case holds a clue. Look for Grand piano as well."),
    clue: t("La poignée est tiède.", "The handle feels warm."),
    site: field("scan", point(720, 750, "Touche brûlante", "Hot piano key"),
      t("Examiner « Touche brûlante » au repère « Piano à queue ».", "Inspect the hot piano key at Grand piano."),
      t("La fièvre suit une note.", "Heat follows one note.")),
    question: t("Quelle piste suivre pour « Fièvre de scène » ?", "Which lead should you follow for “Stage fever”?"),
    paths: [
      route("curtain", t("Fermer le rideau", "Close the curtain"),
        t("Itinéraire retenu. Rejoins « Loge de gauche », puis « Parterre ouest » et termine au repère « Scène du Carnegie Hall ».", "Route chosen. Go to Left box, then West stalls and finish at Carnegie Hall stage."),
        t("La chaleur reste sur scène.", "Heat stays onstage."),
        point(490, 550, "Loge de gauche", "Left box"),
        point(470, 1020, "Parterre ouest", "West stalls"),
        point(820, 550, "Scène du Carnegie Hall", "Carnegie Hall stage")),
      route("orch", t("Accorder les cordes", "Tune the strings"),
        t("Itinéraire retenu. Rejoins « Loge de droite », puis « Rangée latérale » et termine au repère « Orchestre ».", "Route chosen. Go to Right box, then Side row and finish at Orchestra."),
        t("La vibration décroît.", "The vibration subsides."),
        point(1300, 380, "Loge de droite", "Right box"),
        point(1480, 790, "Rangée latérale", "Side row"),
        point(1080, 1040, "Orchestre", "Orchestra"))
    ],
    refused: [t("Jouer la note", "Play the note"),
      t("Le vernis fume déjà.", "The varnish already smokes.")]
  });
}
