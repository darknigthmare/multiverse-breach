export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-yakuza", universe: "Yakuza", lead: "field", recall: [2, 3],
    heroId: "kiryu_yakuza", name: "Kazuma Kiryu",
    itemId: "dragon_mail_gauntlet", item: { name: t("Gantelet du dragon postal", "Postal dragon gauntlet") },
    source: "DLC/Yakuza/data/expandedUniverses.js#kiryu_yakuza",
    sourceRefs: ["DLC/Yakuza/data/expandedUniverses.js#kiryu_yakuza", "DLC/Yakuza/data/expandedUniverses.js#dragon_mail_gauntlet", "src/game/mosaicPlaceProfiles.js#Yakuza"],
    contentFile: "DLC/Yakuza/data/mosaicCharacterMissions.js",
    title: t("Séance de quartier", "Local screening"),
    premise: t("Un billet attend son public.", "A ticket awaits its audience."),
    request: t("Retrouve le destinataire.", "Find the recipient."),
    dialogue: t("Commence par le repère « Guichet des spectacles ». Il faudra comparer ton constat avec la vitrine.", "Start at Box office. Check your findings against the exhibit."),
    clue: t("Un timbre doré.", "A gold stamp."),
    site: field("recover", point(1480, 790, "Billet froissé", "Crumpled ticket"),
      t("Récupérer « Billet froissé » au repère « Guichet des spectacles ».", "Collect the crumpled ticket at Box office."),
      t("Le billet nomme un chanteur.", "The ticket names a singer."), "probe"),
    question: t("Quelle piste suivre pour « Séance de quartier » ?", "Which lead should you follow for “Local screening”?"),
    paths: [
      route("karaoke", t("Interroger le karaoké", "Ask at karaoke"),
        t("Itinéraire retenu. Rejoins « Échoppe de nouilles », puis « Borne de la voie des taxis » et termine au repère « Salle de karaoké ».", "Route chosen. Go to Noodle shop, then Taxi post and finish at Karaoke lounge."),
        t("Le chanteur remercie Kiryu.", "The singer thanks Kiryu."),
        point(1150, 1030, "Échoppe de nouilles", "Noodle shop"),
        point(550, 1000, "Borne de la voie des taxis", "Taxi post"),
        point(1120, 550, "Salle de karaoké", "Karaoke lounge")),
      route("theatre", t("Réserver un siège", "Reserve a seat"),
        t("Itinéraire retenu. Rejoins « Bar des habitués », puis « Tour des écrans » et termine au repère « Cinéma du parvis ».", "Route chosen. Go to Local bar, then Screen tower and finish at Plaza cinema."),
        t("Un habitué reconnaît sa place.", "A regular recognises his seat."),
        point(1480, 550, "Bar des habitués", "Local bar"),
        point(510, 550, "Tour des écrans", "Screen tower"),
        point(820, 550, "Cinéma du parvis", "Plaza cinema"))
    ],
    refused: [t("Revendre le billet", "Resell it"),
      t("C’est un cadeau.", "It’s a gift.")]
  });
}
