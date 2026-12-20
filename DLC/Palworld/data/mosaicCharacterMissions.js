// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "pals-crosswind", universe: "Palworld", lead: "commission", recall: [2, 1],
    heroId: "palworld_lamball", name: "Lamball",
    itemId: "palworld_glider", item: { name: t("Glider", "Glider") },
    source: "DLC/Palworld/data/canonRosterWavePartJ.js#palworld_lamball",
    sourceRefs: ["DLC/Palworld/data/canonRosterWavePartJ.js#palworld_lamball", "DLC/Palworld/data/canonRosterWavePartJ.js#palworld_glider",
      "src/game/mosaicPlaceProfiles.js#Palworld"],
    contentFile: "DLC/Palworld/data/mosaicCharacterMissions.js",
    title: t("Le vent de travers", "The crosswind"),
    premise: t("Un courant rabat les planeurs au milieu des abreuvoirs.", "A crosswind drives gliders into the troughs."),
    request: t("Lamball s’accroche à une aile de toile trempée.", "Lamball clings to a soaked fabric wing."),
    dialogue: t("Une touffe de laine s’envole et revient par l’autre côté du moulin.", "A tuft of wool blows away and returns around the other side of the mill."),
    clue: t("Le bord usé de la voile correspond au côté qui plonge vers les abreuvoirs.", "The sail’s worn edge matches the side that dips toward the troughs."),
    site: field("recover", point(1100, 550, "Disque de balisage", "Signal disc"),
      t("Prendre le disque près du moulin.", "Pick up the disc by the windmill."),
      t("La laine collée au bord indique le sens de la rafale.", "Wool caught on the rim shows which way the gust blows."), "reflector"),
    question: t("Où marquer une descente douce ?", "Where should the gentle descent go?"),
    paths: [
      route("orchard", t("Jalonner le versant des fruits.", "Mark the fruit slope."),
        t("Les branches abritent l’aire de réception.", "The branches shelter the landing area."),
        t("Lamball rapporte un fruit et une poignée de laine sèche.", "Lamball brings back a fruit and a handful of dry wool."),
        point(820, 550, "Prisme", "Prism"),
        point(620, 570, "Arches", "Arches"),
        point(510, 760, "Verger", "Orchard")),
      route("camp", t("Baliser la clairière du camp.", "Mark the camp clearing."),
        t("Le pin brise le vent avant la dernière pente.", "The pine breaks the wind before the final slope."),
        t("Lamball s’endort sur la voile près du feu.", "Lamball falls asleep on the sail beside the fire."),
        point(1340, 580, "Camp", "Camp"),
        point(1480, 790, "Abreuvoir", "Trough"),
        point(1560, 985, "Pin", "Pine"))
    ],
    refused: [t("Utiliser le moulin comme cible.", "Use the windmill as a target."),
      t("Les pales balayent tout le passage.", "The blades sweep right across the approach.")]
  });
}
