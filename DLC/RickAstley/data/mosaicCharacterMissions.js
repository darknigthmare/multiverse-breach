export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-rick-astley", universe: "Rick Astley", lead: "field", recall: [2, 3],
    heroId: "rick_astley_rick", name: "Rick Astley",
    itemId: "rick_astley_vintage_microphone", item: { name: t("Micro vintage", "Vintage Microphone") },
    source: "DLC/RickAstley/data/expandedUniverses.js#Rick Astley",
    sourceRefs: ["DLC/RickAstley/data/expandedUniverses.js#Rick Astley", "DLC/RickAstley/data/canonRosterWavePartB.js#Micro vintage", "src/game/mosaicPlaceProfiles.js#Rick Astley"],
    contentFile: "DLC/RickAstley/data/mosaicCharacterMissions.js",
    title: t("Bal rétro", "Retro dance"),
    premise: t("Le micro descend seul.", "The mic sinks."),
    request: t("Vérifie la piste « Pied chromé » et reviens me raconter ce que tu as vu.", "Check the “Chrome stand” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Micro sur pied ». Il faudra comparer ton constat avec la vitrine.", "Start at Stage microphone. Check your findings against the exhibit."),
    clue: t("Une vis branle.", "A screw wobbles."),
    site: field("repair", point(410, 545, "Pied chromé", "Chrome stand"),
      t("Réparer « Pied chromé » au repère « Micro sur pied ».", "Repair the chrome stand at Stage microphone."),
      t("« Pied chromé » · Le mécanisme repart.", "Chrome stand · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Bal rétro » ?", "Which lead should you follow for “Retro dance”?"),
    paths: [
      route("piano", t("Rejoindre le piano", "Play at the piano"),
        t("Itinéraire retenu. Rejoins « Pupitre à partitions », puis « Réverbère de quartier » et termine au repère « Piano droit ».", "Route chosen. Go to Music stand, then Street lantern and finish at Upright piano."),
        t("Le bal ralentit.", "The dance slows."),
        point(470, 1020, "Pupitre à partitions", "Music stand"),
        point(1280, 780, "Réverbère de quartier", "Street lantern"),
        point(1300, 380, "Piano droit", "Upright piano")),
      route("drums", t("Relancer les percussions", "Restore percussion"),
        t("Itinéraire retenu. Rejoins « Verrière du bal », puis « Banc à lattes » et termine au repère « Batterie de scène ».", "Route chosen. Go to Ballroom lancet, then Slatted bench and finish at Stage drum kit."),
        t("La piste se remplit.", "The floor fills."),
        point(820, 550, "Verrière du bal", "Ballroom lancet"),
        point(1510, 305, "Banc à lattes", "Slatted bench"),
        point(1480, 790, "Batterie de scène", "Stage drum kit"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Micro sur pied » reste fragile.", "The mechanism at Stage microphone is still fragile.")]
  });
}
