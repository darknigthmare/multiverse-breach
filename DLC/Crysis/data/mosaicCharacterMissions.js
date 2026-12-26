export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-crysis", universe: "Crysis", lead: "exhibit", recall: [1, 2],
    heroId: "crysis_nomad", name: "Nomad",
    itemId: "crysis_scar", item: { name: t("SCAR", "SCAR") },
    source: "DLC/Crysis/data/canonRosterWavePartH.js#Nomad",
    sourceRefs: ["DLC/Crysis/data/canonRosterWavePartH.js#Nomad", "DLC/Crysis/data/canonRosterWavePartH.js#SCAR", "src/game/mosaicPlaceProfiles.js#Crysis"],
    contentFile: "DLC/Crysis/data/mosaicCharacterMissions.js",
    title: t("Lagon invisible", "Hidden lagoon"),
    premise: t("Une patrouille s’efface.", "A patrol fades away."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Antenne du lagon ».", "Help me understand what is happening near Lagoon antenna."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Antenne du lagon ».", "The display case holds a clue. Look for Lagoon antenna as well."),
    clue: t("Le viseur reflète la mer.", "The sight reflects the sea."),
    site: field("recover", point(505, 285, "Sonde camouflée", "Cloaked probe"),
      t("Récupérer « Sonde camouflée » au repère « Antenne du lagon ».", "Collect the cloaked probe at Lagoon antenna."),
      t("« Sonde camouflée » · Objet en main. Transporte-le jusqu’au dernier repère.", "Cloaked probe · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Lagon invisible » ?", "Which lead should you follow for “Hidden lagoon”?"),
    paths: [
      route("relay", t("Réactiver le relais", "Restore the relay"),
        t("Itinéraire retenu. Rejoins « Paquetages de largage », puis « Portique de déchargement » et termine au repère « Relais de plage ».", "Route chosen. Go to Airdrop packs, then Unloading gantry and finish at Beach relay."),
        t("Les balises réapparaissent.", "Beacons reappear."),
        point(550, 1000, "Paquetages de largage", "Airdrop packs"),
        point(410, 545, "Portique de déchargement", "Unloading gantry"),
        point(1300, 380, "Relais de plage", "Beach relay")),
      route("hangar", t("Interroger le poste", "Contact the outpost"),
        t("Itinéraire retenu. Rejoins « Palmier du récif », puis « Conteneurs du débarcadère » et termine au repère « Poste de la baie ».", "Route chosen. Go to Reef palm, then Landing containers and finish at Bayside outpost."),
        t("La patrouille confirme sa position.", "The patrol confirms its position."),
        point(1510, 305, "Palmier du récif", "Reef palm"),
        point(1280, 780, "Conteneurs du débarcadère", "Landing containers"),
        point(820, 550, "Poste de la baie", "Bayside outpost"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Sonde camouflée » doit arriver à destination.", "The cloaked probe must reach its destination.")]
  });
}
