// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "empty-roll", universe: "Another", lead: "exhibit", recall: [1, 2],
    heroId: "mei_misaki", name: "Mei Misaki",
    itemId: "another_sigil", item: { name: t("Cache-œil de Mei", "Mei’s eye patch") },
    source: "DLC/Another/data/expandedUniverses.js#mei_misaki",
    sourceRefs: ["DLC/Another/data/expandedUniverses.js#mei_misaki", "src/game/heroes.js#another_sigil", "src/game/mosaicPlaceProfiles.js#Another"],
    contentFile: "DLC/Another/data/mosaicCharacterMissions.js",
    title: t("L’appel de trop", "One name too many"),
    premise: t("Un nom revient deux fois sur la feuille de présence.", "One name appears twice on the roll."),
    request: t("Compte les chaises quand le dernier élève aura quitté la salle.", "Count the chairs once the last pupil has left."),
    dialogue: t("La vitrine garde un indice. Regarde aussi du côté de « Présences de l’aile ouest ».", "The display case holds a clue. Check West wing attendance board as well."),
    clue: t("Le cache-œil masque la ligne ajoutée.", "The eye patch covers the added line."),
    site: field("recover", point(510, 550, "Registre de présence", "Roll book"),
      t("Récupérer « Registre de présence » au repère « Présences de l’aile ouest ».", "Collect the roll book at West wing attendance board."),
      t("Tu emportes « Registre de présence ». La pièce en vitrine reste sur place.", "You take the roll book. The exhibit stays in its case."), "probe"),
    question: t("Quelle piste suivre pour « L’appel de trop » ?", "Which lead should you follow for “One name too many”?"),
    paths: [
      route("piano", t("Comparer les touches du piano", "Check the piano keys"),
        t("Le trajet passe par « Escalier des vestiaires » et prend fin au repère « Piano de l’annexe ».", "The route passes Locker room stairs and ends at Annex piano."),
        t("La note absente donne le numéro du bureau.", "The missing note gives us a desk number."),
        point(490, 790, "Horloge du couloir", "Hallway clock"),
        point(470, 1020, "Escalier des vestiaires", "Locker room stairs"),
        point(1480, 550, "Piano de l’annexe", "Annex piano")),
      route("empty", t("Recompter les sièges", "Count the seats again"),
        t("Le trajet passe par « Présences de l’aile est » et prend fin au repère « Chaise vide ».", "The route passes East wing attendance board and ends at Empty chair."),
        t("La chaise vide appartient à la classe voisine.", "The empty chair belongs next door."),
        point(1560, 985, "Vestiaire sportif", "Gym lockers"),
        point(1510, 305, "Présences de l’aile est", "East wing attendance board"),
        point(1120, 550, "Chaise vide", "Empty chair"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Registre de présence ».", "The case must stay intact. Use the roll book instead.")]
  });
}
