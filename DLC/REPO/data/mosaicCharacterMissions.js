export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-repo", universe: "R.E.P.O.", lead: "commission", recall: [3, 1],
    heroId: "repo_orange_semibot", name: "Orange Semibot",
    itemId: "repo_c_a_r_t_trolley", item: { name: t("Chariot C.A.R.T.", "C.A.R.T. Trolley") },
    source: "DLC/REPO/data/canonRosterWavePartK.js#Orange Semibot",
    sourceRefs: ["DLC/REPO/data/canonRosterWavePartK.js#Orange Semibot", "DLC/REPO/data/canonRosterWavePartK.js#C.A.R.T. Trolley", "src/game/mosaicPlaceProfiles.js#R.E.P.O."],
    contentFile: "DLC/REPO/data/mosaicCharacterMissions.js",
    title: t("Fragile bénéfice", "Fragile profit"),
    premise: t("Les verres tremblent.", "Glasses rattle."),
    request: t("On hésite entre « Caisses d’emballage » et « Balance de pesée ». Retrouve la bonne piste.", "We have two leads, Packing crates and Weighing station. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Chariot de verres ».", "Use the exhibit to pick a lead first. Then head for Glassware trolley."),
    clue: t("La roue saute.", "A wheel jumps."),
    site: field("recover", point(820, 550, "Cale rembourrée", "Padded brace"),
      t("Récupérer « Cale rembourrée » au repère « Chariot de verres ».", "Collect the padded brace at Glassware trolley."),
      t("« Cale rembourrée » · Objet en main. Transporte-le jusqu’au dernier repère.", "Padded brace · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Fragile bénéfice » ?", "Which lead should you follow for “Fragile profit”?"),
    paths: [
      route("crate", t("Emballer le lot", "Pack the load"),
        t("Itinéraire retenu. Rejoins « Vase en céramique », puis « Palettes empilées » et termine au repère « Caisses d’emballage ».", "Route chosen. Go to Ceramic vase, then Stacked pallets and finish at Packing crates."),
        t("Rien de cassé.", "No breakage."),
        point(510, 550, "Vase en céramique", "Ceramic vase"),
        point(1150, 1030, "Palettes empilées", "Stacked pallets"),
        point(505, 285, "Caisses d’emballage", "Packing crates")),
      route("scale", t("Vérifier le poids", "Check the weight"),
        t("Itinéraire retenu. Rejoins « Caisses de stockage », puis « Palan de manutention » et termine au repère « Balance de pesée ».", "Route chosen. Go to Storage boxes, then Freight hoist and finish at Weighing station."),
        t("Quota atteint.", "Quota reached."),
        point(470, 1020, "Caisses de stockage", "Storage boxes"),
        point(1510, 305, "Palan de manutention", "Freight hoist"),
        point(1300, 380, "Balance de pesée", "Weighing station"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Cale rembourrée » doit arriver à destination.", "The padded brace must reach its destination.")]
  });
}
