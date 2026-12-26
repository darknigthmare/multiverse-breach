export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-neon-genesis-evangelion", universe: "Neon Genesis Evangelion", lead: "exhibit", recall: [1, 2],
    heroId: "shinji_ikari", name: "Shinji Ikari and EVA-01",
    itemId: "neon_genesis_evangelion_sigil", item: { name: t("Couteau progressif", "Progressive Knife") },
    source: "DLC/NeonGenesisEvangelion/data/requestedUniverseWave.js#shinji_ikari",
    sourceRefs: ["DLC/NeonGenesisEvangelion/data/requestedUniverseWave.js#shinji_ikari", "DLC/NeonGenesisEvangelion/data/requestedUniverseWave.js#Progressive Knife", "src/game/mosaicPlaceProfiles.js#Neon Genesis Evangelion"],
    contentFile: "DLC/NeonGenesisEvangelion/data/mosaicCharacterMissions.js",
    title: t("Ville en retrait", "Retracting city"),
    premise: t("Un îlot reste exposé.", "One block stays exposed."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Salle des treuils ».", "Help me understand what is happening near Winch room."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Salle des treuils ».", "The display case holds a clue. Look for Winch room as well."),
    clue: t("La lame vibre.", "The blade vibrates."),
    site: field("repair", point(1480, 550, "Treuil urbain", "City winch"),
      t("Réparer « Treuil urbain » au repère « Salle des treuils ».", "Repair the city winch at Winch room."),
      t("« Treuil urbain » · Le mécanisme repart.", "City winch · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Ville en retrait » ?", "Which lead should you follow for “Retracting city”?"),
    paths: [
      route("tower", t("Descendre l’ouest", "Lower the west block"),
        t("Itinéraire retenu. Rejoins « Tour de service », puis « Tour de raccordement » et termine au repère « Îlot rétractable ouest ».", "Route chosen. Go to Service tower, then Link tower and finish at West retractable block."),
        t("Les immeubles s’abritent.", "Buildings take shelter."),
        point(1120, 790, "Tour de service", "Service tower"),
        point(410, 545, "Tour de raccordement", "Link tower"),
        point(505, 285, "Îlot rétractable ouest", "West retractable block")),
      route("hotel", t("Déployer l’est", "Deploy the east block"),
        t("Itinéraire retenu. Rejoins « Relais de la porte », puis « Centre de commande » et termine au repère « Îlot rétractable est ».", "Route chosen. Go to Gate relay, then Command center and finish at East retractable block."),
        t("L’EVA gagne un appui.", "The EVA gains footing."),
        point(1420, 790, "Relais de la porte", "Gate relay"),
        point(820, 550, "Centre de commande", "Command center"),
        point(1300, 380, "Îlot rétractable est", "East retractable block"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Salle des treuils » reste fragile.", "The mechanism at Winch room is still fragile.")]
  });
}
