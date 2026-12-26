export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-band-maid", universe: "Band-Maid", lead: "commission", recall: [3, 1],
    heroId: "bandmaid_avatar", name: "Maid Rocker",
    itemId: "band_maid_sigil", item: { name: t("Serre-tête de maid", "Maid Headband") },
    source: "DLC/BandMaid/data/expandedUniverses.js#bandmaid_avatar",
    sourceRefs: ["DLC/BandMaid/data/expandedUniverses.js#bandmaid_avatar", "DLC/BandMaid/data/loreItemOverrides.js#Serre-tete de maid", "src/game/mosaicPlaceProfiles.js#Band-Maid"],
    contentFile: "DLC/BandMaid/data/mosaicCharacterMissions.js",
    title: t("Thé amplifié", "Amplified tea"),
    premise: t("Le service gronde.", "Tea service growls."),
    request: t("On hésite entre « Théière du service » et « Estrade rubis ». Retrouve la bonne piste.", "We have two leads, Porcelain teapot and Ruby stage. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Desserte des loges ».", "Use the exhibit to pick a lead first. Then head for Dressing room trolley."),
    clue: t("Une tasse capte la basse.", "A cup picks up bass."),
    site: field("secure", point(550, 1000, "Plateau vibrant", "Vibrating tray"),
      t("Sécuriser « Plateau vibrant » au repère « Desserte des loges ».", "Secure the vibrating tray at Dressing room trolley."),
      t("« Plateau vibrant » · La voie est sûre. Les deux itinéraires sont praticables.", "Vibrating tray · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Thé amplifié » ?", "Which lead should you follow for “Amplified tea”?"),
    paths: [
      route("set", t("Isoler la théière", "Isolate the teapot"),
        t("Itinéraire retenu. Rejoins « Basse de la coulisse », puis « Estrade saphir » et termine au repère « Théière du service ».", "Route chosen. Go to Backstage bass, then Sapphire stage and finish at Porcelain teapot."),
        t("Silence en loge.", "Quiet backstage."),
        point(510, 550, "Basse de la coulisse", "Backstage bass"),
        point(1100, 550, "Estrade saphir", "Sapphire stage"),
        point(1150, 1030, "Théière du service", "Porcelain teapot")),
      route("ruby", t("Amplifier les tasses", "Amplify the cups"),
        t("Itinéraire retenu. Rejoins « Guitare de la coulisse », puis « Escalier des rappels » et termine au repère « Estrade rubis ».", "Route chosen. Go to Backstage guitar, then Encore stairs and finish at Ruby stage."),
        t("Le public trinque.", "The audience toasts."),
        point(1300, 380, "Guitare de la coulisse", "Backstage guitar"),
        point(990, 335, "Escalier des rappels", "Encore stairs"),
        point(820, 550, "Estrade rubis", "Ruby stage"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Desserte des loges » doit rester sûr.", "The route past Dressing room trolley must stay safe.")]
  });
}
