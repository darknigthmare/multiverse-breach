import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "aperture-return", universe: "Portal", lead: "commission",
    heroId: "atlas", name: "Atlas", place: createUniverseHubPlaces(),
    itemId: "heart_cube", item: { name: t("Cœur de Cube de Voyage", "Companion Cube Heart") },
    source: "DLC/Portal/data/heroes.js#atlas",
    sourceRefs: ["DLC/Portal/data/heroes.js#atlas", "DLC/Portal/data/heroes.js#heart_cube",
      "DLC/Portal/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/Portal/data/mosaicCharacterMissions.js",
    title: t("Le test du reflet", "The reflection test"),
    premise: t("Une chambre d’Aperture félicite deux robots alors qu’un seul est entré.", "An Aperture chamber congratulates two robots when only one entered."),
    request: t("Le témoin bleu s’allume en double. L’archive attend une seconde présence.", "The blue light comes on twice. The archive expects a second arrival."),
    dialogue: t("Le relevé d’Atlas pointe le reflet du cube au fond de la vitrine.", "Atlas’s readout points to the cube’s reflection at the back of the display."),
    clue: t("Sur la copie, le cœur du cube est inversé. La chambre compte aussi les reflets.", "On the copy the cube’s heart is reversed. The chamber counts reflections too."),
    site: field("recover", point(410, 545, "Plaque miroir", "Mirror panel"),
      t("Prendre la plaque du banc d’essai.", "Take the panel from the test bench."),
      t("La plaque double le voyant bleu dès qu’on l’incline.", "The plate doubles the blue light when tilted."), "reflector"),
    question: t("Quel trajet prouve l’erreur de comptage ?", "Which route proves the counting error?"),
    paths: [
      route("dark", t("Porter la plaque derrière les cloisons opaques.", "Take the panel behind opaque partitions."),
        t("La chambre enregistre un seul passage sans reflet.", "Without reflections the chamber records a single crossing."),
        t("Le journal d’Atlas affiche une entrée unique.", "Atlas’s log displays a single entry."),
        point(515, 775, "Cloison", "Partition"),
        point(505, 285, "Chambre mate", "Matte chamber")),
      route("light", t("Traverser les trois bandes lumineuses.", "Cross all three light bands."),
        t("La seconde présence suit exactement chaque éclair.", "The other presence follows every flash exactly."),
        t("Le second score porte désormais la mention « reflet ».", "The second score is now marked “reflection”."),
        point(1380, 570, "Bande bleue", "Blue strip"),
        point(980, 790, "Bande blanche", "White strip"),
        point(1240, 825, "Bande orange", "Orange strip"))
    ],
    refused: [t("Valider une arrivée de P-Body.", "Confirm P-Body arrived."),
      t("Aucune signature orange dans le relevé.", "There’s no orange signature in the log.")]
  });
}
