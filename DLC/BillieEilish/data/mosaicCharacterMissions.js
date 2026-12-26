export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-billie-eilish", universe: "Billie Eilish", lead: "field", recall: [2, 3],
    heroId: "billie_avatar", name: "Billie Avatar",
    itemId: "billie_eilish_sigil", item: { name: t("Pendentif Blohsh", "Blohsh Pendant") },
    source: "DLC/BillieEilish/data/expandedUniverses.js#billie_avatar",
    sourceRefs: ["DLC/BillieEilish/data/expandedUniverses.js#billie_avatar", "DLC/BillieEilish/data/loreItemOverrides.js#Pendentif Blohsh", "src/game/mosaicPlaceProfiles.js#Billie Eilish"],
    contentFile: "DLC/BillieEilish/data/mosaicCharacterMissions.js",
    title: t("Ombre jaune", "Yellow shadow"),
    premise: t("Le fond avale le pendentif.", "The backdrop swallows the pendant."),
    request: t("Vérifie la piste « Gélatine froide » et reviens me raconter ce que tu as vu.", "Check the “Cool gel” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Cyclorama du studio jaune ». Il faudra comparer ton constat avec la vitrine.", "Start at Yellow cyclorama. Check your findings against the exhibit."),
    clue: t("La silhouette reste nette.", "The outline stays sharp."),
    site: field("recover", point(820, 550, "Gélatine froide", "Cool gel"),
      t("Récupérer « Gélatine froide » au repère « Cyclorama du studio jaune ».", "Collect the cool gel at Yellow cyclorama."),
      t("« Gélatine froide » · Objet en main. Transporte-le jusqu’au dernier repère.", "Cool gel · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Ombre jaune » ?", "Which lead should you follow for “Yellow shadow”?"),
    paths: [
      route("orange", t("Passer au corail", "Switch to coral"),
        t("Itinéraire retenu. Rejoins « Bobine au sol », puis « Réserve de fonds » et termine au repère « Porte corail ».", "Route chosen. Go to Coiled cable, then Backdrop rack and finish at Coral door."),
        t("La chaîne réapparaît.", "The chain reappears."),
        point(550, 1000, "Bobine au sol", "Coiled cable"),
        point(505, 285, "Réserve de fonds", "Backdrop rack"),
        point(510, 550, "Porte corail", "Coral door")),
      route("green", t("Filmer en vert", "Film in green"),
        t("Itinéraire retenu. Rejoins « Clap de tournage », puis « Malles du sas » et termine au repère « Porte verte ».", "Route chosen. Go to Clapperboard, then Equipment cases and finish at Green door."),
        t("L’ombre se dédouble.", "The shadow splits."),
        point(1150, 1030, "Clap de tournage", "Clapperboard"),
        point(1450, 790, "Malles du sas", "Equipment cases"),
        point(1300, 380, "Porte verte", "Green door"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Gélatine froide » doit arriver à destination.", "The cool gel must reach its destination.")]
  });
}
