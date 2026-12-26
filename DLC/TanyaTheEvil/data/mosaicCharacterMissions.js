export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "rhine-cloud", universe: "Tanya the Evil", lead: "exhibit", recall: [1, 2],
    heroId: "tanya_degurechaff", name: "Tanya Degurechaff",
    itemId: "tanya_the_evil_sigil", item: { name: t("Orbe de calcul Type-95", "Type-95 computation orb") },
    source: "DLC/TanyaTheEvil/data/expandedUniverses.js#tanya_degurechaff",
    sourceRefs: ["DLC/TanyaTheEvil/data/expandedUniverses.js#tanya_degurechaff", "src/game/heroes.js#tanya_the_evil_sigil", "src/game/mosaicPlaceProfiles.js#Tanya the Evil"],
    contentFile: "DLC/TanyaTheEvil/data/mosaicCharacterMissions.js",
    title: t("Le plafond du Rhin", "Cloud ceiling over the Rhine"),
    premise: t("Une nappe de brouillard coupe le terrain en deux.", "A bank of fog cuts the airfield in half."),
    request: t("Signale la limite du brouillard pour le retour des pilotes.", "Mark the fog boundary for the returning pilots."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Mât du terrain ».", "The display case holds a clue. Look for Airfield mast as well."),
    clue: t("Une courbe de l’orbe chute au niveau du mât.", "One of the orb’s curves drops at mast height."),
    site: field("beacon", point(505, 285, "Jalon de brume", "Fog marker"),
      t("Poser « Jalon de brume » au repère « Mât du terrain ».", "Place the fog marker at Airfield mast."),
      t("Le jalon perce la première couche de brume.", "The marker shows through the first layer of fog.")),
    question: t("Quelle piste suivre pour « Le plafond du Rhin » ?", "Which lead should you follow for “Cloud ceiling over the Rhine”?"),
    paths: [
      route("zeppelin", t("Indiquer la route au dirigeable", "Guide the airship in"),
        t("Itinéraire retenu. Rejoins « Camion de liaison », puis « Hangar de toile » et termine au repère « Dirigeable du Rhin ».", "Route chosen. Go to Field truck, then Canvas hangar and finish at Rhine airship."),
        t("Le dirigeable guidera les retardataires.", "The airship will escort the stragglers."),
        point(1510, 305, "Camion de liaison", "Field truck"),
        point(1120, 550, "Hangar de toile", "Canvas hangar"),
        point(820, 550, "Dirigeable du Rhin", "Rhine airship")),
      route("radio", t("Faire corriger le bulletin météo", "Correct the weather report"),
        t("Itinéraire retenu. Rejoins « Caisses des pilotes », puis « Lunette des nuages » et termine au repère « Poste de liaison ».", "Route chosen. Go to Crew cases, then Cloud telescope and finish at Liaison station."),
        t("Le poste a reporté le décollage. Aucun pilote ne manque.", "The station delayed takeoff. Everyone is accounted for."),
        point(1480, 550, "Caisses des pilotes", "Crew cases"),
        point(1110, 790, "Lunette des nuages", "Cloud telescope"),
        point(700, 790, "Poste de liaison", "Liaison station"))
    ],
    refused: [t("Confirmer le départ immédiat", "Confirm immediate departure"),
      t("Aucun décollage sans visibilité sur le terrain.", "No takeoffs until the field is visible.")]
  });
}
