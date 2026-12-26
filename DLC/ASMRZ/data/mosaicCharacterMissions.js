export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-asmrz", universe: "ASMRZ", lead: "field", recall: [2, 3],
    heroId: "asmrz_avatar", name: "TANAKA",
    itemId: "asmrz_sigil", item: { name: t("Microphone de majordome", "Butler Microphone") },
    source: "DLC/ASMRZ/data/expandedUniverses.js#asmrz_avatar",
    sourceRefs: ["DLC/ASMRZ/data/expandedUniverses.js#asmrz_avatar", "DLC/ASMRZ/data/loreItemOverrides.js#Microphone de majordome", "src/game/mosaicPlaceProfiles.js#ASMRZ"],
    contentFile: "DLC/ASMRZ/data/mosaicCharacterMissions.js",
    title: t("Service suspendu", "Floating service"),
    premise: t("Le thé refuse de descendre.", "Tea refuses to descend."),
    request: t("Vérifie la piste « Balancier » et reviens me raconter ce que tu as vu.", "Check the “Pendulum” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Horloge à balancier ». Il faudra comparer ton constat avec la vitrine.", "Start at Pendulum clock. Check your findings against the exhibit."),
    clue: t("Chaque tic soulève la chaise.", "Each tick lifts the chair."),
    site: field("repair", point(510, 550, "Balancier", "Pendulum"),
      t("Réparer « Balancier » au repère « Horloge à balancier ».", "Repair the pendulum at Pendulum clock."),
      t("« Balancier » · Le mécanisme repart.", "Pendulum · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Service suspendu » ?", "Which lead should you follow for “Floating service”?"),
    paths: [
      route("seat", t("Freiner la chaise", "Brake the chair"),
        t("Itinéraire retenu. Rejoins « Fronton du manoir », puis « Rideau à embrasses » et termine au repère « Chaise en lévitation ».", "Route chosen. Go to Mansion pediment, then Gathered curtains and finish at Floating chair."),
        t("Service à hauteur humaine.", "Service at eye level."),
        point(820, 550, "Fronton du manoir", "Mansion pediment"),
        point(1510, 305, "Rideau à embrasses", "Gathered curtains"),
        point(1150, 1030, "Chaise en lévitation", "Floating chair")),
      route("piano", t("Accorder le piano", "Tune the piano"),
        t("Itinéraire retenu. Rejoins « Escalier à sept marches », puis « Rayons de manuels » et termine au repère « Piano droit ».", "Route chosen. Go to Seven steps, then Handbook shelves and finish at Upright piano."),
        t("Les tasses redescendent.", "Cups descend."),
        point(700, 790, "Escalier à sept marches", "Seven steps"),
        point(470, 1020, "Rayons de manuels", "Handbook shelves"),
        point(1300, 380, "Piano droit", "Upright piano"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Horloge à balancier » reste fragile.", "The mechanism at Pendulum clock is still fragile.")]
  });
}
