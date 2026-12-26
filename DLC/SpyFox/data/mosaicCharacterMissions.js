export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-spy-fox", universe: "Spy Fox", lead: "exhibit", recall: [1, 2],
    heroId: "spy_fox_spy_fox", name: "Spy Fox",
    itemId: "spy_fox_spy_watch", item: { name: t("Montre d’espion", "Spy Watch") },
    source: "DLC/SpyFox/data/canonRosterWavePartK.js#Spy Fox",
    sourceRefs: ["DLC/SpyFox/data/canonRosterWavePartK.js#Spy Fox", "DLC/SpyFox/data/canonRosterWavePartK.js#Spy Watch", "src/game/mosaicPlaceProfiles.js#Spy Fox"],
    contentFile: "DLC/SpyFox/data/mosaicCharacterMissions.js",
    title: t("Poids du lait", "Milk weight"),
    premise: t("La laiterie perd du poids.", "The dairy loses weight."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Balance des expéditions ».", "Help me understand what is happening near Shipping scales."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Balance des expéditions ».", "The display case holds a clue. Look for Shipping scales as well."),
    clue: t("La montre retarde.", "The watch lags."),
    site: field("scan", point(1150, 1030, "Bordereau secret", "Secret slip"),
      t("Examiner « Bordereau secret » au repère « Balance des expéditions ».", "Inspect the secret slip at Shipping scales."),
      t("« Bordereau secret » · Le relevé confirme les deux pistes.", "Secret slip · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Poids du lait » ?", "Which lead should you follow for “Milk weight”?"),
    paths: [
      route("van", t("Peser le camion", "Weigh the lorry"),
        t("Itinéraire retenu. Rejoins « Cuve de réception », puis « Poste de contrôle du quai » et termine au repère « Camion de la laiterie ».", "Route chosen. Go to Receiving tank, then Dock control unit and finish at Dairy truck."),
        t("Un bidon absent.", "One can missing."),
        point(410, 545, "Cuve de réception", "Receiving tank"),
        point(1300, 380, "Poste de contrôle du quai", "Dock control unit"),
        point(1510, 305, "Camion de la laiterie", "Dairy truck")),
      route("radio", t("Contacter le bureau", "Contact the office"),
        t("Itinéraire retenu. Rejoins « Quai des bouteilles », puis « Conduite du convoyeur » et termine au repère « Récepteur de secours ».", "Route chosen. Go to Bottle platform, then Conveyor duct and finish at Backup receiver."),
        t("Double livraison confirmée.", "Double delivery confirmed."),
        point(820, 550, "Quai des bouteilles", "Bottle platform"),
        point(550, 1000, "Conduite du convoyeur", "Conveyor duct"),
        point(1420, 790, "Récepteur de secours", "Backup receiver"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Bordereau secret ».", "Go back and check “Secret slip”.")]
  });
}
