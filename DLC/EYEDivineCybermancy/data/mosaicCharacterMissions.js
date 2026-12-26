export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-eyedivine-cybermancy", universe: "E.Y.E: Divine Cybermancy", lead: "field", recall: [2, 3],
    heroId: "eye_divine_culter_dei_operative", name: "Culter Dei Operative",
    itemId: "eye_divine_bosco_rifle", item: { name: t("Fusil BOSCO", "BOSCO Rifle") },
    source: "DLC/EYEDivineCybermancy/data/canonRosterWavePartH.js#Culter Dei Operative",
    sourceRefs: ["DLC/EYEDivineCybermancy/data/canonRosterWavePartH.js#Culter Dei Operative", "DLC/EYEDivineCybermancy/data/canonRosterWavePartH.js#BOSCO Rifle", "src/game/mosaicPlaceProfiles.js#E.Y.E: Divine Cybermancy"],
    contentFile: "DLC/EYEDivineCybermancy/data/mosaicCharacterMissions.js",
    title: t("Dogme fracturé", "Fractured dogma"),
    premise: t("Deux ordres se contredisent.", "Two orders clash."),
    request: t("Vérifie la piste « Sceau neuronal » et reviens me raconter ce que tu as vu.", "Check the “Neural seal” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Autel aux trois lueurs ». Il faudra comparer ton constat avec la vitrine.", "Start at Altar of three lights. Check your findings against the exhibit."),
    clue: t("Une signature mentale.", "A psychic signature."),
    site: field("beacon", point(700, 790, "Sceau neuronal", "Neural seal"),
      t("Poser « Sceau neuronal » au repère « Autel aux trois lueurs ».", "Place the neural seal at Altar of three lights."),
      t("« Sceau neuronal » · Le signal est visible depuis les deux chemins.", "Neural seal · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Dogme fracturé » ?", "Which lead should you follow for “Fractured dogma”?"),
    paths: [
      route("orb", t("Sceller le pont", "Seal the bridge"),
        t("Itinéraire retenu. Rejoins « Chœur de gauche », puis « Bassin rituel » et termine au repère « Sceau du pont ».", "Route chosen. Go to Left choir, then Ritual basin and finish at Bridge seal."),
        t("La vision cesse.", "Visions cease."),
        point(505, 285, "Chœur de gauche", "Left choir"),
        point(490, 580, "Bassin rituel", "Ritual basin"),
        point(1110, 790, "Sceau du pont", "Bridge seal")),
      route("nave", t("Réunir le conseil", "Gather the council"),
        t("Itinéraire retenu. Rejoins « Orgue de la galerie », puis « Flèches orientales » et termine au repère « Nef du quartier général ».", "Route chosen. Go to Gallery organ, then Eastern spires and finish at Headquarters nave."),
        t("Une voix demeure.", "One voice remains."),
        point(1450, 790, "Orgue de la galerie", "Gallery organ"),
        point(1460, 550, "Flèches orientales", "Eastern spires"),
        point(820, 550, "Nef du quartier général", "Headquarters nave"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Autel aux trois lueurs ».", "Witnesses need to see the signal from Altar of three lights.")]
  });
}
