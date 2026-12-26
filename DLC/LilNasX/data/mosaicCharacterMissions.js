export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-lil-nas-x", universe: "Lil Nas X", lead: "exhibit", recall: [1, 2],
    heroId: "lilnasx_avatar", name: "Montero Avatar",
    itemId: "lil_nas_x_sigil", item: { name: t("Chapeau de cowboy", "Cowboy Hat") },
    source: "DLC/LilNasX/data/expandedUniverses.js#lilnasx_avatar",
    sourceRefs: ["DLC/LilNasX/data/expandedUniverses.js#lilnasx_avatar", "DLC/LilNasX/data/loreItemOverrides.js#Chapeau de cowboy", "src/game/mosaicPlaceProfiles.js#Lil Nas X"],
    contentFile: "DLC/LilNasX/data/mosaicCharacterMissions.js",
    title: t("Cowboy céleste", "Celestial cowboy"),
    premise: t("Le trône hésite.", "The throne hesitates."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Trône de la cour ».", "Help me understand what is happening near Court throne."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Trône de la cour ».", "The display case holds a clue. Look for Court throne as well."),
    clue: t("Le feutre fume.", "Felt smokes."),
    site: field("recover", point(1460, 550, "Éperon brillant", "Bright spur"),
      t("Récupérer « Éperon brillant » au repère « Trône de la cour ».", "Collect the bright spur at Court throne."),
      t("« Éperon brillant » · Objet en main. Transporte-le jusqu’au dernier repère.", "Bright spur · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Cowboy céleste » ?", "Which lead should you follow for “Celestial cowboy”?"),
    paths: [
      route("abyss", t("Éclairer les enfers", "Light the underworld"),
        t("Itinéraire retenu. Rejoins « Autel du feu », puis « Vasque de la rampe » et termine au repère « Arcade des enfers ».", "Route chosen. Go to Altar of fire, then Brazier by the ramp and finish at Arch of the underworld."),
        t("Le chapeau rougit.", "The hat reddens."),
        point(1460, 790, "Autel du feu", "Altar of fire"),
        point(1380, 660, "Vasque de la rampe", "Brazier by the ramp"),
        point(1080, 1040, "Arcade des enfers", "Arch of the underworld")),
      route("sun", t("Traverser le soleil", "Cross the sun"),
        t("Itinéraire retenu. Rejoins « Aile de l’est », puis « Aile de l’ouest » et termine au repère « Arcade du soleil ».", "Route chosen. Go to Eastern wing, then Western wing and finish at Arch of the sun."),
        t("Le trône resplendit.", "The throne shines."),
        point(1100, 550, "Aile de l’est", "Eastern wing"),
        point(620, 570, "Aile de l’ouest", "Western wing"),
        point(820, 550, "Arcade du soleil", "Arch of the sun"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Éperon brillant » doit arriver à destination.", "The bright spur must reach its destination.")]
  });
}
