export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "night-shift", universe: "Re-Animator", lead: "exhibit", recall: [1, 2],
    heroId: "herbert_west", name: "Herbert West",
    itemId: "re_animator_sigil", item: { name: t("Seringue de réactif vert", "Green reagent syringe") },
    source: "DLC/ReAnimator/data/expandedUniverses.js#herbert_west",
    sourceRefs: ["DLC/ReAnimator/data/expandedUniverses.js#herbert_west", "src/game/heroes.js#re_animator_sigil", "src/game/mosaicPlaceProfiles.js#Re-Animator"],
    contentFile: "DLC/ReAnimator/data/mosaicCharacterMissions.js",
    title: t("Le patient de minuit", "The midnight patient"),
    premise: t("Le registre de garde ajoute une admission à minuit pile.", "The duty log adds an admission at midnight sharp."),
    request: t("Lis l’heure du service avant qu’une autre ligne apparaisse.", "Read the ward clock before another line appears."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Horloge du service ».", "The display case holds a clue. Look for Ward clock as well."),
    clue: t("Les graduations se reflètent sur un cadran arrêté.", "The scale reflects off a stopped clock face."),
    site: field("scan", point(1150, 1030, "Horloge de garde", "Night shift clock"),
      t("Examiner « Horloge de garde » au repère « Horloge du service ».", "Inspect the night shift clock at Ward clock."),
      t("Les secondes se répètent entre deux battements.", "The same second repeats between ticks.")),
    question: t("Quelle piste suivre pour « Le patient de minuit » ?", "Which lead should you follow for “The midnight patient”?"),
    paths: [
      route("monitor", t("Comparer l’heure au moniteur", "Compare the monitor time"),
        t("Itinéraire retenu. Rejoins « Lampe de garde », puis « Chariot vide » et termine au repère « Moniteur de garde ».", "Route chosen. Go to Green inspection lamp, then Empty trolley and finish at Duty monitor."),
        t("Le moniteur reproduisait la garde d’hier.", "The monitor was replaying yesterday’s shift."),
        point(1100, 680, "Lampe de garde", "Green inspection lamp"),
        point(1300, 380, "Chariot vide", "Empty trolley"),
        point(410, 545, "Moniteur de garde", "Duty monitor")),
      route("office", t("Vérifier le bureau de nuit", "Check the night desk"),
        t("Itinéraire retenu. Rejoins « Paravent », puis « Mallette des registres » et termine au repère « Bureau de nuit ».", "Route chosen. Go to Folding screen, then Records case and finish at Night office."),
        t("Une feuille carbone a dédoublé le registre.", "A sheet of carbon paper doubled the entries."),
        point(1480, 550, "Paravent", "Folding screen"),
        point(1450, 790, "Mallette des registres", "Records case"),
        point(1510, 305, "Bureau de nuit", "Night office"))
    ],
    refused: [t("Détruire le registre", "Destroy the log"),
      t("Le registre est notre seule preuve du décalage.", "The log is our only proof of the time shift.")]
  });
}
