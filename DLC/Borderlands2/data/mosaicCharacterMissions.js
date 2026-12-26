export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-borderlands2", universe: "Borderlands 2", lead: "exhibit", recall: [1, 2],
    heroId: "borderlands_2_maya_phaselock", name: "Maya",
    itemId: "borderlands_2_conference_call", item: { name: t("Conference Call", "Conference Call") },
    source: "DLC/Borderlands2/data/canonRosterWavePartH.js#Maya — Phaselock",
    sourceRefs: ["DLC/Borderlands2/data/canonRosterWavePartH.js#Maya — Phaselock", "DLC/Borderlands2/data/canonRosterWavePartH.js#Conference Call", "src/game/mosaicPlaceProfiles.js#Borderlands 2"],
    contentFile: "DLC/Borderlands2/data/mosaicCharacterMissions.js",
    title: t("Glace en solde", "Ice sale"),
    premise: t("Le butin gèle en pleine chute.", "Loot freezes midair."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Foreuse de glace ».", "Help me understand what is happening near Ice drill."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Foreuse de glace ».", "The display case holds a clue. Look for Ice drill as well."),
    clue: t("Un éclat flotte encore.", "One shard still floats."),
    site: field("secure", point(1480, 550, "Foret gelé", "Frozen bit"),
      t("Sécuriser « Foret gelé » au repère « Foreuse de glace ».", "Secure the frozen bit at Ice drill."),
      t("« Foret gelé » · La voie est sûre. Les deux itinéraires sont praticables.", "Frozen bit · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Glace en solde » ?", "Which lead should you follow for “Ice sale”?"),
    paths: [
      route("furnace", t("Dégeler le coffre", "Thaw the chest"),
        t("Itinéraire retenu. Rejoins « Poste côté falaise », puis « Réacteur naufragé » et termine au repère « Forge du plateau ».", "Route chosen. Go to Cliff post, then Wrecked reactor and finish at Plateau forge."),
        t("Maya libère trois primes.", "Maya frees three bounties."),
        point(1300, 380, "Poste côté falaise", "Cliff post"),
        point(505, 285, "Réacteur naufragé", "Wrecked reactor"),
        point(1120, 550, "Forge du plateau", "Plateau forge")),
      route("crate", t("Charger les batteries", "Charge the batteries"),
        t("Itinéraire retenu. Rejoins « Poste côté côte », puis « Portes de Liar’s Berg » et termine au repère « Batteries du chantier ».", "Route chosen. Go to Coast post, then Gates of Liar’s Berg and finish at Worksite battery packs."),
        t("La foreuse recrache un coffre.", "The drill spits out a chest."),
        point(1510, 305, "Poste côté côte", "Coast post"),
        point(820, 550, "Portes de Liar’s Berg", "Gates of Liar’s Berg"),
        point(1480, 790, "Batteries du chantier", "Worksite battery packs"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Foreuse de glace » doit rester sûr.", "The route past Ice drill must stay safe.")]
  });
}
