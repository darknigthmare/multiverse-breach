export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-atarashii-gakko", universe: "Atarashii Gakko", lead: "commission", recall: [3, 1],
    heroId: "atarashii_unit", name: "Atarashii Unit",
    itemId: "atarashii_gakko_sigil", item: { name: t("Brassard de leader", "Leader Armband") },
    source: "DLC/AtarashiiGakko/data/expandedUniverses.js#atarashii_unit",
    sourceRefs: ["DLC/AtarashiiGakko/data/expandedUniverses.js#atarashii_unit", "DLC/AtarashiiGakko/data/loreItemOverrides.js#Brassard de leader", "src/game/mosaicPlaceProfiles.js#Atarashii Gakko"],
    contentFile: "DLC/AtarashiiGakko/data/mosaicCharacterMissions.js",
    title: t("Récré debout", "Vertical recess"),
    premise: t("La cour cherche sa scène.", "The yard needs a stage."),
    request: t("On hésite entre « Portes du gymnase » et « Panier à filet ». Retrouve la bonne piste.", "We have two leads, Gym doors and Basketball hoop. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Panneau d’affichage ».", "Use the exhibit to pick a lead first. Then head for Notice board."),
    clue: t("Le brassard dessine un cercle.", "The armband forms a circle."),
    site: field("beacon", point(700, 790, "Marque de danse", "Dance mark"),
      t("Poser « Marque de danse » au repère « Panneau d’affichage ».", "Place the dance mark at Notice board."),
      t("« Marque de danse » · Le signal est visible depuis les deux chemins.", "Dance mark · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Récré debout » ?", "Which lead should you follow for “Vertical recess”?"),
    paths: [
      route("court", t("Ouvrir le gymnase", "Open the gym"),
        t("Itinéraire retenu. Rejoins « Rayons de manuels », puis « Casiers ventilés » et termine au repère « Portes du gymnase ».", "Route chosen. Go to Handbook shelves, then Vented lockers and finish at Gym doors."),
        t("Les élèves entrent.", "Students enter."),
        point(470, 1020, "Rayons de manuels", "Handbook shelves"),
        point(1300, 380, "Casiers ventilés", "Vented lockers"),
        point(1510, 305, "Portes du gymnase", "Gym doors")),
      route("hoop", t("Cercler le panier", "Ring the hoop"),
        t("Itinéraire retenu. Rejoins « Bureau de service », puis « Balustrade du toit » et termine au repère « Panier à filet ».", "Route chosen. Go to Service desk, then Roof railing and finish at Basketball hoop."),
        t("La ronde démarre.", "Dancing starts."),
        point(1150, 1030, "Bureau de service", "Service desk"),
        point(765, 325, "Balustrade du toit", "Roof railing"),
        point(505, 285, "Panier à filet", "Basketball hoop"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Panneau d’affichage ».", "Witnesses need to see the signal from Notice board.")]
  });
}
