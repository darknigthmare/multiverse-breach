export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-evil-dead2013", universe: "Evil Dead (2013)", lead: "field", recall: [2, 3],
    heroId: "mia_allen_ed2013", name: "Mia Allen",
    itemId: "evil_dead_2013_chainsaw", item: { name: t("Tronçonneuse de la cabane", "Cabin Chainsaw") },
    source: "DLC/EvilDead2013/data/expandedUniverses.js#mia_allen_ed2013",
    sourceRefs: ["DLC/EvilDead2013/data/expandedUniverses.js#mia_allen_ed2013", "DLC/EvilDead2013/data/expandedUniverses.js#Tronconneuse de la cabane", "src/game/mosaicPlaceProfiles.js#Evil Dead (2013)"],
    contentFile: "DLC/EvilDead2013/data/mosaicCharacterMissions.js",
    title: t("Pluie rouge", "Red rain"),
    premise: t("La pluie remonte.", "Rain rises."),
    request: t("Vérifie la piste « Lampe étanche » et reviens me raconter ce que tu as vu.", "Check the “Sealed lamp” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Porche détrempé ». Il faudra comparer ton constat avec la vitrine.", "Start at Rain-soaked porch. Check your findings against the exhibit."),
    clue: t("La chaîne dégoutte.", "The chain drips."),
    site: field("recover", point(990, 335, "Lampe étanche", "Sealed lamp"),
      t("Récupérer « Lampe étanche » au repère « Porche détrempé ».", "Collect the sealed lamp at Rain-soaked porch."),
      t("« Lampe étanche » · Objet en main. Transporte-le jusqu’au dernier repère.", "Sealed lamp · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Pluie rouge » ?", "Which lead should you follow for “Red rain”?"),
    paths: [
      route("well", t("Sonder le puits", "Probe the well"),
        t("Itinéraire retenu. Rejoins « Pins de la berge », puis « Derniers arbres du marais » et termine au repère « Puits de pierre ».", "Route chosen. Go to Riverside pines, then Trees at the marsh edge and finish at Stone well."),
        t("Un reflet sourit.", "A reflection smiles."),
        point(765, 325, "Pins de la berge", "Riverside pines"),
        point(1480, 790, "Derniers arbres du marais", "Trees at the marsh edge"),
        point(1300, 380, "Puits de pierre", "Stone well")),
      route("sticks", t("Fermer le cabanon", "Seal the shed"),
        t("Itinéraire retenu. Rejoins « Bouleaux noyés », puis « Réserve du portail » et termine au repère « Cabanon des rondins ».", "Route chosen. Go to Drowned birches, then Gate stores and finish at Log shed."),
        t("Mia reste au sec.", "Mia stays dry."),
        point(505, 285, "Bouleaux noyés", "Drowned birches"),
        point(410, 545, "Réserve du portail", "Gate stores"),
        point(1150, 1030, "Cabanon des rondins", "Log shed"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Lampe étanche » doit arriver à destination.", "The sealed lamp must reach its destination.")]
  });
}
