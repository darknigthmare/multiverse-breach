import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "gunnison-roof", universe: "Aliens vs Predator: Requiem", lead: "commission", recall: [3, 2],
    heroId: "kelly_avpr", name: "Kelly O’Brien", place: createUniverseHubPlaces(),
    itemId: "avpr_sewer_tracker", item: { name: t("Balise des égouts", "Sewer Tracker Beacon") },
    source: "DLC/AliensVsPredatorRequiem/data/expandedUniverses.js#kelly_avpr",
    sourceRefs: ["DLC/AliensVsPredatorRequiem/data/expandedUniverses.js#kelly_avpr", "DLC/AliensVsPredatorRequiem/data/expandedUniverses.js#avpr_sewer_tracker",
      "DLC/AliensVsPredatorRequiem/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/AliensVsPredatorRequiem/data/mosaicCharacterMissions.js",
    title: t("L’étage fantôme", "Phantom floor"),
    premise: t("Un appel de l’hôpital indique un étage inexistant.", "A hospital call lists a nonexistent floor."),
    request: t("La pluie a effacé le plan de l’héliport.", "The rain washed out the helipad map."),
    dialogue: t("Quelqu’un frappe sur une grille.", "Someone is tapping a grate."),
    clue: t("Le signal suit une conduite verticale.", "The signal follows a vertical pipe."),
    site: field("recover", point(1080, 1040, "Lampe de secours", "Emergency lamp"),
      t("Prendre la lampe.", "Take the lamp."),
      t("La lumière révèle un entresol.", "Light reveals a mezzanine."), "lamp"),
    question: t("Par où rejoindre le palier ?", "How can we reach the landing?"),
    paths: [
      route("stair", t("Éclairer les marches.", "Light the stairs."),
        t("Une famille retrouve la sortie.", "A family finds the exit."),
        t("Je les compte tous les quatre.", "I count all four."),
        point(1240, 825, "Rampe", "Railing"),
        point(1420, 790, "Porte", "Door"),
        point(1300, 380, "Palier", "Landing")),
      route("lift", t("Baliser le couloir de service.", "Mark the service corridor."),
        t("Le couloir mène au toit.", "The corridor leads to the roof."),
        t("La famille attend sous l’auvent.", "The family waits beneath the canopy."),
        point(550, 1000, "Lingerie", "Laundry"),
        point(515, 775, "Ascenseur", "Lift"),
        point(990, 335, "Terrasse", "Terrace"))
    ],
    refused: [t("Ignorer l’appel.", "Ignore the call."),
      t("On entend encore les coups.", "The tapping continues.")]
  });
}
