export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-dead-by-daylight", universe: "Dead by Daylight", lead: "commission", recall: [3, 1],
    heroId: "dead_by_daylight_dwight_fairfield", name: "Dwight Fairfield",
    itemId: "dead_by_daylight_toolbox", item: { name: t("Boîte à outils de mécanicien", "Mechanic’s Toolbox") },
    source: "DLC/DeadByDaylight/data/wardrobeOfficialR12.js#dead_by_daylight_dwight_fairfield",
    sourceRefs: ["DLC/DeadByDaylight/data/wardrobeOfficialR12.js#dead_by_daylight_dwight_fairfield", "DLC/DeadByDaylight/data/canonRosterWavePartD.js#Boîte à outils de mécanicien", "src/game/mosaicPlaceProfiles.js#Dead by Daylight"],
    contentFile: "DLC/DeadByDaylight/data/mosaicCharacterMissions.js",
    title: t("Dernière palette", "Last pallet"),
    premise: t("Le crochet oscille.", "The hook swings."),
    request: t("On hésite entre « Palette de la voie » et « Grue du puits ». Retrouve la bonne piste.", "We have two leads, Track pallet and Shaft crane. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Aiguillage ».", "Use the exhibit to pick a lead first. Then head for Track switch."),
    clue: t("Une clé manque.", "One wrench missing."),
    site: field("recover", point(1420, 550, "Cale de voie", "Track wedge"),
      t("Récupérer « Cale de voie » au repère « Aiguillage ».", "Collect the track wedge at Track switch."),
      t("« Cale de voie » · Objet en main. Transporte-le jusqu’au dernier repère.", "Track wedge · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Dernière palette » ?", "Which lead should you follow for “Last pallet”?"),
    paths: [
      route("pallet", t("Bloquer la palette", "Brace the pallet"),
        t("Itinéraire retenu. Rejoins « Cheminée du puits », puis « Tour à charbon » et termine au repère « Palette de la voie ».", "Route chosen. Go to Shaft chimney, then Coal tower and finish at Track pallet."),
        t("Une voie s’ouvre.", "A route opens."),
        point(1300, 380, "Cheminée du puits", "Shaft chimney"),
        point(1100, 550, "Tour à charbon", "Coal tower"),
        point(550, 1000, "Palette de la voie", "Track pallet")),
      route("crane", t("Lever la grue", "Raise the crane"),
        t("Itinéraire retenu. Rejoins « Charbon de la grue », puis « Palan à crochet » et termine au repère « Grue du puits ».", "Route chosen. Go to Crane coal, then Hook hoist and finish at Shaft crane."),
        t("Le crochet remonte.", "The hook rises."),
        point(620, 570, "Charbon de la grue", "Crane coal"),
        point(410, 545, "Palan à crochet", "Hook hoist"),
        point(505, 285, "Grue du puits", "Shaft crane"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Cale de voie » doit arriver à destination.", "The track wedge must reach its destination.")]
  });
}
