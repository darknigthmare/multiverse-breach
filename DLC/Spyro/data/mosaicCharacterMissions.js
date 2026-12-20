// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "artisans-warmth", universe: "Spyro", lead: "field", recall: [2, 3],
    heroId: "spyro_spyro", name: "Spyro",
    itemId: "spyro_dragon_egg", item: { name: t("Œuf de dragon", "Dragon Egg") },
    source: "DLC/Spyro/data/canonRosterWavePartE.js#spyro_spyro",
    sourceRefs: ["DLC/Spyro/data/canonRosterWavePartE.js#spyro_spyro", "DLC/Spyro/data/canonRosterWavePartE.js#spyro_dragon_egg",
      "src/game/mosaicPlaceProfiles.js#Spyro"],
    contentFile: "DLC/Spyro/data/mosaicCharacterMissions.js",
    title: t("Un soleil de poche", "Pocket sunshine"),
    premise: t("L’ombre du moulin passe sur un nid à chaque tour des pales.", "The mill shades a nest with every turn of its sails."),
    request: t("Cherche un rayon qui dure plus longtemps qu’un battement d’ailes.", "Find a sunbeam that lasts longer than a wingbeat."),
    dialogue: t("J’ai essayé de réchauffer la pierre. Elle refroidit dès que je tourne le dos.", "I warmed the stone. It cools the moment I turn around."),
    clue: t("Les taches de la coquille restent tièdes plus longtemps que la partie blanche.", "The speckles on the shell stay warm longer than the white parts."),
    site: field("recover", point(620, 570, "Éclat poli", "Polished shard"),
      t("Soulever l’éclat près du puits.", "Lift the shard by the well."),
      t("Sa face courbe étale la lumière sur toute la dalle.", "Its curved face spreads light across the slab."), "reflector"),
    question: t("D’où éclairer le nid sans le déplacer ?", "Where can we light the nest without moving it?"),
    paths: [
      route("arch", t("Accrocher l’éclat à l’arche.", "Hang the shard from the arch."),
        t("Le rayon suit le bord du nid pendant tout un tour.", "The beam tracks the rim of the nest for a full turn."),
        t("Même Sparx peut voir le reflet depuis la prairie.", "Even Sparx can see the reflection from the meadow."),
        point(505, 285, "Gemme", "Gem"),
        point(765, 325, "Prairie", "Meadow"),
        point(820, 550, "Arche", "Arch")),
      route("prism", t("Croiser les reflets au prisme.", "Cross the reflections at the prism."),
        t("Plusieurs taches de lumière se relaient sur la pierre.", "Patches of light take turns warming the stone."),
        t("On dirait un œuf géant vu du ciel.", "From above it looks like a giant egg."),
        point(1100, 550, "Moulin", "Mill"),
        point(1480, 790, "Fontaine", "Fountain"),
        point(1240, 825, "Prisme", "Prism"))
    ],
    refused: [t("Souffler directement sur l’œuf.", "Breathe fire on the egg."),
      t("On cherche de la chaleur douce.", "We need gentle warmth.")]
  });
}
