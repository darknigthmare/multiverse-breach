export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-friday-the13th", universe: "Friday the 13th", lead: "field", recall: [2, 3],
    heroId: "friday_13th_alice_hardy", name: "Alice Hardy",
    itemId: "friday_13th_counselor_radio", item: { name: t("Radio du moniteur", "Counselor Radio") },
    source: "DLC/FridayThe13th/data/canonRosterWavePartM.js#Alice Hardy",
    sourceRefs: ["DLC/FridayThe13th/data/canonRosterWavePartM.js#Alice Hardy", "DLC/FridayThe13th/data/canonRosterWavePartM.js#Counselor Radio", "src/game/mosaicPlaceProfiles.js#Friday the 13th"],
    contentFile: "DLC/FridayThe13th/data/mosaicCharacterMissions.js",
    title: t("Veille au lac", "Lake watch"),
    premise: t("Une voix appelle du lac.", "Someone calls offshore."),
    request: t("Vérifie la piste « Flotteur lumineux » et reviens me raconter ce que tu as vu.", "Check the “Light buoy” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Balises de baignade ». Il faudra comparer ton constat avec la vitrine.", "Start at Swimming buoys. Check your findings against the exhibit."),
    clue: t("La radio gargouille.", "The radio gurgles."),
    site: field("recover", point(550, 1000, "Flotteur lumineux", "Light buoy"),
      t("Récupérer « Flotteur lumineux » au repère « Balises de baignade ».", "Collect the light buoy at Swimming buoys."),
      t("« Flotteur lumineux » · Objet en main. Transporte-le jusqu’au dernier repère.", "Light buoy · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Veille au lac » ?", "Which lead should you follow for “Lake watch”?"),
    paths: [
      route("twins", t("Prévenir le camp", "Warn the camp"),
        t("Itinéraire retenu. Rejoins « Roseaux de la plage », puis « Pins de la crique » et termine au repère « Cabanes du lac ».", "Route chosen. Go to Beach reeds, then Cove pines and finish at Lakeside cabins."),
        t("Les cabanes ferment.", "Cabins close."),
        point(410, 545, "Roseaux de la plage", "Beach reeds"),
        point(1300, 380, "Pins de la crique", "Cove pines"),
        point(990, 335, "Cabanes du lac", "Lakeside cabins")),
      route("boat", t("Inspecter les canoës", "Check the canoes"),
        t("Itinéraire retenu. Rejoins « Pagaies du camp », puis « Sous-bois du ponton » et termine au repère « Canoës à quai ».", "Route chosen. Go to Camp paddles, then Pines by the dock and finish at Docked canoes."),
        t("Une pagaie dérive.", "One paddle drifts."),
        point(620, 570, "Pagaies du camp", "Camp paddles"),
        point(1480, 790, "Sous-bois du ponton", "Pines by the dock"),
        point(1150, 1030, "Canoës à quai", "Docked canoes"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Flotteur lumineux » doit arriver à destination.", "The light buoy must reach its destination.")]
  });
}
