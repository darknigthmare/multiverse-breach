export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-big-bang-theory", universe: "The Big Bang Theory", lead: "commission", recall: [3, 1],
    heroId: "sheldon_cooper_tbbt", name: "Sheldon Cooper",
    itemId: "big_bang_theory_whiteboard", item: { name: t("Tableau blanc du Caltech", "Caltech Whiteboard") },
    source: "DLC/TheBigBangTheory/data/expandedUniverses.js#sheldon_cooper_tbbt",
    sourceRefs: ["DLC/TheBigBangTheory/data/expandedUniverses.js#sheldon_cooper_tbbt", "DLC/TheBigBangTheory/data/expandedUniverses.js#Tableau blanc du Caltech", "src/game/mosaicPlaceProfiles.js#The Big Bang Theory"],
    contentFile: "DLC/TheBigBangTheory/data/mosaicCharacterMissions.js",
    title: t("Place constante", "Constant seat"),
    premise: t("Le canapé se décale.", "The sofa shifts."),
    request: t("On hésite entre « Canapé réservé » et « Lunette de balcon ». Retrouve la bonne piste.", "We have two leads, Reserved couch and Balcony telescope. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Tableau du salon ».", "Use the exhibit to pick a lead first. Then head for Living room board."),
    clue: t("Deux millimètres manquent.", "Two millimetres missing."),
    site: field("scan", point(1100, 550, "Formule effacée", "Erased formula"),
      t("Examiner « Formule effacée » au repère « Tableau du salon ».", "Inspect the erased formula at Living room board."),
      t("« Formule effacée » · Le relevé confirme les deux pistes.", "Erased formula · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Place constante » ?", "Which lead should you follow for “Constant seat”?"),
    paths: [
      route("sofa", t("Recentrer la place", "Centre the seat"),
        t("Itinéraire retenu. Rejoins « Porte du 4A », puis « Téléviseur du salon » et termine au repère « Canapé réservé ».", "Route chosen. Go to Door to apartment 4A, then Living room TV and finish at Reserved couch."),
        t("Sheldon approuve.", "Sheldon approves."),
        point(1510, 305, "Porte du 4A", "Door to apartment 4A"),
        point(1150, 1030, "Téléviseur du salon", "Living room TV"),
        point(820, 550, "Canapé réservé", "Reserved couch")),
      route("lens", t("Observer les étoiles", "Watch the stars"),
        t("Itinéraire retenu. Rejoins « Bibliothèque du salon », puis « Boîtes aux lettres » et termine au repère « Lunette de balcon ».", "Route chosen. Go to Living room shelves, then Mailboxes and finish at Balcony telescope."),
        t("C’est la Terre qui tourne.", "Earth is rotating."),
        point(505, 285, "Bibliothèque du salon", "Living room shelves"),
        point(490, 580, "Boîtes aux lettres", "Mailboxes"),
        point(1300, 380, "Lunette de balcon", "Balcony telescope"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Formule effacée ».", "Go back and check “Erased formula”.")]
  });
}
