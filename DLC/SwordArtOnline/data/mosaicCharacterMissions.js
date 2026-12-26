export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-sword-art-online", universe: "Sword Art Online", lead: "exhibit", recall: [1, 2],
    heroId: "kirito_sao", name: "Kirito",
    itemId: "elucidator_sao", item: { name: t("Elucidator", "Elucidator") },
    source: "DLC/SwordArtOnline/data/requestedUniverseWave.js#kirito_sao",
    sourceRefs: ["DLC/SwordArtOnline/data/requestedUniverseWave.js#kirito_sao", "DLC/SwordArtOnline/data/requestedUniverseWave.js#elucidator_sao", "src/game/mosaicPlaceProfiles.js#Sword Art Online"],
    contentFile: "DLC/SwordArtOnline/data/mosaicCharacterMissions.js",
    title: t("Groupe perdu", "Lost party"),
    premise: t("Un joueur manque.", "One player missing."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Fontaine du Départ ».", "Help me understand what is happening near Starting fountain."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Fontaine du Départ ».", "The display case holds a clue. Look for Starting fountain as well."),
    clue: t("Une invite clignote.", "An invitation flashes."),
    site: field("beacon", point(990, 335, "Marque de guilde", "Guild marker"),
      t("Poser « Marque de guilde » au repère « Fontaine du Départ ».", "Place the guild marker at Starting fountain."),
      t("« Marque de guilde » · Le signal est visible depuis les deux chemins.", "Guild marker · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Groupe perdu » ?", "Which lead should you follow for “Lost party”?"),
    paths: [
      route("tavern", t("Attendre à l’auberge", "Wait at the inn"),
        t("Itinéraire retenu. Rejoins « Boulangerie du palier », puis « Bouquet du virage » et termine au repère « Auberge de la place ».", "Route chosen. Go to Landing bakery, then Corner flowers and finish at Square inn."),
        t("Le retardataire entre.", "Latecomer arrives."),
        point(1480, 550, "Boulangerie du palier", "Landing bakery"),
        point(505, 285, "Bouquet du virage", "Corner flowers"),
        point(490, 550, "Auberge de la place", "Square inn")),
      route("tower", t("Sonner le rassemblement", "Ring the assembly bell"),
        t("Itinéraire retenu. Rejoins « Guérite du marché », puis « Étal de fruits » et termine au repère « Clocher de la place ».", "Route chosen. Go to Market booth, then Fruit stall and finish at Town square bell tower."),
        t("Kirito retrouve son groupe.", "Kirito regroups."),
        point(1480, 790, "Guérite du marché", "Market booth"),
        point(1150, 1030, "Étal de fruits", "Fruit stall"),
        point(765, 325, "Clocher de la place", "Town square bell tower"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Fontaine du Départ ».", "Witnesses need to see the signal from Starting fountain.")]
  });
}
