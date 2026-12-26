// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "cloud-seed", universe: "Digimon Celestial Rift", lead: "field", recall: [2, 3],
    heroId: "angewomon_digi", name: "Angewomon",
    itemId: "digimon_celestial_sigil", item: { name: t("Digivice", "Digivice") },
    source: "DLC/DigimonCelestialRift/data/expandedUniverses.js#angewomon_digi",
    sourceRefs: ["DLC/DigimonCelestialRift/data/expandedUniverses.js#angewomon_digi", "src/game/heroes.js#digimon_celestial_sigil", "src/game/mosaicPlaceProfiles.js#Digimon Celestial Rift"],
    contentFile: "DLC/DigimonCelestialRift/data/mosaicCharacterMissions.js",
    title: t("Le pétale en retard", "The late petal"),
    premise: t("Un paquet de données refuse de fleurir.", "One packet of data refuses to bloom."),
    request: t("Je voudrais voir ce que la graine donnera de l’autre côté du ciel.", "I want to see what the seed will grow into on the other side of the sky."),
    dialogue: t("Commence par le repère « Graine de lumière ». La vitrine permettra de vérifier ton intuition.", "Start at Seed of light. The exhibit will let you test your theory."),
    clue: t("Le Digivice indique deux saisons simultanées.", "The Digivice shows two seasons at once."),
    site: field("recover", point(550, 1000, "Graine de lumière", "Light seed"),
      t("Récupérer « Graine de lumière » au repère « Graine de lumière ».", "Collect the light seed at Seed of light."),
      t("Tu emportes « Graine de lumière ». La pièce en vitrine reste sur place.", "You take the light seed. The exhibit stays in its case."), "lamp"),
    question: t("Quelle piste suivre pour « Le pétale en retard » ?", "Which lead should you follow for “The late petal”?"),
    paths: [
      route("calyx", t("Rendre la graine au calice", "Return the seed to the calyx"),
        t("Le trajet passe par « Lys célestes » et prend fin au repère « Calice violet ».", "The route passes Celestial lilies and ends at Violet calyx."),
        t("Un nouveau pétale complète la fleur.", "A new petal completes the flower."),
        point(490, 790, "Dalles célestes", "Constellation tiles"),
        point(410, 545, "Lys célestes", "Celestial lilies"),
        point(990, 335, "Calice violet", "Violet calyx")),
      route("arch", t("Confier la graine à l’arche", "Entrust the seed to the arch"),
        t("Le trajet passe par « Sphère armillaire » et prend fin au repère « Porte d’or blanc ».", "The route passes Celestial orrery and ends at White gold gate."),
        t("La lumière dessine un passage dans les nuages.", "Light draws a passage through the clouds."),
        point(520, 570, "Prismes de lumière", "Starlight prisms"),
        point(1120, 550, "Sphère armillaire", "Celestial orrery"),
        point(820, 550, "Porte d’or blanc", "White gold gate"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Graine de lumière ».", "The case must stay intact. Use the light seed instead.")]
  });
}
