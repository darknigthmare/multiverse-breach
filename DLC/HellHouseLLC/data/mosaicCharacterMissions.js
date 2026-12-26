// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "abaddon-reel", universe: "Hell House LLC", lead: "exhibit", recall: [1, 2],
    heroId: "alex_hellhouse", name: "Alex Taylor",
    itemId: "hhllc_camera", item: { name: t("Caméra de l’Abaddon", "Abaddon camera") },
    source: "DLC/HellHouseLLC/data/expandedUniverses.js#alex_hellhouse",
    sourceRefs: ["DLC/HellHouseLLC/data/expandedUniverses.js#alex_hellhouse", "DLC/HellHouseLLC/data/expandedUniverses.js#hhllc_camera", "src/game/mosaicPlaceProfiles.js#Hell House LLC"],
    contentFile: "DLC/HellHouseLLC/data/mosaicCharacterMissions.js",
    title: t("La porte dans le film", "The door on film"),
    premise: t("La caméra montre une porte derrière le dernier rang.", "The camera shows a door behind the back row."),
    request: t("Je veux savoir où cette porte donnerait dans le vrai sous-sol.", "I want to know where that door would lead in the real basement."),
    dialogue: t("La vitrine garde un indice. Regarde aussi du côté de « Projecteur oublié ».", "The display case holds a clue. Check Abandoned projector as well."),
    clue: t("Le cadre de la porte change à chaque image.", "The door frame changes with each frame of film."),
    site: field("recover", point(1480, 790, "Amorce de bobine", "Film leader"),
      t("Récupérer « Amorce de bobine » au repère « Projecteur oublié ».", "Collect the film leader at Abandoned projector."),
      t("Tu emportes « Amorce de bobine ». La pièce en vitrine reste sur place.", "You take the film leader. The exhibit stays in its case."), "rotor"),
    question: t("Quelle piste suivre pour « La porte dans le film » ?", "Which lead should you follow for “The door on film”?"),
    paths: [
      route("exit", t("Chercher la sortie au bout du couloir", "Look for the exit at the far end"),
        t("Le trajet passe par « Bouche de ventilation » et prend fin au repère « Plan de l’issue est ».", "The route passes Air vent and ends at East exit map."),
        t("La porte donne bien sur la rue.", "The door really does open onto the street."),
        point(820, 550, "Escalier de l’hôtel", "Hotel stairs"),
        point(1510, 305, "Bouche de ventilation", "Air vent"),
        point(1120, 550, "Plan de l’issue est", "East exit map")),
      route("plan", t("Superposer le cliché au plan", "Overlay the still on the plan"),
        t("Le trajet passe par « Placard d’entretien » et prend fin au repère « Plan du couloir ouest ».", "The route passes Janitor’s closet and ends at West hall map."),
        t("La prétendue porte est un angle du décor.", "The supposed door is a corner of the set."),
        point(1150, 1030, "Coffre des accessoires", "Prop chest"),
        point(410, 545, "Placard d’entretien", "Janitor’s closet"),
        point(505, 285, "Plan du couloir ouest", "West hall map"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Amorce de bobine ».", "The case must stay intact. Use the film leader instead.")]
  });
}
