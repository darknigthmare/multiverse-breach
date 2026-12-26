export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-ice-age", universe: "Ice Age", lead: "commission", recall: [3, 1],
    heroId: "manny_iceage", name: "Manny",
    itemId: "ice_age_acorn", item: { name: t("Gland de Scrat", "Scrat’s acorn") },
    source: "DLC/IceAge/data/expandedUniverses.js#manny_iceage",
    sourceRefs: ["DLC/IceAge/data/expandedUniverses.js#manny_iceage", "DLC/IceAge/data/expandedUniverses.js#Gland de Scrat", "src/game/mosaicPlaceProfiles.js#Ice Age"],
    contentFile: "DLC/IceAge/data/mosaicCharacterMissions.js",
    title: t("Un gland de travers", "One crooked acorn"),
    premise: t("La plaine craque sous le troupeau.", "The plain cracks under the herd."),
    request: t("Cherche un sol stable.", "Find stable ground."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Arche de la faille ».", "Use the exhibit to pick a lead first. Then head for Ice arch over the rift."),
    clue: t("La coque porte du givre.", "Frost coats the shell."),
    site: field("beacon", point(820, 550, "Fanion de migration", "Migration flag"),
      t("Poser « Fanion de migration » au repère « Arche de la faille ».", "Place the migration flag at Ice arch over the rift."),
      t("La fente suit la pente.", "The crack follows the slope.")),
    question: t("Quelle piste suivre pour « Un gland de travers » ?", "Which lead should you follow for “One crooked acorn”?"),
    paths: [
      route("cairn", t("Longer la crête", "Follow the ridge"),
        t("Itinéraire retenu. Rejoins « Sérac de la piste basse », puis « Tables de la berge » et termine au repère « Cairn de la piste haute ».", "Route chosen. Go to Lower trail icefall, then River slabs and finish at High trail cairn."),
        t("Le roc porte les mammouths.", "Rock supports the mammoths."),
        point(700, 790, "Sérac de la piste basse", "Lower trail icefall"),
        point(550, 1000, "Tables de la berge", "River slabs"),
        point(505, 285, "Cairn de la piste haute", "High trail cairn")),
      route("shrub", t("Rejoindre les pins", "Reach the pines"),
        t("Itinéraire retenu. Rejoins « Terrasse du dégel », puis « Lac de fonte » et termine au repère « Îlot de résineux ».", "Route chosen. Go to Thaw ledge, then Melt lake and finish at Pine island."),
        t("Les racines retiennent la berge.", "Roots hold the bank."),
        point(1480, 550, "Terrasse du dégel", "Thaw ledge"),
        point(1420, 790, "Lac de fonte", "Melt lake"),
        point(1110, 790, "Îlot de résineux", "Pine island"))
    ],
    refused: [t("Enfouir le gland", "Bury the acorn"),
      t("Encore une faille !", "Another rift!")]
  });
}
