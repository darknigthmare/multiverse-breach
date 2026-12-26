export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-slender-man", universe: "Slender Man", lead: "field", recall: [2, 3],
    heroId: "survivor", name: "Slender Survivor",
    itemId: "slender_page", item: { name: t("Page de Carnet Maudite", "Eerie Notebook Page") },
    source: "DLC/SlenderMan/data/heroes.js#survivor",
    sourceRefs: ["DLC/SlenderMan/data/heroes.js#survivor", "DLC/SlenderMan/data/heroes.js#slender_page", "src/game/mosaicPlaceProfiles.js#Slender Man"],
    contentFile: "DLC/SlenderMan/data/mosaicCharacterMissions.js",
    title: t("Page blanche", "Blank page"),
    premise: t("Les arbres s’approchent.", "Trees approach."),
    request: t("Vérifie la piste « Lampe tremblante » et reviens me raconter ce que tu as vu.", "Check the “Flickering lamp” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Réverbère de quartier ». Il faudra comparer ton constat avec la vitrine.", "Start at Street lantern. Check your findings against the exhibit."),
    clue: t("Le papier blanchit.", "Paper fades."),
    site: field("recover", point(470, 1020, "Lampe tremblante", "Flickering lamp"),
      t("Récupérer « Lampe tremblante » au repère « Réverbère de quartier ».", "Collect the flickering lamp at Street lantern."),
      t("« Lampe tremblante » · Objet en main. Transporte-le jusqu’au dernier repère.", "Flickering lamp · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Page blanche » ?", "Which lead should you follow for “Blank page”?"),
    paths: [
      route("pines", t("Balayer les pins", "Scan the pines"),
        t("Itinéraire retenu. Rejoins « Grille de trottoir », puis « Groupe de pins parasols » et termine au repère « Bosquet de pins ».", "Route chosen. Go to Sidewalk grate, then Stone pine group and finish at Pine grove."),
        t("Une silhouette immense.", "A towering shape."),
        point(1280, 780, "Grille de trottoir", "Sidewalk grate"),
        point(1300, 380, "Groupe de pins parasols", "Stone pine group"),
        point(510, 550, "Bosquet de pins", "Pine grove")),
      route("bath", t("Éclairer les bains", "Light the baths"),
        t("Itinéraire retenu. Rejoins « Blocs de grès », puis « Cuve des bains » et termine au repère « Bains abandonnés ».", "Route chosen. Go to Sandstone boulders, then Bathhouse tank and finish at Abandoned baths."),
        t("Un reflet subsiste.", "One reflection remains."),
        point(700, 790, "Blocs de grès", "Sandstone boulders"),
        point(1510, 305, "Cuve des bains", "Bathhouse tank"),
        point(765, 325, "Bains abandonnés", "Abandoned baths"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Lampe tremblante » doit arriver à destination.", "The flickering lamp must reach its destination.")]
  });
}
