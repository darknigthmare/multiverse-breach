// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "chicago-stream", universe: "Invincible", lead: "commission", recall: [3, 1],
    heroId: "invincible_atom_eve", name: "Atom Eve",
    itemId: "invincible_atom_eve_energy_prism", item: { name: t("Atom Eve Energy Prism", "Atom Eve Energy Prism") },
    source: "DLC/Invincible/data/canonRosterWavePartL.js#invincible_atom_eve",
    sourceRefs: ["DLC/Invincible/data/canonRosterWavePartL.js#invincible_atom_eve", "DLC/Invincible/data/canonRosterWavePartL.js#invincible_atom_eve_energy_prism",
      "src/game/mosaicPlaceProfiles.js#Invincible"],
    contentFile: "DLC/Invincible/data/mosaicCharacterMissions.js",
    title: t("Le poids du ciel", "The weight of the sky"),
    premise: t("Une traînée dans le ciel de Chicago a fait vibrer les pieds du château d’eau.", "A streak over Chicago shook the legs of the water tower."),
    request: t("Repère où la charge se reporte sur le toit.", "Find where the load transfers to the roof."),
    dialogue: t("L’eau oscille toujours. Je dois connaître la direction de la prochaine vague.", "The water is still sloshing. I need to know which way the next wave will go."),
    clue: t("Les arêtes du prisme dédoublent la ligne d’eau à chaque bascule.", "The prism edges split the waterline with each tilt."),
    site: field("recover", point(1170, 580, "Étrier de cuve", "Tank brace"),
      t("Retirer l’étrier de réserve.", "Remove the spare brace."),
      t("Ses deux encoches s’adaptent aux poutres des toits voisins.", "Its notches fit the beams on the neighboring roofs."), "brace"),
    question: t("Où reprendre le poids de la cuve ?", "Where should the tank’s weight rest?"),
    paths: [
      route("tower", t("Étayer le côté de la grande tour.", "Brace the high-rise side."),
        t("La poutre centrale absorbe le balancement.", "The central beam absorbs the sway."),
        t("Je peux refaire les pieds sans couper l’eau aux appartements.", "I can rebuild the legs while the apartments still have water."),
        point(1100, 550, "Poutrelle", "Joist"),
        point(990, 335, "Métro aérien", "Elevated train"),
        point(765, 325, "Couronnement", "Tower crown")),
      route("garden", t("Soutenir la conduite du jardin.", "Support the garden pipe."),
        t("Le trop-plein gagne les bacs de terre et le toit cesse de vibrer.", "Overflow fills the planters and the roof stops shaking."),
        t("Les racines retiennent l’eau. La terre va nous faire gagner du temps.", "The roots are holding the water. That soil will buy us time."),
        point(1300, 680, "Terrasse", "Terrace"),
        point(1240, 825, "Arrosage", "Sprinklers"),
        point(1150, 1030, "Jardin suspendu", "Roof garden"))
    ],
    refused: [t("Vider la cuve dans la rue.", "Empty the tank into the street."),
      t("Les piétons sont encore en bas.", "There are still people below.")]
  });
}
