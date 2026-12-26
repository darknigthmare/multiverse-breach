export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-ball", universe: "The Ball", lead: "exhibit", recall: [1, 2],
    heroId: "the_ball_unnamed_archaeologist", name: "Unnamed Archaeologist",
    itemId: "the_ball_the_ball", item: { name: t("La sphère", "The Ball") },
    source: "DLC/TheBall/data/canonRosterWavePartK.js#Unnamed Archaeologist",
    sourceRefs: ["DLC/TheBall/data/canonRosterWavePartK.js#Unnamed Archaeologist", "DLC/TheBall/data/canonRosterWavePartK.js#The Ball", "src/game/mosaicPlaceProfiles.js#The Ball"],
    contentFile: "DLC/TheBall/data/mosaicCharacterMissions.js",
    title: t("Roulement antique", "Ancient roll"),
    premise: t("La sphère remonte.", "The sphere rolls uphill."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Volant du passage ».", "Help me understand what is happening near Passage wheel."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Volant du passage ».", "The display case holds a clue. Look for Passage wheel as well."),
    clue: t("Une gorge creusée.", "A carved groove."),
    site: field("recover", point(1480, 550, "Pivot antique", "Ancient pivot"),
      t("Récupérer « Pivot antique » au repère « Volant du passage ».", "Collect the ancient pivot at Passage wheel."),
      t("« Pivot antique » · Objet en main. Transporte-le jusqu’au dernier repère.", "Ancient pivot · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Roulement antique » ?", "Which lead should you follow for “Ancient roll”?"),
    paths: [
      route("sphere", t("Redresser la pente", "Level the slope"),
        t("Itinéraire retenu. Rejoins « Linteau tombé », puis « Stèle de la rivière » et termine au repère « Sphère de la rampe ».", "Route chosen. Go to Fallen lintel, then River stele and finish at Bronze sphere."),
        t("La balle redescend.", "The ball returns."),
        point(505, 285, "Linteau tombé", "Fallen lintel"),
        point(510, 550, "Stèle de la rivière", "River stele"),
        point(820, 550, "Sphère de la rampe", "Bronze sphere")),
      route("head", t("Lever la porte", "Raise the gate"),
        t("Itinéraire retenu. Rejoins « Cuvette de rechange », puis « Degrés gravés » et termine au repère « Porte à degrés ».", "Route chosen. Go to Spare socket, then Carved steps and finish at Stepped gate."),
        t("Les marches s’effacent.", "Steps retract."),
        point(1150, 1030, "Cuvette de rechange", "Spare socket"),
        point(700, 790, "Degrés gravés", "Carved steps"),
        point(1120, 550, "Porte à degrés", "Stepped gate"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Pivot antique » doit arriver à destination.", "The ancient pivot must reach its destination.")]
  });
}
