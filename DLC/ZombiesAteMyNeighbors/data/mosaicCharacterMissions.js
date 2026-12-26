export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-zombies-ate-my-neighbors", universe: "Zombies Ate My Neighbors", lead: "exhibit", recall: [1, 2],
    heroId: "zeke_zamn", name: "Zeke",
    itemId: "zombies_neighbors_sigil", item: { name: t("Pistolet à eau", "Water pistol") },
    source: "DLC/ZombiesAteMyNeighbors/data/expandedUniverses.js#zeke_zamn",
    sourceRefs: ["DLC/ZombiesAteMyNeighbors/data/expandedUniverses.js#zeke_zamn", "DLC/ZombiesAteMyNeighbors/data/loreItemOverrides.js#Pistolet a eau", "src/game/mosaicPlaceProfiles.js#Zombies Ate My Neighbors"],
    contentFile: "DLC/ZombiesAteMyNeighbors/data/mosaicCharacterMissions.js",
    title: t("Voisinage humide", "Wet neighbours"),
    premise: t("Les voisins appellent à l’aide.", "Neighbours call for help."),
    request: t("Relance l’arrosage.", "Restart the sprinkler."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Arroseur oscillant ».", "The display case holds a clue. Look for Sprinkler as well."),
    clue: t("Réservoir vide.", "Empty tank."),
    site: field("repair", point(470, 1020, "Tuyau percé", "Leaky hose"),
      t("Réparer « Tuyau percé » au repère « Arroseur oscillant ».", "Repair the leaky hose at Sprinkler."),
      t("Le tuyau fuit.", "The hose leaks.")),
    question: t("Quelle piste suivre pour « Voisinage humide » ?", "Which lead should you follow for “Wet neighbours”?"),
    paths: [
      route("pool", t("Pomper la piscine", "Drain the pool"),
        t("Itinéraire retenu. Rejoins « Tondeuse arrêtée », puis « Barbecue de jardin » et termine au repère « Piscine des voisins ».", "Route chosen. Go to Stalled mower, then Barbecue and finish at Neighbors’ pool."),
        t("Le jet dégage la rue.", "The jet clears the street."),
        point(490, 580, "Tondeuse arrêtée", "Stalled mower"),
        point(1300, 380, "Barbecue de jardin", "Barbecue"),
        point(820, 550, "Piscine des voisins", "Neighbors’ pool")),
      route("float", t("Flotter au secours", "Float to the rescue"),
        t("Itinéraire retenu. Rejoins « Palissade de la piscine », puis « Remise de la piscine » et termine au repère « Bouée du jardin ».", "Route chosen. Go to Pool fence, then Pool shed and finish at Garden float."),
        t("Le voisin embarque.", "The neighbour climbs aboard."),
        point(700, 790, "Palissade de la piscine", "Pool fence"),
        point(1510, 305, "Remise de la piscine", "Pool shed"),
        point(980, 790, "Bouée du jardin", "Garden float"))
    ],
    refused: [t("Tondre la pelouse", "Mow the lawn"),
      t("Les zombies arrivent.", "Zombies incoming.")]
  });
}
