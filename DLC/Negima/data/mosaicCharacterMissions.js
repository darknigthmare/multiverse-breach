export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-negima", universe: "Negima", lead: "field", recall: [2, 3],
    heroId: "negi", name: "Negi Springfield",
    itemId: "pactio_card", item: { name: t("Carte de Pactio de Negi", "Negi Pactio Card") },
    source: "DLC/Negima/data/renderer.js#negi",
    sourceRefs: ["DLC/Negima/data/renderer.js#negi", "DLC/Negima/data/heroes.js#pactio_card", "src/game/mosaicPlaceProfiles.js#Negima"],
    contentFile: "DLC/Negima/data/mosaicCharacterMissions.js",
    title: t("Pacte solaire", "Solar pact"),
    premise: t("La carte retarde.", "The card runs slow."),
    request: t("Vérifie la piste « Cristal de pacte » et reviens me raconter ce que tu as vu.", "Check the “Pact crystal” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Racines de l’Arbre-Monde ». Il faudra comparer ton constat avec la vitrine.", "Start at World Tree roots. Check your findings against the exhibit."),
    clue: t("L’ombre grandit.", "The shadow grows."),
    site: field("recover", point(820, 550, "Cristal de pacte", "Pact crystal"),
      t("Récupérer « Cristal de pacte » au repère « Racines de l’Arbre-Monde ».", "Collect the pact crystal at World Tree roots."),
      t("« Cristal de pacte » · Objet en main. Transporte-le jusqu’au dernier repère.", "Pact crystal · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Pacte solaire » ?", "Which lead should you follow for “Solar pact”?"),
    paths: [
      route("clock", t("Avancer l’horloge", "Advance the clock"),
        t("Itinéraire retenu. Rejoins « Cloche de classe », puis « Tableau des classes » et termine au repère « Horloge du campus ».", "Route chosen. Go to Class bell, then Class noticeboard and finish at Campus clock tower."),
        t("Les partenaires arrivent.", "Partners arrive."),
        point(1150, 1030, "Cloche de classe", "Class bell"),
        point(550, 1000, "Tableau des classes", "Class noticeboard"),
        point(410, 545, "Horloge du campus", "Campus clock tower")),
      route("sundial", t("Suivre le soleil", "Follow the sun"),
        t("Itinéraire retenu. Rejoins « Fontaine de la cour », puis « Serre des orchidées » et termine au repère « Cadran solaire ».", "Route chosen. Go to Courtyard fountain, then Orchid house and finish at Sundial."),
        t("Le pacte s’illumine.", "The pact glows."),
        point(1480, 550, "Fontaine de la cour", "Courtyard fountain"),
        point(1300, 380, "Serre des orchidées", "Orchid house"),
        point(765, 325, "Cadran solaire", "Sundial"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Cristal de pacte » doit arriver à destination.", "The pact crystal must reach its destination.")]
  });
}
