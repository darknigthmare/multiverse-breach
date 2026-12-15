import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "insomnia-four-plates", universe: "Final Fantasy XV", lead: "commission",
    heroId: "ignis_ff15", name: "Ignis", place: createUniverseHubPlaces(),
    itemId: "camping_utensils", item: { name: t("Ustensiles de camping", "Camping Utensils") },
    source: "DLC/FinalFantasyXV/data/heroes.js#ignis_ff15",
    sourceRefs: ["DLC/FinalFantasyXV/data/heroes.js#ignis_ff15", "DLC/FinalFantasyXV/data/expandedUniverses.js#camping_utensils",
      "DLC/FinalFantasyXV/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/FinalFantasyXV/data/mosaicCharacterMissions.js",
    title: t("Un couvert de plus", "An extra place"),
    premise: t("Sur le parvis d’Insomnia reconstitué, un inventaire du camp compte une assiette de trop.", "In the reconstructed Insomnia plaza a camp inventory lists one extra plate."),
    request: t("La vaisselle vient du voyage. La feuille, elle, vient de la capitale. Retrouvons leur point commun.", "The dishes came from the journey. The sheet came from the capital. Find what joins them."),
    dialogue: t("Regarde la gravure sous les ustensiles de camping.", "Read the engraving beneath the camping utensils."),
    clue: t("Le cinquième couvert porte la marque d’un service de prêt de Lucis.", "The fifth setting bears the mark of a Lucian lending service."),
    site: field("recover", point(980, 790, "Lampe du comptoir", "Counter lamp"),
      t("Emporter la lampe du comptoir de prêt.", "Collect the lamp at the lending counter."),
      t("Sous sa lumière apparaît une date de restitution.", "Its light reveals a return date."), "lamp"),
    question: t("Quel registre éclairer avec la lampe ?", "Which register needs the lamp?"),
    paths: [
      route("kitchen", t("Porter la lampe aux cuisines du parvis.", "Bring the lamp to the plaza kitchens."),
        t("La vaisselle a servi à un voyageur de passage.", "The setting served a passing traveller."),
        t("Une portion de plus était donc la bonne quantité.", "One extra portion was exactly right."),
        point(1240, 825, "Terrasses", "Terraces"),
        point(1380, 570, "Cuisine", "Kitchen"),
        point(1300, 380, "Réserve", "Pantry")),
      route("car", t("Rejoindre le registre des départs.", "Find the departures register."),
        t("Le couvert faisait partie du nécessaire de prêt.", "The place setting belonged to a travel loan kit."),
        t("Nous pourrons rendre le nécessaire au complet.", "Now we can return the complete kit."),
        point(510, 550, "Bagages", "Luggage"),
        point(550, 1000, "Départs", "Departures"))
    ],
    refused: [t("Réduire la ration des quatre voyageurs.", "Cut the four travellers’ rations."),
      t("Une assiette supplémentaire ne prouve aucun manque de provisions.", "An extra plate is no proof of missing supplies.")]
  });
}
