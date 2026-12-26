export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-tom-clancys-splinter-cell", universe: "Tom Clancy’s Splinter Cell", lead: "field", recall: [2, 3],
    heroId: "splinter_cell_sam_fisher", name: "Sam Fisher",
    itemId: "splinter_cell_tri_rotor_drone", item: { name: t("Drone à trois rotors", "Tri-Rotor Drone") },
    source: "DLC/TomClancysSplinterCell/data/canonRosterWavePartI.js#Sam Fisher",
    sourceRefs: ["DLC/TomClancysSplinterCell/data/canonRosterWavePartI.js#Sam Fisher", "DLC/TomClancysSplinterCell/data/canonRosterWavePartI.js#Tri-Rotor Drone", "src/game/mosaicPlaceProfiles.js#Tom Clancy’s Splinter Cell"],
    contentFile: "DLC/TomClancysSplinterCell/data/mosaicCharacterMissions.js",
    title: t("Troisième rotor", "Third rotor"),
    premise: t("La toiture bourdonne.", "The roof hums."),
    request: t("Vérifie la piste « Rotor silencieux » et reviens me raconter ce que tu as vu.", "Check the “Quiet rotor” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Caméra de corniche ». Il faudra comparer ton constat avec la vitrine.", "Start at Ledge camera. Check your findings against the exhibit."),
    clue: t("Une pale désaxée.", "A blade off centre."),
    site: field("recover", point(1380, 660, "Rotor silencieux", "Quiet rotor"),
      t("Récupérer « Rotor silencieux » au repère « Caméra de corniche ».", "Collect the quiet rotor at Ledge camera."),
      t("« Rotor silencieux » · Objet en main. Transporte-le jusqu’au dernier repère.", "Quiet rotor · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Troisième rotor » ?", "Which lead should you follow for “Third rotor”?"),
    paths: [
      route("satellite", t("Tester la liaison", "Test the link"),
        t("Itinéraire retenu. Rejoins « Archives de nuit », puis « Échangeur de toiture » et termine au repère « Liaison satellite ».", "Route chosen. Go to Night archives, then Roof exchanger and finish at Satellite link."),
        t("Sam récupère l’image.", "Sam recovers video."),
        point(1480, 550, "Archives de nuit", "Night archives"),
        point(505, 285, "Échangeur de toiture", "Roof exchanger"),
        point(550, 1000, "Liaison satellite", "Satellite link")),
      route("skylight", t("Survoler la verrière", "Fly past glass"),
        t("Itinéraire retenu. Rejoins « Poste électrique », puis « Atrium ministériel » et termine au repère « Verrière basse ».", "Route chosen. Go to Power station, then Ministry atrium and finish at Low skylight."),
        t("Le reflet se stabilise.", "The reflection steadies."),
        point(1150, 1030, "Poste électrique", "Power station"),
        point(820, 550, "Atrium ministériel", "Ministry atrium"),
        point(1450, 790, "Verrière basse", "Low skylight"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Rotor silencieux » doit arriver à destination.", "The quiet rotor must reach its destination.")]
  });
}
