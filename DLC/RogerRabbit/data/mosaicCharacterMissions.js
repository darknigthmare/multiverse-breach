export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-roger-rabbit", universe: "Roger Rabbit", lead: "field", recall: [2, 3],
    heroId: "roger_rabbit", name: "Roger Rabbit",
    itemId: "roger_rabbit_sigil", item: { name: t("Bidon de Trempette", "Can of Dip") },
    source: "DLC/RogerRabbit/data/expandedUniverses.js#roger_rabbit",
    sourceRefs: ["DLC/RogerRabbit/data/expandedUniverses.js#roger_rabbit", "DLC/RogerRabbit/data/loreItemOverrides.js#Bidon de Trempette", "src/game/mosaicPlaceProfiles.js#Roger Rabbit"],
    contentFile: "DLC/RogerRabbit/data/mosaicCharacterMissions.js",
    title: t("Lapin transparent", "Invisible rabbit"),
    premise: t("Mes oreilles perdent leur contour.", "My ears lose their outline."),
    request: t("Retrouve mon encre.", "Find my ink."),
    dialogue: t("Commence par le repère « Machine à couleurs ». Il faudra comparer ton constat avec la vitrine.", "Start at Colour machine. Check your findings against the exhibit."),
    clue: t("Le bidon fuit.", "The can leaks."),
    site: field("recover", point(1300, 380, "Verre déformant", "Funhouse glass"),
      t("Récupérer « Verre déformant » au repère « Machine à couleurs ».", "Collect the funhouse glass at Colour machine."),
      t("Le verre montre deux oreilles roses.", "The glass reveals pink ears."), "reflector"),
    question: t("Quelle piste suivre pour « Lapin transparent » ?", "Which lead should you follow for “Invisible rabbit”?"),
    paths: [
      route("tunnel", t("Redessiner la porte", "Redraw the door"),
        t("Itinéraire retenu. Rejoins « Presse de l’entrepôt », puis « Caisses du contrôle » et termine au repère « Seuil de Toonville ».", "Route chosen. Go to Warehouse press, then Inspection crates and finish at Gateway to Toontown."),
        t("Je traverse en couleurs !", "I cross in colour!"),
        point(505, 285, "Presse de l’entrepôt", "Warehouse press"),
        point(490, 580, "Caisses du contrôle", "Inspection crates"),
        point(820, 550, "Seuil de Toonville", "Gateway to Toontown")),
      route("splat", t("Repeindre les pointes", "Repaint the tips"),
        t("Itinéraire retenu. Rejoins « Flèche du hangar », puis « Enclume » et termine au repère « Pots ouverts ».", "Route chosen. Go to Warehouse sign, then Anvil and finish at Open cans."),
        t("Un lapin à pois !", "A spotted rabbit!"),
        point(1420, 550, "Flèche du hangar", "Warehouse sign"),
        point(550, 1000, "Enclume", "Anvil"),
        point(1080, 1040, "Pots ouverts", "Open cans"))
    ],
    refused: [t("Prendre un bain", "Take a bath"),
      t("Surtout pas ici !", "Anywhere but here!")]
  });
}
