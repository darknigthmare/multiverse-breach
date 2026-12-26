export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-mad-max", universe: "Mad Max", lead: "field", recall: [2, 3],
    heroId: "max", name: "Mad Max",
    itemId: "db_shotgun", item: { name: t("Fusil à pompe scié", "Sawed-Off Shotgun") },
    source: "DLC/MadMax/data/renderer.js#max",
    sourceRefs: ["DLC/MadMax/data/renderer.js#max", "DLC/MadMax/data/heroes.js#db_shotgun", "src/game/mosaicPlaceProfiles.js#Mad Max"],
    contentFile: "DLC/MadMax/data/mosaicCharacterMissions.js",
    title: t("Kilomètre sec", "Dry mile"),
    premise: t("La raffinerie tousse.", "The refinery coughs."),
    request: t("Vérifie la piste « Pompe de secours » et reviens me raconter ce que tu as vu.", "Check the “Backup pump” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Fosse du mécanicien ». Il faudra comparer ton constat avec la vitrine.", "Start at Mechanic’s pit. Check your findings against the exhibit."),
    clue: t("Du sable dans le canon.", "Sand in the barrel."),
    site: field("repair", point(550, 1000, "Pompe de secours", "Backup pump"),
      t("Réparer « Pompe de secours » au repère « Fosse du mécanicien ».", "Repair the backup pump at Mechanic’s pit."),
      t("« Pompe de secours » · Le mécanisme repart.", "Backup pump · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Kilomètre sec » ?", "Which lead should you follow for “Dry mile”?"),
    paths: [
      route("pile", t("Changer le filtre", "Replace the filter"),
        t("Itinéraire retenu. Rejoins « Bidons du poste », puis « Stock de pneus » et termine au repère « Pièces de rechange ».", "Route chosen. Go to Station cans, then Tyre stock and finish at Spare parts."),
        t("L’essence coule.", "Fuel flows."),
        point(490, 580, "Bidons du poste", "Station cans"),
        point(505, 285, "Stock de pneus", "Tyre stock"),
        point(1150, 1030, "Pièces de rechange", "Spare parts")),
      route("cistern", t("Dériver la réserve", "Divert the reserve"),
        t("Itinéraire retenu. Rejoins « Citerne poussiéreuse de la raffinerie », puis « Fourgon de la pesée » et termine au repère « Citerne de la piste basse ».", "Route chosen. Go to Dusty refinery tank, then Weigh station van and finish at Lower track tank."),
        t("Max reprend la piste.", "Max rides again."),
        point(765, 325, "Citerne poussiéreuse de la raffinerie", "Dusty refinery tank"),
        point(1480, 550, "Fourgon de la pesée", "Weigh station van"),
        point(1420, 790, "Citerne de la piste basse", "Lower track tank"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Fosse du mécanicien » reste fragile.", "The mechanism at Mechanic’s pit is still fragile.")]
  });
}
