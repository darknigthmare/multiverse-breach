export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-mashle", universe: "Mashle", lead: "field", recall: [2, 3],
    heroId: "mash_burnedead", name: "Mash Burnedead",
    itemId: "mash_cream_puff", item: { name: t("Chou à la crème de Mash", "Mash Cream Puff") },
    source: "DLC/Mashle/data/requestedUniverseWave.js#mash_burnedead",
    sourceRefs: ["DLC/Mashle/data/requestedUniverseWave.js#mash_burnedead", "DLC/Mashle/data/requestedUniverseWave.js#mash_cream_puff", "src/game/mosaicPlaceProfiles.js#Mashle"],
    contentFile: "DLC/Mashle/data/mosaicCharacterMissions.js",
    title: t("Muscles pâtissiers", "Pastry power"),
    premise: t("Les choux lévitent.", "Cream puffs levitate."),
    request: t("Vérifie la piste « Étagère sucrée » et reviens me raconter ce que tu as vu.", "Check the “Sweet shelf” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Étal des choux à la crème ». Il faudra comparer ton constat avec la vitrine.", "Start at Cream puff stand. Check your findings against the exhibit."),
    clue: t("La crème monte.", "Cream rises."),
    site: field("recover", point(1300, 380, "Étagère sucrée", "Sweet shelf"),
      t("Récupérer « Étagère sucrée » au repère « Étal des choux à la crème ».", "Collect the sweet shelf at Cream puff stand."),
      t("« Étagère sucrée » · Objet en main. Transporte-le jusqu’au dernier repère.", "Sweet shelf · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Muscles pâtissiers » ?", "Which lead should you follow for “Pastry power”?"),
    paths: [
      route("steel", t("Lester le comptoir", "Weigh down the counter"),
        t("Itinéraire retenu. Rejoins « Borne de la baguette de verre », puis « Tour de la galerie » et termine au repère « Borne de la baguette d’acier ».", "Route chosen. Go to Glass wand post, then Gallery tower and finish at Steel wand post."),
        t("Mash déjeune enfin.", "Mash eats at last."),
        point(1340, 770, "Borne de la baguette de verre", "Glass wand post"),
        point(1510, 305, "Tour de la galerie", "Gallery tower"),
        point(1120, 790, "Borne de la baguette d’acier", "Steel wand post")),
      route("books", t("Refermer les grimoires", "Close the spellbooks"),
        t("Itinéraire retenu. Rejoins « Hall des élus », puis « Galerie des blasons » et termine au repère « Grimoires en lévitation ».", "Route chosen. Go to Hall of the chosen, then Heraldry gallery and finish at Floating spellbooks."),
        t("Les choux retombent.", "Puffs drop."),
        point(820, 550, "Hall des élus", "Hall of the chosen"),
        point(490, 550, "Galerie des blasons", "Heraldry gallery"),
        point(1100, 550, "Grimoires en lévitation", "Floating spellbooks"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Étagère sucrée » doit arriver à destination.", "The sweet shelf must reach its destination.")]
  });
}
