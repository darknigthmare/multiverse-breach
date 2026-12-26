export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-oddworld", universe: "Oddworld", lead: "commission", recall: [3, 1],
    heroId: "oddworld_abe_possession", name: "Abe - possession",
    itemId: "oddworld_shrykull_power", item: { name: t("Shrykull Power", "Shrykull power") },
    source: "DLC/Oddworld/data/expandedUniverses.js#Oddworld",
    sourceRefs: ["DLC/Oddworld/data/expandedUniverses.js#Oddworld", "DLC/Oddworld/data/canonRosterWavePartJ.js#Shrykull Power", "src/game/mosaicPlaceProfiles.js#Oddworld"],
    contentFile: "DLC/Oddworld/data/mosaicCharacterMissions.js",
    title: t("Relève sans retour", "One-way shift"),
    premise: t("Les ouvriers suivent les crochets.", "Workers follow the hooks."),
    request: t("Détourne la relève.", "Divert the next shift."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Roue de transmission ».", "Use the exhibit to pick a lead first. Then head for Drive wheel."),
    clue: t("Des voix appellent.", "Voices call out."),
    site: field("secure", point(1150, 1030, "Courroie usée", "Worn belt"),
      t("Sécuriser « Courroie usée » au repère « Roue de transmission ».", "Secure the worn belt at Drive wheel."),
      t("La chaîne entraîne les portes.", "The chain drives the gates.")),
    question: t("Quelle piste suivre pour « Relève sans retour » ?", "Which lead should you follow for “One-way shift”?"),
    paths: [
      route("siren", t("Imiter la sirène", "Mimic the siren"),
        t("Itinéraire retenu. Rejoins « Cuve de décantation », puis « Chaîne des crochets » et termine au repère « Sirène de la relève ».", "Route chosen. Go to Settling tank, then Hook line and finish at Shift change siren."),
        t("La relève fait demi-tour.", "The shift turns back."),
        point(1480, 550, "Cuve de décantation", "Settling tank"),
        point(1480, 790, "Chaîne des crochets", "Hook line"),
        point(820, 550, "Sirène de la relève", "Shift change siren")),
      route("fence", t("Siffler le départ", "Whistle for departure"),
        t("Itinéraire retenu. Rejoins « Broyeur à mâchoires », puis « Mirador de contrôle » et termine au repère « Enclos des ouvriers ».", "Route chosen. Go to Jaw crusher, then Watchtower and finish at Workers’ pen."),
        t("Les captifs suivent Abe.", "The captives follow Abe."),
        point(1120, 550, "Broyeur à mâchoires", "Jaw crusher"),
        point(505, 285, "Mirador de contrôle", "Watchtower"),
        point(510, 550, "Enclos des ouvriers", "Workers’ pen"))
    ],
    refused: [t("Attendre la pause", "Wait for lunch"),
      t("Ils sont au menu.", "They’re on the menu.")]
  });
}
