import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "uac-extra-minute", universe: "Doom", lead: "archive",
    heroId: "vega_doom", name: "VEGA", place: createUniverseHubPlaces(),
    itemId: "argent_cell", item: { name: t("Cellule d'Énergie Argent", "Unstable Argent Cell") },
    source: "DLC/Doom/data/heroes.js#vega_doom",
    sourceRefs: ["DLC/Doom/data/heroes.js#vega_doom", "DLC/Doom/data/heroes.js#argent_cell",
      "DLC/Doom/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/Doom/data/mosaicCharacterMissions.js",
    title: t("La minute rouge", "The red minute"),
    premise: t("Le relevé de VEGA compte une minute de plus que l’horloge du bastion.", "VEGA’s log records a minute more than the stronghold clock."),
    request: t("Une minute manque aux archives du personnel. Ton trajet peut départager les horloges.", "The staff log lacks one minute. Your journey can distinguish the clocks."),
    dialogue: t("Observe la date de l’image de la cellule Argent.", "Check the date on the Argent cell image."),
    clue: t("La photographie précède la panne. Son horodatage est déjà décalé.", "The photo predates the blackout. Its timestamp is already adrift."),
    site: field("scan", point(1300, 380, "Journal de relève", "Shift log"),
      t("Lire les deux signatures de la relève.", "Read both shift signatures."),
      t("Une minute commune a été comptée deux fois pendant la transmission.", "A shared minute was counted twice at handover.")),
    question: t("Quelle copie joindre au relevé de VEGA ?", "Which copy belongs in VEGA’s log?"),
    paths: [
      route("incoming", t("Reconstituer la relève entrante.", "Retrace the incoming shift."),
        t("Le relevé conserve la première minute de présence.", "The record keeps the first minute on duty."),
        t("L’entrée du personnel est de nouveau lisible.", "The staff entry is legible again."),
        point(765, 325, "Vestiaire", "Locker room"),
        point(505, 285, "Portique", "Gantry")),
      route("outgoing", t("Reconstituer la relève sortante.", "Retrace the outgoing shift."),
        t("La sortie garde son heure réelle et la minute commune est annotée.", "The exit keeps its true time with the overlap noted."),
        t("Les deux registres coïncident à présent.", "Both registers now agree."),
        point(1380, 570, "Coursive", "Walkway"),
        point(980, 790, "Pointeuse", "Time clock"),
        point(1080, 1040, "Sortie", "Exit"))
    ],
    refused: [t("Attribuer l’écart à la panne.", "Blame the blackout."),
      t("L’écart est visible avant la panne.", "The discrepancy predates the outage.")]
  });
}
