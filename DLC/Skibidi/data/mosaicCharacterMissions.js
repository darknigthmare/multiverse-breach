export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-skibidi", universe: "Skibidi", lead: "field", recall: [2, 3],
    heroId: "cameraman_skibidi", name: "Cameraman",
    itemId: "skibidi_camera_lens_shield", item: { name: t("Bouclier de lentille Camera", "Camera Lens Shield") },
    source: "DLC/Skibidi/data/expandedUniverses.js#cameraman_skibidi",
    sourceRefs: ["DLC/Skibidi/data/expandedUniverses.js#cameraman_skibidi", "DLC/Skibidi/data/canonRosterWavePartA.js#skibidi_camera_lens_shield", "src/game/mosaicPlaceProfiles.js#Skibidi"],
    contentFile: "DLC/Skibidi/data/mosaicCharacterMissions.js",
    title: t("Objectif perdu", "Lost lens"),
    premise: t("Les écrans louchent.", "Screens squint."),
    request: t("Vérifie la piste « Verre fêlé » et reviens me raconter ce que tu as vu.", "Check the “Cracked glass” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Objectif de rechange ». Il faudra comparer ton constat avec la vitrine.", "Start at Spare lens. Check your findings against the exhibit."),
    clue: t("Une rayure centrale.", "A central scratch."),
    site: field("scan", point(1480, 790, "Verre fêlé", "Cracked glass"),
      t("Examiner « Verre fêlé » au repère « Objectif de rechange ».", "Inspect the cracked glass at Spare lens."),
      t("« Verre fêlé » · Le relevé confirme les deux pistes.", "Cracked glass · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Objectif perdu » ?", "Which lead should you follow for “Lost lens”?"),
    paths: [
      route("dish", t("Recentrer la parabole", "Centre the dish"),
        t("Itinéraire retenu. Rejoins « Car à l’arrêt », puis « Feu de carrefour » et termine au repère « Parabole de réception ».", "Route chosen. Go to Stopped coach, then Traffic light and finish at Receiver dish."),
        t("L’image revient.", "Picture returns."),
        point(1510, 305, "Car à l’arrêt", "Stopped coach"),
        point(1280, 780, "Feu de carrefour", "Traffic light"),
        point(1300, 380, "Parabole de réception", "Receiver dish")),
      route("surveillance", t("Comparer les écrans", "Compare screens"),
        t("Itinéraire retenu. Rejoins « Borne d’incendie », puis « Palissade de rue » et termine au repère « Tour des visiophones ».", "Route chosen. Go to Fire hydrant, then Street fence and finish at Camera tower."),
        t("Un intrus apparaît.", "An intruder appears."),
        point(470, 1020, "Borne d’incendie", "Fire hydrant"),
        point(410, 545, "Palissade de rue", "Street fence"),
        point(820, 550, "Tour des visiophones", "Camera tower"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Verre fêlé ».", "Go back and check “Cracked glass”.")]
  });
}
