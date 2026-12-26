export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-joker-new52", universe: "Joker New 52", lead: "exhibit", recall: [1, 2],
    heroId: "joker_n52", name: "Joker New 52",
    itemId: "joker_face_mask", item: { name: t("Visage rattaché du Joker - Death of the Family", "Joker’s reattached face") },
    source: "DLC/JokerNew52/data/expandedUniverses.js#joker_n52",
    sourceRefs: ["DLC/JokerNew52/data/expandedUniverses.js#joker_n52", "DLC/JokerNew52/data/expandedUniverses.js#joker_face_mask", "src/game/mosaicPlaceProfiles.js#Joker New 52"],
    contentFile: "DLC/JokerNew52/data/mosaicCharacterMissions.js",
    title: t("Sourire de parade", "Parade smile"),
    premise: t("Mon sourire ouvre le cortège.", "My smile leads the parade."),
    request: t("Découvre qui le porte.", "Find out who wears it."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Rampe de trois spots ».", "The display case holds a clue. Look for Triple spotlight as well."),
    clue: t("Une agrafe manque.", "One staple is missing."),
    site: field("recover", point(1150, 1030, "Masque chromé", "Chrome mask"),
      t("Récupérer « Masque chromé » au repère « Rampe de trois spots ».", "Collect the chrome mask at Triple spotlight."),
      t("Du carton derrière le chrome.", "Cardboard behind the chrome."), "reflector"),
    question: t("Quelle piste suivre pour « Sourire de parade » ?", "Which lead should you follow for “Parade smile”?"),
    paths: [
      route("parade", t("Dévoiler la doublure", "Unmask the double"),
        t("Itinéraire retenu. Rejoins « Charpente métallique », puis « Barrage rayé » et termine au repère « Char à grelots ».", "Route chosen. Go to Steel frame, then Striped barricade and finish at Jingle float."),
        t("Un pantin salue Gotham.", "A puppet waves at Gotham."),
        point(470, 1020, "Charpente métallique", "Steel frame"),
        point(765, 325, "Barrage rayé", "Striped barricade"),
        point(490, 550, "Char à grelots", "Jingle float")),
      route("beacon", t("Éclairer les coulisses", "Light backstage"),
        t("Itinéraire retenu. Rejoins « Escalier à sept marches », puis « Fourgon de service » et termine au repère « Girophares ».", "Route chosen. Go to Seven steps, then Service van and finish at Warning lights."),
        t("Le machiniste rit enfin.", "The operator finally laughs."),
        point(700, 790, "Escalier à sept marches", "Seven steps"),
        point(1510, 305, "Fourgon de service", "Service van"),
        point(1300, 380, "Girophares", "Warning lights"))
    ],
    refused: [t("Arrêter le défilé", "Stop the parade"),
      t("Avant la chute ?", "Before the punchline?")]
  });
}
