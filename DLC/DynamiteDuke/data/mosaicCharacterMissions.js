// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "duke-conveyor", universe: "Dynamite Duke", lead: "commission", recall: [3, 1],
    heroId: "dynamite_duke", name: "Duke",
    itemId: "dynamite_duke_sigil", item: { name: t("Plaque de bras cybernétique", "Cybernetic arm plate") },
    source: "DLC/DynamiteDuke/data/expandedUniverses.js#dynamite_duke",
    sourceRefs: ["DLC/DynamiteDuke/data/expandedUniverses.js#dynamite_duke", "src/game/heroes.js#dynamite_duke_sigil", "src/game/mosaicPlaceProfiles.js#Dynamite Duke"],
    contentFile: "DLC/DynamiteDuke/data/mosaicCharacterMissions.js",
    title: t("Service de nuit", "Night shift"),
    premise: t("La bande tourne à vide depuis le dernier arrivage.", "The belt has been empty since the last shipment."),
    request: t("Remets le quai en service avant le changement d’équipe.", "Get the dock back in service before the shift changes."),
    dialogue: t("Choisis d’abord une piste grâce à la vitrine. Tu pourras ensuite partir de « Convoyeur de chargement ».", "Use the exhibit to pick a lead first. Then set out from Loading conveyor."),
    clue: t("Une plaque d’entretien conserve le numéro du lot.", "A service plate still carries the batch number."),
    site: field("recover", point(505, 285, "Galet du convoyeur", "Conveyor roller"),
      t("Récupérer « Galet du convoyeur » au repère « Convoyeur de chargement ».", "Collect the conveyor roller at Loading conveyor."),
      t("Tu emportes « Galet du convoyeur ». La pièce en vitrine reste sur place.", "You take the conveyor roller. The exhibit stays in its case."), "brace"),
    question: t("Quelle piste suivre pour « Service de nuit » ?", "Which lead should you follow for “Night shift”?"),
    paths: [
      route("hangar", t("Ramener les caisses au hangar", "Return the crates to the hangar"),
        t("Le trajet passe par « Moteur de levage » et prend fin au repère « Hangar est ».", "The route passes Winch drive and ends at East hangar."),
        t("Les chariots récupèrent la livraison oubliée.", "The carts collect the forgotten shipment."),
        point(1510, 305, "Camion de livraison", "Delivery truck"),
        point(470, 1020, "Moteur de levage", "Winch drive"),
        point(1300, 380, "Hangar est", "East hangar")),
      route("lights", t("Rétablir les feux du quai", "Restore the dock lights"),
        t("Le trajet passe par « Caisses bleues » et prend fin au repère « Feux de patrouille ».", "The route passes Blue crates and ends at Patrol lights."),
        t("Le chauffeur peut de nouveau voir la rampe.", "The driver can see the ramp again."),
        point(1480, 550, "Cellules d’énergie", "Power bank"),
        point(700, 790, "Caisses bleues", "Blue crates"),
        point(1560, 985, "Feux de patrouille", "Patrol lights"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Galet du convoyeur ».", "The case must stay intact. Use the conveyor roller instead.")]
  });
}
