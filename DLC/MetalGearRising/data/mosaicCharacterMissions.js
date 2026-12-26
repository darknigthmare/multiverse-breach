export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-metal-gear-rising", universe: "Metal Gear Rising", lead: "exhibit", recall: [1, 2],
    heroId: "raiden_mgr", name: "Raiden",
    itemId: "hf_blade", item: { name: t("Lame HF", "HF blade") },
    source: "DLC/MetalGearRising/data/expandedUniverses.js#raiden_mgr",
    sourceRefs: ["DLC/MetalGearRising/data/expandedUniverses.js#raiden_mgr", "DLC/MetalGearRising/data/expandedUniverses.js#hf_blade", "src/game/mosaicPlaceProfiles.js#Metal Gear Rising"],
    contentFile: "DLC/MetalGearRising/data/mosaicCharacterMissions.js",
    title: t("Fréquence porteuse", "Carrier frequency"),
    premise: t("La ventilation brouille mon codec.", "The vents jam my codec."),
    request: t("Isole la fréquence.", "Isolate the frequency."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Extracteur principal ».", "The display case holds a clue. Look for Main extractor as well."),
    clue: t("La lame résonne.", "The blade resonates."),
    site: field("repair", point(1300, 380, "Ventilateur blindé", "Armoured fan"),
      t("Réparer « Ventilateur blindé » au repère « Extracteur principal ».", "Repair the armoured fan at Main extractor."),
      t("Un ventilateur émet en continu.", "A fan broadcasts constantly.")),
    question: t("Quelle piste suivre pour « Fréquence porteuse » ?", "Which lead should you follow for “Carrier frequency”?"),
    paths: [
      route("series", t("Détourner le souffle", "Redirect airflow"),
        t("Itinéraire retenu. Rejoins « Borne de piste », puis « Treillis du retour » et termine au repère « Prise d’air latérale ».", "Route chosen. Go to Runway post, then Return lattice and finish at Side intake."),
        t("Le canal revient par rafales.", "The channel returns in bursts."),
        point(1480, 550, "Borne de piste", "Runway post"),
        point(550, 1000, "Treillis du retour", "Return lattice"),
        point(410, 545, "Prise d’air latérale", "Side intake")),
      route("dispatch", t("Couper le relais", "Disconnect the relay"),
        t("Itinéraire retenu. Rejoins « Tour prismatique », puis « Verrière ouest » et termine au repère « Centrale du plateau ».", "Route chosen. Go to Prism tower, then West skylight and finish at Roof substation."),
        t("La voix est claire.", "The voice is clear."),
        point(990, 335, "Tour prismatique", "Prism tower"),
        point(505, 285, "Verrière ouest", "West skylight"),
        point(1150, 1030, "Centrale du plateau", "Roof substation"))
    ],
    refused: [t("Trancher le toit", "Slice the roof"),
      t("On perdrait le relais.", "We’d lose the relay.")]
  });
}
