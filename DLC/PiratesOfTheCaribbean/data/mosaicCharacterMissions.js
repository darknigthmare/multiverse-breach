export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-pirates-of-the-caribbean", universe: "Pirates of the Caribbean", lead: "field", recall: [2, 3],
    heroId: "jack_sparrow_potc", name: "Jack Sparrow",
    itemId: "pirates_caribbean_compass", item: { name: t("Boussole de Jack", "Jack’s compass") },
    source: "DLC/PiratesOfTheCaribbean/data/expandedUniverses.js#jack_sparrow_potc",
    sourceRefs: ["DLC/PiratesOfTheCaribbean/data/expandedUniverses.js#jack_sparrow_potc", "DLC/PiratesOfTheCaribbean/data/expandedUniverses.js#Boussole de Jack", "src/game/mosaicPlaceProfiles.js#Pirates of the Caribbean"],
    contentFile: "DLC/PiratesOfTheCaribbean/data/mosaicCharacterMissions.js",
    title: t("Au gré du désir", "As desire wills"),
    premise: t("L’aiguille suit une ancre.", "The needle tracks an anchor."),
    request: t("Découvre ce qui me retient.", "Find what holds me here."),
    dialogue: t("Commence par le repère « Cabestan des pilotes ». Il faudra comparer ton constat avec la vitrine.", "Start at Pilots’ capstan. Check your findings against the exhibit."),
    clue: t("Le nord tourne.", "North spins."),
    site: field("recover", point(1480, 550, "Roue de cabestan", "Capstan wheel"),
      t("Récupérer « Roue de cabestan » au repère « Cabestan des pilotes ».", "Collect the capstan wheel at Pilots’ capstan."),
      t("Une chaîne porte mes initiales.", "A chain bears my initials."), "rotor"),
    question: t("Quelle piste suivre pour « Au gré du désir » ?", "Which lead should you follow for “As desire wills”?"),
    paths: [
      route("reef", t("Lever l’ancre", "Weigh anchor"),
        t("Itinéraire retenu. Rejoins « Batterie du midi », puis « Logis de l’amirauté » et termine au repère « Récif de la vigie ».", "Route chosen. Go to Southern battery, then Admiralty house and finish at Lookout reef."),
        t("Mon désir reprend le large.", "My desire sails away."),
        point(820, 550, "Batterie du midi", "Southern battery"),
        point(1510, 305, "Logis de l’amirauté", "Admiralty house"),
        point(1300, 380, "Récif de la vigie", "Lookout reef")),
      route("dockmaster", t("Consulter le registre", "Read the register"),
        t("Itinéraire retenu. Rejoins « Tour de guet », puis « École de manœuvre » et termine au repère « Bureau du capitaine ».", "Route chosen. Go to Watchtower, then Seamanship school and finish at Captain’s office."),
        t("Mon navire est sous saisie.", "My ship is impounded."),
        point(990, 335, "Tour de guet", "Watchtower"),
        point(505, 285, "École de manœuvre", "Seamanship school"),
        point(550, 1000, "Bureau du capitaine", "Captain’s office"))
    ],
    refused: [t("Vendre la boussole", "Sell the compass"),
      t("Elle reviendrait.", "It would return.")]
  });
}
