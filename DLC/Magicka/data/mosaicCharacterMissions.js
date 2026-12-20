// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "aldrheim-thaw", universe: "Magicka", lead: "exhibit", recall: [1, 2],
    heroId: "magicka_blue_wizard_foudre", name: "Blue Wizard",
    itemId: "magicka_element_wheel", item: { name: t("Element Wheel", "Element Wheel") },
    source: "DLC/Magicka/data/canonRosterWavePartJ.js#magicka_blue_wizard_foudre",
    sourceRefs: ["DLC/Magicka/data/canonRosterWavePartJ.js#magicka_blue_wizard_foudre", "DLC/Magicka/data/canonRosterWavePartJ.js#magicka_element_wheel",
      "src/game/mosaicPlaceProfiles.js#Magicka"],
    contentFile: "DLC/Magicka/data/mosaicCharacterMissions.js",
    title: t("Chaud devant, glace derrière", "Fire in front, ice behind"),
    premise: t("Les élèves d’Aldrheim ont scellé la porte du four sous un glacier.", "The apprentices at Aldrheim sealed the kiln door under a glacier."),
    request: t("Trouve une sortie pour l’eau avant le prochain sort.", "Find a drain for the water before the next spell."),
    dialogue: t("Mon bâton crépite dès que je pose le pied dans la cour.", "My staff crackles whenever I step into the yard."),
    clue: t("Sur la roue des éléments, feu et eau donnent de la vapeur.", "On the element wheel fire and water make steam."),
    site: field("repair", point(1170, 580, "Conduit du four", "Kiln duct"),
      t("Réparer le conduit de fonte.", "Mend the meltwater duct."),
      t("Un coude pivotant dessert les deux ailes de la cour.", "A swivel elbow feeds both wings of the court.")),
    question: t("Quel élément laisser gagner ?", "Which element gets the upper hand?"),
    paths: [
      route("steam", t("Chauffer le chaudron par la vapeur.", "Heat the cauldron with steam."),
        t("La vapeur contourne les apprentis et réchauffe leur dîner.", "Steam skirts the apprentices and warms their dinner."),
        t("J’appelle ça un succès. Les légumes sont encore reconnaissables.", "I call that a success. The vegetables are still recognizable."),
        point(1300, 380, "Cendres", "Ashes"),
        point(1480, 550, "Vanne", "Valve"),
        point(1480, 790, "Chaudron", "Cauldron")),
      route("stream", t("Renvoyer l’eau au ruisseau.", "Send the water back to the stream."),
        t("Le courant emporte les derniers glaçons hors de la cour.", "The stream carries the last ice out of the yard."),
        t("Je vois enfin mes bottes. L’une appartient au professeur.", "I can see my boots again. One belongs to the professor."),
        point(820, 550, "Tour", "Spire"),
        point(620, 570, "Givre", "Frost"),
        point(410, 545, "Ruisseau", "Stream"))
    ],
    refused: [t("Jeter un éclair dans la flaque.", "Cast lightning into the puddle."),
      t("Tous les apprentis ont les pieds dans l’eau.", "Every apprentice is standing in it.")]
  });
}
