export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-walking-dead-telltale", universe: "The Walking Dead — Telltale", lead: "commission", recall: [3, 1],
    heroId: "walking_dead_telltale_lee_everett", name: "Lee Everett",
    itemId: "walking_dead_telltale_clementine_cap", item: { name: t("Casquette de Clémentine", "Clementine’s Cap") },
    source: "DLC/TheWalkingDeadTelltale/data/canonRosterWavePartE.js#Lee Everett",
    sourceRefs: ["DLC/TheWalkingDeadTelltale/data/canonRosterWavePartE.js#Lee Everett", "DLC/TheWalkingDeadTelltale/data/canonRosterWavePartE.js#Casquette de Clementine", "src/game/mosaicPlaceProfiles.js#The Walking Dead — Telltale"],
    contentFile: "DLC/TheWalkingDeadTelltale/data/mosaicCharacterMissions.js",
    title: t("Casquette bleue", "Blue cap"),
    premise: t("La rue se remplit.", "The street fills up."),
    request: t("On hésite entre « Navette de la rivière » et « Clocher au détour ». Retrouve la bonne piste.", "We have two leads, River ferry and Corner bell tower. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Voiture laissée sur la voie ».", "Use the exhibit to pick a lead first. Then head for Abandoned car."),
    clue: t("Le bord est déchiré.", "The brim is torn."),
    site: field("beacon", point(1480, 550, "Ruban d’appel", "Signal ribbon"),
      t("Poser « Ruban d’appel » au repère « Voiture laissée sur la voie ».", "Place the signal ribbon at Abandoned car."),
      t("« Ruban d’appel » · Le signal est visible depuis les deux chemins.", "Signal ribbon · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Casquette bleue » ?", "Which lead should you follow for “Blue cap”?"),
    paths: [
      route("ferry", t("Rejoindre la navette", "Reach the shuttle"),
        t("Itinéraire retenu. Rejoins « Devantures condamnées », puis « Maison du square » et termine au repère « Navette de la rivière ».", "Route chosen. Go to Boarded-up storefronts, then Square house and finish at River ferry."),
        t("Lee aperçoit Clémentine.", "Lee spots Clementine."),
        point(820, 550, "Devantures condamnées", "Boarded-up storefronts"),
        point(1300, 380, "Maison du square", "Square house"),
        point(1480, 790, "Navette de la rivière", "River ferry")),
      route("bell", t("Sonner le clocher", "Ring the bell"),
        t("Itinéraire retenu. Rejoins « Livraison sans adresse », puis « Conteneurs de la place » et termine au repère « Clocher au détour ».", "Route chosen. Go to Unaddressed delivery, then Square bins and finish at Corner bell tower."),
        t("Les rôdeurs dévient.", "Walkers turn."),
        point(470, 1020, "Livraison sans adresse", "Unaddressed delivery"),
        point(490, 580, "Conteneurs de la place", "Square bins"),
        point(505, 285, "Clocher au détour", "Corner bell tower"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Voiture laissée sur la voie ».", "Witnesses need to see the signal from Abandoned car.")]
  });
}
