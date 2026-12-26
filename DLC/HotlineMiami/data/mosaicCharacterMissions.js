export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-hotline-miami", universe: "Hotline Miami", lead: "exhibit", recall: [1, 2],
    heroId: "hotline_miami_jacket", name: "Jacket",
    itemId: "hotline_miami_richard_mask", item: { name: t("Masque de coq Richard", "Richard Rooster Mask") },
    source: "DLC/HotlineMiami/data/canonRosterWavePartE.js#Jacket",
    sourceRefs: ["DLC/HotlineMiami/data/canonRosterWavePartE.js#Jacket", "DLC/HotlineMiami/data/canonRosterWavePartE.js#Masque de coq Richard", "src/game/mosaicPlaceProfiles.js#Hotline Miami"],
    contentFile: "DLC/HotlineMiami/data/mosaicCharacterMissions.js",
    title: t("Appel tropical", "Tropical call"),
    premise: t("Le téléphone commande un verre.", "The phone orders drinks."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Téléphone de réception ».", "Help me understand what is happening near Reception phone."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Téléphone de réception ».", "The display case holds a clue. Look for Reception phone as well."),
    clue: t("Une plume mouillée.", "A wet feather."),
    site: field("repair", point(820, 550, "Combiné rose", "Pink handset"),
      t("Réparer « Combiné rose » au repère « Téléphone de réception ».", "Repair the pink handset at Reception phone."),
      t("« Combiné rose » · Le mécanisme repart.", "Pink handset · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Appel tropical » ?", "Which lead should you follow for “Tropical call”?"),
    paths: [
      route("bar", t("Servir au bar", "Serve at the bar"),
        t("Itinéraire retenu. Rejoins « Pouf de velours », puis « Enceinte de bal » et termine au repère « Bar de piscine ».", "Route chosen. Go to Velvet stool, then Dance speaker and finish at Pool bar."),
        t("Un inconnu paie.", "A stranger pays."),
        point(410, 545, "Pouf de velours", "Velvet stool"),
        point(505, 285, "Enceinte de bal", "Dance speaker"),
        point(1480, 550, "Bar de piscine", "Pool bar")),
      route("sofa", t("Attendre au hall", "Wait inside"),
        t("Itinéraire retenu. Rejoins « Bain du patio », puis « Palmier intérieur » et termine au repère « Banquette du hall ».", "Route chosen. Go to Patio tub, then Indoor palm and finish at Lobby bench."),
        t("La sonnerie se rapproche.", "Ringing approaches."),
        point(1450, 790, "Bain du patio", "Patio tub"),
        point(1120, 550, "Palmier intérieur", "Indoor palm"),
        point(1150, 1030, "Banquette du hall", "Lobby bench"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Téléphone de réception » reste fragile.", "The mechanism at Reception phone is still fragile.")]
  });
}
