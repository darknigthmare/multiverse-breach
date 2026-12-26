export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-surge", universe: "The Surge", lead: "commission", recall: [3, 1],
    heroId: "the_surge_warren", name: "Warren",
    itemId: "the_surge_lynx_rig", item: { name: t("Exosquelette Lynx", "Lynx Rig") },
    source: "DLC/TheSurge/data/canonRosterWavePartK.js#Warren",
    sourceRefs: ["DLC/TheSurge/data/canonRosterWavePartK.js#Warren", "DLC/TheSurge/data/canonRosterWavePartK.js#Lynx Rig", "src/game/mosaicPlaceProfiles.js#The Surge"],
    contentFile: "DLC/TheSurge/data/mosaicCharacterMissions.js",
    title: t("Bras rebelle", "Rebel arm"),
    premise: t("Le bras refuse Warren.", "The arm rejects Warren."),
    request: t("On hésite entre « Élévateur de modules » et « Étagère de maintenance ». Retrouve la bonne piste.", "We have two leads, Module lift and Maintenance shelf. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Bras de montage ».", "Use the exhibit to pick a lead first. Then head for Assembly arm."),
    clue: t("Une encoche usée.", "A worn slot."),
    site: field("repair", point(610, 570, "Coupleur Lynx", "Lynx coupler"),
      t("Réparer « Coupleur Lynx » au repère « Bras de montage ».", "Repair the lynx coupler at Assembly arm."),
      t("« Coupleur Lynx » · Le mécanisme repart.", "Lynx coupler · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Bras rebelle » ?", "Which lead should you follow for “Rebel arm”?"),
    paths: [
      route("lift", t("Changer le module", "Swap the module"),
        t("Itinéraire retenu. Rejoins « Convoyeur de la chaîne », puis « Presse hydraulique » et termine au repère « Élévateur de modules ».", "Route chosen. Go to Assembly line conveyor, then Hydraulic press and finish at Module lift."),
        t("Le bras répond.", "The arm responds."),
        point(820, 550, "Convoyeur de la chaîne", "Assembly line conveyor"),
        point(1460, 550, "Presse hydraulique", "Hydraulic press"),
        point(410, 545, "Élévateur de modules", "Module lift")),
      route("rack", t("Réviser le harnais", "Service the harness"),
        t("Itinéraire retenu. Rejoins « Engin de manutention », puis « Bras de préhension » et termine au repère « Étagère de maintenance ».", "Route chosen. Go to Forklift, then Gripping arm and finish at Maintenance shelf."),
        t("Le porteur respire.", "The wearer breathes."),
        point(1480, 790, "Engin de manutention", "Forklift"),
        point(1120, 550, "Bras de préhension", "Gripping arm"),
        point(505, 285, "Étagère de maintenance", "Maintenance shelf"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Bras de montage » reste fragile.", "The mechanism at Assembly arm is still fragile.")]
  });
}
