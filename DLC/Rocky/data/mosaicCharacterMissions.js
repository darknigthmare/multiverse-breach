// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "spectrum-bell", universe: "Rocky", lead: "exhibit", recall: [1, 2],
    heroId: "rocky_balboa", name: "Rocky Balboa",
    itemId: "rocky_gloves", item: { name: t("Gants de l’Étalon italien", "Italian Stallion gloves") },
    source: "DLC/Rocky/data/expandedUniverses.js#rocky_balboa",
    sourceRefs: ["DLC/Rocky/data/expandedUniverses.js#rocky_balboa", "src/game/heroes.js#rocky_gloves", "src/game/mosaicPlaceProfiles.js#Rocky"],
    contentFile: "DLC/Rocky/data/mosaicCharacterMissions.js",
    title: t("Encore une reprise", "Another round"),
    premise: t("La cloche du Spectrum a perdu sa voix.", "The Spectrum bell has lost its voice."),
    request: t("Trouve un signal que les deux coins pourront entendre.", "Find a signal both corners can hear."),
    dialogue: t("La vitrine garde un indice. Regarde aussi du côté de « Gong du ring ».", "The display case holds a clue. Check Ringside bell as well."),
    clue: t("Deux marques de cuir désignent les coins opposés.", "Two leather marks point to opposite corners."),
    site: field("recover", point(410, 545, "Battant de la cloche", "Bell clapper"),
      t("Récupérer « Battant de la cloche » au repère « Gong du ring ».", "Collect the bell clapper at Ringside bell."),
      t("Tu emportes « Battant de la cloche ». La pièce en vitrine reste sur place.", "You take the bell clapper. The exhibit stays in its case."), "rotor"),
    question: t("Quelle piste suivre pour « Encore une reprise » ?", "Which lead should you follow for “Another round”?"),
    paths: [
      route("ring", t("Donner le signal sur le ring", "Signal from the ring"),
        t("Le trajet passe par « Sac de frappe » et prend fin au repère « Ring du championnat ».", "The route passes Punching bag and ends at Championship ring."),
        t("La salle se lève pour la dernière reprise.", "The crowd rises for the final round."),
        point(520, 570, "Gants du coin rouge", "Red corner gloves"),
        point(490, 790, "Sac de frappe", "Punching bag"),
        point(820, 550, "Ring du championnat", "Championship ring")),
      route("blue", t("Rendre le signal au coin bleu", "Return the signal to the blue corner"),
        t("Le trajet passe par « Places du premier rang » et prend fin au repère « Gants du coin bleu ».", "The route passes Ringside seats and ends at Blue corner gloves."),
        t("Le coin bleu peut demander une pause.", "The blue corner can call for a break."),
        point(1460, 790, "Banc des vestiaires", "Locker room bench"),
        point(470, 1020, "Places du premier rang", "Ringside seats"),
        point(1120, 550, "Gants du coin bleu", "Blue corner gloves"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Battant de la cloche ».", "The case must stay intact. Use the bell clapper instead.")]
  });
}
