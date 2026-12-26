export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-interstellar-marines", universe: "Interstellar Marines", lead: "exhibit", recall: [1, 2],
    heroId: "interstellar_marines_marine_rifleman_armure_ito", name: "Marine Rifleman",
    itemId: "interstellar_marines_ito_tactical_helmet", item: { name: t("Casque tactique ITO", "ITO Tactical Helmet") },
    source: "DLC/InterstellarMarines/data/canonRosterWavePartJ.js#Marine Rifleman - armure ITO",
    sourceRefs: ["DLC/InterstellarMarines/data/canonRosterWavePartJ.js#Marine Rifleman - armure ITO", "DLC/InterstellarMarines/data/canonRosterWavePartJ.js#ITO Tactical Helmet", "src/game/mosaicPlaceProfiles.js#Interstellar Marines"],
    contentFile: "DLC/InterstellarMarines/data/mosaicCharacterMissions.js",
    title: t("Exercice blanc", "Blank drill"),
    premise: t("La simulation oublie un soldat.", "Simulation skips one soldier."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Capteur de passage ».", "Help me understand what is happening near Motion sensor."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Capteur de passage ».", "The display case holds a clue. Look for Motion sensor as well."),
    clue: t("Le casque affiche zéro.", "Helmet reads zero."),
    site: field("beacon", point(1120, 550, "Borne ITO", "ITO post"),
      t("Poser « Borne ITO » au repère « Capteur de passage ».", "Place the ito post at Motion sensor."),
      t("« Borne ITO » · Le signal est visible depuis les deux chemins.", "ITO post · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Exercice blanc » ?", "Which lead should you follow for “Blank drill”?"),
    paths: [
      route("armour", t("Rejouer le couloir", "Rerun the corridor"),
        t("Itinéraire retenu. Rejoins « Banc de tir », puis « Casiers d’épreuve » et termine au repère « Cloisons mobiles ».", "Route chosen. Go to Firing bench, then Training crates and finish at Moving partitions."),
        t("Le capteur compte enfin.", "The sensor counts."),
        point(1480, 550, "Banc de tir", "Firing bench"),
        point(505, 285, "Casiers d’épreuve", "Training crates"),
        point(510, 550, "Cloisons mobiles", "Moving partitions")),
      route("panel", t("Corriger le score", "Correct the score"),
        t("Itinéraire retenu. Rejoins « Ascenseur de la galerie », puis « Galerie d’exercice » et termine au repère « Pupitre de contrôle ».", "Route chosen. Go to Range lift, then Training range and finish at Control panel."),
        t("Le tableau affiche complet.", "Roster full."),
        point(1150, 1030, "Ascenseur de la galerie", "Range lift"),
        point(820, 550, "Galerie d’exercice", "Training range"),
        point(1300, 380, "Pupitre de contrôle", "Control panel"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Capteur de passage ».", "Witnesses need to see the signal from Motion sensor.")]
  });
}
