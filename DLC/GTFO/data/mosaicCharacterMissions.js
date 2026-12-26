export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-gtfo", universe: "GTFO", lead: "exhibit", recall: [1, 2],
    heroId: "gtfo_woods", name: "Woods",
    itemId: "gtfo_bio_tracker", item: { name: t("Détecteur de signatures", "Bio Tracker") },
    source: "DLC/GTFO/data/canonRosterWavePartI.js#Woods",
    sourceRefs: ["DLC/GTFO/data/canonRosterWavePartI.js#Woods", "DLC/GTFO/data/canonRosterWavePartI.js#Bio Tracker", "src/game/mosaicPlaceProfiles.js#GTFO"],
    contentFile: "DLC/GTFO/data/mosaicCharacterMissions.js",
    title: t("Étage dormant", "Sleeping floor"),
    premise: t("La sortie respire.", "The exit breathes."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Pupitre de scan ».", "Help me understand what is happening near Scan desk."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Pupitre de scan ».", "The display case holds a clue. Look for Scan desk as well."),
    clue: t("Des points immobiles.", "Still dots."),
    site: field("recover", point(410, 545, "Capteur passif", "Quiet sensor"),
      t("Récupérer « Capteur passif » au repère « Pupitre de scan ».", "Collect the quiet sensor at Scan desk."),
      t("« Capteur passif » · Objet en main. Transporte-le jusqu’au dernier repère.", "Quiet sensor · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Étage dormant » ?", "Which lead should you follow for “Sleeping floor”?"),
    paths: [
      route("iris", t("Attendre au sas", "Wait at the gate"),
        t("Itinéraire retenu. Rejoins « Colonnes de conservation », puis « Bloc d’énergie » et termine au repère « Porte à iris ».", "Route chosen. Go to Preservation columns, then Power block and finish at Iris door."),
        t("Le scan se termine.", "The scan ends."),
        point(505, 285, "Colonnes de conservation", "Preservation columns"),
        point(550, 1000, "Bloc d’énergie", "Power block"),
        point(820, 550, "Porte à iris", "Iris door")),
      route("lift", t("Descendre en silence", "Descend quietly"),
        t("Itinéraire retenu. Rejoins « Compresseur », puis « Faisceau de transfert » et termine au repère « Monte-charge ».", "Route chosen. Go to Compressor, then Transfer beam and finish at Freight lift."),
        t("Les dormeurs restent calmes.", "Sleepers stay quiet."),
        point(1150, 1030, "Compresseur", "Compressor"),
        point(1420, 550, "Faisceau de transfert", "Transfer beam"),
        point(1480, 790, "Monte-charge", "Freight lift"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Capteur passif » doit arriver à destination.", "The quiet sensor must reach its destination.")]
  });
}
