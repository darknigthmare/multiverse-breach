// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "copper-rime", universe: "Murder Drones", lead: "field", recall: [2, 1],
    heroId: "murder_drones_uzi_doorman", name: "Uzi Doorman",
    itemId: "murder_drones_solver_patch", item: { name: t("Solver Patch", "Solver Patch") },
    source: "DLC/MurderDrones/data/canonRosterWavePartL.js#murder_drones_uzi_doorman",
    sourceRefs: ["DLC/MurderDrones/data/canonRosterWavePartL.js#murder_drones_uzi_doorman", "DLC/MurderDrones/data/canonRosterWavePartL.js#murder_drones_solver_patch",
      "src/game/mosaicPlaceProfiles.js#Murder Drones"],
    contentFile: "DLC/MurderDrones/data/mosaicCharacterMissions.js",
    title: t("Le sas éternue", "The sneezing airlock"),
    premise: t("Sur Copper 9, le sas se rouvre à chaque rafale de neige.", "On Copper 9 the airlock reopens with every gust of snow."),
    request: t("Trouve qui insiste pour entrer à moins quarante.", "Find out who wants in at forty below."),
    dialogue: t("Le terminal me jure que la porte a voté pour rester ouverte.", "The terminal swears the door voted to stay open."),
    clue: t("Le correctif du Solver porte un numéro de version. Les commandes du sas n’en ont aucun.", "The Solver patch has a version number. The door commands have none."),
    site: field("recover", point(620, 570, "Sonde de givre", "Frost probe"),
      t("Débrancher la sonde du pylône.", "Unplug the pylon probe."),
      t("Le givre joint les broches du relais à chaque rafale.", "Frost bridges the relay pins in each gust."), "probe"),
    question: t("Où placer la sonde de contrôle ?", "Where will you fit the test probe?"),
    paths: [
      route("wind", t("Anticiper les rafales à la girouette.", "Track gusts at the wind vane."),
        t("Le sas ignore les contacts brefs quand le vent tourne.", "The lock ignores short pulses when the wind shifts."),
        t("La prochaine tempête va devoir apprendre à frapper deux fois.", "The next storm will have to learn to knock twice."),
        point(765, 325, "Rails", "Tracks"),
        point(990, 335, "Navette", "Shuttle"),
        point(1510, 305, "Girouette", "Wind vane")),
      route("heat", t("Mesurer la chaleur des batteries.", "Measure the heat from the cells."),
        t("La conduite de retour garde les broches au sec.", "The return line keeps the pins dry."),
        t("Trois degrés gratuits. Je vais breveter ça avant la direction.", "Three free degrees. I’ll patent it before management does."),
        point(820, 550, "Verrou", "Lock"),
        point(1100, 550, "Conduite", "Pipe"),
        point(1300, 380, "Accumulateurs", "Cells"))
    ],
    refused: [t("Retirer le verrou du sas.", "Remove the door lock."),
      t("J’aime bien garder le froid dehors.", "I like the cold outside.")]
  });
}
