export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-tekken", universe: "Tekken", lead: "field", recall: [2, 3],
    heroId: "yoshimitsu_tekken", name: "Yoshimitsu",
    itemId: "iron_fist_gauntlet", item: { name: t("Gantelet du poing de fer", "Iron Fist gauntlet") },
    source: "DLC/Tekken/data/expandedUniverses.js#yoshimitsu_tekken",
    sourceRefs: ["DLC/Tekken/data/expandedUniverses.js#yoshimitsu_tekken", "DLC/Tekken/data/expandedUniverses.js#iron_fist_gauntlet", "src/game/mosaicPlaceProfiles.js#Tekken"],
    contentFile: "DLC/Tekken/data/mosaicCharacterMissions.js",
    title: t("L’empreinte vide", "The empty imprint"),
    premise: t("Une dalle porte deux poings.", "One tile bears two fists."),
    request: t("Identifie la garde.", "Identify the stance."),
    dialogue: t("Commence par le repère « Lanterne des dalles ». Il faudra comparer ton constat avec la vitrine.", "Start at Stone lantern. Check your findings against the exhibit."),
    clue: t("Une jointure lisse.", "One smooth knuckle."),
    site: field("scan", point(1150, 1030, "Dalle brisée", "Cracked tile"),
      t("Examiner « Dalle brisée » au repère « Lanterne des dalles ».", "Inspect the cracked tile at Stone lantern."),
      t("Les impacts se croisent.", "The impacts cross.")),
    question: t("Quelle piste suivre pour « L’empreinte vide » ?", "Which lead should you follow for “The empty imprint”?"),
    paths: [
      route("hall", t("Rejouer la parade", "Repeat the parry"),
        t("Itinéraire retenu. Rejoins « Pin du levant », puis « Galerie occidentale » et termine au repère « Dojo Mishima, aile ouest ».", "Route chosen. Go to Sunrise pine, then West gallery and finish at Mishima dojo west wing."),
        t("La gauche bloque le coup.", "The left blocks the strike."),
        point(1420, 550, "Pin du levant", "Sunrise pine"),
        point(490, 550, "Galerie occidentale", "West gallery"),
        point(765, 325, "Dojo Mishima, aile ouest", "Mishima dojo west wing")),
      route("east", t("Tester la feinte", "Test the feint"),
        t("Itinéraire retenu. Rejoins « Cour des lanternes », puis « Érable du jardin » et termine au repère « Dojo Mishima, aile est ».", "Route chosen. Go to Lantern yard, then Garden maple and finish at East Mishima dojo."),
        t("La droite cachait le véritable coup.", "The right hid the real blow."),
        point(1300, 380, "Cour des lanternes", "Lantern yard"),
        point(1480, 790, "Érable du jardin", "Garden maple"),
        point(990, 335, "Dojo Mishima, aile est", "East Mishima dojo"))
    ],
    refused: [t("Détruire la dalle", "Smash the tile"),
      t("On perdrait l’angle.", "We’d lose the angle.")]
  });
}
