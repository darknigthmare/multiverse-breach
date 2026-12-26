export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-metal-slug", universe: "Metal Slug", lead: "exhibit", recall: [1, 2],
    heroId: "metal_slug_marco_rossi", name: "Marco Rossi",
    itemId: "metal_slug_heavy_machine_gun", item: { name: t("Mitrailleuse lourde", "Heavy Machine Gun") },
    source: "DLC/MetalSlug/data/canonRosterWavePartJ.js#Marco Rossi",
    sourceRefs: ["DLC/MetalSlug/data/canonRosterWavePartJ.js#Marco Rossi", "DLC/MetalSlug/data/canonRosterWavePartJ.js#Heavy Machine Gun", "src/game/mosaicPlaceProfiles.js#Metal Slug"],
    contentFile: "DLC/MetalSlug/data/mosaicCharacterMissions.js",
    title: t("Ravitaillement lourd", "Heavy resupply"),
    premise: t("Le ravitaillement dévie de la piste.", "The supply drop veers away from the runway."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Radio de piste ».", "Help me understand what is happening near Runway radio."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Radio de piste ».", "The display case holds a clue. Look for Runway radio as well."),
    clue: t("Une caisse vide.", "An empty crate."),
    site: field("beacon", point(550, 1000, "Fanion radio", "Radio flag"),
      t("Poser « Fanion radio » au repère « Radio de piste ».", "Place the radio flag at Runway radio."),
      t("« Fanion radio » · Le signal est visible depuis les deux chemins.", "Radio flag · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Ravitaillement lourd » ?", "Which lead should you follow for “Heavy resupply”?"),
    paths: [
      route("hangar", t("Signaler le hangar", "Mark the hangar"),
        t("Itinéraire retenu. Rejoins « Porte-charge », puis « Balise de piste » et termine au repère « Hangar blindé ».", "Route chosen. Go to Cargo truck, then Runway beacon and finish at Armoured hangar."),
        t("Marco retrouve le char.", "Marco finds the tank."),
        point(820, 550, "Porte-charge", "Cargo truck"),
        point(1510, 305, "Balise de piste", "Runway beacon"),
        point(1460, 550, "Hangar blindé", "Armoured hangar")),
      route("barrels", t("Baliser le dépôt", "Mark the depot"),
        t("Itinéraire retenu. Rejoins « Tente de campagne », puis « Flèche de piste » et termine au repère « Point de ravitaillement ».", "Route chosen. Go to Field tent, then Runway arrow and finish at Supply point."),
        t("Les vivres arrivent.", "Supplies land."),
        point(410, 545, "Tente de campagne", "Field tent"),
        point(765, 325, "Flèche de piste", "Runway arrow"),
        point(1080, 1040, "Point de ravitaillement", "Supply point"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Radio de piste ».", "Witnesses need to see the signal from Runway radio.")]
  });
}
