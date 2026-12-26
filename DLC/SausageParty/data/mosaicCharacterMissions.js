export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-sausage-party", universe: "Sausage Party", lead: "exhibit", recall: [1, 2],
    heroId: "frank_sausage", name: "Frank",
    itemId: "sp_mustard", item: { name: t("Moutarde sacrée", "Sacred Mustard") },
    source: "DLC/SausageParty/data/expandedUniverses.js#frank_sausage",
    sourceRefs: ["DLC/SausageParty/data/expandedUniverses.js#frank_sausage", "DLC/SausageParty/data/expandedUniverses.js#sp_mustard", "src/game/mosaicPlaceProfiles.js#Sausage Party"],
    contentFile: "DLC/SausageParty/data/mosaicCharacterMissions.js",
    title: t("Pyramide en solde", "Sale pyramid"),
    premise: t("Les haricots dégringolent.", "Beans tumble."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Pyramide de conserves ».", "Help me understand what is happening near Tin pyramid."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Pyramide de conserves ».", "The display case holds a clue. Look for Tin pyramid as well."),
    clue: t("La moutarde colle.", "Mustard sticks."),
    site: field("recover", point(820, 550, "Cale de conserve", "Tin wedge"),
      t("Récupérer « Cale de conserve » au repère « Pyramide de conserves ».", "Collect the tin wedge at Tin pyramid."),
      t("« Cale de conserve » · Objet en main. Transporte-le jusqu’au dernier repère.", "Tin wedge · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Pyramide en solde » ?", "Which lead should you follow for “Sale pyramid”?"),
    paths: [
      route("register", t("Rallier la caisse", "Reach the checkout"),
        t("Itinéraire retenu. Rejoins « Banc à lattes », puis « Vitrine réfrigérée » et termine au repère « Caisse enregistreuse ».", "Route chosen. Go to Slatted bench, then Display fridge and finish at Cash register."),
        t("Frank passe.", "Frank gets through."),
        point(1510, 305, "Banc à lattes", "Slatted bench"),
        point(1300, 380, "Vitrine réfrigérée", "Display fridge"),
        point(1280, 780, "Caisse enregistreuse", "Cash register")),
      route("fruit", t("Détourner la file", "Divert the queue"),
        t("Itinéraire retenu. Rejoins « Palettes de fret », puis « Réverbère de quartier » et termine au repère « Étal de primeurs ».", "Route chosen. Go to Cargo pallets, then Street lantern and finish at Fruit stall."),
        t("Les légumes applaudissent.", "Vegetables cheer."),
        point(510, 550, "Palettes de fret", "Cargo pallets"),
        point(470, 1020, "Réverbère de quartier", "Street lantern"),
        point(1480, 790, "Étal de primeurs", "Fruit stall"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Cale de conserve » doit arriver à destination.", "The tin wedge must reach its destination.")]
  });
}
