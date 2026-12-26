export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-ben10", universe: "Ben 10", lead: "commission", recall: [3, 1],
    heroId: "ben_tennyson", name: "Ben Tennyson",
    itemId: "ben_10_omnitrix_core", item: { name: t("Noyau Omnitrix", "Omnitrix core") },
    source: "DLC/Ben10/data/expandedUniverses.js#ben_tennyson",
    sourceRefs: ["DLC/Ben10/data/expandedUniverses.js#ben_tennyson", "DLC/Ben10/data/expandedUniverses.js#Noyau Omnitrix", "src/game/mosaicPlaceProfiles.js#Ben 10"],
    contentFile: "DLC/Ben10/data/mosaicCharacterMissions.js",
    title: t("Onze empreintes", "Eleven prints"),
    premise: t("Onze pistes entourent le feu.", "Eleven trails circle the fire."),
    request: t("Identifie l’intrus.", "Identify the intruder."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Feu de camp ».", "Use the exhibit to pick a lead first. Then head for Campfire."),
    clue: t("Dix profils enregistrés.", "Ten profiles stored."),
    site: field("recover", point(720, 750, "Sonde verte", "Green probe"),
      t("Récupérer « Sonde verte » au repère « Feu de camp ».", "Collect the green probe at Campfire."),
      t("Une trace sent le pneu.", "One print smells of rubber."), "probe"),
    question: t("Quelle piste suivre pour « Onze empreintes » ?", "Which lead should you follow for “Eleven prints”?"),
    paths: [
      route("camper", t("Inspecter les roues", "Check the wheels"),
        t("Itinéraire retenu. Rejoins « Amas de granit au bout de la clairière », puis « Pins serrés » et termine au repère « Grand camping-car de la halte ».", "Route chosen. Go to Granite outcrop, then Pine cluster and finish at RV at the rest stop."),
        t("Un pneu imite des griffes.", "A tyre mimics claws."),
        point(1300, 380, "Amas de granit au bout de la clairière", "Granite outcrop"),
        point(505, 285, "Pins serrés", "Pine cluster"),
        point(820, 550, "Grand camping-car de la halte", "RV at the rest stop")),
      route("map", t("Superposer les pistes", "Overlay the trails"),
        t("Itinéraire retenu. Rejoins « Caravane compacte du stationnement », puis « Réserve de bois » et termine au repère « Plan de randonnée sur deux poteaux ».", "Route chosen. Go to Small trailer, then Woodpile and finish at Trail map."),
        t("Le camping-car a tourné ici.", "The RV turned here."),
        point(1150, 1030, "Caravane compacte du stationnement", "Small trailer"),
        point(1380, 660, "Réserve de bois", "Woodpile"),
        point(550, 1000, "Plan de randonnée sur deux poteaux", "Trail map"))
    ],
    refused: [t("Se transformer", "Transform"),
      t("Encore des traces !", "More prints!")]
  });
}
