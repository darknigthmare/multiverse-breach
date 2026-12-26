export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-terminator", universe: "Terminator", lead: "exhibit", recall: [1, 2],
    heroId: "terminator_sarah_connor", name: "Sarah Connor",
    itemId: "terminator_plasma_rifle", item: { name: t("Fusil plasma de la Résistance", "Resistance plasma rifle") },
    source: "DLC/Terminator/data/expandedUniverses.js#Terminator",
    sourceRefs: ["DLC/Terminator/data/expandedUniverses.js#Terminator", "DLC/Terminator/data/canonRosterWavePartE.js#Fusil plasma de la Résistance", "src/game/mosaicPlaceProfiles.js#Terminator"],
    contentFile: "DLC/Terminator/data/mosaicCharacterMissions.js",
    title: t("Sans chaleur", "Without heat"),
    premise: t("Des capteurs balayent la rue.", "Sensors sweep the street."),
    request: t("Guide les civils.", "Guide civilians."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Tranchée sud ».", "The display case holds a clue. Look for South trench as well."),
    clue: t("La batterie chauffe.", "The battery is hot."),
    site: field("beacon", point(1480, 790, "Balise froide", "Cold beacon"),
      t("Poser « Balise froide » au repère « Tranchée sud ».", "Place the cold beacon at South trench."),
      t("La tranchée masque le signal.", "The trench masks the signal.")),
    question: t("Quelle piste suivre pour « Sans chaleur » ?", "Which lead should you follow for “Without heat”?"),
    paths: [
      route("shelter", t("Descendre au refuge", "Descend to shelter"),
        t("Itinéraire retenu. Rejoins « Immeuble éventré », puis « Batterie de secours » et termine au repère « Refuge de la Résistance ».", "Route chosen. Go to Ruined block, then Backup battery and finish at Resistance shelter."),
        t("Les familles passent dessous.", "Families cross below."),
        point(510, 550, "Immeuble éventré", "Ruined block"),
        point(1120, 550, "Batterie de secours", "Backup battery"),
        point(820, 550, "Refuge de la Résistance", "Resistance shelter")),
      route("wreck", t("Longer la carcasse", "Skirt the wreck"),
        t("Itinéraire retenu. Rejoins « Groupe de batteries », puis « Rail écrasé » et termine au repère « Carcasse sur la crête ».", "Route chosen. Go to Battery pack, then Crushed rail and finish at Ridge wreck."),
        t("Le blindage dissimule le groupe.", "Armour hides the group."),
        point(1150, 1030, "Groupe de batteries", "Battery pack"),
        point(550, 1000, "Rail écrasé", "Crushed rail"),
        point(1480, 550, "Carcasse sur la crête", "Ridge wreck"))
    ],
    refused: [t("Allumer un feu", "Light a fire"),
      t("Les machines verraient.", "Machines would see.")]
  });
}
