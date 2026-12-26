export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-from", universe: "From", lead: "commission", recall: [3, 1],
    heroId: "boyd_from", name: "Boyd Stevens",
    itemId: "from_talisman", item: { name: t("Talisman de protection", "Protection Talisman") },
    source: "DLC/From/data/expandedUniverses.js#boyd_from",
    sourceRefs: ["DLC/From/data/expandedUniverses.js#boyd_from", "DLC/From/data/expandedUniverses.js#from_talisman", "src/game/mosaicPlaceProfiles.js#From"],
    contentFile: "DLC/From/data/mosaicCharacterMissions.js",
    title: t("Avant la nuit", "Before dusk"),
    premise: t("Des inconnus frappent.", "Strangers knock."),
    request: t("On hésite entre « Fourgon des voyageurs » et « Demeure de la colline ». Retrouve la bonne piste.", "We have two leads, Travellers’ van and Hilltop manor. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Talisman d’entrée ».", "Use the exhibit to pick a lead first. Then head for Entrance talisman."),
    clue: t("Le talisman penche.", "The charm tilts."),
    site: field("secure", point(505, 285, "Verrou gravé", "Carved lock"),
      t("Sécuriser « Verrou gravé » au repère « Talisman d’entrée ».", "Secure the carved lock at Entrance talisman."),
      t("« Verrou gravé » · La voie est sûre. Les deux itinéraires sont praticables.", "Carved lock · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Avant la nuit » ?", "Which lead should you follow for “Before dusk”?"),
    paths: [
      route("van", t("Guider le fourgon", "Guide the van"),
        t("Itinéraire retenu. Rejoins « Jeune pin », puis « Épave devant la maison » et termine au repère « Fourgon des voyageurs ».", "Route chosen. Go to Young pine, then House wreck and finish at Travellers’ van."),
        t("Les voyageurs entrent.", "Travellers enter."),
        point(490, 790, "Jeune pin", "Young pine"),
        point(520, 580, "Épave devant la maison", "House wreck"),
        point(1150, 1030, "Fourgon des voyageurs", "Travellers’ van")),
      route("manor", t("Calfeutrer la maison", "Seal the house"),
        t("Itinéraire retenu. Rejoins « Pin du chemin », puis « Chêne de la sortie » et termine au repère « Demeure de la colline ».", "Route chosen. Go to Trail pine, then Oak by the exit and finish at Hilltop manor."),
        t("Les voix s’éloignent.", "Voices recede."),
        point(1510, 305, "Pin du chemin", "Trail pine"),
        point(1480, 550, "Chêne de la sortie", "Oak by the exit"),
        point(820, 550, "Demeure de la colline", "Hilltop manor"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Talisman d’entrée » doit rester sûr.", "The route past Entrance talisman must stay safe.")]
  });
}
