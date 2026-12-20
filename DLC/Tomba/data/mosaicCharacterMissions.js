// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "spores-return", universe: "Tomba", lead: "exhibit", recall: [3, 1],
    heroId: "charles_tomba", name: "Charles",
    itemId: "tomba_charity_wings", item: { name: t("Ailes de charité", "Charity Wings") },
    source: "DLC/Tomba/data/featuredUniversePacks.js#charles_tomba",
    sourceRefs: ["DLC/Tomba/data/featuredUniversePacks.js#charles_tomba", "DLC/Tomba/data/featuredUniversePacks.js#tomba_charity_wings",
      "src/game/mosaicPlaceProfiles.js#Tomba"],
    contentFile: "DLC/Tomba/data/mosaicCharacterMissions.js",
    title: t("Le courrier des spores", "Spore mail"),
    premise: t("Les spores ont effacé les flèches du courrier sur l’île des champignons.", "Spores erased the mail arrows on the mushroom island."),
    request: t("Retrouve un signe que je puisse lire même en plein nuage.", "Find a sign I can read even in a cloud."),
    dialogue: t("J’ai ramené trois fois la même lettre au même nid.", "I’ve brought the same letter back to the same nest three times."),
    clue: t("Les plumes des Ailes de charité frémissent au son d’une cloche.", "The Charity Wings feathers tremble at the sound of a bell."),
    site: field("beacon", point(820, 550, "Relais du grand chapeau", "Giant cap relay"),
      t("Réveiller le relais du champignon.", "Wake the mushroom relay."),
      t("Une note grave descend par les racines.", "A low note travels down the roots.")),
    question: t("Quel signal suivre pour livrer la lettre ?", "Which signal should guide the letter?"),
    paths: [
      route("bell", t("Faire résonner la cloche du verger.", "Ring the orchard bell."),
        t("Le timbre guide le courrier au pied du bon arbre.", "The chime leads the mail to the right tree."),
        t("Une réponse m’attendait déjà dans le creux du tronc.", "A reply was already waiting inside the trunk."),
        point(505, 285, "Verger", "Orchard"),
        point(510, 760, "Bourgeons", "Buds"),
        point(470, 1020, "Cloche", "Bell")),
      route("root", t("Écouter la racine près des fougères.", "Listen to the root by the ferns."),
        t("La vibration indique un second nid sous les feuilles.", "The vibration reveals a second nest under the leaves."),
        t("Le destinataire dort. J’ai glissé sa lettre sous une plume.", "The recipient is asleep. I slipped the letter under a feather."),
        point(1170, 580, "Grotte", "Cave"),
        point(1480, 790, "Nid", "Nest"),
        point(1150, 1030, "Racine", "Root"))
    ],
    refused: [t("Jeter la lettre au vent.", "Throw the letter into the wind."),
      t("La dernière est revenue dans mon sac.", "The last one landed back in my bag.")]
  });
}
