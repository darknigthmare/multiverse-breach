export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-blackpink", universe: "Blackpink", lead: "field", recall: [2, 3],
    heroId: "blackpink_avatar", name: "Blackpink Unit",
    itemId: "blackpink_sigil", item: { name: t("Lightstick marteau rose", "Pink Hammer Lightstick") },
    source: "DLC/Blackpink/data/expandedUniverses.js#blackpink_avatar",
    sourceRefs: ["DLC/Blackpink/data/expandedUniverses.js#blackpink_avatar", "DLC/Blackpink/data/loreItemOverrides.js#Lightstick marteau rose", "src/game/mosaicPlaceProfiles.js#Blackpink"],
    contentFile: "DLC/Blackpink/data/mosaicCharacterMissions.js",
    title: t("Marteau de lune", "Moon hammer"),
    premise: t("Le carillon a perdu sa couleur.", "The chime lost its colour."),
    request: t("Vérifie la piste « Luciole rose » et reviens me raconter ce que tu as vu.", "Check the “Pink firefly” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Carillon de bronze ». Il faudra comparer ton constat avec la vitrine.", "Start at Bronze chimes. Check your findings against the exhibit."),
    clue: t("Le marteau répond au bronze.", "The hammer answers bronze."),
    site: field("recover", point(1300, 380, "Luciole rose", "Pink firefly"),
      t("Récupérer « Luciole rose » au repère « Carillon de bronze ».", "Collect the pink firefly at Bronze chimes."),
      t("« Luciole rose » · Objet en main. Transporte-le jusqu’au dernier repère.", "Pink firefly · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Marteau de lune » ?", "Which lead should you follow for “Moon hammer”?"),
    paths: [
      route("moon", t("Éclairer la lune", "Light the moon"),
        t("Itinéraire retenu. Rejoins « Pupitre du losange », puis « Scène du geomungo » et termine au repère « Porte de lune ».", "Route chosen. Go to Diamond stand, then Geomungo stage and finish at Moon gate."),
        t("Un croissant rose se dessine.", "A pink crescent forms."),
        point(1110, 790, "Pupitre du losange", "Diamond stand"),
        point(990, 335, "Scène du geomungo", "Geomungo stage"),
        point(1510, 305, "Porte de lune", "Moon gate")),
      route("round", t("Réunir le cercle", "Gather the circle"),
        t("Itinéraire retenu. Rejoins « Jarres de la terrasse », puis « Pavillon des gongs » et termine au repère « Pupitre du cercle ».", "Route chosen. Go to Terrace vases, then Gong pavilion and finish at Circle stand."),
        t("Les lumières battent ensemble.", "Lights pulse together."),
        point(765, 325, "Jarres de la terrasse", "Terrace vases"),
        point(505, 285, "Pavillon des gongs", "Gong pavilion"),
        point(550, 1000, "Pupitre du cercle", "Circle stand"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Luciole rose » doit arriver à destination.", "The pink firefly must reach its destination.")]
  });
}
