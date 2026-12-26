export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-binding-of-isaac-rebirth", universe: "The Binding of Isaac: Rebirth", lead: "exhibit", recall: [1, 2],
    heroId: "binding_of_isaac_rebirth_isaac", name: "Isaac",
    itemId: "binding_of_isaac_rebirth_the_d6", item: { name: t("Le D6", "The D6") },
    source: "DLC/TheBindingOfIsaacRebirth/data/canonRosterWavePartK.js#Isaac",
    sourceRefs: ["DLC/TheBindingOfIsaacRebirth/data/canonRosterWavePartK.js#Isaac", "DLC/TheBindingOfIsaacRebirth/data/canonRosterWavePartK.js#The D6", "src/game/mosaicPlaceProfiles.js#The Binding of Isaac: Rebirth"],
    contentFile: "DLC/TheBindingOfIsaacRebirth/data/mosaicCharacterMissions.js",
    title: t("Sixième larme", "Sixth tear"),
    premise: t("Le coffre pleure.", "The chest cries."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Coffre oublié ».", "Help me understand what is happening near Forgotten chest."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Coffre oublié ».", "The display case holds a clue. Look for Forgotten chest as well."),
    clue: t("Six points tremblent.", "Six dots tremble."),
    site: field("recover", point(1080, 1040, "Dé humide", "Damp die"),
      t("Récupérer « Dé humide » au repère « Coffre oublié ».", "Collect the damp die at Forgotten chest."),
      t("« Dé humide » · Objet en main. Transporte-le jusqu’au dernier repère.", "Damp die · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Sixième larme » ?", "Which lead should you follow for “Sixth tear”?"),
    paths: [
      route("key", t("Chercher la clé", "Find the key"),
        t("Itinéraire retenu. Rejoins « Cellier des provisions », puis « Ampoule du sous-sol » et termine au repère « Clé de cuivre ».", "Route chosen. Go to Food cellar, then Basement bulb and finish at Copper key."),
        t("Le coffre soupire.", "The chest sighs."),
        point(490, 550, "Cellier des provisions", "Food cellar"),
        point(820, 550, "Ampoule du sous-sol", "Basement bulb"),
        point(700, 790, "Clé de cuivre", "Copper key")),
      route("candles", t("Compter les bougies", "Count the candles"),
        t("Itinéraire retenu. Rejoins « Conduit des soupirs », puis « Escalier de la cave » et termine au repère « Bougies du seuil ».", "Route chosen. Go to Whisper duct, then Cellar stairs and finish at Doorway candles."),
        t("Isaac relance.", "Isaac rolls again."),
        point(1120, 550, "Conduit des soupirs", "Whisper duct"),
        point(1510, 305, "Escalier de la cave", "Cellar stairs"),
        point(1420, 790, "Bougies du seuil", "Doorway candles"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Dé humide » doit arriver à destination.", "The damp die must reach its destination.")]
  });
}
