export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-alien-resurrection", universe: "Alien Resurrection", lead: "commission", recall: [3, 1],
    heroId: "ripley8", name: "Ripley 8",
    itemId: "ar_clone_tube", item: { name: t("Fragment de cuve clone", "Clone tank shard") },
    source: "DLC/AlienResurrection/data/expandedUniverses.js#ripley8",
    sourceRefs: ["DLC/AlienResurrection/data/expandedUniverses.js#ripley8", "DLC/AlienResurrection/data/expandedUniverses.js#ar_clone_tube", "src/game/mosaicPlaceProfiles.js#Alien Resurrection"],
    contentFile: "DLC/AlienResurrection/data/mosaicCharacterMissions.js",
    title: t("La neuvième cuve", "Tank nine"),
    premise: t("Une cuve vide affiche un pouls.", "An empty tank shows a pulse."),
    request: t("Localise le battement.", "Trace the heartbeat."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Paillasse de culture ».", "Use the exhibit to pick a lead first. Then head for Culture bench."),
    clue: t("Le verre vibre à intervalles fixes.", "The glass vibrates at regular intervals."),
    site: field("scan", point(1480, 790, "Lame de contrôle", "Control slide"),
      t("Examiner « Lame de contrôle » au repère « Paillasse de culture ».", "Inspect the control slide at Culture bench."),
      t("Chaque vibration suit une ouverture de sas.", "Each vibration follows an airlock cycle.")),
    question: t("Quelle piste suivre pour « La neuvième cuve » ?", "Which lead should you follow for “Tank nine”?"),
    paths: [
      route("deck", t("Isoler le sas", "Isolate the airlock"),
        t("Itinéraire retenu. Rejoins « Poste d’analyse », puis « Cuve témoin 03 » et termine au repère « Contrôle de quarantaine ».", "Route chosen. Go to Analysis station, then Control tank 03 and finish at Quarantine control."),
        t("Le pouls disparaît à la fermeture.", "The pulse dies as the hatch shuts."),
        point(1120, 550, "Poste d’analyse", "Analysis station"),
        point(765, 325, "Cuve témoin 03", "Control tank 03"),
        point(410, 545, "Contrôle de quarantaine", "Quarantine control")),
      route("rack", t("Comparer les tissus", "Compare tissue samples"),
        t("Itinéraire retenu. Rejoins « Réserve de sérums », puis « Cuves 07 à 09 » et termine au repère « Échantillons 04 et 05 ».", "Route chosen. Go to Serum store, then Specimen tanks 07–09 and finish at Samples 04 and 05."),
        t("Les deux témoins réagissent au bruit.", "Both controls respond to noise."),
        point(1480, 550, "Réserve de sérums", "Serum store"),
        point(820, 550, "Cuves 07 à 09", "Specimen tanks 07–09"),
        point(560, 580, "Échantillons 04 et 05", "Samples 04 and 05"))
    ],
    refused: [t("Ouvrir la cuve", "Open the tank"),
      t("La quarantaine reste active.", "Quarantine is still in effect.")]
  });
}
