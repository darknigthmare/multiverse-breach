export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-rammstein", universe: "Rammstein", lead: "field", recall: [2, 3],
    heroId: "till_lindemann", name: "Till Lindemann",
    itemId: "rammstein_flamer", item: { name: t("Lance-flammes de scène", "Stage Flamethrower") },
    source: "DLC/Rammstein/data/expandedUniverses.js#till_lindemann",
    sourceRefs: ["DLC/Rammstein/data/expandedUniverses.js#till_lindemann", "DLC/Rammstein/data/expandedUniverses.js#rammstein_flamer", "src/game/mosaicPlaceProfiles.js#Rammstein"],
    contentFile: "DLC/Rammstein/data/mosaicCharacterMissions.js",
    title: t("Tours jumelles", "Twin towers"),
    premise: t("Un côté chauffe seul.", "One side heats alone."),
    request: t("Vérifie la piste « Console thermique » et reviens me raconter ce que tu as vu.", "Check the “Heat console” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Console façade ». Il faudra comparer ton constat avec la vitrine.", "Start at Front-of-house mixing desk. Check your findings against the exhibit."),
    clue: t("Un voyant faiblit.", "One light dims."),
    site: field("repair", point(550, 1000, "Console thermique", "Heat console"),
      t("Réparer « Console thermique » au repère « Console façade ».", "Repair the heat console at Front-of-house mixing desk."),
      t("« Console thermique » · Le mécanisme repart.", "Heat console · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Tours jumelles » ?", "Which lead should you follow for “Twin towers”?"),
    paths: [
      route("left", t("Synchroniser l’ouest", "Sync the west tower"),
        t("Itinéraire retenu. Rejoins « Passerelle arrière », puis « Tour de scène » et termine au repère « Tour de feu ouest ».", "Route chosen. Go to Rear catwalk, then Stage tower and finish at West flame tower."),
        t("Le spectacle reprend.", "The show resumes."),
        point(990, 335, "Passerelle arrière", "Rear catwalk"),
        point(820, 550, "Tour de scène", "Stage tower"),
        point(510, 550, "Tour de feu ouest", "West flame tower")),
      route("right", t("Refroidir l’est", "Cool the east tower"),
        t("Itinéraire retenu. Rejoins « Caissons graves », puis « Balcon haut » et termine au repère « Tour de feu est ».", "Route chosen. Go to Subwoofers, then Upper balcony and finish at East flame tower."),
        t("Le rideau descend.", "The curtain falls."),
        point(1150, 1030, "Caissons graves", "Subwoofers"),
        point(1480, 550, "Balcon haut", "Upper balcony"),
        point(1120, 550, "Tour de feu est", "East flame tower"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Console façade » reste fragile.", "The mechanism at Front-of-house mixing desk is still fragile.")]
  });
}
