export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-red-faction", universe: "Red Faction", lead: "commission", recall: [3, 1],
    heroId: "red_faction_parker_mineur_rebelle", name: "Parker",
    itemId: "red_faction_mining_drill", item: { name: t("Foreuse minière", "Mining Drill") },
    source: "DLC/RedFaction/data/canonRosterWavePartK.js#Parker - mineur rebelle",
    sourceRefs: ["DLC/RedFaction/data/canonRosterWavePartK.js#Parker - mineur rebelle", "DLC/RedFaction/data/canonRosterWavePartK.js#Mining Drill", "src/game/mosaicPlaceProfiles.js#Red Faction"],
    contentFile: "DLC/RedFaction/data/mosaicCharacterMissions.js",
    title: t("Minerai libre", "Free ore"),
    premise: t("Le puits se bloque.", "The shaft jams."),
    request: t("On hésite entre « Chevalement du puits 03 » et « Benne de chargement ». Retrouve la bonne piste.", "We have two leads, Shaft 03 headframe and Loading skip. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Carter d’engrenage ».", "Use the exhibit to pick a lead first. Then head for Gear housing."),
    clue: t("Du minerai rouge.", "Red ore dust."),
    site: field("recover", point(1080, 1040, "Pignon minier", "Mine gear"),
      t("Récupérer « Pignon minier » au repère « Carter d’engrenage ».", "Collect the mine gear at Gear housing."),
      t("« Pignon minier » · Objet en main. Transporte-le jusqu’au dernier repère.", "Mine gear · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Minerai libre » ?", "Which lead should you follow for “Free ore”?"),
    paths: [
      route("shaft", t("Remonter les mineurs", "Lift the miners"),
        t("Itinéraire retenu. Rejoins « Concasseur », puis « Bouche de la galerie » et termine au repère « Chevalement du puits 03 ».", "Route chosen. Go to Crusher, then Mine entrance and finish at Shaft 03 headframe."),
        t("Parker retrouve l’équipe.", "Parker finds the crew."),
        point(410, 545, "Concasseur", "Crusher"),
        point(765, 325, "Bouche de la galerie", "Mine entrance"),
        point(990, 335, "Chevalement du puits 03", "Shaft 03 headframe")),
      route("loader", t("Décharger la benne", "Empty the skip"),
        t("Itinéraire retenu. Rejoins « Veine à découvert », puis « Foreuse du front de taille » et termine au repère « Benne de chargement ».", "Route chosen. Go to Exposed vein, then Mining face drill and finish at Loading skip."),
        t("Le câble tient.", "Cable holds."),
        point(1300, 380, "Veine à découvert", "Exposed vein"),
        point(1510, 305, "Foreuse du front de taille", "Mining face drill"),
        point(1420, 790, "Benne de chargement", "Loading skip"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Pignon minier » doit arriver à destination.", "The mine gear must reach its destination.")]
  });
}
