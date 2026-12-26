export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-tintin", universe: "Tintin", lead: "field", recall: [2, 3],
    heroId: "tintin_hero", name: "Tintin",
    itemId: "tintin_unicorn_scroll", item: { name: t("Parchemin de la Licorne", "Unicorn parchment") },
    source: "DLC/Tintin/data/expandedUniverses.js#tintin_hero",
    sourceRefs: ["DLC/Tintin/data/expandedUniverses.js#tintin_hero", "DLC/Tintin/data/expandedUniverses.js#Parchemin de la Licorne", "src/game/mosaicPlaceProfiles.js#Tintin"],
    contentFile: "DLC/Tintin/data/mosaicCharacterMissions.js",
    title: t("Le filigrane", "The watermark"),
    premise: t("Un navire apparaît dans l’eau.", "A ship appears in water."),
    request: t("Déchiffre sa devise.", "Read its motto."),
    dialogue: t("Commence par le repère « Fontaine en pierre blonde ». Il faudra comparer ton constat avec la vitrine.", "Start at Stone fountain. Check your findings against the exhibit."),
    clue: t("Une ancre en filigrane.", "A watermark anchor."),
    site: field("recover", point(1120, 790, "Feuillet translucide", "Translucent sheet"),
      t("Récupérer « Feuillet translucide » au repère « Fontaine en pierre blonde ».", "Collect the translucent sheet at Stone fountain."),
      t("Une devise incomplète.", "An incomplete motto."), "probe"),
    question: t("Quelle piste suivre pour « Le filigrane » ?", "Which lead should you follow for “The watermark”?"),
    paths: [
      route("greenhouse", t("Lire au soleil", "Read in sunlight"),
        t("Itinéraire retenu. Rejoins « Roseraie », puis « Boulingrin oriental » et termine au repère « Orangerie ».", "Route chosen. Go to Rose garden, then East lawn and finish at Orangery."),
        t("Le verre révèle trois lettres.", "Glass reveals three letters."),
        point(1300, 380, "Roseraie", "Rose garden"),
        point(1420, 790, "Boulingrin oriental", "East lawn"),
        point(1510, 305, "Orangerie", "Orangery")),
      route("hall", t("Comparer les portraits", "Check portraits"),
        t("Itinéraire retenu. Rejoins « Remise aux voitures », puis « Parterre d’entrée » et termine au repère « Corps de logis de Moulinsart ».", "Route chosen. Go to Coach house, then Front garden and finish at Main wing of Marlinspike Hall."),
        t("Un ancêtre porte la devise.", "An ancestor wears the motto."),
        point(550, 1000, "Remise aux voitures", "Coach house"),
        point(505, 285, "Parterre d’entrée", "Front garden"),
        point(765, 325, "Corps de logis de Moulinsart", "Main wing of Marlinspike Hall"))
    ],
    refused: [t("Frotter le papier", "Rub the paper"),
      t("L’encre baverait.", "Ink would run.")]
  });
}
