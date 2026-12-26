export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-lilo-stitch", universe: "Lilo & Stitch", lead: "field", recall: [2, 3],
    heroId: "stitch_626", name: "Stitch",
    itemId: "lilo_stitch_plasma_blaster", item: { name: t("Blaster plasma de l’Expérience 626", "Experiment 626 plasma blaster") },
    source: "DLC/LiloStitch/data/expandedUniverses.js#stitch_626",
    sourceRefs: ["DLC/LiloStitch/data/expandedUniverses.js#stitch_626", "DLC/LiloStitch/data/expandedUniverses.js#Blaster plasma de l Experience 626", "src/game/mosaicPlaceProfiles.js#Lilo & Stitch"],
    contentFile: "DLC/LiloStitch/data/mosaicCharacterMissions.js",
    title: t("Photo de famille", "Family photo"),
    premise: t("La vague emporte l’album.", "The wave sweeps away the album."),
    request: t("Sauve les photos.", "Save the photos."),
    dialogue: t("Commence par le repère « Planches de la marée basse ». Il faudra comparer ton constat avec la vitrine.", "Start at Low tide boards. Check your findings against the exhibit."),
    clue: t("Sable entre les boutons.", "Sand between the buttons."),
    site: field("secure", point(550, 1000, "Planche fendue", "Split board"),
      t("Sécuriser « Planche fendue » au repère « Planches de la marée basse ».", "Secure the split board at Low tide boards."),
      t("Un coin dépasse du bois.", "A corner pokes through the wood.")),
    question: t("Quelle piste suivre pour « Photo de famille » ?", "Which lead should you follow for “Family photo”?"),
    paths: [
      route("volcanic", t("Explorer le récif", "Search the reef"),
        t("Itinéraire retenu. Rejoins « Ombre du chemin est », puis « Bungalow du rivage » et termine au repère « Récif de basalte ».", "Route chosen. Go to East trail shade, then Shore bungalow and finish at Basalt reef."),
        t("Les pages sèchent au soleil.", "Pages dry in the sun."),
        point(1510, 305, "Ombre du chemin est", "East trail shade"),
        point(1460, 550, "Bungalow du rivage", "Shore bungalow"),
        point(1280, 780, "Récif de basalte", "Basalt reef")),
      route("lanai", t("Refaire le portrait", "Retake the portrait"),
        t("Itinéraire retenu. Rejoins « Planches du club », puis « Cocotiers du sentier » et termine au repère « Maison sur pilotis ».", "Route chosen. Go to Club boards, then Trail palms and finish at House on stilts."),
        t("Toute la famille tient dans le cadre.", "Everyone fits in the frame."),
        point(505, 285, "Planches du club", "Club boards"),
        point(1120, 550, "Cocotiers du sentier", "Trail palms"),
        point(820, 550, "Maison sur pilotis", "House on stilts"))
    ],
    refused: [t("Plonger seul", "Dive alone"),
      t("Stitch coule.", "Stitch sinks.")]
  });
}
