export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "convoy-frost", universe: "Universal Soldier", lead: "commission", recall: [3, 1],
    heroId: "luc_deveraux_us", name: "Luc Deveraux",
    itemId: "universal_soldier_coolant", item: { name: t("Pack de refroidissement UniSol", "UniSol cooling pack") },
    source: "DLC/UniversalSoldier/data/expandedUniverses.js#luc_deveraux_us",
    sourceRefs: ["DLC/UniversalSoldier/data/expandedUniverses.js#luc_deveraux_us", "src/game/heroes.js#universal_soldier_coolant", "src/game/mosaicPlaceProfiles.js#Universal Soldier"],
    contentFile: "DLC/UniversalSoldier/data/mosaicCharacterMissions.js",
    title: t("Une halte de plus", "One more stop"),
    premise: t("Le froid s’échappe pendant chaque arrêt du convoi.", "The convoy loses cold air at every stop."),
    request: t("Trouve où poser le joint avant de reprendre la route.", "Find where this seal fits before we set off again."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Caisses de rechange ».", "Use the exhibit to pick a lead first. Then head for Spare parts crates."),
    clue: t("Une fine ligne de givre coupe le pack en deux.", "A thin line of frost bisects the pack."),
    site: field("recover", point(1460, 790, "Joint isotherme", "Insulating seal"),
      t("Récupérer « Joint isotherme » au repère « Caisses de rechange ».", "Collect the insulating seal at Spare parts crates."),
      t("Le joint a conservé la courbure d’une trappe.", "The seal still curves like a hatch rim."), "brace"),
    question: t("Quelle piste suivre pour « Une halte de plus » ?", "Which lead should you follow for “One more stop”?"),
    paths: [
      route("freezer", t("Rendre le compartiment étanche", "Seal the cold compartment"),
        t("Itinéraire retenu. Rejoins « Fourgon du convoi », puis « Batterie de réfrigération » et termine au repère « Compartiment réfrigéré ».", "Route chosen. Go to Convoy van, then Cooling battery and finish at Refrigerated compartment."),
        t("La porte tient même sur les routes de montagne.", "The door holds even on mountain roads."),
        point(410, 545, "Fourgon du convoi", "Convoy van"),
        point(550, 1000, "Batterie de réfrigération", "Cooling battery"),
        point(820, 550, "Compartiment réfrigéré", "Refrigerated compartment")),
      route("tank", t("Isoler le réservoir du froid", "Insulate the cooling tank"),
        t("Itinéraire retenu. Rejoins « Entrepôt du convoi », puis « Groupe de ventilation » et termine au repère « Réservoir du froid ».", "Route chosen. Go to Convoy store, then Fan array and finish at Cooling tank."),
        t("L’aiguille est revenue au centre du cadran.", "The needle is back in the middle of the dial."),
        point(1510, 305, "Entrepôt du convoi", "Convoy store"),
        point(1120, 550, "Groupe de ventilation", "Fan array"),
        point(1480, 550, "Réservoir du froid", "Cooling tank"))
    ],
    refused: [t("Laisser la porte ouverte", "Leave the door open"),
      t("Tout le froid partirait avant la prochaine halte.", "The cold air would escape before the next stop.")]
  });
}
