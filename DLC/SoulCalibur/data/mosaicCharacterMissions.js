export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-soul-calibur", universe: "Soul Calibur", lead: "field", recall: [2, 3],
    heroId: "nightmare_sc", name: "Nightmare",
    itemId: "soul_edge_shard", item: { name: t("Éclat de Soul Edge", "Soul Edge shard") },
    source: "DLC/SoulCalibur/data/expandedUniverses.js#nightmare_sc",
    sourceRefs: ["DLC/SoulCalibur/data/expandedUniverses.js#nightmare_sc", "DLC/SoulCalibur/data/expandedUniverses.js#soul_edge_shard", "src/game/mosaicPlaceProfiles.js#Soul Calibur"],
    contentFile: "DLC/SoulCalibur/data/mosaicCharacterMissions.js",
    title: t("La faim du trône", "The hungry throne"),
    premise: t("Le fer dévore ses chaînes.", "Iron consumes its chains."),
    request: t("Contiens sa faim.", "Contain its hunger."),
    dialogue: t("Commence par le repère « Éclat de la cour ». Il faudra comparer ton constat avec la vitrine.", "Start at Courtyard shard. Check your findings against the exhibit."),
    clue: t("Les dents poussent encore.", "Teeth still grow."),
    site: field("secure", point(1150, 1030, "Fragment affamé", "Hungry fragment"),
      t("Sécuriser « Fragment affamé » au repère « Éclat de la cour ».", "Secure the hungry fragment at Courtyard shard."),
      t("La pierre se fissure.", "Stone cracks.")),
    question: t("Quelle piste suivre pour « La faim du trône » ?", "Which lead should you follow for “The hungry throne”?"),
    paths: [
      route("forge", t("Fondre les chaînes", "Melt the chains"),
        t("Itinéraire retenu. Rejoins « Poteaux du fossé », puis « Bastion éventré » et termine au repère « Forge du rempart ».", "Route chosen. Go to Moat stakes, then Breached bastion and finish at Rampart forge."),
        t("Le métal forme une cage.", "Metal forms a cage."),
        point(550, 1000, "Poteaux du fossé", "Moat stakes"),
        point(510, 550, "Bastion éventré", "Breached bastion"),
        point(1120, 550, "Forge du rempart", "Rampart forge")),
      route("throne", t("Sceller le siège", "Seal the throne"),
        t("Itinéraire retenu. Rejoins « Potence de la cour », puis « Tour de veille » et termine au repère « Allée du trône ».", "Route chosen. Go to Courtyard gallows, then Watchtower and finish at Throne aisle."),
        t("Les murmures restent sous le trône.", "Whispers stay beneath the throne."),
        point(1300, 380, "Potence de la cour", "Courtyard gallows"),
        point(1510, 305, "Tour de veille", "Watchtower"),
        point(820, 550, "Allée du trône", "Throne aisle"))
    ],
    refused: [t("Nourrir la lame", "Feed the blade"),
      t("Elle réclamerait davantage.", "It would demand more.")]
  });
}
