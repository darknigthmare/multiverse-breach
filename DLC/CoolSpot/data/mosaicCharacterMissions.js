export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-cool-spot", universe: "Cool Spot", lead: "commission", recall: [3, 1],
    heroId: "cool_spot", name: "Cool Spot",
    itemId: "cool_spot_sigil", item: { name: t("Bouteille 7UP", "7UP Bottle") },
    source: "DLC/CoolSpot/data/loreItemOverrides.js#cool_spot",
    sourceRefs: ["DLC/CoolSpot/data/loreItemOverrides.js#cool_spot", "DLC/CoolSpot/data/loreItemOverrides.js#Bouteille 7UP", "src/game/mosaicPlaceProfiles.js#Cool Spot"],
    contentFile: "DLC/CoolSpot/data/mosaicCharacterMissions.js",
    title: t("Bulle à la mer", "Bubble at sea"),
    premise: t("Un bouchon part au large.", "A cap heads offshore."),
    request: t("On hésite entre « Barque de secours » et « Parasol à festons ». Retrouve la bonne piste.", "We have two leads, Lifeboat and Scalloped parasol. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Pont de bouteilles ».", "Use the exhibit to pick a lead first. Then head for Bottle bridge."),
    clue: t("Les bulles tirent à droite.", "Bubbles pull right."),
    site: field("beacon", point(820, 550, "Bouée pétillante", "Fizzy buoy"),
      t("Poser « Bouée pétillante » au repère « Pont de bouteilles ».", "Place the fizzy buoy at Bottle bridge."),
      t("« Bouée pétillante » · Le signal est visible depuis les deux chemins.", "Fizzy buoy · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Bulle à la mer » ?", "Which lead should you follow for “Bubble at sea”?"),
    paths: [
      route("skiff", t("Lancer la barque", "Launch the boat"),
        t("Itinéraire retenu. Rejoins « Consigne de la jetée », puis « Éventail de nacre » et termine au repère « Barque de secours ».", "Route chosen. Go to Pier lockers, then Pearl fan and finish at Lifeboat."),
        t("Le bouchon sert de voile.", "The cap becomes a sail."),
        point(1420, 790, "Consigne de la jetée", "Pier lockers"),
        point(1150, 1030, "Éventail de nacre", "Pearl fan"),
        point(550, 1000, "Barque de secours", "Lifeboat")),
      route("umbrella", t("Tendre la toile", "Stretch the canvas"),
        t("Itinéraire retenu. Rejoins « Grappes du vent », puis « Buvette des dunes » et termine au repère « Parasol à festons ».", "Route chosen. Go to Wind clusters, then Dune snack bar and finish at Scalloped parasol."),
        t("Le vent le ramène.", "Wind brings it back."),
        point(490, 550, "Grappes du vent", "Wind clusters"),
        point(1300, 380, "Buvette des dunes", "Dune snack bar"),
        point(1480, 550, "Parasol à festons", "Scalloped parasol"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Pont de bouteilles ».", "Witnesses need to see the signal from Bottle bridge.")]
  });
}
