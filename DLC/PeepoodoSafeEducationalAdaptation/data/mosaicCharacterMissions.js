export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-peepoodo-safe-educational-adaptation", universe: "Peepoodo — Safe Educational Adaptation", lead: "exhibit", recall: [1, 2],
    heroId: "peepoodo_safe_peepoodo_safe_mascot", name: "Peepoodo",
    itemId: "peepoodo_safe_emotion_cards", item: { name: t("Cartes des émotions", "Emotion Cards") },
    source: "DLC/PeepoodoSafeEducationalAdaptation/data/canonRosterWavePartL.js#Peepoodo — Safe Mascot",
    sourceRefs: ["DLC/PeepoodoSafeEducationalAdaptation/data/canonRosterWavePartL.js#Peepoodo — Safe Mascot", "DLC/PeepoodoSafeEducationalAdaptation/data/canonRosterWavePartL.js#Emotion Cards", "src/game/mosaicPlaceProfiles.js#Peepoodo — Safe Educational Adaptation"],
    contentFile: "DLC/PeepoodoSafeEducationalAdaptation/data/mosaicCharacterMissions.js",
    title: t("Couleur du jour", "Today’s colour"),
    premise: t("Une humeur manque.", "One mood is missing."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Tableau des humeurs ».", "Help me understand what is happening near Mood board."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Tableau des humeurs ».", "The display case holds a clue. Look for Mood board as well."),
    clue: t("Une carte sourit.", "A card smiles."),
    site: field("beacon", point(820, 550, "Fanion joyeux", "Happy flag"),
      t("Poser « Fanion joyeux » au repère « Tableau des humeurs ».", "Place the happy flag at Mood board."),
      t("« Fanion joyeux » · Le signal est visible depuis les deux chemins.", "Happy flag · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Couleur du jour » ?", "Which lead should you follow for “Today’s colour”?"),
    paths: [
      route("easel", t("Peindre la joie", "Paint a joyful face"),
        t("Itinéraire retenu. Rejoins « Jardinière fleurie », puis « Carnet ouvert » et termine au repère « Chevalet de classe ».", "Route chosen. Go to Flower box, then Open notebook and finish at Class easel."),
        t("La classe sourit.", "The class smiles."),
        point(410, 545, "Jardinière fleurie", "Flower box"),
        point(1120, 550, "Carnet ouvert", "Open notebook"),
        point(470, 1020, "Chevalet de classe", "Class easel")),
      route("drum", t("Battre doucement", "Tap gently"),
        t("Itinéraire retenu. Rejoins « Tabourets hauts », puis « Roue de loterie » et termine au repère « Tambour à cordes ».", "Route chosen. Go to Tall stools, then Lottery wheel and finish at Rope drum."),
        t("Le calme revient.", "Calm returns."),
        point(1510, 305, "Tabourets hauts", "Tall stools"),
        point(1150, 1030, "Roue de loterie", "Lottery wheel"),
        point(1450, 790, "Tambour à cordes", "Rope drum"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Tableau des humeurs ».", "Witnesses need to see the signal from Mood board.")]
  });
}
