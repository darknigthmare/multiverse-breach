export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-hellraiser", universe: "Hellraiser", lead: "exhibit", recall: [1, 2],
    heroId: "kirsty", name: "Kirsty Cotton",
    itemId: "cenobite_hook", item: { name: t("Crochet barbelé de Cénobite", "Barbed Cenobite Hook") },
    source: "DLC/Hellraiser/data/heroes.js#kirsty",
    sourceRefs: ["DLC/Hellraiser/data/heroes.js#kirsty", "DLC/Hellraiser/data/heroes.js#cenobite_hook", "src/game/mosaicPlaceProfiles.js#Hellraiser"],
    contentFile: "DLC/Hellraiser/data/mosaicCharacterMissions.js",
    title: t("Chaîne sans fin", "Endless chain"),
    premise: t("Le grenier se resserre.", "The attic shrinks."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Treuil à cliquet ».", "Help me understand what is happening near Ratchet winch."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Treuil à cliquet ».", "The display case holds a clue. Look for Ratchet winch as well."),
    clue: t("Le crochet tire.", "The hook pulls."),
    site: field("recover", point(1300, 380, "Cliquet de retenue", "Locking pawl"),
      t("Récupérer « Cliquet de retenue » au repère « Treuil à cliquet ».", "Collect the locking pawl at Ratchet winch."),
      t("« Cliquet de retenue » · Objet en main. Transporte-le jusqu’au dernier repère.", "Locking pawl · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Chaîne sans fin » ?", "Which lead should you follow for “Endless chain”?"),
    paths: [
      route("window", t("Retenir les chaînes", "Hold the chains"),
        t("Itinéraire retenu. Rejoins « Caisse de déménagement », puis « Soupente aux bagages » et termine au repère « Lucarne aux chaînes ».", "Route chosen. Go to Moving crate, then Luggage loft and finish at Chained dormer window."),
        t("La lucarne s’ouvre.", "The skylight opens."),
        point(470, 1020, "Caisse de déménagement", "Moving crate"),
        point(490, 550, "Soupente aux bagages", "Luggage loft"),
        point(990, 335, "Lucarne aux chaînes", "Chained dormer window")),
      route("mirror", t("Retourner le miroir", "Turn the mirror"),
        t("Itinéraire retenu. Rejoins « Malles d’étage », puis « Table des actes » et termine au repère « Psyché du grenier ».", "Route chosen. Go to Upstairs trunks, then Deeds table and finish at Attic mirror."),
        t("Les crochets changent de côté.", "Hooks switch sides."),
        point(765, 325, "Malles d’étage", "Upstairs trunks"),
        point(1150, 1030, "Table des actes", "Deeds table"),
        point(1420, 550, "Psyché du grenier", "Attic mirror"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Cliquet de retenue » doit arriver à destination.", "The locking pawl must reach its destination.")]
  });
}
