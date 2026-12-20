// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "rapture-salt", universe: "BioShock", lead: "commission", recall: [1, 3],
    heroId: "bioshock_rapture_tenenbaum", name: "Brigid Tenenbaum",
    itemId: "bioshock_rapture_research_camera", item: { name: t("Research Camera", "Research Camera") },
    source: "DLC/BioShock/data/canonRosterWavePartG.js#bioshock_rapture_tenenbaum",
    sourceRefs: ["DLC/BioShock/data/canonRosterWavePartG.js#bioshock_rapture_tenenbaum", "DLC/BioShock/data/canonRosterWavePartG.js#bioshock_rapture_research_camera",
      "src/game/mosaicPlaceProfiles.js#BioShock"],
    contentFile: "DLC/BioShock/data/mosaicCharacterMissions.js",
    title: t("Du sel sur les ordonnances", "Salt on the prescriptions"),
    premise: t("Le papier gondole dans la pharmacie du pavillon médical.", "The paper is curling in the medical pavilion pharmacy."),
    request: t("Découvre où l’océan entre avant de déplacer les patients.", "Find where the ocean is coming in before we move the patients."),
    dialogue: t("Les comprimés sont encore secs. Le sel n’a touché que le haut des étagères.", "The pills are dry. Salt has only reached the top shelves."),
    clue: t("Sur les clichés, les premières gouttes brillent au-dessus du guichet.", "In the photographs the first drops glisten above the counter."),
    site: field("recover", point(1100, 550, "Collier de renfort", "Reinforcing clamp"),
      t("Prendre le collier du comptoir.", "Take the clamp from the counter."),
      t("Une fine croûte de sel marque le diamètre du retour d’eau.", "A crust of salt marks the width of the return pipe."), "brace"),
    question: t("Quel raccord protéger en premier ?", "Which joint needs protection first?"),
    paths: [
      route("pump", t("Consolider le retour de la pompe.", "Reinforce the pump return line."),
        t("La pression retombe et les gouttes cessent.", "The pressure drops and the dripping stops."),
        t("J’ai le temps de faire sécher les dossiers avant la relève.", "I can dry the records before the shift changes."),
        point(765, 325, "Baie centrale", "Central window"),
        point(1510, 305, "Hublot est", "East porthole"),
        point(1300, 380, "Pompe", "Pump")),
      route("shelf", t("Isoler la conduite de la pharmacie.", "Isolate the pharmacy line."),
        t("L’eau s’écoule vers le quai, loin des remèdes.", "Water drains toward the dock, away from the medicine."),
        t("Les flacons sont au sec. Je fais condamner le quai jusqu’à la réparation.", "The vials are dry. I’ll close the dock until it’s fixed."),
        point(490, 580, "Distributeur", "Dispenser"),
        point(510, 760, "Soupape", "Valve"),
        point(550, 1000, "Pharmacie", "Pharmacy"))
    ],
    refused: [t("Déplacer les patients sous le guichet.", "Move the patients under the counter."),
      t("C’est là que la première goutte est tombée.", "That’s where the first drop fell.")]
  });
}
