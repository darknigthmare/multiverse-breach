export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-beat-banger-safe-rhythm-studio", universe: "Beat Banger — Safe Rhythm Studio", lead: "exhibit", recall: [1, 2],
    heroId: "beat_banger_safe_cathy", name: "Cathy",
    itemId: "beat_banger_safe_studio_headphones", item: { name: t("Casque de studio", "Studio Headphones") },
    source: "DLC/BeatBangerSafeRhythmStudio/data/canonRosterWavePartG.js#Cathy",
    sourceRefs: ["DLC/BeatBangerSafeRhythmStudio/data/canonRosterWavePartG.js#Cathy", "DLC/BeatBangerSafeRhythmStudio/data/canonRosterWavePartG.js#Studio Headphones", "src/game/mosaicPlaceProfiles.js#Beat Banger — Safe Rhythm Studio"],
    contentFile: "DLC/BeatBangerSafeRhythmStudio/data/mosaicCharacterMissions.js",
    title: t("Contretemps", "Offbeat"),
    premise: t("Le casque retarde.", "Headphones lag."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Métronome à masse ».", "Help me understand what is happening near Mechanical metronome."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Métronome à masse ».", "The display case holds a clue. Look for Mechanical metronome as well."),
    clue: t("Le clic tombe entre deux coups.", "Clicks fall between beats."),
    site: field("repair", point(490, 550, "Métronome", "Metronome"),
      t("Réparer « Métronome » au repère « Métronome à masse ».", "Repair the metronome at Mechanical metronome."),
      t("« Métronome » · Le mécanisme repart.", "Metronome · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Contretemps » ?", "Which lead should you follow for “Offbeat”?"),
    paths: [
      route("drums", t("Recaler la batterie", "Sync the drums"),
        t("Itinéraire retenu. Rejoins « Cabine de percussion », puis « Paire de baguettes » et termine au repère « Batterie de scène ».", "Route chosen. Go to Percussion booth, then Crossed drumsticks and finish at Stage drums."),
        t("Les coups coïncident.", "Beats align."),
        point(765, 325, "Cabine de percussion", "Percussion booth"),
        point(1480, 550, "Paire de baguettes", "Crossed drumsticks"),
        point(1300, 380, "Batterie de scène", "Stage drums")),
      route("vinyl", t("Décaler le disque", "Shift the record"),
        t("Itinéraire retenu. Rejoins « Rampe de trois spots », puis « Piano droit » et termine au repère « Disque sur console ».", "Route chosen. Go to Triple spotlight, then Upright piano and finish at Console record."),
        t("Le retard devient écho.", "Delay becomes echo."),
        point(700, 790, "Rampe de trois spots", "Triple spotlight"),
        point(470, 1020, "Piano droit", "Upright piano"),
        point(1150, 1030, "Disque sur console", "Console record"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Métronome à masse » reste fragile.", "The mechanism at Mechanical metronome is still fragile.")]
  });
}
