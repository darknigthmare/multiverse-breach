// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "spare-joint", universe: "Chappie", lead: "field", recall: [2, 3],
    heroId: "chappie_ai", name: "Chappie",
    itemId: "chappie_sigil", item: { name: t("Clé USB de conscience", "Consciousness drive") },
    source: "DLC/Chappie/data/expandedUniverses.js#chappie_ai",
    sourceRefs: ["DLC/Chappie/data/expandedUniverses.js#chappie_ai", "src/game/heroes.js#chappie_sigil", "src/game/mosaicPlaceProfiles.js#Chappie"],
    contentFile: "DLC/Chappie/data/mosaicCharacterMissions.js",
    title: t("Une main de secours", "A spare hand"),
    premise: t("Un châssis cherche encore sa main gauche.", "One chassis is still looking for a left hand."),
    request: t("Aide-moi à choisir où essayer cet axe avant de le monter.", "Help me decide where to test this axle before we fit it."),
    dialogue: t("Commence par le repère « Servante d’atelier ». La vitrine permettra de vérifier ton intuition.", "Start at Tool cabinet. The exhibit will let you test your theory."),
    clue: t("La clé porte deux empreintes inversées.", "The drive bears two reversed prints."),
    site: field("recover", point(1560, 985, "Axe d’essai", "Test axle"),
      t("Récupérer « Axe d’essai » au repère « Servante d’atelier ».", "Collect the test axle at Tool cabinet."),
      t("Tu emportes « Axe d’essai ». La pièce en vitrine reste sur place.", "You take the test axle. The exhibit stays in its case."), "rotor"),
    question: t("Quelle piste suivre pour « Une main de secours » ?", "Which lead should you follow for “A spare hand”?"),
    paths: [
      route("press", t("Essayer le pivot sous la presse", "Test the pivot at the press"),
        t("Le trajet passe par « Bras de préhension » et prend fin au repère « Presse de montage ».", "The route passes Gripper arm and ends at Assembly press."),
        t("Le poignet peut enfin se plier.", "The wrist can finally bend."),
        point(510, 550, "Contrôle de ligne", "Line monitor"),
        point(505, 285, "Bras de préhension", "Gripper arm"),
        point(1510, 305, "Presse de montage", "Assembly press")),
      route("gantry", t("Rapporter le pivot au rail", "Take the pivot to the rail"),
        t("Le trajet passe par « Chariot de pinces » et prend fin au repère « Rail des châssis ».", "The route passes Gripper cart and ends at Overhead chassis rail."),
        t("Le bras de rechange reconnaît la main.", "The spare arm recognises the hand."),
        point(1300, 380, "Bras de soudure", "Welding arm"),
        point(1480, 550, "Chariot de pinces", "Gripper cart"),
        point(820, 550, "Rail des châssis", "Overhead chassis rail"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Axe d’essai ».", "The case must stay intact. Use the test axle instead.")]
  });
}
