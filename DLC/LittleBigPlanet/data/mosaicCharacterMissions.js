export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-little-big-planet", universe: "LittleBigPlanet", lead: "commission", recall: [3, 1],
    heroId: "sackboy_lbp", name: "Sackboy",
    itemId: "grappling_hook_lbp", item: { name: t("Grappin", "Grappling hook") },
    source: "DLC/LittleBigPlanet/data/expandedUniverses.js#sackboy_lbp",
    sourceRefs: ["DLC/LittleBigPlanet/data/expandedUniverses.js#sackboy_lbp", "DLC/LittleBigPlanet/data/expandedUniverses.js#grappling_hook_lbp", "src/game/mosaicPlaceProfiles.js#LittleBigPlanet"],
    contentFile: "DLC/LittleBigPlanet/data/mosaicCharacterMissions.js",
    title: t("Du fil à retordre", "A tangled yarn"),
    premise: t("Le jardin se découd.", "The garden is unravelling."),
    request: t("Rattrape le fil.", "Catch the thread."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Roue de la couture ».", "Use the exhibit to pick a lead first. Then head for Stitch wheel."),
    clue: t("Un nœud bloque le crochet.", "A knot jams the hook."),
    site: field("recover", point(1080, 1040, "Bobine à ressort", "Spring spool"),
      t("Récupérer « Bobine à ressort » au repère « Roue de la couture ».", "Collect the spring spool at Stitch wheel."),
      t("Le ressort tord la laine.", "The spring twists the wool."), "rotor"),
    question: t("Quelle piste suivre pour « Du fil à retordre » ?", "Which lead should you follow for “A tangled yarn”?"),
    paths: [
      route("windmill", t("Tisser au vent", "Weave in the wind"),
        t("Itinéraire retenu. Rejoins « Petit théâtre de feutrine », puis « Épingle à tête ronde » et termine au repère « Moulin de papier ».", "Route chosen. Go to Little felt theater, then Round pin and finish at Paper mill."),
        t("Le moulin recoud le sol.", "The mill sews the ground."),
        point(820, 550, "Petit théâtre de feutrine", "Little felt theater"),
        point(490, 580, "Épingle à tête ronde", "Round pin"),
        point(505, 285, "Moulin de papier", "Paper mill")),
      route("balloon", t("Rapiécer le ballon", "Patch the balloon"),
        t("Itinéraire retenu. Rejoins « Massif des pièces rapportées », puis « Plate-bande de tissu » et termine au repère « Montgolfière du jardin ».", "Route chosen. Go to Patchwork bed, then Fabric bed and finish at Garden balloon."),
        t("Le jardin prend son envol.", "The garden takes flight."),
        point(1480, 790, "Massif des pièces rapportées", "Patchwork bed"),
        point(1460, 550, "Plate-bande de tissu", "Fabric bed"),
        point(1120, 550, "Montgolfière du jardin", "Garden balloon"))
    ],
    refused: [t("Tirer d’un coup", "Yank hard"),
      t("Tout se déferait.", "It would all unravel.")]
  });
}
