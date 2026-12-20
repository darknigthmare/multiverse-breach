// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "dreaming-beat", universe: "Rayman", lead: "exhibit", recall: [3, 1],
    heroId: "rayman_globox", name: "Globox",
    itemId: "rayman_purple_lum", item: { name: t("Lum violet", "Purple Lum") },
    source: "DLC/Rayman/data/canonRosterWavePartE.js#rayman_globox",
    sourceRefs: ["DLC/Rayman/data/canonRosterWavePartE.js#rayman_globox", "DLC/Rayman/data/canonRosterWavePartE.js#rayman_purple_lum",
      "src/game/mosaicPlaceProfiles.js#Rayman"],
    contentFile: "DLC/Rayman/data/mosaicCharacterMissions.js",
    title: t("Le refrain des feuilles", "The leaf refrain"),
    premise: t("Les feuilles roses étouffent la dernière note de la forêt.", "Pink leaves smother the forest’s final note."),
    request: t("Retrouve la mesure avant que tout s’endorme.", "Find the beat before everything falls asleep."),
    dialogue: t("Quand je bats des mains, les fleurs répondent toujours une note trop tôt.", "When I clap the flowers always come in one note early."),
    clue: t("Le Lum violet se balance encore une fois après le silence.", "The Purple Lum swings once more after the music stops."),
    site: field("beacon", point(820, 550, "Bourgeon sonore", "Singing bud"),
      t("Donner le départ au bourgeon.", "Cue the singing bud."),
      t("Les pétales attendent un quatrième temps.", "The petals are waiting for a fourth beat.")),
    question: t("Qui doit jouer la note manquante ?", "Who should play the missing note?"),
    paths: [
      route("brass", t("Renvoyer le rythme vers la trompette.", "Send the rhythm to the trumpet."),
        t("Une note grave soulève les feuilles collées au pavillon.", "A low note lifts the leaves stuck to the bell."),
        t("J’ai senti la note jusque dans mes pieds !", "I felt that note all the way down to my toes!"),
        point(720, 750, "Cosse", "Seedpod"),
        point(410, 545, "Cloche", "Bell"),
        point(560, 580, "Trompette", "Trumpet")),
      route("harp", t("Donner l’entrée aux cordes.", "Cue the strings."),
        t("Les gouttes sur la harpe ajoutent le temps manquant.", "Drops on the harp supply the missing beat."),
        t("Maintenant je peux danser même sous la pluie.", "Now I can dance even in the rain."),
        point(980, 790, "Bassin", "Pool"),
        point(1480, 790, "Gouttes", "Droplets"),
        point(1380, 570, "Harpe", "Harp"))
    ],
    refused: [t("Recommencer au troisième temps.", "Start over on beat three."),
      t("Les pétales attendraient toujours la fin.", "The petals would still be waiting for the ending.")]
  });
}
