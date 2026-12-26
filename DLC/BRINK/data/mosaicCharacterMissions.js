export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-brink", universe: "BRINK", lead: "field", recall: [2, 3],
    heroId: "brink_resistance_medic", name: "Resistance Medic",
    itemId: "brink_revive_syringe", item: { name: t("Seringue de réanimation", "Revive Syringe") },
    source: "DLC/BRINK/data/canonRosterWavePartH.js#Resistance Medic",
    sourceRefs: ["DLC/BRINK/data/canonRosterWavePartH.js#Resistance Medic", "DLC/BRINK/data/canonRosterWavePartH.js#Revive Syringe", "src/game/mosaicPlaceProfiles.js#BRINK"],
    contentFile: "DLC/BRINK/data/mosaicCharacterMissions.js",
    title: t("Médecine à flot", "Floating medicine"),
    premise: t("La pharmacie dérive.", "The dispensary drifts."),
    request: t("Vérifie la piste « Anneau de levage » et reviens me raconter ce que tu as vu.", "Check the “Lifting ring” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Treuil de contrôle ». Il faudra comparer ton constat avec la vitrine.", "Start at Control winch. Check your findings against the exhibit."),
    clue: t("Du sel bloque le piston.", "Salt jams the plunger."),
    site: field("recover", point(1380, 660, "Anneau de levage", "Lifting ring"),
      t("Récupérer « Anneau de levage » au repère « Treuil de contrôle ».", "Collect the lifting ring at Control winch."),
      t("« Anneau de levage » · Objet en main. Transporte-le jusqu’au dernier repère.", "Lifting ring · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Médecine à flot » ?", "Which lead should you follow for “Floating medicine”?"),
    paths: [
      route("orange", t("Haler la caisse", "Haul the crate"),
        t("Itinéraire retenu. Rejoins « Module du contrôle », puis « Touret du radier » et termine au repère « Caisse à la dérive ».", "Route chosen. Go to Control module, then Dock reel and finish at Drifting crate."),
        t("Les fioles restent sèches.", "Vials stay dry."),
        point(1480, 550, "Module du contrôle", "Control module"),
        point(1150, 1030, "Touret du radier", "Dock reel"),
        point(1460, 790, "Caisse à la dérive", "Drifting crate")),
      route("bunk", t("Relier les logements", "Link the homes"),
        t("Itinéraire retenu. Rejoins « Turbine flottante », puis « Pont des cargos » et termine au repère « Logements improvisés ».", "Route chosen. Go to Floating turbine, then Cargo bridge and finish at Makeshift housing."),
        t("Le quartier reçoit les soins.", "The district gets care."),
        point(1300, 380, "Turbine flottante", "Floating turbine"),
        point(820, 550, "Pont des cargos", "Cargo bridge"),
        point(490, 550, "Logements improvisés", "Makeshift housing"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Anneau de levage » doit arriver à destination.", "The lifting ring must reach its destination.")]
  });
}
