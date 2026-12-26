export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-tenacious-d", universe: "Tenacious D", lead: "exhibit", recall: [1, 2],
    heroId: "jb_tenacious", name: "JB",
    itemId: "td_pick", item: { name: t("Éclat du Médiator du Destin", "Pick of Destiny Chip") },
    source: "DLC/TenaciousD/data/expandedUniverses.js#jb_tenacious",
    sourceRefs: ["DLC/TenaciousD/data/expandedUniverses.js#jb_tenacious", "DLC/TenaciousD/data/expandedUniverses.js#td_pick", "src/game/mosaicPlaceProfiles.js#Tenacious D"],
    contentFile: "DLC/TenaciousD/data/mosaicCharacterMissions.js",
    title: t("Duel de pierre", "Stone duel"),
    premise: t("Le médiator pétrifie.", "The pick petrifies."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Médiator de pierre ».", "Help me understand what is happening near Stone pick."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Médiator de pierre ».", "The display case holds a clue. Look for Stone pick as well."),
    clue: t("Une corde fume.", "A string smokes."),
    site: field("recover", point(700, 790, "Éclat sacré", "Sacred shard"),
      t("Récupérer « Éclat sacré » au repère « Médiator de pierre ».", "Collect the sacred shard at Stone pick."),
      t("« Éclat sacré » · Objet en main. Transporte-le jusqu’au dernier repère.", "Sacred shard · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Duel de pierre » ?", "Which lead should you follow for “Stone duel”?"),
    paths: [
      route("mic", t("Défier le micro", "Challenge the mic"),
        t("Itinéraire retenu. Rejoins « Baffle de gauche », puis « Batterie du duel » et termine au repère « Micro du duel ».", "Route chosen. Go to Left cabinet, then Duel drums and finish at Duel microphone."),
        t("JB reprend voix.", "JB sings again."),
        point(410, 545, "Baffle de gauche", "Left cabinet"),
        point(1300, 380, "Batterie du duel", "Duel drums"),
        point(820, 550, "Micro du duel", "Duel microphone")),
      route("amp", t("Brancher le rappel", "Plug in for the encore"),
        t("Itinéraire retenu. Rejoins « Platine des répétitions », puis « Portique du rappel » et termine au repère « Ampli du rappel ».", "Route chosen. Go to Rehearsal deck, then Encore truss and finish at Encore amplifier."),
        t("La pierre tonne.", "Stone thunders."),
        point(1150, 1030, "Platine des répétitions", "Rehearsal deck"),
        point(1480, 550, "Portique du rappel", "Encore truss"),
        point(1480, 790, "Ampli du rappel", "Encore amplifier"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Éclat sacré » doit arriver à destination.", "The sacred shard must reach its destination.")]
  });
}
