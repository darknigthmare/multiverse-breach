import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "owl-post", universe: "Harry Potter", lead: "archive", recall: [3, 1],
    heroId: "hermione", name: "Hermione Granger", place: createUniverseHubPlaces(),
    itemId: "invisibility_cloak", item: { name: t("Cape d'Invisibilité", "Invisibility Cloak") },
    source: "DLC/HarryPotter/data/heroes.js#hermione",
    sourceRefs: ["DLC/HarryPotter/data/heroes.js#hermione", "DLC/HarryPotter/data/heroes.js#invisibility_cloak",
      "DLC/HarryPotter/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/HarryPotter/data/mosaicCharacterMissions.js",
    title: t("Le perchoir vide", "The empty perch"),
    premise: t("Une lettre de Poudlard flotte à hauteur de bec.", "A Hogwarts letter floats at beak height."),
    request: t("Quelque chose hulule sous ce pli.", "Something hoots beneath this letter."),
    dialogue: t("Les serres dépassent du tissu.", "Talons poke out under the cloth."),
    clue: t("Le bord de la cape se voit de dessous.", "The cloak hem shows from below."),
    site: field("scan", point(410, 545, "Perchoir", "Perch"),
      t("Observer les plumes.", "Watch the feathers."),
      t("Une plume entraîne un fil invisible.", "A feather trails an invisible thread.")),
    question: t("Comment guider le hibou ?", "How can we guide the owl?"),
    paths: [
      route("meal", t("Présenter des biscuits.", "Offer owl treats."),
        t("Le tissu glisse au premier coup de bec.", "The cloth slips at the first peck."),
        t("Voilà enfin notre facteur.", "There’s our postman at last."),
        point(515, 775, "Panier", "Basket"),
        point(980, 790, "Cloche", "Bell"),
        point(1240, 825, "Mangeoire", "Feeder")),
      route("flight", t("Ouvrir la volière.", "Open the owlery."),
        t("Le vent soulève la cape.", "Wind lifts the cloak."),
        t("Je recoudrai ce fil moi-même.", "I’ll stitch that thread myself."),
        point(505, 285, "Tribune", "Stand"),
        point(1120, 550, "Loquet", "Latch"),
        point(1300, 380, "Volière", "Owlery"))
    ],
    refused: [t("Renvoyer le courrier.", "Return the mail."),
      t("Il est encore attaché.", "It’s still tied on.")]
  });
}
