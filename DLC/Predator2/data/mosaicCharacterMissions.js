export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-predator2", universe: "Predator 2", lead: "commission", recall: [3, 1],
    heroId: "harrigan_p2", name: "Mike Harrigan",
    itemId: "p2_smart_disc", item: { name: t("Disque intelligent", "Smart disc") },
    source: "DLC/Predator2/data/expandedUniverses.js#harrigan_p2",
    sourceRefs: ["DLC/Predator2/data/expandedUniverses.js#harrigan_p2", "DLC/Predator2/data/expandedUniverses.js#p2_smart_disc", "src/game/mosaicPlaceProfiles.js#Predator 2"],
    contentFile: "DLC/Predator2/data/mosaicCharacterMissions.js",
    title: t("Chaleur résiduelle", "Residual heat"),
    premise: t("Une silhouette disparaît au froid.", "A shape vanishes in the cold."),
    request: t("Repère sa sortie.", "Mark its exit."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Groupe de condensation ».", "Use the exhibit to pick a lead first. Then head for Condenser."),
    clue: t("De la buée sur le disque.", "Mist on the disc."),
    site: field("beacon", point(1120, 550, "Borne thermique", "Thermal marker"),
      t("Poser « Borne thermique » au repère « Groupe de condensation ».", "Place the thermal marker at Condenser."),
      t("Une empreinte dégèle.", "A print thaws.")),
    question: t("Quelle piste suivre pour « Chaleur résiduelle » ?", "Which lead should you follow for “Residual heat”?"),
    paths: [
      route("fridge", t("Éteindre le froid", "Stop cooling"),
        t("Itinéraire retenu. Rejoins « Casier à glace », puis « Conduites de l’est » et termine au repère « Entrepôt frigorifique ».", "Route chosen. Go to Ice locker, then East pipes and finish at Cold storage warehouse."),
        t("La silhouette traverse le mur de brume.", "The shape crosses the mist."),
        point(550, 1000, "Casier à glace", "Ice locker"),
        point(410, 545, "Conduites de l’est", "East pipes"),
        point(820, 550, "Entrepôt frigorifique", "Cold storage warehouse")),
      route("freight", t("Éclairer le quai", "Light the dock"),
        t("Itinéraire retenu. Rejoins « Séparation du quai », puis « Immeuble des combles » et termine au repère « Quai réfrigéré ».", "Route chosen. Go to Loading dock divider, then Attic block and finish at Chilled dock."),
        t("Les pas gagnent les toits.", "Footsteps reach the roofs."),
        point(1480, 790, "Séparation du quai", "Loading dock divider"),
        point(1300, 380, "Immeuble des combles", "Attic block"),
        point(1150, 1030, "Quai réfrigéré", "Chilled dock"))
    ],
    refused: [t("Poursuivre seul", "Give chase alone"),
      t("Il chasse aussi.", "It hunts too.")]
  });
}
