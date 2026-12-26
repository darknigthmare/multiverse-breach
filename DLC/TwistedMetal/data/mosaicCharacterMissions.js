export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-twisted-metal", universe: "Twisted Metal", lead: "field", recall: [2, 3],
    heroId: "sweet_tooth_tm", name: "Sweet Tooth",
    itemId: "napalm_canister", item: { name: t("Cartouche de napalm", "Napalm Canister") },
    source: "DLC/TwistedMetal/data/expandedUniverses.js#sweet_tooth_tm",
    sourceRefs: ["DLC/TwistedMetal/data/expandedUniverses.js#sweet_tooth_tm", "DLC/TwistedMetal/data/expandedUniverses.js#napalm_canister", "src/game/mosaicPlaceProfiles.js#Twisted Metal"],
    contentFile: "DLC/TwistedMetal/data/mosaicCharacterMissions.js",
    title: t("Tour de folie", "Mad lap"),
    premise: t("Le circuit saute une étape.", "The course skips a gate."),
    request: t("Vérifie la piste « Borne renversée » et reviens me raconter ce que tu as vu.", "Check the “Fallen post” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Balise de course ». Il faudra comparer ton constat avec la vitrine.", "Start at Race beacon. Check your findings against the exhibit."),
    clue: t("La cartouche roule.", "The cartridge rolls."),
    site: field("secure", point(1150, 1030, "Borne renversée", "Fallen post"),
      t("Sécuriser « Borne renversée » au repère « Balise de course ».", "Secure the fallen post at Race beacon."),
      t("« Borne renversée » · La voie est sûre. Les deux itinéraires sont praticables.", "Fallen post · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Tour de folie » ?", "Which lead should you follow for “Mad lap”?"),
    paths: [
      route("ramp", t("Compter le saut", "Count the jump"),
        t("Itinéraire retenu. Rejoins « Fourgon du circuit », puis « Carcasse accidentée » et termine au repère « Bretelle de saut ».", "Route chosen. Go to Circuit van, then Crashed car and finish at Jump ramp."),
        t("Sweet Tooth gagne un tour.", "Sweet Tooth gains a lap."),
        point(550, 1000, "Fourgon du circuit", "Circuit van"),
        point(490, 550, "Carcasse accidentée", "Crashed car"),
        point(1100, 680, "Bretelle de saut", "Jump ramp")),
      route("water", t("Revoir la tour", "Check the tower"),
        t("Itinéraire retenu. Rejoins « Barrage routier », puis « Viaduc du tournoi » et termine au repère « Château d’eau ».", "Route chosen. Go to Roadblock, then Tournament viaduct and finish at Water tower."),
        t("Un raccourci apparaît.", "A shortcut appears."),
        point(1460, 790, "Barrage routier", "Roadblock"),
        point(820, 550, "Viaduc du tournoi", "Tournament viaduct"),
        point(1300, 380, "Château d’eau", "Water tower"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Balise de course » doit rester sûr.", "The route past Race beacon must stay safe.")]
  });
}
