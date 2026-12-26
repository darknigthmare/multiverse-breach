export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "last-ticket", universe: "House of 1000 Corpses", lead: "exhibit", recall: [1, 2],
    heroId: "baby_firefly", name: "Baby Firefly",
    itemId: "house_1000_corpses_sigil", item: { name: t("Masque de Captain Spaulding", "Captain Spaulding mask") },
    source: "DLC/HouseOf1000Corpses/data/expandedUniverses.js#baby_firefly",
    sourceRefs: ["DLC/HouseOf1000Corpses/data/expandedUniverses.js#baby_firefly", "src/game/heroes.js#house_1000_corpses_sigil", "src/game/mosaicPlaceProfiles.js#House of 1000 Corpses"],
    contentFile: "DLC/HouseOf1000Corpses/data/mosaicCharacterMissions.js",
    title: t("Un tour de trop", "One ride too many"),
    premise: t("Après la fermeture, un billet sort tout seul du guichet.", "One ticket prints itself every night after closing."),
    request: t("Bloque le pantin avant qu’il ne reprenne sa tournée.", "Stop the puppet before it makes its rounds again."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Automate sur roues ».", "The display case holds a clue. Look for Clockwork exhibit as well."),
    clue: t("Une petite dent de métal est prise dans le masque.", "A metal cog tooth is caught in the mask."),
    site: field("secure", point(820, 550, "Automate en roue libre", "Runaway automaton"),
      t("Sécuriser « Automate en roue libre » au repère « Automate sur roues ».", "Secure the runaway automaton at Clockwork exhibit."),
      t("Les roues bloquées, le pantin désigne la piste.", "With its wheels locked the puppet points to the track.")),
    question: t("Quelle piste suivre pour « Un tour de trop » ?", "Which lead should you follow for “One ride too many”?"),
    paths: [
      route("ferris", t("Remonter au manège", "Trace the ride back"),
        t("Itinéraire retenu. Rejoins « Rideau à embrasses », puis « Roulotte à guirlande » et termine au repère « Grande roue ».", "Route chosen. Go to Gathered curtains, then Bulb-lined wagon and finish at Ferris wheel."),
        t("La nacelle vide appuyait sur la commande.", "The empty gondola was pressing the switch."),
        point(1150, 1030, "Rideau à embrasses", "Gathered curtains"),
        point(1120, 550, "Roulotte à guirlande", "Bulb-lined wagon"),
        point(1480, 790, "Grande roue", "Ferris wheel")),
      route("camera", t("Revoir la bande du stand", "Review the stall footage"),
        t("Itinéraire retenu. Rejoins « Banc à dossier », puis « Stand de la foire » et termine au repère « Caméra à bobines ».", "Route chosen. Go to Slatted bench, then Fairground stall and finish at Twin-reel camera."),
        t("Sur la bande, le billet sort avant même la fermeture.", "On the tape the ticket appears before closing time."),
        point(700, 790, "Banc à dossier", "Slatted bench"),
        point(1510, 305, "Stand de la foire", "Fairground stall"),
        point(470, 1020, "Caméra à bobines", "Twin-reel camera"))
    ],
    refused: [t("Libérer les roulettes", "Release the wheels"),
      t("Il se remettrait à distribuer des billets.", "It would start handing out tickets again.")]
  });
}
