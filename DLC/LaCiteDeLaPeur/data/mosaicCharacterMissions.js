export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-la-cite-de-la-peur", universe: "La Cite de la Peur", lead: "field", recall: [2, 3],
    heroId: "odile_deray", name: "Odile Deray",
    itemId: "cite_peur_sigil", item: { name: t("Faucille de Red Is Dead", "Red Is Dead sickle") },
    source: "DLC/LaCiteDeLaPeur/data/expandedUniverses.js#odile_deray",
    sourceRefs: ["DLC/LaCiteDeLaPeur/data/expandedUniverses.js#odile_deray", "DLC/LaCiteDeLaPeur/data/loreItemOverrides.js#Faucille de Red Is Dead", "src/game/mosaicPlaceProfiles.js#La Cite de la Peur"],
    contentFile: "DLC/LaCiteDeLaPeur/data/mosaicCharacterMissions.js",
    title: t("Projection privée", "Private screening"),
    premise: t("La fin du film manque.", "The ending is missing."),
    request: t("Retrouve le dernier plan.", "Find the last shot."),
    dialogue: t("Commence par le repère « Affiche de séance ». Il faudra comparer ton constat avec la vitrine.", "Start at Screening poster. Check your findings against the exhibit."),
    clue: t("Une pellicule entoure le manche.", "Film winds around the handle."),
    site: field("recover", point(1120, 550, "Bobine promotionnelle", "Promo reel"),
      t("Récupérer « Bobine promotionnelle » au repère « Affiche de séance ».", "Collect the promo reel at Screening poster."),
      t("Le clap indique un bateau.", "The slate mentions a boat."), "probe"),
    question: t("Quelle piste suivre pour « Projection privée » ?", "Which lead should you follow for “Private screening”?"),
    paths: [
      route("booth", t("Remonter la copie", "Splice the print"),
        t("Itinéraire retenu. Rejoins « Guidage de la file », puis « Panneau d’entrée » et termine au repère « Cabine du Palais ».", "Route chosen. Go to Queue rail, then Entry sign and finish at Palais projection booth."),
        t("Le générique flotte enfin.", "The credits finally float."),
        point(490, 580, "Guidage de la file", "Queue rail"),
        point(505, 285, "Panneau d’entrée", "Entry sign"),
        point(820, 550, "Cabine du Palais", "Palais projection booth")),
      route("sail", t("Suivre la vedette", "Follow the star"),
        t("Itinéraire retenu. Rejoins « Palmeraie de la terrasse », puis « Réserve du quai » et termine au repère « Voilier du vieux port ».", "Route chosen. Go to Terrace palms, then Dock stores and finish at Old port sailboat."),
        t("Le capitaine gardait la scène.", "The captain kept the scene."),
        point(1510, 305, "Palmeraie de la terrasse", "Terrace palms"),
        point(1080, 1040, "Réserve du quai", "Dock stores"),
        point(1450, 790, "Voilier du vieux port", "Old port sailboat"))
    ],
    refused: [t("Raconter la fin", "Spoil the ending"),
      t("Et les entrées ?", "What about ticket sales?")]
  });
}
