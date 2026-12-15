import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "balamb-card", universe: "Final Fantasy VIII", lead: "archive",
    heroId: "quistis_ff8", name: "Quistis Trepe", place: createUniverseHubPlaces(),
    itemId: "triple_triad_card", item: { name: t("Carte Triple Triad", "Triple Triad Card") },
    source: "DLC/FinalFantasyVIII/data/heroes.js#quistis_ff8",
    sourceRefs: ["DLC/FinalFantasyVIII/data/heroes.js#quistis_ff8", "DLC/FinalFantasyVIII/data/expandedUniverses.js#triple_triad_card",
      "DLC/FinalFantasyVIII/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/FinalFantasyVIII/data/mosaicCharacterMissions.js",
    title: t("La carte entre deux cours", "The card between classes"),
    premise: t("Dans le hall de Balamb Garden, deux élèves réclament la dernière carte d’une partie interrompue.", "In Balamb Garden’s hall two students claim the final card of an interrupted match."),
    request: t("Ils ont mélangé les feuilles de score avec les horaires de cours. Retrouve la bonne table.", "They mixed the score sheets with class timetables. Find the right table."),
    dialogue: t("Regarde le coin plié de la carte de Triple Triad.", "Look at the folded corner of the Triple Triad card."),
    clue: t("Le pli suit le bord d’un billet de bibliothèque glissé dans la pochette.", "The fold follows a library slip inside the sleeve."),
    site: field("repair", point(990, 335, "Panneau des clubs", "Club board"),
      t("Réassembler le tableau des rencontres.", "Reassemble the match board."),
      t("Deux tables ont joué avant la sonnerie. Seule la seconde a emprunté une pochette.", "Two tables played before the bell. Only the second borrowed a sleeve.")),
    question: t("Où vérifier le résultat suspendu ?", "Where should the unfinished score be checked?"),
    paths: [
      route("library", t("Comparer les fiches de prêt.", "Compare the lending slips."),
        t("Le prêt est signé des deux élèves avant le cours.", "Both students signed the loan before class."),
        t("Ils partageront la pochette. J’ai réservé la table pour demain.", "They’ll share the sleeve. I booked the table for tomorrow."),
        point(505, 285, "Rayon", "Shelf"),
        point(410, 545, "Prêts", "Loans")),
      route("hall", t("Rejouer le trajet de la seconde table.", "Retrace the second table’s route."),
        t("Le dernier score est resté sous une chaise du hall.", "The last score stayed under a hall chair."),
        t("Ils reprennent au tour exact où la cloche a sonné.", "They can resume on the turn the bell rang."),
        point(1300, 380, "Tableau", "Board"),
        point(1380, 570, "Galerie", "Gallery"),
        point(1240, 825, "Seconde table", "Second table"))
    ],
    refused: [t("Déclarer gagnant le premier élève arrivé.", "Give the win to the first student here."),
      t("Arriver avant l’autre ne donne aucun point.", "Being first in line earns no points.")]
  });
}
