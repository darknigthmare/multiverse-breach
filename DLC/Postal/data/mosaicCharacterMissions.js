export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-postal", universe: "Postal", lead: "commission", recall: [3, 1],
    heroId: "postal_postal_dude_classic", name: "Postal Dude",
    itemId: "postal_shovel", item: { name: t("Pelle", "Shovel") },
    source: "DLC/Postal/data/canonRosterWavePartJ.js#Postal Dude - Classic",
    sourceRefs: ["DLC/Postal/data/canonRosterWavePartJ.js#Postal Dude - Classic", "DLC/Postal/data/canonRosterWavePartJ.js#Shovel", "src/game/mosaicPlaceProfiles.js#Postal"],
    contentFile: "DLC/Postal/data/mosaicCharacterMissions.js",
    title: t("Courses ordinaires", "Ordinary errands"),
    premise: t("Les courses dévalent Paradise.", "Shopping rolls downhill."),
    request: t("On hésite entre « Épicerie de Paradise » et « Poubelles de rue ». Retrouve la bonne piste.", "We have two leads, Paradise grocery and Street bins. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Chariot métallique ».", "Use the exhibit to pick a lead first. Then head for Metal cart."),
    clue: t("La pelle sent le lait.", "The shovel smells of milk."),
    site: field("secure", point(1510, 305, "Chariot cabossé", "Dented trolley"),
      t("Sécuriser « Chariot cabossé » au repère « Chariot métallique ».", "Secure the dented trolley at Metal cart."),
      t("« Chariot cabossé » · La voie est sûre. Les deux itinéraires sont praticables.", "Dented trolley · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Courses ordinaires » ?", "Which lead should you follow for “Ordinary errands”?"),
    paths: [
      route("store", t("Rendre le chariot", "Return the trolley"),
        t("Itinéraire retenu. Rejoins « Mât des directions », puis « Borne d’incendie » et termine au repère « Épicerie de Paradise ».", "Route chosen. Go to Signpost, then Fire hydrant and finish at Paradise grocery."),
        t("Le vendeur soupire.", "The clerk sighs."),
        point(1280, 780, "Mât des directions", "Signpost"),
        point(1300, 380, "Borne d’incendie", "Fire hydrant"),
        point(765, 325, "Épicerie de Paradise", "Paradise grocery")),
      route("trash", t("Trier les déchets", "Sort waste"),
        t("Itinéraire retenu. Rejoins « Vitrine réfrigérée », puis « Taxi vide » et termine au repère « Poubelles de rue ».", "Route chosen. Go to Display fridge, then Empty cab and finish at Street bins."),
        t("Un reçu intact.", "An intact receipt."),
        point(510, 550, "Vitrine réfrigérée", "Display fridge"),
        point(470, 1020, "Taxi vide", "Empty cab"),
        point(700, 790, "Poubelles de rue", "Street bins"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Chariot métallique » doit rester sûr.", "The route past Metal cart must stay safe.")]
  });
}
