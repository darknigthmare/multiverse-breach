export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-ado", universe: "Ado", lead: "commission", recall: [3, 1],
    heroId: "ado_avatar", name: "Ado Avatar",
    itemId: "ado_sigil", item: { name: t("Rose bleue de Chando", "Chando Blue Rose") },
    source: "DLC/Ado/data/expandedUniverses.js#ado_avatar",
    sourceRefs: ["DLC/Ado/data/expandedUniverses.js#ado_avatar", "DLC/Ado/data/loreItemOverrides.js#Rose bleue de Chando", "src/game/mosaicPlaceProfiles.js#Ado"],
    contentFile: "DLC/Ado/data/mosaicCharacterMissions.js",
    title: t("Rose anonyme", "Nameless rose"),
    premise: t("La rose disparaît à l’écran.", "The rose vanishes onscreen."),
    request: t("On hésite entre « Tour des archives » et « Bureau après minuit ». Retrouve la bonne piste.", "We have two leads, Archive tower and Desk after midnight. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Baie graphique ».", "Use the exhibit to pick a lead first. Then head for Graphic window."),
    clue: t("Le négatif garde sa couleur.", "The negative keeps its hue."),
    site: field("recover", point(820, 550, "Filtre bleu", "Blue filter"),
      t("Récupérer « Filtre bleu » au repère « Baie graphique ».", "Collect the blue filter at Graphic window."),
      t("« Filtre bleu » · Objet en main. Transporte-le jusqu’au dernier repère.", "Blue filter · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Rose anonyme » ?", "Which lead should you follow for “Nameless rose”?"),
    paths: [
      route("west", t("Restaurer le calque", "Restore the layer"),
        t("Itinéraire retenu. Rejoins « Distributeur de café », puis « Escalier de secours » et termine au repère « Tour des archives ».", "Route chosen. Go to Coffee machine, then Fire escape and finish at Archive tower."),
        t("Les pétales reviennent.", "Petals return."),
        point(550, 1000, "Distributeur de café", "Coffee machine"),
        point(410, 545, "Escalier de secours", "Fire escape"),
        point(505, 285, "Tour des archives", "Archive tower")),
      route("desk", t("Projeter une ombre", "Cast a shadow"),
        t("Itinéraire retenu. Rejoins « Tour du dernier bureau », puis « Répartiteur du métro » et termine au repère « Bureau après minuit ».", "Route chosen. Go to Tower of the last lit office, then Subway patch panel and finish at Desk after midnight."),
        t("La silhouette fleurit.", "The silhouette blooms."),
        point(1120, 550, "Tour du dernier bureau", "Tower of the last lit office"),
        point(1420, 790, "Répartiteur du métro", "Subway patch panel"),
        point(1150, 1030, "Bureau après minuit", "Desk after midnight"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Filtre bleu » doit arriver à destination.", "The blue filter must reach its destination.")]
  });
}
