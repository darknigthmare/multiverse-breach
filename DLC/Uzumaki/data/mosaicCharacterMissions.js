export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-uzumaki", universe: "Uzumaki", lead: "field", recall: [2, 3],
    heroId: "kirie_uzumaki", name: "Kirie Goshima",
    itemId: "uzu_spiral_shell", item: { name: t("Coquille spirale", "Spiral shell") },
    source: "DLC/Uzumaki/data/expandedUniverses.js#kirie_uzumaki",
    sourceRefs: ["DLC/Uzumaki/data/expandedUniverses.js#kirie_uzumaki", "DLC/Uzumaki/data/expandedUniverses.js#uzu_spiral_shell", "src/game/mosaicPlaceProfiles.js#Uzumaki"],
    contentFile: "DLC/Uzumaki/data/mosaicCharacterMissions.js",
    title: t("Le tour de trop", "One more turn"),
    premise: t("La rive s’enroule.", "The shore coils."),
    request: t("Repère le centre.", "Find the centre."),
    dialogue: t("Commence par le repère « Étang à reflets ». Il faudra comparer ton constat avec la vitrine.", "Start at Reflecting pond. Check your findings against the exhibit."),
    clue: t("La coquille grandit.", "The shell grows."),
    site: field("scan", point(765, 325, "Reflet tordu", "Twisted reflection"),
      t("Examiner « Reflet tordu » au repère « Étang à reflets ».", "Inspect the twisted reflection at Reflecting pond."),
      t("L’eau tourne à rebours.", "Water spins backwards.")),
    question: t("Quelle piste suivre pour « Le tour de trop » ?", "Which lead should you follow for “One more turn”?"),
    paths: [
      route("whirl", t("Compter les remous", "Count ripples"),
        t("Itinéraire retenu. Rejoins « Cheminée du crématorium », puis « Canot en cale » et termine au repère « Remous de l’est ».", "Route chosen. Go to Crematorium chimney, then Beached boat and finish at East whirlpool."),
        t("Le centre descend.", "The centre sinks."),
        point(505, 285, "Cheminée du crématorium", "Crematorium chimney"),
        point(1480, 550, "Canot en cale", "Beached boat"),
        point(1450, 790, "Remous de l’est", "East whirlpool")),
      route("tower", t("Suivre le faisceau", "Follow the beam"),
        t("Itinéraire retenu. Rejoins « Entrepôt du bassin », puis « Maison longue » et termine au repère « Phare de Kurouzu ».", "Route chosen. Go to Basin store, then Row house and finish at Kurouzu lighthouse."),
        t("Le phare dessine la spirale.", "The lighthouse draws the spiral."),
        point(1150, 1030, "Entrepôt du bassin", "Basin store"),
        point(1120, 550, "Maison longue", "Row house"),
        point(990, 335, "Phare de Kurouzu", "Kurouzu lighthouse"))
    ],
    refused: [t("Fixer le centre", "Stare inside"),
      t("Il nous attirerait.", "It would draw us in.")]
  });
}
