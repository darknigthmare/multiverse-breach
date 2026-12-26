export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-fear", universe: "F.E.A.R.", lead: "field", recall: [2, 3],
    heroId: "fear_point_man", name: "Point Man",
    itemId: "fear_rpl_sub_machinegun", item: { name: t("Pistolet-mitrailleur RPL", "RPL Sub-Machinegun") },
    source: "DLC/FEAR/data/canonRosterWavePartI.js#Point Man",
    sourceRefs: ["DLC/FEAR/data/canonRosterWavePartI.js#Point Man", "DLC/FEAR/data/canonRosterWavePartI.js#RPL Sub-Machinegun", "src/game/mosaicPlaceProfiles.js#F.E.A.R."],
    contentFile: "DLC/FEAR/data/mosaicCharacterMissions.js",
    title: t("Feuilles brûlées", "Burnt sheets"),
    premise: t("Les dossiers brûlent seuls.", "Files burn unaided."),
    request: t("Vérifie la piste « Fragment rouge » et reviens me raconter ce que tu as vu.", "Check the “Red fragment” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Destructeur de dossiers ». Il faudra comparer ton constat avec la vitrine.", "Start at Paper shredder. Check your findings against the exhibit."),
    clue: t("Une empreinte minuscule.", "A tiny print."),
    site: field("scan", point(1380, 660, "Fragment rouge", "Red fragment"),
      t("Examiner « Fragment rouge » au repère « Destructeur de dossiers ».", "Inspect the red fragment at Paper shredder."),
      t("« Fragment rouge » · Le relevé confirme les deux pistes.", "Red fragment · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Feuilles brûlées » ?", "Which lead should you follow for “Burnt sheets”?"),
    paths: [
      route("board", t("Assembler les indices", "Put the clues together"),
        t("Itinéraire retenu. Rejoins « Chariot technique », puis « Bureaux de nuit » et termine au repère « Tableau d’enquête ».", "Route chosen. Go to Tech trolley, then Night offices and finish at Evidence board."),
        t("Un visage apparaît.", "A face appears."),
        point(1110, 790, "Chariot technique", "Tech trolley"),
        point(505, 285, "Bureaux de nuit", "Night offices"),
        point(1300, 380, "Tableau d’enquête", "Evidence board")),
      route("lobby", t("Vérifier les entrées", "Check arrivals"),
        t("Itinéraire retenu. Rejoins « Grille de sol », puis « Batterie d’ascenseurs » et termine au repère « Banque d’accueil ».", "Route chosen. Go to Floor grate, then Elevator bank and finish at Reception desk."),
        t("Une enfant manque.", "A child is missing."),
        point(1480, 550, "Grille de sol", "Floor grate"),
        point(820, 550, "Batterie d’ascenseurs", "Elevator bank"),
        point(1460, 790, "Banque d’accueil", "Reception desk"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Fragment rouge ».", "Go back and check “Red fragment”.")]
  });
}
