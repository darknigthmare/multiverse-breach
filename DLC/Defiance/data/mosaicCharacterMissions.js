// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "defiance-power", universe: "Defiance", lead: "exhibit", recall: [1, 2],
    heroId: "nolan_defiance", name: "Joshua Nolan",
    itemId: "defiance_sigil", item: { name: t("Pistolet de Nolan", "Nolan’s pistol") },
    source: "DLC/Defiance/data/expandedUniverses.js#nolan_defiance",
    sourceRefs: ["DLC/Defiance/data/expandedUniverses.js#nolan_defiance", "src/game/heroes.js#defiance_sigil", "src/game/mosaicPlaceProfiles.js#Defiance"],
    contentFile: "DLC/Defiance/data/mosaicCharacterMissions.js",
    title: t("Une rue sur batterie", "Battery street"),
    premise: t("Le générateur tient pour un seul bâtiment ce soir.", "The generator can keep one building going tonight."),
    request: t("Si on perd le courant, qui aura besoin de la lumière en premier ?", "If we lose power, who needs the lights first?"),
    dialogue: t("La vitrine garde un indice. Regarde aussi du côté de « Générateur du bar ».", "The display case holds a clue. Check Bar generator as well."),
    clue: t("Un plan de la grande rue est glissé sous le socle.", "A main street plan lies beneath the stand."),
    site: field("recover", point(765, 325, "Bobine du relais", "Relay coil"),
      t("Récupérer « Bobine du relais » au repère « Générateur du bar ».", "Collect the relay coil at Bar generator."),
      t("Tu emportes « Bobine du relais ». La pièce en vitrine reste sur place.", "You take the relay coil. The exhibit stays in its case."), "rotor"),
    question: t("Quelle piste suivre pour « Une rue sur batterie » ?", "Which lead should you follow for “Battery street”?"),
    paths: [
      route("clinic", t("Rallumer la clinique", "Restore the clinic lights"),
        t("Le trajet passe par « Hôtel de la crête » et prend fin au repère « Dispensaire ».", "The route passes Hilltop hotel and ends at Clinic."),
        t("Les patients retrouvent la salle de garde.", "Patients can find the ward again."),
        point(1560, 985, "Moto de la rue basse", "Lower street motorcycle"),
        point(1420, 550, "Hôtel de la crête", "Hilltop hotel"),
        point(1120, 550, "Dispensaire", "Clinic")),
      route("tower", t("Réveiller la tour", "Power up the tower"),
        t("Le trajet passe par « Poteau de la grande rue » et prend fin au repère « Château d’eau ».", "The route passes Main Street signpost and ends at Water tower."),
        t("Le convoi repère enfin la grande rue.", "The convoy can finally see main street."),
        point(470, 1020, "Tout-terrain du marché", "Market off-roader"),
        point(1510, 305, "Poteau de la grande rue", "Main Street signpost"),
        point(410, 545, "Château d’eau", "Water tower"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Bobine du relais ».", "The case must stay intact. Use the relay coil instead.")]
  });
}
