export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-attack-on-titan", universe: "Attack on Titan", lead: "field", recall: [2, 3],
    heroId: "eren_yeager", name: "Eren Yeager",
    itemId: "aot_odm_gear", item: { name: t("Équipement tridimensionnel", "Omnidirectional mobility gear") },
    source: "DLC/AttackOnTitan/data/expandedUniverses.js#eren_yeager",
    sourceRefs: ["DLC/AttackOnTitan/data/expandedUniverses.js#eren_yeager", "DLC/AttackOnTitan/data/expandedUniverses.js#aot_odm_gear", "src/game/mosaicPlaceProfiles.js#Attack on Titan"],
    contentFile: "DLC/AttackOnTitan/data/mosaicCharacterMissions.js",
    title: t("La dernière nacelle", "The last gondola"),
    premise: t("Une famille attend sur la herse.", "A family waits on the portcullis."),
    request: t("Organise leur descente.", "Arrange their descent."),
    dialogue: t("Commence par le repère « Châtelet des chaînes ». Il faudra comparer ton constat avec la vitrine.", "Start at Chain gatehouse. Check your findings against the exhibit."),
    clue: t("Le grappin porte des copeaux.", "The hook carries shavings."),
    site: field("secure", point(820, 550, "Maillon ouvert", "Open link"),
      t("Sécuriser « Maillon ouvert » au repère « Châtelet des chaînes ».", "Secure the open link at Chain gatehouse."),
      t("La chaîne racle le plancher.", "The chain scrapes the floor.")),
    question: t("Quelle piste suivre pour « La dernière nacelle » ?", "Which lead should you follow for “The last gondola”?"),
    paths: [
      route("market", t("Tendre une toile", "Stretch a safety net"),
        t("Itinéraire retenu. Rejoins « Roseraie de la garnison », puis « Grenier des quais » et termine au repère « Halle des évacués ».", "Route chosen. Go to Garrison rose garden, then Dock granary and finish at Evacuation hall."),
        t("Les enfants sautent les premiers.", "The children jump first."),
        point(1150, 1030, "Roseraie de la garnison", "Garrison rose garden"),
        point(550, 1000, "Grenier des quais", "Dock granary"),
        point(510, 550, "Halle des évacués", "Evacuation hall")),
      route("keep", t("Déployer une ligne", "Deploy a line"),
        t("Itinéraire retenu. Rejoins « Moulin intérieur », puis « Batterie de la courtine » et termine au repère « Tour de la rive intérieure ».", "Route chosen. Go to Inner mill, then Curtain wall battery and finish at Inner bank tower."),
        t("La nacelle glisse jusqu’à la tour.", "The gondola slides to the tower."),
        point(1480, 550, "Moulin intérieur", "Inner mill"),
        point(1300, 380, "Batterie de la courtine", "Curtain wall battery"),
        point(1480, 790, "Tour de la rive intérieure", "Inner bank tower"))
    ],
    refused: [t("Lever la herse", "Raise the gate"),
      t("La chaîne arracherait le plancher.", "The chain would rip up the floor.")]
  });
}
