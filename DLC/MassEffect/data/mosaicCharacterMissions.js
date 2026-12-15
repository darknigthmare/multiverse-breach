import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "citadel-translation", universe: "Mass Effect", lead: "field",
    heroId: "tali", name: "Tali Zorah", place: createUniverseHubPlaces(),
    itemId: "omni_gel", item: { name: t("Pack d'Omni-Gel", "Omni-Gel Pack") },
    source: "DLC/MassEffect/data/heroes.js#tali",
    sourceRefs: ["DLC/MassEffect/data/heroes.js#tali", "DLC/MassEffect/data/heroes.js#omni_gel",
      "DLC/MassEffect/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/MassEffect/data/mosaicCharacterMissions.js",
    title: t("La file invisible", "The missing queue"),
    premise: t("Aux quais de la Citadelle, le terminal affiche une navette pleine devant un banc vide.", "At the Citadel docks the screen shows a full shuttle beside an empty bench."),
    request: t("Les passagers attendent un étage plus bas. Qui leur a indiqué ce quai ?", "The passengers are waiting one level down. Who sent them there?"),
    dialogue: t("Compare la traduction du panneau aux instructions du pack d’omni-gel.", "Compare the sign translation with the omni-gel pack instructions."),
    clue: t("La même abréviation désigne un volume sur le pack et un pont sur le plan.", "The same abbreviation means volume on the pack and deck on the map."),
    site: field("scan", point(410, 545, "Borne multilingue", "Multilingual terminal"),
      t("Lire l’adresse dans les deux alphabets.", "Read the address in both scripts."),
      t("Une ligne de traduction a supprimé le niveau du quai.", "One translation dropped the platform level.")),
    question: t("Comment réunir les passagers à temps ?", "How can the passengers meet in time?"),
    paths: [
      route("lifts", t("Guider les voyageurs par les ascenseurs.", "Guide the travellers through the lifts."),
        t("Les cabines annoncent le numéro de pont à haute voix.", "The lifts call out the deck number."),
        t("Dans mon casque aussi, c’est parfaitement clair.", "It’s perfectly clear in my helmet too."),
        point(515, 775, "Ascenseur", "Lift"),
        point(550, 1000, "Quai bas", "Lower dock")),
      route("symbols", t("Tracer la correspondance en pictogrammes.", "Mark the transfer with pictograms."),
        t("Une suite de symboles mène au bon quai.", "A string of symbols leads to the right dock."),
        t("Même en coupant le son, on retrouve la navette.", "Even with sound off I can find the shuttle."),
        point(990, 335, "Hall", "Hall"),
        point(1300, 380, "Rampe", "Ramp"),
        point(1380, 570, "Quai haut", "Upper dock"))
    ],
    refused: [t("Annuler les places vides.", "Cancel the empty seats."),
      t("Tout le monde a déjà son billet.", "Everyone already has a ticket.")]
  });
}
