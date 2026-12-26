export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-altered-beast", universe: "Altered Beast", lead: "exhibit", recall: [1, 2],
    heroId: "centurion_ab", name: "Beast Centurion",
    itemId: "altered_beast_sigil", item: { name: t("Orbe spirituel", "Spirit orb") },
    source: "DLC/AlteredBeast/data/expandedUniverses.js#centurion_ab",
    sourceRefs: ["DLC/AlteredBeast/data/expandedUniverses.js#centurion_ab", "DLC/AlteredBeast/data/loreItemOverrides.js#Orbe spirituel", "src/game/mosaicPlaceProfiles.js#Altered Beast"],
    contentFile: "DLC/AlteredBeast/data/mosaicCharacterMissions.js",
    title: t("Deux voix dans l’urne", "Two voices in the urn"),
    premise: t("Deux ombres réclament le même corps.", "Two shadows claim the same body."),
    request: t("Sépare leurs souvenirs.", "Untangle their memories."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Amphore votive ».", "The display case holds a clue. Look for Votive amphora as well."),
    clue: t("Une lueur double traverse l’orbe.", "A twin glow crosses the orb."),
    site: field("recover", point(990, 335, "Éclat d’ambre", "Amber shard"),
      t("Récupérer « Éclat d’ambre » au repère « Amphore votive ».", "Collect the amber shard at Votive amphora."),
      t("Deux noms courent dans la résine.", "Two names run through the resin."), "probe"),
    question: t("Quelle piste suivre pour « Deux voix dans l’urne » ?", "Which lead should you follow for “Two voices in the urn”?"),
    paths: [
      route("urn", t("Répartir les cendres", "Divide the ashes"),
        t("Itinéraire retenu. Rejoins « Tombe du parvis », puis « Péristyle ruiné » et termine au repère « Urnes jumelles ».", "Route chosen. Go to Forecourt tomb, then Ruined peristyle and finish at Twin urns."),
        t("Chaque voix retrouve son urne.", "Each voice finds its urn."),
        point(1100, 550, "Tombe du parvis", "Forecourt tomb"),
        point(1280, 780, "Péristyle ruiné", "Ruined peristyle"),
        point(1510, 305, "Urnes jumelles", "Twin urns")),
      route("temple", t("Réciter les noms", "Recite the names"),
        t("Itinéraire retenu. Rejoins « Offrande du seuil », puis « Caveau de la voie basse » et termine au repère « Temple de la colline ».", "Route chosen. Go to Threshold offering, then Lower road crypt and finish at Hill temple."),
        t("Deux statues ouvrent les yeux.", "Two statues open their eyes."),
        point(590, 690, "Offrande du seuil", "Threshold offering"),
        point(700, 790, "Caveau de la voie basse", "Lower road crypt"),
        point(510, 550, "Temple de la colline", "Hill temple"))
    ],
    refused: [t("Avaler l’éclat", "Swallow the shard"),
      t("Les voix se disputent déjà.", "The voices are already arguing.")]
  });
}
