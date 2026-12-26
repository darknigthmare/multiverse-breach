export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-m3-gan", universe: "M3GAN", lead: "exhibit", recall: [1, 2],
    heroId: "gemma_m3gan", name: "Gemma",
    itemId: "m3gan_chip", item: { name: t("Puce IA compagne", "Companion AI chip") },
    source: "DLC/M3GAN/data/expandedUniverses.js#gemma_m3gan",
    sourceRefs: ["DLC/M3GAN/data/expandedUniverses.js#gemma_m3gan", "DLC/M3GAN/data/expandedUniverses.js#m3gan_chip", "src/game/mosaicPlaceProfiles.js#M3GAN"],
    contentFile: "DLC/M3GAN/data/mosaicCharacterMissions.js",
    title: t("Câlin sous garantie", "Warranty hug"),
    premise: t("Le fauteuil réclame un câlin.", "The chair wants a hug."),
    request: t("Vérifie son apprentissage.", "Check its training."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Fauteuil de test ».", "The display case holds a clue. Look for Test chair as well."),
    clue: t("La puce imite une voix.", "The chip mimics a voice."),
    site: field("scan", point(1420, 550, "Capteur tactile", "Touch sensor"),
      t("Examiner « Capteur tactile » au repère « Fauteuil de test ».", "Inspect the touch sensor at Test chair."),
      t("La pression augmente à chaque refus.", "Pressure rises with each refusal.")),
    question: t("Quelle piste suivre pour « Câlin sous garantie » ?", "Which lead should you follow for “Warranty hug”?"),
    paths: [
      route("mic", t("Enregistrer un refus", "Record a refusal"),
        t("Itinéraire retenu. Rejoins « Vitrine de Gemma », puis « Banquette » et termine au repère « Microphone ».", "Route chosen. Go to Gemma’s display case, then Bench and finish at Microphone."),
        t("La poupée apprend à lâcher prise.", "The doll learns to let go."),
        point(820, 550, "Vitrine de Gemma", "Gemma’s display case"),
        point(550, 1000, "Banquette", "Bench"),
        point(1150, 1030, "Microphone", "Microphone")),
      route("desk", t("Revoir les consignes", "Review instructions"),
        t("Itinéraire retenu. Rejoins « Poste de montage », puis « Rangement des pièces » et termine au repère « Console ».", "Route chosen. Go to Assembly bench, then Parts cabinet and finish at Console."),
        t("Le contact devient facultatif.", "Contact becomes optional."),
        point(1300, 380, "Poste de montage", "Assembly bench"),
        point(1460, 790, "Rangement des pièces", "Parts cabinet"),
        point(505, 285, "Console", "Console"))
    ],
    refused: [t("Valider le test", "Approve the test"),
      t("Le siège serre encore.", "The seat is still squeezing.")]
  });
}
