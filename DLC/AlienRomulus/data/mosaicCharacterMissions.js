export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-alien-romulus", universe: "Alien: Romulus", lead: "commission", recall: [3, 1],
    heroId: "rain_romulus", name: "Rain Carradine",
    itemId: "romulus_pulse_carbine", item: { name: t("Carabine pulse", "Pulse rifle") },
    source: "DLC/AlienRomulus/data/expandedUniverses.js#rain_romulus",
    sourceRefs: ["DLC/AlienRomulus/data/expandedUniverses.js#rain_romulus", "DLC/AlienRomulus/data/expandedUniverses.js#romulus_pulse_carbine", "src/game/mosaicPlaceProfiles.js#Alien: Romulus"],
    contentFile: "DLC/AlienRomulus/data/mosaicCharacterMissions.js",
    title: t("Une seconde de pesanteur", "One second of gravity"),
    premise: t("Le fret remonte à chaque panne.", "Cargo rises with every outage."),
    request: t("Empêche une collision au redémarrage.", "Prevent a crash when gravity returns."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Puits de fret ».", "Use the exhibit to pick a lead first. Then head for Cargo shaft."),
    clue: t("La sangle est effilochée.", "The sling is frayed."),
    site: field("secure", point(820, 550, "Câble flottant", "Drifting cable"),
      t("Sécuriser « Câble flottant » au repère « Puits de fret ».", "Secure the drifting cable at Cargo shaft."),
      t("Le câble tient par un fil.", "A single strand holds the cable.")),
    question: t("Quelle piste suivre pour « Une seconde de pesanteur » ?", "Which lead should you follow for “One second of gravity”?"),
    paths: [
      route("strap", t("Rembobiner le câble", "Reel in the cable"),
        t("Itinéraire retenu. Rejoins « Palette du pont supérieur », puis « Treuils de transfert » et termine au repère « Dévidoirs du module B ».", "Route chosen. Go to Upper deck pallet, then Transfer winches and finish at Module B reels."),
        t("Le fret descend en douceur.", "The cargo descends gently."),
        point(505, 285, "Palette du pont supérieur", "Upper deck pallet"),
        point(510, 550, "Treuils de transfert", "Transfer winches"),
        point(1100, 550, "Dévidoirs du module B", "Module B reels")),
      route("clamp", t("Bloquer la palette", "Pin the pallet"),
        t("Itinéraire retenu. Rejoins « Rappel des harnais », puis « Poste de contrôle 02 » et termine au repère « Palette de retenue ».", "Route chosen. Go to Harness recall, then Checkpoint 02 and finish at Restraint pallet."),
        t("Les caisses restent au sol.", "The crates stay put."),
        point(1150, 1030, "Rappel des harnais", "Harness recall"),
        point(1460, 550, "Poste de contrôle 02", "Checkpoint 02"),
        point(1450, 790, "Palette de retenue", "Restraint pallet"))
    ],
    refused: [t("Couper le câble", "Cut the cable"),
      t("La charge partirait à la dérive.", "The load would drift away.")]
  });
}
