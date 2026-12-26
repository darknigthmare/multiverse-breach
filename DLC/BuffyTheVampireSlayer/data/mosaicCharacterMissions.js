export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-buffy-the-vampire-slayer", universe: "Buffy the Vampire Slayer", lead: "exhibit", recall: [1, 2],
    heroId: "buffy_summers", name: "Buffy Summers",
    itemId: "buffy_stake", item: { name: t("Pieu Mr Pointy", "Mr Pointy stake") },
    source: "DLC/BuffyTheVampireSlayer/data/expandedUniverses.js#buffy_summers",
    sourceRefs: ["DLC/BuffyTheVampireSlayer/data/expandedUniverses.js#buffy_summers", "DLC/BuffyTheVampireSlayer/data/expandedUniverses.js#buffy_stake", "src/game/mosaicPlaceProfiles.js#Buffy the Vampire Slayer"],
    contentFile: "DLC/BuffyTheVampireSlayer/data/mosaicCharacterMissions.js",
    title: t("Prêt de minuit", "Midnight loan"),
    premise: t("Un livre mord ses lecteurs.", "A book bites readers."),
    request: t("Retrouve son auteur.", "Find its author."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Coffre des réserves ».", "The display case holds a clue. Look for Storage chest as well."),
    clue: t("Deux marques de crocs.", "Two fang marks."),
    site: field("recover", point(1080, 1040, "Bougie noire", "Black candle"),
      t("Récupérer « Bougie noire » au repère « Coffre des réserves ».", "Collect the black candle at Storage chest."),
      t("La cire révèle une signature.", "Wax reveals a signature."), "lamp"),
    question: t("Quelle piste suivre pour « Prêt de minuit » ?", "Which lead should you follow for “Midnight loan”?"),
    paths: [
      route("folklore", t("Lire la légende", "Read the legend"),
        t("Itinéraire retenu. Rejoins « Table de lecture », puis « Archives du lycée » et termine au repère « Rayon du folklore ».", "Route chosen. Go to Reading table, then School archives and finish at Folklore shelf."),
        t("Un vampire signe ses mémoires.", "A vampire signs his memoirs."),
        point(1480, 550, "Table de lecture", "Reading table"),
        point(1120, 550, "Archives du lycée", "School archives"),
        point(490, 550, "Rayon du folklore", "Folklore shelf")),
      route("record", t("Vérifier les prêts", "Check loans"),
        t("Itinéraire retenu. Rejoins « Collection de manuscrits », puis « Galerie de la bibliothèque » et termine au repère « Registres des prêts ».", "Route chosen. Go to Manuscripts, then Library gallery and finish at Loan records."),
        t("Même emprunteur depuis 1890.", "Same borrower since 1890."),
        point(700, 790, "Collection de manuscrits", "Manuscripts"),
        point(820, 550, "Galerie de la bibliothèque", "Library gallery"),
        point(470, 1020, "Registres des prêts", "Loan records"))
    ],
    refused: [t("Lire à voix haute", "Read aloud"),
      t("Il mordrait encore.", "It would bite again.")]
  });
}
