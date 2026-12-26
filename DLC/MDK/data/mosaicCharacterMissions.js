export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-mdk", universe: "MDK", lead: "exhibit", recall: [1, 2],
    heroId: "mdk_kurt_hectic", name: "Kurt Hectic",
    itemId: "mdk_coil_suit", item: { name: t("Combinaison à bobines", "Coil Suit") },
    source: "DLC/MDK/data/canonRosterWavePartF.js#Kurt Hectic",
    sourceRefs: ["DLC/MDK/data/canonRosterWavePartF.js#Kurt Hectic", "DLC/MDK/data/canonRosterWavePartF.js#Coil Suit", "src/game/mosaicPlaceProfiles.js#MDK"],
    contentFile: "DLC/MDK/data/mosaicCharacterMissions.js",
    title: t("Combinaison en vrille", "Spinning suit"),
    premise: t("Kurt plane de travers.", "Kurt glides sideways."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Gyroscope rouge ».", "Help me understand what is happening near Red gyroscope."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Gyroscope rouge ».", "The display case holds a clue. Look for Red gyroscope as well."),
    clue: t("Une spirale inversée.", "A reversed coil."),
    site: field("repair", point(490, 550, "Gyroscope dorsal", "Back gyro"),
      t("Réparer « Gyroscope dorsal » au repère « Gyroscope rouge ».", "Repair the back gyro at Red gyroscope."),
      t("« Gyroscope dorsal » · Le mécanisme repart.", "Back gyro · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Combinaison en vrille » ?", "Which lead should you follow for “Spinning suit”?"),
    paths: [
      route("fins", t("Déployer les ailettes", "Deploy fins"),
        t("Itinéraire retenu. Rejoins « Mât de transmission », puis « Lunette du pont » et termine au repère « Ailettes de stabilisation ».", "Route chosen. Go to Signal array, then Bridge telescope and finish at Stabilizer fins."),
        t("La chute ralentit.", "Descent slows."),
        point(1510, 305, "Mât de transmission", "Signal array"),
        point(1300, 380, "Lunette du pont", "Bridge telescope"),
        point(505, 285, "Ailettes de stabilisation", "Stabilizer fins")),
      route("screen", t("Recaler le cap", "Reset course"),
        t("Itinéraire retenu. Rejoins « Portique du pont », puis « Hublot panoramique » et termine au repère « Écran de navigation ».", "Route chosen. Go to Support frame, then Panoramic viewport and finish at Navigation display."),
        t("Le pont réapparaît.", "The bridge returns."),
        point(1150, 1030, "Portique du pont", "Support frame"),
        point(820, 550, "Hublot panoramique", "Panoramic viewport"),
        point(470, 1020, "Écran de navigation", "Navigation display"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Gyroscope rouge » reste fragile.", "The mechanism at Red gyroscope is still fragile.")]
  });
}
