export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-putt-putt", universe: "Putt-Putt", lead: "commission", recall: [3, 1],
    heroId: "putt_putt_putt_putt_purple_car", name: "Putt-Putt",
    itemId: "putt_putt_toolbox", item: { name: t("Boîte à outils", "Toolbox") },
    source: "DLC/PuttPutt/data/canonRosterWavePartH.js#Putt-Putt — purple car",
    sourceRefs: ["DLC/PuttPutt/data/canonRosterWavePartH.js#Putt-Putt — purple car", "DLC/PuttPutt/data/canonRosterWavePartH.js#Toolbox", "src/game/mosaicPlaceProfiles.js#Putt-Putt"],
    contentFile: "DLC/PuttPutt/data/mosaicCharacterMissions.js",
    title: t("Zoo perdu", "Lost zoo"),
    premise: t("Les visiteurs tournent.", "Visitors circle."),
    request: t("On hésite entre « Panneau animalier » et « Bassin de repos ». Retrouve la bonne piste.", "We have two leads, Animal sign and Rest pond. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Indicateur du zoo ».", "Use the exhibit to pick a lead first. Then head for Zoo sign."),
    clue: t("Un boulon rayé.", "A striped bolt."),
    site: field("repair", point(820, 550, "Flèche violette", "Purple arrow"),
      t("Réparer « Flèche violette » au repère « Indicateur du zoo ».", "Repair the purple arrow at Zoo sign."),
      t("« Flèche violette » · Le mécanisme repart.", "Purple arrow · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Zoo perdu » ?", "Which lead should you follow for “Lost zoo”?"),
    paths: [
      route("paws", t("Suivre les animaux", "Follow the animals"),
        t("Itinéraire retenu. Rejoins « Atelier de la route », puis « Station-service » et termine au repère « Panneau animalier ».", "Route chosen. Go to Roadside workshop, then Petrol station and finish at Animal sign."),
        t("Le zèbre guide.", "Zebra leads."),
        point(1300, 380, "Atelier de la route", "Roadside workshop"),
        point(490, 550, "Station-service", "Petrol station"),
        point(700, 790, "Panneau animalier", "Animal sign")),
      route("pond", t("Indiquer le bassin", "Mark the pond"),
        t("Itinéraire retenu. Rejoins « Pompe du rond-point », puis « Lavage automatique » et termine au repère « Bassin de repos ».", "Route chosen. Go to Roundabout pump, then Automatic car wash and finish at Rest pond."),
        t("Les canards arrivent.", "Ducks arrive."),
        point(980, 790, "Pompe du rond-point", "Roundabout pump"),
        point(1480, 550, "Lavage automatique", "Automatic car wash"),
        point(1150, 1030, "Bassin de repos", "Rest pond"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Indicateur du zoo » reste fragile.", "The mechanism at Zoo sign is still fragile.")]
  });
}
