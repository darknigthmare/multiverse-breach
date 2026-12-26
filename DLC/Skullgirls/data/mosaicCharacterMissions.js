export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-skullgirls", universe: "Skullgirls", lead: "exhibit", recall: [1, 2],
    heroId: "skullgirls_parasoul", name: "Parasoul",
    itemId: "skullgirls_living_weapon", item: { name: t("Arme vivante", "Living Weapon") },
    source: "DLC/Skullgirls/data/canonRosterWavePartK.js#Parasoul",
    sourceRefs: ["DLC/Skullgirls/data/canonRosterWavePartK.js#Parasoul", "DLC/Skullgirls/data/canonRosterWavePartK.js#Living Weapon", "src/game/mosaicPlaceProfiles.js#Skullgirls"],
    contentFile: "DLC/Skullgirls/data/mosaicCharacterMissions.js",
    title: t("Jazz sous pluie", "Rain jazz"),
    premise: t("Une invitée disparaît.", "A guest vanishes."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Guichet à billets ».", "Help me understand what is happening near Ticket booth."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Guichet à billets ».", "The display case holds a clue. Look for Ticket booth as well."),
    clue: t("Le parapluie frémit.", "The umbrella shakes."),
    site: field("scan", point(490, 550, "Ticket noir", "Black ticket"),
      t("Examiner « Ticket noir » au repère « Guichet à billets ».", "Inspect the black ticket at Ticket booth."),
      t("« Ticket noir » · Le relevé confirme les deux pistes.", "Black ticket · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Jazz sous pluie » ?", "Which lead should you follow for “Rain jazz”?"),
    paths: [
      route("piano", t("Consulter le club", "Ask at the club"),
        t("Itinéraire retenu. Rejoins « Hôtel de l’avenue », puis « Petit hôtel de l’angle » et termine au repère « Club de jazz ».", "Route chosen. Go to Avenue hotel, then Corner inn and finish at Jazz club."),
        t("La loge est vide.", "The box is empty."),
        point(1120, 550, "Hôtel de l’avenue", "Avenue hotel"),
        point(1450, 790, "Petit hôtel de l’angle", "Corner inn"),
        point(1300, 380, "Club de jazz", "Jazz club")),
      route("taxi", t("Questionner le taxi", "Ask the driver"),
        t("Itinéraire retenu. Rejoins « Marquise Art déco », puis « Enseigne de piano » et termine au repère « Taxi de soirée ».", "Route chosen. Go to Art Deco marquee, then Piano sign and finish at Evening taxi."),
        t("Parasoul retrouve sa piste.", "Parasoul finds her trail."),
        point(820, 550, "Marquise Art déco", "Art Deco marquee"),
        point(1150, 1030, "Enseigne de piano", "Piano sign"),
        point(1480, 550, "Taxi de soirée", "Evening taxi"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Ticket noir ».", "Go back and check “Black ticket”.")]
  });
}
