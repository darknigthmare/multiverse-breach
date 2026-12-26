export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-predator-badlands", universe: "Predator: Badlands", lead: "exhibit", recall: [1, 2],
    heroId: "dek_badlands", name: "Dek",
    itemId: "badlands_exile_mask", item: { name: t("Masque d’exilé", "Exile Mask") },
    source: "DLC/PredatorBadlands/data/expandedUniverses.js#dek_badlands",
    sourceRefs: ["DLC/PredatorBadlands/data/expandedUniverses.js#dek_badlands", "DLC/PredatorBadlands/data/expandedUniverses.js#badlands_exile_mask", "src/game/mosaicPlaceProfiles.js#Predator: Badlands"],
    contentFile: "DLC/PredatorBadlands/data/mosaicCharacterMissions.js",
    title: t("Orchidée de chasse", "Hunting orchid"),
    premise: t("Le ravin avale les traces.", "The ravine swallows tracks."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Orchidées du ravin ».", "Help me understand what is happening near Ravine orchids."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Orchidées du ravin ».", "The display case holds a clue. Look for Ravine orchids as well."),
    clue: t("Du pollen sur le masque.", "Pollen on the mask."),
    site: field("beacon", point(1510, 305, "Marque de piste", "Trail sign"),
      t("Poser « Marque de piste » au repère « Orchidées du ravin ».", "Place the trail sign at Ravine orchids."),
      t("« Marque de piste » · Le signal est visible depuis les deux chemins.", "Trail sign · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Orchidée de chasse » ?", "Which lead should you follow for “Hunting orchid”?"),
    paths: [
      route("cable", t("Consulter le terminal", "Read the terminal"),
        t("Itinéraire retenu. Rejoins « Réacteur arraché », puis « Griffes de la crête » et termine au repère « Terminal de la faille ».", "Route chosen. Go to Torn engine, then Ridge claws and finish at Rift terminal."),
        t("Dek distingue une piste.", "Dek spots tracks."),
        point(1300, 380, "Réacteur arraché", "Torn engine"),
        point(505, 285, "Griffes de la crête", "Ridge claws"),
        point(550, 1000, "Terminal de la faille", "Rift terminal")),
      route("spine", t("Observer la crête", "Watch the ridge"),
        t("Itinéraire retenu. Rejoins « Épave de recherche », puis « Grille du barrage » et termine au repère « Crête du gouffre ».", "Route chosen. Go to Wrecked research vessel, then Dam grille and finish at Chasm ridge."),
        t("Les fleurs se referment.", "Flowers close."),
        point(820, 550, "Épave de recherche", "Wrecked research vessel"),
        point(700, 790, "Grille du barrage", "Dam grille"),
        point(1480, 790, "Crête du gouffre", "Chasm ridge"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Orchidées du ravin ».", "Witnesses need to see the signal from Ravine orchids.")]
  });
}
