export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-weeknd", universe: "The Weeknd", lead: "exhibit", recall: [1, 2],
    heroId: "weeknd_avatar", name: "After Hours Avatar",
    itemId: "the_weeknd_sigil", item: { name: t("Lunettes du costume rouge", "Red-suit Sunglasses") },
    source: "DLC/TheWeeknd/data/expandedUniverses.js#weeknd_avatar",
    sourceRefs: ["DLC/TheWeeknd/data/expandedUniverses.js#weeknd_avatar", "DLC/TheWeeknd/data/loreItemOverrides.js#Lunettes du costume rouge", "src/game/mosaicPlaceProfiles.js#The Weeknd"],
    contentFile: "DLC/TheWeeknd/data/mosaicCharacterMissions.js",
    title: t("Reflet écarlate", "Scarlet reflection"),
    premise: t("La nuit tourne en boucle.", "Night keeps repeating."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Enseigne brisée ».", "Help me understand what is happening near Broken neon sign."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Enseigne brisée ».", "The display case holds a clue. Look for Broken neon sign as well."),
    clue: t("Les lunettes reflètent zéro.", "Glasses reflect zero."),
    site: field("recover", point(1300, 380, "Lettre néon", "Neon letter"),
      t("Récupérer « Lettre néon » au repère « Enseigne brisée ».", "Collect the neon letter at Broken neon sign."),
      t("« Lettre néon » · Objet en main. Transporte-le jusqu’au dernier repère.", "Neon letter · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Reflet écarlate » ?", "Which lead should you follow for “Scarlet reflection”?"),
    paths: [
      route("roulette", t("Dévier la roulette", "Shift the wheel"),
        t("Itinéraire retenu. Rejoins « Limousine du boulevard », puis « Tour des suites » et termine au repère « Roulette éclairée ».", "Route chosen. Go to Boulevard limousine, then Hotel suites tower and finish at Illuminated roulette wheel."),
        t("Le compteur repart.", "The counter restarts."),
        point(1420, 790, "Limousine du boulevard", "Boulevard limousine"),
        point(1480, 550, "Tour des suites", "Hotel suites tower"),
        point(1120, 790, "Roulette éclairée", "Illuminated roulette wheel")),
      route("hotel", t("Rallumer l’hôtel", "Relight the hotel"),
        t("Itinéraire retenu. Rejoins « Pupitre du voiturier », puis « Entrée du casino » et termine au repère « Hôtel écarlate ».", "Route chosen. Go to Valet stand, then Casino entrance and finish at Scarlet hotel."),
        t("L’aube paraît.", "Dawn breaks."),
        point(1380, 660, "Pupitre du voiturier", "Valet stand"),
        point(820, 550, "Entrée du casino", "Casino entrance"),
        point(490, 550, "Hôtel écarlate", "Scarlet hotel"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Lettre néon » doit arriver à destination.", "The neon letter must reach its destination.")]
  });
}
