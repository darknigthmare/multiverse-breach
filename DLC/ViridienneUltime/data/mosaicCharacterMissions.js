import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "canopy-dawn", universe: "Viridienne Ultime", lead: "commission", recall: [2, 1],
    heroId: "eira_solenne", name: "Eira Solenne", place: createUniverseHubPlaces(),
    itemId: "viridienne_spore_prismatique", item: { name: t("Spore prismatique", "Prismatic Spore") },
    source: "DLC/ViridienneUltime/data/ocDlcPacks.js#eira_solenne",
    sourceRefs: ["DLC/ViridienneUltime/data/ocDlcPacks.js#eira_solenne", "DLC/ViridienneUltime/data/ocDlcPacks.js#viridienne_spore_prismatique",
      "DLC/ViridienneUltime/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/ViridienneUltime/data/mosaicCharacterMissions.js",
    title: t("Une aube en réserve", "A spare dawn"),
    premise: t("Une graine-planète prive la pépinière de son aube.", "A planet seed denies the nursery its dawn."),
    request: t("Ne déplaçons pas l’orbite pour un rayon de lumière.", "Let’s leave the orbit intact for one ray of light."),
    dialogue: t("Les pousses s’inclinent vers la spore.", "The shoots lean towards the spore."),
    clue: t("Sa facette verte réfracte le Soleil-Racine.", "Its green facet refracts the Root Sun."),
    site: field("recover", point(1380, 570, "Miroir de feuille", "Leaf mirror"),
      t("Décrocher le miroir.", "Unhook the mirror."),
      t("Un reflet traverse l’éclipse.", "A reflection pierces the eclipse."), "reflector"),
    question: t("Où envoyer la lumière ?", "Where should the light go?"),
    paths: [
      route("crown", t("Éclairer les bourgeons.", "Light the buds."),
        t("Les plus hauts s’ouvrent à tour de rôle.", "The highest open in turn."),
        t("Ils vont ombrager les petits à midi.", "They’ll shade the little ones at noon."),
        point(1300, 380, "Branche", "Bough"),
        point(1510, 305, "Couronne", "Crown"),
        point(990, 335, "Bourgeons", "Buds")),
      route("soil", t("Viser la rosée du tapis de mousse.", "Aim at the dew on the moss."),
        t("Chaque goutte porte une aube minuscule.", "Each drop holds a tiny dawn."),
        t("Je vois les graines respirer.", "I can see the seeds breathe."),
        point(1240, 825, "Racine", "Root"),
        point(550, 1000, "Mousse", "Moss"),
        point(515, 775, "Pépinière", "Nursery"))
    ],
    refused: [t("Déraciner la graine.", "Uproot the seed."),
      t("Elle porte un monde.", "It carries a world.")]
  });
}
