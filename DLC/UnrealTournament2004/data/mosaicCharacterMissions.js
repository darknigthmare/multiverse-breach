export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-unreal-tournament2004", universe: "Unreal Tournament 2004", lead: "commission", recall: [3, 1],
    heroId: "unreal_tournament_2004_gorge", name: "Gorge",
    itemId: "unreal_tournament_2004_shock_rifle", item: { name: t("Fusil Shock", "Shock Rifle") },
    source: "DLC/UnrealTournament2004/data/canonRosterWavePartG.js#Gorge",
    sourceRefs: ["DLC/UnrealTournament2004/data/canonRosterWavePartG.js#Gorge", "DLC/UnrealTournament2004/data/canonRosterWavePartG.js#Shock Rifle", "src/game/mosaicPlaceProfiles.js#Unreal Tournament 2004"],
    contentFile: "DLC/UnrealTournament2004/data/mosaicCharacterMissions.js",
    title: t("Sirène d’atelier", "Workshop siren"),
    premise: t("La sirène couvre le départ.", "The siren masks kickoff."),
    request: t("On hésite entre « Pont roulant » et « Sirène de l’atelier ». Retrouve la bonne piste.", "We have two leads, Overhead crane and Workshop siren. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Extracteur mural ».", "Use the exhibit to pick a lead first. Then head for Wall fan."),
    clue: t("Une vibration continue.", "Continuous vibration."),
    site: field("recover", point(1300, 380, "Turbine murale", "Wall turbine"),
      t("Récupérer « Turbine murale » au repère « Extracteur mural ».", "Collect the wall turbine at Wall fan."),
      t("« Turbine murale » · Objet en main. Transporte-le jusqu’au dernier repère.", "Wall turbine · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Sirène d’atelier » ?", "Which lead should you follow for “Workshop siren”?"),
    paths: [
      route("crane", t("Arrêter le pont", "Stop the crane"),
        t("Itinéraire retenu. Rejoins « Chaudière couchée », puis « Atelier des verrières » et termine au repère « Pont roulant ».", "Route chosen. Go to Horizontal boiler, then Workshop with tall windows and finish at Overhead crane."),
        t("Le grondement cesse.", "Rumbling stops."),
        point(550, 1000, "Chaudière couchée", "Horizontal boiler"),
        point(765, 325, "Atelier des verrières", "Workshop with tall windows"),
        point(1100, 550, "Pont roulant", "Overhead crane")),
      route("siren", t("Relancer le signal", "Restart the signal"),
        t("Itinéraire retenu. Rejoins « Cheminée haute », puis « Bureaux vitrés » et termine au repère « Sirène de l’atelier ».", "Route chosen. Go to Tall chimney, then Glass offices and finish at Workshop siren."),
        t("Gorge prend le départ.", "Gorge starts."),
        point(505, 285, "Cheminée haute", "Tall chimney"),
        point(1480, 790, "Bureaux vitrés", "Glass offices"),
        point(1480, 550, "Sirène de l’atelier", "Workshop siren"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Turbine murale » doit arriver à destination.", "The wall turbine must reach its destination.")]
  });
}
