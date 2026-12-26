export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-warhammer40000-space-marine", universe: "Warhammer 40,000: Space Marine", lead: "field", recall: [2, 3],
    heroId: "space_marine_titus", name: "Captain Demetrian Titus",
    itemId: "space_marine_chainsword", item: { name: t("Épée tronçonneuse Astartes", "Astartes Chainsword") },
    source: "DLC/Warhammer40000SpaceMarine/data/canonRosterWavePartE.js#Captain Demetrian Titus",
    sourceRefs: ["DLC/Warhammer40000SpaceMarine/data/canonRosterWavePartE.js#Captain Demetrian Titus", "DLC/Warhammer40000SpaceMarine/data/canonRosterWavePartE.js#Épée tronçonneuse Astartes", "src/game/mosaicPlaceProfiles.js#Warhammer 40,000: Space Marine"],
    contentFile: "DLC/Warhammer40000SpaceMarine/data/mosaicCharacterMissions.js",
    title: t("Encens de forge", "Forge incense"),
    premise: t("Le manufactorum s’assombrit.", "The manufactorum darkens."),
    request: t("Vérifie la piste « Encensoir fendu » et reviens me raconter ce que tu as vu.", "Check the “Cracked censer” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Encensoir mécanique ». Il faudra comparer ton constat avec la vitrine.", "Start at Mechanical censer. Check your findings against the exhibit."),
    clue: t("Les dents noircissent.", "Teeth blacken."),
    site: field("secure", point(1300, 380, "Encensoir fendu", "Cracked censer"),
      t("Sécuriser « Encensoir fendu » au repère « Encensoir mécanique ».", "Secure the cracked censer at Mechanical censer."),
      t("« Encensoir fendu » · La voie est sûre. Les deux itinéraires sont praticables.", "Cracked censer · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Encens de forge » ?", "Which lead should you follow for “Forge incense”?"),
    paths: [
      route("altar", t("Bénir l’autel", "Bless the altar"),
        t("Itinéraire retenu. Rejoins « Presse de l’ouest », puis « Presse de l’est » et termine au repère « Autel de fonte ».", "Route chosen. Go to West press, then East press and finish at Cast iron altar."),
        t("Titus reprend la garde.", "Titus resumes watch."),
        point(620, 570, "Presse de l’ouest", "West press"),
        point(1100, 550, "Presse de l’est", "East press"),
        point(1150, 1030, "Autel de fonte", "Cast iron altar")),
      route("foundry", t("Relancer les fours", "Restart the furnaces"),
        t("Itinéraire retenu. Rejoins « Buffet du manufactorum », puis « Cheminée du nord » et termine au repère « Fours de la tribune ».", "Route chosen. Go to Manufactorum organ pipes, then North chimney and finish at Gallery furnaces."),
        t("L’acier rougit.", "Steel reddens."),
        point(820, 550, "Buffet du manufactorum", "Manufactorum organ pipes"),
        point(505, 285, "Cheminée du nord", "North chimney"),
        point(470, 1020, "Fours de la tribune", "Gallery furnaces"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Encensoir mécanique » doit rester sûr.", "The route past Mechanical censer must stay safe.")]
  });
}
