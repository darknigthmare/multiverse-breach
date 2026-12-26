// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "guest-key", universe: "Hazbin Hotel", lead: "exhibit", recall: [1, 2],
    heroId: "hazbin_hotel_charlie_morningstar", name: "Charlie Morningstar",
    itemId: "hazbin_hotel_hotel_key", item: { name: t("Clé de l’hôtel", "Hotel key") },
    source: "DLC/HazbinHotel/data/expandedUniverses.js#Hazbin Hotel",
    sourceRefs: ["DLC/HazbinHotel/data/expandedUniverses.js#Hazbin Hotel", "src/game/heroes.js#hazbin_hotel_hotel_key", "src/game/mosaicPlaceProfiles.js#Hazbin Hotel"],
    contentFile: "DLC/HazbinHotel/data/mosaicCharacterMissions.js",
    title: t("Une nuit sans numéro", "A night without a number"),
    premise: t("Une clé ouvre une chambre qui manque au registre.", "A key opens a room missing from the ledger."),
    request: t("Garde une place pour la personne qui a perdu cette clé.", "Save a place for whoever lost this key."),
    dialogue: t("La vitrine garde un indice. Regarde aussi du côté de « Clef de secours ».", "The display case holds a clue. Check Spare key as well."),
    clue: t("Le métal garde la marque d’un ancien étage.", "The metal bears the mark of a former floor."),
    site: field("recover", point(1100, 680, "Étiquette de chambre", "Room tag"),
      t("Récupérer « Étiquette de chambre » au repère « Clef de secours ».", "Collect the room tag at Spare key."),
      t("Tu emportes « Étiquette de chambre ». La pièce en vitrine reste sur place.", "You take the room tag. The exhibit stays in its case."), "lamp"),
    question: t("Quelle piste suivre pour « Une nuit sans numéro » ?", "Which lead should you follow for “A night without a number”?"),
    paths: [
      route("desk", t("Ajouter la chambre au registre", "Add the room to the register"),
        t("Le trajet passe par « Valise oubliée » et prend fin au repère « Réception aux clefs ».", "The route passes Lost suitcase and ends at Reception desk."),
        t("Le prochain voyageur aura enfin un lit.", "The next traveller will finally have a bed."),
        point(765, 325, "Cloche de service", "Service bell"),
        point(1560, 985, "Valise oubliée", "Lost suitcase"),
        point(410, 545, "Réception aux clefs", "Reception desk")),
      route("lift", t("Retrouver l’étage par l’ascenseur", "Find the floor via the lift"),
        t("Le trajet passe par « Chariot à bagages » et prend fin au repère « Ascenseur du hall ».", "The route passes Luggage trolley and ends at Lattice lift."),
        t("Le bouton caché dessert la salle commune.", "The hidden button leads to the common room."),
        point(1480, 550, "Canapé de velours", "Velvet sofa"),
        point(490, 790, "Chariot à bagages", "Luggage trolley"),
        point(1300, 380, "Ascenseur du hall", "Lattice lift"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Étiquette de chambre ».", "The case must stay intact. Use the room tag instead.")]
  });
}
