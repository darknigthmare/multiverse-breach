export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-boruto-two-blue-vortex", universe: "Boruto: Two Blue Vortex", lead: "commission", recall: [3, 1],
    heroId: "boruto_tbv", name: "Boruto Uzumaki Two Blue Vortex",
    itemId: "uzuhiko_formula", item: { name: t("Formule du Rasengan Uzuhiko", "Rasengan Uzuhiko Formula") },
    source: "DLC/BorutoTwoBlueVortex/data/requestedUniverseWave.js#boruto_tbv",
    sourceRefs: ["DLC/BorutoTwoBlueVortex/data/requestedUniverseWave.js#boruto_tbv", "DLC/BorutoTwoBlueVortex/data/requestedUniverseWave.js#uzuhiko_formula", "src/game/mosaicPlaceProfiles.js#Boruto: Two Blue Vortex"],
    contentFile: "DLC/BorutoTwoBlueVortex/data/mosaicCharacterMissions.js",
    title: t("Rotation perdue", "Lost rotation"),
    premise: t("La rue tourne sous les réfugiés.", "The street spins beneath refugees."),
    request: t("On hésite entre « Refuge de la Feuille » et « Tour du nord ». Retrouve la bonne piste.", "We have two leads, Leaf shelter and North tower. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Écran hors service ».", "Use the exhibit to pick a lead first. Then head for Broken screen."),
    clue: t("La spirale épouse le sol.", "The spiral follows the ground."),
    site: field("beacon", point(1100, 550, "Balise tournante", "Spinning beacon"),
      t("Poser « Balise tournante » au repère « Écran hors service ».", "Place the spinning beacon at Broken screen."),
      t("« Balise tournante » · Le signal est visible depuis les deux chemins.", "Spinning beacon · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Rotation perdue » ?", "Which lead should you follow for “Lost rotation”?"),
    paths: [
      route("refuge", t("Stabiliser le refuge", "Steady the refuge"),
        t("Itinéraire retenu. Rejoins « Mur du nord-ouest », puis « Gare désaffectée » et termine au repère « Refuge de la Feuille ».", "Route chosen. Go to Northwest wall, then Abandoned station and finish at Leaf shelter."),
        t("Le sol cesse de tanguer.", "The floor stops rocking."),
        point(410, 545, "Mur du nord-ouest", "Northwest wall"),
        point(550, 1000, "Gare désaffectée", "Abandoned station"),
        point(490, 790, "Refuge de la Feuille", "Leaf shelter")),
      route("tower", t("Viser la tour", "Sight the tower"),
        t("Itinéraire retenu. Rejoins « Tribune éventrée », puis « Archives du stade » et termine au repère « Tour du nord ».", "Route chosen. Go to Shattered grandstand, then Stadium archives and finish at North tower."),
        t("La verticale revient.", "Vertical alignment returns."),
        point(765, 325, "Tribune éventrée", "Shattered grandstand"),
        point(1420, 550, "Archives du stade", "Stadium archives"),
        point(1510, 305, "Tour du nord", "North tower"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Écran hors service ».", "Witnesses need to see the signal from Broken screen.")]
  });
}
