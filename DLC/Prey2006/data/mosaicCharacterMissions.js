export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-prey2006", universe: "Prey (2006)", lead: "exhibit", recall: [1, 2],
    heroId: "prey_2006_tommy_tawodi", name: "Domasi “Tommy” Tawodi",
    itemId: "prey_2006_spirit_bow", item: { name: t("Arc spirituel", "Spirit Bow") },
    source: "DLC/Prey2006/data/canonRosterWavePartD.js#Domasi “Tommy” Tawodi",
    sourceRefs: ["DLC/Prey2006/data/canonRosterWavePartD.js#Domasi “Tommy” Tawodi", "DLC/Prey2006/data/canonRosterWavePartD.js#Arc spirituel", "src/game/mosaicPlaceProfiles.js#Prey (2006)"],
    contentFile: "DLC/Prey2006/data/mosaicCharacterMissions.js",
    title: t("Ciel inversé", "Inverted sky"),
    premise: t("Tommy chute vers le haut.", "Tommy falls upwards."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Ancre inversée ».", "Help me understand what is happening near Inverted anchor."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Ancre inversée ».", "The display case holds a clue. Look for Inverted anchor as well."),
    clue: t("L’arc reste horizontal.", "The bow stays level."),
    site: field("repair", point(1120, 550, "Ancre murale", "Wall anchor"),
      t("Réparer « Ancre murale » au repère « Ancre inversée ».", "Repair the wall anchor at Inverted anchor."),
      t("« Ancre murale » · Le mécanisme repart.", "Wall anchor · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Ciel inversé » ?", "Which lead should you follow for “Inverted sky”?"),
    paths: [
      route("pulse", t("Réunir les ancres", "Link the anchors"),
        t("Itinéraire retenu. Rejoins « Coquille du ponton », puis « Puits de la Sphère » et termine au repère « Ancre de gravité ».", "Route chosen. Go to Pier shell, then Well of the Sphere and finish at Gravity anchor."),
        t("Le sol revient.", "Ground returns."),
        point(550, 1000, "Coquille du ponton", "Pier shell"),
        point(820, 550, "Puits de la Sphère", "Well of the Sphere"),
        point(490, 550, "Ancre de gravité", "Gravity anchor")),
      route("eye", t("Fixer l’œil", "Focus the eye"),
        t("Itinéraire retenu. Rejoins « Évent de la paroi », puis « Batterie de poches » et termine au repère « Œil de gravité ».", "Route chosen. Go to Wall vent, then Cluster of membrane sacs and finish at Gravity eye."),
        t("La paroi devient sol.", "Wall becomes floor."),
        point(765, 325, "Évent de la paroi", "Wall vent"),
        point(1480, 550, "Batterie de poches", "Cluster of membrane sacs"),
        point(1150, 1030, "Œil de gravité", "Gravity eye"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Ancre inversée » reste fragile.", "The mechanism at Inverted anchor is still fragile.")]
  });
}
