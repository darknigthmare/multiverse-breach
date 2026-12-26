export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-them", universe: "Them!", lead: "commission", recall: [3, 1],
    heroId: "ben_peterson_them", name: "Ben Peterson",
    itemId: "them_1954_formic_acid", item: { name: t("Échantillon d’acide formique", "Formic Acid Sample") },
    source: "DLC/Them/data/expandedUniverses.js#ben_peterson_them",
    sourceRefs: ["DLC/Them/data/expandedUniverses.js#ben_peterson_them", "DLC/Them/data/expandedUniverses.js#Echantillon d acide formique", "src/game/mosaicPlaceProfiles.js#Them!"],
    contentFile: "DLC/Them/data/mosaicCharacterMissions.js",
    title: t("Sol géant", "Giant ground"),
    premise: t("Le sol marche.", "Ground marches."),
    request: t("On hésite entre « Sismographe vert » et « Sismographe cyan ». Retrouve la bonne piste.", "We have two leads, Green seismograph and Cyan seismograph. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Cadran des secousses ».", "Use the exhibit to pick a lead first. Then head for Tremor gauge."),
    clue: t("La fiole tremble.", "The vial trembles."),
    site: field("scan", point(410, 545, "Aiguille sismique", "Seismic needle"),
      t("Examiner « Aiguille sismique » au repère « Cadran des secousses ».", "Inspect the seismic needle at Tremor gauge."),
      t("« Aiguille sismique » · Le relevé confirme les deux pistes.", "Seismic needle · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Sol géant » ?", "Which lead should you follow for “Giant ground”?"),
    paths: [
      route("west", t("Comparer le vert", "Compare the green trace"),
        t("Itinéraire retenu. Rejoins « Entrée du nid », puis « Falaise de l’est » et termine au repère « Sismographe vert ».", "Route chosen. Go to Nest entrance, then Eastern cliff and finish at Green seismograph."),
        t("Trois pas distincts.", "Three distinct steps."),
        point(820, 550, "Entrée du nid", "Nest entrance"),
        point(1460, 550, "Falaise de l’est", "Eastern cliff"),
        point(505, 285, "Sismographe vert", "Green seismograph")),
      route("south", t("Vérifier le cyan", "Check the cyan trace"),
        t("Itinéraire retenu. Rejoins « Puits secondaire », puis « Panneau d’alerte » et termine au repère « Sismographe cyan ».", "Route chosen. Go to Secondary shaft, then Warning sign and finish at Cyan seismograph."),
        t("La colonie tourne.", "The colony turns."),
        point(1080, 1040, "Puits secondaire", "Secondary shaft"),
        point(1450, 790, "Panneau d’alerte", "Warning sign"),
        point(700, 790, "Sismographe cyan", "Cyan seismograph"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Aiguille sismique ».", "Go back and check “Seismic needle”.")]
  });
}
