export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-finding-frankie", universe: "Finding Frankie", lead: "exhibit", recall: [1, 2],
    heroId: "finding_frankie_lucky_contestant", name: "Lucky Contestant",
    itemId: "finding_frankie_double_jump_trainers", item: { name: t("Baskets de double saut", "Double-Jump Trainers") },
    source: "DLC/FindingFrankie/data/canonRosterWavePartI.js#Lucky Contestant",
    sourceRefs: ["DLC/FindingFrankie/data/canonRosterWavePartI.js#Lucky Contestant", "DLC/FindingFrankie/data/canonRosterWavePartI.js#Double-Jump Trainers", "src/game/mosaicPlaceProfiles.js#Finding Frankie"],
    contentFile: "DLC/FindingFrankie/data/mosaicCharacterMissions.js",
    title: t("Double détente", "Double bounce"),
    premise: t("Le deuxième saut dévie.", "Jump two drifts."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Cible de rebond ».", "Help me understand what is happening near Bounce target."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Cible de rebond ».", "The display case holds a clue. Look for Bounce target as well."),
    clue: t("Une semelle penche.", "A sole tilts."),
    site: field("beacon", point(820, 550, "Cible mousse", "Foam target"),
      t("Poser « Cible mousse » au repère « Cible de rebond ».", "Place the foam target at Bounce target."),
      t("« Cible mousse » · Le signal est visible depuis les deux chemins.", "Foam target · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Double détente » ?", "Which lead should you follow for “Double bounce”?"),
    paths: [
      route("spring", t("Rehausser le tremplin", "Raise the ramp"),
        t("Itinéraire retenu. Rejoins « Bac à mousse », puis « Roue de l’épreuve » et termine au repère « Tremplin haut ».", "Route chosen. Go to Foam pit, then Challenge wheel and finish at High springboard."),
        t("L’élan suffit.", "Momentum holds."),
        point(1300, 380, "Bac à mousse", "Foam pit"),
        point(1480, 790, "Roue de l’épreuve", "Challenge wheel"),
        point(765, 325, "Tremplin haut", "High springboard")),
      route("tramp", t("Viser plus bas", "Aim lower"),
        t("Itinéraire retenu. Rejoins « Escalier du public », puis « Tunnel souple » et termine au repère « Trampoline en contrebas ».", "Route chosen. Go to Spectator stairs, then Soft tunnel and finish at Lower trampoline."),
        t("Réception parfaite.", "Perfect landing."),
        point(550, 1000, "Escalier du public", "Spectator stairs"),
        point(490, 550, "Tunnel souple", "Soft tunnel"),
        point(1150, 1030, "Trampoline en contrebas", "Lower trampoline"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Cible de rebond ».", "Witnesses need to see the signal from Bounce target.")]
  });
}
