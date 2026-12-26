export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-like-adragon", universe: "Like a Dragon", lead: "commission", recall: [3, 1],
    heroId: "like_a_dragon_kazuma_kiryu", name: "Kazuma Kiryu",
    itemId: "like_a_dragon_staminan_royale", item: { name: t("Staminan Royale", "Staminan Royale") },
    source: "DLC/LikeADragon/data/canonRosterWavePartD.js#Kazuma Kiryu",
    sourceRefs: ["DLC/LikeADragon/data/canonRosterWavePartD.js#Kazuma Kiryu", "DLC/LikeADragon/data/canonRosterWavePartD.js#Staminan Royale", "src/game/mosaicPlaceProfiles.js#Like a Dragon"],
    contentFile: "DLC/LikeADragon/data/mosaicCharacterMissions.js",
    title: t("Ascenseur privé", "Private lift"),
    premise: t("Un client disparaît au sommet.", "A guest vanishes upstairs."),
    request: t("On hésite entre « Salon du toit » et « Miroir d’eau du sud ». Retrouve la bonne piste.", "We have two leads, Rooftop lounge and South reflecting pool. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Ascenseur du sommet ».", "Use the exhibit to pick a lead first. Then head for Summit lift."),
    clue: t("Un cercle de bouteille.", "A bottle ring."),
    site: field("scan", point(1120, 550, "Reçu mouillé", "Wet receipt"),
      t("Examiner « Reçu mouillé » au repère « Ascenseur du sommet ».", "Inspect the wet receipt at Summit lift."),
      t("« Reçu mouillé » · Le relevé confirme les deux pistes.", "Wet receipt · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Ascenseur privé » ?", "Which lead should you follow for “Private lift”?"),
    paths: [
      route("lounge", t("Consulter le salon", "Ask in the lounge"),
        t("Itinéraire retenu. Rejoins « Panorama des enseignes », puis « Feu du belvédère » et termine au repère « Salon du toit ».", "Route chosen. Go to Sign skyline, then Lookout lantern and finish at Rooftop lounge."),
        t("Kiryu trouve l’habitué.", "Kiryu finds the regular."),
        point(510, 550, "Panorama des enseignes", "Sign skyline"),
        point(1510, 305, "Feu du belvédère", "Lookout lantern"),
        point(1480, 550, "Salon du toit", "Rooftop lounge")),
      route("glass", t("Suivre les gouttes", "Follow the drops"),
        t("Itinéraire retenu. Rejoins « Paravent de la terrasse », puis « Pavillon du sommet » et termine au repère « Miroir d’eau du sud ».", "Route chosen. Go to Terrace screen, then Summit pavilion and finish at South reflecting pool."),
        t("Une silhouette se reflète.", "A figure reflects."),
        point(550, 1000, "Paravent de la terrasse", "Terrace screen"),
        point(820, 550, "Pavillon du sommet", "Summit pavilion"),
        point(1150, 1030, "Miroir d’eau du sud", "South reflecting pool"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Reçu mouillé ».", "Go back and check “Wet receipt”.")]
  });
}
