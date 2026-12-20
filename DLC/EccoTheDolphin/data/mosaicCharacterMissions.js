// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "bay-refrain", universe: "Ecco the Dolphin", lead: "commission", recall: [3, 2],
    heroId: "ecco_dolphin", name: "Ecco",
    itemId: "ecco_sigil",
    item: { name: t("Glyphe-clé", "Key Glyph"),
      inspection: t("Observer la vibration du glyphe-clé dans sa vitrine.", "Watch the Key Glyph vibrate in its display case.") },
    source: "DLC/EccoTheDolphin/data/expandedUniverses.js#ecco_dolphin",
    sourceRefs: ["DLC/EccoTheDolphin/data/expandedUniverses.js#ecco_dolphin",
      "DLC/EccoTheDolphin/data/loreItemOverrides.js#ecco_sigil",
      "src/game/mosaicPlaceProfiles.js#Ecco the Dolphin"],
    contentFile: "DLC/EccoTheDolphin/data/mosaicCharacterMissions.js",
    title: t("La baie à deux voix", "Two voices in the bay"),
    premise: t("Dans la baie natale d’Ecco, un appel du large revient sous deux arches sonores. Le banc de dauphins s’est dispersé.", "In Ecco’s home bay a call from offshore echoes along two arcs of sound. The pod has scattered."),
    request: t("Ecco trace un cercle autour de toi. À chaque tour, deux notes courtes remontent des profondeurs.", "Ecco circles you. Two short notes rise from the depths with each turn."),
    dialogue: t("La première note fait vibrer le récif. La seconde se perd dans le bruit des bulles.", "The first note makes the reef hum. The second fades into the sound of bubbles."),
    clue: t("Sur la pointe du glyphe, la seconde note fait naître trois anneaux qui se croisent.", "At the tip of the glyph the second note sends out three intersecting rings."),
    site: field("recover", point(820, 550, "Écaille de cristal", "Crystal scale"),
      t("Recueillir l’écaille sous l’arche de résonance.", "Gather the scale beneath the resonance arch."),
      t("Sa face concave renvoie la note sous la nappe de bulles.", "Its hollow face reflects the note below the veil of bubbles."), "reflector"),
    question: t("Où renvoyer le chant du banc ?", "Where will you reflect the pod’s song?"),
    paths: [
      route("shell", t("Orienter l’écaille vers la coquille du chenal.", "Angle the scale toward the channel shell."),
        t("La coquille amplifie la réponse des petits cachés dans le jardin de la baie.", "The shell amplifies the reply of the calves hiding in the bay garden."),
        t("Ecco plonge sous le récif. Deux petites nageoires brisent la surface dans son sillage.", "Ecco dives beneath the reef. Two small fins break the surface in his wake."),
        point(560, 580, "Récif des échos", "Echo reef"),
        point(700, 790, "Jardin de la baie", "Bay garden"),
        point(550, 1000, "Coquille", "Shell")),
      route("coral", t("Poser l’écaille sur la table de corail.", "Set the scale on the coral shelf."),
        t("Le chant se propage le long de la crête et ouvre un passage calme dans les algues.", "The song travels along the ridge and opens a quiet lane through the kelp."),
        t("Le banc emprunte le passage. Ecco referme le cercle autour des plus jeunes.", "The pod takes the new lane. Ecco closes the circle around the youngest dolphins."),
        point(1170, 580, "Crête du large", "Offshore ridge"),
        point(1420, 550, "Forêt d’algues", "Kelp forest"),
        point(1150, 1030, "Table de corail", "Coral shelf"))
    ],
    refused: [t("Répondre uniquement à la première note.", "Answer only the first note."),
      t("Le récif répète la même note sans fin. Les trois anneaux ont disparu.", "The reef repeats the same note endlessly. The three rings have vanished.")]
  });
}
