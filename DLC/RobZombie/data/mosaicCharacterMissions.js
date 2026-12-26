export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-rob-zombie", universe: "Rob Zombie", lead: "field", recall: [2, 3],
    heroId: "rob_zombie", name: "Rob Zombie",
    itemId: "rz_dragula_key", item: { name: t("Clé de contact Dragula", "Dragula Ignition Key") },
    source: "DLC/RobZombie/data/expandedUniverses.js#rob_zombie",
    sourceRefs: ["DLC/RobZombie/data/expandedUniverses.js#rob_zombie", "DLC/RobZombie/data/expandedUniverses.js#rz_dragula_key", "src/game/mosaicPlaceProfiles.js#Rob Zombie"],
    contentFile: "DLC/RobZombie/data/mosaicCharacterMissions.js",
    title: t("Chrome hanté", "Haunted chrome"),
    premise: t("Le moteur rit.", "The engine laughs."),
    request: t("Vérifie la piste « Volant brûlant » et reviens me raconter ce que tu as vu.", "Check the “Hot wheel” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Volant de cuivre ». Il faudra comparer ton constat avec la vitrine.", "Start at Copper flywheel. Check your findings against the exhibit."),
    clue: t("La clé tourne seule.", "The key turns alone."),
    site: field("recover", point(550, 1000, "Volant brûlant", "Hot wheel"),
      t("Récupérer « Volant brûlant » au repère « Volant de cuivre ».", "Collect the hot wheel at Copper flywheel."),
      t("« Volant brûlant » · Objet en main. Transporte-le jusqu’au dernier repère.", "Hot wheel · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Chrome hanté » ?", "Which lead should you follow for “Haunted chrome”?"),
    paths: [
      route("dragster", t("Freiner le bolide", "Brake the racer"),
        t("Itinéraire retenu. Rejoins « Rampe de balisage », puis « Soufflerie du tunnel » et termine au repère « Bolide chromé ».", "Route chosen. Go to Guide lights, then Tunnel fan and finish at Chrome dragster."),
        t("Le rire cesse.", "Laughter stops."),
        point(1150, 1030, "Rampe de balisage", "Guide lights"),
        point(1510, 305, "Soufflerie du tunnel", "Tunnel fan"),
        point(1120, 550, "Bolide chromé", "Chrome dragster")),
      route("carousel", t("Lancer le manège", "Start the ride"),
        t("Itinéraire retenu. Rejoins « Gueule du tunnel », puis « Échappements » et termine au repère « Carrousel mécanique ».", "Route chosen. Go to Tunnel mouth, then Exhaust pipes and finish at Mechanical carousel."),
        t("Les chevaux rugissent.", "Horses roar."),
        point(490, 550, "Gueule du tunnel", "Tunnel mouth"),
        point(1480, 550, "Échappements", "Exhaust pipes"),
        point(820, 550, "Carrousel mécanique", "Mechanical carousel"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Volant brûlant » doit arriver à destination.", "The hot wheel must reach its destination.")]
  });
}
