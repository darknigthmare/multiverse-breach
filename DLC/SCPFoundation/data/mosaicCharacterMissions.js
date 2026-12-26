export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-scpfoundation", universe: "SCP Foundation", lead: "commission", recall: [3, 1],
    heroId: "mtf_commander_scp", name: "MTF Epsilon-11 Operative",
    itemId: "scp_foundation_containment_foam", item: { name: t("Bonbonne de mousse de confinement", "Containment foam cylinder") },
    source: "DLC/SCPFoundation/data/expandedUniverses.js#mtf_commander_scp",
    sourceRefs: ["DLC/SCPFoundation/data/expandedUniverses.js#mtf_commander_scp", "DLC/SCPFoundation/data/canonRosterWavePartB.js#Bonbonne de mousse de confinement", "src/game/mosaicPlaceProfiles.js#SCP Foundation"],
    contentFile: "DLC/SCPFoundation/data/mosaicCharacterMissions.js",
    title: t("Douze bis", "Twelve B"),
    premise: t("Deux cellules portent le même numéro.", "Two cells share a number."),
    request: t("Isole la copie.", "Isolate the copy."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Cellule 12 ».", "Use the exhibit to pick a lead first. Then head for Cell 12."),
    clue: t("La mousse durcit à rebours.", "Foam hardens backwards."),
    site: field("secure", point(1510, 305, "Joint de cellule", "Cell seal"),
      t("Sécuriser « Joint de cellule » au repère « Cellule 12 ».", "Secure the cell seal at Cell 12."),
      t("Le joint se répète.", "The seal repeats.")),
    question: t("Quelle piste suivre pour « Douze bis » ?", "Which lead should you follow for “Twelve B”?"),
    paths: [
      route("airlock", t("Fermer le bloc", "Seal the block"),
        t("Itinéraire retenu. Rejoins « Surveillance de la traverse », puis « Dossiers du retour » et termine au repère « Bloc de confinement 19 ».", "Route chosen. Go to Crossing monitor, then Return files and finish at Containment block 19."),
        t("La porte supplémentaire disparaît.", "The extra door disappears."),
        point(1300, 380, "Surveillance de la traverse", "Crossing monitor"),
        point(550, 1000, "Dossiers du retour", "Return files"),
        point(820, 550, "Bloc de confinement 19", "Containment block 19")),
      route("guard", t("Compter les accès", "Count entrances"),
        t("Itinéraire retenu. Rejoins « Admission 04 », puis « Archives de la cellule » et termine au repère « Console de garde ».", "Route chosen. Go to Intake 04, then Cell archives and finish at Guard console."),
        t("Un écran duplique la cellule.", "One monitor duplicates the cell."),
        point(490, 550, "Admission 04", "Intake 04"),
        point(1120, 550, "Archives de la cellule", "Cell archives"),
        point(1480, 550, "Console de garde", "Guard console"))
    ],
    refused: [t("Entrer dans les deux", "Enter both"),
      t("Un seul agent enregistré.", "Only one agent registered.")]
  });
}
