// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "sphere-reflection", universe: "Gantz", lead: "commission", recall: [3, 2],
    heroId: "masaru_kato", name: "Masaru Kato",
    itemId: "gantz_suit", item: { name: t("Combinaison renforcée Gantz", "Gantz Reinforcement Suit") },
    source: "DLC/Gantz/data/requestedUniverseWave.js#masaru_kato",
    sourceRefs: ["DLC/Gantz/data/requestedUniverseWave.js#masaru_kato", "DLC/Gantz/data/requestedUniverseWave.js#gantz_suit",
      "src/game/mosaicPlaceProfiles.js#Gantz"],
    contentFile: "DLC/Gantz/data/mosaicCharacterMissions.js",
    title: t("La place vide", "The empty spot"),
    premise: t("Le reflet de la pièce montre une combinaison de trop.", "There’s an extra suit in the room’s reflection."),
    request: t("Assure-toi qu’on ne laisse personne derrière.", "Make sure we haven’t left anyone behind."),
    dialogue: t("Je compte les arrivées en regardant les chaussures. Cette fois les chiffres ne collent pas.", "I count arrivals by the shoes. This time the numbers don’t add up."),
    clue: t("Une couture claire au genou gauche apparaît à droite dans le reflet.", "A pale seam on the left knee appears on the right in the reflection."),
    site: field("recover", point(990, 335, "Capteur du palier", "Landing sensor"),
      t("Détacher le capteur du palier.", "Detach the landing sensor."),
      t("Il garde une image de chaque transfert.", "It holds one image per transfer."), "probe"),
    question: t("Quelle piste suivre pour vérifier le décompte ?", "How will you check the count?"),
    paths: [
      route("glass", t("Recouper les reflets des fenêtres.", "Compare the window reflections."),
        t("Deux vitres renvoient la même couture.", "Two panes reflect the same seam."),
        t("Une seule arrivée. J’enlève le deuxième trait sur ma liste.", "One arrival. I’ll cross the second mark off my list."),
        point(505, 285, "Rideau", "Curtain"),
        point(820, 550, "Sphère", "Sphere"),
        point(1100, 550, "Store", "Blind")),
      route("foyer", t("Refaire le trajet depuis la porte.", "Retrace the walk from the door."),
        t("Chaque paire de chaussures correspond à une image.", "Each pair of shoes matches one image."),
        t("Ta vérification nous donne un point de départ pour le prochain transfert.", "Your check gives us a baseline for the next transfer."),
        point(410, 545, "Entrée", "Entry"),
        point(720, 750, "Canapé", "Sofa"),
        point(1480, 790, "Chaussures", "Shoes"))
    ],
    refused: [t("Compter les silhouettes dans la sphère.", "Count silhouettes in the sphere."),
      t("Elle reflète aussi les vitres.", "It reflects the windows too.")]
  });
}
