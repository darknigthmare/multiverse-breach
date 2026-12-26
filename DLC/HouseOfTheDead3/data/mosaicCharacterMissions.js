export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-house-of-the-dead3", universe: "House of the Dead 3", lead: "exhibit", recall: [1, 2],
    heroId: "lisa_rogan_hotd3", name: "Lisa Rogan",
    itemId: "house_of_the_dead_3_sigil", item: { name: t("SPAS-12 court modifié", "Modified Short SPAS-12") },
    source: "DLC/HouseOfTheDead3/data/expandedUniverses.js#lisa_rogan_hotd3",
    sourceRefs: ["DLC/HouseOfTheDead3/data/expandedUniverses.js#lisa_rogan_hotd3", "DLC/HouseOfTheDead3/data/loreItemOverrides.js#SPAS-12 court modifie", "src/game/mosaicPlaceProfiles.js#House of the Dead 3"],
    contentFile: "DLC/HouseOfTheDead3/data/mosaicCharacterMissions.js",
    title: t("Héritage EFI", "EFI legacy"),
    premise: t("Le nom Rogan réapparaît.", "Rogan’s name returns."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Purge de L3 ».", "Help me understand what is happening near L3 purge."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Purge de L3 ».", "The display case holds a clue. Look for L3 purge as well."),
    clue: t("Une empreinte familiale.", "A familiar print."),
    site: field("scan", point(1420, 550, "Dossier effacé", "Erased file"),
      t("Examiner « Dossier effacé » au repère « Purge de L3 ».", "Inspect the erased file at L3 purge."),
      t("« Dossier effacé » · Le relevé confirme les deux pistes.", "Erased file · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Héritage EFI » ?", "Which lead should you follow for “EFI legacy”?"),
    paths: [
      route("storage", t("Relire les séquences", "Replay the sequences"),
        t("Itinéraire retenu. Rejoins « Réservoirs du hall », puis « Colonnes de traitement » et termine au repère « Stockage des séquences ».", "Route chosen. Go to Lobby tanks, then Processing columns and finish at Sequence storage."),
        t("Lisa reconnaît son père.", "Lisa recognises her father."),
        point(720, 750, "Réservoirs du hall", "Lobby tanks"),
        point(470, 1020, "Colonnes de traitement", "Processing columns"),
        point(410, 545, "Stockage des séquences", "Sequence storage")),
      route("vat", t("Consulter les archives", "Check the archives"),
        t("Itinéraire retenu. Rejoins « Climatisation du hall », puis « Serre EFI » et termine au repère « Génomique ».", "Route chosen. Go to Lobby AC, then EFI greenhouse and finish at Genomics."),
        t("Une piste subsiste.", "One lead remains."),
        point(620, 570, "Climatisation du hall", "Lobby AC"),
        point(990, 335, "Serre EFI", "EFI greenhouse"),
        point(1300, 380, "Génomique", "Genomics"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Dossier effacé ».", "Go back and check “Erased file”.")]
  });
}
