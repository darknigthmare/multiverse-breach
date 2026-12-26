export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-amazing-patate-show", universe: "The Amazing Patate Show", lead: "field", recall: [2, 3],
    heroId: "amazing_patate_show_la_petite_patate", name: "La Petite Patate",
    itemId: "amazing_patate_show_mini_guitar", item: { name: t("Mini-guitare", "Mini Guitar") },
    source: "DLC/TheAmazingPatateShow/data/canonRosterWavePartL.js#La Petite Patate",
    sourceRefs: ["DLC/TheAmazingPatateShow/data/canonRosterWavePartL.js#La Petite Patate", "DLC/TheAmazingPatateShow/data/canonRosterWavePartL.js#Mini Guitar", "src/game/mosaicPlaceProfiles.js#The Amazing Patate Show"],
    contentFile: "DLC/TheAmazingPatateShow/data/mosaicCharacterMissions.js",
    title: t("Patate cadrée", "Framed potato"),
    premise: t("Le studio avale la vedette.", "The studio swallows its star."),
    request: t("Vérifie la piste « Image blanche » et reviens me raconter ce que tu as vu.", "Check the “White frame” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Moniteur de prise ». Il faudra comparer ton constat avec la vitrine.", "Start at Recording monitor. Check your findings against the exhibit."),
    clue: t("Une corde dépasse.", "A string sticks out."),
    site: field("scan", point(1510, 305, "Image blanche", "White frame"),
      t("Examiner « Image blanche » au repère « Moniteur de prise ».", "Inspect the white frame at Recording monitor."),
      t("« Image blanche » · Le relevé confirme les deux pistes.", "White frame · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Patate cadrée » ?", "Which lead should you follow for “Framed potato”?"),
    paths: [
      route("hat", t("Ajouter le chapeau", "Add the hat"),
        t("Itinéraire retenu. Rejoins « Plante en carton », puis « Projecteurs du studio » et termine au repère « Chapeau de répétition ».", "Route chosen. Go to Cardboard plant, then Studio lights and finish at Rehearsal hat."),
        t("La vedette réapparaît.", "Star reappears."),
        point(1420, 790, "Plante en carton", "Cardboard plant"),
        point(410, 545, "Projecteurs du studio", "Studio lights"),
        point(550, 1000, "Chapeau de répétition", "Rehearsal hat")),
      route("camera", t("Zoomer sur scène", "Zoom in"),
        t("Itinéraire retenu. Rejoins « Viseur de contrôle », puis « Panneau de fond blanc » et termine au repère « Caméra du plateau blanc ».", "Route chosen. Go to Preview screen, then White backdrop and finish at White set camera."),
        t("Gros plan réussi.", "Close-up ready."),
        point(1150, 1030, "Viseur de contrôle", "Preview screen"),
        point(1300, 380, "Panneau de fond blanc", "White backdrop"),
        point(765, 325, "Caméra du plateau blanc", "White set camera"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Image blanche ».", "Go back and check “White frame”.")]
  });
}
