export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-system-of-adown", universe: "System of a Down", lead: "field", recall: [2, 3],
    heroId: "serj_tankian", name: "Serj Tankian",
    itemId: "soad_tempo_pick", item: { name: t("Médiator de rupture de tempo", "Tempo Break Pick") },
    source: "DLC/SystemOfADown/data/narrativeSystems.js#serj_tankian",
    sourceRefs: ["DLC/SystemOfADown/data/narrativeSystems.js#serj_tankian", "DLC/SystemOfADown/data/expandedUniverses.js#soad_tempo_pick", "src/game/mosaicPlaceProfiles.js#System of a Down"],
    contentFile: "DLC/SystemOfADown/data/mosaicCharacterMissions.js",
    title: t("Banquet décalé", "Offbeat banquet"),
    premise: t("La fanfare court devant.", "The band rushes ahead."),
    request: t("Vérifie la piste « Pupitre bancal » et reviens me raconter ce que tu as vu.", "Check the “Wobbly stand” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Pupitre de fanfare ». Il faudra comparer ton constat avec la vitrine.", "Start at Music stand. Check your findings against the exhibit."),
    clue: t("Le médiator glisse.", "The pick slips."),
    site: field("repair", point(490, 580, "Pupitre bancal", "Wobbly stand"),
      t("Réparer « Pupitre bancal » au repère « Pupitre de fanfare ».", "Repair the wobbly stand at Music stand."),
      t("« Pupitre bancal » · Le mécanisme repart.", "Wobbly stand · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Banquet décalé » ?", "Which lead should you follow for “Offbeat banquet”?"),
    paths: [
      route("speaker", t("Recadrer le retour", "Align the monitor"),
        t("Itinéraire retenu. Rejoins « Banquet de rue », puis « Soupière de rue » et termine au repère « Double enceinte ».", "Route chosen. Go to Street banquet, then Street soup tureen and finish at Twin speakers."),
        t("Les voix se rejoignent.", "Voices align."),
        point(820, 550, "Banquet de rue", "Street banquet"),
        point(1150, 1030, "Soupière de rue", "Street soup tureen"),
        point(1450, 790, "Double enceinte", "Twin speakers")),
      route("band", t("Reprendre la marche", "Resume the march"),
        t("Itinéraire retenu. Rejoins « Maison aux fanions », puis « Immeuble du coin » et termine au repère « Estrade de la fanfare ».", "Route chosen. Go to House with pennants, then Corner building and finish at Brass band stage."),
        t("Les tables vibrent.", "Tables shake."),
        point(505, 285, "Maison aux fanions", "House with pennants"),
        point(1460, 550, "Immeuble du coin", "Corner building"),
        point(1300, 380, "Estrade de la fanfare", "Brass band stage"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Pupitre de fanfare » reste fragile.", "The mechanism at Music stand is still fragile.")]
  });
}
