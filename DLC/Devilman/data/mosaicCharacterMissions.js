export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-devilman", universe: "Devilman", lead: "field", recall: [2, 3],
    heroId: "akira_fudo", name: "Akira Fudo Devilman",
    itemId: "amon_horn", item: { name: t("Fragment de corne d’Amon", "Amon Horn Fragment") },
    source: "DLC/Devilman/data/requestedUniverseWave.js#akira_fudo",
    sourceRefs: ["DLC/Devilman/data/requestedUniverseWave.js#akira_fudo", "DLC/Devilman/data/requestedUniverseWave.js#amon_horn", "src/game/mosaicPlaceProfiles.js#Devilman"],
    contentFile: "DLC/Devilman/data/mosaicCharacterMissions.js",
    title: t("Basse inhumaine", "Inhuman bass"),
    premise: t("Un rugissement couvre la fête.", "Roaring drowns the party."),
    request: t("Vérifie la piste « Caisson fendu » et reviens me raconter ce que tu as vu.", "Check the “Split speaker” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Caisson de basses ». Il faudra comparer ton constat avec la vitrine.", "Start at Subwoofer. Check your findings against the exhibit."),
    clue: t("La corne résonne.", "The horn resonates."),
    site: field("secure", point(620, 570, "Caisson fendu", "Split speaker"),
      t("Sécuriser « Caisson fendu » au repère « Caisson de basses ».", "Secure the split speaker at Subwoofer."),
      t("« Caisson fendu » · La voie est sûre. Les deux itinéraires sont praticables.", "Split speaker · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Basse inhumaine » ?", "Which lead should you follow for “Inhuman bass”?"),
    paths: [
      route("club", t("Vider l’entrée", "Clear the entrance"),
        t("Itinéraire retenu. Rejoins « Cabine du portier », puis « Mât d’éclairage » et termine au repère « Entrée du Sabbat ».", "Route chosen. Go to Porter’s booth, then Light mast and finish at Sabbath entrance."),
        t("Les invités sortent.", "Guests escape."),
        point(505, 285, "Cabine du portier", "Porter’s booth"),
        point(1300, 380, "Mât d’éclairage", "Light mast"),
        point(990, 335, "Entrée du Sabbat", "Sabbath entrance")),
      route("van", t("Couper le retour", "Mute the monitor"),
        t("Itinéraire retenu. Rejoins « Taxi abandonné », puis « Malles de tournée » et termine au repère « Fourgon de régie ».", "Route chosen. Go to Abandoned taxi, then Tour trunks and finish at Production van."),
        t("Akira retrouve sa voix.", "Akira finds his voice."),
        point(470, 1020, "Taxi abandonné", "Abandoned taxi"),
        point(1150, 1030, "Malles de tournée", "Tour trunks"),
        point(1480, 790, "Fourgon de régie", "Production van"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Caisson de basses » doit rester sûr.", "The route past Subwoofer must stay safe.")]
  });
}
