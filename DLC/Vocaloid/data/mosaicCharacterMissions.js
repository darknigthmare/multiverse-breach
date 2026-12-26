export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-vocaloid", universe: "Vocaloid", lead: "field", recall: [2, 3],
    heroId: "miku", name: "Hatsune Miku",
    itemId: "miku_ribbon", item: { name: t("Rubans de Miku", "Pink Twin Hair Ribbons") },
    source: "DLC/Vocaloid/data/heroes.js#miku",
    sourceRefs: ["DLC/Vocaloid/data/heroes.js#miku", "DLC/Vocaloid/data/heroes.js#miku_ribbon", "src/game/mosaicPlaceProfiles.js#Vocaloid"],
    contentFile: "DLC/Vocaloid/data/mosaicCharacterMissions.js",
    title: t("Rubans virtuels", "Virtual ribbons"),
    premise: t("L’hologramme perd ses rubans.", "Hologram loses ribbons."),
    request: t("Vérifie la piste « Lentille turquoise » et reviens me raconter ce que tu as vu.", "Check the “Turquoise lens” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Projecteur holographique ». Il faudra comparer ton constat avec la vitrine.", "Start at Holographic projector. Check your findings against the exhibit."),
    clue: t("Deux pixels clairs.", "Two bright pixels."),
    site: field("recover", point(1420, 790, "Lentille turquoise", "Turquoise lens"),
      t("Récupérer « Lentille turquoise » au repère « Projecteur holographique ».", "Collect the turquoise lens at Holographic projector."),
      t("« Lentille turquoise » · Objet en main. Transporte-le jusqu’au dernier repère.", "Turquoise lens · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Rubans virtuels » ?", "Which lead should you follow for “Virtual ribbons”?"),
    paths: [
      route("mirai", t("Projeter sur écran", "Project onscreen"),
        t("Itinéraire retenu. Rejoins « Horloge de la gare », puis « Disquaire du carrefour » et termine au repère « Écran Magical Mirai ».", "Route chosen. Go to Station clock, then Record store and finish at Magical Mirai screen."),
        t("Miku retrouve ses couleurs.", "Miku regains colour."),
        point(490, 550, "Horloge de la gare", "Station clock"),
        point(1300, 380, "Disquaire du carrefour", "Record store"),
        point(820, 550, "Écran Magical Mirai", "Magical Mirai screen")),
      route("piano", t("Éclairer le clavier", "Light the keyboard"),
        t("Itinéraire retenu. Rejoins « Distributeurs du parvis », puis « Feu du carrefour » et termine au repère « Clavier de rue ».", "Route chosen. Go to Vending machines, then Crosswalk signal and finish at Street keyboard."),
        t("Les touches scintillent.", "Keys sparkle."),
        point(550, 1000, "Distributeurs du parvis", "Vending machines"),
        point(1480, 550, "Feu du carrefour", "Crosswalk signal"),
        point(1150, 1030, "Clavier de rue", "Street keyboard"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Lentille turquoise » doit arriver à destination.", "The turquoise lens must reach its destination.")]
  });
}
