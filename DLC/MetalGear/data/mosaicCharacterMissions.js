import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "moses-label", universe: "Metal Gear", lead: "archive",
    heroId: "otacon", name: "Otacon", place: createUniverseHubPlaces(),
    itemId: "cardboard_c", item: { name: t("Carton Renforcé", "Reinforced Box Cover") },
    source: "DLC/MetalGear/data/heroes.js#otacon",
    sourceRefs: ["DLC/MetalGear/data/heroes.js#otacon", "DLC/MetalGear/data/heroes.js#cardboard_c",
      "DLC/MetalGear/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/MetalGear/data/mosaicCharacterMissions.js",
    title: t("Retour au quai", "Return to the dock"),
    premise: t("À Shadow Moses, le même colis revient sur le quai à chaque inventaire.", "At Shadow Moses the same parcel returns to the dock at every stocktake."),
    request: t("Le destinataire a écrit son nom sur une seule face du carton. La neige a pris le reste.", "The recipient wrote their name on just one side of the box. Snow took the rest."),
    dialogue: t("Cherche le pli où les deux étiquettes se superposent.", "Find the crease where the labels overlap."),
    clue: t("La seconde étiquette porte une ancienne adresse de la cantine.", "The second label bears the old canteen address."),
    site: field("repair", point(990, 335, "Plaque de fret", "Freight sign"),
      t("Remettre la plaque du quai à l’endroit.", "Turn the dock sign right side up."),
      t("Le même numéro désigne un local et une équipe.", "The same number refers to a room and a crew.")),
    question: t("Qui peut confirmer le destinataire ?", "Who can confirm the recipient?"),
    paths: [
      route("kitchen", t("Retrouver le registre des repas.", "Locate the meal register."),
        t("Les repas de nuit sont signés des mêmes initiales.", "The night meals bear matching initials."),
        t("Tiens, c’était le service du café. Il doit être froid.", "Oh, it was the coffee service. Must be cold by now."),
        point(505, 285, "Réfectoire", "Mess"),
        point(515, 775, "Office", "Pantry"),
        point(410, 545, "Registre", "Ledger")),
      route("freight", t("Suivre les reçus du quai de fret.", "Follow the freight receipts."),
        t("Le dernier reçu garde la signature du livreur.", "The last receipt preserves the courier’s signature."),
        t("Il a signé deux fois, une pour chaque trajet.", "He signed twice, once for each trip."),
        point(1510, 305, "Grue", "Crane"),
        point(1240, 825, "Guichet", "Counter"))
    ],
    refused: [t("Renvoyer le carton au quai.", "Send the box back to the dock."),
      t("Il y est déjà revenu huit fois.", "It’s been back eight times already.")]
  });
}
