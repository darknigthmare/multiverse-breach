export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-nemesis-awaken-realms", universe: "Nemesis — Awaken Realms", lead: "commission", recall: [3, 1],
    heroId: "nemesis_awaken_realms_soldier", name: "Soldier",
    itemId: "nemesis_awaken_realms_noise_marker", item: { name: t("Marqueur de bruit", "Noise Marker") },
    source: "DLC/NemesisAwakenRealms/data/canonRosterWavePartG.js#Soldier",
    sourceRefs: ["DLC/NemesisAwakenRealms/data/canonRosterWavePartG.js#Soldier", "DLC/NemesisAwakenRealms/data/canonRosterWavePartG.js#Noise Marker", "src/game/mosaicPlaceProfiles.js#Nemesis — Awaken Realms"],
    contentFile: "DLC/NemesisAwakenRealms/data/mosaicCharacterMissions.js",
    title: t("Bruit de coque", "Hull noise"),
    premise: t("Le conduit gratte.", "The vent scratches."),
    request: t("On hésite entre « Écran des alarmes » et « Sas octogonal ». Retrouve la bonne piste.", "We have two leads, Alarm display and Octagonal airlock. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Évent envahi ».", "Use the exhibit to pick a lead first. Then head for Infested vent."),
    clue: t("Trois coups sourds.", "Three knocks."),
    site: field("beacon", point(1510, 305, "Jeton sonore", "Noise token"),
      t("Poser « Jeton sonore » au repère « Évent envahi ».", "Place the noise token at Infested vent."),
      t("« Jeton sonore » · Le signal est visible depuis les deux chemins.", "Noise token · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Bruit de coque » ?", "Which lead should you follow for “Hull noise”?"),
    paths: [
      route("screen", t("Localiser le bruit", "Trace the noise"),
        t("Itinéraire retenu. Rejoins « Moniteur cardiaque », puis « Tubes de secours » et termine au repère « Écran des alarmes ».", "Route chosen. Go to Vital signs monitor, then Emergency tubes and finish at Alarm display."),
        t("L’écran marque l’intrus.", "The screen marks an intruder."),
        point(1120, 550, "Moniteur cardiaque", "Vital signs monitor"),
        point(1150, 1030, "Tubes de secours", "Emergency tubes"),
        point(470, 1020, "Écran des alarmes", "Alarm display")),
      route("lock", t("Condamner le sas", "Seal the airlock"),
        t("Itinéraire retenu. Rejoins « Capsules d’hibernation », puis « Cartouches de verre » et termine au repère « Sas octogonal ».", "Route chosen. Go to Hibernation pods, then Glass cartridges and finish at Octagonal airlock."),
        t("Le bruit s’éloigne.", "Scratching fades."),
        point(820, 550, "Capsules d’hibernation", "Hibernation pods"),
        point(505, 285, "Cartouches de verre", "Glass cartridges"),
        point(510, 550, "Sas octogonal", "Octagonal airlock"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Évent envahi ».", "Witnesses need to see the signal from Infested vent.")]
  });
}
