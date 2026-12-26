export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-prey", universe: "Prey", lead: "exhibit", recall: [1, 2],
    heroId: "naru_prey", name: "Naru",
    itemId: "prey_rope_axe", item: { name: t("Tomahawk corde", "Roped tomahawk") },
    source: "DLC/Prey/data/expandedUniverses.js#naru_prey",
    sourceRefs: ["DLC/Prey/data/expandedUniverses.js#naru_prey", "DLC/Prey/data/expandedUniverses.js#prey_rope_axe", "src/game/mosaicPlaceProfiles.js#Prey"],
    contentFile: "DLC/Prey/data/mosaicCharacterMissions.js",
    title: t("À rebours des traces", "Against the trail"),
    premise: t("Les pas du cerf s’arrêtent net.", "Deer tracks stop abruptly."),
    request: t("Cherche ce qui l’a surpris.", "Find what startled it."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Joncs des traces ».", "The display case holds a clue. Look for Track reeds as well."),
    clue: t("Du poil sur la corde.", "Fur on the rope."),
    site: field("recover", point(550, 1000, "Pointe de silex", "Flint tip"),
      t("Récupérer « Pointe de silex » au repère « Joncs des traces ».", "Collect the flint tip at Track reeds."),
      t("Les joncs plient vers le ciel.", "Reeds bend skyward."), "probe"),
    question: t("Quelle piste suivre pour « À rebours des traces » ?", "Which lead should you follow for “Against the trail”?"),
    paths: [
      route("stump", t("Lever les yeux", "Look into the trees"),
        t("Itinéraire retenu. Rejoins « Réserve du camp », puis « Peau tendue » et termine au repère « Arbres de la piste basse ».", "Route chosen. Go to Camp supplies, then Stretched hide and finish at Lower trail trees."),
        t("Une branche porte son poids.", "A branch bears its weight."),
        point(505, 285, "Réserve du camp", "Camp supplies"),
        point(1420, 550, "Peau tendue", "Stretched hide"),
        point(1480, 790, "Arbres de la piste basse", "Lower trail trees")),
      route("camp", t("Avertir le camp", "Warn the camp"),
        t("Itinéraire retenu. Rejoins « Séchoir de la prairie », puis « Bois fumant » et termine au repère « Camp des Plaines ».", "Route chosen. Go to Prairie drying rack, then Smoking wood and finish at Plains camp."),
        t("Les chasseurs surveillent la cime.", "Hunters watch the canopy."),
        point(1150, 1030, "Séchoir de la prairie", "Prairie drying rack"),
        point(1300, 380, "Bois fumant", "Smoking wood"),
        point(820, 550, "Camp des Plaines", "Plains camp"))
    ],
    refused: [t("Suivre le sang", "Follow the blood"),
      t("La piste est un leurre.", "The trail is bait.")]
  });
}
