// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "resaca-buoyant", universe: "Tail Concerto", lead: "field", recall: [2, 3],
    heroId: "tail_concerto_waffle", name: "Waffle Ryebread",
    itemId: "tail_concerto_bubble_blaster", item: { name: t("Lanceur de bulles", "Bubble Blaster") },
    source: "DLC/TailConcerto/data/canonRosterWavePartF.js#tail_concerto_waffle",
    sourceRefs: ["DLC/TailConcerto/data/canonRosterWavePartF.js#tail_concerto_waffle", "DLC/TailConcerto/data/canonRosterWavePartF.js#tail_concerto_bubble_blaster",
      "src/game/mosaicPlaceProfiles.js#Tail Concerto"],
    contentFile: "DLC/TailConcerto/data/mosaicCharacterMissions.js",
    title: t("Le quai qui monte", "The rising dock"),
    premise: t("Un quai de Resaca monte au-dessus des amarres du dirigeable.", "A Resaca dock is rising above the airship moorings."),
    request: t("Vérifie ce qui soulève le ponton sans effrayer les passagers.", "Find what’s lifting the dock without scaring the passengers."),
    dialogue: t("On a déjà déchargé les caisses. Le ponton continue de monter.", "We unloaded the crates already. The dock is still rising."),
    clue: t("Une bulle du lanceur peut rester coincée sous un plancher fermé.", "A bubble from the launcher can get trapped under a sealed deck."),
    site: field("recover", point(1100, 550, "Crochet d’amarre", "Mooring hook"),
      t("Décrocher la pince de secours.", "Release the spare clamp."),
      t("Une rangée de bulles tire sur le dessous des lattes.", "A row of bubbles pulls at the underside of the boards."), "brace"),
    question: t("Où relâcher la pression ?", "Where should we release the pressure?"),
    paths: [
      route("bow", t("Soulever la grille du quai ouest.", "Lift the west dock grate."),
        t("Les bulles remontent une à une devant l’avion.", "Bubbles rise one by one in front of the plane."),
        t("Le ponton est de nouveau à hauteur de marche. Les petits montent seuls.", "The dock is level again. The little ones can board on their own."),
        point(820, 550, "Dirigeable", "Airship"),
        point(560, 580, "Avion", "Plane"),
        point(410, 545, "Quai ouest", "West dock")),
      route("bags", t("Ouvrir la trappe aux bagages.", "Open the baggage hatch."),
        t("La dernière bulle dépose une valise sur le comptoir.", "The final bubble sets a suitcase on the counter."),
        t("Et voilà la valise qu’on cherchait depuis le premier départ.", "There’s the suitcase we’ve been looking for since the first flight."),
        point(980, 790, "Billets", "Tickets"),
        point(1480, 790, "Douane", "Customs"),
        point(1560, 985, "Bagages", "Baggage"))
    ],
    refused: [t("Larguer les amarres du dirigeable.", "Cast off the airship."),
      t("Il emporterait les passagers et le quai avec lui.", "It would take the passengers and the dock with it.")]
  });
}
