export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-truman-show", universe: "The Truman Show", lead: "field", recall: [2, 3],
    heroId: "truman_show_truman_burbank", name: "Truman Burbank",
    itemId: "truman_show_sailboat_compass", item: { name: t("Boussole du voilier", "Sailboat Compass") },
    source: "DLC/TheTrumanShow/data/canonRosterWavePartM.js#Truman Burbank",
    sourceRefs: ["DLC/TheTrumanShow/data/canonRosterWavePartM.js#Truman Burbank", "DLC/TheTrumanShow/data/canonRosterWavePartM.js#Sailboat Compass", "src/game/mosaicPlaceProfiles.js#The Truman Show"],
    contentFile: "DLC/TheTrumanShow/data/mosaicCharacterMissions.js",
    title: t("Étoile tombée", "Fallen star"),
    premise: t("Une étoile tombe sur Seahaven.", "A star falls on Seahaven."),
    request: t("Vérifie la piste « Projecteur céleste » et reviens me raconter ce que tu as vu.", "Check the “Sky lamp” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Projecteur du plateau ». Il faudra comparer ton constat avec la vitrine.", "Start at Studio light. Check your findings against the exhibit."),
    clue: t("La boussole pointe au plafond.", "The compass points up."),
    site: field("scan", point(550, 1000, "Projecteur céleste", "Sky lamp"),
      t("Examiner « Projecteur céleste » au repère « Projecteur du plateau ».", "Inspect the sky lamp at Studio light."),
      t("« Projecteur céleste » · Le relevé confirme les deux pistes.", "Sky lamp · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Étoile tombée » ?", "Which lead should you follow for “Fallen star”?"),
    paths: [
      route("cottage", t("Vérifier la façade", "Check the facade"),
        t("Itinéraire retenu. Rejoins « Bâtiment municipal », puis « Café côtier » et termine au repère « Maison de Seahaven ».", "Route chosen. Go to Town hall, then Coastal café and finish at Seahaven house."),
        t("Une caméra cligne.", "A camera blinks."),
        point(820, 550, "Bâtiment municipal", "Town hall"),
        point(1100, 550, "Café côtier", "Coastal café"),
        point(505, 285, "Maison de Seahaven", "Seahaven house")),
      route("boat", t("Viser le large", "Sail outward"),
        t("Itinéraire retenu. Rejoins « Bouée de quai », puis « Balustrade du ponton » et termine au repère « Voilier du large ».", "Route chosen. Go to Dockside life ring, then Pier railing and finish at Offshore sailboat."),
        t("Truman trouve la limite.", "Truman finds the edge."),
        point(1480, 550, "Bouée de quai", "Dockside life ring"),
        point(1380, 660, "Balustrade du ponton", "Pier railing"),
        point(1150, 1030, "Voilier du large", "Offshore sailboat"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Projecteur céleste ».", "Go back and check “Sky lamp”.")]
  });
}
