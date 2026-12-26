export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-bittrip", universe: "BIT.TRIP", lead: "commission", recall: [3, 1],
    heroId: "bit_trip_commander_video", name: "CommanderVideo",
    itemId: "bit_trip_bit_trip_paddle", item: { name: t("Raquette BIT.TRIP", "BIT.TRIP Paddle") },
    source: "DLC/BITTRIP/data/canonRosterWavePartI.js#CommanderVideo",
    sourceRefs: ["DLC/BITTRIP/data/canonRosterWavePartI.js#CommanderVideo", "DLC/BITTRIP/data/canonRosterWavePartI.js#BIT.TRIP Paddle", "src/game/mosaicPlaceProfiles.js#BIT.TRIP"],
    contentFile: "DLC/BITTRIP/data/mosaicCharacterMissions.js",
    title: t("Rebond fantôme", "Ghost bounce"),
    premise: t("Un pixel frappe deux fois.", "One pixel hits twice."),
    request: t("On hésite entre « Cassette de boucle » et « Double rebond ». Retrouve la bonne piste.", "We have two leads, Loop cassette and Double bounce. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Égaliseur central ».", "Use the exhibit to pick a lead first. Then head for Central equalizer."),
    clue: t("Le signal revient plus bas.", "The signal returns lower."),
    site: field("repair", point(820, 550, "Curseur mobile", "Moving slider"),
      t("Réparer « Curseur mobile » au repère « Égaliseur central ».", "Repair the moving slider at Central equalizer."),
      t("« Curseur mobile » · Le mécanisme repart.", "Moving slider · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Rebond fantôme » ?", "Which lead should you follow for “Ghost bounce”?"),
    paths: [
      route("tape", t("Reboucler la piste", "Loop the track"),
        t("Itinéraire retenu. Rejoins « Borne de pause », puis « Bouton de reprise » et termine au repère « Cassette de boucle ».", "Route chosen. Go to Pause block, then Resume button and finish at Loop cassette."),
        t("Le cycle épouse le pas.", "The cycle follows footsteps."),
        point(1460, 790, "Borne de pause", "Pause block"),
        point(1380, 660, "Bouton de reprise", "Resume button"),
        point(1150, 1030, "Cassette de boucle", "Loop cassette")),
      route("trail", t("Doubler le saut", "Double the jump"),
        t("Itinéraire retenu. Rejoins « Montée de pixels », puis « Descente de pixels » et termine au repère « Double rebond ».", "Route chosen. Go to Rising pixels, then Falling pixels and finish at Double bounce."),
        t("La raquette gagne un temps.", "The paddle gains a beat."),
        point(410, 545, "Montée de pixels", "Rising pixels"),
        point(1120, 550, "Descente de pixels", "Falling pixels"),
        point(1300, 380, "Double rebond", "Double bounce"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Égaliseur central » reste fragile.", "The mechanism at Central equalizer is still fragile.")]
  });
}
