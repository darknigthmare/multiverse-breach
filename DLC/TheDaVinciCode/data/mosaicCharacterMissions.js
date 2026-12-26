// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "louvre-index", universe: "The Da Vinci Code", lead: "commission", recall: [3, 1],
    heroId: "robert_langdon_dvc", name: "Robert Langdon",
    itemId: "da_vinci_code_cryptex", item: { name: t("Cryptex en bois de rose", "Rosewood cryptex") },
    source: "DLC/TheDaVinciCode/data/expandedUniverses.js#robert_langdon_dvc",
    sourceRefs: ["DLC/TheDaVinciCode/data/expandedUniverses.js#robert_langdon_dvc", "src/game/heroes.js#da_vinci_code_cryptex", "src/game/mosaicPlaceProfiles.js#The Da Vinci Code"],
    contentFile: "DLC/TheDaVinciCode/data/mosaicCharacterMissions.js",
    title: t("La lettre sous le cadre", "The letter under the frame"),
    premise: t("Le cartel d’un tableau comporte une lettre en trop.", "One painting label has a letter too many."),
    request: t("Cherche où la lettre aurait dû se trouver avant la restauration.", "Find out where the letter belonged before the restoration."),
    dialogue: t("Choisis d’abord une piste grâce à la vitrine. Tu pourras ensuite partir de « Rosace de la galerie ».", "Use the exhibit to pick a lead first. Then set out from Gallery rosette."),
    clue: t("La bague du cryptex reproduit la bordure du parquet.", "The cryptex ring repeats the floor border."),
    site: field("recover", point(765, 325, "Rosace de papier", "Paper rosette"),
      t("Récupérer « Rosace de papier » au repère « Rosace de la galerie ».", "Collect the paper rosette at Gallery rosette."),
      t("Tu emportes « Rosace de papier ». La pièce en vitrine reste sur place.", "You take the paper rosette. The exhibit stays in its case."), "reflector"),
    question: t("Quelle piste suivre pour « La lettre sous le cadre » ?", "Which lead should you follow for “The letter under the frame”?"),
    paths: [
      route("hall", t("Lire le cadre de la galerie", "Read the gallery frame"),
        t("Le trajet passe par « Panneau des étoiles » et prend fin au repère « Grande Galerie ».", "The route passes Star panel and ends at Grande Galerie."),
        t("La lettre donne le nom du restaurateur.", "The letter identifies the restorer."),
        point(490, 550, "Pyramide de verre", "Glass pyramid"),
        point(1150, 1030, "Panneau des étoiles", "Star panel"),
        point(820, 550, "Grande Galerie", "Grande Galerie")),
      route("desk", t("Compléter l’inventaire au bureau", "Finish the inventory at the desk"),
        t("Le trajet passe par « Chevalet de la réserve » et prend fin au repère « Table des inventaires ».", "The route passes Painting easel and ends at Registrar’s desk."),
        t("Le tableau retrouve son numéro d’origine.", "The painting regains its original number."),
        point(490, 790, "Lampes de la galerie", "Gallery lamps"),
        point(1380, 660, "Chevalet de la réserve", "Painting easel"),
        point(1450, 790, "Table des inventaires", "Registrar’s desk"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Rosace de papier ».", "The case must stay intact. Use the paper rosette instead.")]
  });
}
