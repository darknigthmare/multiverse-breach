export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-man-with-amission", universe: "Man with a Mission", lead: "field", recall: [2, 3],
    heroId: "mwam_avatar", name: "Wolfhead Vocalist",
    itemId: "man_with_mission_sigil", item: { name: t("Masque de loup", "Wolf Mask") },
    source: "DLC/ManWithAMission/data/expandedUniverses.js#mwam_avatar",
    sourceRefs: ["DLC/ManWithAMission/data/expandedUniverses.js#mwam_avatar", "DLC/ManWithAMission/data/loreItemOverrides.js#Masque de loup", "src/game/mosaicPlaceProfiles.js#Man with a Mission"],
    contentFile: "DLC/ManWithAMission/data/mosaicCharacterMissions.js",
    title: t("Appel de meute", "Pack call"),
    premise: t("Un hurlement se dédouble.", "A howl doubles."),
    request: t("Vérifie la piste « Capteur de crête » et reviens me raconter ce que tu as vu.", "Check the “Ridge sensor” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Parabole de réception ». Il faudra comparer ton constat avec la vitrine.", "Start at Receiver dish. Check your findings against the exhibit."),
    clue: t("Deux oreilles vibrent.", "Two ears vibrate."),
    site: field("recover", point(1120, 550, "Capteur de crête", "Ridge sensor"),
      t("Récupérer « Capteur de crête » au repère « Parabole de réception ».", "Collect the ridge sensor at Receiver dish."),
      t("« Capteur de crête » · Objet en main. Transporte-le jusqu’au dernier repère.", "Ridge sensor · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Appel de meute » ?", "Which lead should you follow for “Pack call”?"),
    paths: [
      route("mic", t("Répondre au micro", "Answer on the mic"),
        t("Itinéraire retenu. Rejoins « Mur de la crête », puis « Batterie de scène » et termine au repère « Micro sur pied ».", "Route chosen. Go to Ridge video wall, then Stage drum kit and finish at Stage microphone."),
        t("La meute arrive.", "The pack comes."),
        point(820, 550, "Mur de la crête", "Ridge video wall"),
        point(490, 550, "Batterie de scène", "Stage drum kit"),
        point(470, 1020, "Micro sur pied", "Stage microphone")),
      route("radio", t("Isoler le canal", "Isolate the channel"),
        t("Itinéraire retenu. Rejoins « Fanion de piste », puis « Rangée de sièges » et termine au repère « Poste de régie ».", "Route chosen. Go to Course pennant, then Row of seats and finish at Control radio."),
        t("Un loup répond.", "One wolf answers."),
        point(1480, 790, "Fanion de piste", "Course pennant"),
        point(1510, 305, "Rangée de sièges", "Row of seats"),
        point(1150, 1030, "Poste de régie", "Control radio"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Capteur de crête » doit arriver à destination.", "The ridge sensor must reach its destination.")]
  });
}
