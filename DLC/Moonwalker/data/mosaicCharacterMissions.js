export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-moonwalker", universe: "Moonwalker", lead: "field", recall: [2, 3],
    heroId: "moonwalker_hero", name: "Moonwalker",
    itemId: "moonwalker_sigil", item: { name: t("Fedora", "Fedora") },
    source: "DLC/Moonwalker/data/expandedUniverses.js#moonwalker_hero",
    sourceRefs: ["DLC/Moonwalker/data/expandedUniverses.js#moonwalker_hero", "DLC/Moonwalker/data/loreItemOverrides.js#Fedora", "src/game/mosaicPlaceProfiles.js#Moonwalker"],
    contentFile: "DLC/Moonwalker/data/mosaicCharacterMissions.js",
    title: t("Jazz à reculons", "Backward jazz"),
    premise: t("La scène recule.", "The stage retreats."),
    request: t("Vérifie la piste « Pédale chromée » et reviens me raconter ce que tu as vu.", "Check the “Chrome pedal” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Grosse caisse ». Il faudra comparer ton constat avec la vitrine.", "Start at Bass drum. Check your findings against the exhibit."),
    clue: t("Le fedora flotte.", "The fedora floats."),
    site: field("recover", point(700, 790, "Pédale chromée", "Chrome pedal"),
      t("Récupérer « Pédale chromée » au repère « Grosse caisse ».", "Collect the chrome pedal at Bass drum."),
      t("« Pédale chromée » · Objet en main. Transporte-le jusqu’au dernier repère.", "Chrome pedal · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Jazz à reculons » ?", "Which lead should you follow for “Backward jazz”?"),
    paths: [
      route("stage", t("Glisser sur scène", "Glide onstage"),
        t("Itinéraire retenu. Rejoins « Grande banquette », puis « Table du club » et termine au repère « Petite scène de jazz ».", "Route chosen. Go to Long booth, then Club table and finish at Small jazz stage."),
        t("Les pas se rejoignent.", "Steps align."),
        point(1150, 1030, "Grande banquette", "Long booth"),
        point(1460, 790, "Table du club", "Club table"),
        point(1510, 305, "Petite scène de jazz", "Small jazz stage")),
      route("brass", t("Relancer les cuivres", "Cue the brass"),
        t("Itinéraire retenu. Rejoins « Comptoir clandestin », puis « Chariot à cocktails » et termine au repère « Cuivres du club ».", "Route chosen. Go to Speakeasy bar, then Cocktail cart and finish at Club horns."),
        t("Le club avance.", "The club advances."),
        point(765, 325, "Comptoir clandestin", "Speakeasy bar"),
        point(1380, 660, "Chariot à cocktails", "Cocktail cart"),
        point(1120, 550, "Cuivres du club", "Club horns"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Pédale chromée » doit arriver à destination.", "The chrome pedal must reach its destination.")]
  });
}
