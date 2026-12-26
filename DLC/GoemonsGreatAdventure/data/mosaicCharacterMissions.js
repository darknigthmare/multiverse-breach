export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-goemons-great-adventure", universe: "Goemon's Great Adventure", lead: "field", recall: [2, 3],
    heroId: "goemons_great_adventure_goemon", name: "Goemon",
    itemId: "goemons_great_adventure_chain_pipe", item: { name: t("Pipe-chaîne de Goemon", "Goemon’s Chain Pipe") },
    source: "DLC/GoemonsGreatAdventure/data/canonRosterWavePartF.js#Goemon",
    sourceRefs: ["DLC/GoemonsGreatAdventure/data/canonRosterWavePartF.js#Goemon", "DLC/GoemonsGreatAdventure/data/canonRosterWavePartF.js#Pipe-chaîne de Goemon", "src/game/mosaicPlaceProfiles.js#Goemon's Great Adventure"],
    contentFile: "DLC/GoemonsGreatAdventure/data/mosaicCharacterMissions.js",
    title: t("Glace en fête", "Festival ice"),
    premise: t("Le chariot fond.", "The cart melts."),
    request: t("Vérifie la piste « Roue du marchand » et reviens me raconter ce que tu as vu.", "Check the “Vendor wheel” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Chariot de glace ». Il faudra comparer ton constat avec la vitrine.", "Start at Ice cart. Check your findings against the exhibit."),
    clue: t("La chaîne refroidit.", "The chain chills."),
    site: field("recover", point(1150, 1030, "Roue du marchand", "Vendor wheel"),
      t("Récupérer « Roue du marchand » au repère « Chariot de glace ».", "Collect the vendor wheel at Ice cart."),
      t("« Roue du marchand » · Objet en main. Transporte-le jusqu’au dernier repère.", "Vendor wheel · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Glace en fête » ?", "Which lead should you follow for “Festival ice”?"),
    paths: [
      route("kite", t("Lever les cerfs-volants", "Fly the kites"),
        t("Itinéraire retenu. Rejoins « Poissonnerie du soir », puis « Beffroi du marché » et termine au repère « Porte-cerfs-volants ».", "Route chosen. Go to Evening fish shop, then Market belfry and finish at Kite stand."),
        t("Le vent rafraîchit.", "Wind cools everything."),
        point(510, 550, "Poissonnerie du soir", "Evening fish shop"),
        point(1300, 380, "Beffroi du marché", "Market belfry"),
        point(1510, 305, "Porte-cerfs-volants", "Kite stand")),
      route("fireworks", t("Servir la foule", "Serve the crowds"),
        t("Itinéraire retenu. Rejoins « Échoppe du crépuscule », puis « Maison du thé vert » et termine au repère « Feux du festival ».", "Route chosen. Go to Dusk stall, then Green tea house and finish at Festival lights."),
        t("Goemon partage la glace.", "Goemon shares ice."),
        point(990, 335, "Échoppe du crépuscule", "Dusk stall"),
        point(765, 325, "Maison du thé vert", "Green tea house"),
        point(1480, 550, "Feux du festival", "Festival lights"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Roue du marchand » doit arriver à destination.", "The vendor wheel must reach its destination.")]
  });
}
