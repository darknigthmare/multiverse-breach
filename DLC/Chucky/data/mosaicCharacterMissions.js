export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-chucky", universe: "Chucky", lead: "field", recall: [2, 3],
    heroId: "andy", name: "Andy Barclay",
    itemId: "voodoo_amulet", item: { name: t("Amulette de Damballa", "Damballa Amulet") },
    source: "DLC/Chucky/data/heroes.js#andy",
    sourceRefs: ["DLC/Chucky/data/heroes.js#andy", "DLC/Chucky/data/heroes.js#voodoo_amulet", "src/game/mosaicPlaceProfiles.js#Chucky"],
    contentFile: "DLC/Chucky/data/mosaicCharacterMissions.js",
    title: t("Garantie à vie", "Lifetime warranty"),
    premise: t("Une poupée revient sans colis.", "A doll returns unpackaged."),
    request: t("Vérifie la piste « Étiquette cousue » et reviens me raconter ce que tu as vu.", "Check the “Stitched tag” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Convoyeur de poupées ». Il faudra comparer ton constat avec la vitrine.", "Start at Doll conveyor belt. Check your findings against the exhibit."),
    clue: t("L’amulette porte un numéro.", "The amulet bears a serial."),
    site: field("scan", point(820, 550, "Étiquette cousue", "Stitched tag"),
      t("Examiner « Étiquette cousue » au repère « Convoyeur de poupées ».", "Inspect the stitched tag at Doll conveyor belt."),
      t("« Étiquette cousue » · Le relevé confirme les deux pistes.", "Stitched tag · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Garantie à vie » ?", "Which lead should you follow for “Lifetime warranty”?"),
    paths: [
      route("trolley", t("Contrôler le retour", "Check the return"),
        t("Itinéraire retenu. Rejoins « Ruban adhésif », puis « Vestiaire » et termine au repère « Chariot du préparateur ».", "Route chosen. Go to Adhesive tape, then Changing room lockers and finish at Packing trolley."),
        t("Le bon est signé Andy.", "The slip bears Andy’s name."),
        point(1150, 1030, "Ruban adhésif", "Adhesive tape"),
        point(1510, 305, "Vestiaire", "Changing room lockers"),
        point(1480, 550, "Chariot du préparateur", "Packing trolley")),
      route("row", t("Compter les boîtes", "Count the boxes"),
        t("Itinéraire retenu. Rejoins « Extraction des fumées », puis « Pince de tri » et termine au repère « Stock de proximité ».", "Route chosen. Go to Smoke vent, then Sorting claw and finish at Local stock."),
        t("Une boîte respire.", "One box breathes."),
        point(1300, 380, "Extraction des fumées", "Smoke vent"),
        point(505, 285, "Pince de tri", "Sorting claw"),
        point(490, 580, "Stock de proximité", "Local stock"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Étiquette cousue ».", "Go back and check “Stitched tag”.")]
  });
}
