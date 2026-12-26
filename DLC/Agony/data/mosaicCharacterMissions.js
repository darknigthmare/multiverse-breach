export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-agony", universe: "Agony", lead: "field", recall: [2, 3],
    heroId: "agony_2018_nimrod_soul", name: "Nimrod’s Soul",
    itemId: "agony_2018_torch", item: { name: t("Torche infernale", "Infernal Torch") },
    source: "DLC/Agony/data/canonRosterWavePartG.js#Nimrod’s Soul",
    sourceRefs: ["DLC/Agony/data/canonRosterWavePartG.js#Nimrod’s Soul", "DLC/Agony/data/canonRosterWavePartG.js#Infernal Torch", "src/game/mosaicPlaceProfiles.js#Agony"],
    contentFile: "DLC/Agony/data/mosaicCharacterMissions.js",
    title: t("Le fruit vide", "Empty fruit"),
    premise: t("Un fruit contient une âme.", "A fruit holds a soul."),
    request: t("Vérifie la piste « Flamme creuse » et reviens me raconter ce que tu as vu.", "Check the “Hollow flame” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Nid de la canopée ». Il faudra comparer ton constat avec la vitrine.", "Start at Canopy nest. Check your findings against the exhibit."),
    clue: t("La peau murmure.", "The skin whispers."),
    site: field("recover", point(1120, 550, "Flamme creuse", "Hollow flame"),
      t("Récupérer « Flamme creuse » au repère « Nid de la canopée ».", "Collect the hollow flame at Canopy nest."),
      t("« Flamme creuse » · Objet en main. Transporte-le jusqu’au dernier repère.", "Hollow flame · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Le fruit vide » ?", "Which lead should you follow for “Empty fruit”?"),
    paths: [
      route("arch", t("Suivre les racines", "Trace the roots"),
        t("Itinéraire retenu. Rejoins « Fruits suspendus », puis « Croc du seuil » et termine au repère « Arche de racines ».", "Route chosen. Go to Hanging fruit, then Threshold fang and finish at Arch of roots."),
        t("La captive reprend forme.", "The captive reforms."),
        point(490, 550, "Fruits suspendus", "Hanging fruit"),
        point(510, 760, "Croc du seuil", "Threshold fang"),
        point(765, 325, "Arche de racines", "Arch of roots")),
      route("ledge", t("Éclairer le vide", "Light the void"),
        t("Itinéraire retenu. Rejoins « Gousse du pont », puis « Racines du levant » et termine au repère « Éperon du vide ».", "Route chosen. Go to Bridge pod, then Sunrise roots and finish at Ledge over the void."),
        t("Une issue apparaît.", "An exit appears."),
        point(1150, 1030, "Gousse du pont", "Bridge pod"),
        point(1480, 790, "Racines du levant", "Sunrise roots"),
        point(1510, 305, "Éperon du vide", "Ledge over the void"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Flamme creuse » doit arriver à destination.", "The hollow flame must reach its destination.")]
  });
}
