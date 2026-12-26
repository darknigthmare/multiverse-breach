export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-mummy", universe: "The Mummy", lead: "field", recall: [2, 3],
    heroId: "rick_oconnell_mummy", name: "Rick O Connell",
    itemId: "the_mummy_amun_ra", item: { name: t("Livre d’Amon-Ra", "Book of Amun-Ra") },
    source: "DLC/TheMummy/data/expandedUniverses.js#rick_oconnell_mummy",
    sourceRefs: ["DLC/TheMummy/data/expandedUniverses.js#rick_oconnell_mummy", "DLC/TheMummy/data/expandedUniverses.js#Livre d Amon-Ra", "src/game/mosaicPlaceProfiles.js#The Mummy"],
    contentFile: "DLC/TheMummy/data/mosaicCharacterMissions.js",
    title: t("Midi sous terre", "Noon below"),
    premise: t("Un rayon descend dans le sable.", "A beam sinks into sand."),
    request: t("Lis le cartouche.", "Read the cartouche."),
    dialogue: t("Commence par le repère « Stèle de chantier ». Il faudra comparer ton constat avec la vitrine.", "Start at Dig stele. Check your findings against the exhibit."),
    clue: t("De l’or entre les pages.", "Gold between pages."),
    site: field("recover", point(990, 335, "Disque solaire", "Sun disc"),
      t("Récupérer « Disque solaire » au repère « Stèle de chantier ».", "Collect the sun disc at Dig stele."),
      t("Un nom brille à midi.", "A name shines at noon."), "reflector"),
    question: t("Quelle piste suivre pour « Midi sous terre » ?", "Which lead should you follow for “Noon below”?"),
    paths: [
      route("camp", t("Comparer les relevés", "Compare notes"),
        t("Itinéraire retenu. Rejoins « Treuil du puits », puis « Malles de l’expédition » et termine au repère « Tente des archéologues ».", "Route chosen. Go to Well winch, then Expedition trunks and finish at Archaeology tent."),
        t("La tombe a changé de nom.", "The tomb changed names."),
        point(765, 325, "Treuil du puits", "Well winch"),
        point(550, 1000, "Malles de l’expédition", "Expedition trunks"),
        point(490, 550, "Tente des archéologues", "Archaeology tent")),
      route("obelisk", t("Suivre l’ombre", "Follow the shadow"),
        t("Itinéraire retenu. Rejoins « Entrée des fouilles », puis « Dépôt des céramiques » et termine au repère « Aiguille du désert ».", "Route chosen. Go to Dig site entrance, then Pottery store and finish at Desert needle."),
        t("Un second seuil apparaît.", "A second threshold appears."),
        point(1100, 550, "Entrée des fouilles", "Dig site entrance"),
        point(1150, 1030, "Dépôt des céramiques", "Pottery store"),
        point(1300, 380, "Aiguille du désert", "Desert needle"))
    ],
    refused: [t("Lire à voix haute", "Read aloud"),
      t("Pas deux fois.", "Never twice.")]
  });
}
