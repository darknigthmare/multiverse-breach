export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-boruto-naruto-next-generations", universe: "Boruto: Naruto Next Generations", lead: "field", recall: [2, 3],
    heroId: "boruto_uzumaki", name: "Boruto Uzumaki",
    itemId: "boruto_scientific_gauntlet", item: { name: t("Gantelet scientifique ninja", "Scientific Ninja Tool Gauntlet") },
    source: "DLC/BorutoNarutoNextGenerations/data/requestedUniverseWave.js#boruto_uzumaki",
    sourceRefs: ["DLC/BorutoNarutoNextGenerations/data/requestedUniverseWave.js#boruto_uzumaki", "DLC/BorutoNarutoNextGenerations/data/requestedUniverseWave.js#boruto_scientific_gauntlet", "src/game/mosaicPlaceProfiles.js#Boruto: Naruto Next Generations"],
    contentFile: "DLC/BorutoNarutoNextGenerations/data/mosaicCharacterMissions.js",
    title: t("Victoire contestée", "Disputed win"),
    premise: t("Un signe échappe aux juges.", "Judges miss a hand sign."),
    request: t("Aide les arbitres à distinguer le geste du mécanisme.", "Help the referees distinguish a hand sign from the tool’s trigger."),
    dialogue: t("Commence par le repère « Studio de retransmission ». Il faudra comparer ton constat avec la vitrine.", "Start at Broadcast studio. Check your findings against the exhibit."),
    clue: t("Un mécanisme dépasse du gant.", "A mechanism protrudes from the glove."),
    site: field("recover", point(1480, 550, "Bande de match", "Match tape"),
      t("Récupérer « Bande de match » au repère « Studio de retransmission ».", "Collect the match tape at Broadcast studio."),
      t("« Bande de match » · Objet en main. Transporte-le jusqu’au dernier repère.", "Match tape · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Victoire contestée » ?", "Which lead should you follow for “Disputed win”?"),
    paths: [
      route("arena", t("Revoir le ralenti", "Review the footage"),
        t("Itinéraire retenu. Rejoins « Gare de la Feuille », puis « Gradins ouest » et termine au repère « Tribune arbitrale ».", "Route chosen. Go to Leaf station, then West stands and finish at Referees’ stand."),
        t("Le juge repère le déclic.", "The referee catches the click."),
        point(550, 1000, "Gare de la Feuille", "Leaf station"),
        point(560, 580, "Gradins ouest", "West stands"),
        point(820, 550, "Tribune arbitrale", "Referees’ stand")),
      route("school", t("Rejouer sans outil", "Replay unaided"),
        t("Itinéraire retenu. Rejoins « Gradins est », puis « Hôtel de la Feuille » et termine au repère « École du stade ».", "Route chosen. Go to East stands, then Leaf hotel and finish at Stadium school."),
        t("Le geste devient clair.", "The gesture becomes clear."),
        point(1300, 380, "Gradins est", "East stands"),
        point(410, 545, "Hôtel de la Feuille", "Leaf hotel"),
        point(990, 335, "École du stade", "Stadium school"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Bande de match » doit arriver à destination.", "The match tape must reach its destination.")]
  });
}
