import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "espa-shadows", universe: "Star Wars", lead: "field", recall: [2, 1],
    heroId: "luke", name: "Luke Skywalker", place: createUniverseHubPlaces(),
    itemId: "jedi_holocron", item: { name: t("Holocron Jedi", "Jedi Holocron") },
    source: "DLC/StarWars/data/heroes.js#luke",
    sourceRefs: ["DLC/StarWars/data/heroes.js#luke", "DLC/StarWars/data/heroes.js#jedi_holocron",
      "DLC/StarWars/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/StarWars/data/mosaicCharacterMissions.js",
    title: t("Midi double", "Double noon"),
    premise: t("Deux heures de départ divisent Mos Espa.", "Two start times divide Mos Espa."),
    request: t("Sur Tatooine, un cadran peut mentir deux fois.", "On Tatooine a dial can lie twice."),
    dialogue: t("Le sable a coincé le pivot.", "Sand jammed the pivot."),
    clue: t("La projection montre deux soleils au même instant.", "The projection shows two suns at once."),
    site: field("repair", point(1510, 305, "Cadran de piste", "Track dial"),
      t("Libérer le pivot.", "Free the pivot."),
      t("Deux ombres apparaissent sur le sable.", "Two shadows appear on the sand.")),
    question: t("Comment annoncer le départ ?", "How should we call the start?"),
    paths: [
      route("flag", t("Lever un fanion commun.", "Raise one shared flag."),
        t("Les pilotes voient le même signal.", "Pilots see the same signal."),
        t("Même du fond des stands !", "Even from the back of the pits!"),
        point(1300, 380, "Atelier", "Workshop"),
        point(1380, 570, "Mât", "Mast"),
        point(1080, 1040, "Piste", "Track")),
      route("sound", t("Relier les haut-parleurs.", "Link the loudspeakers."),
        t("Un seul son traverse l’arène.", "One sound crosses the arena."),
        t("Mon droïde vient de prendre le départ.", "My droid just took off."),
        point(990, 335, "Cabine", "Booth"),
        point(410, 545, "Relais", "Relay"),
        point(550, 1000, "Gradins", "Stands"))
    ],
    refused: [t("Suivre chaque ombre.", "Follow each shadow."),
      t("Cela ferait deux courses.", "That gives us two races.")]
  });
}
