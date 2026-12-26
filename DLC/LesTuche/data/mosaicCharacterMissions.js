// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "bouzolles-cup", universe: "Les Tuche", lead: "exhibit", recall: [1, 2],
    heroId: "jeff_tuche", name: "Jeff Tuche",
    itemId: "tuche_sigil", item: { name: t("Ticket de loterie", "Lottery ticket") },
    source: "DLC/LesTuche/data/expandedUniverses.js#jeff_tuche",
    sourceRefs: ["DLC/LesTuche/data/expandedUniverses.js#jeff_tuche", "src/game/heroes.js#tuche_sigil", "src/game/mosaicPlaceProfiles.js#Les Tuche"],
    contentFile: "DLC/LesTuche/data/mosaicCharacterMissions.js",
    title: t("La finale de Bouzolles", "Bouzolles final"),
    premise: t("Le match est suspendu pour cause de troisième mi-temps.", "The game is on hold for a third half."),
    request: t("Tu nous aides à départager les équipes avant que les frites refroidissent ?", "Can you break the tie before the chips go cold?"),
    dialogue: t("La vitrine garde un indice. Regarde aussi du côté de « Ballon du match ».", "The display case holds a clue. Check Football as well."),
    clue: t("Un score est griffonné au dos du billet.", "A score is scribbled on the back of the ticket."),
    site: field("recover", point(550, 1000, "Ballon dégonflé", "Flat ball"),
      t("Récupérer « Ballon dégonflé » au repère « Ballon du match ».", "Collect the flat ball at Football."),
      t("Tu emportes « Ballon dégonflé ». La pièce en vitrine reste sur place.", "You take the flat ball. The exhibit stays in its case."), "brace"),
    question: t("Quelle piste suivre pour « La finale de Bouzolles » ?", "Which lead should you follow for “Bouzolles final”?"),
    paths: [
      route("goal", t("Rejouer le penalty", "Retake the penalty"),
        t("Le trajet passe par « Chaussures de foot » et prend fin au repère « But du terrain de foot ».", "The route passes Football boots and ends at Football goal."),
        t("Le but compte double le dimanche.", "Goals count twice on Sundays."),
        point(490, 790, "Voiture de famille", "Red family car"),
        point(765, 325, "Chaussures de foot", "Football boots"),
        point(820, 550, "But du terrain de foot", "Football goal")),
      route("fries", t("Réunir les équipes à la friterie", "Call both teams to the chip stand"),
        t("Le trajet passe par « Drapeau de corner » et prend fin au repère « Friterie ».", "The route passes Corner flag and ends at Chip stand."),
        t("La coupe sera une grande barquette.", "The cup will be a large tray of chips."),
        point(1150, 1030, "Banc des remplaçants", "Substitutes’ bench"),
        point(1380, 660, "Drapeau de corner", "Corner flag"),
        point(1300, 380, "Friterie", "Chip stand"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Ballon dégonflé ».", "The case must stay intact. Use the flat ball instead.")]
  });
}
