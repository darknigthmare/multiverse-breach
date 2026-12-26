export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "shutter-watch", universe: "The Purge", lead: "commission", recall: [3, 1],
    heroId: "the_purge_2013_james_sandin", name: "James Sandin",
    itemId: "the_purge_2013_security_remote", item: { name: t("Télécommande de sécurité Sandin", "Sandin security remote") },
    source: "DLC/ThePurge/data/expandedUniverses.js#The Purge",
    sourceRefs: ["DLC/ThePurge/data/expandedUniverses.js#The Purge", "src/game/heroes.js#the_purge_2013_security_remote", "src/game/mosaicPlaceProfiles.js#The Purge"],
    contentFile: "DLC/ThePurge/data/mosaicCharacterMissions.js",
    title: t("Une lumière pour le voisin", "A light for the neighbour"),
    premise: t("Une seule fenêtre reste éclairée dans le lotissement.", "One window stays lit on the estate."),
    request: t("Ajoute un signal de veille pour que nos voisins nous reconnaissent.", "Set a standby light so our neighbours can recognise us."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Récepteur d’alerte ».", "Use the exhibit to pick a lead first. Then head for Alert receiver."),
    clue: t("Le voyant du boîtier clignote deux fois puis s’arrête.", "The remote light blinks twice and stops."),
    site: field("beacon", point(700, 790, "Témoin de veille", "Standby indicator"),
      t("Poser « Témoin de veille » au repère « Récepteur d’alerte ».", "Place the standby indicator at Alert receiver."),
      t("Le témoin reprend le signal convenu.", "The indicator repeats the agreed signal.")),
    question: t("Quelle piste suivre pour « Une lumière pour le voisin » ?", "Which lead should you follow for “A light for the neighbour”?"),
    paths: [
      route("blind", t("Montrer le signal à la fenêtre", "Show the signal in the window"),
        t("Itinéraire retenu. Rejoins « Batterie de la résidence », puis « Poste de surveillance » et termine au repère « Fenêtre blindée des Sandin ».", "Route chosen. Go to House battery, then Watch station and finish at Sandin reinforced window."),
        t("Deux éclats en face. Ils nous ont vus.", "Two flashes opposite. They saw us."),
        point(1150, 1030, "Batterie de la résidence", "House battery"),
        point(1120, 550, "Poste de surveillance", "Watch station"),
        point(820, 550, "Fenêtre blindée des Sandin", "Sandin reinforced window")),
      route("house", t("Vérifier la réponse du pavillon", "Check the house across the street"),
        t("Itinéraire retenu. Rejoins « Bacs de la résidence », puis « Arbre du trottoir » et termine au repère « Pavillon du voisin ».", "Route chosen. Go to Estate planters, then Pavement tree and finish at Neighbour’s bungalow."),
        t("La famille est rentrée avant la sirène.", "The family made it inside before the siren."),
        point(470, 1020, "Bacs de la résidence", "Estate planters"),
        point(1480, 550, "Arbre du trottoir", "Pavement tree"),
        point(410, 545, "Pavillon du voisin", "Neighbour’s bungalow"))
    ],
    refused: [t("Allumer tout le quartier", "Light up the estate"),
      t("Seuls deux éclats sont convenus entre voisins.", "The neighbours agreed on two flashes only.")]
  });
}
