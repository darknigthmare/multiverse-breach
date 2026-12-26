export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-avatar-navi", universe: "Avatar (Na'vi)", lead: "commission", recall: [3, 1],
    heroId: "jake_sully_avatar", name: "Jake Sully",
    itemId: "avatar_navi_bow", item: { name: t("Arc long Omatikaya", "Omatikaya longbow") },
    source: "DLC/AvatarNavi/data/expandedUniverses.js#jake_sully_avatar",
    sourceRefs: ["DLC/AvatarNavi/data/expandedUniverses.js#jake_sully_avatar", "DLC/AvatarNavi/data/canonRosterWavePartA.js#avatar_navi_bow", "src/game/mosaicPlaceProfiles.js#Avatar (Na'vi)"],
    contentFile: "DLC/AvatarNavi/data/mosaicCharacterMissions.js",
    title: t("Le nid sans chant", "The silent nest"),
    premise: t("Le sous-bois se tait au crépuscule.", "The forest falls silent at dusk."),
    request: t("Guide les petits avant la nuit.", "Guide the young before nightfall."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Cloche du sous-bois ».", "Use the exhibit to pick a lead first. Then head for Forest bell."),
    clue: t("Un duvet bleu habille la corde.", "Blue down covers the string."),
    site: field("beacon", point(410, 545, "Graine lumineuse", "Glowing seed"),
      t("Poser « Graine lumineuse » au repère « Cloche du sous-bois ».", "Place the glowing seed at Forest bell."),
      t("Des ailes suivent la lueur.", "Wings follow the glow.")),
    question: t("Quelle piste suivre pour « Le nid sans chant » ?", "Which lead should you follow for “The silent nest”?"),
    paths: [
      route("nest", t("Ramener la couvée", "Return the brood"),
        t("Itinéraire retenu. Rejoins « Fougères du passage haut », puis « Arceaux de la rivière » et termine au repère « Nid de la berge ».", "Route chosen. Go to Upper trail ferns, then River arches and finish at Riverside nest."),
        t("Le chant reprend sur la berge.", "Song returns to the riverbank."),
        point(1300, 380, "Fougères du passage haut", "Upper trail ferns"),
        point(1480, 790, "Arceaux de la rivière", "River arches"),
        point(1150, 1030, "Nid de la berge", "Riverside nest")),
      route("home", t("Chercher un abri", "Find shelter"),
        t("Itinéraire retenu. Rejoins « Jumelles de la rive », puis « Éventail de la rive » et termine au repère « Voûte de l’Arbre-Maison ».", "Route chosen. Go to Bank twins, then River fan and finish at Hometree arch."),
        t("Les racines abritent toute la nichée.", "The roots shelter the whole brood."),
        point(550, 1000, "Jumelles de la rive", "Bank twins"),
        point(505, 285, "Éventail de la rive", "River fan"),
        point(820, 550, "Voûte de l’Arbre-Maison", "Hometree arch"))
    ],
    refused: [t("Siffler trop fort", "Whistle loudly"),
      t("Les chasseurs entendraient.", "Hunters would hear.")]
  });
}
