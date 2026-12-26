export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-legacy-of-kain", universe: "Legacy of Kain", lead: "commission", recall: [3, 1],
    heroId: "legacy_of_kain_kain", name: "Kain",
    itemId: "legacy_of_kain_soul_reaver", item: { name: t("Soul Reaver", "Soul Reaver") },
    source: "DLC/LegacyOfKain/data/expandedUniverses.js#Legacy of Kain",
    sourceRefs: ["DLC/LegacyOfKain/data/expandedUniverses.js#Legacy of Kain", "DLC/LegacyOfKain/data/expandedUniverses.js#Soul Reaver", "src/game/mosaicPlaceProfiles.js#Legacy of Kain"],
    contentFile: "DLC/LegacyOfKain/data/mosaicCharacterMissions.js",
    title: t("La mémoire du fer", "Iron memory"),
    premise: t("La lame se souvient de demain.", "The blade remembers tomorrow."),
    request: t("Cherche son premier souvenir.", "Seek its earliest memory."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Pilier du Temps ».", "Use the exhibit to pick a lead first. Then head for Time Pillar."),
    clue: t("Une cicatrice se referme.", "A scar closes."),
    site: field("scan", point(1100, 550, "Faille temporelle", "Time fracture"),
      t("Examiner « Faille temporelle » au repère « Pilier du Temps ».", "Inspect the time fracture at Time Pillar."),
      t("Le passé reflue.", "The past recedes.")),
    question: t("Quelle piste suivre pour « La mémoire du fer » ?", "Which lead should you follow for “Iron memory”?"),
    paths: [
      route("balance", t("Rétablir la mesure", "Restore balance"),
        t("Itinéraire retenu. Rejoins « Pilier des États », puis « Pilier de l’Énergie » et termine au repère « Pilier de l’Équilibre ».", "Route chosen. Go to States Pillar, then Energy Pillar and finish at Pillar of Balance."),
        t("Un seul présent demeure.", "One present remains."),
        point(1280, 780, "Pilier des États", "States Pillar"),
        point(1460, 550, "Pilier de l’Énergie", "Energy Pillar"),
        point(820, 550, "Pilier de l’Équilibre", "Pillar of Balance")),
      route("mind", t("Sonder la pensée", "Probe the mind"),
        t("Itinéraire retenu. Rejoins « Pilier du Conflit », puis « Pilier de la Nature » et termine au repère « Pilier de l’Esprit ».", "Route chosen. Go to Conflict Pillar, then Nature Pillar and finish at Mind Pillar."),
        t("Le souvenir appartient à la lame.", "The memory belongs to the blade."),
        point(550, 1000, "Pilier du Conflit", "Conflict Pillar"),
        point(410, 545, "Pilier de la Nature", "Nature Pillar"),
        point(610, 570, "Pilier de l’Esprit", "Mind Pillar"))
    ],
    refused: [t("Briser le pilier", "Shatter the pillar"),
      t("Nosgoth tomberait.", "Nosgoth would fall.")]
  });
}
