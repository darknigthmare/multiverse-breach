export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-gears-of-war", universe: "Gears of War", lead: "exhibit", recall: [1, 2],
    heroId: "marcus", name: "Marcus Fenix",
    itemId: "cog_armor", item: { name: t("Plastron CGU", "COG Combat Plate") },
    source: "DLC/GearsOfWar/data/heroes.js#marcus",
    sourceRefs: ["DLC/GearsOfWar/data/heroes.js#marcus", "DLC/GearsOfWar/data/heroes.js#cog_armor", "src/game/mosaicPlaceProfiles.js#Gears of War"],
    contentFile: "DLC/GearsOfWar/data/mosaicCharacterMissions.js",
    title: t("Dernier rempart", "Last defence"),
    premise: t("La galerie menace ruine.", "The gallery buckles."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Travée éventrée ».", "Help me understand what is happening near Gutted bay."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Travée éventrée ».", "The display case holds a clue. Look for Gutted bay as well."),
    clue: t("Le plastron porte un nom.", "A name marks the plate."),
    site: field("recover", point(1300, 380, "Renfort CGU", "COG brace"),
      t("Récupérer « Renfort CGU » au repère « Travée éventrée ».", "Collect the cog brace at Gutted bay."),
      t("« Renfort CGU » · Objet en main. Transporte-le jusqu’au dernier repère.", "COG brace · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Dernier rempart » ?", "Which lead should you follow for “Last defence”?"),
    paths: [
      route("statue", t("Protéger les gravures", "Shield the names"),
        t("Itinéraire retenu. Rejoins « Galerie des délégués », puis « Rotonde civique » et termine au repère « Mémorial du parvis ».", "Route chosen. Go to Delegates’ gallery, then Civic rotunda and finish at Plaza memorial."),
        t("La mémoire demeure.", "Memory endures."),
        point(505, 285, "Galerie des délégués", "Delegates’ gallery"),
        point(820, 550, "Rotonde civique", "Civic rotunda"),
        point(1510, 305, "Mémorial du parvis", "Plaza memorial")),
      route("watch", t("Épauler la garde", "Support the guard"),
        t("Itinéraire retenu. Rejoins « Stèle de la garde », puis « Bibliothèque du forum » et termine au repère « Guérite du rempart ».", "Route chosen. Go to Guard marker, then Forum library and finish at Rampart booth."),
        t("Le passage tient.", "The crossing holds."),
        point(550, 1000, "Stèle de la garde", "Guard marker"),
        point(1450, 790, "Bibliothèque du forum", "Forum library"),
        point(1480, 550, "Guérite du rempart", "Rampart booth"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Renfort CGU » doit arriver à destination.", "The cog brace must reach its destination.")]
  });
}
