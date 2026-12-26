export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-eminem", universe: "Eminem", lead: "exhibit", recall: [1, 2],
    heroId: "eminem_avatar", name: "Slim Shady Avatar",
    itemId: "eminem_sigil", item: { name: t("Masque de hockey", "Hockey Mask") },
    source: "DLC/Eminem/data/expandedUniverses.js#eminem_avatar",
    sourceRefs: ["DLC/Eminem/data/expandedUniverses.js#eminem_avatar", "DLC/Eminem/data/loreItemOverrides.js#Masque de hockey", "src/game/mosaicPlaceProfiles.js#Eminem"],
    contentFile: "DLC/Eminem/data/mosaicCharacterMissions.js",
    title: t("Duel en cave", "Basement duel"),
    premise: t("Un concurrent reste muet.", "One contestant falls silent."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Micro de la cave ».", "Help me understand what is happening near Basement microphone."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Micro de la cave ».", "The display case holds a clue. Look for Basement microphone as well."),
    clue: t("Le masque étouffe sa voix.", "His mask muffles speech."),
    site: field("repair", point(820, 550, "Micro coupé", "Muted mic"),
      t("Réparer « Micro coupé » au repère « Micro de la cave ».", "Repair the muted mic at Basement microphone."),
      t("« Micro coupé » · Le mécanisme repart.", "Muted mic · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Duel en cave » ?", "Which lead should you follow for “Basement duel”?"),
    paths: [
      route("set", t("Passer aux rimes", "Trade rhymes"),
        t("Itinéraire retenu. Rejoins « Casier des disques », puis « Pilier des annonces » et termine au repère « Banquette des rimes ».", "Route chosen. Go to Record crates, then Poster pillar and finish at Rhyme booth."),
        t("La banquette répond.", "The bench answers."),
        point(620, 570, "Casier des disques", "Record crates"),
        point(505, 285, "Pilier des annonces", "Poster pillar"),
        point(550, 1000, "Banquette des rimes", "Rhyme booth")),
      route("amp", t("Brancher l’ampli", "Plug in the amp"),
        t("Itinéraire retenu. Rejoins « Colonne de chauffage », puis « Tabouret vide » et termine au repère « Ampli de la réserve ».", "Route chosen. Go to Heating pipes, then Empty stool and finish at Spare amplifier."),
        t("Le duel reprend.", "The duel resumes."),
        point(1300, 380, "Colonne de chauffage", "Heating pipes"),
        point(1100, 550, "Tabouret vide", "Empty stool"),
        point(1460, 790, "Ampli de la réserve", "Spare amplifier"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Micro de la cave » reste fragile.", "The mechanism at Basement microphone is still fragile.")]
  });
}
