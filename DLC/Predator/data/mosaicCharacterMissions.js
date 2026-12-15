import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "jungle-spring", universe: "Predator", lead: "field", recall: [2, 3],
    heroId: "dutch", name: "Dutch Schaefer", place: createUniverseHubPlaces(),
    itemId: "bio_helmet", item: { name: t("Bio-Casque Thermique", "Thermal Bio-Helmet") },
    source: "DLC/Predator/data/heroes.js#dutch",
    sourceRefs: ["DLC/Predator/data/heroes.js#dutch", "DLC/Predator/data/heroes.js#bio_helmet",
      "DLC/Predator/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/Predator/data/mosaicCharacterMissions.js",
    title: t("La source chaude", "Hot spring"),
    premise: t("Une silhouette rouge traverse la clairière vide.", "A red figure crosses the empty clearing."),
    request: t("Je ne vois personne. Lis les traces au sol.", "I see nobody. Read the tracks."),
    dialogue: t("Le casque colore aussi la pierre chaude.", "The helmet also colours warm stone."),
    clue: t("Le rouge déborde des silhouettes.", "Red spills beyond the outlines."),
    site: field("scan", point(1380, 570, "Boue tiède", "Warm mud"),
      t("Comparer les empreintes.", "Compare the prints."),
      t("La boue fume sans laisser de pas.", "The mud steams without footprints.")),
    question: t("Où remonte la chaleur ?", "Where does the heat rise?"),
    paths: [
      route("stream", t("Remonter le ruisseau.", "Trace the stream uphill."),
        t("Une source chauffe le gué.", "A spring warms the ford."),
        t("Je garde ce gué sur la carte.", "I'll keep this ford on the map."),
        point(1300, 380, "Roseaux", "Reeds"),
        point(765, 325, "Vapeur", "Steam"),
        point(505, 285, "Gué", "Ford")),
      route("stone", t("Longer les roches.", "Skirt the rocks."),
        t("Le soleil chauffe la falaise.", "Sunlight heats the cliff."),
        t("À la nuit, ce géant disparaîtra.", "That giant will fade at night."),
        point(1240, 825, "Sable", "Sand"),
        point(980, 790, "Basalte", "Basalt"),
        point(515, 775, "Falaise", "Cliff"))
    ],
    refused: [t("Compter un passant.", "Count a passerby."),
      t("Il manque des pas.", "No footprints.")]
  });
}
