export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-horizon-zero-dawn", universe: "Horizon Zero Dawn", lead: "field", recall: [2, 3],
    heroId: "horizon_zero_dawn_aloy", name: "Aloy",
    itemId: "horizon_zero_dawn_focus", item: { name: t("Focus d’Aloy", "Aloy’s Focus") },
    source: "DLC/HorizonZeroDawn/data/wardrobeOfficialR9.js#horizon_zero_dawn_aloy",
    sourceRefs: ["DLC/HorizonZeroDawn/data/wardrobeOfficialR9.js#horizon_zero_dawn_aloy", "DLC/HorizonZeroDawn/data/canonRosterWavePartE.js#Focus d’Aloy", "src/game/mosaicPlaceProfiles.js#Horizon Zero Dawn"],
    contentFile: "DLC/HorizonZeroDawn/data/mosaicCharacterMissions.js",
    title: t("Lentille solaire", "Sun lens"),
    premise: t("Un signal fuit la Flèche.", "A signal leaves the Spire."),
    request: t("Vérifie la piste « Capteur ancien » et reviens me raconter ce que tu as vu.", "Check the “Ancient sensor” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Lentille de l’observatoire ». Il faudra comparer ton constat avec la vitrine.", "Start at Observatory lens. Check your findings against the exhibit."),
    clue: t("Le Focus trace un arc.", "The Focus traces an arc."),
    site: field("recover", point(1300, 380, "Capteur ancien", "Ancient sensor"),
      t("Récupérer « Capteur ancien » au repère « Lentille de l’observatoire ».", "Collect the ancient sensor at Observatory lens."),
      t("« Capteur ancien » · Objet en main. Transporte-le jusqu’au dernier repère.", "Ancient sensor · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Lentille solaire » ?", "Which lead should you follow for “Sun lens”?"),
    paths: [
      route("needle", t("Mesurer l’ombre", "Measure the shadow"),
        t("Itinéraire retenu. Rejoins « Pavillon de la corniche », puis « Citerne de la corniche » et termine au repère « Pied de la Flèche ».", "Route chosen. Go to Ledge pavilion, then Ledge cistern and finish at Base of the Spire."),
        t("La source est proche.", "The source is close."),
        point(1510, 305, "Pavillon de la corniche", "Ledge pavilion"),
        point(1480, 790, "Citerne de la corniche", "Ledge cistern"),
        point(820, 550, "Pied de la Flèche", "Base of the Spire")),
      route("lock", t("Verrouiller la fréquence", "Lock the frequency"),
        t("Itinéraire retenu. Rejoins « Galerie du Soleil », puis « Marché du palier bas » et termine au repère « Tour de verrouillage ».", "Route chosen. Go to Sun gallery, then Lower market and finish at Lock tower."),
        t("Aloy distingue un appel.", "Aloy hears a call."),
        point(490, 550, "Galerie du Soleil", "Sun gallery"),
        point(550, 1000, "Marché du palier bas", "Lower market"),
        point(510, 760, "Tour de verrouillage", "Lock tower"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Capteur ancien » doit arriver à destination.", "The ancient sensor must reach its destination.")]
  });
}
