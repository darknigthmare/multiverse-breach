export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-night-of-the-living-dead", universe: "Night of the Living Dead", lead: "commission", recall: [3, 1],
    heroId: "ben_nold", name: "Ben",
    itemId: "night_living_dead_radio", item: { name: t("Radio de la ferme", "Farmhouse Radio") },
    source: "DLC/NightOfTheLivingDead/data/expandedUniverses.js#ben_nold",
    sourceRefs: ["DLC/NightOfTheLivingDead/data/expandedUniverses.js#ben_nold", "DLC/NightOfTheLivingDead/data/expandedUniverses.js#Radio de la ferme", "src/game/mosaicPlaceProfiles.js#Night of the Living Dead"],
    contentFile: "DLC/NightOfTheLivingDead/data/mosaicCharacterMissions.js",
    title: t("Voix du sous-sol", "Basement voice"),
    premise: t("Une main cherche la radio.", "A hand reaches for the radio."),
    request: t("On hésite entre « Ferme barricadée » et « Grange de la ferme ». Retrouve la bonne piste.", "We have two leads, Barricaded farmhouse and Farm barn. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Soupirail de la cave ».", "Use the exhibit to pick a lead first. Then head for Cellar vent."),
    clue: t("Le bulletin saute.", "The broadcast skips."),
    site: field("secure", point(1100, 550, "Soupirail ouvert", "Open vent"),
      t("Sécuriser « Soupirail ouvert » au repère « Soupirail de la cave ».", "Secure the open vent at Cellar vent."),
      t("« Soupirail ouvert » · La voie est sûre. Les deux itinéraires sont praticables.", "Open vent · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Voix du sous-sol » ?", "Which lead should you follow for “Basement voice”?"),
    paths: [
      route("farm", t("Barricader la ferme", "Fortify the farm"),
        t("Itinéraire retenu. Rejoins « Stèles du talus », puis « Maïs de la cour » et termine au repère « Ferme barricadée ».", "Route chosen. Go to Hillside headstones, then Yard corn and finish at Barricaded farmhouse."),
        t("Ben gagne du temps.", "Ben buys time."),
        point(505, 285, "Stèles du talus", "Hillside headstones"),
        point(1300, 380, "Maïs de la cour", "Yard corn"),
        point(765, 325, "Ferme barricadée", "Barricaded farmhouse")),
      route("barn", t("Appeler la grange", "Call the barn"),
        t("Itinéraire retenu. Rejoins « Poteau de la barrière », puis « Arbres de la grange » et termine au repère « Grange de la ferme ».", "Route chosen. Go to Gate post, then Bare trees by the barn and finish at Farm barn."),
        t("Une lampe répond.", "A lamp answers."),
        point(550, 1000, "Poteau de la barrière", "Gate post"),
        point(1480, 790, "Arbres de la grange", "Bare trees by the barn"),
        point(1150, 1030, "Grange de la ferme", "Farm barn"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Soupirail de la cave » doit rester sûr.", "The route past Cellar vent must stay safe.")]
  });
}
