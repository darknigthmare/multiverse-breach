import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "overpass-chute", universe: "Doom Sweeper — Safe Apocalypse", lead: "field", recall: [2, 1],
    heroId: "doom_sweeper_safe_yamato", name: "Yamato", place: createUniverseHubPlaces(),
    itemId: "doom_sweeper_safe_airdrop_radio", item: { name: t("Radio de parachutage", "Airdrop Radio") },
    source: "DLC/DoomSweeperSafeApocalypse/data/canonRosterWavePartG.js#doom_sweeper_safe_yamato",
    sourceRefs: ["DLC/DoomSweeperSafeApocalypse/data/canonRosterWavePartG.js#doom_sweeper_safe_yamato", "DLC/DoomSweeperSafeApocalypse/data/canonRosterWavePartG.js#doom_sweeper_safe_airdrop_radio",
      "DLC/DoomSweeperSafeApocalypse/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/DoomSweeperSafeApocalypse/data/mosaicCharacterMissions.js",
    title: t("Deux chaussées", "Two roadways"),
    premise: t("Un parachutage manque à l’appel sous le viaduc.", "One airdrop is missing below the overpass."),
    request: t("La radio donne le bon kilomètre mais je ne vois rien.", "The radio gives the right mile marker but I see nothing."),
    dialogue: t("Le vent a tendu les suspentes.", "Wind pulled the lines taut."),
    clue: t("La radio indique une position sans altitude.", "The radio gives no altitude."),
    site: field("recover", point(505, 285, "Lampe de toit", "Roof light"),
      t("Emporter la lampe du fourgon.", "Take the van light."),
      t("Son faisceau accroche une toile sur la voie haute.", "Its beam catches canvas on the upper road."), "lamp"),
    question: t("Où guider le convoi ?", "Where should we guide the convoy?"),
    paths: [
      route("ramp", t("Prendre la bretelle haute.", "Take the upper ramp."),
        t("Le premier fourgon rejoint le colis.", "The lead van reaches the parcel."),
        t("Je laisse la lampe au prochain convoi.", "I’ll leave the light for the next convoy."),
        point(410, 545, "Virage", "Bend"),
        point(990, 335, "Bretelle", "Ramp"),
        point(1380, 570, "Viaduc", "Overpass")),
      route("below", t("Passer sous le tablier.", "Go under the deck."),
        t("Le colis descend au bout des sangles.", "The parcel comes down on the straps."),
        t("On a gardé les roues au sec.", "We kept the wheels dry."),
        point(515, 775, "Fossé", "Ditch"),
        point(980, 790, "Pile", "Pier"),
        point(1080, 1040, "Accotement", "Shoulder"))
    ],
    refused: [t("Demander un autre largage.", "Request another drop."),
      t("La toile est encore visible.", "The canvas is still visible.")]
  });
}
