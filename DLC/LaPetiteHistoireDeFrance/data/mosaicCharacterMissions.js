export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-la-petite-histoire-de-france", universe: "La Petite Histoire de France", lead: "exhibit", recall: [1, 2],
    heroId: "la_petite_histoire_de_france_francois_d_arc_1430", name: "Francois d Arc",
    itemId: "la_petite_histoire_de_france_tavern_ledger", item: { name: t("Registre de taverne", "Tavern Ledger") },
    source: "DLC/LaPetiteHistoireDeFrance/data/canonRosterWavePartJ.js#Francois d Arc - 1430",
    sourceRefs: ["DLC/LaPetiteHistoireDeFrance/data/canonRosterWavePartJ.js#Francois d Arc - 1430", "DLC/LaPetiteHistoireDeFrance/data/canonRosterWavePartJ.js#Tavern Ledger", "src/game/mosaicPlaceProfiles.js#La Petite Histoire de France"],
    contentFile: "DLC/LaPetiteHistoireDeFrance/data/mosaicCharacterMissions.js",
    title: t("Ardoise royale", "Royal tab"),
    premise: t("François paie pour sa cousine.", "François pays for his cousin."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Comptoir des commandes ».", "Help me understand what is happening near Order counter."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Comptoir des commandes ».", "The display case holds a clue. Look for Order counter as well."),
    clue: t("Une signature brûlée.", "A scorched signature."),
    site: field("scan", point(820, 550, "Dette effacée", "Erased debt"),
      t("Examiner « Dette effacée » au repère « Comptoir des commandes ».", "Inspect the erased debt at Order counter."),
      t("« Dette effacée » · Le relevé confirme les deux pistes.", "Erased debt · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Ardoise royale » ?", "Which lead should you follow for “Royal tab”?"),
    paths: [
      route("table", t("Interroger les voyageurs", "Ask the travellers"),
        t("Itinéraire retenu. Rejoins « Vaisselier de la taverne », puis « Sacs de grain » et termine au repère « Table des voyageurs ».", "Route chosen. Go to Mug shelves, then Sacks of grain and finish at Travellers’ table."),
        t("La Pucelle était ailleurs.", "Joan was elsewhere."),
        point(1510, 305, "Vaisselier de la taverne", "Mug shelves"),
        point(1460, 790, "Sacs de grain", "Sacks of grain"),
        point(1150, 1030, "Table des voyageurs", "Travellers’ table")),
      route("ale", t("Compter les tonneaux", "Count the barrels"),
        t("Itinéraire retenu. Rejoins « Sac de farine », puis « Cheminée de pierre » et termine au repère « Tonneaux de bière ».", "Route chosen. Go to Flour sack, then Stone hearth and finish at Stacked ale barrels."),
        t("Le roi doit trois pintes.", "The king owes three pints."),
        point(1380, 660, "Sac de farine", "Flour sack"),
        point(1300, 380, "Cheminée de pierre", "Stone hearth"),
        point(505, 285, "Tonneaux de bière", "Stacked ale barrels"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Dette effacée ».", "Go back and check “Erased debt”.")]
  });
}
