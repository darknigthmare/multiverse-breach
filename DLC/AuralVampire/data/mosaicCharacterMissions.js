export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-aural-vampire", universe: "Aural Vampire", lead: "field", recall: [2, 3],
    heroId: "exo_chika_av", name: "EXO-CHIKA",
    itemId: "exo_chika_microphone", item: { name: t("Micro vampirique d’EXO-CHIKA", "EXO-CHIKA Vampire Microphone") },
    source: "DLC/AuralVampire/data/expandedUniverses.js#exo_chika_av",
    sourceRefs: ["DLC/AuralVampire/data/expandedUniverses.js#exo_chika_av", "DLC/AuralVampire/data/expandedUniverses.js#exo_chika_microphone", "src/game/mosaicPlaceProfiles.js#Aural Vampire"],
    contentFile: "DLC/AuralVampire/data/mosaicCharacterMissions.js",
    title: t("Minuit électrique", "Electric midnight"),
    premise: t("Le néon boit les basses.", "Neon drinks the bass."),
    request: t("Vérifie la piste « Morsure lumineuse » et reviens me raconter ce que tu as vu.", "Check the “Glowing bite” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Néon aux crocs ». Il faudra comparer ton constat avec la vitrine.", "Start at Fanged neon. Check your findings against the exhibit."),
    clue: t("Deux crocs vibrent.", "Two fangs vibrate."),
    site: field("scan", point(765, 325, "Morsure lumineuse", "Glowing bite"),
      t("Examiner « Morsure lumineuse » au repère « Néon aux crocs ».", "Inspect the glowing bite at Fanged neon."),
      t("« Morsure lumineuse » · Le relevé confirme les deux pistes.", "Glowing bite · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Minuit électrique » ?", "Which lead should you follow for “Electric midnight”?"),
    paths: [
      route("discs", t("Tourner les disques", "Spin the records"),
        t("Itinéraire retenu. Rejoins « Micro sur potence », puis « Rideau à embrasses » et termine au repère « Platine double ».", "Route chosen. Go to Boom microphone, then Gathered curtains and finish at Twin decks."),
        t("La lumière suit.", "Light follows."),
        point(700, 790, "Micro sur potence", "Boom microphone"),
        point(1150, 1030, "Rideau à embrasses", "Gathered curtains"),
        point(1480, 550, "Platine double", "Twin decks")),
      route("twins", t("Tester les enceintes", "Test the speakers"),
        t("Itinéraire retenu. Rejoins « Buffet d’orgue », puis « Écrins de minuit » et termine au repère « Colonnes de basses ».", "Route chosen. Go to Pipe organ, then Midnight cases and finish at Bass stacks."),
        t("Les graves reviennent.", "Bass returns."),
        point(510, 550, "Buffet d’orgue", "Pipe organ"),
        point(1510, 305, "Écrins de minuit", "Midnight cases"),
        point(1300, 380, "Colonnes de basses", "Bass stacks"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Morsure lumineuse ».", "Go back and check “Glowing bite”.")]
  });
}
