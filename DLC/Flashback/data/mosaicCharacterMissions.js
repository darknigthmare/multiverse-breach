// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "titan-parallax", universe: "Flashback", lead: "field", recall: [3, 1],
    heroId: "conrad_flashback", name: "Conrad B. Hart",
    itemId: "flashback_sigil", item: { name: t("Holocube", "Holocube") },
    source: "DLC/Flashback/data/expandedUniverses.js#conrad_flashback",
    sourceRefs: ["DLC/Flashback/data/expandedUniverses.js#conrad_flashback", "DLC/Flashback/data/loreItemOverrides.js#flashback_sigil",
      "src/game/mosaicPlaceProfiles.js#Flashback"],
    contentFile: "DLC/Flashback/data/mosaicCharacterMissions.js",
    title: t("Le souvenir à rebours", "The backward memory"),
    premise: t("Une borne de Titan rejoue les traces d’un départ dans le mauvais ordre.", "A Titan terminal replays a departure in the wrong order."),
    request: t("Retrouve une preuve que je peux vérifier sur place.", "Find something I can check here."),
    dialogue: t("Je me rappelle la pluie sur les feuilles. Dans la projection, les gouttes remontent.", "I remember rain on the leaves. In the projection the drops rise."),
    clue: t("La dernière image du cube contient une ombre qui pointe vers la source.", "The cube’s last frame shows a shadow pointing toward the spring."),
    site: field("scan", point(820, 550, "Borne de mémoire", "Memory terminal"),
      t("Identifier le début de la boucle.", "Identify the start of the loop."),
      t("La même seconde figure aux deux extrémités.", "The same second appears at both ends.")),
    question: t("Avec quoi dater les images ?", "What can date the frames?"),
    paths: [
      route("leaves", t("Suivre les gouttes sous la canopée.", "Follow the drops beneath the canopy."),
        t("La première goutte tombe avant le démarrage de la borne.", "The first drop falls before the terminal starts."),
        t("Je peux lire les images dans l’ordre sans toucher à l’original.", "I can read the frames in order and leave the original intact."),
        point(765, 325, "Outils", "Tools"),
        point(505, 285, "Canopée", "Canopy"),
        point(410, 545, "Racines", "Roots")),
      route("fan", t("Relever les ombres des ventilateurs.", "Trace the fan shadows."),
        t("Une pale tordue marque le début de chaque rotation.", "One bent blade marks the start of each turn."),
        t("J’ai la durée exacte de la coupure. Je garde ce blanc dans le relevé.", "I know exactly how long the gap lasted. I’ll leave it in the record."),
        point(1100, 550, "Hélice", "Propeller"),
        point(1300, 380, "Balise", "Beacon"),
        point(990, 335, "Ventilateurs", "Fans"))
    ],
    refused: [t("Combler le vide de mémoire au hasard.", "Guess what belongs in the gap."),
      t("Je veux savoir ce qui m’est arrivé.", "I need to know what happened to me.")]
  });
}
