export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-digital-circus", universe: "Digital Circus", lead: "exhibit", recall: [1, 2],
    heroId: "pomni", name: "Pomni",
    itemId: "pomni_hat", item: { name: t("Chapeau de Pomni", "Pomni's Jester Hat") },
    source: "DLC/DigitalCircus/data/heroes.js#pomni",
    sourceRefs: ["DLC/DigitalCircus/data/heroes.js#pomni", "DLC/DigitalCircus/data/heroes.js#pomni_hat", "src/game/mosaicPlaceProfiles.js#Digital Circus"],
    contentFile: "DLC/DigitalCircus/data/mosaicCharacterMissions.js",
    title: t("Sortie gagnante", "Winning exit"),
    premise: t("Pomni tourne en rond.", "Pomni goes in circles."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Grande roue ».", "Help me understand what is happening near Ferris wheel."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Grande roue ».", "The display case holds a clue. Look for Ferris wheel as well."),
    clue: t("Un ticket dépasse.", "One ticket protrudes."),
    site: field("repair", point(410, 545, "Compteur de tours", "Lap counter"),
      t("Réparer « Compteur de tours » au repère « Grande roue ».", "Repair the lap counter at Ferris wheel."),
      t("« Compteur de tours » · Le mécanisme repart.", "Lap counter · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Sortie gagnante » ?", "Which lead should you follow for “Winning exit”?"),
    paths: [
      route("ticket", t("Rendre le ticket", "Return the ticket"),
        t("Itinéraire retenu. Rejoins « Chapiteau des étoiles », puis « Canard de fête » et termine au repère « Guichet des billets ».", "Route chosen. Go to Starry big top, then Party duck and finish at Ticket booth."),
        t("Le guichet devient porte.", "The booth becomes a door."),
        point(820, 550, "Chapiteau des étoiles", "Starry big top"),
        point(1380, 660, "Canard de fête", "Party duck"),
        point(550, 1000, "Guichet des billets", "Ticket booth")),
      route("prize", t("Réclamer un lot", "Claim a prize"),
        t("Itinéraire retenu. Rejoins « Balle en équilibre », puis « Pyramide des formes » et termine au repère « Stand des lots ».", "Route chosen. Go to Balancing ball, then Shape pyramid and finish at Prize booth."),
        t("Un plan en peluche.", "A plush map."),
        point(1510, 305, "Balle en équilibre", "Balancing ball"),
        point(1300, 380, "Pyramide des formes", "Shape pyramid"),
        point(1480, 790, "Stand des lots", "Prize booth"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Grande roue » reste fragile.", "The mechanism at Ferris wheel is still fragile.")]
  });
}
