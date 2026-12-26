export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-parasyte", universe: "Parasyte", lead: "field", recall: [2, 3],
    heroId: "shinichi_migi", name: "Shinichi Izumi and Migi",
    itemId: "migi_cell_sample", item: { name: t("Échantillon cellulaire de Migi", "Migi Cell Sample") },
    source: "DLC/Parasyte/data/requestedUniverseWave.js#shinichi_migi",
    sourceRefs: ["DLC/Parasyte/data/requestedUniverseWave.js#shinichi_migi", "DLC/Parasyte/data/requestedUniverseWave.js#migi_cell_sample", "src/game/mosaicPlaceProfiles.js#Parasyte"],
    contentFile: "DLC/Parasyte/data/mosaicCharacterMissions.js",
    title: t("Conseiller double", "Double councillor"),
    premise: t("Une silhouette se divise.", "A figure divides."),
    request: t("Vérifie la piste « Reflet humain » et reviens me raconter ce que tu as vu.", "Check the “Human reflection” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Voiture de surveillance ». Il faudra comparer ton constat avec la vitrine.", "Start at Surveillance car. Check your findings against the exhibit."),
    clue: t("Migi reconnaît le mouvement.", "Migi recognises movement."),
    site: field("scan", point(490, 580, "Reflet humain", "Human reflection"),
      t("Examiner « Reflet humain » au repère « Voiture de surveillance ».", "Inspect the human reflection at Surveillance car."),
      t("« Reflet humain » · Le relevé confirme les deux pistes.", "Human reflection · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Conseiller double » ?", "Which lead should you follow for “Double councillor”?"),
    paths: [
      route("balcony", t("Observer le conseil", "Watch the council"),
        t("Itinéraire retenu. Rejoins « Annexe administrative », puis « Mairie contaminée » et termine au repère « Bureau du conseil ».", "Route chosen. Go to Admin annex, then Infected city hall and finish at Council office."),
        t("Un siège reste vide.", "A seat stays empty."),
        point(505, 285, "Annexe administrative", "Admin annex"),
        point(820, 550, "Mairie contaminée", "Infected city hall"),
        point(1300, 380, "Bureau du conseil", "Council office")),
      route("vines", t("Inspecter le buisson", "Inspect the bush"),
        t("Itinéraire retenu. Rejoins « Jardinière isolée », puis « Bornes de sécurité » et termine au repère « Buisson de l’annexe ».", "Route chosen. Go to Lone planter, then Safety bollards and finish at Annex bush."),
        t("Une feuille ouvre l’œil.", "A leaf opens an eye."),
        point(1150, 1030, "Jardinière isolée", "Lone planter"),
        point(1480, 550, "Bornes de sécurité", "Safety bollards"),
        point(1450, 790, "Buisson de l’annexe", "Annex bush"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Reflet humain ».", "Go back and check “Human reflection”.")]
  });
}
