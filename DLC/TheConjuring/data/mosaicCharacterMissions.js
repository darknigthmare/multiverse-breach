export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-conjuring", universe: "The Conjuring", lead: "field", recall: [2, 3],
    heroId: "lorraine_warren", name: "Lorraine Warren",
    itemId: "the_conjuring_music_box", item: { name: t("Boîte à musique Perron", "Perron music box") },
    source: "DLC/TheConjuring/data/expandedUniverses.js#lorraine_warren",
    sourceRefs: ["DLC/TheConjuring/data/expandedUniverses.js#lorraine_warren", "DLC/TheConjuring/data/expandedUniverses.js#Boite a musique Perron", "src/game/mosaicPlaceProfiles.js#The Conjuring"],
    contentFile: "DLC/TheConjuring/data/mosaicCharacterMissions.js",
    title: t("Trois coups sourds", "Three dull knocks"),
    premise: t("La cave répond à la radio.", "The cellar answers the radio."),
    request: t("Localise les coups.", "Trace the knocks."),
    dialogue: t("Commence par le repère « Escalier de cave ». Il faudra comparer ton constat avec la vitrine.", "Start at Cellar steps. Check your findings against the exhibit."),
    clue: t("Le ressort tressaute.", "The spring jumps."),
    site: field("recover", point(980, 790, "Lampe témoin", "Test lamp"),
      t("Récupérer « Lampe témoin » au repère « Escalier de cave ».", "Collect the test lamp at Cellar steps."),
      t("La lumière bat trois fois.", "Light pulses three times."), "lamp"),
    question: t("Quelle piste suivre pour « Trois coups sourds » ?", "Which lead should you follow for “Three dull knocks”?"),
    paths: [
      route("radio", t("Écouter les parasites", "Listen to static"),
        t("Itinéraire retenu. Rejoins « Aile étroite de la maison », puis « Remise du pré » et termine au repère « Radio d’enquête ».", "Route chosen. Go to Narrow wing, then Meadow shed and finish at Investigation radio."),
        t("Une voix nomme la cave.", "A voice names the cellar."),
        point(1300, 380, "Aile étroite de la maison", "Narrow wing"),
        point(1480, 550, "Remise du pré", "Meadow shed"),
        point(1150, 1030, "Radio d’enquête", "Investigation radio")),
      route("apple", t("Guetter les branches", "Watch the branches"),
        t("Itinéraire retenu. Rejoins « Ferme des Perron », puis « Réserve de bois » et termine au repère « Pommier du pré ».", "Route chosen. Go to Perron farmhouse, then Woodpile and finish at Meadow apple tree."),
        t("Le vent tombe, les coups persistent.", "Wind drops but knocks continue."),
        point(990, 335, "Ferme des Perron", "Perron farmhouse"),
        point(410, 545, "Réserve de bois", "Woodpile"),
        point(700, 790, "Pommier du pré", "Meadow apple tree"))
    ],
    refused: [t("Répondre trois fois", "Answer three times"),
      t("Ce serait une invitation.", "That would be an invitation.")]
  });
}
