// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "heart-tea", universe: "H2G2", lead: "commission", recall: [2, 3],
    heroId: "arthur_dent_h2g2", name: "Arthur Dent",
    itemId: "h2g2_guide",
    item: { name: t("Guide du voyageur galactique", "Hitchhiker’s Guide"),
      inspection: t("Comparer les deux onglets du Guide dans la vitrine.", "Compare the two tabs on the Guide in the display case.") },
    source: "DLC/H2G2/data/expandedUniverses.js#arthur_dent_h2g2",
    sourceRefs: ["DLC/H2G2/data/expandedUniverses.js#arthur_dent_h2g2",
      "DLC/H2G2/data/expandedUniverses.js#h2g2_guide",
      "src/game/mosaicPlaceProfiles.js#H2G2"],
    contentFile: "DLC/H2G2/data/mosaicCharacterMissions.js",
    title: t("Correspondance pour le thé", "A connection for tea"),
    premise: t("Le Cœur en Or a inscrit une tasse de thé au tableau des départs. La tasse est déjà en retard.", "The Heart of Gold has put a cup of tea on the departures board. The cup is already late."),
    request: t("Je voulais du thé en cabine. Le vaisseau m’a attribué un siège côté hublot.", "I asked for tea in my cabin. The ship gave me a window seat."),
    dialogue: t("La machine a avalé ma monnaie et demandé combien de bagages accompagnent le lait.", "The machine took my change and asked how many bags the milk was checking in."),
    clue: t("Une goutte de thé sur l’écran active les onglets Boissons et Destinations en même temps.", "A drop of tea on the screen selects Drinks and Destinations at the same time."),
    site: field("recover", point(820, 550, "Molette de cabine", "Cabin dial"),
      t("Déclipser la molette de la console d’improbabilité.", "Unclip the dial from the improbability console."),
      t("Un cran sépare le service en chambre du départ interstellaire.", "One click separates room service from interstellar departure."), "rotor"),
    question: t("À quel service rendre la commande ?", "Which service should handle the order?"),
    paths: [
      route("radio", t("Annuler le vol au récepteur spatial.", "Cancel the flight at the space receiver."),
        t("La tour de contrôle rend son créneau au prochain vaisseau et met le thé en attente.", "Space traffic control gives the next ship its slot and puts the tea on hold."),
        t("J’ai droit à une indemnité de retard. Un biscuit, paraît-il.", "I’m entitled to compensation for the delay. A biscuit, apparently."),
        point(1180, 580, "Carte des orbites", "Orbit chart"),
        point(990, 335, "Soleil de poche", "Pocket sun"),
        point(765, 325, "Récepteur spatial", "Space receiver")),
      route("cup", t("Recaler le distributeur sur la tasse de quart.", "Align the dispenser with the watch officer’s cup."),
        t("La tasse arrive à destination après un voyage de douze centimètres.", "The cup reaches its destination after a twelve-centimeter journey."),
        t("C’est presque du thé. Pour la première fois, il est encore chaud.", "It’s nearly tea. For once it’s still hot."),
        point(490, 580, "Porte stellaire", "Star door"),
        point(700, 790, "Distributeur", "Dispenser"),
        point(470, 1020, "Tasse de quart", "Watch officer’s cup"))
    ],
    refused: [t("Envoyer le vaisseau chercher du lait.", "Send the ship out for milk."),
      t("Le lait a déjà enregistré ses bagages.", "The milk has already checked its bags.")]
  });
}
