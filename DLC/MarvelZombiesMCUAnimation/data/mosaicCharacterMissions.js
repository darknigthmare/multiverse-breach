export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-marvel-zombies-mcuanimation", universe: "Marvel Zombies — MCU Animation", lead: "exhibit", recall: [1, 2],
    heroId: "marvel_zombies_mcu_ms_marvel", name: "Ms. Marvel",
    itemId: "marvel_zombies_mcu_quantum_beacon", item: { name: t("Balise quantique", "Quantum Beacon") },
    source: "DLC/MarvelZombiesMCUAnimation/data/canonRosterWavePartL.js#Ms. Marvel",
    sourceRefs: ["DLC/MarvelZombiesMCUAnimation/data/canonRosterWavePartL.js#Ms. Marvel", "DLC/MarvelZombiesMCUAnimation/data/canonRosterWavePartL.js#Quantum Beacon", "src/game/mosaicPlaceProfiles.js#Marvel Zombies — MCU Animation"],
    contentFile: "DLC/MarvelZombiesMCUAnimation/data/mosaicCharacterMissions.js",
    title: t("Carrefour quantique", "Quantum crossing"),
    premise: t("Le pont attire les rôdeurs.", "The bridge attracts walkers."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Feu de carrefour ».", "Help me understand what is happening near Traffic light."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Feu de carrefour ».", "The display case holds a clue. Look for Traffic light as well."),
    clue: t("La balise pulse.", "The beacon pulses."),
    site: field("beacon", point(470, 1020, "Feu violet", "Purple light"),
      t("Poser « Feu violet » au repère « Feu de carrefour ».", "Place the purple light at Traffic light."),
      t("« Feu violet » · Le signal est visible depuis les deux chemins.", "Purple light · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Carrefour quantique » ?", "Which lead should you follow for “Quantum crossing”?"),
    paths: [
      route("span", t("Éclairer le pont", "Light the bridge"),
        t("Itinéraire retenu. Rejoins « Taxi vide », puis « Borne d’incendie » et termine au repère « Pont de Manhattan ».", "Route chosen. Go to Empty cab, then Fire hydrant and finish at Manhattan bridge."),
        t("Kamala guide les familles.", "Kamala guides families."),
        point(410, 545, "Taxi vide", "Empty cab"),
        point(510, 760, "Borne d’incendie", "Fire hydrant"),
        point(820, 550, "Pont de Manhattan", "Manhattan bridge")),
      route("bus", t("Signaler le car", "Flag the bus"),
        t("Itinéraire retenu. Rejoins « Grille de trottoir », puis « Présentoir à journaux » et termine au repère « Car à l’arrêt ».", "Route chosen. Go to Sidewalk grate, then News rack and finish at Stopped coach."),
        t("Le chauffeur redémarre.", "The driver restarts."),
        point(1150, 1030, "Grille de trottoir", "Sidewalk grate"),
        point(1480, 790, "Présentoir à journaux", "News rack"),
        point(1100, 550, "Car à l’arrêt", "Stopped coach"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Feu de carrefour ».", "Witnesses need to see the signal from Traffic light.")]
  });
}
