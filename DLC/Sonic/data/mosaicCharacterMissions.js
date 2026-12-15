import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "hill-return", universe: "Sonic", lead: "archive", recall: [3, 1],
    heroId: "miles_tails_prower", name: "Tails", place: createUniverseHubPlaces(),
    itemId: "sonic_speed_shoes", item: { name: t("Chaussures de vitesse", "Speed Shoes") },
    source: "DLC/Sonic/data/expandedUniverses.js#miles_tails_prower",
    sourceRefs: ["DLC/Sonic/data/expandedUniverses.js#miles_tails_prower", "DLC/Sonic/data/expandedUniverses.js#sonic_speed_shoes",
      "DLC/Sonic/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/Sonic/data/mosaicCharacterMissions.js",
    title: t("Anneaux à rebours", "Rings in reverse"),
    premise: t("À Green Hill les anneaux roulent vers le sommet.", "Green Hill rings roll uphill."),
    request: t("Ma petite hélice tourne à l’envers !", "My little propeller spins backwards!"),
    dialogue: t("Regarde les brins d’herbe.", "Watch the grass blades."),
    clue: t("Du pollen colle aux semelles côté talon.", "Pollen sticks to the heels."),
    site: field("recover", point(980, 790, "Hélice témoin", "Test propeller"),
      t("Ramasser l’hélice.", "Collect the propeller."),
      t("Un courant remonte la pente.", "An updraft climbs the slope."), "rotor"),
    question: t("Où mesurer le vent ?", "Where can we measure the wind?"),
    paths: [
      route("crest", t("Gagner la crête.", "Take the ridge."),
        t("Un souffle porte les anneaux jusque là-haut.", "A gust carries rings to the top."),
        t("Je vais planer jusqu’à l’atelier.", "I’ll glide back to the workshop."),
        point(1240, 825, "Tremplin", "Ramp"),
        point(1300, 380, "Palmier", "Palm"),
        point(990, 335, "Crête", "Ridge")),
      route("loop", t("Traverser la boucle.", "Cross the loop."),
        t("Le vent accélère au passage étroit.", "Wind speeds up in the narrow gap."),
        t("Sonic va adorer ce raccourci.", "Sonic will love that shortcut."),
        point(515, 775, "Tunnel", "Tunnel"),
        point(505, 285, "Damiers", "Chequers"),
        point(410, 545, "Boucle", "Loop"))
    ],
    refused: [t("Lester les chaussures.", "Weigh the shoes down."),
      t("Les anneaux bougent aussi.", "The rings move too.")]
  });
}
