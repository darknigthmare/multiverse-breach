export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "wing-test", universe: "Superhero Movie", lead: "commission", recall: [3, 1],
    heroId: "rick_riker_sm", name: "Rick Riker / Dragonfly",
    itemId: "superhero_movie_dragonfly_wing", item: { name: t("Harnais d’ailes de Dragonfly", "Dragonfly wing harness") },
    source: "DLC/SuperheroMovie/data/expandedUniverses.js#rick_riker_sm",
    sourceRefs: ["DLC/SuperheroMovie/data/expandedUniverses.js#rick_riker_sm", "src/game/heroes.js#superhero_movie_dragonfly_wing", "src/game/mosaicPlaceProfiles.js#Superhero Movie"],
    contentFile: "DLC/SuperheroMovie/data/mosaicCharacterMissions.js",
    title: t("Vol stationnaire", "Hover test"),
    premise: t("Le vent tourne chaque fois que la caméra s’allume.", "The wind changes whenever the camera starts rolling."),
    request: t("Répare le capteur avant ma prochaine démonstration.", "Fix the sensor before my next demonstration."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Capteurs urbains ».", "Use the exhibit to pick a lead first. Then head for City collectors."),
    clue: t("Les deux ailes portent des plis en sens opposé.", "The two wings are creased in opposite directions."),
    site: field("repair", point(470, 1020, "Capteur de vent", "Wind sensor"),
      t("Réparer « Capteur de vent » au repère « Capteurs urbains ».", "Repair the wind sensor at City collectors."),
      t("Le capteur pointe droit vers la terrasse.", "The sensor points straight at the terrace.")),
    question: t("Quelle piste suivre pour « Vol stationnaire » ?", "Which lead should you follow for “Hover test”?"),
    paths: [
      route("radio", t("Comparer les relevés de la presse", "Compare the press readings"),
        t("Itinéraire retenu. Rejoins « Malles du studio », puis « Parabole de la terrasse » et termine au repère « Émetteur de la presse ».", "Route chosen. Go to Studio trunks, then Terrace dish and finish at Press transmitter."),
        t("Ils ont diffusé ma chute au ralenti. Quelle chance.", "They aired my fall in slow motion. Lucky me."),
        point(1080, 1040, "Malles du studio", "Studio trunks"),
        point(1120, 550, "Parabole de la terrasse", "Terrace dish"),
        point(700, 790, "Émetteur de la presse", "Press transmitter")),
      route("water", t("Vérifier le courant au château d’eau", "Check the current by the water tower"),
        t("Itinéraire retenu. Rejoins « Balustrade des toits », puis « Ventilateurs du toit » et termine au repère « Château d’eau des toits ».", "Route chosen. Go to Roof railing, then Rooftop fans and finish at Rooftop water tower."),
        t("Ce couloir d’air me tient debout. Enfin, presque.", "This updraft keeps me upright. Almost."),
        point(1480, 550, "Balustrade des toits", "Roof railing"),
        point(490, 550, "Ventilateurs du toit", "Rooftop fans"),
        point(820, 550, "Château d’eau des toits", "Rooftop water tower"))
    ],
    refused: [t("Annoncer un record de vitesse", "Announce a speed record"),
      t("Un essai au sol ne vaut pas un record en vol.", "A ground test is no flight record.")]
  });
}
