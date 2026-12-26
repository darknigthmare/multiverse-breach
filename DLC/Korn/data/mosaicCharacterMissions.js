export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-korn", universe: "Korn", lead: "field", recall: [2, 3],
    heroId: "korn_avatar", name: "Korn Avatar",
    itemId: "korn_sigil", item: { name: t("Pied de micro biomécanique", "Biomechanical Microphone Stand") },
    source: "DLC/Korn/data/expandedUniverses.js#korn_avatar",
    sourceRefs: ["DLC/Korn/data/expandedUniverses.js#korn_avatar", "DLC/Korn/data/loreItemOverrides.js#Pied de micro biomecanique", "src/game/mosaicPlaceProfiles.js#Korn"],
    contentFile: "DLC/Korn/data/mosaicCharacterMissions.js",
    title: t("Cour silencieuse", "Silent yard"),
    premise: t("La balançoire grince seule.", "The swing squeaks alone."),
    request: t("Vérifie la piste « Attache de chaîne » et reviens me raconter ce que tu as vu.", "Check the “Chain link” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Balançoire vide ». Il faudra comparer ton constat avec la vitrine.", "Start at Empty swing. Check your findings against the exhibit."),
    clue: t("Le pied oscille.", "The stand sways."),
    site: field("recover", point(490, 550, "Attache de chaîne", "Chain link"),
      t("Récupérer « Attache de chaîne » au repère « Balançoire vide ».", "Collect the chain link at Empty swing."),
      t("« Attache de chaîne » · Objet en main. Transporte-le jusqu’au dernier repère.", "Chain link · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Cour silencieuse » ?", "Which lead should you follow for “Silent yard”?"),
    paths: [
      route("trike", t("Bloquer les roues", "Stop the wheels"),
        t("Itinéraire retenu. Rejoins « Toboggan de tôle », puis « Arbre mort de la cour » et termine au repère « Tricycle rouillé ».", "Route chosen. Go to Metal slide, then Dead tree in the yard and finish at Rusty tricycle."),
        t("Le métal se tait.", "Metal quiets."),
        point(1300, 380, "Toboggan de tôle", "Metal slide"),
        point(1480, 550, "Arbre mort de la cour", "Dead tree in the yard"),
        point(1460, 790, "Tricycle rouillé", "Rusty tricycle")),
      route("sandbox", t("Amortir la chute", "Cushion the landing"),
        t("Itinéraire retenu. Rejoins « Bord de la fosse », puis « Panneau de la clôture » et termine au repère « Bac à sable ».", "Route chosen. Go to Edge of the pit, then Fence sign and finish at Sandbox."),
        t("Le sable absorbe l’écho.", "Sand absorbs echoes."),
        point(820, 550, "Bord de la fosse", "Edge of the pit"),
        point(1380, 660, "Panneau de la clôture", "Fence sign"),
        point(1150, 1030, "Bac à sable", "Sandbox"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Attache de chaîne » doit arriver à destination.", "The chain link must reach its destination.")]
  });
}
