export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-alien-covenant", universe: "Alien: Covenant", lead: "field", recall: [2, 3],
    heroId: "daniels_covenant", name: "Daniels",
    itemId: "covenant_spore_filter", item: { name: t("Masque anti-spores", "Spore mask") },
    source: "DLC/AlienCovenant/data/expandedUniverses.js#daniels_covenant",
    sourceRefs: ["DLC/AlienCovenant/data/expandedUniverses.js#daniels_covenant", "DLC/AlienCovenant/data/expandedUniverses.js#covenant_spore_filter", "src/game/mosaicPlaceProfiles.js#Alien: Covenant"],
    contentFile: "DLC/AlienCovenant/data/mosaicCharacterMissions.js",
    title: t("Contre le vent", "Upwind"),
    premise: t("La poussière noire atteint les tombes.", "Black dust reaches the graves."),
    request: t("Trace un couloir respirable.", "Mark a breathable corridor."),
    dialogue: t("Commence par le repère « Tombe de la voie basse ». Il faudra comparer ton constat avec la vitrine.", "Start at Lower road tomb. Check your findings against the exhibit."),
    clue: t("Le filtre est noir sur la droite.", "The filter is black on the right."),
    site: field("beacon", point(410, 545, "Girouette de quarantaine", "Quarantine vane"),
      t("Poser « Girouette de quarantaine » au repère « Tombe de la voie basse ».", "Place the quarantine vane at Lower road tomb."),
      t("Le vent tourne près des stèles.", "Wind curls around the headstones.")),
    question: t("Quelle piste suivre pour « Contre le vent » ?", "Which lead should you follow for “Upwind”?"),
    paths: [
      route("copse", t("Contourner le bosquet", "Skirt the grove"),
        t("Itinéraire retenu. Rejoins « Galerie des pèlerins », puis « Aile des offrandes » et termine au repère « Bosquet du retour ».", "Route chosen. Go to Pilgrims’ gallery, then Offering wing and finish at Grove on the return path."),
        t("Les feuilles retiennent la poussière.", "Leaves trap the dust."),
        point(505, 285, "Galerie des pèlerins", "Pilgrims’ gallery"),
        point(1510, 305, "Aile des offrandes", "Offering wing"),
        point(1480, 790, "Bosquet du retour", "Grove on the return path")),
      route("shrine", t("Passer sous la voûte", "Take the vaulted passage"),
        t("Itinéraire retenu. Rejoins « Gardien du promontoire », puis « Cathédrale de la nécropole » et termine au repère « Chapelle des cendres ».", "Route chosen. Go to Ridge guardian, then Necropolis cathedral and finish at Ash chapel."),
        t("La pierre coupe les rafales.", "Stone blocks the gusts."),
        point(1150, 1030, "Gardien du promontoire", "Ridge guardian"),
        point(820, 550, "Cathédrale de la nécropole", "Necropolis cathedral"),
        point(1120, 550, "Chapelle des cendres", "Ash chapel"))
    ],
    refused: [t("Retirer le masque", "Remove the mask"),
      t("Le nuage revient par vagues.", "The cloud returns in waves.")]
  });
}
