export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-subverse-safe-galactic-rebellion", universe: "Subverse — Safe Galactic Rebellion", lead: "exhibit", recall: [1, 2],
    heroId: "subverse_safe_rebellion_captain", name: "The Captain",
    itemId: "subverse_safe_rebellion_demi_scanner", item: { name: t("Scanner des systèmes DEMI", "DEMI Systems Scanner") },
    source: "DLC/SubverseSafeGalacticRebellion/data/canonRosterWavePartG.js#The Captain",
    sourceRefs: ["DLC/SubverseSafeGalacticRebellion/data/canonRosterWavePartG.js#The Captain", "DLC/SubverseSafeGalacticRebellion/data/canonRosterWavePartG.js#DEMI Systems Scanner", "src/game/mosaicPlaceProfiles.js#Subverse — Safe Galactic Rebellion"],
    contentFile: "DLC/SubverseSafeGalacticRebellion/data/mosaicCharacterMissions.js",
    title: t("Manœuvre rebelle", "Rebel manoeuvre"),
    premise: t("Le cap diverge.", "Headings diverge."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Réacteur de manœuvre ».", "Help me understand what is happening near Manoeuvring thruster."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Réacteur de manœuvre ».", "The display case holds a clue. Look for Manoeuvring thruster as well."),
    clue: t("DEMI annonce une dérive.", "DEMI reports drift."),
    site: field("repair", point(1510, 305, "Stabilisateur", "Stabiliser"),
      t("Réparer « Stabilisateur » au repère « Réacteur de manœuvre ».", "Repair the stabiliser at Manoeuvring thruster."),
      t("« Stabilisateur » · Le mécanisme repart.", "Stabiliser · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Manœuvre rebelle » ?", "Which lead should you follow for “Rebel manoeuvre”?"),
    paths: [
      route("port", t("Corriger bâbord", "Correct the port heading"),
        t("Itinéraire retenu. Rejoins « Sas d’embarquement », puis « Capsule de secours » et termine au repère « Navigation bâbord ».", "Route chosen. Go to Boarding airlock, then Escape pod and finish at Port navigation console."),
        t("Le vaisseau vire.", "The ship turns."),
        point(820, 550, "Sas d’embarquement", "Boarding airlock"),
        point(550, 1000, "Capsule de secours", "Escape pod"),
        point(490, 550, "Navigation bâbord", "Port navigation console")),
      route("starboard", t("Compenser tribord", "Balance starboard thrust"),
        t("Itinéraire retenu. Rejoins « Fret magnétique », puis « Siège de quart vide » et termine au repère « Navigation tribord ».", "Route chosen. Go to Magnetic cargo, then Empty bridge seat and finish at Starboard navigation console."),
        t("Le convoi se reforme.", "Convoy regroups."),
        point(1480, 550, "Fret magnétique", "Magnetic cargo"),
        point(1150, 1030, "Siège de quart vide", "Empty bridge seat"),
        point(1300, 380, "Navigation tribord", "Starboard navigation console"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Réacteur de manœuvre » reste fragile.", "The mechanism at Manoeuvring thruster is still fragile.")]
  });
}
