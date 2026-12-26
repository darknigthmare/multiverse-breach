// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "paper-voyage", universe: "Richard au pays des livres magiques", lead: "commission", recall: [3, 1],
    heroId: "richard_pagemaster", name: "Richard Tyler",
    itemId: "page_card", item: { name: t("Carte de bibliothèque", "Library card") },
    source: "DLC/RichardAuPaysDesLivresMagiques/data/expandedUniverses.js#richard_pagemaster",
    sourceRefs: ["DLC/RichardAuPaysDesLivresMagiques/data/expandedUniverses.js#richard_pagemaster", "DLC/RichardAuPaysDesLivresMagiques/data/expandedUniverses.js#page_card", "src/game/mosaicPlaceProfiles.js#Richard au pays des livres magiques"],
    contentFile: "DLC/RichardAuPaysDesLivresMagiques/data/mosaicCharacterMissions.js",
    title: t("Le livre sans fin", "The endless book"),
    premise: t("La dernière page s’est échappée du volume.", "The last page slipped out of its book."),
    request: t("Tu choisirais quelle fin si tu pouvais entrer dans le livre ?", "Which ending would you choose if you could step inside the book?"),
    dialogue: t("Choisis d’abord une piste grâce à la vitrine. Tu pourras ensuite partir de « Plume dorée ».", "Use the exhibit to pick a lead first. Then set out from Golden quill."),
    clue: t("Une rose des vents apparaît sur la carte de lecteur.", "A compass rose appears on the library card."),
    site: field("recover", point(550, 1000, "Plume des voyages", "Voyager’s quill"),
      t("Récupérer « Plume des voyages » au repère « Plume dorée ».", "Collect the voyager’s quill at Golden quill."),
      t("Tu emportes « Plume des voyages ». La pièce en vitrine reste sur place.", "You take the voyager’s quill. The exhibit stays in its case."), "lamp"),
    question: t("Quelle piste suivre pour « Le livre sans fin » ?", "Which lead should you follow for “The endless book”?"),
    paths: [
      route("sails", t("Écrire une fin en mer", "Write an ending at sea"),
        t("Le trajet passe par « Globe de lecture » et prend fin au repère « Aile des aventures ».", "The route passes Reading globe and ends at Adventure wing."),
        t("Le navire trouve son port dans la marge.", "The ship finds harbour in the margin."),
        point(1480, 550, "Bouteille à la mer", "Message in a bottle"),
        point(410, 545, "Globe de lecture", "Reading globe"),
        point(820, 550, "Aile des aventures", "Adventure wing")),
      route("wonder", t("Confier la page au merveilleux", "Give the page to the world of wonder"),
        t("Le trajet passe par « Coffre des explorateurs » et prend fin au repère « Rayon des sortilèges ».", "The route passes Explorer’s chest and ends at Enchanted stacks."),
        t("Un nouveau chapitre pousse dans la reliure.", "A fresh chapter grows in the binding."),
        point(1510, 305, "Rayon des atlas", "Reference shelves"),
        point(490, 790, "Coffre des explorateurs", "Explorer’s chest"),
        point(1300, 380, "Rayon des sortilèges", "Enchanted stacks"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Plume des voyages ».", "The case must stay intact. Use the voyager’s quill instead.")]
  });
}
