export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-la-casa-de-papel", universe: "La Casa de Papel", lead: "exhibit", recall: [1, 2],
    heroId: "professor_casa", name: "The Professor",
    itemId: "casa_papel_sigil", item: { name: t("Masque de Dalí", "Dalí mask") },
    source: "DLC/LaCasaDePapel/data/expandedUniverses.js#professor_casa",
    sourceRefs: ["DLC/LaCasaDePapel/data/expandedUniverses.js#professor_casa", "DLC/LaCasaDePapel/data/loreItemOverrides.js#Masque de Dali", "src/game/mosaicPlaceProfiles.js#La Casa de Papel"],
    contentFile: "DLC/LaCasaDePapel/data/mosaicCharacterMissions.js",
    title: t("Faux raccord", "False register"),
    premise: t("Les billets sortent dédoublés.", "Notes come out double printed."),
    request: t("Sauve le tirage.", "Save the print run."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Train de rouleaux ».", "The display case holds a clue. Look for Roller train as well."),
    clue: t("Deux moustaches décalées.", "Two misaligned moustaches."),
    site: field("repair", point(1300, 380, "Guide papier", "Paper guide"),
      t("Réparer « Guide papier » au repère « Train de rouleaux ».", "Repair the paper guide at Roller train."),
      t("Le papier glisse.", "Paper slips.")),
    question: t("Quelle piste suivre pour « Faux raccord » ?", "Which lead should you follow for “False register”?"),
    paths: [
      route("cabinet", t("Régler la cadence", "Adjust the speed"),
        t("Itinéraire retenu. Rejoins « Presse secondaire », puis « Ramettes en attente » et termine au repère « Armoire de contrôle ».", "Route chosen. Go to Secondary printing press, then Paper stacks and finish at Control cabinet."),
        t("Les visages se rejoignent.", "The faces line up."),
        point(990, 335, "Presse secondaire", "Secondary printing press"),
        point(550, 1000, "Ramettes en attente", "Paper stacks"),
        point(1150, 1030, "Armoire de contrôle", "Control cabinet")),
      route("rolls", t("Retendre le rouleau", "Tighten the roller"),
        t("Itinéraire retenu. Rejoins « Presse principale », puis « Bras de la presse » et termine au repère « Rouleaux de retour ».", "Route chosen. Go to Main press, then Press arm and finish at Return rollers."),
        t("La marge reste nette.", "The margin stays crisp."),
        point(620, 570, "Presse principale", "Main press"),
        point(1420, 550, "Bras de la presse", "Press arm"),
        point(1450, 790, "Rouleaux de retour", "Return rollers"))
    ],
    refused: [t("Lancer la série", "Start production"),
      t("Chaque billet nous trahirait.", "Every note would betray us.")]
  });
}
