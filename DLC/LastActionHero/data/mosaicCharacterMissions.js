// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "nick-ticket", universe: "Last Action Hero", lead: "commission", recall: [3, 1],
    heroId: "jack_slater_lah", name: "Jack Slater",
    itemId: "last_action_hero_ticket", item: { name: t("Ticket doré de Houdini", "Houdini’s golden ticket") },
    source: "DLC/LastActionHero/data/expandedUniverses.js#jack_slater_lah",
    sourceRefs: ["DLC/LastActionHero/data/expandedUniverses.js#jack_slater_lah", "src/game/heroes.js#last_action_hero_ticket", "src/game/mosaicPlaceProfiles.js#Last Action Hero"],
    contentFile: "DLC/LastActionHero/data/mosaicCharacterMissions.js",
    title: t("La place hors champ", "Seat out of frame"),
    premise: t("Une place du cinéma est occupée dans le film aussi.", "One seat in the cinema is also occupied on screen."),
    request: t("Il faut que l’un des deux spectateurs se lève.", "One of those two moviegoers has to get up."),
    dialogue: t("Choisis d’abord une piste grâce à la vitrine. Tu pourras ensuite partir de « Billet magique ».", "Use the exhibit to pick a lead first. Then set out from Magic ticket."),
    clue: t("Le numéro du billet se lit dans les deux sens.", "The ticket number reads both ways."),
    site: field("recover", point(1300, 380, "Talon de billet", "Ticket stub"),
      t("Récupérer « Talon de billet » au repère « Billet magique ».", "Collect the ticket stub at Magic ticket."),
      t("Tu emportes « Talon de billet ». La pièce en vitrine reste sur place.", "You take the ticket stub. The exhibit stays in its case."), "lamp"),
    question: t("Quelle piste suivre pour « La place hors champ » ?", "Which lead should you follow for “Seat out of frame”?"),
    paths: [
      route("booth", t("Échanger le talon au guichet", "Exchange the stub at the booth"),
        t("Le trajet passe par « Bobine de film » et prend fin au repère « Cabine de projection ».", "The route passes Film reel and ends at Projection booth."),
        t("Le spectateur a retrouvé le bon côté de la salle.", "The viewer is back on the right side of the room."),
        point(1480, 550, "Fauteuils de droite", "Right stalls"),
        point(700, 790, "Bobine de film", "Film reel"),
        point(510, 550, "Cabine de projection", "Projection booth")),
      route("screen", t("Rendre la place à l’écran", "Return the seat to the screen"),
        t("Le trajet passe par « Affiche de la séance » et prend fin au repère « Passage dans l’écran ».", "The route passes Evening show poster and ends at Screen portal."),
        t("Le générique comporte un figurant de plus.", "An extra name has appeared in the credits."),
        point(510, 760, "Cornet de maïs", "Popcorn carton"),
        point(505, 285, "Affiche de la séance", "Evening show poster"),
        point(990, 335, "Passage dans l’écran", "Screen portal"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Talon de billet ».", "The case must stay intact. Use the ticket stub instead.")]
  });
}
