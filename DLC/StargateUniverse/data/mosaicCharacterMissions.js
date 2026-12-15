import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "destiny-air", universe: "Stargate Universe", lead: "field",
    heroId: "rush_sgu", name: "Nicholas Rush", place: createUniverseHubPlaces(),
    itemId: "sgu_air_filter", item: { name: t("Filtre à air", "Emergency air filter") },
    source: "DLC/StargateUniverse/data/expandedUniverses.js#rush_sgu",
    sourceRefs: ["DLC/StargateUniverse/data/expandedUniverses.js#rush_sgu", "DLC/StargateUniverse/data/expandedUniverses.js#sgu_air_filter",
      "DLC/StargateUniverse/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/StargateUniverse/data/mosaicCharacterMissions.js",
    title: t("Un souffle dans le noir", "A breath in the dark"),
    premise: t("La galerie du Destiny siffle alors que ses relevés sont silencieux.", "Destiny’s gallery whistles while its readouts stay quiet."),
    request: t("Je voudrais savoir à quel compartiment appartient ce bruit. Suis-le jusqu’à la vitre.", "I need to know which compartment that noise belongs to. Follow it to the window."),
    dialogue: t("La petite roue qui tourne sous la vitre garde la marque d’un filtre.", "The wheel turning beneath the window bears a filter imprint."),
    clue: t("La fiche du filtre indique deux conduites desservant la même galerie.", "The filter record shows two ducts serving one gallery."),
    site: field("recover", point(1510, 305, "Girouette de poche", "Pocket vane"),
      t("Prendre la girouette sous la baie.", "Pick up the vane under the window."),
      t("La roue change de sens au passage d’un courant froid.", "The wheel reverses in a cold draught."), "rotor"),
    question: t("De quel côté mesurer le courant ?", "Which side should be measured?"),
    paths: [
      route("stars", t("Longer la baie d’observation.", "Walk along the observation window."),
        t("Le sifflement se déplace avec les reflets des étoiles.", "The whistle travels with the reflected stars."),
        t("J’avais oublié que la vitre pouvait chanter.", "I’d forgotten the window could sing."),
        point(1300, 380, "Baie haute", "Upper window"),
        point(990, 335, "Baie centrale", "Central window"),
        point(505, 285, "Baie basse", "Lower window")),
      route("door", t("Descendre vers la salle de la Porte.", "Descend towards the Gate Room."),
        t("La roue s’arrête devant l’ancienne bouche condamnée.", "The wheel stops by the old sealed vent."),
        t("Une branche de moins à surveiller dans mes calculs.", "One less branch to track in my calculations."),
        point(1300, 380, "Descente", "Descent"),
        point(1240, 825, "Coude", "Elbow"),
        point(1080, 1040, "Ancienne bouche", "Old vent"))
    ],
    refused: [t("Condamner toute la galerie.", "Close the entire gallery."),
      t("Nous ignorons encore quel conduit dessert les cabines.", "We still don’t know which duct serves the cabins.")]
  });
}
