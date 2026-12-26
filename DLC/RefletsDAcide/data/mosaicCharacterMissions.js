export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-reflets-dacide", universe: "Reflets d’Acide", lead: "field", recall: [2, 3],
    heroId: "reflets_acide_wrandrall", name: "Wrandrall",
    itemId: "reflets_acide_flamberge_wrandrall", item: { name: t("Flamberge de Wrandrall", "Wrandrall’s Flamberge") },
    source: "DLC/RefletsDAcide/data/canonRosterWavePartC.js#Wrandrall",
    sourceRefs: ["DLC/RefletsDAcide/data/canonRosterWavePartC.js#Wrandrall", "DLC/RefletsDAcide/data/canonRosterWavePartC.js#Flamberge de Wrandrall", "src/game/mosaicPlaceProfiles.js#Reflets d’Acide"],
    contentFile: "DLC/RefletsDAcide/data/mosaicCharacterMissions.js",
    title: t("Écho acide", "Acid echo"),
    premise: t("Le gouffre corrige les rimes.", "The chasm corrects rhymes."),
    request: t("Vérifie la piste « Margelle gravée » et reviens me raconter ce que tu as vu.", "Check the “Carved rim” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Puits de pierre ». Il faudra comparer ton constat avec la vitrine.", "Start at Stone well. Check your findings against the exhibit."),
    clue: t("La lame déclame.", "The blade recites."),
    site: field("scan", point(700, 790, "Margelle gravée", "Carved rim"),
      t("Examiner « Margelle gravée » au repère « Puits de pierre ».", "Inspect the carved rim at Stone well."),
      t("« Margelle gravée » · Le relevé confirme les deux pistes.", "Carved rim · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Écho acide » ?", "Which lead should you follow for “Acid echo”?"),
    paths: [
      route("blind", t("Provoquer la bouche", "Challenge the mouth"),
        t("Itinéraire retenu. Rejoins « Côtes de la corniche », puis « Seuil du gouffre » et termine au repère « Bouche aveugle ».", "Route chosen. Go to Ledge ribs, then Threshold of the abyss and finish at Blind mouth."),
        t("Elle répond en vers.", "It answers in verse."),
        point(505, 285, "Côtes de la corniche", "Ledge ribs"),
        point(765, 325, "Seuil du gouffre", "Threshold of the abyss"),
        point(1080, 1040, "Bouche aveugle", "Blind mouth")),
      route("cave", t("Doubler l’écho", "Double the echo"),
        t("Itinéraire retenu. Rejoins « Replat du gouffre », puis « Dents du versant est » et termine au repère « Grotte du retour ».", "Route chosen. Go to Chasm shelf, then East ridge teeth and finish at Cave of return."),
        t("Wrandrall perd le fil.", "Wrandrall loses track."),
        point(1420, 550, "Replat du gouffre", "Chasm shelf"),
        point(1120, 550, "Dents du versant est", "East ridge teeth"),
        point(1480, 790, "Grotte du retour", "Cave of return"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Margelle gravée ».", "Go back and check “Carved rim”.")]
  });
}
