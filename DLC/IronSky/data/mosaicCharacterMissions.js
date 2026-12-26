// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "lunar-signal", universe: "Iron Sky", lead: "field", recall: [2, 3],
    heroId: "renate_ironsky", name: "Renate Richter",
    itemId: "iron_sky_sigil", item: { name: t("Téléphone de commande", "Control phone") },
    source: "DLC/IronSky/data/expandedUniverses.js#renate_ironsky",
    sourceRefs: ["DLC/IronSky/data/expandedUniverses.js#renate_ironsky", "src/game/heroes.js#iron_sky_sigil", "src/game/mosaicPlaceProfiles.js#Iron Sky"],
    contentFile: "DLC/IronSky/data/mosaicCharacterMissions.js",
    title: t("Numéro hors orbite", "Number out of orbit"),
    premise: t("Un téléphone terrestre sonne sous le dôme lunaire.", "An Earth phone is ringing under the lunar dome."),
    request: t("Vérifie l’heure du message avant que le téléphone sonne encore.", "Check the message time before the phone rings again."),
    dialogue: t("Commence par le repère « Batteries ». La vitrine permettra de vérifier ton intuition.", "Start at Battery bank. The exhibit will let you test your theory."),
    clue: t("L’écran affiche un appel déjà reçu hier.", "The screen shows a call we took yesterday."),
    site: field("recover", point(410, 545, "Batterie de secours", "Backup cell"),
      t("Récupérer « Batterie de secours » au repère « Batteries ».", "Collect the backup cell at Battery bank."),
      t("Tu emportes « Batterie de secours ». La pièce en vitrine reste sur place.", "You take the backup cell. The exhibit stays in its case."), "probe"),
    question: t("Quelle piste suivre pour « Numéro hors orbite » ?", "Which lead should you follow for “Number out of orbit”?"),
    paths: [
      route("dish", t("Rappeler depuis la parabole", "Call back from the dish"),
        t("Le trajet passe par « Roche lunaire » et prend fin au repère « Parabole ».", "The route passes Moon rocks and ends at Radar dish."),
        t("La voix vient du quart précédent.", "The voice belongs to the previous shift."),
        point(820, 550, "Hangar de lancement", "Launch hangar"),
        point(505, 285, "Roche lunaire", "Moon rocks"),
        point(1300, 380, "Parabole", "Radar dish")),
      route("beacon", t("Régler la balise sur l’heure locale", "Set the beacon to local time"),
        t("Le trajet passe par « Dôme du quai » et prend fin au repère « Balise de bord ».", "The route passes Dock dome and ends at Perimeter beacon."),
        t("Le décalage entre les deux horloges disparaît.", "The two clocks are finally in sync."),
        point(1480, 790, "Caisses du cratère", "Crater crates"),
        point(520, 570, "Dôme du quai", "Dock dome"),
        point(1510, 305, "Balise de bord", "Perimeter beacon"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Batterie de secours ».", "The case must stay intact. Use the backup cell instead.")]
  });
}
