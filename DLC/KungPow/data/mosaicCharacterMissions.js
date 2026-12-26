export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "late-gong", universe: "Kung Pow", lead: "field", recall: [2, 3],
    heroId: "chosen_one_kungpow", name: "The Chosen One",
    itemId: "kp_tongue", item: { name: t("Cicatrice de la langue élue", "Chosen tongue scar") },
    source: "DLC/KungPow/data/expandedUniverses.js#chosen_one_kungpow",
    sourceRefs: ["DLC/KungPow/data/expandedUniverses.js#chosen_one_kungpow", "DLC/KungPow/data/expandedUniverses.js#kp_tongue", "src/game/mosaicPlaceProfiles.js#Kung Pow"],
    contentFile: "DLC/KungPow/data/mosaicCharacterMissions.js",
    title: t("Le troisième écho", "The third echo"),
    premise: t("Le gong répond deux fois au même coup.", "The gong answers a single blow twice."),
    request: t("Rapporte la peau du tambour là où l’écho se tait.", "Take the drumhead to where the echo falls silent."),
    dialogue: t("Commence par le repère « Tambour du dojo ». Il faudra comparer ton constat avec la vitrine.", "Start at Training drum. Check your findings against the exhibit."),
    clue: t("La marque forme deux arcs suivis d’un point.", "The mark shows two arcs followed by a dot."),
    site: field("recover", point(1110, 790, "Peau du tambour", "Drumhead"),
      t("Récupérer « Peau du tambour » au repère « Tambour du dojo ».", "Collect the drumhead at Training drum."),
      t("La peau vibre encore après le dernier écho.", "The skin still vibrates after the last echo."), "rotor"),
    question: t("Quelle piste suivre pour « Le troisième écho » ?", "Which lead should you follow for “The third echo”?"),
    paths: [
      route("gong", t("Étendre la peau près du gong", "Stretch the skin by the gong"),
        t("Itinéraire retenu. Rejoins « Chute occidentale », puis « Poteau de frappe » et termine au repère « Gong de bronze ».", "Route chosen. Go to Western cascade, then Training pads and finish at Bronze gong."),
        t("Un battement. Enfin un adversaire ponctuel.", "One beat. A punctual opponent at last."),
        point(490, 550, "Chute occidentale", "Western cascade"),
        point(1380, 660, "Poteau de frappe", "Training pads"),
        point(550, 1000, "Gong de bronze", "Bronze gong")),
      route("hall", t("Accorder le tambour au dojo", "Tune the drum in the dojo"),
        t("Itinéraire retenu. Rejoins « Chute orientale », puis « Poteau d’entraînement » et termine au repère « Dojo du Conseil ».", "Route chosen. Go to Eastern cascade, then Practice post and finish at Training hall."),
        t("L’écho attendra dehors pendant la leçon.", "The echo can wait outside during class."),
        point(1300, 380, "Chute orientale", "Eastern cascade"),
        point(490, 790, "Poteau d’entraînement", "Practice post"),
        point(820, 550, "Dojo du Conseil", "Training hall"))
    ],
    refused: [t("Frapper sans s’arrêter", "Strike without stopping"),
      t("Laisse mourir le premier son pour entendre le second.", "Let the first sound fade to hear the second.")]
  });
}
