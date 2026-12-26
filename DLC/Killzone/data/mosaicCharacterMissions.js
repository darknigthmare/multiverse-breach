export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-killzone", universe: "Killzone", lead: "commission", recall: [3, 1],
    heroId: "sev_killzone", name: "Sev",
    itemId: "sta52_rifle_mod", item: { name: t("Mod fusil StA52", "StA52 rifle mod") },
    source: "DLC/Killzone/data/expandedUniverses.js#sev_killzone",
    sourceRefs: ["DLC/Killzone/data/expandedUniverses.js#sev_killzone", "DLC/Killzone/data/expandedUniverses.js#sta52_rifle_mod", "src/game/mosaicPlaceProfiles.js#Killzone"],
    contentFile: "DLC/Killzone/data/mosaicCharacterMissions.js",
    title: t("Dans la cendre", "In the ash"),
    premise: t("La section a perdu la rue.", "The squad lost the street."),
    request: t("Ouvre un chemin de repli.", "Mark a retreat route."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Sirène d’alerte ».", "Use the exhibit to pick a lead first. Then head for Air raid siren."),
    clue: t("La lunette est opaque.", "The scope is opaque."),
    site: field("beacon", point(1300, 380, "Feu de repli", "Fallback flare"),
      t("Poser « Feu de repli » au repère « Sirène d’alerte ».", "Place the fallback flare at Air raid siren."),
      t("Le vent dégage les hauteurs.", "Wind clears higher ground.")),
    question: t("Quelle piste suivre pour « Dans la cendre » ?", "Which lead should you follow for “In the ash”?"),
    paths: [
      route("lights", t("Baliser la rampe", "Mark the ramp"),
        t("Itinéraire retenu. Rejoins « Mur de défense », puis « Tourelle abandonnée » et termine au repère « Rampe de balisage ».", "Route chosen. Go to Defence wall, then Abandoned turret and finish at Signal ramp."),
        t("La section gagne le toit.", "The squad reaches the roof."),
        point(1420, 790, "Mur de défense", "Defence wall"),
        point(550, 1000, "Tourelle abandonnée", "Abandoned turret"),
        point(1150, 1030, "Rampe de balisage", "Signal ramp")),
      route("ruin", t("Signaler la brèche", "Signal the breach"),
        t("Itinéraire retenu. Rejoins « Zone d’arrivée », puis « Ministère » et termine au repère « Façade éventrée ».", "Route chosen. Go to Landing zone, then Ministry and finish at Breached facade."),
        t("Les blessés passent à couvert.", "The wounded cross under cover."),
        point(820, 550, "Zone d’arrivée", "Landing zone"),
        point(490, 550, "Ministère", "Ministry"),
        point(1460, 550, "Façade éventrée", "Breached facade"))
    ],
    refused: [t("Courir à découvert", "Run in the open"),
      t("Tireurs aux fenêtres.", "Shooters at the windows.")]
  });
}
