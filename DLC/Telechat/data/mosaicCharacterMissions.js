export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-telechat", universe: "Téléchat", lead: "commission", recall: [3, 1],
    heroId: "telechat_groucha", name: "Groucha",
    itemId: "telechat_mic_mac", item: { name: t("Micro Mic-Mac", "Mic-Mac microphone") },
    source: "DLC/Telechat/data/expandedUniverses.js#Téléchat",
    sourceRefs: ["DLC/Telechat/data/expandedUniverses.js#Téléchat", "DLC/Telechat/data/canonRosterWavePartB.js#Micro Mic-Mac", "src/game/mosaicPlaceProfiles.js#Téléchat"],
    contentFile: "DLC/Telechat/data/mosaicCharacterMissions.js",
    title: t("La minute disparue", "The missing minute"),
    premise: t("Le journal s’achève avant la météo.", "The news ends before the forecast."),
    request: t("Retrouve la minute perdue.", "Find the missing minute."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Câble de prise de son ».", "Use the exhibit to pick a lead first. Then head for Audio cable."),
    clue: t("Mic-Mac compte trop vite.", "Mic-Mac counts too fast."),
    site: field("repair", point(490, 580, "Prise du générique", "Opening credits plug"),
      t("Réparer « Prise du générique » au repère « Câble de prise de son ».", "Repair the opening credits plug at Audio cable."),
      t("Le générique passe deux fois.", "The opening credits play twice.")),
    question: t("Quelle piste suivre pour « La minute disparue » ?", "Which lead should you follow for “The missing minute”?"),
    paths: [
      route("desk", t("Avancer la météo", "Move the forecast up"),
        t("Itinéraire retenu. Rejoins « Bobine des archives », puis « Spot du public » et termine au repère « Table du journal ».", "Route chosen. Go to Archive reel, then Audience light and finish at News desk."),
        t("La pluie fait la une.", "Rain makes the headlines."),
        point(700, 790, "Bobine des archives", "Archive reel"),
        point(1450, 790, "Spot du public", "Audience light"),
        point(820, 550, "Table du journal", "News desk")),
      route("dial", t("Couper la reprise", "Cut the repeat"),
        t("Itinéraire retenu. Rejoins « Récepteur du journal », puis « Microphone du plateau » et termine au repère « Table de mixage ».", "Route chosen. Go to News receiver, then Studio mic and finish at Mixer."),
        t("Le bulletin revient à l’antenne.", "The forecast is back on air."),
        point(1300, 380, "Récepteur du journal", "News receiver"),
        point(1510, 305, "Microphone du plateau", "Studio mic"),
        point(1150, 1030, "Table de mixage", "Mixer"))
    ],
    refused: [t("Supprimer la météo", "Cancel the forecast"),
      t("Qui préviendra les parapluies ?", "Who will warn the umbrellas?")]
  });
}
