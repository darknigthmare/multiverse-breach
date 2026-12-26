export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-american-dad", universe: "American Dad", lead: "commission", recall: [3, 1],
    heroId: "stan_smith", name: "Stan Smith",
    itemId: "american_dad_sigil", item: { name: t("Étron doré", "Golden Turd") },
    source: "DLC/AmericanDad/data/expandedUniverses.js#stan_smith",
    sourceRefs: ["DLC/AmericanDad/data/expandedUniverses.js#stan_smith", "DLC/AmericanDad/data/loreItemOverrides.js#Etron dore", "src/game/mosaicPlaceProfiles.js#American Dad"],
    contentFile: "DLC/AmericanDad/data/mosaicCharacterMissions.js",
    title: t("Dossier doré", "Golden file"),
    premise: t("La lessive fuit à la CIA.", "Laundry leaks to the CIA."),
    request: t("On hésite entre « Poste de surveillance » et « Deuxième coffre blindé très large ». Retrouve la bonne piste.", "We have two leads, Surveillance station and Second reinforced safe. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Petit lecteur de bandes vertical ».", "Use the exhibit to pick a lead first. Then head for Upright tape deck."),
    clue: t("Une chaussette porte un micro.", "A sock carries a bug."),
    site: field("secure", point(1510, 305, "Bande classée", "Classified tape"),
      t("Sécuriser « Bande classée » au repère « Petit lecteur de bandes vertical ».", "Secure the classified tape at Upright tape deck."),
      t("« Bande classée » · La voie est sûre. Les deux itinéraires sont praticables.", "Classified tape · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Dossier doré » ?", "Which lead should you follow for “Golden file”?"),
    paths: [
      route("screen", t("Visionner la bande", "Review the tape"),
        t("Itinéraire retenu. Rejoins « Machine à laver ivoire de la buanderie », puis « Baie basse à touches jaunes, voyants de relais verts et un défaut rouge au troisième étage » et termine au repère « Poste de surveillance ».", "Route chosen. Go to Ivory washing machine, then Yellow keypad rack and finish at Surveillance station."),
        t("Stan s’espionne lui-même.", "Stan spies on himself."),
        point(1480, 550, "Machine à laver ivoire de la buanderie", "Ivory washing machine"),
        point(765, 325, "Baie basse à touches jaunes, voyants de relais verts et un défaut rouge au troisième étage", "Yellow keypad rack"),
        point(990, 335, "Poste de surveillance", "Surveillance station")),
      route("vault", t("Sceller le coffre", "Seal the safe"),
        t("Itinéraire retenu. Rejoins « Parabole inclinée sur un pied en V, réflecteur turquoise et tête rouge au bout du bras », puis « Extracteur d’air bleu à cinq pales » et termine au repère « Deuxième coffre blindé très large ».", "Route chosen. Go to Tilted turquoise dish, then Blue five-blade fan and finish at Second reinforced safe."),
        t("Le linge devient secret.", "Laundry becomes classified."),
        point(1300, 380, "Parabole inclinée sur un pied en V, réflecteur turquoise et tête rouge au bout du bras", "Tilted turquoise dish"),
        point(700, 790, "Extracteur d’air bleu à cinq pales", "Blue five-blade fan"),
        point(470, 1020, "Deuxième coffre blindé très large", "Second reinforced safe"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Petit lecteur de bandes vertical » doit rester sûr.", "The route past Upright tape deck must stay safe.")]
  });
}
