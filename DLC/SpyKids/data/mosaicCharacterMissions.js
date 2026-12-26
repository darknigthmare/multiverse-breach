// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "floop-dial", universe: "Spy Kids", lead: "field", recall: [2, 3],
    heroId: "carmen_cortez", name: "Carmen Cortez",
    itemId: "spy_kids_machete_gadget", item: { name: t("Gadgets de Machete", "Machete’s gadgets") },
    source: "DLC/SpyKids/data/expandedUniverses.js#carmen_cortez",
    sourceRefs: ["DLC/SpyKids/data/expandedUniverses.js#carmen_cortez", "src/game/heroes.js#spy_kids_machete_gadget", "src/game/mosaicPlaceProfiles.js#Spy Kids"],
    contentFile: "DLC/SpyKids/data/mosaicCharacterMissions.js",
    title: t("Deux boutons rouges", "Two red buttons"),
    premise: t("La télécommande donne deux destinations au même engin.", "The remote gives one craft two destinations."),
    request: t("J’ai besoin d’un cadran qui distingue enfin le haut du bas.", "I need a dial that can finally tell up from down."),
    dialogue: t("Commence par le repère « Cadran des tours ». La vitrine permettra de vérifier ton intuition.", "Start at Turret dial. The exhibit will let you test your theory."),
    clue: t("Le gadget affiche un poisson et un nuage.", "The gadget displays a fish and a cloud."),
    site: field("recover", point(505, 285, "Cadran miniature", "Miniature dial"),
      t("Récupérer « Cadran miniature » au repère « Cadran des tours ».", "Collect the miniature dial at Turret dial."),
      t("Tu emportes « Cadran miniature ». La pièce en vitrine reste sur place.", "You take the miniature dial. The exhibit stays in its case."), "rotor"),
    question: t("Quelle piste suivre pour « Deux boutons rouges » ?", "Which lead should you follow for “Two red buttons”?"),
    paths: [
      route("sub", t("Régler la plongée du sous-marin", "Set the submarine depth"),
        t("Le trajet passe par « Pince d’atelier » et prend fin au repère « Submersible jaune ».", "The route passes Mechanical gripper and ends at Yellow submersible."),
        t("Le cadran indique enfin la profondeur.", "The dial finally reports depth."),
        point(980, 790, "Pignon de rechange", "Spare cog"),
        point(550, 1000, "Pince d’atelier", "Mechanical gripper"),
        point(410, 545, "Submersible jaune", "Yellow submersible")),
      route("rocket", t("Préparer le départ de la fusée", "Prepare the rocket launch"),
        t("Le trajet passe par « Planeur pliant » et prend fin au repère « Fusée du rempart ».", "The route passes Folding glider and ends at Rampart rocket."),
        t("Le cadran affiche l’altitude du château.", "The dial shows the height of the castle."),
        point(1510, 305, "Dôme des prismes", "Prism dome"),
        point(1240, 825, "Planeur pliant", "Folding glider"),
        point(1300, 380, "Fusée du rempart", "Rampart rocket"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Cadran miniature ».", "The case must stay intact. Use the miniature dial instead.")]
  });
}
