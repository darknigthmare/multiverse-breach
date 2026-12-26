export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "landing-shadows", universe: "The Collector", lead: "commission", recall: [3, 1],
    heroId: "arkin_collector", name: "Arkin",
    itemId: "collector_sigil", item: { name: t("Masque du Collector", "Collector mask") },
    source: "DLC/TheCollector/data/expandedUniverses.js#arkin_collector",
    sourceRefs: ["DLC/TheCollector/data/expandedUniverses.js#arkin_collector", "src/game/heroes.js#collector_sigil", "src/game/mosaicPlaceProfiles.js#The Collector"],
    contentFile: "DLC/TheCollector/data/mosaicCharacterMissions.js",
    title: t("Le poids du silence", "The weight of silence"),
    premise: t("Un bruit monte de la cave quand la maison est vide.", "Something stirs beneath the empty house."),
    request: t("Stabilise la marche. Je veux entendre d’où vient ce bruit.", "Steady that step. I want to hear where the sound starts."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Escalier du sous-sol ».", "Use the exhibit to pick a lead first. Then head for Basement stairs."),
    clue: t("Une poussière de bois clair recouvre la doublure.", "Pale wood dust coats the lining."),
    site: field("secure", point(820, 550, "Marche disjointe", "Loose step"),
      t("Sécuriser « Marche disjointe » au repère « Escalier du sous-sol ».", "Secure the loose step at Basement stairs."),
      t("La marche ne grince plus. Un déclic reste audible.", "The step is silent now. A click remains.")),
    question: t("Quelle piste suivre pour « Le poids du silence » ?", "Which lead should you follow for “The weight of silence”?"),
    paths: [
      route("chest", t("Examiner le coffret du bas", "Inspect the lower case"),
        t("Itinéraire retenu. Rejoins « Évier de service », puis « Râtelier à outils » et termine au repère « Coffret du palier bas ».", "Route chosen. Go to Utility sink, then Tool rack and finish at Lower landing chest."),
        t("Le loquet battait contre un trousseau de clés.", "The latch was tapping a ring of keys."),
        point(1420, 790, "Évier de service", "Utility sink"),
        point(1150, 1030, "Râtelier à outils", "Tool rack"),
        point(700, 790, "Coffret du palier bas", "Lower landing chest")),
      route("books", t("Suivre le tic-tac vers les livres", "Follow the ticking to the books"),
        t("Itinéraire retenu. Rejoins « Piano du salon », puis « Pendule du palier » et termine au repère « Bibliothèque du vestibule ».", "Route chosen. Go to Parlor piano, then Landing clock and finish at Foyer bookcase."),
        t("Un réveil sonnait derrière le dernier volume.", "An alarm clock was ringing behind the final volume."),
        point(490, 550, "Piano du salon", "Parlor piano"),
        point(1300, 380, "Pendule du palier", "Landing clock"),
        point(1120, 550, "Bibliothèque du vestibule", "Foyer bookcase"))
    ],
    refused: [t("Remonter en courant", "Race up the stairs"),
      t("On ne distinguerait plus les deux bruits.", "We would lose track of the two sounds.")]
  });
}
