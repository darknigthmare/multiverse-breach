export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-devil-may-cry", universe: "Devil May Cry", lead: "exhibit", recall: [1, 2],
    heroId: "devil_may_cry_dante", name: "Dante",
    itemId: "devil_may_cry_rebellion", item: { name: t("Rebellion", "Rebellion") },
    source: "DLC/DevilMayCry/data/wardrobeOfficial.js#devil_may_cry_dante",
    sourceRefs: ["DLC/DevilMayCry/data/wardrobeOfficial.js#devil_may_cry_dante", "DLC/DevilMayCry/data/canonRosterWavePartH.js#Rebellion", "src/game/mosaicPlaceProfiles.js#Devil May Cry"],
    contentFile: "DLC/DevilMayCry/data/mosaicCharacterMissions.js",
    title: t("Rose du ressac", "Tidal rose"),
    premise: t("La crypte prend l’eau.", "The crypt floods."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Chapelle de la crypte ».", "Help me understand what is happening near Crypt chapel."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Chapelle de la crypte ».", "The display case holds a clue. Look for Crypt chapel as well."),
    clue: t("Une rose flotte.", "A rose floats."),
    site: field("recover", point(410, 545, "Cierge marin", "Sea candle"),
      t("Récupérer « Cierge marin » au repère « Chapelle de la crypte ».", "Collect the sea candle at Crypt chapel."),
      t("« Cierge marin » · Objet en main. Transporte-le jusqu’au dernier repère.", "Sea candle · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Rose du ressac » ?", "Which lead should you follow for “Tidal rose”?"),
    paths: [
      route("rose", t("Purifier la fontaine", "Cleanse the fountain"),
        t("Itinéraire retenu. Rejoins « Orgue de plein vent », puis « Basilique du ressac » et termine au repère « Fontaine de la rose ».", "Route chosen. Go to Outdoor organ, then Basilica of the surf and finish at Rose fountain."),
        t("L’eau rougit.", "Water blushes."),
        point(1120, 550, "Orgue de plein vent", "Outdoor organ"),
        point(820, 550, "Basilique du ressac", "Basilica of the surf"),
        point(550, 1000, "Fontaine de la rose", "Rose fountain")),
      route("reliquary", t("Éclairer la relique", "Illuminate the relic"),
        t("Itinéraire retenu. Rejoins « Tourelle des archives », puis « Sacristie marine » et termine au repère « Reliquaire de la marée basse ».", "Route chosen. Go to Archive turret, then Sea sacristy and finish at Low-tide reliquary."),
        t("La marée recule.", "The tide retreats."),
        point(1510, 305, "Tourelle des archives", "Archive turret"),
        point(1480, 550, "Sacristie marine", "Sea sacristy"),
        point(1480, 790, "Reliquaire de la marée basse", "Low-tide reliquary"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Cierge marin » doit arriver à destination.", "The sea candle must reach its destination.")]
  });
}
