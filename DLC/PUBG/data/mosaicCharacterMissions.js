export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-pubg", universe: "PUBG", lead: "exhibit", recall: [1, 2],
    heroId: "pubg_assault_survivor", name: "Assault Survivor",
    itemId: "pubg_level_3_helmet", item: { name: t("Casque de niveau 3", "Level 3 Helmet") },
    source: "DLC/PUBG/data/canonRosterWavePartJ.js#Assault Survivor",
    sourceRefs: ["DLC/PUBG/data/canonRosterWavePartJ.js#Assault Survivor", "DLC/PUBG/data/canonRosterWavePartJ.js#Level 3 Helmet", "src/game/mosaicPlaceProfiles.js#PUBG"],
    contentFile: "DLC/PUBG/data/mosaicCharacterMissions.js",
    title: t("Dernier colis", "Final drop"),
    premise: t("Le colis dérive.", "The crate drifts towards the fields."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Colis de ravitaillement ».", "Help me understand what is happening near Supply drop."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Colis de ravitaillement ».", "The display case holds a clue. Look for Supply drop as well."),
    clue: t("Le casque porte du foin.", "Hay coats the helmet."),
    site: field("beacon", point(1120, 550, "Fumée de repère", "Signal smoke"),
      t("Poser « Fumée de repère » au repère « Colis de ravitaillement ».", "Place the signal smoke at Supply drop."),
      t("« Fumée de repère » · Le signal est visible depuis les deux chemins.", "Signal smoke · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Dernier colis » ?", "Which lead should you follow for “Final drop”?"),
    paths: [
      route("farm", t("Replier à la ferme", "Fall back to the farm"),
        t("Itinéraire retenu. Rejoins « Butée du parcours », puis « Réserve de paille » et termine au repère « Ferme d’Erangel ».", "Route chosen. Go to Course stop, then Straw store and finish at Erangel farm."),
        t("L’équipe se retrouve.", "Squad reunited."),
        point(550, 1000, "Butée du parcours", "Course stop"),
        point(490, 580, "Réserve de paille", "Straw store"),
        point(505, 285, "Ferme d’Erangel", "Erangel farm")),
      route("jeep", t("Charger le véhicule", "Load the vehicle"),
        t("Itinéraire retenu. Rejoins « Fûts du dépôt », puis « Transport de matériel » et termine au repère « Véhicule des champs ».", "Route chosen. Go to Depot drums, then Supply truck and finish at Field vehicle."),
        t("Départ groupé.", "Squad departs."),
        point(1380, 660, "Fûts du dépôt", "Depot drums"),
        point(820, 550, "Transport de matériel", "Supply truck"),
        point(1150, 1030, "Véhicule des champs", "Field vehicle"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Colis de ravitaillement ».", "Witnesses need to see the signal from Supply drop.")]
  });
}
