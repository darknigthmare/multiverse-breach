export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-queen-bee", universe: "Queen Bee", lead: "field", recall: [2, 3],
    heroId: "queen_bee_avatar", name: "Queen Bee Avatar",
    itemId: "queen_bee_sigil", item: { name: t("Microphone en nid d’abeille", "Honeycomb Microphone") },
    source: "DLC/QueenBee/data/expandedUniverses.js#queen_bee_avatar",
    sourceRefs: ["DLC/QueenBee/data/expandedUniverses.js#queen_bee_avatar", "DLC/QueenBee/data/loreItemOverrides.js#Microphone nid d abeille", "src/game/mosaicPlaceProfiles.js#Queen Bee"],
    contentFile: "DLC/QueenBee/data/mosaicCharacterMissions.js",
    title: t("Ruche de scène", "Stage hive"),
    premise: t("Les coulisses bourdonnent.", "Backstage hums."),
    request: t("Vérifie la piste « Alvéole dorée » et reviens me raconter ce que tu as vu.", "Check the “Golden cell” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Triptyque de Mephisto ». Il faudra comparer ton constat avec la vitrine.", "Start at Mephisto triptych. Check your findings against the exhibit."),
    clue: t("Du pollen sur la grille.", "Pollen on the grille."),
    site: field("scan", point(820, 550, "Alvéole dorée", "Golden cell"),
      t("Examiner « Alvéole dorée » au repère « Triptyque de Mephisto ».", "Inspect the golden cell at Mephisto triptych."),
      t("« Alvéole dorée » · Le relevé confirme les deux pistes.", "Golden cell · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Ruche de scène » ?", "Which lead should you follow for “Stage hive”?"),
    paths: [
      route("rose", t("Vérifier le bouquet", "Check the bouquet"),
        t("Itinéraire retenu. Rejoins « Portant des costumes », puis « Malle renforcée » et termine au repère « Bouquet des loges ».", "Route chosen. Go to Costume rack, then Reinforced trunk and finish at Box bouquet."),
        t("La reine s’envole.", "The queen flies."),
        point(1300, 380, "Portant des costumes", "Costume rack"),
        point(1150, 1030, "Malle renforcée", "Reinforced trunk"),
        point(1510, 305, "Bouquet des loges", "Box bouquet")),
      route("piano", t("Tester le piano", "Try the piano"),
        t("Itinéraire retenu. Rejoins « Réverbère de quartier », puis « Colonnes de théâtre » et termine au repère « Piano droit ».", "Route chosen. Go to Street lantern, then Theatre columns and finish at Upright piano."),
        t("Les cordes répondent.", "Strings answer."),
        point(490, 550, "Réverbère de quartier", "Street lantern"),
        point(470, 1020, "Colonnes de théâtre", "Theatre columns"),
        point(1480, 790, "Piano droit", "Upright piano"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Alvéole dorée ».", "Go back and check “Golden cell”.")]
  });
}
