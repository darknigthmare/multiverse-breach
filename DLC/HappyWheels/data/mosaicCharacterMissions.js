export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-happy-wheels", universe: "Happy Wheels", lead: "exhibit", recall: [1, 2],
    heroId: "hw_wheelchair_guy", name: "Wheelchair Guy",
    itemId: "hw_helmet", item: { name: t("Casque de sécurité", "Safety Helmet") },
    source: "DLC/HappyWheels/data/canonRosterWavePartA.js#hw_wheelchair_guy",
    sourceRefs: ["DLC/HappyWheels/data/canonRosterWavePartA.js#hw_wheelchair_guy", "DLC/HappyWheels/data/canonRosterWavePartA.js#hw_helmet", "src/game/mosaicPlaceProfiles.js#Happy Wheels"],
    contentFile: "DLC/HappyWheels/data/mosaicCharacterMissions.js",
    title: t("Temps suspendu", "Hang time"),
    premise: t("Le chrono tourne en vol.", "The timer runs midair."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Tremplin de fortune ».", "Help me understand what is happening near Makeshift ramp."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Tremplin de fortune ».", "The display case holds a clue. Look for Makeshift ramp as well."),
    clue: t("Un ressort dépasse.", "A spring sticks out."),
    site: field("recover", point(505, 285, "Ressort de rampe", "Ramp spring"),
      t("Récupérer « Ressort de rampe » au repère « Tremplin de fortune ».", "Collect the ramp spring at Makeshift ramp."),
      t("« Ressort de rampe » · Objet en main. Transporte-le jusqu’au dernier repère.", "Ramp spring · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Temps suspendu » ?", "Which lead should you follow for “Hang time”?"),
    paths: [
      route("springs", t("Réduire le rebond", "Reduce the bounce"),
        t("Itinéraire retenu. Rejoins « Portique de départ », puis « Soufflerie de rampe » et termine au repère « Ressort de réglage ».", "Route chosen. Go to Starting arch, then Ramp blower and finish at Adjustment spring."),
        t("Le fauteuil atterrit.", "The chair lands."),
        point(820, 550, "Portique de départ", "Starting arch"),
        point(550, 1000, "Soufflerie de rampe", "Ramp blower"),
        point(720, 750, "Ressort de réglage", "Adjustment spring")),
      route("scoreboard", t("Compter le vol", "Time the flight"),
        t("Itinéraire retenu. Rejoins « Transmission de la piste », puis « Pneu de réserve » et termine au repère « Tableau des temps ».", "Route chosen. Go to Track drive, then Spare tire and finish at Time board."),
        t("Record de hauteur.", "Height record."),
        point(1300, 380, "Transmission de la piste", "Track drive"),
        point(1480, 550, "Pneu de réserve", "Spare tire"),
        point(1510, 305, "Tableau des temps", "Time board"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Ressort de rampe » doit arriver à destination.", "The ramp spring must reach its destination.")]
  });
}
