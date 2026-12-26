export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-sanctum", universe: "Sanctum", lead: "field", recall: [2, 3],
    heroId: "sanctum_skye_autumn", name: "Skye Autumn",
    itemId: "sanctum_assault_rifle", item: { name: t("Fusil d’assaut des Core Guardians", "Core Guardian Assault Rifle") },
    source: "DLC/Sanctum/data/canonRosterWavePartD.js#Skye Autumn",
    sourceRefs: ["DLC/Sanctum/data/canonRosterWavePartD.js#Skye Autumn", "DLC/Sanctum/data/canonRosterWavePartD.js#Fusil d’assaut des Core Guardians", "src/game/mosaicPlaceProfiles.js#Sanctum"],
    contentFile: "DLC/Sanctum/data/mosaicCharacterMissions.js",
    title: t("Noyau en veille", "Dormant core"),
    premise: t("Le noyau perd son souffle.", "Core loses breath."),
    request: t("Vérifie la piste « Alliage fissuré » et reviens me raconter ce que tu as vu.", "Check the “Cracked alloy” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Noyau d’oxygène ». Il faudra comparer ton constat avec la vitrine.", "Start at Oxygen core. Check your findings against the exhibit."),
    clue: t("De la condensation.", "Condensation forms."),
    site: field("secure", point(510, 550, "Alliage fissuré", "Cracked alloy"),
      t("Sécuriser « Alliage fissuré » au repère « Noyau d’oxygène ».", "Secure the cracked alloy at Oxygen core."),
      t("« Alliage fissuré » · La voie est sûre. Les deux itinéraires sont praticables.", "Cracked alloy · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Noyau en veille » ?", "Which lead should you follow for “Dormant core”?"),
    paths: [
      route("beam", t("Dévier le faisceau", "Redirect the beam"),
        t("Itinéraire retenu. Rejoins « Mur de la Facility », puis « Cristal de relais » et termine au repère « Tour à faisceaux ».", "Route chosen. Go to Facility wall, then Relay crystal and finish at Beam tower."),
        t("La tour protège.", "The tower protects."),
        point(820, 550, "Mur de la Facility", "Facility wall"),
        point(470, 1020, "Cristal de relais", "Relay crystal"),
        point(1120, 550, "Tour à faisceaux", "Beam tower")),
      route("oxygen", t("Rétablir la réserve", "Restore the reserve"),
        t("Itinéraire retenu. Rejoins « Module auxiliaire », puis « Tour de balisage » et termine au repère « Réserve d’oxygène ».", "Route chosen. Go to Auxiliary unit, then Beacon tower and finish at Oxygen reserve."),
        t("Skye respire.", "Skye breathes."),
        point(765, 325, "Module auxiliaire", "Auxiliary unit"),
        point(1510, 305, "Tour de balisage", "Beacon tower"),
        point(1150, 1030, "Réserve d’oxygène", "Oxygen reserve"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Noyau d’oxygène » doit rester sûr.", "The route past Oxygen core must stay safe.")]
  });
}
