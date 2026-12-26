// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "pier-rescue", universe: "Sharknado", lead: "commission", recall: [3, 1],
    heroId: "fin_sharknado", name: "Fin Shepard",
    itemId: "sharknado_sigil", item: { name: t("Tronçonneuse", "Chainsaw") },
    source: "DLC/Sharknado/data/expandedUniverses.js#fin_sharknado",
    sourceRefs: ["DLC/Sharknado/data/expandedUniverses.js#fin_sharknado", "src/game/heroes.js#sharknado_sigil", "src/game/mosaicPlaceProfiles.js#Sharknado"],
    contentFile: "DLC/Sharknado/data/mosaicCharacterMissions.js",
    title: t("Balise dans la houle", "Beacon in the swell"),
    premise: t("Le vent a décalé le chenal de secours.", "The wind has shifted the rescue channel."),
    request: t("Trouve une entrée pour les secours avant la prochaine rafale.", "Find a way in for the rescue team before the next gust."),
    dialogue: t("Choisis d’abord une piste grâce à la vitrine. Tu pourras ensuite partir de « Bouée de sauvetage ».", "Use the exhibit to pick a lead first. Then set out from Life ring."),
    clue: t("Une photo du ponton indique la hauteur de la vague.", "A picture of the pier shows the height of the wave."),
    site: field("recover", point(1380, 660, "Bouée de ponton", "Pier float"),
      t("Récupérer « Bouée de ponton » au repère « Bouée de sauvetage ».", "Collect the pier float at Life ring."),
      t("Tu emportes « Bouée de ponton ». La pièce en vitrine reste sur place.", "You take the pier float. The exhibit stays in its case."), "lamp"),
    question: t("Quelle piste suivre pour « Balise dans la houle » ?", "Which lead should you follow for “Beacon in the swell”?"),
    paths: [
      route("boat", t("Signaler le chenal au bateau", "Mark the channel for the boat"),
        t("Le trajet passe par « Ancre de la jetée » et prend fin au repère « Vedette de secours ».", "The route passes Pier anchor and ends at Rescue boat."),
        t("La vedette longe les bouées sans toucher la jetée.", "The launch follows the floats clear of the pier."),
        point(1150, 1030, "Barrière de voirie", "Road barricade"),
        point(700, 790, "Ancre de la jetée", "Pier anchor"),
        point(470, 1020, "Vedette de secours", "Rescue boat")),
      route("guard", t("Renseigner le poste de secours", "Notify the rescue station"),
        t("Le trajet passe par « Panneau d’alerte » et prend fin au repère « Poste de secours ».", "The route passes Shark warning sign and ends at Lifeguard tower."),
        t("Le poste peut guider les retardataires.", "The station can guide the stragglers back."),
        point(765, 325, "Cône de voirie", "Traffic cone"),
        point(990, 335, "Panneau d’alerte", "Shark warning sign"),
        point(410, 545, "Poste de secours", "Lifeguard tower"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Bouée de ponton ».", "The case must stay intact. Use the pier float instead.")]
  });
}
