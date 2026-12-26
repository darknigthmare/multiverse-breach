export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-squid-game", universe: "Squid Game", lead: "commission", recall: [3, 1],
    heroId: "gi_hun_squid", name: "Seong Gi-hun",
    itemId: "squid_game_sigil", item: { name: t("Boîte de dalgona", "Dalgona tin") },
    source: "DLC/SquidGame/data/expandedUniverses.js#gi_hun_squid",
    sourceRefs: ["DLC/SquidGame/data/expandedUniverses.js#gi_hun_squid", "DLC/SquidGame/data/loreItemOverrides.js#Boite de dalgona", "src/game/mosaicPlaceProfiles.js#Squid Game"],
    contentFile: "DLC/SquidGame/data/mosaicCharacterMissions.js",
    title: t("Une respiration", "One breath"),
    premise: t("Le chant s’arrête trop tôt.", "The chant stops early."),
    request: t("Donne un repère aux autres.", "Give the others a cue."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Haut-parleur ».", "Use the exhibit to pick a lead first. Then head for Loudspeaker."),
    clue: t("Une fissure coupe le sucre.", "A crack splits the sugar."),
    site: field("beacon", point(1080, 1040, "Trait de craie", "Chalk line"),
      t("Poser « Trait de craie » au repère « Haut-parleur ».", "Place the chalk line at Loudspeaker."),
      t("Le silence dure trois pas.", "Silence lasts three steps.")),
    question: t("Quelle piste suivre pour « Une respiration » ?", "Which lead should you follow for “One breath”?"),
    paths: [
      route("lights", t("Compter les départs", "Count the starts"),
        t("Itinéraire retenu. Rejoins « Cabine de surveillance », puis « Arbre de la cour » et termine au repère « Signal de départ ».", "Route chosen. Go to Watch booth, then Courtyard tree and finish at Start signal."),
        t("La rangée avance ensemble.", "The row advances together."),
        point(505, 285, "Cabine de surveillance", "Watch booth"),
        point(765, 325, "Arbre de la cour", "Courtyard tree"),
        point(990, 335, "Signal de départ", "Start signal")),
      route("school", t("Viser la façade", "Aim for the facade"),
        t("Itinéraire retenu. Rejoins « Maison du préau », puis « Fenêtre de contrôle » et termine au repère « École du fond ».", "Route chosen. Go to House by the covered playground, then Control window and finish at Schoolhouse."),
        t("Les silhouettes restent immobiles.", "The figures hold still."),
        point(1450, 790, "Maison du préau", "House by the covered playground"),
        point(1300, 380, "Fenêtre de contrôle", "Control window"),
        point(1510, 305, "École du fond", "Schoolhouse"))
    ],
    refused: [t("Courir au rouge", "Run on red"),
      t("La poupée regarde.", "The doll is watching.")]
  });
}
