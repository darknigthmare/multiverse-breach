// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "broth-pause", universe: "Dungeon Meshi", lead: "commission", recall: [1, 2],
    heroId: "senshi_meshi", name: "Senshi",
    itemId: "meshi_cooking_pot", item: { name: t("Marmite de donjon", "Dungeon Cooking Pot") },
    source: "DLC/DungeonMeshi/data/expandedUniverses.js#senshi_meshi",
    sourceRefs: ["DLC/DungeonMeshi/data/expandedUniverses.js#senshi_meshi", "DLC/DungeonMeshi/data/expandedUniverses.js#meshi_cooking_pot",
      "src/game/mosaicPlaceProfiles.js#Dungeon Meshi"],
    contentFile: "DLC/DungeonMeshi/data/mosaicCharacterMissions.js",
    title: t("Une part pour le retour", "A portion for the way back"),
    premise: t("Une marmite des souterrains bout si fort que le chemin du retour disparaît.", "A dungeon pot boils so hard that steam hides the way back."),
    request: t("Marque le passage avant que la soupe épaississe.", "Mark the way before the soup thickens."),
    dialogue: t("On a de quoi nourrir deux groupes. Encore faut-il que le second trouve la table.", "We’ve got enough for two parties, if the second can find the table."),
    clue: t("Le couvercle a trois encoches pour orienter le jet de vapeur.", "The lid has three notches to direct the steam."),
    site: field("recover", point(820, 550, "Lampe du bivouac", "Camp lamp"),
      t("Décrocher la lampe de la traverse.", "Unhook the lamp from the crossbar."),
      t("Sa flamme indique le tirage sous les arches.", "Its flame shows the draft under the arches."), "lamp"),
    question: t("Où laisser la lumière pour le groupe suivant ?", "Where will you leave the light for the next party?"),
    paths: [
      route("oven", t("Éclairer le passage du four.", "Light the oven passage."),
        t("La chaleur du four dissipe le brouillard au tournant.", "Heat from the oven clears the fog at the bend."),
        t("Ils ont apporté du pain chaud. C’était le bon chemin.", "They brought warm bread. That was the right way."),
        point(1180, 580, "Voûte", "Arch"),
        point(1380, 570, "Ruines", "Ruins"),
        point(1480, 790, "Four", "Oven")),
      route("well", t("Guider les retardataires par le puits.", "Guide the latecomers past the well."),
        t("La margelle reste visible sous le nuage de vapeur.", "The well rim stays visible beneath the steam cloud."),
        t("Chacun a rempli sa gourde en passant. On peut servir.", "Everyone filled their flask on the way. Let’s serve up."),
        point(620, 570, "Arche basse", "Low arch"),
        point(510, 760, "Plan de coupe", "Cutting board"),
        point(550, 1000, "Puits", "Well"))
    ],
    refused: [t("Abandonner la marmite sur le feu.", "Leave the pot unattended."),
      t("Le fond brûlerait avant leur arrivée.", "It would scorch before they arrive.")]
  });
}
