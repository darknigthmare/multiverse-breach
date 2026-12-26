export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-daft-punk", universe: "Daft Punk", lead: "exhibit", recall: [1, 2],
    heroId: "thomas_bangalter", name: "Thomas Bangalter",
    itemId: "daft_gold_helmet", item: { name: t("Casque or", "Gold Helmet") },
    source: "DLC/DaftPunk/data/expandedUniverses.js#thomas_bangalter",
    sourceRefs: ["DLC/DaftPunk/data/expandedUniverses.js#thomas_bangalter", "DLC/DaftPunk/data/expandedUniverses.js#daft_gold_helmet", "src/game/mosaicPlaceProfiles.js#Daft Punk"],
    contentFile: "DLC/DaftPunk/data/mosaicCharacterMissions.js",
    title: t("Or déphasé", "Gold drift"),
    premise: t("La pyramide penche.", "The pyramid tilts."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Pyramide de diodes ».", "Help me understand what is happening near LED pyramid."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Pyramide de diodes ».", "The display case holds a clue. Look for LED pyramid as well."),
    clue: t("Le casque reflète deux sommets.", "The helmet reflects twin peaks."),
    site: field("recover", point(990, 335, "Prisme doré", "Gold prism"),
      t("Récupérer « Prisme doré » au repère « Pyramide de diodes ».", "Collect the gold prism at LED pyramid."),
      t("« Prisme doré » · Objet en main. Transporte-le jusqu’au dernier repère.", "Gold prism · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Or déphasé » ?", "Which lead should you follow for “Gold drift”?"),
    paths: [
      route("relay", t("Redresser la phase", "Align the phase"),
        t("Itinéraire retenu. Rejoins « Caisson de retour », puis « Pointe de gauche » et termine au repère « Colonne de phase ».", "Route chosen. Go to Subwoofer, then Left peak and finish at Phase column."),
        t("Le sommet fusionne.", "Peaks merge."),
        point(550, 1000, "Caisson de retour", "Subwoofer"),
        point(610, 570, "Pointe de gauche", "Left peak"),
        point(765, 325, "Colonne de phase", "Phase column")),
      route("switch", t("Inverser les diodes", "Reverse the LEDs"),
        t("Itinéraire retenu. Rejoins « Console à deux platines », puis « Pointe de droite » et termine au repère « Tableau de commande ».", "Route chosen. Go to Twin turntables, then Right peak and finish at Switch panel."),
        t("La lumière descend.", "Light descends."),
        point(1110, 790, "Console à deux platines", "Twin turntables"),
        point(1300, 380, "Pointe de droite", "Right peak"),
        point(1420, 790, "Tableau de commande", "Switch panel"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Prisme doré » doit arriver à destination.", "The gold prism must reach its destination.")]
  });
}
