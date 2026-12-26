export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-cells-at-work", universe: "Cells at Work!", lead: "field", recall: [2, 3],
    heroId: "red_blood_cell", name: "Red Blood Cell AE3803",
    itemId: "caw_oxygen_box", item: { name: t("Caisse d’oxygène", "Oxygen Delivery Box") },
    source: "DLC/CellsAtWork/data/expandedUniverses.js#red_blood_cell",
    sourceRefs: ["DLC/CellsAtWork/data/expandedUniverses.js#red_blood_cell", "DLC/CellsAtWork/data/expandedUniverses.js#caw_oxygen_box", "src/game/mosaicPlaceProfiles.js#Cells at Work!"],
    contentFile: "DLC/CellsAtWork/data/mosaicCharacterMissions.js",
    title: t("Globule égaré", "Lost cell"),
    premise: t("Une livraison tourne en rond.", "A delivery loops endlessly."),
    request: t("Vérifie la piste « Sangle rouge » et reviens me raconter ce que tu as vu.", "Check the “Red strap” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Chariot à oxygène ». Il faudra comparer ton constat avec la vitrine.", "Start at Oxygen trolley. Check your findings against the exhibit."),
    clue: t("Deux flèches se contredisent.", "Two arrows disagree."),
    site: field("secure", point(410, 545, "Sangle rouge", "Red strap"),
      t("Sécuriser « Sangle rouge » au repère « Chariot à oxygène ».", "Secure the red strap at Oxygen trolley."),
      t("« Sangle rouge » · La voie est sûre. Les deux itinéraires sont praticables.", "Red strap · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Globule égaré » ?", "Which lead should you follow for “Lost cell”?"),
    paths: [
      route("pump", t("Corriger la carte", "Correct the map"),
        t("Itinéraire retenu. Rejoins « Distributeur de plaquettes », puis « Poches scellées » et termine au repère « Répartiteur des globules ».", "Route chosen. Go to Platelet dispenser, then Sealed bags and finish at Blood cell distributor."),
        t("Le chariot retrouve sa voie.", "The trolley finds its way."),
        point(1300, 380, "Distributeur de plaquettes", "Platelet dispenser"),
        point(1480, 550, "Poches scellées", "Sealed bags"),
        point(765, 325, "Répartiteur des globules", "Blood cell distributor")),
      route("bubbles", t("Reprendre une charge", "Pick up another load"),
        t("Itinéraire retenu. Rejoins « Réserve de transport », puis « Infirmerie de la moelle » et termine au repère « Collecteur gazeux ».", "Route chosen. Go to Transport store, then Marrow infirmary and finish at Gas collector."),
        t("Le prochain tour est complet.", "The next round is full."),
        point(1080, 1040, "Réserve de transport", "Transport store"),
        point(1120, 550, "Infirmerie de la moelle", "Marrow infirmary"),
        point(505, 285, "Collecteur gazeux", "Gas collector"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Chariot à oxygène » doit rester sûr.", "The route past Oxygen trolley must stay safe.")]
  });
}
