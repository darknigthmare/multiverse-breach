export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-batman-who-laughs", universe: "The Batman Who Laughs", lead: "field", recall: [2, 3],
    heroId: "batman_laughs", name: "Batman Who Laughs",
    itemId: "dark_visor", item: { name: t("Visière noire cloutée", "Spiked Dark Visor") },
    source: "DLC/TheBatmanWhoLaughs/data/expandedUniverses.js#batman_laughs",
    sourceRefs: ["DLC/TheBatmanWhoLaughs/data/expandedUniverses.js#batman_laughs", "DLC/TheBatmanWhoLaughs/data/expandedUniverses.js#dark_visor", "src/game/mosaicPlaceProfiles.js#The Batman Who Laughs"],
    contentFile: "DLC/TheBatmanWhoLaughs/data/mosaicCharacterMissions.js",
    title: t("Rire fêlé", "Cracked laugh"),
    premise: t("Gotham rit à minuit.", "Gotham laughs at midnight."),
    request: t("Vérifie la piste « Lueur écarlate » et reviens me raconter ce que tu as vu.", "Check the “Scarlet glow” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Horloge brisée ». Il faudra comparer ton constat avec la vitrine.", "Start at Broken clock. Check your findings against the exhibit."),
    clue: t("La visière claque.", "The visor rattles."),
    site: field("recover", point(990, 335, "Lueur écarlate", "Scarlet glow"),
      t("Récupérer « Lueur écarlate » au repère « Horloge brisée ».", "Collect the scarlet glow at Broken clock."),
      t("« Lueur écarlate » · Objet en main. Transporte-le jusqu’au dernier repère.", "Scarlet glow · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Rire fêlé » ?", "Which lead should you follow for “Cracked laugh”?"),
    paths: [
      route("bell", t("Inspecter la cloche", "Check the bell"),
        t("Itinéraire retenu. Rejoins « Forge des combles », puis « Tas d’ardoises au bord du vide » et termine au repère « Cloche tombée ».", "Route chosen. Go to Attic forge, then Broken slates at the edge and finish at Fallen bell."),
        t("Un rire enfermé.", "A trapped laugh."),
        point(1300, 380, "Forge des combles", "Attic forge"),
        point(1480, 550, "Tas d’ardoises au bord du vide", "Broken slates at the edge"),
        point(550, 1000, "Cloche tombée", "Fallen bell")),
      route("spire", t("Éclairer les flèches", "Light the spires"),
        t("Itinéraire retenu. Rejoins « Cinq pieux noirs en éventail », puis « Fine flèche d’ardoise » et termine au repère « Clocher gothique à trois pointes ».", "Route chosen. Go to Five black stakes, then Slate spire and finish at Gothic bell tower."),
        t("Trois ombres rient.", "Three shadows laugh."),
        point(1080, 1040, "Cinq pieux noirs en éventail", "Five black stakes"),
        point(410, 545, "Fine flèche d’ardoise", "Slate spire"),
        point(765, 325, "Clocher gothique à trois pointes", "Gothic bell tower"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Lueur écarlate » doit arriver à destination.", "The scarlet glow must reach its destination.")]
  });
}
