export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-banlieue13", universe: "Banlieue 13", lead: "exhibit", recall: [1, 2],
    heroId: "leito_b13", name: "Leito",
    itemId: "banlieue_13_sigil", item: { name: t("Détonateur de bombe à neutrons", "Neutron bomb detonator") },
    source: "DLC/Banlieue13/data/expandedUniverses.js#leito_b13",
    sourceRefs: ["DLC/Banlieue13/data/expandedUniverses.js#leito_b13", "DLC/Banlieue13/data/loreItemOverrides.js#Detonateur de bombe a neutrons", "src/game/mosaicPlaceProfiles.js#Banlieue 13"],
    contentFile: "DLC/Banlieue13/data/mosaicCharacterMissions.js",
    title: t("Le saut de trop", "A jump too far"),
    premise: t("Le toit recule sous nos pieds.", "The roof shifts underfoot."),
    request: t("Sauve les traceurs.", "Save the runners."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Moteur du treuil ».", "The display case holds a clue. Look for Winch motor as well."),
    clue: t("Le boîtier tremble.", "The casing shakes."),
    site: field("repair", point(490, 580, "Treuil bloqué", "Jammed winch"),
      t("Réparer « Treuil bloqué » au repère « Moteur du treuil ».", "Repair the jammed winch at Winch motor."),
      t("Un câble arrache les tuiles.", "A cable tears off tiles.")),
    question: t("Quelle piste suivre pour « Le saut de trop » ?", "Which lead should you follow for “A jump too far”?"),
    paths: [
      route("casino", t("Ancrer le câble", "Anchor the cable"),
        t("Itinéraire retenu. Rejoins « Réserve perchée », puis « Chauffage collectif » et termine au repère « Corniche du casino ».", "Route chosen. Go to Rooftop stores, then Shared heating and finish at Casino ledge."),
        t("La corniche tient.", "The ledge holds."),
        point(1120, 790, "Réserve perchée", "Rooftop stores"),
        point(1420, 790, "Chauffage collectif", "Shared heating"),
        point(820, 550, "Corniche du casino", "Casino ledge")),
      route("sign", t("Dévier le parcours", "Reroute the run"),
        t("Itinéraire retenu. Rejoins « Immeuble en retrait », puis « Relais hertzien » et termine au repère « Fléchage du toit ».", "Route chosen. Go to Recessed block, then Radio link and finish at Rooftop arrows."),
        t("Les flèches évitent la faille.", "Arrows bypass the gap."),
        point(1510, 305, "Immeuble en retrait", "Recessed block"),
        point(1300, 380, "Relais hertzien", "Radio link"),
        point(990, 335, "Fléchage du toit", "Rooftop arrows"))
    ],
    refused: [t("Sauter seul", "Jump alone"),
      t("Les autres suivraient.", "The rest would follow.")]
  });
}
