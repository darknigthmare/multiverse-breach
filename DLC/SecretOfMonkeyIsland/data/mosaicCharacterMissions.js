export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-secret-of-monkey-island", universe: "Secret of Monkey Island", lead: "exhibit", recall: [1, 2],
    heroId: "guybrush_threepwood", name: "Guybrush Threepwood",
    itemId: "monkey_island_sigil", item: { name: t("Poulet en caoutchouc avec poulie", "Rubber chicken with a pulley") },
    source: "DLC/SecretOfMonkeyIsland/data/expandedUniverses.js#guybrush_threepwood",
    sourceRefs: ["DLC/SecretOfMonkeyIsland/data/expandedUniverses.js#guybrush_threepwood", "DLC/SecretOfMonkeyIsland/data/loreItemOverrides.js#Poulet en caoutchouc avec poulie", "src/game/mosaicPlaceProfiles.js#Secret of Monkey Island"],
    contentFile: "DLC/SecretOfMonkeyIsland/data/mosaicCharacterMissions.js",
    title: t("Tarif volaille", "Poultry fare"),
    premise: t("Le passage coûte un poulet.", "Crossing costs one chicken."),
    request: t("Négocie mon retour.", "Negotiate my return."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Chantier de marine ».", "The display case holds a clue. Look for Shipyard as well."),
    clue: t("Une plume en gomme.", "A rubber feather."),
    site: field("recover", point(505, 285, "Anneau de cordage", "Rope ring"),
      t("Récupérer « Anneau de cordage » au repère « Chantier de marine ».", "Collect the rope ring at Shipyard."),
      t("Le tarif varie à marée basse.", "Fares change at low tide."), "brace"),
    question: t("Quelle piste suivre pour « Tarif volaille » ?", "Which lead should you follow for “Poultry fare”?"),
    paths: [
      route("dinghy", t("Louer le canot", "Hire the dinghy"),
        t("Itinéraire retenu. Rejoins « Taverne de la houle », puis « Comptoir aux épices » et termine au repère « Youyou du mouillage haut ».", "Route chosen. Go to Rolling tide tavern, then Spice counter and finish at Upper mooring dinghy."),
        t("Le poulet rame bien.", "The chicken rows well."),
        point(820, 550, "Taverne de la houle", "Rolling tide tavern"),
        point(1510, 305, "Comptoir aux épices", "Spice counter"),
        point(990, 335, "Youyou du mouillage haut", "Upper mooring dinghy")),
      route("tower", t("Attendre la marée", "Wait for the tide"),
        t("Itinéraire retenu. Rejoins « Maison des étoffes », puis « Réserve de mélasse » et termine au repère « Horloge de la vigie ».", "Route chosen. Go to Cloth house, then Molasses store and finish at Lookout clock."),
        t("Traversée gratuite à midi.", "Free passage at noon."),
        point(550, 1000, "Maison des étoffes", "Cloth house"),
        point(1150, 1030, "Réserve de mélasse", "Molasses store"),
        point(1120, 550, "Horloge de la vigie", "Lookout clock"))
    ],
    refused: [t("Cuire le poulet", "Cook the chicken"),
      t("Ça sent le pneu.", "Smells like tyres.")]
  });
}
