export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-choo-choo-charles", universe: "Choo-Choo Charles", lead: "exhibit", recall: [1, 2],
    heroId: "choo_choo_charles_archivist", name: "Archivist",
    itemId: "choo_choo_charles_boombox", item: { name: t("Radio-cassette", "Boombox") },
    source: "DLC/ChooChooCharles/data/canonRosterWavePartH.js#Archivist",
    sourceRefs: ["DLC/ChooChooCharles/data/canonRosterWavePartH.js#Archivist", "DLC/ChooChooCharles/data/canonRosterWavePartH.js#Boombox", "src/game/mosaicPlaceProfiles.js#Choo-Choo Charles"],
    contentFile: "DLC/ChooChooCharles/data/mosaicCharacterMissions.js",
    title: t("Rail à huit pattes", "Eight-legged rail"),
    premise: t("La locomotive répond aux araignées.", "The engine answers spiders."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Locomotive de service ».", "Help me understand what is happening near Service locomotive."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Locomotive de service ».", "The display case holds a clue. Look for Service locomotive as well."),
    clue: t("Un cri couvre la bande.", "A shriek covers the tape."),
    site: field("repair", point(990, 335, "Sifflet fêlé", "Cracked whistle"),
      t("Réparer « Sifflet fêlé » au repère « Locomotive de service ».", "Repair the cracked whistle at Service locomotive."),
      t("« Sifflet fêlé » · Le mécanisme repart.", "Cracked whistle · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Rail à huit pattes » ?", "Which lead should you follow for “Eight-legged rail”?"),
    paths: [
      route("box", t("Changer de voie", "Switch tracks"),
        t("Itinéraire retenu. Rejoins « Tender à charbon », puis « Entrée de galerie » et termine au repère « Cabine du poste ».", "Route chosen. Go to Coal tender, then Tunnel mouth and finish at Signal cabin."),
        t("Le train quitte la boucle.", "The train leaves the loop."),
        point(1300, 380, "Tender à charbon", "Coal tender"),
        point(1460, 550, "Entrée de galerie", "Tunnel mouth"),
        point(490, 550, "Cabine du poste", "Signal cabin")),
      route("semaphore", t("Faire diversion", "Distract Charles"),
        t("Itinéraire retenu. Rejoins « Château d’eau », puis « Wagon vide » et termine au repère « Signal en bout de voie ».", "Route chosen. Go to Water tower, then Empty wagon and finish at End-of-track signal."),
        t("Charles suit le faux départ.", "Charles follows the decoy."),
        point(765, 325, "Château d’eau", "Water tower"),
        point(1150, 1030, "Wagon vide", "Empty wagon"),
        point(1480, 790, "Signal en bout de voie", "End-of-track signal"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Locomotive de service » reste fragile.", "The mechanism at Service locomotive is still fragile.")]
  });
}
