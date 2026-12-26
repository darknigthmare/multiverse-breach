export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-backrooms-kane-pixels", universe: "The Backrooms — Kane Pixels", lead: "commission", recall: [3, 1],
    heroId: "backrooms_kane_a_sync_researcher", name: "A-Sync Researcher",
    itemId: "backrooms_kane_camcorder", item: { name: t("Caméscope", "Camcorder") },
    source: "DLC/TheBackroomsKanePixels/data/canonRosterWavePartH.js#A-Sync Researcher",
    sourceRefs: ["DLC/TheBackroomsKanePixels/data/canonRosterWavePartH.js#A-Sync Researcher", "DLC/TheBackroomsKanePixels/data/canonRosterWavePartH.js#Camcorder", "src/game/mosaicPlaceProfiles.js#The Backrooms — Kane Pixels"],
    contentFile: "DLC/TheBackroomsKanePixels/data/mosaicCharacterMissions.js",
    title: t("Retour jaune", "Yellow return"),
    premise: t("Le couloir se répète.", "The corridor repeats."),
    request: t("On hésite entre « Retour éclairé » et « Grille des archives ». Retrouve la bonne piste.", "We have two leads, Lit return and Archive grille. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Grande cloison ».", "Use the exhibit to pick a lead first. Then head for Long partition."),
    clue: t("Un angle manque.", "An angle missing."),
    site: field("beacon", point(490, 550, "Ruban A-Sync", "A-Sync tape"),
      t("Poser « Ruban A-Sync » au repère « Grande cloison ».", "Place the a-sync tape at Long partition."),
      t("« Ruban A-Sync » · Le signal est visible depuis les deux chemins.", "A-Sync tape · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Retour jaune » ?", "Which lead should you follow for “Yellow return”?"),
    paths: [
      route("corner", t("Longer la lumière", "Follow the light"),
        t("Itinéraire retenu. Rejoins « Tranche de mur », puis « Conduit de reprise » et termine au repère « Retour éclairé ».", "Route chosen. Go to Wall with a chevron border, then Return air duct and finish at Lit return."),
        t("Une trace revient.", "A mark returns."),
        point(765, 325, "Tranche de mur", "Wall with a chevron border"),
        point(1480, 790, "Conduit de reprise", "Return air duct"),
        point(1460, 550, "Retour éclairé", "Lit return")),
      route("gap", t("Chercher les archives", "Find the archives"),
        t("Itinéraire retenu. Rejoins « Pièce sans fond », puis « Ventilation arrachée » et termine au repère « Grille des archives ».", "Route chosen. Go to Bottomless room, then Torn vent and finish at Archive grille."),
        t("Une bande subsiste.", "One tape survives."),
        point(990, 335, "Pièce sans fond", "Bottomless room"),
        point(1300, 380, "Ventilation arrachée", "Torn vent"),
        point(1150, 1030, "Grille des archives", "Archive grille"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Grande cloison ».", "Witnesses need to see the signal from Long partition.")]
  });
}
