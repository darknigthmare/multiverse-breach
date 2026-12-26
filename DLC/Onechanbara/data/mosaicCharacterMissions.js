export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "silent-stairs", universe: "Onechanbara", lead: "field", recall: [2, 3],
    heroId: "aya_onechanbara", name: "Aya",
    itemId: "one_katana", item: { name: t("Katana sanglant", "Bloodstained katana") },
    source: "DLC/Onechanbara/data/expandedUniverses.js#aya_onechanbara",
    sourceRefs: ["DLC/Onechanbara/data/expandedUniverses.js#aya_onechanbara", "DLC/Onechanbara/data/expandedUniverses.js#one_katana", "src/game/mosaicPlaceProfiles.js#Onechanbara"],
    contentFile: "DLC/Onechanbara/data/mosaicCharacterMissions.js",
    title: t("Trois marches de nuit", "Three steps by night"),
    premise: t("Les derniers voyageurs tournent entre deux sorties.", "The last commuters are circling between two exits."),
    request: t("Pose un signe au carrefour. Il nous faut un chemin dégagé.", "Mark the junction. We need a clear path out."),
    dialogue: t("Commence par le repère « Mât des directions ». Il faudra comparer ton constat avec la vitrine.", "Start at Signpost. Check your findings against the exhibit."),
    clue: t("Le reflet du quai dans la lame révèle trois marches.", "The platform reflected in the blade shows three steps."),
    site: field("beacon", point(1300, 380, "Flèche de sortie", "Exit arrow"),
      t("Poser « Flèche de sortie » au repère « Mât des directions ».", "Place the exit arrow at Signpost."),
      t("La flèche est visible des deux côtés du quai.", "The arrow can be seen from both sides of the platform.")),
    question: t("Quelle piste suivre pour « Trois marches de nuit » ?", "Which lead should you follow for “Three steps by night”?"),
    paths: [
      route("subway", t("Ouvrir la sortie de rue", "Clear the street exit"),
        t("Itinéraire retenu. Rejoins « Aubette de rue », puis « Plots de déviation » et termine au repère « Entrée du souterrain ».", "Route chosen. Go to Street booth, then Diversion cones and finish at Underground entrance."),
        t("Le groupe de tête est dehors. Je ferme la marche.", "The first group is outside. I’ll bring up the rear."),
        point(1510, 305, "Aubette de rue", "Street booth"),
        point(490, 550, "Plots de déviation", "Diversion cones"),
        point(990, 335, "Entrée du souterrain", "Underground entrance")),
      route("stairs", t("Baliser les marches du quai", "Mark the platform stairs"),
        t("Itinéraire retenu. Rejoins « Banc à lattes », puis « Réverbère de quartier » et termine au repère « Marches du quai ».", "Route chosen. Go to Slatted bench, then Street lantern and finish at Platform steps."),
        t("Les voyageurs descendent sans se bousculer.", "The commuters are filing down without pushing."),
        point(470, 1020, "Banc à lattes", "Slatted bench"),
        point(1480, 790, "Réverbère de quartier", "Street lantern"),
        point(1150, 1030, "Marches du quai", "Platform steps"))
    ],
    refused: [t("Retourner le panneau", "Turn the sign around"),
      t("Les derniers voyageurs reviendraient sur leurs pas.", "The last commuters would double back.")]
  });
}
