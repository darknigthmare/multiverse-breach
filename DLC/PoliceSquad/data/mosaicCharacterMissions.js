// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "stolen-stamp", universe: "Police Squad", lead: "field", recall: [2, 3],
    heroId: "frank_drebin", name: "Frank Drebin",
    itemId: "drebin_badge", item: { name: t("Plaque de Drebin", "Drebin’s badge") },
    source: "DLC/PoliceSquad/data/expandedUniverses.js#frank_drebin",
    sourceRefs: ["DLC/PoliceSquad/data/expandedUniverses.js#frank_drebin", "DLC/PoliceSquad/data/expandedUniverses.js#drebin_badge", "src/game/mosaicPlaceProfiles.js#Police Squad"],
    contentFile: "DLC/PoliceSquad/data/mosaicCharacterMissions.js",
    title: t("Le tampon témoin", "The witness stamp"),
    premise: t("Un dossier porte le cachet du lendemain.", "A case file bears tomorrow’s stamp."),
    request: t("Interroge le tampon. Pour une fois, il laisse une empreinte lisible.", "Question the stamp. For once we have a legible print."),
    dialogue: t("Commence par le repère « Tampon géant ». La vitrine permettra de vérifier ton intuition.", "Start at Oversized stamp. The exhibit will let you test your theory."),
    clue: t("La plaque a laissé une empreinte sur le bon de dépôt.", "The badge left a mark on the deposit slip."),
    site: field("recover", point(1100, 680, "Tampon officiel", "Official stamp"),
      t("Récupérer « Tampon officiel » au repère « Tampon géant ».", "Collect the official stamp at Oversized stamp."),
      t("Tu emportes « Tampon officiel ». La pièce en vitrine reste sur place.", "You take the official stamp. The exhibit stays in its case."), "probe"),
    question: t("Quelle piste suivre pour « Le tampon témoin » ?", "Which lead should you follow for “The witness stamp”?"),
    paths: [
      route("evidence", t("Rectifier le registre des pièces", "Correct the evidence ledger"),
        t("Le trajet passe par « Beignet des inspecteurs » et prend fin au repère « Bureau des pièces à conviction ».", "The route passes Glazed doughnut and ends at Evidence desk."),
        t("La pièce à conviction était le tampon.", "The stamp itself was the evidence."),
        point(550, 1000, "Casiers jumeaux", "Twin lockers"),
        point(1150, 1030, "Beignet des inspecteurs", "Glazed doughnut"),
        point(820, 550, "Bureau des pièces à conviction", "Evidence desk")),
      route("lineup", t("Présenter le tampon au témoin", "Show the stamp to the witness"),
        t("Le trajet passe par « Visionneuse » et prend fin au repère « Toise de travers ».", "The route passes Film viewer and ends at Crooked height chart."),
        t("Le témoin reconnaît le guichetier.", "The witness recognises the clerk."),
        point(490, 550, "Standard enseveli", "Buried switchboard"),
        point(1510, 305, "Visionneuse", "Film viewer"),
        point(1300, 380, "Toise de travers", "Crooked height chart"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Tampon officiel ».", "The case must stay intact. Use the official stamp instead.")]
  });
}
