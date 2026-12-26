export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-rugrats", universe: "Rugrats", lead: "commission", recall: [3, 1],
    heroId: "tommy_pickles", name: "Tommy Pickles",
    itemId: "rugrats_sigil", item: { name: t("Poupée Reptar", "Reptar Doll") },
    source: "DLC/Rugrats/data/expandedUniverses.js#tommy_pickles",
    sourceRefs: ["DLC/Rugrats/data/expandedUniverses.js#tommy_pickles", "DLC/Rugrats/data/loreItemOverrides.js#Poupee Reptar", "src/game/mosaicPlaceProfiles.js#Rugrats"],
    contentFile: "DLC/Rugrats/data/mosaicCharacterMissions.js",
    title: t("Fort Reptar", "Fort Reptar"),
    premise: t("Reptar menace le fort.", "Reptar threatens the fort."),
    request: t("On hésite entre « Toboggan de jardin » et « Bac à sable géant ». Retrouve la bonne piste.", "We have two leads, Yard slide and Giant sandbox. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Fort de sable ».", "Use the exhibit to pick a lead first. Then head for Sand fort."),
    clue: t("Du sable dans les dents.", "Sandy teeth."),
    site: field("recover", point(1480, 550, "Tour de sable", "Sand tower"),
      t("Récupérer « Tour de sable » au repère « Fort de sable ».", "Collect the sand tower at Sand fort."),
      t("« Tour de sable » · Objet en main. Transporte-le jusqu’au dernier repère.", "Sand tower · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Fort Reptar » ?", "Which lead should you follow for “Fort Reptar”?"),
    paths: [
      route("slide", t("Évacuer en glissant", "Escape down the slide"),
        t("Itinéraire retenu. Rejoins « Petit seau de dînette », puis « Balle du toboggan » et termine au repère « Toboggan de jardin ».", "Route chosen. Go to Toy bucket, then Slide ball and finish at Yard slide."),
        t("Tommy atterrit.", "Tommy lands."),
        point(1080, 1040, "Petit seau de dînette", "Toy bucket"),
        point(410, 545, "Balle du toboggan", "Slide ball"),
        point(505, 285, "Toboggan de jardin", "Yard slide")),
      route("sand", t("Creuser un fossé", "Dig a moat"),
        t("Itinéraire retenu. Rejoins « Tige au coin du jardin », puis « Palissade de verdure » et termine au repère « Bac à sable géant ».", "Route chosen. Go to Daisy in the garden corner, then Green fence and finish at Giant sandbox."),
        t("Reptar prend un bain.", "Reptar bathes."),
        point(1510, 305, "Tige au coin du jardin", "Daisy in the garden corner"),
        point(550, 1000, "Palissade de verdure", "Green fence"),
        point(820, 550, "Bac à sable géant", "Giant sandbox"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Tour de sable » doit arriver à destination.", "The sand tower must reach its destination.")]
  });
}
