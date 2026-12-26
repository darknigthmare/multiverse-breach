export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-les-aventures-de-saturnin", universe: "Les Aventures de Saturnin", lead: "field", recall: [2, 3],
    heroId: "saturnin_duck", name: "Saturnin the Duck",
    itemId: "saturnin_ski_goggles", item: { name: t("Lunettes de ski de Saturnin", "Saturnins Ski Goggles") },
    source: "DLC/LesAventuresDeSaturnin/data/requestedUniverseWave.js#saturnin_duck",
    sourceRefs: ["DLC/LesAventuresDeSaturnin/data/requestedUniverseWave.js#saturnin_duck", "DLC/LesAventuresDeSaturnin/data/requestedUniverseWave.js#saturnin_ski_goggles", "src/game/mosaicPlaceProfiles.js#Les Aventures de Saturnin"],
    contentFile: "DLC/LesAventuresDeSaturnin/data/mosaicCharacterMissions.js",
    title: t("Canard au sec", "Dry duck"),
    premise: t("Le ruisseau s’arrête.", "The stream stops."),
    request: t("Remets la roue en marche pour que Saturnin retrouve son ruisseau.", "Restart the wheel so Saturnin can enjoy his stream again."),
    dialogue: t("Commence par le repère « Moulin du ruisseau ». Il faudra comparer ton constat avec la vitrine.", "Start at Brook mill. Check your findings against the exhibit."),
    clue: t("Les lunettes sont sèches.", "Goggles stay dry."),
    site: field("repair", point(505, 285, "Roue du moulin", "Mill wheel"),
      t("Réparer « Roue du moulin » au repère « Moulin du ruisseau ».", "Repair the mill wheel at Brook mill."),
      t("« Roue du moulin » · Le mécanisme repart.", "Mill wheel · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Canard au sec » ?", "Which lead should you follow for “Dry duck”?"),
    paths: [
      route("fountain", t("Relancer les jets", "Restore the jets"),
        t("Itinéraire retenu. Rejoins « Banc à dossier », puis « Cloche de la cour » et termine au repère « Fontaine à jets ».", "Route chosen. Go to Slatted bench, then Courtyard bell and finish at Twin fountain."),
        t("Saturnin prend sa douche.", "Saturnin showers."),
        point(470, 1020, "Banc à dossier", "Slatted bench"),
        point(700, 790, "Cloche de la cour", "Courtyard bell"),
        point(1150, 1030, "Fontaine à jets", "Twin fountain")),
      route("crossing", t("Libérer le pont", "Clear the bridge"),
        t("Itinéraire retenu. Rejoins « Atelier aux marteaux », puis « Maison à pignon » et termine au repère « Pont de pierre ».", "Route chosen. Go to Hammer workshop, then Gabled house and finish at Stone crossing."),
        t("Le courant revient.", "Water returns."),
        point(765, 325, "Atelier aux marteaux", "Hammer workshop"),
        point(1300, 380, "Maison à pignon", "Gabled house"),
        point(1510, 305, "Pont de pierre", "Stone crossing"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Moulin du ruisseau » reste fragile.", "The mechanism at Brook mill is still fragile.")]
  });
}
