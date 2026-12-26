export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-karune-cal", universe: "Karune Cal", lead: "field", recall: [2, 3],
    heroId: "karune_cal_avatar", name: "Calne Ca",
    itemId: "calne_isopod", item: { name: t("Isopode crânien de Calne Ca", "Calne Ca Head Isopod") },
    source: "DLC/KaruneCal/data/expandedUniverses.js#karune_cal_avatar",
    sourceRefs: ["DLC/KaruneCal/data/expandedUniverses.js#karune_cal_avatar", "DLC/KaruneCal/data/expandedUniverses.js#calne_isopod", "src/game/mosaicPlaceProfiles.js#Karune Cal"],
    contentFile: "DLC/KaruneCal/data/mosaicCharacterMissions.js",
    title: t("Carapace radio", "Radio shell"),
    premise: t("La cuve émet un chant.", "The vat sings."),
    request: t("Vérifie la piste « Sonde articulée » et reviens me raconter ce que tu as vu.", "Check the “Jointed probe” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Cuve à bulles ». Il faudra comparer ton constat avec la vitrine.", "Start at Bubbling tank. Check your findings against the exhibit."),
    clue: t("La carapace vibre.", "The shell vibrates."),
    site: field("recover", point(410, 545, "Sonde articulée", "Jointed probe"),
      t("Récupérer « Sonde articulée » au repère « Cuve à bulles ».", "Collect the jointed probe at Bubbling tank."),
      t("« Sonde articulée » · Objet en main. Transporte-le jusqu’au dernier repère.", "Jointed probe · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Carapace radio » ?", "Which lead should you follow for “Radio shell”?"),
    paths: [
      route("ecg", t("Observer les pulsations", "Watch the pulses"),
        t("Itinéraire retenu. Rejoins « Conduites verticales », puis « Antenne orientable » et termine au repère « Écran clinique ».", "Route chosen. Go to Upright pipes, then Tracking dish and finish at Clinical display."),
        t("Un rythme apparaît.", "A rhythm emerges."),
        point(1300, 380, "Conduites verticales", "Upright pipes"),
        point(1480, 550, "Antenne orientable", "Tracking dish"),
        point(700, 790, "Écran clinique", "Clinical display")),
      route("ladder", t("Orienter la réception", "Aim the receiver"),
        t("Itinéraire retenu. Rejoins « Charpente métallique », puis « Caisses croisillonnées » et termine au repère « Échelle du toit ».", "Route chosen. Go to Steel frame, then Braced crates and finish at Roof ladder."),
        t("Le toit transmet.", "The roof transmits."),
        point(765, 325, "Charpente métallique", "Steel frame"),
        point(470, 1020, "Caisses croisillonnées", "Braced crates"),
        point(1150, 1030, "Échelle du toit", "Roof ladder"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Sonde articulée » doit arriver à destination.", "The jointed probe must reach its destination.")]
  });
}
