export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "matul-lantern", universe: "Zombi", lead: "commission", recall: [3, 1],
    heroId: "peter_west_zombi", name: "Peter West",
    itemId: "zombi_signal_flare", item: { name: t("Fusée de signal Matul", "Matul signal flare") },
    source: "DLC/Zombi/data/expandedUniverses.js#peter_west_zombi",
    sourceRefs: ["DLC/Zombi/data/expandedUniverses.js#peter_west_zombi", "src/game/heroes.js#zombi_signal_flare", "src/game/mosaicPlaceProfiles.js#Zombi"],
    contentFile: "DLC/Zombi/data/mosaicCharacterMissions.js",
    title: t("La veille de Matul", "The Matul watch"),
    premise: t("Un bateau tourne au large sans trouver la passe.", "A boat circles offshore, unable to find the channel."),
    request: t("Choisis d’où lui faire signe avec la dernière lanterne.", "Pick a spot to signal the boat with our last lantern."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Provisions du port ».", "Use the exhibit to pick a lead first. Then head for Port provisions."),
    clue: t("Le capuchon porte une ligne à hauteur du vieux muret.", "A line on the cap matches the height of the old wall."),
    site: field("recover", point(700, 790, "Lanterne marine", "Marine lantern"),
      t("Récupérer « Lanterne marine » au repère « Provisions du port ».", "Collect the marine lantern at Port provisions."),
      t("La vitre de la lanterne est tournée vers la mer.", "The lantern glass faces the sea."), "lamp"),
    question: t("Quelle piste suivre pour « La veille de Matul » ?", "Which lead should you follow for “The Matul watch”?"),
    paths: [
      route("raft", t("Hisser la lumière sur le canot", "Raise the light on the skiff"),
        t("Itinéraire retenu. Rejoins « Arbre des lianes », puis « Palmiers du sentier » et termine au repère « Canot du rivage ».", "Route chosen. Go to Vine tree, then Path palms and finish at Shore boat."),
        t("Le bateau a viré vers la plage.", "The boat turned towards the beach."),
        point(1480, 550, "Arbre des lianes", "Vine tree"),
        point(410, 545, "Palmiers du sentier", "Path palms"),
        point(470, 1020, "Canot du rivage", "Shore boat")),
      route("mission", t("Éclairer le toit de la mission", "Light the mission roof"),
        t("Itinéraire retenu. Rejoins « Citerne de la mission », puis « Muret des vestiges » et termine au repère « Vieille mission de Matul ».", "Route chosen. Go to Mission cistern, then Ruined wall and finish at Old Matul mission."),
        t("Le muret sert enfin de point de repère aux marins.", "The wall gives the sailors a landmark at last."),
        point(1450, 790, "Citerne de la mission", "Mission cistern"),
        point(1120, 550, "Muret des vestiges", "Ruined wall"),
        point(820, 550, "Vieille mission de Matul", "Old Matul mission"))
    ],
    refused: [t("Rentrer la lanterne à l’abri", "Take the light indoors"),
      t("Le bateau perdrait son seul repère.", "The boat would lose its only landmark.")]
  });
}
