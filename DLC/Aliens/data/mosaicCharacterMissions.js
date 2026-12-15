import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "hadley-count", universe: "Aliens", lead: "commission",
    heroId: "bishop_aliens", name: "Bishop", place: createUniverseHubPlaces(),
    itemId: "aliens_tracker", item: { name: t("Détecteur de mouvement", "Motion tracker") },
    source: "DLC/Aliens/data/expandedUniverses.js#bishop_aliens",
    sourceRefs: ["DLC/Aliens/data/expandedUniverses.js#bishop_aliens", "DLC/Aliens/data/expandedUniverses.js#aliens_tracker",
      "DLC/Aliens/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/Aliens/data/mosaicCharacterMissions.js",
    title: t("La tournée sans fin", "The endless round"),
    premise: t("Un point lumineux fait le tour du poste des opérations de Hadley’s Hope.", "A bright dot circles Hadley’s Hope operations."),
    request: t("Les colons ont laissé un registre de maintenance. Aide-moi à comparer le dernier circuit à leur plan.", "The colonists left a maintenance log. Help me compare the last round with their map."),
    dialogue: t("Le relevé en vitrine montre un arrêt identique à chaque tour.", "The display record shows an identical stop on every circuit."),
    clue: t("Les intervalles suivent la cadence des chariots de blanchisserie.", "The intervals match the laundry carts’ schedule."),
    site: field("recover", point(1380, 570, "Témoin de chariot", "Cart light"),
      t("Recueillir le témoin sur le rail de retour.", "Collect the light on the return rail."),
      t("Un numéro de bac est imprimé au dos de la lampe.", "A laundry bin number is printed behind the light."), "lamp"),
    question: t("Où vérifier l’origine du mouvement ?", "Where can the source of motion be checked?"),
    paths: [
      route("laundry", t("Comparer les numéros des bacs.", "Compare the laundry bin numbers."),
        t("Le numéro revient sur le registre du linge.", "The number recurs in the laundry log."),
        t("J’ai retrouvé un lot de serviettes propres encore emballé.", "I found a sealed bundle of clean towels."),
        point(1240, 825, "Local du linge", "Linen room"),
        point(1080, 1040, "Réserve", "Store")),
      route("rail", t("Vérifier les arrêts de la boucle.", "Check the stops on the loop."),
        t("Le chariot vide reproduit exactement le trajet.", "The empty cart repeats the precise route."),
        t("Ce point appartient bien au chariot. Le reste du plan est inconnu.", "That dot belongs to the cart. The rest of the map is unknown."),
        point(1300, 380, "Rail haut", "Upper rail"),
        point(990, 335, "Virage", "Bend"),
        point(410, 545, "Quai", "Loading bay"))
    ],
    refused: [t("Déclarer la colonie vide.", "Declare the colony empty."),
      t("Un trajet ne suffit pas à établir un recensement.", "One route is no census.")]
  });
}
