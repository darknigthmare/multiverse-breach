import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "atlantis-tide", universe: "Stargate Atlantis", lead: "archive",
    heroId: "teyla_sga", name: "Teyla Emmagan", place: createUniverseHubPlaces(),
    itemId: "sga_lantean_tablet", item: { name: t("Tablette lantienne", "Lantean tablet") },
    source: "DLC/StargateAtlantis/data/expandedUniverses.js#teyla_sga",
    sourceRefs: ["DLC/StargateAtlantis/data/expandedUniverses.js#teyla_sga", "DLC/StargateAtlantis/data/expandedUniverses.js#sga_lantean_tablet",
      "DLC/StargateAtlantis/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/StargateAtlantis/data/mosaicCharacterMissions.js",
    title: t("L’escalier des marées", "The tidal stair"),
    premise: t("Sous le bouclier d’Atlantis, la tablette indique un escalier au milieu de la mer.", "Beneath Atlantis’s shield the tablet places a staircase in the sea."),
    request: t("Les visiteurs athosiens reconnaissent cet escalier. Retrouvons son palier dans la Cité.", "The Athosian visitors remember these stairs. Let’s find the landing in the City."),
    dialogue: t("Regarde les petits traits à côté du plan lantien.", "Look at the tiny strokes beside the Lantean plan."),
    clue: t("Les traits désignent des hauteurs d’eau et non des étages.", "The strokes mark water levels instead of floors."),
    site: field("repair", point(1240, 825, "Frise des niveaux", "Waterline frieze"),
      t("Réunir les deux parties de la frise.", "Rejoin the two halves of the frieze."),
      t("La dernière marche reste au sec quand le reflet de la mer recouvre le palier.", "The last step is dry even as the reflection of the sea covers the landing.")),
    question: t("Quel repère donner aux invités ?", "What landmark should visitors follow?"),
    paths: [
      route("glass", t("Suivre les couleurs des vitraux.", "Follow the stained glass colours."),
        t("La bande ambrée se termine sur le palier sec.", "The amber band ends at the dry landing."),
        t("Les enfants l’ont déjà surnommée la route du soleil.", "The children already call it the sun road."),
        point(1380, 570, "Fenêtre bleue", "Blue window"),
        point(1300, 380, "Frise dorée", "Gold band"),
        point(1510, 305, "Palier vitré", "Glass landing")),
      route("echo", t("Remonter l’écho de la salle de la Porte.", "Trace the echo of the Gate Room."),
        t("Sur la marche sèche, deux échos se rejoignent.", "On the dry step two echoes meet."),
        t("À la prochaine visite je leur ferai écouter la salle.", "Next time I’ll let them listen to the hall."),
        point(980, 790, "Galerie", "Gallery"),
        point(515, 775, "Arcade", "Arch"),
        point(410, 545, "Marches", "Steps"))
    ],
    refused: [t("Rayer l’escalier du plan.", "Cross the staircase off the plan."),
      t("C’est la mer qui se reflète dans le verre.", "The water is reflected in the glass.")]
  });
}
