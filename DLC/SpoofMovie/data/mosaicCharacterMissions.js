export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-spoof-movie", universe: "Spoof Movie", lead: "commission", recall: [3, 1],
    heroId: "spoof_survivor", name: "Cendar (Ashtray)",
    itemId: "spoof_movie_sigil", item: { name: t("Télécommande de l’ogive de Loc Dog", "Loc Dog Warhead Remote") },
    source: "DLC/SpoofMovie/data/expandedUniverses.js#spoof_survivor",
    sourceRefs: ["DLC/SpoofMovie/data/expandedUniverses.js#spoof_survivor", "DLC/SpoofMovie/data/loreItemOverrides.js#Telecommande de l ogive de Loc Dog", "src/game/mosaicPlaceProfiles.js#Spoof Movie"],
    contentFile: "DLC/SpoofMovie/data/mosaicCharacterMissions.js",
    title: t("Cortège sur pause", "Parade paused"),
    premise: t("La rue se fige.", "The street freezes."),
    request: t("On hésite entre « Platine des danseurs » et « Coupé du cortège ». Retrouve la bonne piste.", "We have two leads, Dance turntable and Parade coupe. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Sono du quartier ».", "Use the exhibit to pick a lead first. Then head for Block party PA."),
    clue: t("Une touche collante.", "A sticky button."),
    site: field("repair", point(820, 550, "Bouton bloqué", "Stuck button"),
      t("Réparer « Bouton bloqué » au repère « Sono du quartier ».", "Repair the stuck button at Block party PA."),
      t("« Bouton bloqué » · Le mécanisme repart.", "Stuck button · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Cortège sur pause » ?", "Which lead should you follow for “Parade paused”?"),
    paths: [
      route("deck", t("Relancer les danseurs", "Bring the dancers back"),
        t("Itinéraire retenu. Rejoins « Buvette des voisins », puis « Retour de scène » et termine au repère « Platine des danseurs ».", "Route chosen. Go to Neighbourhood bar, then Stage monitor and finish at Dance turntable."),
        t("Le quartier sourit.", "Neighbours smile."),
        point(1150, 1030, "Buvette des voisins", "Neighbourhood bar"),
        point(1450, 790, "Retour de scène", "Stage monitor"),
        point(700, 790, "Platine des danseurs", "Dance turntable")),
      route("car", t("Suivre la voiture", "Follow the car"),
        t("Itinéraire retenu. Rejoins « Brasero de rue », puis « Pavillon du croisement » et termine au repère « Coupé du cortège ».", "Route chosen. Go to Street barbecue, then Corner bungalow and finish at Parade coupe."),
        t("Le cortège repart.", "The parade resumes."),
        point(1300, 380, "Brasero de rue", "Street barbecue"),
        point(1510, 305, "Pavillon du croisement", "Corner bungalow"),
        point(410, 545, "Coupé du cortège", "Parade coupe"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Sono du quartier » reste fragile.", "The mechanism at Block party PA is still fragile.")]
  });
}
