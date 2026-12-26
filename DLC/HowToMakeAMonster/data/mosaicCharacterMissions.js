export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "capture-lag", universe: "How to Make a Monster", lead: "field", recall: [2, 3],
    heroId: "sol_howmonster", name: "Sol",
    itemId: "htmam_ai_disc", item: { name: t("Disque IA de Sol", "Sol’s AI disc") },
    source: "DLC/HowToMakeAMonster/data/expandedUniverses.js#sol_howmonster",
    sourceRefs: ["DLC/HowToMakeAMonster/data/expandedUniverses.js#sol_howmonster", "DLC/HowToMakeAMonster/data/expandedUniverses.js#htmam_ai_disc", "src/game/mosaicPlaceProfiles.js#How to Make a Monster"],
    contentFile: "DLC/HowToMakeAMonster/data/mosaicCharacterMissions.js",
    title: t("Une image en avance", "One frame early"),
    premise: t("La capture dessine un geste avant le signal.", "The capture shows a gesture before its cue."),
    request: t("Mesure le décalage sur le clap. Je dois isoler la prise fautive.", "Measure the slate delay. I need to isolate the bad take."),
    dialogue: t("Commence par le repère « Clap de prise ». Il faudra comparer ton constat avec la vitrine.", "Start at Clapperboard. Check your findings against the exhibit."),
    clue: t("Le disque conserve deux numéros pour la même prise.", "The disc lists two numbers for one take."),
    site: field("scan", point(1080, 1040, "Clap de référence", "Reference slate"),
      t("Examiner « Clap de référence » au repère « Clap de prise ».", "Inspect the reference slate at Clapperboard."),
      t("Le clap précède le son d’une seule image.", "The slate leads the sound by one frame.")),
    question: t("Quelle piste suivre pour « Une image en avance » ?", "Which lead should you follow for “One frame early”?"),
    paths: [
      route("lens", t("Recaler la capture de face", "Resync the front take"),
        t("Itinéraire retenu. Rejoins « Caméra de gauche », puis « Bras de prise de vue » et termine au repère « Caméra de capture ».", "Route chosen. Go to Left camera, then Camera crane and finish at Motion capture camera."),
        t("Les mains suivent enfin le mouvement réel.", "The hands finally follow the actual movement."),
        point(560, 580, "Caméra de gauche", "Left camera"),
        point(410, 545, "Bras de prise de vue", "Camera crane"),
        point(820, 550, "Caméra de capture", "Motion capture camera")),
      route("wall", t("Comparer les retours du moniteur", "Compare monitor feeds"),
        t("Itinéraire retenu. Rejoins « Caméra de droite », puis « Caméra arrière » et termine au repère « Mur de contrôle ».", "Route chosen. Go to Right camera, then Rear camera and finish at Monitor wall."),
        t("Un retour arrière était rejoué à l’envers.", "The rear feed was playing backwards."),
        point(1120, 550, "Caméra de droite", "Right camera"),
        point(550, 1000, "Caméra arrière", "Rear camera"),
        point(1510, 305, "Mur de contrôle", "Monitor wall"))
    ],
    refused: [t("Écraser la prise témoin", "Overwrite the reference take"),
      t("Garde une prise intacte pour comparer le mouvement.", "Keep one intact take to compare the motion.")]
  });
}
