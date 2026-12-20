// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "angora-bell", universe: "Goat Simulator", lead: "commission", recall: [2, 3],
    heroId: "goat_simulator_pilgor", name: "Pilgor",
    itemId: "goat_simulator_jetpack", item: { name: t("Jetpack de chèvre", "Goat Jetpack") },
    source: "DLC/GoatSimulator/data/canonRosterWavePartD.js#goat_simulator_pilgor",
    sourceRefs: ["DLC/GoatSimulator/data/canonRosterWavePartD.js#goat_simulator_pilgor", "DLC/GoatSimulator/data/canonRosterWavePartD.js#goat_simulator_jetpack",
      "src/game/mosaicPlaceProfiles.js#Goat Simulator"],
    contentFile: "DLC/GoatSimulator/data/mosaicCharacterMissions.js",
    title: t("Atterrissage à la ferme", "Farm landing"),
    premise: t("La cloche de San Angora sonne à chaque atterrissage dans une meule.", "The San Angora bell rings every time someone lands in a haystack."),
    request: t("Bêêê ! Une empreinte de sabot pointe vers le clocher.", "Baaa! A hoofprint points at the belfry."),
    dialogue: t("Pilgor pousse du museau un ressort long comme une botte de foin.", "Pilgor nudges a spring the length of a hay bale."),
    clue: t("Une paille dépasse du harnais du jetpack.", "A straw sticks out of the jetpack harness."),
    site: field("recover", point(620, 570, "Patte de fixation", "Mounting bracket"),
      t("Ramasser la fixation de la grange.", "Collect the bracket by the barn."),
      t("Elle épouse aussi bien une rampe qu’un crochet de cloche.", "It fits both a ramp and a bell hook."), "brace"),
    question: t("Où détourner les prochains vols ?", "Where should the next flights go?"),
    paths: [
      route("hay", t("Orienter la rampe vers le foin.", "Aim the ramp at the hay."),
        t("Les chèvres rebondissent dans la paille à tour de rôle.", "The goats take turns bouncing in the straw."),
        t("Pilgor ressort avec une moustache de foin et réclame un deuxième vol.", "Pilgor emerges with a hay mustache and demands another flight."),
        point(820, 550, "Clocher", "Belfry"),
        point(765, 325, "Grange haute", "Hayloft"),
        point(990, 335, "Bottes de foin", "Hay bales")),
      route("water", t("Déplacer la cible au-dessus du baquet.", "Move the target over the tub."),
        t("Une vague franchit la clôture et arrose la boutique.", "A wave clears the fence and waters the shop."),
        t("Pilgor secoue ses oreilles. La vitrine est enfin propre.", "Pilgor shakes out her ears. The shop window is finally clean."),
        point(1100, 550, "Boutique", "Shop"),
        point(1480, 550, "Balançoire", "Swing"),
        point(1480, 790, "Baquet", "Tub"))
    ],
    refused: [t("Accrocher la chèvre à la cloche.", "Hang the goat from the bell."),
      t("La dernière fois, le clocher est parti avec elle.", "Last time the belfry went with her.")]
  });
}
