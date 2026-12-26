export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-thing", universe: "The Thing", lead: "exhibit", recall: [1, 2],
    heroId: "macready_thing", name: "R.J. MacReady",
    itemId: "the_thing_sigil", item: { name: t("Boîte de Petri du test sanguin", "Blood test dish") },
    source: "DLC/TheThing/data/expandedUniverses.js#macready_thing",
    sourceRefs: ["DLC/TheThing/data/expandedUniverses.js#macready_thing", "DLC/TheThing/data/loreItemOverrides.js#Boite de Petri du test sanguin", "src/game/mosaicPlaceProfiles.js#The Thing"],
    contentFile: "DLC/TheThing/data/mosaicCharacterMissions.js",
    title: t("Froid témoin", "Cold control"),
    premise: t("Un prélèvement manque.", "A sample is missing."),
    request: t("Isole les réserves.", "Isolate supplies."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Annexe scientifique ».", "The display case holds a clue. Look for Science annex as well."),
    clue: t("Un cercle de givre.", "A frost ring."),
    site: field("secure", point(1480, 550, "Glacière ouverte", "Open cooler"),
      t("Sécuriser « Glacière ouverte » au repère « Annexe scientifique ».", "Secure the open cooler at Science annex."),
      t("La glace fond de l’intérieur.", "Ice melts from within.")),
    question: t("Quelle piste suivre pour « Froid témoin » ?", "Which lead should you follow for “Cold control”?"),
    paths: [
      route("main", t("Compter les hommes", "Count the crew"),
        t("Itinéraire retenu. Rejoins « Antenne de la station », puis « Chenillette » et termine au repère « Foyer de la base 31 ».", "Route chosen. Go to Station aerial, then Snowcat and finish at Outpost 31 common room."),
        t("Une chaise de trop.", "One chair too many."),
        point(510, 550, "Antenne de la station", "Station aerial"),
        point(550, 1000, "Chenillette", "Snowcat"),
        point(820, 550, "Foyer de la base 31", "Outpost 31 common room")),
      route("stores", t("Sceller les vivres", "Seal supplies"),
        t("Itinéraire retenu. Rejoins « Récepteur du col », puis « Chaufferie du foyer » et termine au repère « Caisse de secours ».", "Route chosen. Go to Pass receiver, then Boiler room and finish at Rescue crate."),
        t("La caisse remue encore.", "The crate still moves."),
        point(765, 325, "Récepteur du col", "Pass receiver"),
        point(1300, 380, "Chaufferie du foyer", "Boiler room"),
        point(1480, 790, "Caisse de secours", "Rescue crate"))
    ],
    refused: [t("Distribuer les rations", "Hand out rations"),
      t("Origine inconnue.", "Unknown origin.")]
  });
}
