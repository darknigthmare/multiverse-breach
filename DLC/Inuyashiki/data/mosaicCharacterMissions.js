// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "shinjuku-pulse", universe: "Inuyashiki", lead: "exhibit", recall: [1, 2],
    heroId: "ichiro_inuyashiki", name: "Ichiro Inuyashiki",
    itemId: "inu_healing_beam", item: { name: t("Lentille de soin", "Healing Beam Lens") },
    source: "DLC/Inuyashiki/data/expandedUniverses.js#ichiro_inuyashiki",
    sourceRefs: ["DLC/Inuyashiki/data/expandedUniverses.js#ichiro_inuyashiki", "DLC/Inuyashiki/data/expandedUniverses.js#inu_healing_beam",
      "src/game/mosaicPlaceProfiles.js#Inuyashiki"],
    contentFile: "DLC/Inuyashiki/data/mosaicCharacterMissions.js",
    title: t("Une fenêtre reste allumée", "One window stays lit"),
    premise: t("Sous la terrasse, une fenêtre bat au rythme des écrans d’alerte.", "Below the terrace a window pulses in time with the warning screens."),
    request: t("Aide-moi à distinguer un appel d’un reflet.", "Help me tell a call for help from a reflection."),
    dialogue: t("Chaque fois que les panneaux s’éteignent, je vois une lumière plus faible.", "When the signs go dark, I see a fainter light."),
    clue: t("La lentille laisse passer les faibles pulsations sous l’éclat des néons.", "The lens picks up faint pulses beneath the neon glare."),
    site: field("scan", point(620, 570, "Écran du couchant", "Sunset screen"),
      t("Relever l’intervalle entre deux annonces.", "Measure the gap between announcements."),
      t("Un appel de trois secondes persiste pendant le noir.", "A three-second call persists in the dark.")),
    question: t("Depuis quel toit guider les secours ?", "Which roof should guide the rescue?"),
    paths: [
      route("lift", t("Indiquer le monte-charge de service.", "Mark the service hoist."),
        t("L’équipe au sol atteint directement la coursive de la fenêtre.", "The ground crew reaches the window’s walkway directly."),
        t("J’entends la réponse du secouriste. Je vais l’aider à descendre.", "I hear the medic calling back. I’ll help with the descent."),
        point(820, 550, "Antenne", "Antenna"),
        point(1380, 570, "Garde-corps", "Railing"),
        point(1480, 790, "Monte-charge", "Hoist")),
      route("roof", t("Dégager l’accès par les escaliers.", "Clear the stairwell approach."),
        t("Les habitants peuvent monter à la rencontre de l’équipe.", "The residents can climb up to meet the crew."),
        t("La première famille est sur le toit. Je reste pour les suivantes.", "The first family made the roof. I’ll stay for the rest."),
        point(410, 545, "Parabole", "Dish"),
        point(510, 760, "Feux d’approche", "Approach lights"),
        point(470, 1020, "Escalier", "Stairs"))
    ],
    refused: [t("Couper tous les signaux du toit.", "Shut off every rooftop signal."),
      t("Les secours perdraient aussi leur balise.", "The rescue team would lose its beacon too.")]
  });
}
