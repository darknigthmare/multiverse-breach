export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-solar-opposites", universe: "Solar Opposites", lead: "commission", recall: [3, 1],
    heroId: "korvo_solar", name: "Korvo",
    itemId: "solar_shrink_ray", item: { name: t("Rayon réducteur de Yumyulack", "Yumyulack Shrink Ray") },
    source: "DLC/SolarOpposites/data/solarOppositesSirenStarWarsPack.js#korvo_solar",
    sourceRefs: ["DLC/SolarOpposites/data/solarOppositesSirenStarWarsPack.js#korvo_solar", "DLC/SolarOpposites/data/solarOppositesSirenStarWarsPack.js#solar_shrink_ray", "src/game/mosaicPlaceProfiles.js#Solar Opposites"],
    contentFile: "DLC/SolarOpposites/data/mosaicCharacterMissions.js",
    title: t("Miniature évadée", "Escaped miniature"),
    premise: t("Un quartier s’échappe.", "A district escapes."),
    request: t("On hésite entre « Modules étroits derrière la clôture » et « Antenne de secours tournée vers le ciel ». Retrouve la bonne piste.", "We have two leads, Fenced modules and Backup antenna. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Mur à compartiments d’observation ».", "Use the exhibit to pick a lead first. Then head for Observation wall."),
    clue: t("Le rayon rétrécit.", "The beam shrinks."),
    site: field("secure", point(1300, 380, "Cloison transparente", "Clear partition"),
      t("Sécuriser « Cloison transparente » au repère « Mur à compartiments d’observation ».", "Secure the clear partition at Observation wall."),
      t("« Cloison transparente » · La voie est sûre. Les deux itinéraires sont praticables.", "Clear partition · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Miniature évadée » ?", "Which lead should you follow for “Escaped miniature”?"),
    paths: [
      route("boxes", t("Recompter les modules", "Count the modules"),
        t("Itinéraire retenu. Rejoins « Souffle de l’impact au sommet du pavillon bleu », puis « Racines en boules prune et rose à germes phosphorescents sur le bord ouest de la clôture » et termine au repère « Modules étroits derrière la clôture ».", "Route chosen. Go to Saucer on the blue roof, then Glowing pink roots and finish at Fenced modules."),
        t("Korvo retrouve la rue.", "Korvo finds the street."),
        point(765, 325, "Souffle de l’impact au sommet du pavillon bleu", "Saucer on the blue roof"),
        point(550, 1000, "Racines en boules prune et rose à germes phosphorescents sur le bord ouest de la clôture", "Glowing pink roots"),
        point(760, 780, "Modules étroits derrière la clôture", "Fenced modules")),
      route("dish", t("Diffuser une annonce", "Broadcast a notice"),
        t("Itinéraire retenu. Rejoins « Champ de pointes de verre bleu se resserrant vers le sommet, ombre de base violette », puis « Maison attenante mauve à cheminée oblique et fenêtre allumée côté est » et termine au repère « Antenne de secours tournée vers le ciel ».", "Route chosen. Go to Blue glass spires, then Mauve house and finish at Backup antenna."),
        t("Une voix minuscule répond.", "A tiny voice answers."),
        point(1510, 305, "Champ de pointes de verre bleu se resserrant vers le sommet, ombre de base violette", "Blue glass spires"),
        point(1120, 550, "Maison attenante mauve à cheminée oblique et fenêtre allumée côté est", "Mauve house"),
        point(1150, 1030, "Antenne de secours tournée vers le ciel", "Backup antenna"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Mur à compartiments d’observation » doit rester sûr.", "The route past Observation wall must stay safe.")]
  });
}
