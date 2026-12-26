export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "canal-cleanup", universe: "Toxic Avenger", lead: "field", recall: [2, 3],
    heroId: "toxie_avenger", name: "Toxie",
    itemId: "toxie_mop", item: { name: t("Balai radioactif", "Radioactive mop") },
    source: "DLC/ToxicAvenger/data/expandedUniverses.js#toxie_avenger",
    sourceRefs: ["DLC/ToxicAvenger/data/expandedUniverses.js#toxie_avenger", "DLC/ToxicAvenger/data/expandedUniverses.js#toxie_mop", "src/game/mosaicPlaceProfiles.js#Toxic Avenger"],
    contentFile: "DLC/ToxicAvenger/data/mosaicCharacterMissions.js",
    title: t("Les reflets de Tromaville", "Tromaville reflections"),
    premise: t("Une traînée verte atteint la rive du gymnase.", "A green streak reaches the gym riverbank."),
    request: t("Fixe le barrage et cherche d’où vient cette couleur.", "Secure the boom and trace the colour upstream."),
    dialogue: t("Commence par le repère « Fûts débordants ». Il faudra comparer ton constat avec la vitrine.", "Start at Overflowing drums. Check your findings against the exhibit."),
    clue: t("Les fibres du balai gardent des paillettes vertes.", "The mop fibres still hold green flecks."),
    site: field("secure", point(1300, 380, "Barrage flottant", "Floating boom"),
      t("Sécuriser « Barrage flottant » au repère « Fûts débordants ».", "Secure the floating boom at Overflowing drums."),
      t("Le barrage retient les paillettes au bord de l’eau.", "The boom catches the flecks along the bank.")),
    question: t("Quelle piste suivre pour « Les reflets de Tromaville » ?", "Which lead should you follow for “Tromaville reflections”?"),
    paths: [
      route("valve", t("Vérifier le déversoir", "Check the spillway"),
        t("Itinéraire retenu. Rejoins « Fûts du dépôt », puis « Rejets de l’usine » et termine au repère « Volant du déversoir ».", "Route chosen. Go to Depot drums, then Factory outfalls and finish at Spillway wheel."),
        t("Le canal est clair en amont. Je reste à la vanne.", "Upstream is clear. I’ll stay at the gate."),
        point(410, 545, "Fûts du dépôt", "Depot drums"),
        point(1480, 550, "Rejets de l’usine", "Factory outfalls"),
        point(1460, 790, "Volant du déversoir", "Spillway wheel")),
      route("plant", t("Suivre les caisses jusqu’à l’usine", "Trace the crates to the plant"),
        t("Itinéraire retenu. Rejoins « Caisses de livraison », puis « Camion de livraison » et termine au repère « Usine du canal ».", "Route chosen. Go to Delivery crates, then Delivery truck and finish at Canal factory."),
        t("Les caisses perdaient leur peinture à chaque livraison.", "The crates shed paint with every delivery."),
        point(505, 285, "Caisses de livraison", "Delivery crates"),
        point(1510, 305, "Camion de livraison", "Delivery truck"),
        point(1120, 550, "Usine du canal", "Canal factory"))
    ],
    refused: [t("Repousser le dépôt en aval", "Push the debris downstream"),
      t("La rive suivante serait couverte de paillettes.", "The next bank would be covered in flecks.")]
  });
}
