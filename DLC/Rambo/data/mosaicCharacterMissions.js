export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-rambo", universe: "Rambo", lead: "exhibit", recall: [1, 2],
    heroId: "john_rambo", name: "John Rambo",
    itemId: "rambo_survival_knife", item: { name: t("Couteau de survie de Rambo", "Rambo Survival Knife") },
    source: "DLC/Rambo/data/expandedUniverses.js#john_rambo",
    sourceRefs: ["DLC/Rambo/data/expandedUniverses.js#john_rambo", "DLC/Rambo/data/expandedUniverses.js#Couteau de survie de Rambo", "src/game/mosaicPlaceProfiles.js#Rambo"],
    contentFile: "DLC/Rambo/data/mosaicCharacterMissions.js",
    title: t("Piste de Hope", "Hope trail"),
    premise: t("La piste s’effondre.", "The trail collapses."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Grumes ».", "Help me understand what is happening near Logs."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Grumes ».", "The display case holds a clue. Look for Logs as well."),
    clue: t("Des copeaux frais.", "Fresh shavings."),
    site: field("secure", point(510, 550, "Grume instable", "Loose log"),
      t("Sécuriser « Grume instable » au repère « Grumes ».", "Secure the loose log at Logs."),
      t("« Grume instable » · La voie est sûre. Les deux itinéraires sont praticables.", "Loose log · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Piste de Hope » ?", "Which lead should you follow for “Hope trail”?"),
    paths: [
      route("falls", t("Traverser la cascade", "Cross the falls"),
        t("Itinéraire retenu. Rejoins « Vigie du versant », puis « Véhicule forestier » et termine au repère « Cascade de Hope ».", "Route chosen. Go to Hillside lookout, then Forestry truck and finish at Hope falls."),
        t("L’eau efface les pas.", "Water erases tracks."),
        point(1510, 305, "Vigie du versant", "Hillside lookout"),
        point(1480, 550, "Véhicule forestier", "Forestry truck"),
        point(1120, 550, "Cascade de Hope", "Hope falls")),
      route("cabin", t("Atteindre l’abri", "Reach the shelter"),
        t("Itinéraire retenu. Rejoins « Souche », puis « Entrée de mine » et termine au repère « Abri de bûcheron ».", "Route chosen. Go to Stump, then Mine entrance and finish at Logger’s shelter."),
        t("Rambo souffle enfin.", "Rambo rests."),
        point(1120, 790, "Souche", "Stump"),
        point(820, 550, "Entrée de mine", "Mine entrance"),
        point(550, 1000, "Abri de bûcheron", "Logger’s shelter"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Grumes » doit rester sûr.", "The route past Logs must stay safe.")]
  });
}
