export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-die-antwoord", universe: "Die Antwoord", lead: "commission", recall: [3, 1],
    heroId: "ninja_da", name: "Ninja",
    itemId: "die_antwoord_sigil", item: { name: t("Casquette-masque de Ninja", "Ninja Cap-mask") },
    source: "DLC/DieAntwoord/data/expandedUniverses.js#ninja_da",
    sourceRefs: ["DLC/DieAntwoord/data/expandedUniverses.js#ninja_da", "DLC/DieAntwoord/data/loreItemOverrides.js#Casquette-masque de Ninja", "src/game/mosaicPlaceProfiles.js#Die Antwoord"],
    contentFile: "DLC/DieAntwoord/data/mosaicCharacterMissions.js",
    title: t("Masque aérosol", "Spray mask"),
    premise: t("Le mur repeint les visages.", "The wall repaints faces."),
    request: t("On hésite entre « Platine double » et « Colonnes de basses ». Retrouve la bonne piste.", "We have two leads, Twin decks and Bass stacks. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Bombes de peinture ».", "Use the exhibit to pick a lead first. Then head for Paint cans."),
    clue: t("Un trait tremble.", "One line shakes."),
    site: field("recover", point(1510, 305, "Pochoir argent", "Silver stencil"),
      t("Récupérer « Pochoir argent » au repère « Bombes de peinture ».", "Collect the silver stencil at Paint cans."),
      t("« Pochoir argent » · Objet en main. Transporte-le jusqu’au dernier repère.", "Silver stencil · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Masque aérosol » ?", "Which lead should you follow for “Spray mask”?"),
    paths: [
      route("discs", t("Tourner le motif", "Spin the pattern"),
        t("Itinéraire retenu. Rejoins « Fourgon de service », puis « Grille de soufflage » et termine au repère « Platine double ».", "Route chosen. Go to Service van, then Air vent and finish at Twin decks."),
        t("Le masque se forme.", "A mask forms."),
        point(1300, 380, "Fourgon de service", "Service van"),
        point(550, 1000, "Grille de soufflage", "Air vent"),
        point(1480, 550, "Platine double", "Twin decks")),
      route("twins", t("Projeter les basses", "Project the bassline"),
        t("Itinéraire retenu. Rejoins « Disque sur console », puis « Charpente métallique » et termine au repère « Colonnes de basses ».", "Route chosen. Go to Console record, then Steel frame and finish at Bass stacks."),
        t("La peinture bondit.", "Paint jumps."),
        point(1150, 1030, "Disque sur console", "Console record"),
        point(490, 550, "Charpente métallique", "Steel frame"),
        point(765, 325, "Colonnes de basses", "Bass stacks"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Pochoir argent » doit arriver à destination.", "The silver stencil must reach its destination.")]
  });
}
