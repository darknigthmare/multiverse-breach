export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-necronomicon", universe: "Necronomicon", lead: "exhibit", recall: [1, 2],
    heroId: "occult_reader_necro", name: "Occult Reader",
    itemId: "necronomicon_sigil", item: { name: t("Livre interdit relié", "Forbidden Bound Book") },
    source: "DLC/Necronomicon/data/expandedUniverses.js#occult_reader_necro",
    sourceRefs: ["DLC/Necronomicon/data/expandedUniverses.js#occult_reader_necro", "DLC/Necronomicon/data/loreItemOverrides.js#Livre interdit relie", "src/game/mosaicPlaceProfiles.js#Necronomicon"],
    contentFile: "DLC/Necronomicon/data/mosaicCharacterMissions.js",
    title: t("Atlas interdit", "Forbidden atlas"),
    premise: t("Le livre ajoute des villes.", "The book adds cities."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Pupitre du fonds interdit ».", "Help me understand what is happening near Restricted collection lectern."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Pupitre du fonds interdit ».", "The display case holds a clue. Look for Restricted collection lectern as well."),
    clue: t("Une carte palpite.", "A map pulses."),
    site: field("scan", point(620, 570, "Marge mouvante", "Moving margin"),
      t("Examiner « Marge mouvante » au repère « Pupitre du fonds interdit ».", "Inspect the moving margin at Restricted collection lectern."),
      t("« Marge mouvante » · Le relevé confirme les deux pistes.", "Moving margin · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Atlas interdit » ?", "Which lead should you follow for “Forbidden atlas”?"),
    paths: [
      route("maps", t("Comparer les côtes", "Compare shores"),
        t("Itinéraire retenu. Rejoins « Comptoir des retours », puis « Baie de la salle de lecture » et termine au repère « Rayon de cartographie ».", "Route chosen. Go to Returns desk, then Reading room window and finish at Map shelf."),
        t("La mer recule.", "The sea recedes."),
        point(550, 1000, "Comptoir des retours", "Returns desk"),
        point(1100, 550, "Baie de la salle de lecture", "Reading room window"),
        point(505, 285, "Rayon de cartographie", "Map shelf")),
      route("folio", t("Ranger le feuillet", "File the page"),
        t("Itinéraire retenu. Rejoins « Lampe intérieure », puis « Armoire des acquisitions » et termine au repère « Réserve des manuscrits ».", "Route chosen. Go to Indoor lamp, then Acquisitions cabinet and finish at Manuscript store."),
        t("Une ville disparaît.", "A city vanishes."),
        point(1480, 790, "Lampe intérieure", "Indoor lamp"),
        point(1480, 550, "Armoire des acquisitions", "Acquisitions cabinet"),
        point(765, 325, "Réserve des manuscrits", "Manuscript store"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Marge mouvante ».", "Go back and check “Moving margin”.")]
  });
}
