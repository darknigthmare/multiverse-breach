export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-unreal-tournament", universe: "Unreal Tournament", lead: "field", recall: [2, 3],
    heroId: "unreal_tournament_malcom", name: "Malcom",
    itemId: "unreal_tournament_shock_rifle", item: { name: t("Fusil Shock", "Shock Rifle") },
    source: "DLC/UnrealTournament/data/canonRosterWavePartC.js#Malcom",
    sourceRefs: ["DLC/UnrealTournament/data/canonRosterWavePartC.js#Malcom", "DLC/UnrealTournament/data/canonRosterWavePartC.js#Fusil Shock", "src/game/mosaicPlaceProfiles.js#Unreal Tournament"],
    contentFile: "DLC/UnrealTournament/data/mosaicCharacterMissions.js",
    title: t("Égalité impossible", "Impossible tie"),
    premise: t("Deux équipes marquent ensemble.", "Both teams score together."),
    request: t("Vérifie la piste « Cadran bicolore » et reviens me raconter ce que tu as vu.", "Check the “Two-tone dial” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Roue de chronométrage ». Il faudra comparer ton constat avec la vitrine.", "Start at Timing wheel. Check your findings against the exhibit."),
    clue: t("Le fusil clignote.", "The rifle blinks."),
    site: field("scan", point(820, 550, "Cadran bicolore", "Two-tone dial"),
      t("Examiner « Cadran bicolore » au repère « Roue de chronométrage ».", "Inspect the two-tone dial at Timing wheel."),
      t("« Cadran bicolore » · Le relevé confirme les deux pistes.", "Two-tone dial · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Égalité impossible » ?", "Which lead should you follow for “Impossible tie”?"),
    paths: [
      route("switch", t("Relire le rouge", "Review the red team"),
        t("Itinéraire retenu. Rejoins « Contrefort rouge », puis « Aiguille écarlate » et termine au repère « Répartiteur rouge ».", "Route chosen. Go to Red buttress, then Scarlet spire and finish at Red hub."),
        t("Première touche rouge.", "Red touched first."),
        point(470, 1020, "Contrefort rouge", "Red buttress"),
        point(510, 550, "Aiguille écarlate", "Scarlet spire"),
        point(765, 325, "Répartiteur rouge", "Red hub")),
      route("ledgeBlue", t("Vérifier le bleu", "Check the blue team"),
        t("Itinéraire retenu. Rejoins « Moniteur de coursive », puis « Flèche cyan » et termine au repère « Console du balcon bleu ».", "Route chosen. Go to Walkway screen, then Cyan spire and finish at Blue balcony console."),
        t("Le bleu égalise.", "Blue ties."),
        point(1480, 790, "Moniteur de coursive", "Walkway screen"),
        point(1120, 550, "Flèche cyan", "Cyan spire"),
        point(1480, 550, "Console du balcon bleu", "Blue balcony console"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Cadran bicolore ».", "Go back and check “Two-tone dial”.")]
  });
}
