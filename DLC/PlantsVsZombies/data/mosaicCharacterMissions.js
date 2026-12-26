export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-plants-vs-zombies", universe: "Plants vs. Zombies", lead: "exhibit", recall: [1, 2],
    heroId: "pvz_peashooter", name: "Peashooter",
    itemId: "pvz_seed_packet", item: { name: t("Paquet de graines", "Seed Packet") },
    source: "DLC/PlantsVsZombies/data/canonRosterWavePartA.js#pvz_peashooter",
    sourceRefs: ["DLC/PlantsVsZombies/data/canonRosterWavePartA.js#pvz_peashooter", "DLC/PlantsVsZombies/data/canonRosterWavePartA.js#pvz_seed_packet", "src/game/mosaicPlaceProfiles.js#Plants vs. Zombies"],
    contentFile: "DLC/PlantsVsZombies/data/mosaicCharacterMissions.js",
    title: t("Dernière rangée", "Last row"),
    premise: t("Le gazon gémit.", "The lawn groans."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Tondeuse de jardin ».", "Help me understand what is happening near Lawn mower."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Tondeuse de jardin ».", "The display case holds a clue. Look for Lawn mower as well."),
    clue: t("Une graine coincée.", "A trapped seed."),
    site: field("repair", point(410, 545, "Tondeuse verte", "Green mower"),
      t("Réparer « Tondeuse verte » au repère « Tondeuse de jardin ».", "Repair the green mower at Lawn mower."),
      t("« Tondeuse verte » · Le mécanisme repart.", "Green mower · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Dernière rangée » ?", "Which lead should you follow for “Last row”?"),
    paths: [
      route("fence", t("Protéger le potager", "Guard the vegetables"),
        t("Itinéraire retenu. Rejoins « Abri des outils », puis « Remise principale » et termine au repère « Clôture du potager ».", "Route chosen. Go to Tool shed, then Main shed and finish at Vegetable fence."),
        t("Les pois germent.", "Peas sprout."),
        point(550, 1000, "Abri des outils", "Tool shed"),
        point(1120, 550, "Remise principale", "Main shed"),
        point(505, 285, "Clôture du potager", "Vegetable fence")),
      route("sun", t("Longer les tournesols", "Follow the sunflowers"),
        t("Itinéraire retenu. Rejoins « Caveau au fond de la parcelle », puis « Haie du cimetière » et termine au repère « Allée des tournesols ».", "Route chosen. Go to Crypt at the back of the lot, then Graveyard hedge and finish at Sunflower lane."),
        t("Le soleil revient.", "Sun returns."),
        point(1480, 790, "Caveau au fond de la parcelle", "Crypt at the back of the lot"),
        point(1420, 550, "Haie du cimetière", "Graveyard hedge"),
        point(765, 325, "Allée des tournesols", "Sunflower lane"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Tondeuse de jardin » reste fragile.", "The mechanism at Lawn mower is still fragile.")]
  });
}
