export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-inside-out", universe: "Inside Out", lead: "exhibit", recall: [1, 2],
    heroId: "joy_insideout", name: "Joy",
    itemId: "inside_out_core_memory", item: { name: t("Orbe de souvenir essentiel", "Core memory orb") },
    source: "DLC/InsideOut/data/expandedUniverses.js#joy_insideout",
    sourceRefs: ["DLC/InsideOut/data/expandedUniverses.js#joy_insideout", "DLC/InsideOut/data/expandedUniverses.js#Orbe de souvenir essentiel", "src/game/mosaicPlaceProfiles.js#Inside Out"],
    contentFile: "DLC/InsideOut/data/mosaicCharacterMissions.js",
    title: t("Le rire bleu", "Blue laughter"),
    premise: t("Un fou rire finit en larmes.", "Giggles end in tears."),
    request: t("Retrouve le début du souvenir.", "Find where the memory starts."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Meuble de tri ».", "The display case holds a clue. Look for Sorting cabinet as well."),
    clue: t("Une bougie vacille.", "A candle flickers."),
    site: field("scan", point(1510, 305, "Bille bicolore", "Two-tone marble"),
      t("Examiner « Bille bicolore » au repère « Meuble de tri ».", "Inspect the two-tone marble at Sorting cabinet."),
      t("Deux couleurs entourent un gâteau.", "Two colours surround a cake.")),
    question: t("Quelle piste suivre pour « Le rire bleu » ?", "Which lead should you follow for “Blue laughter”?"),
    paths: [
      route("blue", t("Accepter le bleu", "Accept the blue"),
        t("Itinéraire retenu. Rejoins « Banque des souvenirs rouges », puis « Balise de transfert » et termine au repère « Rayon des souvenirs bleus ».", "Route chosen. Go to Red memories, then Transfer beacon and finish at Blue memories."),
        t("Les adieux gardent leur douceur.", "Goodbyes keep their sweetness."),
        point(1300, 380, "Banque des souvenirs rouges", "Red memories"),
        point(550, 1000, "Balise de transfert", "Transfer beacon"),
        point(490, 550, "Rayon des souvenirs bleus", "Blue memories")),
      route("reader", t("Rejouer la fête", "Replay the party"),
        t("Itinéraire retenu. Rejoins « Bras de distribution », puis « Pupitre des émotions » et termine au repère « Lecteur de souvenirs ».", "Route chosen. Go to Delivery arm, then Emotion console and finish at Memory player."),
        t("Le premier rire revient.", "The first laugh returns."),
        point(1380, 660, "Bras de distribution", "Delivery arm"),
        point(820, 550, "Pupitre des émotions", "Emotion console"),
        point(1080, 1040, "Lecteur de souvenirs", "Memory player"))
    ],
    refused: [t("Effacer les pleurs", "Erase the tears"),
      t("Le gâteau disparaîtrait aussi.", "The cake would vanish too.")]
  });
}
