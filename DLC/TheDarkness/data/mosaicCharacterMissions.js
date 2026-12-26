export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-darkness", universe: "The Darkness", lead: "commission", recall: [3, 1],
    heroId: "the_darkness_jackie_estacado", name: "Jackie Estacado",
    itemId: "the_darkness_darkness_guns", item: { name: t("Pistolets des ténèbres", "Darkness Guns") },
    source: "DLC/TheDarkness/data/canonRosterWavePartK.js#Jackie Estacado",
    sourceRefs: ["DLC/TheDarkness/data/canonRosterWavePartK.js#Jackie Estacado", "DLC/TheDarkness/data/canonRosterWavePartK.js#Darkness Guns", "src/game/mosaicPlaceProfiles.js#The Darkness"],
    contentFile: "DLC/TheDarkness/data/mosaicCharacterMissions.js",
    title: t("Quai sans ombre", "Shadowless platform"),
    premise: t("Le dernier train brille.", "The last train gleams."),
    request: t("On hésite entre « Rame du dernier départ » et « Signal de voie ». Retrouve la bonne piste.", "We have two leads, Last train and Track signal. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Veilleuses du quai ».", "Use the exhibit to pick a lead first. Then head for Platform lights."),
    clue: t("Les ténèbres reculent.", "Darkness retreats."),
    site: field("secure", point(550, 1000, "Éclairage défaillant", "Failing light"),
      t("Sécuriser « Éclairage défaillant » au repère « Veilleuses du quai ».", "Secure the failing light at Platform lights."),
      t("« Éclairage défaillant » · La voie est sûre. Les deux itinéraires sont praticables.", "Failing light · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Quai sans ombre » ?", "Which lead should you follow for “Shadowless platform”?"),
    paths: [
      route("subway", t("Monter à bord", "Board the train"),
        t("Itinéraire retenu. Rejoins « Bagages en consigne », puis « Extracteur du tunnel » et termine au repère « Rame du dernier départ ».", "Route chosen. Go to Left luggage, then Tunnel extractor and finish at Last train."),
        t("Jackie rejoint la nuit.", "Jackie reaches night."),
        point(1450, 790, "Bagages en consigne", "Left luggage"),
        point(1300, 380, "Extracteur du tunnel", "Tunnel extractor"),
        point(820, 550, "Rame du dernier départ", "Last train")),
      route("tower", t("Passer au rouge", "Switch to red"),
        t("Itinéraire retenu. Rejoins « Guichet de nuit », puis « Tableau de départ » et termine au repère « Signal de voie ».", "Route chosen. Go to Night ticket window, then Departure board and finish at Track signal."),
        t("Les ombres reviennent.", "Shadows return."),
        point(490, 550, "Guichet de nuit", "Night ticket window"),
        point(1150, 1030, "Tableau de départ", "Departure board"),
        point(1480, 550, "Signal de voie", "Track signal"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Veilleuses du quai » doit rester sûr.", "The route past Platform lights must stay safe.")]
  });
}
