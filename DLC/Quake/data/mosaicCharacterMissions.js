export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-quake", universe: "Quake", lead: "exhibit", recall: [1, 2],
    heroId: "quake_franchise_ranger", name: "Ranger",
    itemId: "quake_franchise_rocket_launcher", item: { name: t("Lance-roquettes de Quake", "Quake Rocket Launcher") },
    source: "DLC/Quake/data/signatureSourceWave2.js#quake_franchise_ranger",
    sourceRefs: ["DLC/Quake/data/signatureSourceWave2.js#quake_franchise_ranger", "DLC/Quake/data/canonRosterWavePartD.js#Lance-roquettes de Quake", "src/game/mosaicPlaceProfiles.js#Quake"],
    contentFile: "DLC/Quake/data/mosaicCharacterMissions.js",
    title: t("Flamme enchaînée", "Chained flame"),
    premise: t("Le portail suffoque.", "The gate suffocates."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Brasier enchaîné ».", "Help me understand what is happening near Chained brazier."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Brasier enchaîné ».", "The display case holds a clue. Look for Chained brazier as well."),
    clue: t("Une rune charbonne.", "A rune blackens."),
    site: field("recover", point(490, 550, "Braise runique", "Rune ember"),
      t("Récupérer « Braise runique » au repère « Brasier enchaîné ».", "Collect the rune ember at Chained brazier."),
      t("« Braise runique » · Objet en main. Transporte-le jusqu’au dernier repère.", "Rune ember · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Flamme enchaînée » ?", "Which lead should you follow for “Chained flame”?"),
    paths: [
      route("bone", t("Raviver la corniche", "Relight the ledge"),
        t("Itinéraire retenu. Rejoins « Seuil des fournaises », puis « Gueule du pont » et termine au repère « Portail de la corniche ».", "Route chosen. Go to Furnace gateway, then Maw of the bridge and finish at Ledge portal."),
        t("Le seuil pulse.", "The gate pulses."),
        point(820, 550, "Seuil des fournaises", "Furnace gateway"),
        point(1480, 790, "Gueule du pont", "Maw of the bridge"),
        point(1510, 305, "Portail de la corniche", "Ledge portal")),
      route("east", t("Lire les stèles", "Read the stones"),
        t("Itinéraire retenu. Rejoins « Tour du guet », puis « Vasque cornue » et termine au repère « Stèles du brasier ».", "Route chosen. Go to Watchtower, then Horned basin and finish at Brazier stones."),
        t("Une issue s’ouvre.", "An exit opens."),
        point(470, 1020, "Tour du guet", "Watchtower"),
        point(1120, 550, "Vasque cornue", "Horned basin"),
        point(1150, 1030, "Stèles du brasier", "Brazier stones"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Braise runique » doit arriver à destination.", "The rune ember must reach its destination.")]
  });
}
