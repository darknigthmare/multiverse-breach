// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "red-dust", universe: "Ghosts of Mars", lead: "commission", recall: [3, 1],
    heroId: "melanie_ballard_gom", name: "Melanie Ballard",
    itemId: "ghosts_of_mars_rail_rifle", item: { name: t("Fusil de la police martienne", "Martian police rifle") },
    source: "DLC/GhostsOfMars/data/expandedUniverses.js#melanie_ballard_gom",
    sourceRefs: ["DLC/GhostsOfMars/data/expandedUniverses.js#melanie_ballard_gom", "src/game/heroes.js#ghosts_of_mars_rail_rifle", "src/game/mosaicPlaceProfiles.js#Ghosts of Mars"],
    contentFile: "DLC/GhostsOfMars/data/mosaicCharacterMissions.js",
    title: t("La dernière benne", "The last tipper"),
    premise: t("Une benne est revenue sans le reste du train.", "One tipper returned without the rest of the train."),
    request: t("Identifie le dernier wagon passé par cette galerie.", "Identify the last wagon to travel down this gallery."),
    dialogue: t("Choisis d’abord une piste grâce à la vitrine. Tu pourras ensuite partir de « Gisement de surface ».", "Use the exhibit to pick a lead first. Then set out from Surface deposit."),
    clue: t("La poussière rouge cache un ancien numéro de quai.", "Red dust hides an old platform number."),
    site: field("recover", point(410, 545, "Plaquette de convoi", "Convoy plate"),
      t("Récupérer « Plaquette de convoi » au repère « Gisement de surface ».", "Collect the convoy plate at Surface deposit."),
      t("Tu emportes « Plaquette de convoi ». La pièce en vitrine reste sur place.", "You take the convoy plate. The exhibit stays in its case."), "probe"),
    question: t("Quelle piste suivre pour « La dernière benne » ?", "Which lead should you follow for “The last tipper”?"),
    paths: [
      route("depot", t("Identifier le convoi au dépôt", "Identify the train at the depot"),
        t("Le trajet passe par « Trémie de minerai » et prend fin au repère « Quai martien ».", "The route passes Ore hopper and ends at Martian platform."),
        t("Le train attend sur une voie oubliée.", "The train is waiting on a forgotten siding."),
        point(505, 285, "Contreventement", "Cross brace"),
        point(1300, 380, "Trémie de minerai", "Ore hopper"),
        point(820, 550, "Quai martien", "Martian platform")),
      route("pump", t("Suivre la poussière vers la pompe", "Follow the dust to the pump"),
        t("Le trajet passe par « Mâchefer » et prend fin au repère « Pompe du canyon ».", "The route passes Slag heap and ends at Canyon pump."),
        t("Le dernier wagon transporte encore de l’eau.", "The last wagon still carries water."),
        point(990, 335, "Moteur du treuil", "Winch motor"),
        point(1510, 305, "Mâchefer", "Slag heap"),
        point(490, 790, "Pompe du canyon", "Canyon pump"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Plaquette de convoi ».", "The case must stay intact. Use the convoy plate instead.")]
  });
}
