import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "konoha-roll", universe: "Naruto", lead: "commission", recall: [3, 2],
    heroId: "sakura_haruno_young", name: "Sakura Haruno", place: createUniverseHubPlaces(),
    itemId: "naruto_sigil", item: { name: t("Bandeau frontal de Konoha", "Konoha Forehead Protector") },
    source: "DLC/Naruto/data/requestedUniverseWave.js#sakura_haruno_young",
    sourceRefs: ["DLC/Naruto/data/requestedUniverseWave.js#sakura_haruno_young", "DLC/Naruto/data/requestedUniverseWave.js#naruto_sigil",
      "DLC/Naruto/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/Naruto/data/mosaicCharacterMissions.js",
    title: t("Présents deux fois", "Present twice"),
    premise: t("Un genin de Konoha a signé deux fois la feuille de présence.", "A Konoha genin signed the roll twice."),
    request: t("Naruto a envoyé un clone à l’appel. Lequel est rentré ?", "Naruto sent a clone to roll call. Which one came back?"),
    dialogue: t("Les deux avaient un bandeau neuf.", "Both wore new forehead protectors."),
    clue: t("La plaque empruntée à l’école est rayée.", "The plate borrowed from school is scratched."),
    site: field("recover", point(550, 1000, "Attache de bandeau", "Band fastener"),
      t("Emporter l’attache rayée.", "Take the scratched fastener."),
      t("Elle s’est décrochée de la plaque de prêt.", "It fell from the loan plate."), "brace"),
    question: t("Où retrouver le retardataire ?", "Where is the late student?"),
    paths: [
      route("woods", t("Retourner au terrain d’exercice.", "Return to the training ground."),
        t("Un élève attend encore son tour.", "One pupil still awaits a turn."),
        t("C’est le plus discret de la classe.", "It’s the quietest kid in class."),
        point(515, 775, "Souche", "Stump"),
        point(410, 545, "Sentier", "Trail"),
        point(990, 335, "Terrain", "Ground")),
      route("stalls", t("Interroger les marchands.", "Ask the merchants."),
        t("Un bol de nouilles attend son propriétaire.", "A bowl of noodles awaits its owner."),
        t("J’ai retrouvé l’élève derrière la pile de bols.", "I found our student behind the bowls."),
        point(1080, 1040, "Banc", "Bench"),
        point(980, 790, "Marché", "Market"),
        point(1300, 380, "Échoppe", "Stall"))
    ],
    refused: [t("Compter le clone.", "Count the clone."),
      t("Il va se dissiper.", "It’ll vanish.")]
  });
}
