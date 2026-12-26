export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "cold-spring", universe: "Minions", lead: "exhibit", recall: [1, 2],
    heroId: "kevin_minions", name: "Kevin",
    itemId: "minions_fart_gun", item: { name: t("Rayon gelant de Gru", "Gru’s freeze ray") },
    source: "DLC/Minions/data/expandedUniverses.js#kevin_minions",
    sourceRefs: ["DLC/Minions/data/expandedUniverses.js#kevin_minions", "DLC/Minions/data/expandedUniverses.js#minions_fart_gun", "src/game/mosaicPlaceProfiles.js#Minions"],
    contentFile: "DLC/Minions/data/mosaicCharacterMissions.js",
    title: t("Givre au plafond", "Frost on the ceiling"),
    premise: t("Une pluie de glaçons tombe sur les établis.", "Ice cubes rain down on the benches."),
    request: t("Vite, trouve où fixer le collier avant le prochain tir.", "Quick, find where to fit the collar before the next shot."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Perceuse sur établi ».", "The display case holds a clue. Look for Bench drill as well."),
    clue: t("Le canon porte une fine croûte bleue.", "The barrel has a thin blue crust."),
    site: field("recover", point(1120, 550, "Collier de dégivrage", "De-icing collar"),
      t("Récupérer « Collier de dégivrage » au repère « Perceuse sur établi ».", "Collect the de-icing collar at Bench drill."),
      t("Sous le givre, le collier est encore chaud.", "The collar is still warm under the frost."), "brace"),
    question: t("Quelle piste suivre pour « Givre au plafond » ?", "Which lead should you follow for “Frost on the ceiling”?"),
    paths: [
      route("rocket", t("Protéger la bouche du lanceur", "Shield the launcher nozzle"),
        t("Itinéraire retenu. Rejoins « Palettes de fret », puis « Bobines jumelles » et termine au repère « Lanceur du repaire ».", "Route chosen. Go to Cargo pallets, then Twin coils and finish at Hideout launcher."),
        t("La banane d’essai est ressortie entière.", "The test banana came out in one piece."),
        point(1510, 305, "Palettes de fret", "Cargo pallets"),
        point(410, 545, "Bobines jumelles", "Twin coils"),
        point(820, 550, "Lanceur du repaire", "Hideout launcher")),
      route("pipes", t("Isoler le coude des conduites", "Insulate the pipe bend"),
        t("Itinéraire retenu. Rejoins « Tabourets hauts », puis « Ampoule témoin » et termine au repère « Conduites coudées ».", "Route chosen. Go to Tall stools, then Signal bulb and finish at Elbow pipes."),
        t("Plus une goutte sur les tabourets.", "Not a drop on the stools."),
        point(1420, 790, "Tabourets hauts", "Tall stools"),
        point(470, 1020, "Ampoule témoin", "Signal bulb"),
        point(1150, 1030, "Conduites coudées", "Elbow pipes"))
    ],
    refused: [t("Congeler le collier", "Freeze the collar"),
      t("Le collier doit rester chaud pour fondre la glace.", "The collar has to stay warm enough to melt the ice.")]
  });
}
