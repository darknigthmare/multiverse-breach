export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-evil-dead", universe: "Evil Dead", lead: "exhibit", recall: [1, 2],
    heroId: "ash_williams", name: "Ash Williams",
    itemId: "evil_dead_boomstick", item: { name: t("Boomstick d’Ash", "Ash’s boomstick") },
    source: "DLC/EvilDead/data/expandedUniverses.js#ash_williams",
    sourceRefs: ["DLC/EvilDead/data/expandedUniverses.js#ash_williams", "DLC/EvilDead/data/expandedUniverses.js#evil_dead_boomstick", "src/game/mosaicPlaceProfiles.js#Evil Dead"],
    contentFile: "DLC/EvilDead/data/mosaicCharacterMissions.js",
    title: t("Face B", "Side B"),
    premise: t("La cave récite la bande à l’envers.", "The cellar recites the tape backwards."),
    request: t("Fais taire le sous-sol.", "Silence the basement."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Trappe de la cave ».", "The display case holds a clue. Look for Cellar hatch as well."),
    clue: t("La crosse vibre en rythme.", "The stock vibrates in time."),
    site: field("secure", point(1100, 550, "Verrou de cave", "Cellar bolt"),
      t("Sécuriser « Verrou de cave » au repère « Trappe de la cave ».", "Secure the cellar bolt at Cellar hatch."),
      t("Le verrou sert de haut-parleur.", "The bolt acts as a speaker.")),
    question: t("Quelle piste suivre pour « Face B » ?", "Which lead should you follow for “Side B”?"),
    paths: [
      route("deck", t("Lever le bras", "Lift the tonearm"),
        t("Itinéraire retenu. Rejoins « Touret de la clairière », puis « Orme de la trappe » et termine au repère « Platine sur caisse ».", "Route chosen. Go to Clearing spool, then Hatch elm and finish at Crate turntable."),
        t("La voix saute un mot vital.", "The voice skips a vital word."),
        point(505, 285, "Touret de la clairière", "Clearing spool"),
        point(1300, 380, "Orme de la trappe", "Hatch elm"),
        point(1510, 305, "Platine sur caisse", "Crate turntable")),
      route("reel", t("Éjecter la bande", "Eject the tape"),
        t("Itinéraire retenu. Rejoins « Chalet des Knowby », puis « Remise du talus » et termine au repère « Magnétophone du sentier ».", "Route chosen. Go to Knowby cabin, then Hillside shed and finish at Trail recorder."),
        t("Silence. Enfin.", "Silence. Finally."),
        point(765, 325, "Chalet des Knowby", "Knowby cabin"),
        point(550, 1000, "Remise du talus", "Hillside shed"),
        point(1150, 1030, "Magnétophone du sentier", "Trail recorder"))
    ],
    refused: [t("Répéter la formule", "Repeat the chant"),
      t("Une possession suffit.", "One possession is enough.")]
  });
}
