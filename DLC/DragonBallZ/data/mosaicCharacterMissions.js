import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "namek-twins", universe: "Dragon Ball Z", lead: "archive", recall: [1, 3],
    heroId: "piccolo_dbz", name: "Piccolo", place: createUniverseHubPlaces(),
    itemId: "dragon_ball_z_sigil", item: { name: t("Radar du Dragon", "Dragon Radar") },
    source: "DLC/DragonBallZ/data/requestedUniverseWave.js#piccolo_dbz",
    sourceRefs: ["DLC/DragonBallZ/data/requestedUniverseWave.js#piccolo_dbz", "DLC/DragonBallZ/data/requestedUniverseWave.js#dragon_ball_z_sigil",
      "DLC/DragonBallZ/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/DragonBallZ/data/mosaicCharacterMissions.js",
    title: t("Une île de trop", "An island too many"),
    premise: t("Le radar du Dragon signale une boule sur deux îles à la fois.", "The Dragon Radar shows one ball on two islands at once."),
    request: t("Regarde les villages sans te fier au reflet.", "Look past the reflections at the villages."),
    dialogue: t("Deux toits portent exactement la même fissure.", "Two roofs have the exact same crack."),
    clue: t("Il n’y a qu’un point sur le radar.", "The radar shows just one dot."),
    site: field("scan", point(1510, 305, "Lagune", "Lagoon"),
      t("Relever le contour des îles.", "Trace the island outlines."),
      t("La Trame a copié le reflet du village.", "The Thread copied the village reflection.")),
    question: t("Comment reconnaître la vraie rive ?", "How do we find the real shore?"),
    paths: [
      route("water", t("Suivre les rides de l’eau.", "Follow the ripples."),
        t("Les vagues traversent le faux quai.", "Waves cross the false dock."),
        t("Je montrerai le vrai quai à Gohan.", "I’ll show Gohan the real dock."),
        point(1380, 570, "Rive", "Shore"),
        point(1240, 825, "Roseaux", "Reeds"),
        point(550, 1000, "Quai", "Dock")),
      route("sky", t("Comparer les ombres.", "Compare the shadows."),
        t("Seul le vrai toit abrite son seuil.", "Only the true roof shades its doorstep."),
        t("Les petits peuvent rentrer.", "The children can go home."),
        point(1300, 380, "Piton", "Peak"),
        point(505, 285, "Plateau", "Plateau"),
        point(410, 545, "Maison", "House"))
    ],
    refused: [t("Inscrire une huitième boule.", "Record an eighth ball."),
      t("Le radar n’a pas doublé son signal.", "The radar signal never doubled.")]
  });
}
