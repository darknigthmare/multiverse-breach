import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "south-vale-stop", universe: "Silent Hill", lead: "archive",
    heroId: "james_s", name: "James Sunderland", place: createUniverseHubPlaces(),
    itemId: "pocket_radio", item: { name: t("Radio parasite de poche", "Static Pocket Radio") },
    source: "DLC/SilentHill/data/heroes.js#james_s",
    sourceRefs: ["DLC/SilentHill/data/heroes.js#james_s", "DLC/SilentHill/data/heroes.js#pocket_radio",
      "DLC/SilentHill/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/SilentHill/data/mosaicCharacterMissions.js",
    title: t("Le bus qui ne passe plus", "The bus that never comes"),
    premise: t("Dans la brume, une radio annonce un arrêt absent du plan de South Vale.", "In the fog a radio calls a stop missing from the South Vale map."),
    request: t("J’ai marché jusqu’à cette voix. Elle semblait toujours aussi loin. Tu l’entends aussi ?", "I walked towards that voice. It never got any closer. Can you hear it too?"),
    dialogue: t("Entre les parasites, un bruit de pluie revient exactement à l’identique.", "Between bursts of static the very same sound of rain repeats."),
    clue: t("Le bulletin est enregistré. Une goutte tombe au même instant à chaque annonce.", "The bulletin is recorded. A drop falls at the same instant in every announcement."),
    site: field("repair", point(1510, 305, "Horaire déchiré", "Torn timetable"),
      t("Rapprocher les morceaux de l’horaire.", "Fit the torn timetable together."),
      t("La destination a été découpée. Le verso porte le tampon de deux dépôts.", "The destination has been cut out. Two depots stamped the reverse.")),
    question: t("Où chercher l’origine de la bande ?", "Where might the tape have come from?"),
    paths: [
      route("lake", t("Suivre les arrêts côté lac.", "Trace the lakeside stops."),
        t("Le tampon du lac date de la fermeture de la ligne.", "The lake stamp dates from the closure of the line."),
        t("La pluie s’est arrêtée dans la rue. Elle continue sur la bande.", "The rain outside stopped. It carries on in the tape."),
        point(990, 335, "Ponton", "Pier"),
        point(505, 285, "Banc vide", "Empty bench")),
      route("hill", t("Remonter aux ateliers sur la colline.", "Head uphill to the workshops."),
        t("Une bobine sans date reprend la même annonce.", "An undated reel plays the same announcement."),
        t("Je garderai le silence entre les deux voix.", "I’ll keep the silence between the voices."),
        point(515, 775, "Épingle", "Bend"),
        point(410, 545, "Hangar", "Shed"),
        point(1300, 380, "Cabine", "Booth"))
    ],
    refused: [t("Attendre le prochain bus.", "Wait for the next bus."),
      t("L’enregistrement ne donne aucune heure de passage.", "The recording gives no arrival time.")]
  });
}
