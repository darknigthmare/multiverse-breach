// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "exit-eight-grout", universe: "Exit 8", lead: "exhibit", recall: [1, 3],
    heroId: "commuter_exit8", name: "Lost Commuter",
    itemId: "exit8_tile",
    item: { name: t("Carreau blanc", "White Tile Sample"),
      inspection: t("Compter les rainures sur le carreau blanc de la vitrine.", "Count the grooves on the white tile in the display.") },
    source: "DLC/Exit8/data/expandedUniverses.js#commuter_exit8",
    sourceRefs: ["DLC/Exit8/data/expandedUniverses.js#commuter_exit8",
      "DLC/Exit8/data/expandedUniverses.js#exit8_tile",
      "src/game/mosaicPlaceProfiles.js#Exit 8"],
    contentFile: "DLC/Exit8/data/mosaicCharacterMissions.js",
    title: t("Le carreau de trop", "One tile too many"),
    premise: t("Dans le passage de la sortie 8, la bande jaune revient toujours au même distributeur. Une rangée de carreaux a changé de longueur.", "In the Exit 8 passage the yellow strip keeps leading back to the same vending machine. One row of tiles has changed length."),
    request: t("J’ai fait demi-tour à la flèche verte. Je suis revenu du même côté du panneau.", "I turned back at the green arrow. I came back on the same side of the sign."),
    dialogue: t("Le plan est exactement le même. C’est le mur derrière lui qui semble plus long.", "The map looks exactly the same. The wall behind it seems longer."),
    clue: t("Les rainures s’arrêtent au bord du carreau. Un joint ne devrait jamais les traverser.", "The grooves end at the tile’s edge. A grout line should never cross them."),
    site: field("beacon", point(1100, 550, "Repère du plan mural", "Wall map marker"),
      t("Poser le repère au bord du plan du métro.", "Set the marker at the edge of the subway map."),
      t("Un joint coupe le dernier carreau en deux et rejoint la bande jaune.", "A grout line splits the last tile in two and meets the yellow strip.")),
    question: t("Quelle boucle vérifier après le demi-tour ?", "Which loop should we check after turning back?"),
    paths: [
      route("lockers", t("Revenir à l’escalier par les consignes.", "Walk back to the stairs past the lockers."),
        t("Les rangées retrouvent la même longueur sous la première marche.", "Both rows return to the same length at the first stair."),
        t("Je vois le haut de l’escalier. Cette fois, la lumière vient de dehors.", "I can see the top of the stairs. This time the light comes from outside."),
        point(550, 1000, "Îlot de tri", "Recycling bins"),
        point(410, 545, "Consignes", "Lockers"),
        point(620, 570, "Escalier", "Stairs")),
      route("seats", t("Longer les sièges jusqu’à l’armoire technique.", "Follow the seats to the utility cabinet."),
        t("Le joint de trop s’arrête devant une porte de maintenance entrouverte.", "The extra line stops at a maintenance door left ajar."),
        t("Derrière, il y a un second plan. Je vais en relever les différences avant de repartir.", "There’s a second map behind it. I’ll note the differences before I move on."),
        point(1320, 580, "Boîte de contrôle", "Control panel"),
        point(1240, 825, "Sièges de quai", "Platform seats"),
        point(1560, 985, "Armoire technique", "Utility cabinet"))
    ],
    refused: [t("Continuer sans tenir compte du joint.", "Carry on past the extra line."),
      t("Le distributeur vient de réapparaître devant nous.", "The vending machine has just reappeared ahead of us.")]
  });
}
