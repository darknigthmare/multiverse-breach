export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-les-zinzins-de-lespace", universe: "Les Zinzins de l’espace", lead: "field", recall: [2, 3],
    heroId: "zinzins_espace_etno_polino", name: "Etno Polino",
    itemId: "zinzins_espace_etno_s_scanner", item: { name: t("Scanner d’Etno", "Etno’s Scanner") },
    source: "DLC/LesZinzinsDeLespace/data/canonRosterWavePartL.js#Etno Polino",
    sourceRefs: ["DLC/LesZinzinsDeLespace/data/canonRosterWavePartL.js#Etno Polino", "DLC/LesZinzinsDeLespace/data/canonRosterWavePartL.js#Etno’s Scanner", "src/game/mosaicPlaceProfiles.js#Les Zinzins de l’espace"],
    contentFile: "DLC/LesZinzinsDeLespace/data/mosaicCharacterMissions.js",
    title: t("Lessive orbitale", "Orbital wash"),
    premise: t("La lessive atteint l’orbite.", "Laundry reaches orbit."),
    request: t("Vérifie la piste « Tambour spatial » et reviens me raconter ce que tu as vu.", "Check the “Space drum” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Vieille machine à laver ». Il faudra comparer ton constat avec la vitrine.", "Start at Old washing machine. Check your findings against the exhibit."),
    clue: t("Une chaussette solitaire clignote sur le scanner.", "A lone sock flashes on the scanner."),
    site: field("recover", point(1480, 550, "Tambour spatial", "Space drum"),
      t("Récupérer « Tambour spatial » au repère « Vieille machine à laver ».", "Collect the space drum at Old washing machine."),
      t("« Tambour spatial » · Objet en main. Transporte-le jusqu’au dernier repère.", "Space drum · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Lessive orbitale » ?", "Which lead should you follow for “Orbital wash”?"),
    paths: [
      route("console", t("Programmer le retour", "Plan the return"),
        t("Itinéraire retenu. Rejoins « Ventilateur du grenier », puis « Malles du grenier » et termine au repère « Pupitre de lancement ».", "Route chosen. Go to Attic fan, then Attic trunks and finish at Launch desk."),
        t("La paire atterrit.", "Both socks land."),
        point(1080, 1040, "Ventilateur du grenier", "Attic fan"),
        point(510, 760, "Malles du grenier", "Attic trunks"),
        point(490, 550, "Pupitre de lancement", "Launch desk")),
      route("window", t("Ouvrir la lucarne", "Open the skylight"),
        t("Itinéraire retenu. Rejoins « Poêle à tuyau », puis « Hangar sous les combles » et termine au repère « Lucarne ronde ».", "Route chosen. Go to Piped stove, then Attic hangar and finish at Round skylight."),
        t("Le linge rentre.", "Laundry returns."),
        point(1510, 305, "Poêle à tuyau", "Piped stove"),
        point(820, 550, "Hangar sous les combles", "Attic hangar"),
        point(1300, 380, "Lucarne ronde", "Round skylight"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Tambour spatial » doit arriver à destination.", "The space drum must reach its destination.")]
  });
}
