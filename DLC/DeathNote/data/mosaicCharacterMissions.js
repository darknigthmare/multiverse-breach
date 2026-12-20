// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "yellow-box-sugar", universe: "Death Note", lead: "field", recall: [3, 1],
    heroId: "l_lawliet", name: "L Lawliet",
    itemId: "dn_sugar_cube",
    item: { name: t("Sucre de L", "L’s Sugar Cube"),
      inspection: t("Examiner les arêtes du morceau de sucre de L dans sa vitrine.", "Examine the edges of L’s sugar cube in the display case.") },
    source: "DLC/DeathNote/data/expandedUniverses.js#l_lawliet",
    sourceRefs: ["DLC/DeathNote/data/expandedUniverses.js#l_lawliet",
      "DLC/DeathNote/data/expandedUniverses.js#dn_sugar_cube",
      "src/game/mosaicPlaceProfiles.js#Death Note"],
    contentFile: "DLC/DeathNote/data/mosaicCharacterMissions.js",
    title: t("Le poids d’un morceau de sucre", "The weight of a sugar cube"),
    premise: t("Une feuille a glissé sous le portail de Yellow Box. Deux gardiens affirment avoir entendu quelqu’un la déposer.", "A sheet of paper slid under the Yellow Box gate. Two guards insist they heard someone drop it."),
    request: t("Avant de chercher un nom sur la feuille, vérifiez comment elle est arrivée ici.", "Before looking for a name on the page, find out how it got here."),
    dialogue: t("Les gardiens s’accordent sur le bruit. Ils indiquent pourtant des portes opposées.", "The guards agree on the sound. Yet they point to opposite doors."),
    clue: t("Le sucre a perdu un angle. Des grains blancs dessinent un carré de même taille sur la feuille.", "The cube is missing a corner. White grains trace a matching square on the paper."),
    site: field("scan", point(820, 550, "Seuil de Yellow Box", "Yellow Box threshold"),
      t("Relever le sens des plis sous le portail.", "Check which way the creases run under the gate."),
      t("Le bord avant est intact. Le papier a glissé à plat entre deux rainures.", "The leading edge is intact. The sheet slid flat between two grooves.")),
    question: t("Quelle hypothèse mettre à l’épreuve avec une feuille vierge ?", "Which theory will you test with a blank sheet?"),
    paths: [
      route("crane", t("Mesurer la vibration du rail de grue.", "Measure the crane rail’s vibration."),
        t("Chaque passage du chariot fait avancer le papier lesté d’un morceau de sucre.", "Each pass of the trolley nudges the paper forward under the weight of a sugar cube."),
        t("Le bruit est reproductible. Retirons l’heure supposée de la déposition.", "We can reproduce the sound. Let’s strike the assumed time from the statement."),
        point(560, 580, "Conteneur", "Container"),
        point(510, 760, "Caisses de chargement", "Loading crates"),
        point(410, 545, "Rail de grue", "Crane rail")),
      route("draft", t("Comparer les courants d’air aux deux portes.", "Compare the drafts at both doors."),
        t("Quand la porte secondaire s’ouvre, la feuille vierge franchit le seuil sans emporter le sucre.", "When the side door opens, the blank sheet slips across the threshold and leaves the sugar behind."),
        t("Le sucre est resté dans l’entrepôt. Nous savons de quel côté chercher la table.", "The sugar stayed inside. We know which side to search for the table."),
        point(990, 335, "Façade nord", "North wall"),
        point(1300, 380, "Voie de fret", "Freight lane"),
        point(1180, 580, "Porte secondaire", "Side door"))
    ],
    refused: [t("Accuser le gardien de la seconde porte.", "Blame the guard at the side door."),
      t("Le bruit seul ne situe personne dans cet entrepôt.", "Sound alone can’t place anyone in this warehouse.")]
  });
}
