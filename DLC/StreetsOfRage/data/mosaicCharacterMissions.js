export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-streets-of-rage", universe: "Streets of Rage", lead: "commission", recall: [3, 1],
    heroId: "axel_sor", name: "Axel Stone",
    itemId: "streets_of_rage_sigil", item: { name: t("Pomme", "Apple") },
    source: "DLC/StreetsOfRage/data/expandedUniverses.js#axel_sor",
    sourceRefs: ["DLC/StreetsOfRage/data/expandedUniverses.js#axel_sor", "DLC/StreetsOfRage/data/loreItemOverrides.js#Pomme", "src/game/mosaicPlaceProfiles.js#Streets of Rage"],
    contentFile: "DLC/StreetsOfRage/data/mosaicCharacterMissions.js",
    title: t("Poing de marée", "Tidal punch"),
    premise: t("La cloche annonce chaque bagarre.", "The bell marks every brawl."),
    request: t("Cherche le guetteur.", "Find the lookout."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Cloche du ponton ».", "Use the exhibit to pick a lead first. Then head for Pier bell."),
    clue: t("Une étiquette de bar.", "A bar sticker."),
    site: field("secure", point(1150, 1030, "Chaîne du ponton", "Pier chain"),
      t("Sécuriser « Chaîne du ponton » au repère « Cloche du ponton ».", "Secure the pier chain at Pier bell."),
      t("Un fil court vers le quai.", "A wire runs to the dock.")),
    question: t("Quelle piste suivre pour « Poing de marée » ?", "Which lead should you follow for “Tidal punch”?"),
    paths: [
      route("saloon", t("Questionner le patron", "Ask the owner"),
        t("Itinéraire retenu. Rejoins « Hors-bord du quai », puis « Comptoir du parking » et termine au repère « Bar du front de mer ».", "Route chosen. Go to Dock speedboat, then Parking booth and finish at Waterfront bar."),
        t("Le patron désigne un client.", "The owner names a customer."),
        point(1460, 790, "Hors-bord du quai", "Dock speedboat"),
        point(1300, 380, "Comptoir du parking", "Parking booth"),
        point(820, 550, "Bar du front de mer", "Waterfront bar")),
      route("boat", t("Suivre le fil", "Follow the wire"),
        t("Itinéraire retenu. Rejoins « Salle de billard », puis « Atelier de la jetée » et termine au repère « Canot à moteur ».", "Route chosen. Go to Pool hall, then Pier workshop and finish at Motorboat."),
        t("Un marin tire la chaîne.", "A sailor pulls the chain."),
        point(1120, 550, "Salle de billard", "Pool hall"),
        point(490, 550, "Atelier de la jetée", "Pier workshop"),
        point(550, 1000, "Canot à moteur", "Motorboat"))
    ],
    refused: [t("Sonner encore", "Ring again"),
      t("La bande reviendrait.", "The gang would return.")]
  });
}
