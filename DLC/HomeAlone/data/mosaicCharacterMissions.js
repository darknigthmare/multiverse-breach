export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-home-alone", universe: "Home Alone", lead: "field", recall: [2, 3],
    heroId: "kevin_mccallister", name: "Kevin McCallister",
    itemId: "home_alone_paint_can", item: { name: t("Pot de peinture de l’escalier", "Staircase paint can") },
    source: "DLC/HomeAlone/data/expandedUniverses.js#kevin_mccallister",
    sourceRefs: ["DLC/HomeAlone/data/expandedUniverses.js#kevin_mccallister", "DLC/HomeAlone/data/expandedUniverses.js#Pot de peinture de l escalier", "src/game/mosaicPlaceProfiles.js#Home Alone"],
    contentFile: "DLC/HomeAlone/data/mosaicCharacterMissions.js",
    title: t("Personne à la maison ?", "Anyone home?"),
    premise: t("Le train des silhouettes s’arrête.", "The silhouette train stops."),
    request: t("Relance ma fête factice.", "Restart my pretend party."),
    dialogue: t("Commence par le repère « Petit train des cadeaux ». Il faudra comparer ton constat avec la vitrine.", "Start at Gift train. Check your findings against the exhibit."),
    clue: t("Une roue laisse du rouge.", "A wheel leaves red streaks."),
    site: field("recover", point(1480, 550, "Moteur miniature", "Toy motor"),
      t("Récupérer « Moteur miniature » au repère « Petit train des cadeaux ».", "Collect the toy motor at Gift train."),
      t("Le moteur force en montée.", "The motor strains uphill."), "rotor"),
    question: t("Quelle piste suivre pour « Personne à la maison ? » ?", "Which lead should you follow for “Anyone home?”?"),
    paths: [
      route("house", t("Alléger les danseurs", "Lighten the dancers"),
        t("Itinéraire retenu. Rejoins « Sapin de Noël », puis « Buis de Noël » et termine au repère « Maison des McCallister ».", "Route chosen. Go to Christmas tree, then Christmas hedge and finish at McCallister house."),
        t("Les cartons valsent aux fenêtres.", "Cardboard couples waltz in the windows."),
        point(1300, 380, "Sapin de Noël", "Christmas tree"),
        point(490, 580, "Buis de Noël", "Christmas hedge"),
        point(820, 550, "Maison des McCallister", "McCallister house")),
      route("van", t("Surveiller le fourgon", "Watch the van"),
        t("Itinéraire retenu. Rejoins « Abri des cadeaux », puis « Cadeaux au croisement » et termine au repère « Fourgon garé dans la neige ».", "Route chosen. Go to Gift shelter, then Crossroads presents and finish at Snowbound van."),
        t("Les voleurs croient la salle pleine.", "The burglars think it’s packed."),
        point(1450, 790, "Abri des cadeaux", "Gift shelter"),
        point(1080, 1040, "Cadeaux au croisement", "Crossroads presents"),
        point(550, 1000, "Fourgon garé dans la neige", "Snowbound van"))
    ],
    refused: [t("Ouvrir la porte", "Open the door"),
      t("La fête est privée.", "Private party.")]
  });
}
