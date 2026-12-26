export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "watch-shift", universe: "Evolution: The Animated Series", lead: "commission", recall: [3, 1],
    heroId: "ira_evo_anim", name: "Ira Kane Animated",
    itemId: "evoa_genus_scanner", item: { name: t("Scanner Genus", "Genus scanner") },
    source: "DLC/EvolutionTheAnimatedSeries/data/expandedUniverses.js#ira_evo_anim",
    sourceRefs: ["DLC/EvolutionTheAnimatedSeries/data/expandedUniverses.js#ira_evo_anim", "DLC/EvolutionTheAnimatedSeries/data/expandedUniverses.js#evoa_genus_scanner", "src/game/mosaicPlaceProfiles.js#Evolution: The Animated Series"],
    contentFile: "DLC/EvolutionTheAnimatedSeries/data/mosaicCharacterMissions.js",
    title: t("Le quart fantôme", "The phantom shift"),
    premise: t("Le poste annonce un deuxième lever de soleil.", "The watch reports a second sunrise."),
    request: t("Répare l’antenne et retrouve le premier relevé de la journée.", "Fix the antenna and find the first reading of the day."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Mât de surveillance ».", "Use the exhibit to pick a lead first. Then head for Observation mast."),
    clue: t("Le scanner a conservé deux aubes à onze minutes près.", "The scanner lists two dawns eleven minutes apart."),
    site: field("repair", point(1510, 305, "Antenne du guet", "Watch antenna"),
      t("Réparer « Antenne du guet » au repère « Mât de surveillance ».", "Repair the watch antenna at Observation mast."),
      t("Le mât reprend ses rotations régulières.", "The mast is turning steadily again.")),
    question: t("Quelle piste suivre pour « Le quart fantôme » ?", "Which lead should you follow for “The phantom shift”?"),
    paths: [
      route("records", t("Vérifier le registre", "Check the log"),
        t("Itinéraire retenu. Rejoins « Réservoirs du poste », puis « Plateau tournant » et termine au repère « Registre de surveillance ».", "Route chosen. Go to Field cylinders, then Rotary tray and finish at Survey log."),
        t("Une page en double. On garde le premier horaire.", "A duplicate page. We’ll keep the earlier time."),
        point(1480, 790, "Réservoirs du poste", "Field cylinders"),
        point(550, 1000, "Plateau tournant", "Rotary tray"),
        point(1150, 1030, "Registre de surveillance", "Survey log")),
      route("vault", t("Comparer les reflets de la cuve", "Compare tank reflections"),
        t("Itinéraire retenu. Rejoins « Tente de quarantaine », puis « Microscope géant » et termine au repère « Cuve d’observation ».", "Route chosen. Go to Quarantine tent, then Field microscope and finish at Observation tank."),
        t("Le verre renvoie le jour à onze minutes d’écart.", "The glass throws daylight back eleven minutes later."),
        point(820, 550, "Tente de quarantaine", "Quarantine tent"),
        point(490, 550, "Microscope géant", "Field microscope"),
        point(505, 285, "Cuve d’observation", "Observation tank"))
    ],
    refused: [t("Effacer la première relève", "Delete the first shift"),
      t("Il faut deux relevés pour calculer l’écart.", "We need both readings to measure the gap.")]
  });
}
