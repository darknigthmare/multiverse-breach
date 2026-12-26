export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-grudge", universe: "The Grudge", lead: "field", recall: [2, 3],
    heroId: "karen_grudge", name: "Karen Davis",
    itemId: "grudge_saeki_photo", item: { name: t("Photographie de la famille Saeki", "Saeki Family Photograph") },
    source: "DLC/TheGrudge/data/featuredUniversePacks.js#karen_grudge",
    sourceRefs: ["DLC/TheGrudge/data/featuredUniversePacks.js#karen_grudge", "DLC/TheGrudge/data/featuredUniversePacks.js#grudge_saeki_photo", "src/game/mosaicPlaceProfiles.js#The Grudge"],
    contentFile: "DLC/TheGrudge/data/mosaicCharacterMissions.js",
    title: t("Portrait en moins", "Missing portrait"),
    premise: t("La famille rétrécit.", "The family shrinks."),
    request: t("Vérifie la piste « Miroir fêlé » et reviens me raconter ce que tu as vu.", "Check the “Cracked mirror” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Cloison déchirée ». Il faudra comparer ton constat avec la vitrine.", "Start at Torn paper screen. Check your findings against the exhibit."),
    clue: t("Un visage effacé.", "One erased face."),
    site: field("recover", point(765, 325, "Miroir fêlé", "Cracked mirror"),
      t("Récupérer « Miroir fêlé » au repère « Cloison déchirée ».", "Collect the cracked mirror at Torn paper screen."),
      t("« Miroir fêlé » · Objet en main. Transporte-le jusqu’au dernier repère.", "Cracked mirror · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Portrait en moins » ?", "Which lead should you follow for “Missing portrait”?"),
    paths: [
      route("pond", t("Regarder le bassin", "Watch the pool"),
        t("Itinéraire retenu. Rejoins « Escalier des Saeki », puis « Étagère du vestibule » et termine au repère « Bassin du patio ».", "Route chosen. Go to Saeki stairs, then Entrance shelf and finish at Patio pool."),
        t("Une ombre revient.", "A shadow returns."),
        point(990, 335, "Escalier des Saeki", "Saeki stairs"),
        point(490, 580, "Étagère du vestibule", "Entrance shelf"),
        point(505, 285, "Bassin du patio", "Patio pool")),
      route("hatch", t("Viser les combles", "Aim upstairs"),
        t("Itinéraire retenu. Rejoins « Bambous du jardin », puis « Châssis du jardin » et termine au repère « Ouverture des combles ».", "Route chosen. Go to Garden bamboo, then Garden door frame and finish at Attic opening."),
        t("Un chat miaule.", "A cat meows."),
        point(1380, 660, "Bambous du jardin", "Garden bamboo"),
        point(1480, 550, "Châssis du jardin", "Garden door frame"),
        point(1300, 380, "Ouverture des combles", "Attic opening"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Miroir fêlé » doit arriver à destination.", "The cracked mirror must reach its destination.")]
  });
}
