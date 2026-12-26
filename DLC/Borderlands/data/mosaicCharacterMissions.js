export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-borderlands", universe: "Borderlands", lead: "field", recall: [2, 3],
    heroId: "lilith_borderlands", name: "Lilith",
    itemId: "bl_vault_key", item: { name: t("Fragment de clé de l’Arche", "Vault Key fragment") },
    source: "DLC/Borderlands/data/expandedUniverses.js#lilith_borderlands",
    sourceRefs: ["DLC/Borderlands/data/expandedUniverses.js#lilith_borderlands", "DLC/Borderlands/data/expandedUniverses.js#bl_vault_key", "src/game/mosaicPlaceProfiles.js#Borderlands"],
    contentFile: "DLC/Borderlands/data/mosaicCharacterMissions.js",
    title: t("Butin éolien", "Windfall"),
    premise: t("La casse aspire les primes.", "The scrapyard sucks up bounties."),
    request: t("Récupère mon argent.", "Get my cash back."),
    dialogue: t("Commence par le repère « Éolienne de la casse ». Il faudra comparer ton constat avec la vitrine.", "Start at Junkyard windmill. Check your findings against the exhibit."),
    clue: t("Des billets collent au métal.", "Bills cling to metal."),
    site: field("recover", point(820, 550, "Rotor cabossé", "Dented rotor"),
      t("Récupérer « Rotor cabossé » au repère « Éolienne de la casse ».", "Collect the dented rotor at Junkyard windmill."),
      t("Le rotor souffle à l’envers.", "The rotor blows backwards."), "rotor"),
    question: t("Quelle piste suivre pour « Butin éolien » ?", "Which lead should you follow for “Windfall”?"),
    paths: [
      route("relay", t("Inverser le flux", "Reverse the flow"),
        t("Itinéraire retenu. Rejoins « Réserve de carburant », puis « Palissade de l’enclos » et termine au repère « Relais à vent ».", "Route chosen. Go to Fuel store, then Pen fence and finish at Wind relay."),
        t("Il pleut des billets.", "Cash rains down."),
        point(1510, 305, "Réserve de carburant", "Fuel store"),
        point(1420, 790, "Palissade de l’enclos", "Pen fence"),
        point(1150, 1030, "Relais à vent", "Wind relay")),
      route("derrick", t("Vider le puits", "Drain the well"),
        t("Itinéraire retenu. Rejoins « Panneau ensablé de Fyrestone », puis « Garage des pisteurs » et termine au repère « Puits de pompage ».", "Route chosen. Go to Buried Fyrestone sign, then Tracker garage and finish at Pump well."),
        t("Jackpot sous la pompe !", "Jackpot under the pump!"),
        point(610, 570, "Panneau ensablé de Fyrestone", "Buried Fyrestone sign"),
        point(1120, 550, "Garage des pisteurs", "Tracker garage"),
        point(410, 545, "Puits de pompage", "Pump well"))
    ],
    refused: [t("Brûler la casse", "Burn the yard"),
      t("Mon fric aussi ?", "My money too?")]
  });
}
