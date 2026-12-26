export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-dark-knight", universe: "The Dark Knight", lead: "commission", recall: [3, 1],
    heroId: "batman_tdk", name: "Batman",
    itemId: "dark_knight_grapple", item: { name: t("Grappin pneumatique", "Pneumatic grapple") },
    source: "DLC/TheDarkKnight/data/expandedUniverses.js#batman_tdk",
    sourceRefs: ["DLC/TheDarkKnight/data/expandedUniverses.js#batman_tdk", "DLC/TheDarkKnight/data/expandedUniverses.js#Grappin pneumatique", "src/game/mosaicPlaceProfiles.js#The Dark Knight"],
    contentFile: "DLC/TheDarkKnight/data/mosaicCharacterMissions.js",
    title: t("Sous la corniche", "Under the ledge"),
    premise: t("Une nacelle se décroche.", "A gondola breaks loose."),
    request: t("Retiens les laveurs de vitres.", "Catch the window cleaners."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Parapet d’entrée ».", "Use the exhibit to pick a lead first. Then head for Entry parapet."),
    clue: t("Un crochet tordu.", "A bent hook."),
    site: field("recover", point(550, 1000, "Ancrage mobile", "Portable anchor"),
      t("Récupérer « Ancrage mobile » au repère « Parapet d’entrée ».", "Collect the portable anchor at Entry parapet."),
      t("Le câble file vers le pont.", "The cable runs to the bridge."), "brace"),
    question: t("Quelle piste suivre pour « Sous la corniche » ?", "Which lead should you follow for “Under the ledge”?"),
    paths: [
      route("watch", t("Hisser la nacelle", "Hoist the gondola"),
        t("Itinéraire retenu. Rejoins « Cabine des terrasses », puis « Belvédère de l’est » et termine au repère « Tour de guet ».", "Route chosen. Go to Roof booth, then East lookout and finish at Watchtower."),
        t("Les ouvriers gagnent la tour.", "Workers reach the tower."),
        point(1300, 380, "Cabine des terrasses", "Roof booth"),
        point(1480, 550, "Belvédère de l’est", "East lookout"),
        point(1120, 550, "Tour de guet", "Watchtower")),
      route("bridge", t("Tendre une ligne", "Stretch a line"),
        t("Itinéraire retenu. Rejoins « Couronnement ouest », puis « Flèche du centre-ville » et termine au repère « Parapet du pont ».", "Route chosen. Go to West crown, then Downtown spire and finish at Bridge parapet."),
        t("Les deux hommes rejoignent le pont.", "Both men reach the bridge."),
        point(505, 285, "Couronnement ouest", "West crown"),
        point(820, 550, "Flèche du centre-ville", "Downtown spire"),
        point(1150, 1030, "Parapet du pont", "Bridge parapet"))
    ],
    refused: [t("Couper la ligne", "Cut the line"),
      t("La chute serait libre.", "A free fall.")]
  });
}
