export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-marilyn-manson", universe: "Marilyn Manson", lead: "field", recall: [2, 3],
    heroId: "manson_avatar", name: "Shock Rock Avatar",
    itemId: "marilyn_manson_sigil", item: { name: t("Bras prothétique Mechanical Animals", "Mechanical Animals Prosthetic Arm") },
    source: "DLC/MarilynManson/data/expandedUniverses.js#manson_avatar",
    sourceRefs: ["DLC/MarilynManson/data/expandedUniverses.js#manson_avatar", "DLC/MarilynManson/data/loreItemOverrides.js#Bras prothetique Mechanical Animals", "src/game/mosaicPlaceProfiles.js#Marilyn Manson"],
    contentFile: "DLC/MarilynManson/data/mosaicCharacterMissions.js",
    title: t("Bras cathodique", "Cathode arm"),
    premise: t("Le bras sort du cadre.", "The arm slips offscreen."),
    request: t("Vérifie la piste « Iris mécanique » et reviens me raconter ce que tu as vu.", "Check the “Mechanical iris” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Diaphragme du cyclorama ». Il faudra comparer ton constat avec la vitrine.", "Start at Cyclorama shutter. Check your findings against the exhibit."),
    clue: t("Le chrome sature.", "Chrome clips white."),
    site: field("recover", point(765, 325, "Iris mécanique", "Mechanical iris"),
      t("Récupérer « Iris mécanique » au repère « Diaphragme du cyclorama ».", "Collect the mechanical iris at Cyclorama shutter."),
      t("« Iris mécanique » · Objet en main. Transporte-le jusqu’au dernier repère.", "Mechanical iris · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Bras cathodique » ?", "Which lead should you follow for “Cathode arm”?"),
    paths: [
      route("camera", t("Élargir le champ", "Widen the shot"),
        t("Itinéraire retenu. Rejoins « Bobines de film », puis « Rangée de sièges » et termine au repère « Caméra sur pied ».", "Route chosen. Go to Film reels, then Row of seats and finish at Tripod camera."),
        t("Le geste revient.", "The gesture returns."),
        point(700, 790, "Bobines de film", "Film reels"),
        point(1300, 380, "Rangée de sièges", "Row of seats"),
        point(1510, 305, "Caméra sur pied", "Tripod camera")),
      route("screen", t("Réduire le contraste", "Lower contrast"),
        t("Itinéraire retenu. Rejoins « Téléviseur à tube », puis « Poste de régie » et termine au repère « Moniteur de scène ».", "Route chosen. Go to Tube television, then Control radio and finish at Stage monitor."),
        t("Les articulations ressortent.", "Joints emerge."),
        point(510, 550, "Téléviseur à tube", "Tube television"),
        point(470, 1020, "Poste de régie", "Control radio"),
        point(1280, 780, "Moniteur de scène", "Stage monitor"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Iris mécanique » doit arriver à destination.", "The mechanical iris must reach its destination.")]
  });
}
