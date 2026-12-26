export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-steins-gate", universe: "Steins;Gate", lead: "field", recall: [2, 3],
    heroId: "rintaro_okabe", name: "Rintaro Okabe",
    itemId: "steins_gate_sigil", item: { name: t("PhoneWave (nom provisoire)", "PhoneWave (name subject to change)") },
    source: "DLC/SteinsGate/data/expandedUniverses.js#Steins;Gate",
    sourceRefs: ["DLC/SteinsGate/data/expandedUniverses.js#Steins;Gate", "DLC/SteinsGate/data/loreItemOverrides.js#PhoneWave (nom provisoire)", "src/game/mosaicPlaceProfiles.js#Steins;Gate"],
    contentFile: "DLC/SteinsGate/data/mosaicCharacterMissions.js",
    title: t("Banane témoin", "Control banana"),
    premise: t("Une banane retrouve son régime.", "A banana rejoins its bunch."),
    request: t("Consigne son état.", "Record its condition."),
    dialogue: t("Commence par le repère « Récepteur des ondes ». Il faudra comparer ton constat avec la vitrine.", "Start at Wave receiver. Check your findings against the exhibit."),
    clue: t("La porte colle.", "The door sticks."),
    site: field("repair", point(1120, 550, "Minuteur décalé", "Offset timer"),
      t("Réparer « Minuteur décalé » au repère « Récepteur des ondes ».", "Repair the offset timer at Wave receiver."),
      t("La pulpe devient verte.", "The pulp turns green.")),
    question: t("Quelle piste suivre pour « Banane témoin » ?", "Which lead should you follow for “Control banana”?"),
    paths: [
      route("clock", t("Comparer les fruits", "Compare fruit"),
        t("Itinéraire retenu. Rejoins « Banc de test », puis « Antenne du marché » et termine au repère « Laboratoire des horloges ».", "Route chosen. Go to Test bench, then Market aerial and finish at Clock lab."),
        t("La peau seule reste intacte.", "Only the peel stays intact."),
        point(550, 1000, "Banc de test", "Test bench"),
        point(490, 550, "Antenne du marché", "Market aerial"),
        point(820, 550, "Laboratoire des horloges", "Clock lab")),
      route("receiver", t("Mesurer les ondes", "Measure the waves"),
        t("Itinéraire retenu. Rejoins « Rambarde du toit sud », puis « Relais du tournant » et termine au repère « Parabole de poche ».", "Route chosen. Go to South roof railing, then Bend relay and finish at Pocket dish."),
        t("La gelée vibre encore.", "The jelly still vibrates."),
        point(1460, 790, "Rambarde du toit sud", "South roof railing"),
        point(1300, 380, "Relais du tournant", "Bend relay"),
        point(1150, 1030, "Parabole de poche", "Pocket dish"))
    ],
    refused: [t("Goûter le fruit", "Taste it"),
      t("Échantillon unique !", "Only sample!")]
  });
}
