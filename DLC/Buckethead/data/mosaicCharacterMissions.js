export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-buckethead", universe: "Buckethead", lead: "field", recall: [2, 3],
    heroId: "buckethead_avatar", name: "Buckethead Persona",
    itemId: "buckethead_white_mask", item: { name: t("Résonateur masque blanc", "White mask resonator") },
    source: "DLC/Buckethead/data/expandedUniverses.js#buckethead_avatar",
    sourceRefs: ["DLC/Buckethead/data/expandedUniverses.js#buckethead_avatar", "DLC/Buckethead/data/expandedUniverses.js#buckethead_white_mask", "src/game/mosaicPlaceProfiles.js#Buckethead"],
    contentFile: "DLC/Buckethead/data/mosaicCharacterMissions.js",
    title: t("Manège nocturne", "Night ride"),
    premise: t("Le parc cligne des yeux.", "The park blinks."),
    request: t("Suis la lumière.", "Follow the light."),
    dialogue: t("Commence par le repère « Carrousel à lampes ». Il faudra comparer ton constat avec la vitrine.", "Start at Lit carousel. Check your findings against the exhibit."),
    clue: t("Le masque résonne.", "The mask resonates."),
    site: field("recover", point(505, 285, "Ampoule masquée", "Masked bulb"),
      t("Récupérer « Ampoule masquée » au repère « Carrousel à lampes ».", "Collect the masked bulb at Lit carousel."),
      t("Les ampoules battent en rythme.", "Bulbs pulse in time."), "lamp"),
    question: t("Quelle piste suivre pour « Manège nocturne » ?", "Which lead should you follow for “Night ride”?"),
    paths: [
      route("light", t("Braquer les spots", "Aim the lights"),
        t("Itinéraire retenu. Rejoins « Géant mécanique », puis « Guichet à auvent » et termine au repère « Rampe de trois spots ».", "Route chosen. Go to Mechanical giant, then Awning kiosk and finish at Triple spotlight."),
        t("Le géant salue.", "The giant waves."),
        point(820, 550, "Géant mécanique", "Mechanical giant"),
        point(1510, 305, "Guichet à auvent", "Awning kiosk"),
        point(700, 790, "Rampe de trois spots", "Triple spotlight")),
      route("ferris", t("Faire tourner la roue", "Spin the wheel"),
        t("Itinéraire retenu. Rejoins « Banc à dossier », puis « Automate sur roues » et termine au repère « Grande roue ».", "Route chosen. Go to Slatted bench, then Clockwork exhibit and finish at Ferris wheel."),
        t("Le parc dessine un visage.", "The park forms a face."),
        point(470, 1020, "Banc à dossier", "Slatted bench"),
        point(1150, 1030, "Automate sur roues", "Clockwork exhibit"),
        point(1300, 380, "Grande roue", "Ferris wheel"))
    ],
    refused: [t("Tout éteindre", "Kill the lights"),
      t("Le géant dort debout.", "The giant sleeps standing.")]
  });
}
