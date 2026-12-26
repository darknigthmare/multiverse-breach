export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-left4-dead", universe: "Left 4 Dead", lead: "exhibit", recall: [1, 2],
    heroId: "zoey_l4d", name: "Zoey",
    itemId: "first_aid_kit_l4d", item: { name: t("Trousse de premiers soins", "First Aid Kit") },
    source: "DLC/Left4Dead/data/sourceContracts20261113.js#zoey_l4d",
    sourceRefs: ["DLC/Left4Dead/data/sourceContracts20261113.js#zoey_l4d", "DLC/Left4Dead/data/expandedUniverses.js#first_aid_kit_l4d", "src/game/mosaicPlaceProfiles.js#Left 4 Dead"],
    contentFile: "DLC/Left4Dead/data/mosaicCharacterMissions.js",
    title: t("Dernière civière", "Last stretcher"),
    premise: t("Un blessé manque.", "One wounded survivor missing."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Civière d’évacuation ».", "Help me understand what is happening near Evacuation stretcher."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Civière d’évacuation ».", "The display case holds a clue. Look for Evacuation stretcher as well."),
    clue: t("La trousse est ouverte.", "The kit lies open."),
    site: field("beacon", point(470, 1020, "Fusée de secours", "Rescue flare"),
      t("Poser « Fusée de secours » au repère « Civière d’évacuation ».", "Place the rescue flare at Evacuation stretcher."),
      t("« Fusée de secours » · Le signal est visible depuis les deux chemins.", "Rescue flare · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Dernière civière » ?", "Which lead should you follow for “Last stretcher”?"),
    paths: [
      route("aerial", t("Appeler au pylône", "Radio from the tower"),
        t("Itinéraire retenu. Rejoins « Local d’entretien », puis « Accès aux escaliers » et termine au repère « Pylône radio ».", "Route chosen. Go to Utility room, then Stair access and finish at Radio mast."),
        t("Zoey reçoit une réponse.", "Zoey hears back."),
        point(1340, 770, "Local d’entretien", "Utility room"),
        point(1120, 550, "Accès aux escaliers", "Stair access"),
        point(505, 285, "Pylône radio", "Radio mast")),
      route("helicopter", t("Guider le pilote", "Guide the pilot"),
        t("Itinéraire retenu. Rejoins « Cheminée d’aération », puis « Relais auxiliaire » et termine au repère « Appareil de secours ».", "Route chosen. Go to Vent stack, then Auxiliary relay and finish at Rescue helicopter."),
        t("La civière décolle.", "The stretcher lifts."),
        point(1480, 790, "Cheminée d’aération", "Vent stack"),
        point(1450, 550, "Relais auxiliaire", "Auxiliary relay"),
        point(820, 550, "Appareil de secours", "Rescue helicopter"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Civière d’évacuation ».", "Witnesses need to see the signal from Evacuation stretcher.")]
  });
}
