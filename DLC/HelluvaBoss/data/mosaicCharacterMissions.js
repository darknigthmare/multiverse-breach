export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-helluva-boss", universe: "Helluva Boss", lead: "field", recall: [2, 3],
    heroId: "helluva_boss_blitzo", name: "Blitzo",
    itemId: "helluva_boss_stolas_s_grimoire", item: { name: t("Grimoire de Stolas", "Stolas’s Grimoire") },
    source: "DLC/HelluvaBoss/data/canonRosterWavePartL.js#Blitzo",
    sourceRefs: ["DLC/HelluvaBoss/data/canonRosterWavePartL.js#Blitzo", "DLC/HelluvaBoss/data/canonRosterWavePartL.js#Stolas’s Grimoire", "src/game/mosaicPlaceProfiles.js#Helluva Boss"],
    contentFile: "DLC/HelluvaBoss/data/mosaicCharacterMissions.js",
    title: t("Contrat télécopié", "Faxed contract"),
    premise: t("Le même client signe deux fois.", "One client signs twice."),
    request: t("Vérifie la piste « Rouleau thermique » et reviens me raconter ce que tu as vu.", "Check the “Thermal roll” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Télécopieur ». Il faudra comparer ton constat avec la vitrine.", "Start at Fax machine. Check your findings against the exhibit."),
    clue: t("Deux encres opposées.", "Two contrasting inks."),
    site: field("repair", point(1480, 790, "Rouleau thermique", "Thermal roll"),
      t("Réparer « Rouleau thermique » au repère « Télécopieur ».", "Repair the thermal roll at Fax machine."),
      t("« Rouleau thermique » · Le mécanisme repart.", "Thermal roll · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Contrat télécopié » ?", "Which lead should you follow for “Faxed contract”?"),
    paths: [
      route("hatch", t("Annuler le double", "Cancel the duplicate"),
        t("Itinéraire retenu. Rejoins « Presse à cachets », puis « Tube du courrier » et termine au repère « Guichet des contrats ».", "Route chosen. Go to Seal press, then Mail chute and finish at Contract desk."),
        t("Une facture suffit.", "One bill suffices."),
        point(1150, 1030, "Presse à cachets", "Seal press"),
        point(550, 1000, "Tube du courrier", "Mail chute"),
        point(820, 550, "Guichet des contrats", "Contract desk")),
      route("phone", t("Rappeler le client", "Call the client back"),
        t("Itinéraire retenu. Rejoins « Archives des contrats », puis « Corbeille à papiers » et termine au repère « Téléphone des contrats ».", "Route chosen. Go to Overflowing archives, then Wastepaper basket and finish at Contracts hotline."),
        t("Le jumeau répond.", "His twin answers."),
        point(1120, 550, "Archives des contrats", "Overflowing archives"),
        point(410, 545, "Corbeille à papiers", "Wastepaper basket"),
        point(505, 285, "Téléphone des contrats", "Contracts hotline"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Télécopieur » reste fragile.", "The mechanism at Fax machine is still fragile.")]
  });
}
