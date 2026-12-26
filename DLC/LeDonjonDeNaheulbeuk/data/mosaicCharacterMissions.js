export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-le-donjon-de-naheulbeuk", universe: "Le Donjon de Naheulbeuk", lead: "commission", recall: [3, 1],
    heroId: "naheulbeuk_ranger", name: "Le Ranger",
    itemId: "naheulbeuk_amulette_desordre", item: { name: t("Amulette du Désordre", "Amulet of Chaos") },
    source: "DLC/LeDonjonDeNaheulbeuk/data/canonRosterWavePartC.js#Le Ranger",
    sourceRefs: ["DLC/LeDonjonDeNaheulbeuk/data/canonRosterWavePartC.js#Le Ranger", "DLC/LeDonjonDeNaheulbeuk/data/canonRosterWavePartC.js#Amulette du Désordre", "src/game/mosaicPlaceProfiles.js#Le Donjon de Naheulbeuk"],
    contentFile: "DLC/LeDonjonDeNaheulbeuk/data/mosaicCharacterMissions.js",
    title: t("Désordre salé", "Salty chaos"),
    premise: t("Le donjon goûte la soupe.", "The dungeon tastes soup."),
    request: t("On hésite entre « Coffres de sel » et « Porte de Zangdar ». Retrouve la bonne piste.", "We have two leads, Salt chests and Zangdar’s gate. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Réserve des grimoires ».", "Use the exhibit to pick a lead first. Then head for Spellbook vault."),
    clue: t("Du sel sur l’amulette.", "Salt on the amulet."),
    site: field("scan", point(505, 285, "Recette maudite", "Cursed recipe"),
      t("Examiner « Recette maudite » au repère « Réserve des grimoires ».", "Inspect the cursed recipe at Spellbook vault."),
      t("« Recette maudite » · Le relevé confirme les deux pistes.", "Cursed recipe · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Désordre salé » ?", "Which lead should you follow for “Salty chaos”?"),
    paths: [
      route("salt", t("Compter les pincées", "Count the pinches"),
        t("Itinéraire retenu. Rejoins « Conteneurs de l’alchimiste », puis « Reliquaires de l’ossuaire » et termine au repère « Coffres de sel ».", "Route chosen. Go to Alchemist’s crates, then Ossuary shrines and finish at Salt chests."),
        t("Un coffre entier !", "A whole chest!"),
        point(1110, 790, "Conteneurs de l’alchimiste", "Alchemist’s crates"),
        point(410, 545, "Reliquaires de l’ossuaire", "Ossuary shrines"),
        point(700, 790, "Coffres de sel", "Salt chests")),
      route("door", t("Servir Zangdar", "Serve Zangdar"),
        t("Itinéraire retenu. Rejoins « Poste de garde », puis « Laboratoire » et termine au repère « Porte de Zangdar ».", "Route chosen. Go to Guard post, then Laboratory and finish at Zangdar’s gate."),
        t("Il réclame du pain.", "He wants bread."),
        point(1510, 305, "Poste de garde", "Guard post"),
        point(1450, 550, "Laboratoire", "Laboratory"),
        point(820, 550, "Porte de Zangdar", "Zangdar’s gate"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Recette maudite ».", "Go back and check “Cursed recipe”.")]
  });
}
