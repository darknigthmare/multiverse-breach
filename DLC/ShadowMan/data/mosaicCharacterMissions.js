export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-shadow-man", universe: "Shadow Man", lead: "field", recall: [2, 3],
    heroId: "shadow_man_michael_leroi", name: "Michael LeRoi / Shadow Man",
    itemId: "shadow_man_shadow_gun", item: { name: t("Pistolet des ombres", "Shadow Gun") },
    source: "DLC/ShadowMan/data/canonRosterWavePartD.js#Michael LeRoi / Shadow Man",
    sourceRefs: ["DLC/ShadowMan/data/canonRosterWavePartD.js#Michael LeRoi / Shadow Man", "DLC/ShadowMan/data/canonRosterWavePartD.js#Shadow Gun", "src/game/mosaicPlaceProfiles.js#Shadow Man"],
    contentFile: "DLC/ShadowMan/data/mosaicCharacterMissions.js",
    title: t("Cloche des morts", "Death bell"),
    premise: t("La nef réclame une âme.", "The nave demands a soul."),
    request: t("Vérifie la piste « Braise bleue » et reviens me raconter ce que tu as vu.", "Check the “Blue ember” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Brasier bleu ». Il faudra comparer ton constat avec la vitrine.", "Start at Blue brazier. Check your findings against the exhibit."),
    clue: t("Une ombre tremble.", "A shadow shakes."),
    site: field("recover", point(1100, 680, "Braise bleue", "Blue ember"),
      t("Récupérer « Braise bleue » au repère « Brasier bleu ».", "Collect the blue ember at Blue brazier."),
      t("« Braise bleue » · Objet en main. Transporte-le jusqu’au dernier repère.", "Blue ember · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Cloche des morts » ?", "Which lead should you follow for “Death bell”?"),
    paths: [
      route("bell", t("Réveiller le bourdon", "Wake the bell"),
        t("Itinéraire retenu. Rejoins « Roue de chaîne », puis « Treuil du chœur » et termine au repère « Grand bourdon ».", "Route chosen. Go to Chain wheel, then Choir winch and finish at Great bell."),
        t("Le mort répond.", "The dead answer."),
        point(550, 1000, "Roue de chaîne", "Chain wheel"),
        point(1300, 380, "Treuil du chœur", "Choir winch"),
        point(1510, 305, "Grand bourdon", "Great bell")),
      route("altar", t("Consulter l’autel", "Consult the altar"),
        t("Itinéraire retenu. Rejoins « Orgue de fer », puis « Nef du Monde des morts » et termine au repère « Autel de fonte ».", "Route chosen. Go to Pipe organ, then Deadside nave and finish at Iron altar."),
        t("Un nom surgit.", "A name appears."),
        point(490, 550, "Orgue de fer", "Pipe organ"),
        point(820, 550, "Nef du Monde des morts", "Deadside nave"),
        point(1150, 1030, "Autel de fonte", "Iron altar"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Braise bleue » doit arriver à destination.", "The blue ember must reach its destination.")]
  });
}
