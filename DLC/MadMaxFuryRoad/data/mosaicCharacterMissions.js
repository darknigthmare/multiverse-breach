export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-mad-max-fury-road", universe: "Mad Max: Fury Road", lead: "field", recall: [2, 3],
    heroId: "max_rockatansky_fr", name: "Max Rockatansky",
    itemId: "mad_max_fury_road_furiosa_prosthesis", item: { name: t("Bras mécanique de Furiosa", "Furiosa’s mechanical arm") },
    source: "DLC/MadMaxFuryRoad/data/expandedUniverses.js#max_rockatansky_fr",
    sourceRefs: ["DLC/MadMaxFuryRoad/data/expandedUniverses.js#max_rockatansky_fr", "DLC/MadMaxFuryRoad/data/canonRosterWavePartC.js#Bras mécanique de Furiosa", "src/game/mosaicPlaceProfiles.js#Mad Max: Fury Road"],
    contentFile: "DLC/MadMaxFuryRoad/data/mosaicCharacterMissions.js",
    title: t("Soif de poussière", "Dust thirst"),
    premise: t("Le convoi perd son eau.", "The convoy is leaking water."),
    request: t("Sauve les réserves.", "Save the reserves."),
    dialogue: t("Commence par le repère « Citerne de tête du convoi ». Il faudra comparer ton constat avec la vitrine.", "Start at Lead tanker. Check your findings against the exhibit."),
    clue: t("Du sable dans le poignet.", "Sand in the wrist."),
    site: field("recover", point(820, 550, "Étrier de citerne", "Tank clamp"),
      t("Récupérer « Étrier de citerne » au repère « Citerne de tête du convoi ».", "Collect the tank clamp at Lead tanker."),
      t("La durite frotte la roche.", "The hose scrapes rock."), "brace"),
    question: t("Quelle piste suivre pour « Soif de poussière » ?", "Which lead should you follow for “Dust thirst”?"),
    paths: [
      route("scree", t("Dégager le virage", "Clear the bend"),
        t("Itinéraire retenu. Rejoins « Réserve du goulet », puis « Lame de roche » et termine au repère « Éboulis du virage ».", "Route chosen. Go to Narrows cache, then Rock blade and finish at Bend scree."),
        t("La citerne passe de justesse.", "The tanker barely fits."),
        point(1380, 660, "Réserve du goulet", "Narrows cache"),
        point(1150, 1030, "Lame de roche", "Rock blade"),
        point(550, 1000, "Éboulis du virage", "Bend scree")),
      route("buggy", t("Transvaser en route", "Transfer on the move"),
        t("Itinéraire retenu. Rejoins « Butte d’entrée », puis « Lances de piste » et termine au repère « Voiture de poursuite ».", "Route chosen. Go to Entry rise, then Road spears and finish at Pursuit car."),
        t("Les bidons arrivent pleins.", "The cans arrive full."),
        point(490, 550, "Butte d’entrée", "Entry rise"),
        point(1300, 380, "Lances de piste", "Road spears"),
        point(1420, 790, "Voiture de poursuite", "Pursuit car"))
    ],
    refused: [t("Accélérer", "Speed up"),
      t("Sans eau pour le moteur ?", "Without coolant?")]
  });
}
