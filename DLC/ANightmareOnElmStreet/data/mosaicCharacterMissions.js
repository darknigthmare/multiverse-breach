export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-anightmare-on-elm-street", universe: "A Nightmare on Elm Street", lead: "exhibit", recall: [1, 2],
    heroId: "nightmare_elm_street_nancy_thompson", name: "Nancy Thompson",
    itemId: "nightmare_elm_street_wake_up_alarm", item: { name: t("Réveil", "Wake-Up Alarm") },
    source: "DLC/ANightmareOnElmStreet/data/featuredUniversePacks.js#Nancy Thompson",
    sourceRefs: ["DLC/ANightmareOnElmStreet/data/featuredUniversePacks.js#Nancy Thompson", "DLC/ANightmareOnElmStreet/data/canonRosterWavePartM.js#Wake-Up Alarm", "src/game/mosaicPlaceProfiles.js#A Nightmare on Elm Street"],
    contentFile: "DLC/ANightmareOnElmStreet/data/mosaicCharacterMissions.js",
    title: t("Sommeil réglé", "Timed sleep"),
    premise: t("Le dortoir s’endort à midi.", "The dorm sleeps at noon."),
    request: t("Réveille les voisins avant que la chaudière ne se remette à siffler.", "Wake the neighbours before the red boiler whistles again."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Chaudière rouge ».", "The display case holds a clue. Look for Red boiler as well."),
    clue: t("La vapeur compte les secondes.", "Steam counts seconds."),
    site: field("repair", point(820, 550, "Minuterie", "Timer"),
      t("Réparer « Minuterie » au repère « Chaudière rouge ».", "Repair the timer at Red boiler."),
      t("« Minuterie » · Le mécanisme repart.", "Timer · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Sommeil réglé » ?", "Which lead should you follow for “Timed sleep”?"),
    paths: [
      route("meter", t("Réduire la pression", "Lower the pressure"),
        t("Itinéraire retenu. Rejoins « Régulateur du dortoir », puis « Boîte de purge » et termine au repère « Manomètre de sortie ».", "Route chosen. Go to Dorm regulator, then Drain box and finish at Exit pressure gauge."),
        t("La cloche repart.", "The bell rings."),
        point(620, 570, "Régulateur du dortoir", "Dorm regulator"),
        point(1480, 550, "Boîte de purge", "Drain box"),
        point(1120, 550, "Manomètre de sortie", "Exit pressure gauge")),
      route("bunk", t("Secouer les lits", "Shake the beds"),
        t("Itinéraire retenu. Rejoins « Coude percé », puis « Trémie à charbon » et termine au repère « Lits de la chaufferie ».", "Route chosen. Go to Leaking elbow, then Coal hopper and finish at Boiler room beds."),
        t("Nancy se réveille.", "Nancy wakes up."),
        point(1150, 1030, "Coude percé", "Leaking elbow"),
        point(700, 790, "Trémie à charbon", "Coal hopper"),
        point(410, 545, "Lits de la chaufferie", "Boiler room beds"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Chaudière rouge » reste fragile.", "The mechanism at Red boiler is still fragile.")]
  });
}
