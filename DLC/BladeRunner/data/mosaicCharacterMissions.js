export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-blade-runner", universe: "Blade Runner", lead: "exhibit", recall: [1, 2],
    heroId: "rick_deckard_br", name: "Rick Deckard",
    itemId: "blade_runner_blaster", item: { name: t("Blaster de Blade Runner", "Blade Runner blaster") },
    source: "DLC/BladeRunner/data/expandedUniverses.js#rick_deckard_br",
    sourceRefs: ["DLC/BladeRunner/data/expandedUniverses.js#rick_deckard_br", "DLC/BladeRunner/data/expandedUniverses.js#Blaster de Blade Runner", "src/game/mosaicPlaceProfiles.js#Blade Runner"],
    contentFile: "DLC/BladeRunner/data/mosaicCharacterMissions.js",
    title: t("Pluie artificielle", "Artificial rain"),
    premise: t("Un portrait cligne des yeux.", "A portrait blinks."),
    request: t("Retrouve le modèle.", "Find the model."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Écran de la rétine ».", "The display case holds a clue. Look for Retinal display as well."),
    clue: t("La crosse reflète un visage.", "The grip reflects a face."),
    site: field("scan", point(820, 550, "Négatif mouillé", "Wet negative"),
      t("Examiner « Négatif mouillé » au repère « Écran de la rétine ».", "Inspect the wet negative at Retinal display."),
      t("Deux expositions se chevauchent.", "Two exposures overlap.")),
    question: t("Quelle piste suivre pour « Pluie artificielle » ?", "Which lead should you follow for “Artificial rain”?"),
    paths: [
      route("taxi", t("Interroger le pilote", "Question the pilot"),
        t("Itinéraire retenu. Rejoins « Pompe du viaduc », puis « Extraction ouest » et termine au repère « Taxi suspendu ».", "Route chosen. Go to Viaduct pump, then West vent and finish at Hover cab."),
        t("Il reconnaît sa passagère.", "He recognises his passenger."),
        point(1480, 550, "Pompe du viaduc", "Viaduct pump"),
        point(1300, 380, "Extraction ouest", "West vent"),
        point(1150, 1030, "Taxi suspendu", "Hover cab")),
      route("diner", t("Chercher la cabine", "Find the booth"),
        t("Itinéraire retenu. Rejoins « Tour des trois flacons », puis « Publicité des anneaux » et termine au repère « Cantine des chauffeurs ».", "Route chosen. Go to Three vial tower, then Ring advert and finish at Drivers’ diner."),
        t("Elle développe encore ses photos.", "She still develops photos here."),
        point(1120, 550, "Tour des trois flacons", "Three vial tower"),
        point(505, 285, "Publicité des anneaux", "Ring advert"),
        point(550, 1000, "Cantine des chauffeurs", "Drivers’ diner"))
    ],
    refused: [t("Effacer la photo", "Delete the photo"),
      t("Seule preuve du trajet.", "Only proof of the ride.")]
  });
}
