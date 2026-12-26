export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-hoshi", universe: "Hoshi", lead: "commission", recall: [3, 1],
    heroId: "hoshi_avatar", name: "Hoshi Avatar",
    itemId: "hoshi_music_sigil", item: { name: t("Parapluie Cœur", "Heart Umbrella") },
    source: "DLC/Hoshi/data/expandedUniverses.js#hoshi_avatar",
    sourceRefs: ["DLC/Hoshi/data/expandedUniverses.js#hoshi_avatar", "DLC/Hoshi/data/loreItemOverrides.js#Parapluie Coeur", "src/game/mosaicPlaceProfiles.js#Hoshi"],
    contentFile: "DLC/Hoshi/data/mosaicCharacterMissions.js",
    title: t("Averse en cœur", "Heart shower"),
    premise: t("Il pleut sous les arcades.", "Rain falls indoors."),
    request: t("On hésite entre « Arcades de la place » et « Micro sur potence ». Retrouve la bonne piste.", "We have two leads, Plaza arches and Boom microphone. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Parapluies ouverts ».", "Use the exhibit to pick a lead first. Then head for Open umbrellas."),
    clue: t("Le parapluie palpite.", "The umbrella pulses."),
    site: field("beacon", point(490, 550, "Ruban imperméable", "Rain ribbon"),
      t("Poser « Ruban imperméable » au repère « Parapluies ouverts ».", "Place the rain ribbon at Open umbrellas."),
      t("« Ruban imperméable » · Le signal est visible depuis les deux chemins.", "Rain ribbon · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Averse en cœur » ?", "Which lead should you follow for “Heart shower”?"),
    paths: [
      route("arches", t("Abriter la place", "Shelter the square"),
        t("Itinéraire retenu. Rejoins « Escalier à sept marches », puis « Rideau à embrasses » et termine au repère « Arcades de la place ».", "Route chosen. Go to Seven steps, then Gathered curtains and finish at Plaza arches."),
        t("Les passants s’arrêtent.", "Passersby stop."),
        point(550, 1000, "Escalier à sept marches", "Seven steps"),
        point(765, 325, "Rideau à embrasses", "Gathered curtains"),
        point(1480, 550, "Arcades de la place", "Plaza arches")),
      route("mic", t("Capter la pluie", "Record the rain"),
        t("Itinéraire retenu. Rejoins « Maison à pignon », puis « Fontaine à jets » et termine au repère « Micro sur potence ».", "Route chosen. Go to Gabled house, then Twin fountain and finish at Boom microphone."),
        t("Le micro crépite.", "The mic crackles."),
        point(1510, 305, "Maison à pignon", "Gabled house"),
        point(1300, 380, "Fontaine à jets", "Twin fountain"),
        point(1150, 1030, "Micro sur potence", "Boom microphone"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Parapluies ouverts ».", "Witnesses need to see the signal from Open umbrellas.")]
  });
}
