export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-trololo", universe: "Trololo", lead: "commission", recall: [3, 1],
    heroId: "trololo_eduard_khil", name: "Eduard Khil",
    itemId: "trololo_stage_microphone", item: { name: t("Micro de scène vintage", "Vintage Stage Microphone") },
    source: "DLC/Trololo/data/canonRosterWavePartA.js#trololo_eduard_khil",
    sourceRefs: ["DLC/Trololo/data/canonRosterWavePartA.js#trololo_eduard_khil", "DLC/Trololo/data/canonRosterWavePartA.js#trololo_stage_microphone", "src/game/mosaicPlaceProfiles.js#Trololo"],
    contentFile: "DLC/Trololo/data/mosaicCharacterMissions.js",
    title: t("Sourire en direct", "Live smile"),
    premise: t("Le studio diffuse en silence.", "Studio broadcasts silence."),
    request: t("On hésite entre « Cabine de la régie » et « Bouquets du rideau ». Retrouve la bonne piste.", "We have two leads, Production booth and Curtain bouquets. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Caméra du direct ».", "Use the exhibit to pick a lead first. Then head for Broadcast camera."),
    clue: t("Le micro fonctionne.", "The mic works."),
    site: field("scan", point(1300, 380, "Bobine muette", "Silent reel"),
      t("Examiner « Bobine muette » au repère « Caméra du direct ».", "Inspect the silent reel at Broadcast camera."),
      t("« Bobine muette » · Le relevé confirme les deux pistes.", "Silent reel · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Sourire en direct » ?", "Which lead should you follow for “Live smile”?"),
    paths: [
      route("booth", t("Prévenir la régie", "Notify the booth"),
        t("Itinéraire retenu. Rejoins « Escalier de la vocalise », puis « Enceinte du studio » et termine au repère « Cabine de la régie ».", "Route chosen. Go to Vocalise staircase, then Studio speaker and finish at Production booth."),
        t("Les voix reviennent.", "Voices return."),
        point(820, 550, "Escalier de la vocalise", "Vocalise staircase"),
        point(490, 550, "Enceinte du studio", "Studio speaker"),
        point(1480, 550, "Cabine de la régie", "Production booth")),
      route("flowers", t("Saluer le public", "Greet the audience"),
        t("Itinéraire retenu. Rejoins « Ampli de la régie », puis « Platine du studio » et termine au repère « Bouquets du rideau ».", "Route chosen. Go to Control room amplifier, then Studio deck and finish at Curtain bouquets."),
        t("Les bouquets volent.", "Flowers fly."),
        point(550, 1000, "Ampli de la régie", "Control room amplifier"),
        point(1120, 790, "Platine du studio", "Studio deck"),
        point(1450, 790, "Bouquets du rideau", "Curtain bouquets"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Bobine muette ».", "Go back and check “Silent reel”.")]
  });
}
