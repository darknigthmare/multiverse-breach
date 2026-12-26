export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-gorillaz", universe: "Gorillaz", lead: "commission", recall: [3, 1],
    heroId: "2d_gorillaz", name: "2-D",
    itemId: "gorillaz_sigil", item: { name: t("Guitare de Noodle", "Noodle's Guitar") },
    source: "DLC/Gorillaz/data/expandedUniverses.js#2d_gorillaz",
    sourceRefs: ["DLC/Gorillaz/data/expandedUniverses.js#2d_gorillaz", "DLC/Gorillaz/data/loreItemOverrides.js#Guitare de Noodle", "src/game/mosaicPlaceProfiles.js#Gorillaz"],
    contentFile: "DLC/Gorillaz/data/mosaicCharacterMissions.js",
    title: t("Vinyle flottant", "Floating vinyl"),
    premise: t("Une prise échoue sur la plage.", "A take washes ashore."),
    request: t("On hésite entre « Tourne-disque du quai » et « Studio sur la butte ». Retrouve la bonne piste.", "We have two leads, Dockside gramophone and Hilltop studio. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Vinyles échoués ».", "Use the exhibit to pick a lead first. Then head for Washed-up records."),
    clue: t("Les cordes sentent l’iode.", "The strings smell salty."),
    site: field("scan", point(505, 285, "Disque salé", "Salty record"),
      t("Examiner « Disque salé » au repère « Vinyles échoués ».", "Inspect the salty record at Washed-up records."),
      t("« Disque salé » · Le relevé confirme les deux pistes.", "Salty record · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Vinyle flottant » ?", "Which lead should you follow for “Floating vinyl”?"),
    paths: [
      route("gram", t("Relire le disque", "Play the record"),
        t("Itinéraire retenu. Rejoins « Filet des bouées », puis « Palmier de la décharge » et termine au repère « Tourne-disque du quai ».", "Route chosen. Go to Buoy net, then Scrapyard palm and finish at Dockside gramophone."),
        t("La mer accompagne 2-D.", "The sea backs 2-D."),
        point(620, 570, "Filet des bouées", "Buoy net"),
        point(550, 1000, "Palmier de la décharge", "Scrapyard palm"),
        point(1150, 1030, "Tourne-disque du quai", "Dockside gramophone")),
      route("studio", t("Nettoyer la bande", "Clean the tape"),
        t("Itinéraire retenu. Rejoins « Filet des bouteilles », puis « Plage de débris » et termine au repère « Studio sur la butte ».", "Route chosen. Go to Bottle net, then Debris beach and finish at Hilltop studio."),
        t("Une guitare ressort.", "A guitar emerges."),
        point(1480, 550, "Filet des bouteilles", "Bottle net"),
        point(1300, 380, "Plage de débris", "Debris beach"),
        point(990, 335, "Studio sur la butte", "Hilltop studio"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Disque salé ».", "Go back and check “Salty record”.")]
  });
}
