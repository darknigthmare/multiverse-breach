export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-yu-gi-oh", universe: "Yu-Gi-Oh", lead: "exhibit", recall: [1, 2],
    heroId: "yugi", name: "Yugi Muto",
    itemId: "millennium_puzzle", item: { name: t("Puzzle du Millénium", "Millennium Puzzle Gold") },
    source: "DLC/YuGiOh/data/loreWorldBossOverrides.js#yugi",
    sourceRefs: ["DLC/YuGiOh/data/loreWorldBossOverrides.js#yugi", "DLC/YuGiOh/data/heroes.js#millennium_puzzle", "src/game/mosaicPlaceProfiles.js#Yu-Gi-Oh"],
    contentFile: "DLC/YuGiOh/data/mosaicCharacterMissions.js",
    title: t("Carte retournée", "Turned card"),
    premise: t("Un duel commence seul.", "A duel starts itself."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Boîte de cartes ».", "Help me understand what is happening near Card box."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Boîte de cartes ».", "The display case holds a clue. Look for Card box as well."),
    clue: t("Le puzzle luit.", "The puzzle shines."),
    site: field("scan", point(510, 760, "Sceau du duel", "Duel seal"),
      t("Examiner « Sceau du duel » au repère « Boîte de cartes ».", "Inspect the duel seal at Card box."),
      t("« Sceau du duel » · Le relevé confirme les deux pistes.", "Duel seal · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Carte retournée » ?", "Which lead should you follow for “Turned card”?"),
    paths: [
      route("pod", t("Contrôler le podium", "Check the podium"),
        t("Itinéraire retenu. Rejoins « Parabole arrière », puis « Passerelle du dirigeable » et termine au repère « Podium bleu ».", "Route chosen. Go to Rear dish, then Airship bridge and finish at Blue podium."),
        t("Yugi identifie le joueur.", "Yugi identifies the player."),
        point(1300, 380, "Parabole arrière", "Rear dish"),
        point(820, 550, "Passerelle du dirigeable", "Airship bridge"),
        point(410, 545, "Podium bleu", "Blue podium")),
      route("plate", t("Relever le plateau", "Raise the board"),
        t("Itinéraire retenu. Rejoins « Turbine du pont », puis « Empennage » et termine au repère « Plateau escamoté ».", "Route chosen. Go to Deck turbine, then Tail fins and finish at Retracted board."),
        t("Une carte apparaît.", "One card appears."),
        point(1510, 305, "Turbine du pont", "Deck turbine"),
        point(1420, 790, "Empennage", "Tail fins"),
        point(1120, 790, "Plateau escamoté", "Retracted board"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Sceau du duel ».", "Go back and check “Duel seal”.")]
  });
}
