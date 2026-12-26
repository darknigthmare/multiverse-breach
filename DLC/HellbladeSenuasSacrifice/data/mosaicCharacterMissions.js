export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-hellblade-senuas-sacrifice", universe: "Hellblade: Senua’s Sacrifice", lead: "field", recall: [2, 3],
    heroId: "hellblade_senua", name: "Senua",
    itemId: "hellblade_senua_s_sword", item: { name: t("Épée de Senua", "Senua’s Sword") },
    source: "DLC/HellbladeSenuasSacrifice/data/canonRosterWavePartI.js#Senua",
    sourceRefs: ["DLC/HellbladeSenuasSacrifice/data/canonRosterWavePartI.js#Senua", "DLC/HellbladeSenuasSacrifice/data/canonRosterWavePartI.js#Senua’s Sword", "src/game/mosaicPlaceProfiles.js#Hellblade: Senua’s Sacrifice"],
    contentFile: "DLC/HellbladeSenuasSacrifice/data/mosaicCharacterMissions.js",
    title: t("Rune de marée", "Tidal rune"),
    premise: t("Les voix décrivent une rune.", "Voices describe a rune."),
    request: t("Vérifie la piste « Entaille oblique » et reviens me raconter ce que tu as vu.", "Check the “Slanted notch” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Balise de grève ». Il faudra comparer ton constat avec la vitrine.", "Start at Beach marker. Check your findings against the exhibit."),
    clue: t("La lame divise le reflet.", "Steel divides reflections."),
    site: field("scan", point(550, 1000, "Entaille oblique", "Slanted notch"),
      t("Examiner « Entaille oblique » au repère « Balise de grève ».", "Inspect the slanted notch at Beach marker."),
      t("« Entaille oblique » · Le relevé confirme les deux pistes.", "Slanted notch · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Rune de marée » ?", "Which lead should you follow for “Tidal rune”?"),
    paths: [
      route("lintel", t("Aligner les roches", "Align the rocks"),
        t("Itinéraire retenu. Rejoins « Séchage des filets », puis « Épave de l’anse » et termine au repère « Seuil des roches ».", "Route chosen. Go to Drying nets, then Shipwreck in the cove and finish at Rock threshold."),
        t("Senua lit le seuil.", "Senua reads the gate."),
        point(1080, 1040, "Séchage des filets", "Drying nets"),
        point(990, 335, "Épave de l’anse", "Shipwreck in the cove"),
        point(1300, 380, "Seuil des roches", "Rock threshold")),
      route("cliff", t("Dominer la grève", "Survey the shore"),
        t("Itinéraire retenu. Rejoins « Mât brisé », puis « Membrures de l’épave » et termine au repère « Falaise de l’estran ».", "Route chosen. Go to Broken mast, then Wreck ribs and finish at Tidal cliff."),
        t("L’épave complète le signe.", "The wreck completes it."),
        point(410, 545, "Mât brisé", "Broken mast"),
        point(505, 285, "Membrures de l’épave", "Wreck ribs"),
        point(1420, 790, "Falaise de l’estran", "Tidal cliff"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Entaille oblique ».", "Go back and check “Slanted notch”.")]
  });
}
