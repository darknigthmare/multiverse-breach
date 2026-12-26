export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-shakira", universe: "Shakira", lead: "exhibit", recall: [1, 2],
    heroId: "shakira_avatar", name: "Shakira Avatar",
    itemId: "shakira_sigil", item: { name: t("Foulard de hanche", "Hip Scarf") },
    source: "DLC/Shakira/data/expandedUniverses.js#shakira_avatar",
    sourceRefs: ["DLC/Shakira/data/expandedUniverses.js#shakira_avatar", "DLC/Shakira/data/loreItemOverrides.js#Foulard de hanche", "src/game/mosaicPlaceProfiles.js#Shakira"],
    contentFile: "DLC/Shakira/data/mosaicCharacterMissions.js",
    title: t("Danse en cage", "Caged dance"),
    premise: t("Le vent emporte un foulard.", "Wind steals a scarf."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Feu du toit ».", "Help me understand what is happening near Rooftop beacon."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Feu du toit ».", "The display case holds a clue. Look for Rooftop beacon as well."),
    clue: t("Le tissu accroche.", "The fabric catches."),
    site: field("beacon", point(1480, 550, "Ruban du toit", "Roof ribbon"),
      t("Poser « Ruban du toit » au repère « Feu du toit ».", "Place the roof ribbon at Rooftop beacon."),
      t("« Ruban du toit » · Le signal est visible depuis les deux chemins.", "Roof ribbon · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Danse en cage » ?", "Which lead should you follow for “Caged dance”?"),
    paths: [
      route("cage", t("Ouvrir la cage", "Open the cage"),
        t("Itinéraire retenu. Rejoins « Jardinière sur le toit », puis « Escalier de secours » et termine au repère « Cage blanche ».", "Route chosen. Go to Rooftop planter, then Fire escape and finish at White cage."),
        t("Le ruban danse.", "The ribbon dances."),
        point(1480, 790, "Jardinière sur le toit", "Rooftop planter"),
        point(550, 1000, "Escalier de secours", "Fire escape"),
        point(820, 550, "Cage blanche", "White cage")),
      route("rail", t("Suivre la brise", "Follow the breeze"),
        t("Itinéraire retenu. Rejoins « Réservoir du toit », puis « Antenne parabolique » et termine au repère « Rambarde du belvédère ».", "Route chosen. Go to Rooftop water tank, then Satellite dish and finish at Lookout railing."),
        t("Le foulard revient.", "The scarf returns."),
        point(1300, 380, "Réservoir du toit", "Rooftop water tank"),
        point(490, 550, "Antenne parabolique", "Satellite dish"),
        point(1150, 1030, "Rambarde du belvédère", "Lookout railing"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Feu du toit ».", "Witnesses need to see the signal from Rooftop beacon.")]
  });
}
