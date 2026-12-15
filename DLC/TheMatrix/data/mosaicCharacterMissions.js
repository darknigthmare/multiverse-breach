import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "metropolis-extension", universe: "The Matrix", lead: "commission",
    heroId: "trinity", name: "Trinity", place: createUniverseHubPlaces(),
    itemId: "matrix_code", item: { name: t("Fil de code vert tombant", "Falling Green Code Thread") },
    source: "DLC/TheMatrix/data/heroes.js#trinity",
    sourceRefs: ["DLC/TheMatrix/data/heroes.js#trinity", "DLC/TheMatrix/data/heroes.js#matrix_code",
      "DLC/TheMatrix/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/TheMatrix/data/mosaicCharacterMissions.js",
    title: t("La ligne en double", "The duplicate line"),
    premise: t("Dans la métropole simulée, deux téléphones partagent une seule sonnerie.", "In the simulated city two phones share a single ring."),
    request: t("J’entends le central se répondre à lui-même. Trouve une ligne qui sorte de la boucle.", "I hear the exchange answering itself. Find a line that leaves the loop."),
    dialogue: t("Dans le code vert, surveille les espaces entre deux chiffres.", "In the green code watch the gaps between digits."),
    clue: t("Le deuxième numéro commence dans le blanc du premier. Les cabines partagent une adresse.", "The second number starts in the gap in the first. Both booths share an address."),
    site: field("recover", point(515, 775, "Sonde du central", "Exchange probe"),
      t("Emporter la sonde de l’opératrice.", "Collect the operator’s probe."),
      t("L’écran affiche deux rues au même carrefour.", "The screen shows two streets at one intersection."), "probe"),
    question: t("Quel côté du carrefour comparer au central ?", "Which side should be checked against the exchange?"),
    paths: [
      route("glass", t("Longer les vitres des bureaux.", "Follow the office windows."),
        t("Le reflet montre une cabine de plus que la rue.", "The reflection shows an extra booth."),
        t("Depuis le central je peux enfin les distinguer.", "I can finally tell them apart from the exchange."),
        point(410, 545, "Bureaux", "Offices"),
        point(550, 1000, "Vitre du central", "Exchange window")),
      route("street", t("Compter les cabines du boulevard.", "Count the boulevard booths."),
        t("Une numérotation saute du six au huit.", "The numbers skip straight from six to eight."),
        t("J’ai rendu le sept à la ligne muette.", "I gave seven back to the silent line."),
        point(505, 285, "Entrée", "Entrance"),
        point(990, 335, "Boulevard", "Boulevard"),
        point(1510, 305, "Cabine sept", "Booth seven"))
    ],
    refused: [t("Rappeler le numéro en double.", "Call the duplicated number."),
      t("Nous serions encore au bout du fil.", "We’d still be at the other end.")]
  });
}
