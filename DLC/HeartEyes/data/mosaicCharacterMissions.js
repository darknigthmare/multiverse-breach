// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "drive-in", universe: "Heart Eyes", lead: "field", recall: [2, 3],
    heroId: "ally_mccabe_he", name: "Ally McCabe",
    itemId: "heart_eyes_mask_lens", item: { name: t("Lentille du masque", "Mask lens") },
    source: "DLC/HeartEyes/data/expandedUniverses.js#ally_mccabe_he",
    sourceRefs: ["DLC/HeartEyes/data/expandedUniverses.js#ally_mccabe_he", "src/game/heroes.js#heart_eyes_mask_lens", "src/game/mosaicPlaceProfiles.js#Heart Eyes"],
    contentFile: "DLC/HeartEyes/data/mosaicCharacterMissions.js",
    title: t("Double séance", "Double feature"),
    premise: t("Un deuxième cœur apparaît sur l’écran vide.", "A second heart appears on the empty screen."),
    request: t("Regarde ce qui reste à l’écran quand la cabine est éteinte.", "See what stays on the screen when the booth goes dark."),
    dialogue: t("Commence par le repère « Feu rose ». La vitrine permettra de vérifier ton intuition.", "Start at Pink floodlight. The exhibit will let you test your theory."),
    clue: t("La lentille montre une rangée de phares inversés.", "The lens shows a reversed row of headlights."),
    site: field("recover", point(1380, 660, "Cache de projection", "Projector shutter"),
      t("Récupérer « Cache de projection » au repère « Feu rose ».", "Collect the projector shutter at Pink floodlight."),
      t("Tu emportes « Cache de projection ». La pièce en vitrine reste sur place.", "You take the projector shutter. The exhibit stays in its case."), "reflector"),
    question: t("Quelle piste suivre pour « Double séance » ?", "Which lead should you follow for “Double feature”?"),
    paths: [
      route("cafe", t("Comparer les néons du café", "Compare the café lights"),
        t("Le trajet passe par « Stand de maïs soufflé » et prend fin au repère « Café du cinéma ».", "The route passes Popcorn stand and ends at Drive-in cafe."),
        t("Le reflet provenait de la vitrine du café.", "It was a reflection from the café window."),
        point(1420, 550, "Taxi doré", "Golden taxi"),
        point(1120, 550, "Stand de maïs soufflé", "Popcorn stand"),
        point(490, 550, "Café du cinéma", "Drive-in cafe")),
      route("projector", t("Recadrer le faisceau du projecteur", "Realign the projector beam"),
        t("Le trajet passe par « Guichet du cinéma » et prend fin au repère « Projecteur de films ».", "The route passes Drive-in ticket booth and ends at Film projector."),
        t("Les deux moitiés du cœur se rejoignent.", "The halves of the heart meet again."),
        point(1450, 790, "Berline rose", "Rose sedan"),
        point(505, 285, "Guichet du cinéma", "Drive-in ticket booth"),
        point(1080, 1040, "Projecteur de films", "Film projector"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Cache de projection ».", "The case must stay intact. Use the projector shutter instead.")]
  });
}
