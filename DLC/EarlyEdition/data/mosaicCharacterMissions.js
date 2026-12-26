// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "tomorrow-edition", universe: "Early Edition", lead: "exhibit", recall: [1, 2],
    heroId: "gary_hobson", name: "Gary Hobson",
    itemId: "ee_tomorrow_paper", item: { name: t("Journal de demain", "Tomorrow’s paper") },
    source: "DLC/EarlyEdition/data/expandedUniverses.js#gary_hobson",
    sourceRefs: ["DLC/EarlyEdition/data/expandedUniverses.js#gary_hobson", "DLC/EarlyEdition/data/expandedUniverses.js#ee_tomorrow_paper", "src/game/mosaicPlaceProfiles.js#Early Edition"],
    contentFile: "DLC/EarlyEdition/data/mosaicCharacterMissions.js",
    title: t("La brève de demain", "Tomorrow’s headline"),
    premise: t("Demain, le dernier métro partira sans son conducteur.", "Tomorrow the last train leaves without its driver."),
    request: t("J’ai une édition d’avance et trois minutes pour changer la fin.", "I have tomorrow’s edition and three minutes to change the ending."),
    dialogue: t("La vitrine garde un indice. Regarde aussi du côté de « Distributeur de journaux ».", "The display case holds a clue. Check Newspaper vending box as well."),
    clue: t("Un cadran de gare remplace la date du journal.", "A station clock has replaced the date on the paper."),
    site: field("recover", point(490, 550, "Épreuve du journal", "Newspaper proof"),
      t("Récupérer « Épreuve du journal » au repère « Distributeur de journaux ».", "Collect the newspaper proof at Newspaper vending box."),
      t("Tu emportes « Épreuve du journal ». La pièce en vitrine reste sur place.", "You take the newspaper proof. The exhibit stays in its case."), "reflector"),
    question: t("Quelle piste suivre pour « La brève de demain » ?", "Which lead should you follow for “Tomorrow’s headline”?"),
    paths: [
      route("pub", t("Prévenir les habitués du bar", "Warn the regulars at the bar"),
        t("Le trajet passe par « Boîte aux lettres » et prend fin au repère « Bar McGinty’s ».", "The route passes Street mailbox and ends at McGinty’s bar."),
        t("Un habitué va chercher le conducteur.", "A regular goes to find the driver."),
        point(990, 335, "Poutre du métro", "Elevated rail girder"),
        point(550, 1000, "Boîte aux lettres", "Street mailbox"),
        point(765, 325, "Bar McGinty’s", "McGinty’s bar")),
      route("booth", t("Appeler la gare depuis la cabine", "Call the station from the booth"),
        t("Le trajet passe par « Taxi de Chicago » et prend fin au repère « Cabine téléphonique ».", "The route passes Chicago cab and ends at Phone booth."),
        t("Le départ est repoussé de trois minutes.", "Departure is delayed by three minutes."),
        point(1380, 660, "Borne d’incendie", "Fire hydrant"),
        point(490, 790, "Taxi de Chicago", "Chicago cab"),
        point(1080, 1040, "Cabine téléphonique", "Phone booth"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Épreuve du journal ».", "The case must stay intact. Use the newspaper proof instead.")]
  });
}
