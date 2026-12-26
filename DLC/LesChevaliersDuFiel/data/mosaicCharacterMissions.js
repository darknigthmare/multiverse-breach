export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "town-hall", universe: "Les Chevaliers du Fiel", lead: "commission", recall: [3, 1],
    heroId: "municipal_agent_fiel", name: "Agent Municipal",
    itemId: "fiel_stamp", item: { name: t("Tampon municipal", "Municipal stamp") },
    source: "DLC/LesChevaliersDuFiel/data/expandedUniverses.js#municipal_agent_fiel",
    sourceRefs: ["DLC/LesChevaliersDuFiel/data/expandedUniverses.js#municipal_agent_fiel", "DLC/LesChevaliersDuFiel/data/expandedUniverses.js#fiel_stamp", "src/game/mosaicPlaceProfiles.js#Les Chevaliers du Fiel"],
    contentFile: "DLC/LesChevaliersDuFiel/data/mosaicCharacterMissions.js",
    title: t("Le sens des travaux", "Which way to work"),
    premise: t("Le plan du chantier renvoie les ouvriers au dépôt.", "The work plan sends the crew back to the depot."),
    request: t("Pose la déviation. Ensuite on décide où finit la tournée.", "Put up the detour. Then we’ll decide where the round ends."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Cônes de chantier ».", "Use the exhibit to pick a lead first. Then head for Traffic cones."),
    clue: t("Le tampon porte la date du prochain lundi férié.", "The stamp is dated next Monday, a holiday."),
    site: field("beacon", point(1300, 380, "Panneau de déviation", "Detour sign"),
      t("Poser « Panneau de déviation » au repère « Cônes de chantier ».", "Place the detour sign at Traffic cones."),
      t("La nouvelle flèche évite le rond-point.", "The new arrow bypasses the roundabout.")),
    question: t("Quelle piste suivre pour « Le sens des travaux » ?", "Which lead should you follow for “Which way to work”?"),
    paths: [
      route("barrier", t("Guider le fourgon au barrage", "Guide the van to the barrier"),
        t("Itinéraire retenu. Rejoins « Fourgon de service », puis « Boîte à outils » et termine au repère « Barrage rayé ».", "Route chosen. Go to Service van, then Toolbox and finish at Striped barricade."),
        t("Les cônes sont arrivés avant la pause.", "The cones arrived before the break."),
        point(490, 550, "Fourgon de service", "Service van"),
        point(1510, 305, "Boîte à outils", "Toolbox"),
        point(550, 1000, "Barrage rayé", "Striped barricade")),
      route("desk", t("Faire valider le détour au bureau", "Have the office approve the detour"),
        t("Itinéraire retenu. Rejoins « Balustrade du toit », puis « Armoires à tiroirs » et termine au repère « Bureau de service ».", "Route chosen. Go to Roof railing, then Filing drawers and finish at Service desk."),
        t("Le bureau a retrouvé le bon formulaire.", "The office found the right form."),
        point(1480, 790, "Balustrade du toit", "Roof railing"),
        point(1150, 1030, "Armoires à tiroirs", "Filing drawers"),
        point(820, 550, "Bureau de service", "Service desk"))
    ],
    refused: [t("Tamponner le pare-brise", "Stamp the windscreen"),
      t("Le tampon reste au bureau. La vitre doit rester lisible.", "The stamp stays at the office. We need to see through the glass.")]
  });
}
