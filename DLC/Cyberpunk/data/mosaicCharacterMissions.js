export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-cyberpunk", universe: "Cyberpunk", lead: "field", recall: [2, 3],
    heroId: "v_cyberpunk", name: "V",
    itemId: "cyberpunk_2077_mantis_blades", item: { name: t("Lames Mantis", "Mantis blades") },
    source: "DLC/Cyberpunk/data/expandedUniverses.js#v_cyberpunk",
    sourceRefs: ["DLC/Cyberpunk/data/expandedUniverses.js#v_cyberpunk", "DLC/Cyberpunk/data/expandedUniverses.js#Lames Mantis", "src/game/mosaicPlaceProfiles.js#Cyberpunk"],
    contentFile: "DLC/Cyberpunk/data/mosaicCharacterMissions.js",
    title: t("Service après-vente", "Aftercare"),
    premise: t("Mes lames réclament un abonnement.", "My blades demand a subscription."),
    request: t("Retrouve le revendeur.", "Trace the reseller."),
    dialogue: t("Commence par le repère « Comptoir de composants ». Il faudra comparer ton constat avec la vitrine.", "Start at Parts counter. Check your findings against the exhibit."),
    clue: t("Un numéro sous le coude.", "A serial under the elbow."),
    site: field("recover", point(1120, 550, "Puce de garantie", "Warranty chip"),
      t("Récupérer « Puce de garantie » au repère « Comptoir de composants ».", "Collect the warranty chip at Parts counter."),
      t("La puce porte deux signatures.", "The chip bears two signatures."), "probe"),
    question: t("Quelle piste suivre pour « Service après-vente » ?", "Which lead should you follow for “Aftercare”?"),
    paths: [
      route("chips", t("Exiger un échange", "Demand an exchange"),
        t("Itinéraire retenu. Rejoins « Distribution du courant », puis « Échoppe de nouilles » et termine au repère « Étal des puces ».", "Route chosen. Go to Power hub, then Noodle stall and finish at Chip stall."),
        t("Le vendeur reprend la copie.", "The dealer takes the fake back."),
        point(1480, 790, "Distribution du courant", "Power hub"),
        point(1150, 1030, "Échoppe de nouilles", "Noodle stall"),
        point(550, 1000, "Étal des puces", "Chip stall")),
      route("clinic", t("Consulter la clinique", "Visit the clinic"),
        t("Itinéraire retenu. Rejoins « Atelier des encres », puis « Halle aux poissons » et termine au repère « Clinique de nuit ».", "Route chosen. Go to Ink parlour, then Fish market hall and finish at Night clinic."),
        t("La garantie couvre la greffe.", "Warranty covers the implant."),
        point(1450, 550, "Atelier des encres", "Ink parlour"),
        point(820, 550, "Halle aux poissons", "Fish market hall"),
        point(505, 285, "Clinique de nuit", "Night clinic"))
    ],
    refused: [t("Payer deux fois", "Pay twice"),
      t("Le mois prochain aussi ?", "Next month too?")]
  });
}
