export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-horribly-slow-murderer", universe: "The Horribly Slow Murderer", lead: "commission", recall: [3, 1],
    heroId: "ginosaji_jack", name: "Jack Cucchiaio",
    itemId: "ginosaji_body_padding", item: { name: t("Rembourrage improvisé", "Improvised Body Padding") },
    source: "DLC/TheHorriblySlowMurderer/data/canonRosterWavePartA.js#ginosaji_jack",
    sourceRefs: ["DLC/TheHorriblySlowMurderer/data/canonRosterWavePartA.js#ginosaji_jack", "DLC/TheHorriblySlowMurderer/data/canonRosterWavePartA.js#ginosaji_body_padding", "src/game/mosaicPlaceProfiles.js#The Horribly Slow Murderer"],
    contentFile: "DLC/TheHorriblySlowMurderer/data/mosaicCharacterMissions.js",
    title: t("Encore une cuillère", "Another spoon"),
    premise: t("Jack entend un tintement.", "Jack hears clinking."),
    request: t("On hésite entre « Évier de Jack » et « Marmite à couvercle ». Retrouve la bonne piste.", "We have two leads, Jack’s sink and Lidded cooking pot. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Tiroir à cuillères ».", "Use the exhibit to pick a lead first. Then head for Spoon drawer."),
    clue: t("Le rembourrage résonne.", "Padding rings."),
    site: field("secure", point(820, 550, "Tiroir vibrant", "Rattling drawer"),
      t("Sécuriser « Tiroir vibrant » au repère « Tiroir à cuillères ».", "Secure the rattling drawer at Spoon drawer."),
      t("« Tiroir vibrant » · La voie est sûre. Les deux itinéraires sont praticables.", "Rattling drawer · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Encore une cuillère » ?", "Which lead should you follow for “Another spoon”?"),
    paths: [
      route("sink", t("Noyer le bruit", "Drown out the noise"),
        t("Itinéraire retenu. Rejoins « Four de la cuisine », puis « Chauffe-eau » et termine au repère « Évier de Jack ».", "Route chosen. Go to Kitchen oven, then Water heater and finish at Jack’s sink."),
        t("Le robinet couvre tout.", "Water masks everything."),
        point(1300, 380, "Four de la cuisine", "Kitchen oven"),
        point(1480, 550, "Chauffe-eau", "Water heater"),
        point(490, 550, "Évier de Jack", "Jack’s sink")),
      route("pot", t("Fermer la marmite", "Cover the pot"),
        t("Itinéraire retenu. Rejoins « Poste de cuisine », puis « Fleurs de la fenêtre » et termine au repère « Marmite à couvercle ».", "Route chosen. Go to Kitchen radio, then Windowsill flowers and finish at Lidded cooking pot."),
        t("Le couvercle tinte.", "The lid rings."),
        point(1150, 1030, "Poste de cuisine", "Kitchen radio"),
        point(1420, 790, "Fleurs de la fenêtre", "Windowsill flowers"),
        point(700, 790, "Marmite à couvercle", "Lidded cooking pot"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Tiroir à cuillères » doit rester sûr.", "The route past Spoon drawer must stay safe.")]
  });
}
