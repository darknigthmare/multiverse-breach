export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-smurfs", universe: "The Smurfs", lead: "field", recall: [2, 3],
    heroId: "papa_smurf", name: "Papa Smurf",
    itemId: "smurfs_sarsaparilla", item: { name: t("Ration de salsepareille", "Sarsaparilla Ration") },
    source: "DLC/TheSmurfs/data/expandedUniverses.js#papa_smurf",
    sourceRefs: ["DLC/TheSmurfs/data/expandedUniverses.js#papa_smurf", "DLC/TheSmurfs/data/expandedUniverses.js#Ration de salsepareille", "src/game/mosaicPlaceProfiles.js#The Smurfs"],
    contentFile: "DLC/TheSmurfs/data/mosaicCharacterMissions.js",
    title: t("Festin bleu", "Blue feast"),
    premise: t("La salsepareille manque.", "Sarsaparilla runs short."),
    request: t("Vérifie la piste « Fleur guide » et reviens me raconter ce que tu as vu.", "Check the “Guide flower” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Haie fleurie ». Il faudra comparer ton constat avec la vitrine.", "Start at Flower hedge. Check your findings against the exhibit."),
    clue: t("Une feuille fraîche.", "A fresh leaf."),
    site: field("beacon", point(1300, 380, "Fleur guide", "Guide flower"),
      t("Poser « Fleur guide » au repère « Haie fleurie ».", "Place the guide flower at Flower hedge."),
      t("« Fleur guide » · Le signal est visible depuis les deux chemins.", "Guide flower · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Festin bleu » ?", "Which lead should you follow for “Blue feast”?"),
    paths: [
      route("gold", t("Guider les cuisiniers", "Guide the cooks"),
        t("Itinéraire retenu. Rejoins « Bouquet du sud », puis « Logis mauve » et termine au repère « Cuisine du gué ».", "Route chosen. Go to South bouquet, then Purple home and finish at Kitchen by the ford."),
        t("La soupe mijote.", "Soup simmers."),
        point(1420, 790, "Bouquet du sud", "South bouquet"),
        point(1120, 550, "Logis mauve", "Purple home"),
        point(1510, 305, "Cuisine du gué", "Kitchen by the ford")),
      route("bell", t("Appeler les cueilleurs", "Call the pickers"),
        t("Itinéraire retenu. Rejoins « Bardanes », puis « Grande maison de la clairière » et termine au repère « Maison des clochettes ».", "Route chosen. Go to Burdocks, then Large mushroom house in the clearing and finish at Bell house."),
        t("Le panier déborde.", "The basket overflows."),
        point(550, 1000, "Bardanes", "Burdocks"),
        point(765, 325, "Grande maison de la clairière", "Large mushroom house in the clearing"),
        point(505, 285, "Maison des clochettes", "Bell house"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Haie fleurie ».", "Witnesses need to see the signal from Flower hedge.")]
  });
}
