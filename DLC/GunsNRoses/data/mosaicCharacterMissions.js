export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-guns-nroses", universe: "Guns N Roses", lead: "exhibit", recall: [1, 2],
    heroId: "gnr_frontman", name: "Rose Stage Avatar",
    itemId: "guns_n_roses_sigil", item: { name: t("Haut-de-forme de Slash", "Slash's Top Hat") },
    source: "DLC/GunsNRoses/data/expandedUniverses.js#gnr_frontman",
    sourceRefs: ["DLC/GunsNRoses/data/expandedUniverses.js#gnr_frontman", "DLC/GunsNRoses/data/loreItemOverrides.js#Haut-de-forme de Slash", "src/game/mosaicPlaceProfiles.js#Guns N Roses"],
    contentFile: "DLC/GunsNRoses/data/mosaicCharacterMissions.js",
    title: t("Illusion haute", "Tall illusion"),
    premise: t("Le chapeau flotte seul.", "The hat floats alone."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Poursuite centrale ».", "Help me understand what is happening near Center spotlight."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Poursuite centrale ».", "The display case holds a clue. Look for Center spotlight as well."),
    clue: t("Une ombre manque.", "A shadow is missing."),
    site: field("recover", point(550, 1000, "Spot mobile", "Moving spotlight"),
      t("Récupérer « Spot mobile » au repère « Poursuite centrale ».", "Collect the moving spotlight at Center spotlight."),
      t("« Spot mobile » · Objet en main. Transporte-le jusqu’au dernier repère.", "Moving spotlight · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Illusion haute » ?", "Which lead should you follow for “Tall illusion”?"),
    paths: [
      route("seatsB", t("Éclairer les gradins", "Light the stands"),
        t("Itinéraire retenu. Rejoins « Rampe orientale », puis « Gradins du virage est » et termine au repère « Gradins des illusions ».", "Route chosen. Go to East lighting rig, then East bend seats and finish at Stands of illusions."),
        t("Le public porte le chapeau.", "Fans wear the hat."),
        point(1480, 550, "Rampe orientale", "East lighting rig"),
        point(1120, 550, "Gradins du virage est", "East bend seats"),
        point(820, 550, "Gradins des illusions", "Stands of illusions")),
      route("glass", t("Changer de cadre", "Reframe the shot"),
        t("Itinéraire retenu. Rejoins « Gradins du virage ouest », puis « Rampe du virage » et termine au repère « Régie des gradins ».", "Route chosen. Go to West bend seats, then West lighting rig and finish at Glass control booth."),
        t("Le guitariste apparaît.", "The guitarist appears."),
        point(610, 570, "Gradins du virage ouest", "West bend seats"),
        point(410, 545, "Rampe du virage", "West lighting rig"),
        point(1150, 1030, "Régie des gradins", "Glass control booth"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Spot mobile » doit arriver à destination.", "The moving spotlight must reach its destination.")]
  });
}
