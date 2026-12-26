export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-zak-et-crysta", universe: "Zak et Crysta", lead: "field", recall: [2, 3],
    heroId: "crysta_ferngully", name: "Crysta",
    itemId: "fg_seed", item: { name: t("Graine de forêt", "Rainforest Seed") },
    source: "DLC/ZakEtCrysta/data/expandedUniverses.js#crysta_ferngully",
    sourceRefs: ["DLC/ZakEtCrysta/data/expandedUniverses.js#crysta_ferngully", "DLC/ZakEtCrysta/data/expandedUniverses.js#fg_seed", "src/game/mosaicPlaceProfiles.js#Zak et Crysta"],
    contentFile: "DLC/ZakEtCrysta/data/mosaicCharacterMissions.js",
    title: t("Lueur de sève", "Sap glow"),
    premise: t("La forêt perd sa lumière.", "The forest dims."),
    request: t("Vérifie la piste « Goutte lumineuse » et reviens me raconter ce que tu as vu.", "Check the “Glowing drop” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Orchidée de lumière ». Il faudra comparer ton constat avec la vitrine.", "Start at Light orchid. Check your findings against the exhibit."),
    clue: t("La graine frémit.", "The seed stirs."),
    site: field("recover", point(1300, 380, "Goutte lumineuse", "Glowing drop"),
      t("Récupérer « Goutte lumineuse » au repère « Orchidée de lumière ».", "Collect the glowing drop at Light orchid."),
      t("« Goutte lumineuse » · Objet en main. Transporte-le jusqu’au dernier repère.", "Glowing drop · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Lueur de sève » ?", "Which lead should you follow for “Sap glow”?"),
    paths: [
      route("sprout", t("Nourrir la repousse", "Feed the new growth"),
        t("Itinéraire retenu. Rejoins « Tronc sectionné », puis « Fougère géante » et termine au repère « Repousse de la rive ».", "Route chosen. Go to Cut trunk, then Giant fern and finish at River regrowth."),
        t("La rive reverdit.", "Riverbank turns green."),
        point(1460, 550, "Tronc sectionné", "Cut trunk"),
        point(505, 285, "Fougère géante", "Giant fern"),
        point(490, 580, "Repousse de la rive", "River regrowth")),
      route("tree", t("Éclairer le cœur", "Light the heart"),
        t("Itinéraire retenu. Rejoins « Sous-bois fleuri », puis « Champignons du gué » et termine au repère « Cœur de FernGully ».", "Route chosen. Go to Flowering forest, then Ford mushrooms and finish at Heart of FernGully."),
        t("FernGully rayonne.", "FernGully shines."),
        point(1120, 790, "Sous-bois fleuri", "Flowering forest"),
        point(550, 1000, "Champignons du gué", "Ford mushrooms"),
        point(820, 550, "Cœur de FernGully", "Heart of FernGully"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Goutte lumineuse » doit arriver à destination.", "The glowing drop must reach its destination.")]
  });
}
