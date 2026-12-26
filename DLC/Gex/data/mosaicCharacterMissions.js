export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-gex", universe: "Gex", lead: "field", recall: [2, 3],
    heroId: "gex_gex", name: "Gex",
    itemId: "gex_red_remote", item: { name: t("Télécommande rouge", "Red Remote") },
    source: "DLC/Gex/data/canonRosterWavePartE.js#Gex",
    sourceRefs: ["DLC/Gex/data/canonRosterWavePartE.js#Gex", "DLC/Gex/data/canonRosterWavePartE.js#Télécommande rouge", "src/game/mosaicPlaceProfiles.js#Gex"],
    contentFile: "DLC/Gex/data/mosaicCharacterMissions.js",
    title: t("Zapping sauvage", "Wild surfing"),
    premise: t("Les chaînes changent seules.", "Channels switch themselves."),
    request: t("Vérifie la piste « Sélecteur rouge » et reviens me raconter ce que tu as vu.", "Check the “Red dial” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Parabole ». Il faudra comparer ton constat avec la vitrine.", "Start at Satellite dish. Check your findings against the exhibit."),
    clue: t("Un bouton colle.", "One button sticks."),
    site: field("repair", point(1300, 380, "Sélecteur rouge", "Red dial"),
      t("Réparer « Sélecteur rouge » au repère « Parabole ».", "Repair the red dial at Satellite dish."),
      t("« Sélecteur rouge » · Le mécanisme repart.", "Red dial · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Zapping sauvage » ?", "Which lead should you follow for “Wild surfing”?"),
    paths: [
      route("wall", t("Bloquer le canal", "Lock the channel"),
        t("Itinéraire retenu. Rejoins « Caméra de studio », puis « Micro sur pied » et termine au repère « Mur de chaînes ».", "Route chosen. Go to Studio camera, then Standing microphone and finish at Wall of TVs."),
        t("Gex retrouve son émission.", "Gex finds his show."),
        point(1150, 1030, "Caméra de studio", "Studio camera"),
        point(1480, 790, "Micro sur pied", "Standing microphone"),
        point(820, 550, "Mur de chaînes", "Wall of TVs")),
      route("switch", t("Mixer les chaînes", "Mix the channels"),
        t("Itinéraire retenu. Rejoins « Antenne », puis « Cassette vidéo » et termine au repère « Table de mixage ».", "Route chosen. Go to Antenna, then Video tape and finish at Mixer."),
        t("La météo présente le sport.", "Weather hosts sports."),
        point(765, 325, "Antenne", "Antenna"),
        point(410, 545, "Cassette vidéo", "Video tape"),
        point(550, 1000, "Table de mixage", "Mixer"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Parabole » reste fragile.", "The mechanism at Satellite dish is still fragile.")]
  });
}
