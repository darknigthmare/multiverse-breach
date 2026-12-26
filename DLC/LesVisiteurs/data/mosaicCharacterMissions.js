export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-les-visiteurs", universe: "Les Visiteurs", lead: "exhibit", recall: [1, 2],
    heroId: "godefroy_visiteurs", name: "Godefroy de Montmirail",
    itemId: "les_visiteurs_sigil", item: { name: t("Fiole de potion temporelle", "Time potion vial") },
    source: "DLC/LesVisiteurs/data/expandedUniverses.js#godefroy_visiteurs",
    sourceRefs: ["DLC/LesVisiteurs/data/expandedUniverses.js#godefroy_visiteurs", "DLC/LesVisiteurs/data/loreItemOverrides.js#Fiole de potion temporelle", "src/game/mosaicPlaceProfiles.js#Les Visiteurs"],
    contentFile: "DLC/LesVisiteurs/data/mosaicCharacterMissions.js",
    title: t("Hier à vêpres", "Yesterday at vespers"),
    premise: t("Le puits sonne comme un téléphone.", "The well rings like a telephone."),
    request: t("Retrouve mon siècle.", "Find my century."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Puits de la cour ».", "The display case holds a clue. Look for Courtyard well as well."),
    clue: t("Un chiffre clignote.", "A digit flashes."),
    site: field("recover", point(700, 790, "Torche du puits", "Well torch"),
      t("Récupérer « Torche du puits » au repère « Puits de la cour ».", "Collect the well torch at Courtyard well."),
      t("Le seau remonte un annuaire.", "The bucket brings up a phone book."), "lamp"),
    question: t("Quelle piste suivre pour « Hier à vêpres » ?", "Which lead should you follow for “Yesterday at vespers”?"),
    paths: [
      route("portcullis", t("Convoquer la cour", "Summon the court"),
        t("Itinéraire retenu. Rejoins « Maison du sénéchal », puis « Logis à colombages » et termine au repère « Grande salle ».", "Route chosen. Go to Steward’s house, then Timbered house and finish at Great hall."),
        t("Vêpres sonnent à nouveau.", "Vespers ring again."),
        point(1150, 1030, "Maison du sénéchal", "Steward’s house"),
        point(505, 285, "Logis à colombages", "Timbered house"),
        point(820, 550, "Grande salle", "Great hall")),
      route("van", t("Rappeler l’intrus", "Call the stranger back"),
        t("Itinéraire retenu. Rejoins « Meule », puis « Courtine » et termine au repère « Intrus de la cour ».", "Route chosen. Go to Millstone, then Curtain wall and finish at Courtyard intruder."),
        t("Il nous raccroche au Moyen Âge.", "He hangs us up in the Middle Ages."),
        point(520, 580, "Meule", "Millstone"),
        point(1510, 305, "Courtine", "Curtain wall"),
        point(1480, 790, "Intrus de la cour", "Courtyard intruder"))
    ],
    refused: [t("Boire le fond", "Drink the dregs"),
      t("Sans les œufs ?", "Without the eggs?")]
  });
}
