export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-titanfall2", universe: "Titanfall 2", lead: "commission", recall: [3, 1],
    heroId: "jack_cooper_tf2", name: "Jack Cooper",
    itemId: "titanfall_2_smart_pistol", item: { name: t("Pistolet intelligent MK6", "MK6 Smart Pistol") },
    source: "DLC/Titanfall2/data/expandedUniverses.js#jack_cooper_tf2",
    sourceRefs: ["DLC/Titanfall2/data/expandedUniverses.js#jack_cooper_tf2", "DLC/Titanfall2/data/expandedUniverses.js#Pistolet intelligent MK6", "src/game/mosaicPlaceProfiles.js#Titanfall 2"],
    contentFile: "DLC/Titanfall2/data/mosaicCharacterMissions.js",
    title: t("Maison mobile", "Mobile home"),
    premise: t("La maison tourne en plein saut.", "The house spins midjump."),
    request: t("Stabilise la réception.", "Steady the landing."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Vérins du moulage ».", "Use the exhibit to pick a lead first. Then head for Mould pistons."),
    clue: t("Le viseur suit une porte.", "The sight tracks a door."),
    site: field("repair", point(1300, 380, "Vérin de presse", "Press piston"),
      t("Réparer « Vérin de presse » au repère « Vérins du moulage ».", "Repair the press piston at Mould pistons."),
      t("Le piston pousse en biais.", "The piston pushes sideways.")),
    question: t("Quelle piste suivre pour « Maison mobile » ?", "Which lead should you follow for “Mobile home”?"),
    paths: [
      route("front", t("Bloquer la façade", "Lock the wall"),
        t("Itinéraire retenu. Rejoins « Pince de reprise est », puis « Bras de pose ouest » et termine au repère « Façade suspendue ».", "Route chosen. Go to East claw, then West arm and finish at Suspended house front."),
        t("La fenêtre reste accessible.", "The window stays accessible."),
        point(1120, 550, "Pince de reprise est", "East claw"),
        point(490, 550, "Bras de pose ouest", "West arm"),
        point(820, 550, "Façade suspendue", "Suspended house front")),
      route("dock", t("Réorienter le quai", "Rotate the dock"),
        t("Itinéraire retenu. Rejoins « Élévateur de contrôle », puis « Stock du croisement » et termine au repère « Quai de livraison ».", "Route chosen. Go to Inspection lift, then Crossing stores and finish at Delivery dock."),
        t("Le toit devient une rampe.", "The roof becomes a ramp."),
        point(1480, 790, "Élévateur de contrôle", "Inspection lift"),
        point(1480, 550, "Stock du croisement", "Crossing stores"),
        point(1150, 1030, "Quai de livraison", "Delivery dock"))
    ],
    refused: [t("Attendre au sol", "Wait below"),
      t("La presse descend.", "The press descends.")]
  });
}
