export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "midnight-reel", universe: "Elvira", lead: "exhibit", recall: [1, 2],
    heroId: "elvira_mistress", name: "Elvira",
    itemId: "elvira_dagger", item: { name: t("Dague macabre", "Macabre dagger") },
    source: "DLC/Elvira/data/expandedUniverses.js#elvira_mistress",
    sourceRefs: ["DLC/Elvira/data/expandedUniverses.js#elvira_mistress", "DLC/Elvira/data/expandedUniverses.js#elvira_dagger", "src/game/mosaicPlaceProfiles.js#Elvira"],
    contentFile: "DLC/Elvira/data/mosaicCharacterMissions.js",
    title: t("La seconde fin", "The second ending"),
    premise: t("Chaque soir, le générique change au dernier rang.", "The credits change every night in the back row."),
    request: t("Aide-moi à choisir où projeter cette fin perdue.", "Help me pick a screen for this lost ending."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Bobines de pellicule ».", "The display case holds a clue. Look for Film reels as well."),
    clue: t("Une bande de film se reflète à l’envers dans la lame.", "A strip of film appears backwards in the blade."),
    site: field("recover", point(1300, 380, "Bobine sans étiquette", "Unlabelled reel"),
      t("Récupérer « Bobine sans étiquette » au repère « Bobines de pellicule ».", "Collect the unlabelled reel at Film reels."),
      t("Une étoile troue la dernière image.", "The final frame has a star punched through it."), "rotor"),
    question: t("Quelle piste suivre pour « La seconde fin » ?", "Which lead should you follow for “The second ending”?"),
    paths: [
      route("projector", t("Projeter sur le grand écran", "Use the big screen"),
        t("Itinéraire retenu. Rejoins « Guichet à auvent », puis « Marquise aux étoiles » et termine au repère « Écran de projection ».", "Route chosen. Go to Awning kiosk, then Star marquee and finish at Projection screen."),
        t("Toute la salle a vu le même fantôme.", "Everyone in the house saw the same ghost."),
        point(490, 550, "Guichet à auvent", "Awning kiosk"),
        point(820, 550, "Marquise aux étoiles", "Star marquee"),
        point(470, 1020, "Écran de projection", "Projection screen")),
      route("mirror", t("Projeter vers le miroir", "Project into the mirror"),
        t("Itinéraire retenu. Rejoins « Rideau à embrasses », puis « Rang de fauteuils » et termine au repère « Miroir à ampoules ».", "Route chosen. Go to Gathered curtains, then Row of seats and finish at Bulb mirror."),
        t("Dans la glace, le fantôme a enfin un nom.", "In the mirror the ghost finally has a name."),
        point(1510, 305, "Rideau à embrasses", "Gathered curtains"),
        point(1480, 790, "Rang de fauteuils", "Row of seats"),
        point(1150, 1030, "Miroir à ampoules", "Bulb mirror"))
    ],
    refused: [t("Couper la dernière image", "Cut the last frame"),
      t("C’est le seul photogramme avec l’étoile. Garde-le entier.", "It’s the only frame with the star. Keep it intact.")]
  });
}
