export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-jersey-devil", universe: "Jersey Devil", lead: "commission", recall: [3, 1],
    heroId: "jersey_devil_jersey_devil", name: "Jersey Devil",
    itemId: "jersey_devil_nitro_bottle", item: { name: t("Bouteille de nitroglycérine", "Nitroglycerin Bottle") },
    source: "DLC/JerseyDevil/data/canonRosterWavePartF.js#Jersey Devil",
    sourceRefs: ["DLC/JerseyDevil/data/canonRosterWavePartF.js#Jersey Devil", "DLC/JerseyDevil/data/canonRosterWavePartF.js#Bouteille de nitroglycérine", "src/game/mosaicPlaceProfiles.js#Jersey Devil"],
    contentFile: "DLC/JerseyDevil/data/mosaicCharacterMissions.js",
    title: t("Musée instable", "Unstable museum"),
    premise: t("Le fossile éternue.", "The fossil sneezes."),
    request: t("On hésite entre « Vitrine du fossile » et « Catalogue ». Retrouve la bonne piste.", "We have two leads, Fossil display and Museum catalogs. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Porte des réserves ».", "Use the exhibit to pick a lead first. Then head for Storeroom arch."),
    clue: t("La bouteille tremble.", "The bottle shakes."),
    site: field("secure", point(1510, 305, "Caisse fragile", "Fragile crate"),
      t("Sécuriser « Caisse fragile » au repère « Porte des réserves ».", "Secure the fragile crate at Storeroom arch."),
      t("« Caisse fragile » · La voie est sûre. Les deux itinéraires sont praticables.", "Fragile crate · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Musée instable » ?", "Which lead should you follow for “Unstable museum”?"),
    paths: [
      route("skeleton", t("Calmer le fossile", "Calm the fossil"),
        t("Itinéraire retenu. Rejoins « Lampes de veille », puis « Loup de bal » et termine au repère « Vitrine du fossile ».", "Route chosen. Go to Night lights, then Masquerade mask and finish at Fossil display."),
        t("Le silence revient.", "Silence returns."),
        point(1120, 550, "Lampes de veille", "Night lights"),
        point(470, 1020, "Loup de bal", "Masquerade mask"),
        point(765, 325, "Vitrine du fossile", "Fossil display")),
      route("books", t("Corriger le catalogue", "Correct the catalogue"),
        t("Itinéraire retenu. Rejoins « Plume de collection », puis « Vitrine du papillon » et termine au repère « Catalogue ».", "Route chosen. Go to Feather exhibit, then Moth display and finish at Museum catalogs."),
        t("Espèce vivante confirmée.", "Living species confirmed."),
        point(1150, 1030, "Plume de collection", "Feather exhibit"),
        point(490, 550, "Vitrine du papillon", "Moth display"),
        point(505, 285, "Catalogue", "Museum catalogs"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Porte des réserves » doit rester sûr.", "The route past Storeroom arch must stay safe.")]
  });
}
