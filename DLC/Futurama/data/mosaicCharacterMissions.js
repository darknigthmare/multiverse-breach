import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "express-tomorrow", universe: "Futurama", lead: "commission",
    heroId: "leela_futurama", name: "Leela", place: createUniverseHubPlaces(),
    itemId: "futurama_armor", item: { name: t("Badge Planet Express", "Planet Express Badge") },
    source: "DLC/Futurama/data/expandedUniverses.js#leela_futurama",
    sourceRefs: ["DLC/Futurama/data/expandedUniverses.js#leela_futurama", "DLC/Futurama/data/expandedUniverses.js#futurama_armor",
      "DLC/Futurama/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/Futurama/data/mosaicCharacterMissions.js",
    title: t("Livré la veille", "Delivered yesterday"),
    premise: t("À New New York, un colis Planet Express porte un reçu signé la veille de son départ.", "In New New York a Planet Express parcel has a receipt signed the day before departure."),
    request: t("Si on a déjà livré cette boîte, que fait-elle encore dans mon hangar ?", "If we already delivered this box, what’s it doing in my hangar?"),
    dialogue: t("Le badge a enregistré l’heure locale au moment du chargement.", "The badge logged local time as the parcel was loaded."),
    clue: t("Le reçu utilise le calendrier de la planète destinataire. Sa journée vient de commencer.", "The receipt uses the destination planet’s calendar. Its day has just begun."),
    site: field("recover", point(1240, 825, "Lecteur de quai", "Bay reader"),
      t("Prendre le lecteur près des colis.", "Collect the reader by the parcels."),
      t("L’écran affiche les heures des deux planètes côte à côte.", "The screen shows both planets’ clocks side by side."), "probe"),
    question: t("Quel horodatage vérifier en premier ?", "Which timestamp should be checked first?"),
    paths: [
      route("departure", t("Suivre la ligne de chargement.", "Follow the loading line."),
        t("La boîte attend toujours son premier départ.", "The box still awaits its first departure."),
        t("Je vais pouvoir facturer un vrai trajet.", "I can finally bill for a real trip."),
        point(1380, 570, "Tunnel", "Tube"),
        point(990, 335, "Balance", "Scale"),
        point(1510, 305, "Départs", "Dispatch")),
      route("arrival", t("Comparer les reçus au bureau des retours.", "Compare the slips at the returns desk."),
        t("Le reçu confirme une réservation de quai à destination.", "The receipt confirms a bay reservation at the destination."),
        t("Une réservation livrée à temps. Hermes va adorer.", "A reservation delivered on time. Hermes will love this."),
        point(1080, 1040, "Tapis", "Belt"),
        point(550, 1000, "Bureau des retours", "Returns desk"))
    ],
    refused: [t("Expédier une seconde boîte.", "Send a second box."),
      t("Nous n’avons qu’une seule commande.", "We only have one order.")]
  });
}
