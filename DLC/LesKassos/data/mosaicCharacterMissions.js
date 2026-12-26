export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-les-kassos", universe: "Les Kassos", lead: "exhibit", recall: [1, 2],
    heroId: "les_kassos_l_assistante_sociale", name: "L’Assistante sociale",
    itemId: "les_kassos_appointment_ticket", item: { name: t("Ticket de rendez-vous", "Appointment Ticket") },
    source: "DLC/LesKassos/data/canonRosterWavePartL.js#L’Assistante sociale",
    sourceRefs: ["DLC/LesKassos/data/canonRosterWavePartL.js#L’Assistante sociale", "DLC/LesKassos/data/canonRosterWavePartL.js#Appointment Ticket", "src/game/mosaicPlaceProfiles.js#Les Kassos"],
    contentFile: "DLC/LesKassos/data/mosaicCharacterMissions.js",
    title: t("Encore vous ?", "You again?"),
    premise: t("Tous les tickets affichent zéro.", "Every ticket reads zero."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Distributeur de tickets ».", "Help me understand what is happening near Ticket dispenser."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Distributeur de tickets ».", "The display case holds a clue. Look for Ticket dispenser as well."),
    clue: t("Une perforation double.", "A double punch."),
    site: field("repair", point(490, 550, "Rouleau numéroté", "Number roll"),
      t("Réparer « Rouleau numéroté » au repère « Distributeur de tickets ».", "Repair the number roll at Ticket dispenser."),
      t("« Rouleau numéroté » · Le mécanisme repart.", "Number roll · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Encore vous ? » ?", "Which lead should you follow for “You again?”?"),
    paths: [
      route("number", t("Relancer les numéros", "Restart the numbers"),
        t("Itinéraire retenu. Rejoins « Canapé sur roulettes », puis « Bureau de service » et termine au repère « Afficheur de numéros ».", "Route chosen. Go to Wheeled sofa, then Service desk and finish at Number display."),
        t("Le un revient.", "One returns."),
        point(700, 790, "Canapé sur roulettes", "Wheeled sofa"),
        point(470, 1020, "Bureau de service", "Service desk"),
        point(820, 550, "Afficheur de numéros", "Number display")),
      route("counter", t("Appeler les noms", "Call names"),
        t("Itinéraire retenu. Rejoins « Horloge à balancier », puis « Panneau d’affichage » et termine au repère « Guichet vitré ».", "Route chosen. Go to Pendulum clock, then Notice board and finish at Glazed counter."),
        t("La file défile.", "The queue moves."),
        point(1150, 1030, "Horloge à balancier", "Pendulum clock"),
        point(1510, 305, "Panneau d’affichage", "Notice board"),
        point(1300, 380, "Guichet vitré", "Glazed counter"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Distributeur de tickets » reste fragile.", "The mechanism at Ticket dispenser is still fragile.")]
  });
}
