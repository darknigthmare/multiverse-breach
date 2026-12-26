export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-squirrel-with-agun", universe: "Squirrel with a Gun", lead: "field", recall: [2, 3],
    heroId: "squirrel_with_a_gun_squirrel_pistol_build", name: "Squirrel",
    itemId: "squirrel_with_a_gun_golden_acorn", item: { name: t("Gland doré", "Golden Acorn") },
    source: "DLC/SquirrelWithAGun/data/canonRosterWavePartK.js#Squirrel - Pistol Build",
    sourceRefs: ["DLC/SquirrelWithAGun/data/canonRosterWavePartK.js#Squirrel - Pistol Build", "DLC/SquirrelWithAGun/data/canonRosterWavePartK.js#Golden Acorn", "src/game/mosaicPlaceProfiles.js#Squirrel with a Gun"],
    contentFile: "DLC/SquirrelWithAGun/data/mosaicCharacterMissions.js",
    title: t("Gland rival", "Rival acorn"),
    premise: t("Le trésor roule.", "Treasure rolls away."),
    request: t("Vérifie la piste « Cache ouverte » et reviens me raconter ce que tu as vu.", "Check the “Open cache” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Gland du sous-bois ». Il faudra comparer ton constat avec la vitrine.", "Start at Grove acorn. Check your findings against the exhibit."),
    clue: t("Des traces de dents.", "Tooth marks."),
    site: field("secure", point(700, 790, "Cache ouverte", "Open cache"),
      t("Sécuriser « Cache ouverte » au repère « Gland du sous-bois ».", "Secure the open cache at Grove acorn."),
      t("« Cache ouverte » · La voie est sûre. Les deux itinéraires sont praticables.", "Open cache · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Gland rival » ?", "Which lead should you follow for “Rival acorn”?"),
    paths: [
      route("tree", t("Secouer le chêne", "Shake the oak"),
        t("Itinéraire retenu. Rejoins « Cabane des glands », puis « Jardinière des grives » et termine au repère « Chêne du voisin ».", "Route chosen. Go to Acorn treehouse, then Thrush flower box and finish at Neighbour’s oak."),
        t("Trois glands tombent.", "Three acorns fall."),
        point(820, 550, "Cabane des glands", "Acorn treehouse"),
        point(1150, 1030, "Jardinière des grives", "Thrush flower box"),
        point(1300, 380, "Chêne du voisin", "Neighbour’s oak")),
      route("crate", t("Cacher le magot", "Hide the loot"),
        t("Itinéraire retenu. Rejoins « Clôture du potager », puis « Abri des outils » et termine au repère « Réserve des noisettes ».", "Route chosen. Go to Vegetable fence, then Tool shed and finish at Hazelnut reserve."),
        t("Réserve pour l’hiver.", "Winter stores secured."),
        point(490, 550, "Clôture du potager", "Vegetable fence"),
        point(1480, 550, "Abri des outils", "Tool shed"),
        point(1450, 790, "Réserve des noisettes", "Hazelnut reserve"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Gland du sous-bois » doit rester sûr.", "The route past Grove acorn must stay safe.")]
  });
}
