export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-evolve", universe: "Evolve", lead: "commission", recall: [3, 1],
    heroId: "evolve_markov", name: "Markov",
    itemId: "evolve_lightning_gun", item: { name: t("Canon électrique", "Lightning Gun") },
    source: "DLC/Evolve/data/canonRosterWavePartH.js#Markov",
    sourceRefs: ["DLC/Evolve/data/canonRosterWavePartH.js#Markov", "DLC/Evolve/data/canonRosterWavePartH.js#Lightning Gun", "src/game/mosaicPlaceProfiles.js#Evolve"],
    contentFile: "DLC/Evolve/data/mosaicCharacterMissions.js",
    title: t("Prédateur furtif", "Stealth predator"),
    premise: t("Une empreinte grandit.", "One print grows."),
    request: t("On hésite entre « Plante de la décharge » et « Pompe de transfert ». Retrouve la bonne piste.", "We have two leads, Dump plant and Transfer pump. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Échantillonneur ».", "Use the exhibit to pick a lead first. Then head for Sampler."),
    clue: t("La charge diminue.", "Charge falls."),
    site: field("recover", point(1150, 1030, "Sonde thermique", "Heat probe"),
      t("Récupérer « Sonde thermique » au repère « Échantillonneur ».", "Collect the heat probe at Sampler."),
      t("« Sonde thermique » · Objet en main. Transporte-le jusqu’au dernier repère.", "Heat probe · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Prédateur furtif » ?", "Which lead should you follow for “Stealth predator”?"),
    paths: [
      route("pollen", t("Observer la plante", "Observe the plant"),
        t("Itinéraire retenu. Rejoins « Conduit de dérivation », puis « Première chaudière » et termine au repère « Plante de la décharge ».", "Route chosen. Go to Bypass duct, then First boiler and finish at Dump plant."),
        t("Une mue tombe.", "A skin drops."),
        point(490, 580, "Conduit de dérivation", "Bypass duct"),
        point(505, 285, "Première chaudière", "First boiler"),
        point(550, 1000, "Plante de la décharge", "Dump plant")),
      route("pump", t("Suivre la chaleur", "Trace the heat"),
        t("Itinéraire retenu. Rejoins « Cuves de fermentation », puis « Échappement triple » et termine au repère « Pompe de transfert ».", "Route chosen. Go to Fermentation tanks, then Triple exhaust and finish at Transfer pump."),
        t("Le monstre évolue.", "The monster evolves."),
        point(820, 550, "Cuves de fermentation", "Fermentation tanks"),
        point(1460, 790, "Échappement triple", "Triple exhaust"),
        point(1300, 380, "Pompe de transfert", "Transfer pump"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Sonde thermique » doit arriver à destination.", "The heat probe must reach its destination.")]
  });
}
