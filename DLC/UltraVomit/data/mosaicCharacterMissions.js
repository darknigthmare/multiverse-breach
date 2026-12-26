export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-ultra-vomit", universe: "Ultra Vomit", lead: "commission", recall: [3, 1],
    heroId: "ultravomit_avatar", name: "Ultra Vomit Avatar",
    itemId: "ultravomit_sigil", item: { name: t("Guitare SG Fetus", "Fetus SG Guitar") },
    source: "DLC/UltraVomit/data/expandedUniverses.js#ultravomit_avatar",
    sourceRefs: ["DLC/UltraVomit/data/expandedUniverses.js#ultravomit_avatar", "DLC/UltraVomit/data/loreItemOverrides.js#Guitare SG Fetus", "src/game/mosaicPlaceProfiles.js#Ultra Vomit"],
    contentFile: "DLC/UltraVomit/data/mosaicCharacterMissions.js",
    title: t("Métal forestier", "Forest metal"),
    premise: t("Les champignons saturent.", "Mushrooms overload."),
    request: t("On hésite entre « Batterie de la clairière » et « Champignons de la clairière ». Retrouve la bonne piste.", "We have two leads, Clearing drums and Clearing mushrooms. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Ampli du sous-bois ».", "Use the exhibit to pick a lead first. Then head for Grove amplifier."),
    clue: t("La guitare gronde.", "The guitar growls."),
    site: field("recover", point(550, 1000, "Prise sauvage", "Wild pickup"),
      t("Récupérer « Prise sauvage » au repère « Ampli du sous-bois ».", "Collect the wild pickup at Grove amplifier."),
      t("« Prise sauvage » · Objet en main. Transporte-le jusqu’au dernier repère.", "Wild pickup · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Métal forestier » ?", "Which lead should you follow for “Forest metal”?"),
    paths: [
      route("drumkit", t("Tester la batterie", "Test the drums"),
        t("Itinéraire retenu. Rejoins « Arche de Kammthaar », puis « Baffles de la forêt » et termine au repère « Batterie de la clairière ».", "Route chosen. Go to Kammthaar arch, then Forest speakers and finish at Clearing drums."),
        t("La forêt bondit.", "Forest jumps."),
        point(765, 325, "Arche de Kammthaar", "Kammthaar arch"),
        point(1120, 550, "Baffles de la forêt", "Forest speakers"),
        point(410, 545, "Batterie de la clairière", "Clearing drums")),
      route("mushroom", t("Interroger les spores", "Ask the spores"),
        t("Itinéraire retenu. Rejoins « Chariot des rondins », puis « Fourgon des bois » et termine au repère « Champignons de la clairière ».", "Route chosen. Go to Log trolley, then Woods van and finish at Clearing mushrooms."),
        t("Le champignon applaudit.", "A mushroom applauds."),
        point(1420, 790, "Chariot des rondins", "Log trolley"),
        point(1510, 305, "Fourgon des bois", "Woods van"),
        point(1150, 1030, "Champignons de la clairière", "Clearing mushrooms"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Prise sauvage » doit arriver à destination.", "The wild pickup must reach its destination.")]
  });
}
