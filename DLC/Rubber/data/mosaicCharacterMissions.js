// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "mojave-tracks", universe: "Rubber", lead: "field", recall: [2, 3],
    heroId: "robert_rubber", name: "Robert Tire",
    itemId: "rubber_tread", item: { name: t("Bande de pneu", "Tyre tread") },
    source: "DLC/Rubber/data/expandedUniverses.js#robert_rubber",
    sourceRefs: ["DLC/Rubber/data/expandedUniverses.js#robert_rubber", "DLC/Rubber/data/expandedUniverses.js#rubber_tread", "src/game/mosaicPlaceProfiles.js#Rubber"],
    contentFile: "DLC/Rubber/data/mosaicCharacterMissions.js",
    title: t("La piste en boucle", "The looping trail"),
    premise: t("Une seule trace de pneu traverse le parking.", "A single tyre track crosses the parking lot."),
    request: t("Suis la trace en évitant de marcher dessus.", "Follow the tyre mark without stepping on it."),
    dialogue: t("Commence par le repère « Pneu isolé ». La vitrine permettra de vérifier ton intuition.", "Start at Lone tire. The exhibit will let you test your theory."),
    clue: t("La gomme a recueilli deux grains de sable bleu.", "Two grains of blue sand cling to the tread."),
    site: field("recover", point(410, 545, "Empreinte de gomme", "Rubber imprint"),
      t("Récupérer « Empreinte de gomme » au repère « Pneu isolé ».", "Collect the rubber imprint at Lone tire."),
      t("Tu emportes « Empreinte de gomme ». La pièce en vitrine reste sur place.", "You take the rubber imprint. The exhibit stays in its case."), "probe"),
    question: t("Quelle piste suivre pour « La piste en boucle » ?", "Which lead should you follow for “The looping trail”?"),
    paths: [
      route("pumps", t("Suivre la boucle des pompes", "Trace the loop by the pumps"),
        t("Le trajet passe par « Cône de chantier » et prend fin au repère « Pompes à essence ».", "The route passes Traffic cone and ends at Gas pumps."),
        t("Le pneu a tourné autour de sa propre trace.", "The tyre circled its own trail."),
        point(505, 285, "Réservoir de bord de route", "Roadside water tower"),
        point(520, 580, "Cône de chantier", "Traffic cone"),
        point(590, 690, "Pompes à essence", "Gas pumps")),
      route("motel", t("Chercher la trace devant le motel", "Look for tracks at the motel"),
        t("Le trajet passe par « Chaises de piscine » et prend fin au repère « Motel de bord de route ».", "The route passes Poolside chairs and ends at Roadside motel."),
        t("Le sable vient du fond de la piscine.", "The sand came from the bottom of the pool."),
        point(1150, 1030, "Machine à glaçons", "Ice machine"),
        point(700, 790, "Chaises de piscine", "Poolside chairs"),
        point(820, 550, "Motel de bord de route", "Roadside motel"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Empreinte de gomme ».", "The case must stay intact. Use the rubber imprint instead.")]
  });
}
