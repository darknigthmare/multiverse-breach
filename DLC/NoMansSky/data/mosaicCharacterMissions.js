export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-no-mans-sky", universe: "No Man's Sky", lead: "field", recall: [2, 3],
    heroId: "no_mans_sky_traveller", name: "The Traveller",
    itemId: "no_mans_sky_multi_tool", item: { name: t("Multi-outil du Voyageur", "Traveller Multi-Tool") },
    source: "DLC/NoMansSky/data/canonRosterWavePartG.js#The Traveller",
    sourceRefs: ["DLC/NoMansSky/data/canonRosterWavePartG.js#The Traveller", "DLC/NoMansSky/data/canonRosterWavePartG.js#Traveller Multi-Tool", "src/game/mosaicPlaceProfiles.js#No Man's Sky"],
    contentFile: "DLC/NoMansSky/data/mosaicCharacterMissions.js",
    title: t("Flore céleste", "Celestial flora"),
    premise: t("Un arbre perd ses bulles.", "A tree loses bubbles."),
    request: t("Vérifie la piste « Spore flottante » et reviens me raconter ce que tu as vu.", "Check the “Floating spore” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Balise de relevé ». Il faudra comparer ton constat avec la vitrine.", "Start at Survey beacon. Check your findings against the exhibit."),
    clue: t("Le scanner détecte du sucre.", "Scanner finds sugar."),
    site: field("scan", point(820, 550, "Spore flottante", "Floating spore"),
      t("Examiner « Spore flottante » au repère « Balise de relevé ».", "Inspect the floating spore at Survey beacon."),
      t("« Spore flottante » · Le relevé confirme les deux pistes.", "Floating spore · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Flore céleste » ?", "Which lead should you follow for “Celestial flora”?"),
    paths: [
      route("trees", t("Identifier l’arbre", "Identify the tree"),
        t("Itinéraire retenu. Rejoins « Carlingue échouée », puis « Aiguille du passage » et termine au repère « Arbre à bulles ».", "Route chosen. Go to Stranded hull, then Pass spire and finish at Bubble tree."),
        t("Une espèce nommée.", "A species named."),
        point(1300, 380, "Carlingue échouée", "Stranded hull"),
        point(1380, 660, "Aiguille du passage", "Pass spire"),
        point(505, 285, "Arbre à bulles", "Bubble tree")),
      route("fruit", t("Comparer les baies", "Compare berries"),
        t("Itinéraire retenu. Rejoins « Balise de secours », puis « Pilier du filon » et termine au repère « Baies stellaires ».", "Route chosen. Go to Rescue beacon, then Crystal vein pillar and finish at Star berries."),
        t("Une parenté confirmée.", "Kinship confirmed."),
        point(550, 1000, "Balise de secours", "Rescue beacon"),
        point(1480, 790, "Pilier du filon", "Crystal vein pillar"),
        point(1120, 790, "Baies stellaires", "Star berries"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Spore flottante ».", "Go back and check “Floating spore”.")]
  });
}
