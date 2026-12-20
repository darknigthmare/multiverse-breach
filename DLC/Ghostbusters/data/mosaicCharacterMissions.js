// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "rooftop-echo", universe: "Ghostbusters", lead: "field", recall: [2, 1],
    heroId: "spengler_gb", name: "Egon Spengler",
    itemId: "gb_meter", item: { name: t("Détecteur PKE", "PKE Meter") },
    source: "DLC/Ghostbusters/data/heroes.js#spengler_gb",
    sourceRefs: ["DLC/Ghostbusters/data/heroes.js#spengler_gb", "DLC/Ghostbusters/data/expandedUniverses.js#gb_meter",
      "src/game/mosaicPlaceProfiles.js#Ghostbusters"],
    contentFile: "DLC/Ghostbusters/data/mosaicCharacterMissions.js",
    title: t("Le fantôme de la plomberie", "The ghost in the plumbing"),
    premise: t("Le détecteur s’affole au rythme de la chasse d’eau du dernier étage.", "The meter spikes whenever the upstairs toilet flushes."),
    request: t("Vérifie si notre pensionnaire sait traverser les tuyaux.", "Check whether our guest can travel through pipes."),
    dialogue: t("Le pic se décale de deux secondes à chaque étage. Même les fantômes ont des limites.", "The spike lags by two seconds on every floor. Even ghosts have limits."),
    clue: t("L’aiguille du détecteur réagit aussi au résidu laissé sur le métal.", "The meter needle also reacts to residue on metal."),
    site: field("recover", point(820, 550, "Sonde de toiture", "Rooftop probe"),
      t("Relever la sonde au pied du temple.", "Retrieve the probe at the foot of the temple."),
      t("Du gel translucide relie le fil à la gouttière.", "Clear slime links the wire to the gutter."), "probe"),
    question: t("Où distinguer le résidu du passage réel ?", "Where can you tell residue from a real crossing?"),
    paths: [
      route("pipes", t("Mesurer la colonne sèche.", "Test the dry standpipe."),
        t("La sonde reste muette sur le raccord neuf.", "The probe stays silent on the new joint."),
        t("J’annule la capture. Garde-moi un échantillon de ce gel.", "I’ll call off the capture. Save me a slime sample."),
        point(560, 580, "Corniche", "Ledge"),
        point(510, 760, "Siphon", "Drain"),
        point(470, 1020, "Tuyaux", "Pipes")),
      route("pool", t("Comparer le niveau du bassin.", "Check the pool level."),
        t("Le pic suit les remous jusque dans la conduite de trop-plein.", "The spike follows the ripples into the overflow pipe."),
        t("Le gestionnaire va adorer ma facture de plomberie.", "The manager will love my plumbing bill."),
        point(990, 335, "Pointe est", "East spike"),
        point(1510, 305, "Colonne", "Pillar"),
        point(1170, 580, "Bassin", "Pool"))
    ],
    refused: [t("Ouvrir un piège dans la gouttière.", "Open a trap in the gutter."),
      t("On récolterait deux litres de pluie.", "We’d catch two liters of rain.")]
  });
}
