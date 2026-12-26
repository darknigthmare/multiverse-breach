export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-wakfu", universe: "Wakfu", lead: "commission", recall: [3, 1],
    heroId: "wakfu_yugo", name: "Yugo",
    itemId: "wakfu_eliatrope_dofus", item: { name: t("Dofus éliatrope", "Eliatrope Dofus") },
    source: "DLC/Wakfu/data/canonRosterWavePartL.js#Yugo",
    sourceRefs: ["DLC/Wakfu/data/canonRosterWavePartL.js#Yugo", "DLC/Wakfu/data/canonRosterWavePartL.js#Eliatrope Dofus", "src/game/mosaicPlaceProfiles.js#Wakfu"],
    contentFile: "DLC/Wakfu/data/mosaicCharacterMissions.js",
    title: t("Courge voyageuse", "Travelling squash"),
    premise: t("La récolte se téléporte.", "The harvest teleports."),
    request: t("On hésite entre « Auberge d’Alibert » et « Verger des poires ». Retrouve la bonne piste.", "We have two leads, Alibert’s inn and Pear orchard. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Carré de courges ».", "Use the exhibit to pick a lead first. Then head for Squash patch."),
    clue: t("Le Dofus pulse.", "The Dofus pulses."),
    site: field("beacon", point(1120, 550, "Jalon de portail", "Portal marker"),
      t("Poser « Jalon de portail » au repère « Carré de courges ».", "Place the portal marker at Squash patch."),
      t("« Jalon de portail » · Le signal est visible depuis les deux chemins.", "Portal marker · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Courge voyageuse » ?", "Which lead should you follow for “Travelling squash”?"),
    paths: [
      route("tureen", t("Viser l’auberge", "Aim at the inn"),
        t("Itinéraire retenu. Rejoins « Massif de tournesols », puis « Four du village » et termine au repère « Auberge d’Alibert ».", "Route chosen. Go to Sunflower bed, then Village oven and finish at Alibert’s inn."),
        t("Alibert prépare le dîner.", "Alibert cooks dinner."),
        point(1420, 790, "Massif de tournesols", "Sunflower bed"),
        point(505, 285, "Four du village", "Village oven"),
        point(765, 325, "Auberge d’Alibert", "Alibert’s inn")),
      route("pear", t("Rejoindre le verger", "Reach the orchard"),
        t("Itinéraire retenu. Rejoins « Rangs de betteraves », puis « Grenier de la ferme » et termine au repère « Verger des poires ».", "Route chosen. Go to Beet rows, then Farm loft and finish at Pear orchard."),
        t("Yugo échange des poires.", "Yugo trades pears."),
        point(1480, 550, "Rangs de betteraves", "Beet rows"),
        point(1510, 305, "Grenier de la ferme", "Farm loft"),
        point(1150, 1030, "Verger des poires", "Pear orchard"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Carré de courges ».", "Witnesses need to see the signal from Squash patch.")]
  });
}
