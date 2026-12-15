import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "cadet-chalk", universe: "Stargate Infinity", lead: "commission",
    heroId: "stacey_bonner", name: "Stacey Bonner", place: createUniverseHubPlaces(),
    itemId: "sgi_gate_map", item: { name: t("Carte des portes", "Gate map") },
    source: "DLC/StargateInfinity/data/expandedUniverses.js#stacey_bonner",
    sourceRefs: ["DLC/StargateInfinity/data/expandedUniverses.js#stacey_bonner", "DLC/StargateInfinity/data/expandedUniverses.js#sgi_gate_map",
      "DLC/StargateInfinity/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/StargateInfinity/data/mosaicCharacterMissions.js",
    title: t("Le plan à l’envers", "The upside-down map"),
    premise: t("À la sortie de la Porte, les flèches des cadets renvoient vers le départ.", "At the Gate exit the cadets’ arrows point back to the start."),
    request: t("On a accroché la carte depuis le mauvais côté de la rampe. Aide mon groupe à rejoindre les gradins.", "The map was hung from the wrong side of the ramp. Help my group reach the stands."),
    dialogue: t("Retrouve la petite étoile dessinée au coin de la carte.", "Find the little star in the corner of the map."),
    clue: t("L’étoile désigne les gradins. Vue depuis la Porte, elle se trouve à gauche.", "The star marks the stands. From the Gate it lies to the left."),
    site: field("recover", point(410, 545, "Support de carte", "Map stand"),
      t("Emporter le support du panneau d’exercice.", "Pick up the practice map stand."),
      t("Le support accepte une carte lisible sur ses deux faces.", "The stand holds a map readable on both sides."), "brace"),
    question: t("Où montrer la carte aux cadets ?", "Where should the cadets see the map?"),
    paths: [
      route("ramp", t("Installer le plan en bas de la rampe.", "Set up the map at the foot of the ramp."),
        t("Dès la première marche le groupe voit l’étoile.", "The group sees the star from the first step."),
        t("On a fait le tour sans perdre un seul sac.", "We made the round without losing a single bag."),
        point(700, 790, "Ligne jaune", "Yellow line"),
        point(550, 1000, "Rampe", "Ramp")),
      route("seats", t("Marquer le détour près des gradins.", "Mark the turn beside the stands."),
        t("Une balise relie l’étoile aux flèches de craie.", "A marker connects the star to the chalk arrows."),
        t("Les suivants ont ajouté leurs propres dessins.", "The next group added drawings of their own."),
        point(505, 285, "Craie", "Chalk"),
        point(990, 335, "Couloir", "Hall"),
        point(1300, 380, "Gradins", "Stands"))
    ],
    refused: [t("Recopier la carte à l’identique.", "Copy the map exactly."),
      t("L’étoile serait encore du mauvais côté.", "The star would still be on the wrong side.")]
  });
}
