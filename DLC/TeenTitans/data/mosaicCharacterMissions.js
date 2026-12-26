export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-teen-titans", universe: "Teen Titans", lead: "commission", recall: [3, 1],
    heroId: "robin_tt", name: "Robin",
    itemId: "robin_bo_staff", item: { name: t("Bâton de Robin", "Robin Bo Staff") },
    source: "DLC/TeenTitans/data/requestedUniverseWave.js#robin_tt",
    sourceRefs: ["DLC/TeenTitans/data/requestedUniverseWave.js#robin_tt", "DLC/TeenTitans/data/requestedUniverseWave.js#robin_bo_staff", "src/game/mosaicPlaceProfiles.js#Teen Titans"],
    contentFile: "DLC/TeenTitans/data/mosaicCharacterMissions.js",
    title: t("Kayak en fuite", "Runaway kayak"),
    premise: t("La baie emporte un kayak.", "The bay claims a kayak."),
    request: t("On hésite entre « Grand garage des véhicules » et « Tour en T face à la baie ». Retrouve la bonne piste.", "We have two leads, Vehicle garage and T-shaped tower by the bay. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Deux kayaks superposés rouge et jaune ».", "Use the exhibit to pick a lead first. Then head for Stacked kayaks."),
    clue: t("Le bâton flotte.", "The staff floats."),
    site: field("secure", point(550, 1000, "Sangle nautique", "Kayak strap"),
      t("Sécuriser « Sangle nautique » au repère « Deux kayaks superposés rouge et jaune ».", "Secure the kayak strap at Stacked kayaks."),
      t("« Sangle nautique » · La voie est sûre. Les deux itinéraires sont praticables.", "Kayak strap · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Kayak en fuite » ?", "Which lead should you follow for “Runaway kayak”?"),
    paths: [
      route("hangar", t("Rentrer au garage", "Return to the garage"),
        t("Itinéraire retenu. Rejoins « Escalier de la cale », puis « Deux bouées voisines » et termine au repère « Grand garage des véhicules ».", "Route chosen. Go to Slipway stairs, then Twin buoys and finish at Vehicle garage."),
        t("Robin range la pagaie.", "Robin stores the paddle."),
        point(1080, 1040, "Escalier de la cale", "Slipway stairs"),
        point(1480, 790, "Deux bouées voisines", "Twin buoys"),
        point(1510, 305, "Grand garage des véhicules", "Vehicle garage")),
      route("tower", t("Signaler la tour", "Signal the tower"),
        t("Itinéraire retenu. Rejoins « Station d’énergie », puis « Morceaux de falaise » et termine au repère « Tour en T face à la baie ».", "Route chosen. Go to Power station, then Cliff fragments and finish at T-shaped tower by the bay."),
        t("Les Titans débarquent.", "Titans arrive."),
        point(505, 285, "Station d’énergie", "Power station"),
        point(410, 545, "Morceaux de falaise", "Cliff fragments"),
        point(820, 550, "Tour en T face à la baie", "T-shaped tower by the bay"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Deux kayaks superposés rouge et jaune » doit rester sûr.", "The route past Stacked kayaks must stay safe.")]
  });
}
