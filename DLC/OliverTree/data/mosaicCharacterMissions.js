export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-oliver-tree", universe: "Oliver Tree", lead: "exhibit", recall: [1, 2],
    heroId: "oliver_tree", name: "Oliver Tree",
    itemId: "ot_turbo_scooter", item: { name: t("Trottinette turbo", "Turbo Scooter") },
    source: "DLC/OliverTree/data/expandedUniverses.js#oliver_tree",
    sourceRefs: ["DLC/OliverTree/data/expandedUniverses.js#oliver_tree", "DLC/OliverTree/data/expandedUniverses.js#ot_turbo_scooter", "src/game/mosaicPlaceProfiles.js#Oliver Tree"],
    contentFile: "DLC/OliverTree/data/mosaicCharacterMissions.js",
    title: t("Turbo rebond", "Turbo bounce"),
    premise: t("La trottinette rebondit.", "The scooter bounces."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Amortisseur de rampe ».", "Help me understand what is happening near Ramp shock absorber."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Amortisseur de rampe ».", "The display case holds a clue. Look for Ramp shock absorber as well."),
    clue: t("Un boulon saute.", "A bolt pops."),
    site: field("repair", point(550, 1000, "Amortisseur bleu", "Blue damper"),
      t("Réparer « Amortisseur bleu » au repère « Amortisseur de rampe ».", "Repair the blue damper at Ramp shock absorber."),
      t("« Amortisseur bleu » · Le mécanisme repart.", "Blue damper · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Turbo rebond » ?", "Which lead should you follow for “Turbo bounce”?"),
    paths: [
      route("ramp", t("Régler la rampe", "Adjust the ramp"),
        t("Itinéraire retenu. Rejoins « Poutres en attente », puis « Tas de gravats » et termine au repère « Rampe géante ».", "Route chosen. Go to Spare girders, then Rubble pile and finish at Giant ramp."),
        t("Oliver passe.", "Oliver clears it."),
        point(1150, 1030, "Poutres en attente", "Spare girders"),
        point(1130, 690, "Tas de gravats", "Rubble pile"),
        point(765, 325, "Rampe géante", "Giant ramp")),
      route("scooter", t("Tester le prototype", "Test the prototype"),
        t("Itinéraire retenu. Rejoins « Grille d’accès », puis « Monte-charge de retour » et termine au repère « Trottinette d’essai ».", "Route chosen. Go to Access gate, then Freight lift to the top and finish at Test scooter."),
        t("Un record tombe.", "A record falls."),
        point(1480, 790, "Grille d’accès", "Access gate"),
        point(1300, 380, "Monte-charge de retour", "Freight lift to the top"),
        point(1120, 550, "Trottinette d’essai", "Test scooter"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Amortisseur de rampe » reste fragile.", "The mechanism at Ramp shock absorber is still fragile.")]
  });
}
