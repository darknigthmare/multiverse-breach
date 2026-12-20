// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "kamakura-chime", universe: "Elfen Lied", lead: "field", recall: [1, 3],
    heroId: "elfen_lied_kouta", name: "Kouta",
    itemId: "elfen_lied_music_box", item: { name: t("Music Box", "Music Box") },
    source: "DLC/ElfenLied/data/canonRosterWavePartL.js#elfen_lied_kouta",
    sourceRefs: ["DLC/ElfenLied/data/canonRosterWavePartL.js#elfen_lied_kouta", "DLC/ElfenLied/data/canonRosterWavePartL.js#elfen_lied_music_box",
      "src/game/mosaicPlaceProfiles.js#Elfen Lied"],
    contentFile: "DLC/ElfenLied/data/mosaicCharacterMissions.js",
    title: t("Une mesure entre deux vagues", "One bar between waves"),
    premise: t("Les sirènes de Kamakura se perdent dans le ressac à marée haute.", "At high tide the surf drowns out Kamakura’s sirens."),
    request: t("Trouve un rythme qui traverse le bruit des vagues.", "Find a rhythm that cuts through the surf."),
    dialogue: t("Les gens du quai croient que le vent fait grincer les bouées.", "People on the pier think the wind is making the buoys creak."),
    clue: t("Un silence de deux temps sépare les phrases de la boîte à musique.", "The music box leaves two beats of silence between phrases."),
    site: field("repair", point(410, 545, "Cloche de la jetée", "Pier bell"),
      t("Libérer le battant pris dans le sel.", "Loosen the salt-crusted clapper."),
      t("Trois coups courts restent audibles entre deux vagues.", "Three short peals carry between waves.")),
    question: t("Qui doit recevoir le signal en premier ?", "Who needs the signal first?"),
    paths: [
      route("boats", t("Renvoyer les barques vers les bouées.", "Guide the boats back to the buoys."),
        t("Le dernier équipage entend les trois coups et change de cap.", "The last crew hears the three peals and changes course."),
        t("Je peux enfin distinguer leurs avirons depuis la cabane.", "I can finally make out their oars from the hut."),
        point(620, 570, "Rejets", "Outlets"),
        point(510, 760, "Ponton", "Pier"),
        point(470, 1020, "Bouées", "Buoys")),
      route("lab", t("Alerter le personnel du sas.", "Alert the airlock crew."),
        t("Les portes se ferment à la troisième sonnerie.", "The doors close on the third peal."),
        t("Le veilleur répond avec le même rythme. Tout le monde est à l’abri.", "The guard echoes our rhythm. Everyone is under cover."),
        point(820, 550, "Cuve", "Tank"),
        point(1170, 580, "Verrière", "Glass lab"),
        point(1480, 550, "Sas", "Airlock"))
    ],
    refused: [t("Maintenir un son continu.", "Ring continuously."),
      t("Le vent l’emporterait comme les sirènes.", "The wind would swallow it like the sirens.")]
  });
}
