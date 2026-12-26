export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-chainsaw-man", universe: "Chainsaw Man", lead: "commission", recall: [3, 1],
    heroId: "denji_chainsaw", name: "Denji",
    itemId: "pochita_pull_cord", item: { name: t("Cordon de Pochita", "Pochita Pull Cord") },
    source: "DLC/ChainsawMan/data/requestedUniverseWave.js#denji_chainsaw",
    sourceRefs: ["DLC/ChainsawMan/data/requestedUniverseWave.js#denji_chainsaw", "DLC/ChainsawMan/data/requestedUniverseWave.js#pochita_pull_cord", "src/game/mosaicPlaceProfiles.js#Chainsaw Man"],
    contentFile: "DLC/ChainsawMan/data/mosaicCharacterMissions.js",
    title: t("Étage huit et demi", "Floor eight and a half"),
    premise: t("L’ascenseur ouvre toujours au huitième.", "The lift always opens on eight."),
    request: t("On hésite entre « Escalier remontant » et « Distributeur de boissons du huitième ». Retrouve la bonne piste.", "We have two leads, Ascending stairs and Eighth-floor drinks machine. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Ascenseur sans fin ».", "Use the exhibit to pick a lead first. Then head for Endless elevator."),
    clue: t("Le cordon sent le café.", "The cord smells of coffee."),
    site: field("recover", point(820, 550, "Voyant d’étage", "Floor light"),
      t("Récupérer « Voyant d’étage » au repère « Ascenseur sans fin ».", "Collect the floor light at Endless elevator."),
      t("« Voyant d’étage » · Objet en main. Transporte-le jusqu’au dernier repère.", "Floor light · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Étage huit et demi » ?", "Which lead should you follow for “Floor eight and a half”?"),
    paths: [
      route("up", t("Compter les marches", "Count the steps"),
        t("Itinéraire retenu. Rejoins « Chambre du palier ouest », puis « Chambre du palier est » et termine au repère « Escalier remontant ».", "Route chosen. Go to West landing room, then East landing room and finish at Ascending stairs."),
        t("La neuvième marche manque.", "Step nine is missing."),
        point(510, 550, "Chambre du palier ouest", "West landing room"),
        point(1100, 550, "Chambre du palier est", "East landing room"),
        point(1510, 305, "Escalier remontant", "Ascending stairs")),
      route("machine", t("Commander une boisson", "Order a drink"),
        t("Itinéraire retenu. Rejoins « Bouquet du palier », puis « Bagages oubliés » et termine au repère « Distributeur de boissons du huitième ».", "Route chosen. Go to Landing flowers, then Lost luggage and finish at Eighth-floor drinks machine."),
        t("Le gobelet tombe au septième.", "The cup falls to seven."),
        point(720, 750, "Bouquet du palier", "Landing flowers"),
        point(1150, 1030, "Bagages oubliés", "Lost luggage"),
        point(1450, 790, "Distributeur de boissons du huitième", "Eighth-floor drinks machine"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Voyant d’étage » doit arriver à destination.", "The floor light must reach its destination.")]
  });
}
