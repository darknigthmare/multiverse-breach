export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-stranger-things", universe: "Stranger Things", lead: "field", recall: [2, 3],
    heroId: "stranger_things_eleven", name: "Eleven",
    itemId: "stranger_things_hawkins_walkie_talkie", item: { name: t("Talkie-walkie de Hawkins", "Hawkins Walkie-Talkie") },
    source: "DLC/StrangerThings/data/canonRosterWavePartL.js#Eleven",
    sourceRefs: ["DLC/StrangerThings/data/canonRosterWavePartL.js#Eleven", "DLC/StrangerThings/data/canonRosterWavePartL.js#Hawkins Walkie-Talkie", "src/game/mosaicPlaceProfiles.js#Stranger Things"],
    contentFile: "DLC/StrangerThings/data/mosaicCharacterMissions.js",
    title: t("Hawkins inversée", "Inverted Hawkins"),
    premise: t("Une voix traverse le mur.", "A voice crosses walls."),
    request: t("Retrouve la personne qui appelle depuis l’autre côté.", "Find out who is calling from the other side."),
    dialogue: t("Commence par le repère « Déchirure du laboratoire ». Il faudra comparer ton constat avec la vitrine.", "Start at Lab rift. Check your findings against the exhibit."),
    clue: t("Le canal neige.", "The channel crackles."),
    site: field("beacon", point(1120, 550, "Signal clignotant", "Blinking signal"),
      t("Poser « Signal clignotant » au repère « Déchirure du laboratoire ».", "Place the blinking signal at Lab rift."),
      t("« Signal clignotant » · Le signal est visible depuis les deux chemins.", "Blinking signal · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Hawkins inversée » ?", "Which lead should you follow for “Inverted Hawkins”?"),
    paths: [
      route("monitor", t("Coder en lumière", "Signal with lights"),
        t("Itinéraire retenu. Rejoins « Laboratoire national de Hawkins », puis « Baies de surveillance » et termine au repère « Téléviseur de surveillance ».", "Route chosen. Go to Hawkins National Laboratory, then Monitoring consoles and finish at Security TV."),
        t("Onze entend une réponse.", "Eleven hears back."),
        point(505, 285, "Laboratoire national de Hawkins", "Hawkins National Laboratory"),
        point(765, 325, "Baies de surveillance", "Monitoring consoles"),
        point(590, 690, "Téléviseur de surveillance", "Security TV")),
      route("bikes", t("Prévenir les cyclistes", "Warn the riders"),
        t("Itinéraire retenu. Rejoins « Fourré du Monde à l’envers », puis « Fourgon du laboratoire » et termine au repère « Vélos du parking ».", "Route chosen. Go to Upside Down thicket, then Lab van and finish at Parking lot bikes."),
        t("Le groupe dévie.", "The group turns."),
        point(1450, 550, "Fourré du Monde à l’envers", "Upside Down thicket"),
        point(1480, 790, "Fourgon du laboratoire", "Lab van"),
        point(550, 1000, "Vélos du parking", "Parking lot bikes"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Déchirure du laboratoire ».", "Witnesses need to see the signal from Lab rift.")]
  });
}
