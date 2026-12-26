export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-bigflo-oli", universe: "Bigflo & Oli", lead: "exhibit", recall: [1, 2],
    heroId: "bigflo_oli_unit", name: "Bigflo & Oli",
    itemId: "bigflo_oli_sigil", item: { name: t("Casquette de Toulouse", "Toulouse Cap") },
    source: "DLC/BigfloOli/data/expandedUniverses.js#bigflo_oli_unit",
    sourceRefs: ["DLC/BigfloOli/data/expandedUniverses.js#bigflo_oli_unit", "DLC/BigfloOli/data/loreItemOverrides.js#Casquette de Toulouse", "src/game/mosaicPlaceProfiles.js#Bigflo & Oli"],
    contentFile: "DLC/BigfloOli/data/mosaicCharacterMissions.js",
    title: t("Voix violettes", "Violet voices"),
    premise: t("Toulouse perd une voix.", "Toulouse loses a voice."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Pupitre des deux voix ».", "Help me understand what is happening near Twin microphones."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Pupitre des deux voix ».", "The display case holds a clue. Look for Twin microphones as well."),
    clue: t("La casquette sent la violette.", "The cap smells of violets."),
    site: field("recover", point(1120, 790, "Capsule vocale", "Voice capsule"),
      t("Récupérer « Capsule vocale » au repère « Pupitre des deux voix ».", "Collect the voice capsule at Twin microphones."),
      t("« Capsule vocale » · Objet en main. Transporte-le jusqu’au dernier repère.", "Voice capsule · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Voix violettes » ?", "Which lead should you follow for “Violet voices”?"),
    paths: [
      route("poster", t("Lire les affiches", "Read the posters"),
        t("Itinéraire retenu. Rejoins « Porche du théâtre », puis « Fontaine de la place » et termine au repère « Colonne à affiches ».", "Route chosen. Go to Theater entrance, then Square fountain and finish at Poster column."),
        t("Un duo est annoncé.", "A duo is billed."),
        point(1300, 380, "Porche du théâtre", "Theater entrance"),
        point(1420, 790, "Fontaine de la place", "Square fountain"),
        point(1480, 550, "Colonne à affiches", "Poster column")),
      route("market", t("Suivre le parfum", "Follow the scent"),
        t("Itinéraire retenu. Rejoins « Platane de la place », puis « Aile de la place » et termine au repère « Marché aux violettes ».", "Route chosen. Go to Plane tree, then Square wing and finish at Violet market."),
        t("Le marché répond en chœur.", "The market answers together."),
        point(505, 285, "Platane de la place", "Plane tree"),
        point(620, 570, "Aile de la place", "Square wing"),
        point(550, 1000, "Marché aux violettes", "Violet market"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Capsule vocale » doit arriver à destination.", "The voice capsule must reach its destination.")]
  });
}
