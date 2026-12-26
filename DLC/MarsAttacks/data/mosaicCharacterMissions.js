export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-mars-attacks", universe: "Mars Attacks", lead: "commission", recall: [3, 1],
    heroId: "byron_mars", name: "Byron Williams",
    itemId: "mars_attacks_sigil", item: { name: t("Pistolet à rayons martien", "Martian Ray Gun") },
    source: "DLC/MarsAttacks/data/expandedUniverses.js#byron_mars",
    sourceRefs: ["DLC/MarsAttacks/data/expandedUniverses.js#byron_mars", "DLC/MarsAttacks/data/loreItemOverrides.js#Pistolet a rayons martien", "src/game/mosaicPlaceProfiles.js#Mars Attacks"],
    contentFile: "DLC/MarsAttacks/data/mosaicCharacterMissions.js",
    title: t("Diplomatie verte", "Green diplomacy"),
    premise: t("Mars promet la paix.", "Mars promises peace."),
    request: t("On hésite entre « Pavillon du Sénat » et « Kiosque militaire ». Retrouve la bonne piste.", "We have two leads, Senate pavilion and Military kiosk. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Disque échoué ».", "Use the exhibit to pick a lead first. Then head for Stranded disc."),
    clue: t("Le rayon écrit autre chose.", "The beam spells otherwise."),
    site: field("recover", point(1450, 790, "Traducteur optique", "Optical translator"),
      t("Récupérer « Traducteur optique » au repère « Disque échoué ».", "Collect the optical translator at Stranded disc."),
      t("« Traducteur optique » · Objet en main. Transporte-le jusqu’au dernier repère.", "Optical translator · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Diplomatie verte » ?", "Which lead should you follow for “Green diplomacy”?"),
    paths: [
      route("senate", t("Prévenir le Sénat", "Warn the Senate"),
        t("Itinéraire retenu. Rejoins « Rotonde du Capitole », puis « Pavillon de l’aile ouest » et termine au repère « Pavillon du Sénat ».", "Route chosen. Go to Capitol rotunda, then West pavilion and finish at Senate pavilion."),
        t("La séance est levée.", "Session adjourned."),
        point(990, 335, "Rotonde du Capitole", "Capitol rotunda"),
        point(505, 285, "Pavillon de l’aile ouest", "West pavilion"),
        point(1300, 380, "Pavillon du Sénat", "Senate pavilion")),
      route("band", t("Afficher le message", "Show the message"),
        t("Itinéraire retenu. Rejoins « Massif du portillon », puis « Monument du square » et termine au repère « Kiosque militaire ».", "Route chosen. Go to Gate flower bed, then Monument in the square and finish at Military kiosk."),
        t("Byron repère le piège.", "Byron spots the trap."),
        point(490, 580, "Massif du portillon", "Gate flower bed"),
        point(470, 1020, "Monument du square", "Monument in the square"),
        point(1150, 1030, "Kiosque militaire", "Military kiosk"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Traducteur optique » doit arriver à destination.", "The optical translator must reach its destination.")]
  });
}
