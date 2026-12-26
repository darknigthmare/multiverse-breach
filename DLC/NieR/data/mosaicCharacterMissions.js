export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-nie-r", universe: "NieR", lead: "field", recall: [2, 3],
    heroId: "yorha_2b", name: "YoRHa No. 2 Type B",
    itemId: "nier_virtuous_contract", item: { name: t("Contrat vertueux", "Virtuous Contract") },
    source: "DLC/NieR/data/wardrobeOriginals.js#yorha_2b",
    sourceRefs: ["DLC/NieR/data/wardrobeOriginals.js#yorha_2b", "DLC/NieR/data/canonRosterWavePartE.js#Contrat vertueux", "src/game/mosaicPlaceProfiles.js#NieR"],
    contentFile: "DLC/NieR/data/mosaicCharacterMissions.js",
    title: t("Souvenir machine", "Machine memory"),
    premise: t("Une machine appelle le camp.", "A machine calls camp."),
    request: t("Vérifie la piste « Mémoire usée » et reviens me raconter ce que tu as vu.", "Check the “Worn memory” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Charrette de récupération ». Il faudra comparer ton constat avec la vitrine.", "Start at Salvage cart. Check your findings against the exhibit."),
    clue: t("Le métal porte une prière.", "Metal bears a prayer."),
    site: field("recover", point(1480, 550, "Mémoire usée", "Worn memory"),
      t("Récupérer « Mémoire usée » au repère « Charrette de récupération ».", "Collect the worn memory at Salvage cart."),
      t("« Mémoire usée » · Objet en main. Transporte-le jusqu’au dernier repère.", "Worn memory · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Souvenir machine » ?", "Which lead should you follow for “Machine memory”?"),
    paths: [
      route("awning", t("Transmettre le message", "Relay the message"),
        t("Itinéraire retenu. Rejoins « Réserve du camp », puis « Massif du terre-plein » et termine au repère « Poste de la Résistance ».", "Route chosen. Go to Camp stores, then Median grove and finish at Resistance outpost."),
        t("La Résistance écoute.", "Resistance listens."),
        point(1300, 380, "Réserve du camp", "Camp stores"),
        point(470, 1020, "Massif du terre-plein", "Median grove"),
        point(820, 550, "Poste de la Résistance", "Resistance outpost")),
      route("shelter", t("Chercher les témoins", "Find witnesses"),
        t("Itinéraire retenu. Rejoins « Brasero de garde », puis « Tour reconquise » et termine au repère « Tente des éclaireurs ».", "Route chosen. Go to Guard brazier, then Reclaimed tower and finish at Scout tent."),
        t("2B retrouve les éclaireurs.", "2B finds scouts."),
        point(1380, 660, "Brasero de garde", "Guard brazier"),
        point(490, 550, "Tour reconquise", "Reclaimed tower"),
        point(1150, 1030, "Tente des éclaireurs", "Scout tent"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Mémoire usée » doit arriver à destination.", "The worn memory must reach its destination.")]
  });
}
