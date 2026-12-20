// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "file-island-call", universe: "Digimon", lead: "exhibit", recall: [2, 3],
    heroId: "izzy", name: "Izzy & Tentomon",
    itemId: "digivice_relic",
    item: { name: t("Digivice Classique", "Classic Digivice"),
      inspection: t("Comparer la cadence du Digivice en vitrine aux appels du verger.", "Compare the display Digivice’s pulse with the orchard calls.") },
    source: "DLC/Digimon/data/heroes.js#izzy",
    sourceRefs: ["DLC/Digimon/data/heroes.js#izzy",
      "DLC/Digimon/data/heroes.js#digivice_relic",
      "src/game/mosaicPlaceProfiles.js#Digimon"],
    contentFile: "DLC/Digimon/data/mosaicCharacterMissions.js",
    title: t("Un appel à trois sonneries", "A three-ring call"),
    premise: t("Sur l’Île des Fichiers, les trois cabines du verger sonnent chacune à leur tour. L’appel s’interrompt dès qu’on décroche.", "On File Island the orchard phones ring one after another. Picking up cuts the call short."),
    request: t("Écoute jusqu’au bout. Tentomon a reconnu un bruit de l’autre côté du pont.", "Listen all the way through. Tentomon heard something familiar across the bridge."),
    dialogue: t("Entre deux sonneries, il y a le déclic d’un Digivice qui cherche son partenaire.", "Between rings there’s the click of a Digivice searching for its partner."),
    clue: t("Les trois sonneries forment un seul appel. Il manque le déclic qui confirme la réception.", "The three rings form a single call. The click that confirms reception is missing."),
    site: field("recover", point(820, 550, "Écouteur de contrôle", "Test receiver"),
      t("Décrocher l’écouteur de la cabine du milieu.", "Pick up the receiver in the middle booth."),
      t("Une seconde voix répète la dernière syllabe sous le grésillement.", "A second voice repeats the last syllable beneath the static."), "probe"),
    question: t("Par où renvoyer le déclic ?", "How should we send the click back?"),
    paths: [
      route("booth", t("Rétablir la liaison à la cabine du relais.", "Restore the link at the relay booth."),
        t("Les trois cabines se taisent ensemble. Deux voix se répondent sur la ligne.", "All three booths fall silent. Two voices answer each other on the line."),
        t("Tentomon a collé l’oreille au combiné. Ils se racontent déjà la journée !", "Tentomon put his ear to the phone. They’re already comparing notes on their day!"),
        point(1100, 550, "Clavier géant", "Giant keypad"),
        point(1460, 550, "Verrou numérique", "Digital lock"),
        point(1300, 380, "Cabine du relais", "Relay booth")),
      route("bridge", t("Porter l’écouteur au pont des données.", "Carry the receiver to the data bridge."),
        t("Le déclic traverse le pont et les deux appels se rejoignent près du verger.", "The click crosses the bridge and the two calls meet near the orchard."),
        t("Tu entends ce froissement ? Ils ont posé les combinés pour courir l’un vers l’autre.", "Hear that rustle? They put down the receivers to run toward each other."),
        point(550, 1000, "Fil du verger", "Orchard wire"),
        point(1240, 825, "Roue des ondes", "Signal wheel"),
        point(1560, 985, "Pont des données", "Data bridge"))
    ],
    refused: [t("Décrocher les trois combinés ensemble.", "Pick up all three phones at once."),
      t("La dernière syllabe n’aurait plus le temps de passer.", "The last syllable would never get through.")]
  });
}
