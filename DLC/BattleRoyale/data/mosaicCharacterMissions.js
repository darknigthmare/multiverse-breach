export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-battle-royale", universe: "Battle Royale", lead: "field", recall: [2, 3],
    heroId: "shuya_nanahara", name: "Shuya Nanahara",
    itemId: "battle_royale_sigil", item: { name: t("Collier explosif", "Explosive collar") },
    source: "DLC/BattleRoyale/data/expandedUniverses.js#shuya_nanahara",
    sourceRefs: ["DLC/BattleRoyale/data/expandedUniverses.js#shuya_nanahara", "DLC/BattleRoyale/data/loreItemOverrides.js#Collier explosif", "src/game/mosaicPlaceProfiles.js#Battle Royale"],
    contentFile: "DLC/BattleRoyale/data/mosaicCharacterMissions.js",
    title: t("Hors grille", "Off grid"),
    premise: t("La zone interdite avance.", "The forbidden zone expands."),
    request: t("Préviens les retardataires.", "Warn the stragglers."),
    dialogue: t("Commence par le repère « Borne de quadrillage ». Il faudra comparer ton constat avec la vitrine.", "Start at Grid post. Check your findings against the exhibit."),
    clue: t("Le voyant clignote.", "The light blinks."),
    site: field("beacon", point(1300, 380, "Repère de craie", "Chalk mark"),
      t("Poser « Repère de craie » au repère « Borne de quadrillage ».", "Place the chalk mark at Grid post."),
      t("La frontière coupe la cour.", "The boundary splits the yard.")),
    question: t("Quelle piste suivre pour « Hors grille » ?", "Which lead should you follow for “Off grid”?"),
    paths: [
      route("bench", t("Laisser un mot", "Leave a note"),
        t("Itinéraire retenu. Rejoins « Mur de la cour », puis « Pneus d’exercice » et termine au repère « Banc de la cour ».", "Route chosen. Go to Yard wall, then Practice tyres and finish at Yard bench."),
        t("Un élève répond.", "A student replies."),
        point(1420, 550, "Mur de la cour", "Yard wall"),
        point(1150, 1030, "Pneus d’exercice", "Practice tyres"),
        point(1420, 790, "Banc de la cour", "Yard bench")),
      route("gym", t("Rassembler la classe", "Gather the class"),
        t("Itinéraire retenu. Rejoins « École d’Okishima », puis « Sirènes du préau » et termine au repère « Gymnase ».", "Route chosen. Go to Okishima school, then Yard sirens and finish at Gymnasium."),
        t("La classe sort ensemble.", "The class leaves together."),
        point(990, 335, "École d’Okishima", "Okishima school"),
        point(410, 545, "Sirènes du préau", "Yard sirens"),
        point(620, 570, "Gymnase", "Gymnasium"))
    ],
    refused: [t("Attendre ici", "Wait here"),
      t("Le délai expire.", "Time is running out.")]
  });
}
