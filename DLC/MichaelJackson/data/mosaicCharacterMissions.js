export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-michael-jackson", universe: "Michael Jackson", lead: "commission", recall: [3, 1],
    heroId: "mj_performer", name: "King of Pop Avatar",
    itemId: "michael_jackson_sigil", item: { name: t("Fedora noir", "Black Fedora") },
    source: "DLC/MichaelJackson/data/expandedUniverses.js#mj_performer",
    sourceRefs: ["DLC/MichaelJackson/data/expandedUniverses.js#mj_performer", "DLC/MichaelJackson/data/loreItemOverrides.js#Fedora noir", "src/game/mosaicPlaceProfiles.js#Michael Jackson"],
    contentFile: "DLC/MichaelJackson/data/mosaicCharacterMissions.js",
    title: t("Pas de minuit", "Midnight step"),
    premise: t("La rue suit le chapeau.", "Streets follow the hat."),
    request: t("On hésite entre « Marquise du Palace Theater » et « Grille du cimetière ». Retrouve la bonne piste.", "We have two leads, Palace Theater marquee and Cemetery gate. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Réverbère de la ruelle ».", "Use the exhibit to pick a lead first. Then head for Alley streetlight."),
    clue: t("Le ruban scintille.", "The ribbon shines."),
    site: field("recover", point(700, 790, "Ampoule argent", "Silver bulb"),
      t("Récupérer « Ampoule argent » au repère « Réverbère de la ruelle ».", "Collect the silver bulb at Alley streetlight."),
      t("« Ampoule argent » · Objet en main. Transporte-le jusqu’au dernier repère.", "Silver bulb · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Pas de minuit » ?", "Which lead should you follow for “Midnight step”?"),
    paths: [
      route("marquee", t("Allumer le Palace", "Light the Palace"),
        t("Itinéraire retenu. Rejoins « Guichet de cinéma », puis « Stèles du passage » et termine au repère « Marquise du Palace Theater ».", "Route chosen. Go to Ticket booth, then Gravestones by the passage and finish at Palace Theater marquee."),
        t("La foule danse.", "Crowds dance."),
        point(820, 550, "Guichet de cinéma", "Ticket booth"),
        point(1150, 1030, "Stèles du passage", "Gravestones by the passage"),
        point(510, 550, "Marquise du Palace Theater", "Palace Theater marquee")),
      route("iron", t("Souligner la grille", "Outline the gate"),
        t("Itinéraire retenu. Rejoins « Stèles du fond », puis « Ifs du cimetière » et termine au repère « Grille du cimetière ».", "Route chosen. Go to Back row of gravestones, then Cemetery yews and finish at Cemetery gate."),
        t("Les ombres avancent.", "Shadows advance."),
        point(1460, 790, "Stèles du fond", "Back row of gravestones"),
        point(1510, 305, "Ifs du cimetière", "Cemetery yews"),
        point(1120, 550, "Grille du cimetière", "Cemetery gate"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Ampoule argent » doit arriver à destination.", "The silver bulb must reach its destination.")]
  });
}
