export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-rurouni-kenshin", universe: "Rurouni Kenshin", lead: "exhibit", recall: [1, 2],
    heroId: "kenshin_himura", name: "Kenshin Himura",
    itemId: "sakabato", item: { name: t("Sabre à lame inversée", "Sakabato Reverse-Blade Sword") },
    source: "DLC/RurouniKenshin/data/requestedUniverseWave.js#kenshin_himura",
    sourceRefs: ["DLC/RurouniKenshin/data/requestedUniverseWave.js#kenshin_himura", "DLC/RurouniKenshin/data/requestedUniverseWave.js#sakabato", "src/game/mosaicPlaceProfiles.js#Rurouni Kenshin"],
    contentFile: "DLC/RurouniKenshin/data/mosaicCharacterMissions.js",
    title: t("Lettre retournée", "Reversed letter"),
    premise: t("Un message arrive inversé.", "A message arrives reversed."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Boutique de papier ».", "Help me understand what is happening near Paper shop."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Boutique de papier ».", "The display case holds a clue. Look for Paper shop as well."),
    clue: t("La lame reflète les mots.", "Steel reflects words."),
    site: field("scan", point(505, 285, "Papier huilé", "Oiled paper"),
      t("Examiner « Papier huilé » au repère « Boutique de papier ».", "Inspect the oiled paper at Paper shop."),
      t("« Papier huilé » · Le relevé confirme les deux pistes.", "Oiled paper · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Lettre retournée » ?", "Which lead should you follow for “Reversed letter”?"),
    paths: [
      route("rack", t("Suivre les ombrelles", "Follow the parasols"),
        t("Itinéraire retenu. Rejoins « Grenier de plâtre », puis « Arrêt du tram » et termine au repère « Étal d’ombrelles ».", "Route chosen. Go to Plastered storehouse, then Tram stop and finish at Parasol stall."),
        t("Kenshin trouve l’adresse.", "Kenshin finds the address."),
        point(765, 325, "Grenier de plâtre", "Plastered storehouse"),
        point(1480, 790, "Arrêt du tram", "Tram stop"),
        point(1150, 1030, "Étal d’ombrelles", "Parasol stall")),
      route("lanes", t("Rendre la lettre", "Return the letter"),
        t("Itinéraire retenu. Rejoins « Fûts de la brasserie », puis « Horloge publique » et termine au repère « Maisons de la rue Meiji ».", "Route chosen. Go to Brewery barrels, then Public clock and finish at Meiji street houses."),
        t("Une famille se retrouve.", "One family reunites."),
        point(550, 1000, "Fûts de la brasserie", "Brewery barrels"),
        point(1300, 380, "Horloge publique", "Public clock"),
        point(990, 335, "Maisons de la rue Meiji", "Meiji street houses"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Papier huilé ».", "Go back and check “Oiled paper”.")]
  });
}
