export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-sartorius-stedim-biotech", universe: "Sartorius Stedim Biotech", lead: "commission", recall: [3, 1],
    heroId: "sartorius_aseptic_operator", name: "Aseptic Production Operator",
    itemId: "sartorius_everest_suit", item: { name: t("Tenue de salle blanche Everest", "Everest Cleanroom Suit") },
    source: "DLC/SartoriusStedimBiotech/data/canonRosterWavePartA.js#sartorius_aseptic_operator",
    sourceRefs: ["DLC/SartoriusStedimBiotech/data/canonRosterWavePartA.js#sartorius_aseptic_operator", "DLC/SartoriusStedimBiotech/data/canonRosterWavePartA.js#sartorius_everest_suit", "src/game/mosaicPlaceProfiles.js#Sartorius Stedim Biotech"],
    contentFile: "DLC/SartoriusStedimBiotech/data/mosaicCharacterMissions.js",
    title: t("Relève avancée", "Early shift"),
    premise: t("La navette manque sa relève.", "The shuttle misses its shift."),
    request: t("On hésite entre « Aubette de rue » et « Car à l’arrêt ». Retrouve la bonne piste.", "We have two leads, Street booth and Stopped coach. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Pendule de palier ».", "Use the exhibit to pick a lead first. Then head for Landing clock."),
    clue: t("Un ticket pour la navette de six heures dépasse de la poche.", "A six o’clock shuttle ticket sticks out of the pocket."),
    site: field("beacon", point(470, 1020, "Panneau horaire", "Timetable sign"),
      t("Poser « Panneau horaire » au repère « Pendule de palier ».", "Place the timetable sign at Landing clock."),
      t("« Panneau horaire » · Le signal est visible depuis les deux chemins.", "Timetable sign · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Relève avancée » ?", "Which lead should you follow for “Early shift”?"),
    paths: [
      route("booth", t("Prévenir l’arrêt", "Alert the waiting team"),
        t("Itinéraire retenu. Rejoins « Grille de trottoir », puis « Banc à lattes » et termine au repère « Aubette de rue ».", "Route chosen. Go to Sidewalk grate, then Slatted bench and finish at Street booth."),
        t("Les collègues arrivent.", "Colleagues arrive."),
        point(1300, 380, "Grille de trottoir", "Sidewalk grate"),
        point(1510, 305, "Banc à lattes", "Slatted bench"),
        point(1280, 780, "Aubette de rue", "Street booth")),
      route("bus", t("Retenir le car", "Hold the bus"),
        t("Itinéraire retenu. Rejoins « Baie du parvis », puis « Groupe de pins parasols » et termine au repère « Car à l’arrêt ».", "Route chosen. Go to Forecourt window, then Stone pine group and finish at Stopped coach."),
        t("Personne n’est oublié.", "Nobody is left."),
        point(765, 325, "Baie du parvis", "Forecourt window"),
        point(490, 550, "Groupe de pins parasols", "Stone pine group"),
        point(700, 790, "Car à l’arrêt", "Stopped coach"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Pendule de palier ».", "Witnesses need to see the signal from Landing clock.")]
  });
}
