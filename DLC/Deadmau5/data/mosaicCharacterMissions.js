export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-deadmau5", universe: "Deadmau5", lead: "commission", recall: [3, 1],
    heroId: "deadmau5_avatar", name: "Mau5head Avatar",
    itemId: "deadmau5_sigil", item: { name: t("Mau5head", "Mau5head") },
    source: "DLC/Deadmau5/data/expandedUniverses.js#deadmau5_avatar",
    sourceRefs: ["DLC/Deadmau5/data/expandedUniverses.js#deadmau5_avatar", "DLC/Deadmau5/data/loreItemOverrides.js#Mau5head", "src/game/mosaicPlaceProfiles.js#Deadmau5"],
    contentFile: "DLC/Deadmau5/data/mosaicCharacterMissions.js",
    title: t("Cube muet", "Silent cube"),
    premise: t("Le cube refuse de tourner.", "The cube won’t spin."),
    request: t("On hésite entre « Cube de lumière » et « Prisme de droite ». Retrouve la bonne piste.", "We have two leads, Cube of light and Right prism. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Moteur de rotation ».", "Use the exhibit to pick a lead first. Then head for Rotation motor."),
    clue: t("Une oreille clignote.", "One ear blinks."),
    site: field("recover", point(505, 285, "Pivot moteur", "Motor shaft"),
      t("Récupérer « Pivot moteur » au repère « Moteur de rotation ».", "Collect the motor shaft at Rotation motor."),
      t("« Pivot moteur » · Objet en main. Transporte-le jusqu’au dernier repère.", "Motor shaft · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Cube muet » ?", "Which lead should you follow for “Silent cube”?"),
    paths: [
      route("cube", t("Relancer la rotation", "Restart the rotation"),
        t("Itinéraire retenu. Rejoins « Ailette de gauche », puis « Pack de secours » et termine au repère « Cube de lumière ».", "Route chosen. Go to Left fin, then Backup cells and finish at Cube of light."),
        t("Le cube danse.", "The cube dances."),
        point(765, 325, "Ailette de gauche", "Left fin"),
        point(550, 1000, "Pack de secours", "Backup cells"),
        point(990, 335, "Cube de lumière", "Cube of light")),
      route("riser", t("Réfracter le signal", "Refract the signal"),
        t("Itinéraire retenu. Rejoins « Comparateur optique », puis « Matrice de puissance » et termine au repère « Prisme de droite ».", "Route chosen. Go to Optical comparator, then Cooling array and finish at Right prism."),
        t("Six faisceaux surgissent.", "Six beams emerge."),
        point(1150, 1030, "Comparateur optique", "Optical comparator"),
        point(1480, 550, "Matrice de puissance", "Cooling array"),
        point(1300, 380, "Prisme de droite", "Right prism"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Pivot moteur » doit arriver à destination.", "The motor shaft must reach its destination.")]
  });
}
