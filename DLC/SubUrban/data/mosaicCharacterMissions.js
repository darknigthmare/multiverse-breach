export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-sub-urban", universe: "Sub Urban", lead: "commission", recall: [3, 1],
    heroId: "sub_urban_avatar", name: "Sub Urban Avatar",
    itemId: "sub_urban_sigil", item: { name: t("Boîte à musique Cradles", "Cradles Music Box") },
    source: "DLC/SubUrban/data/expandedUniverses.js#sub_urban_avatar",
    sourceRefs: ["DLC/SubUrban/data/expandedUniverses.js#sub_urban_avatar", "DLC/SubUrban/data/loreItemOverrides.js#Boite a musique Cradles", "src/game/mosaicPlaceProfiles.js#Sub Urban"],
    contentFile: "DLC/SubUrban/data/mosaicCharacterMissions.js",
    title: t("Berceuse géante", "Giant lullaby"),
    premise: t("Le berceau grandit.", "The cradle grows."),
    request: t("On hésite entre « Berceau de la miniature » et « Pendule bancale ». Retrouve la bonne piste.", "We have two leads, Miniature cradle and Crooked clock. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Boîte à musique ».", "Use the exhibit to pick a lead first. Then head for Music box."),
    clue: t("La clé ralentit.", "The key slows."),
    site: field("recover", point(550, 1000, "Ressort de boîte", "Box spring"),
      t("Récupérer « Ressort de boîte » au repère « Boîte à musique ».", "Collect the box spring at Music box."),
      t("« Ressort de boîte » · Objet en main. Transporte-le jusqu’au dernier repère.", "Box spring · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Berceuse géante » ?", "Which lead should you follow for “Giant lullaby”?"),
    paths: [
      route("cradle", t("Réduire la miniature", "Shrink the model"),
        t("Itinéraire retenu. Rejoins « Fenêtre déformée », puis « Cheval à bascule en bois » et termine au repère « Berceau de la miniature ».", "Route chosen. Go to Warped window, then Wooden rocking horse and finish at Miniature cradle."),
        t("Le lit tient.", "The bed fits."),
        point(820, 550, "Fenêtre déformée", "Warped window"),
        point(1480, 550, "Cheval à bascule en bois", "Wooden rocking horse"),
        point(1120, 550, "Berceau de la miniature", "Miniature cradle")),
      route("clock", t("Régler la pendule", "Set the clock"),
        t("Itinéraire retenu. Rejoins « Tour de cubes », puis « Escalier démesuré » et termine au repère « Pendule bancale ».", "Route chosen. Go to Tower of blocks, then Oversized staircase and finish at Crooked clock."),
        t("Le rêve finit.", "Dream ends."),
        point(720, 750, "Tour de cubes", "Tower of blocks"),
        point(490, 550, "Escalier démesuré", "Oversized staircase"),
        point(1150, 1030, "Pendule bancale", "Crooked clock"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Ressort de boîte » doit arriver à destination.", "The box spring must reach its destination.")]
  });
}
