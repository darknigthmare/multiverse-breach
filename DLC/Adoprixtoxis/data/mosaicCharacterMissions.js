export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-adoprixtoxis", universe: "Adoprixtoxis", lead: "exhibit", recall: [1, 2],
    heroId: "adoprixtoxis_gloomy", name: "Capitaine Jean-Claude Gloomy",
    itemId: "adoprixtoxis_pistolet_gloomy", item: { name: t("Pistolet spatial de Gloomy", "Gloomy’s Space Pistol") },
    source: "DLC/Adoprixtoxis/data/canonRosterWavePartC.js#Capitaine Jean-Claude Gloomy",
    sourceRefs: ["DLC/Adoprixtoxis/data/canonRosterWavePartC.js#Capitaine Jean-Claude Gloomy", "DLC/Adoprixtoxis/data/canonRosterWavePartC.js#Pistolet spatial de Gloomy", "src/game/mosaicPlaceProfiles.js#Adoprixtoxis"],
    contentFile: "DLC/Adoprixtoxis/data/mosaicCharacterMissions.js",
    title: t("Équipage en trop", "Extra crew"),
    premise: t("Un passager voyage dehors.", "A passenger rides outside."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Radar d’approche ».", "Help me understand what is happening near Approach radar."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Radar d’approche ».", "The display case holds a clue. Look for Approach radar as well."),
    clue: t("Le signal tient aux bottes.", "The signal sticks to boots."),
    site: field("scan", point(490, 550, "Écho radar", "Radar echo"),
      t("Examiner « Écho radar » au repère « Radar d’approche ».", "Inspect the radar echo at Approach radar."),
      t("« Écho radar » · Le relevé confirme les deux pistes.", "Radar echo · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Équipage en trop » ?", "Which lead should you follow for “Extra crew”?"),
    paths: [
      route("kiosk", t("Pointer les arrivées", "Check arrivals"),
        t("Itinéraire retenu. Rejoins « Roue du train », puis « Feux de piste » et termine au repère « Guérite de piste ».", "Route chosen. Go to Landing wheel, then Runway lights and finish at Runway control."),
        t("Le douanier compte double.", "Customs counted twice."),
        point(1150, 1030, "Roue du train", "Landing wheel"),
        point(1300, 380, "Feux de piste", "Runway lights"),
        point(1510, 305, "Guérite de piste", "Runway control")),
      route("ramp", t("Nettoyer la rampe", "Scrub the ramp"),
        t("Itinéraire retenu. Rejoins « Bobine de récupération », puis « Réserve de carburant » et termine au repère « Rampe du vaisseau ».", "Route chosen. Go to Recovery coil, then Fuel drums and finish at Ship ramp."),
        t("Un clandestin glisse.", "A stowaway slips."),
        point(700, 790, "Bobine de récupération", "Recovery coil"),
        point(505, 285, "Réserve de carburant", "Fuel drums"),
        point(820, 550, "Rampe du vaisseau", "Ship ramp"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Écho radar ».", "Go back and check “Radar echo”.")]
  });
}
