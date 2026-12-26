export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-payday", universe: "Payday", lead: "commission", recall: [3, 1],
    heroId: "dallas", name: "Dallas",
    itemId: "armor_bag", item: { name: t("Sac d'Armures Lourdes", "Heavy Armor Bag") },
    source: "DLC/Payday/data/wardrobeOfficialR13.js#dallas",
    sourceRefs: ["DLC/Payday/data/wardrobeOfficialR13.js#dallas", "DLC/Payday/data/heroes.js#armor_bag", "src/game/mosaicPlaceProfiles.js#Payday"],
    contentFile: "DLC/Payday/data/mosaicCharacterMissions.js",
    title: t("Dépôt erroné", "Mistaken deposit"),
    premise: t("Un sac change de file.", "A bag changes queues."),
    request: t("On hésite entre « Escalier de réception » et « Fontaine de bronze ». Retrouve la bonne piste.", "We have two leads, Lobby stairs and Bronze fountain. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Sacs de dépôt ».", "Use the exhibit to pick a lead first. Then head for Deposit bags."),
    clue: t("Un des sacs pèse deux fois plus lourd.", "One bag weighs twice as much as the others."),
    site: field("secure", point(550, 1000, "Sac blindé", "Armoured bag"),
      t("Sécuriser « Sac blindé » au repère « Sacs de dépôt ».", "Secure the armoured bag at Deposit bags."),
      t("« Sac blindé » · La voie est sûre. Les deux itinéraires sont praticables.", "Armoured bag · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Dépôt erroné » ?", "Which lead should you follow for “Mistaken deposit”?"),
    paths: [
      route("stairs", t("Vérifier la réception", "Check the lobby"),
        t("Itinéraire retenu. Rejoins « Agave du parvis », puis « Colonne est » et termine au repère « Escalier de réception ».", "Route chosen. Go to Plaza agave, then East pillar and finish at Lobby stairs."),
        t("Dallas retrouve son sac.", "Dallas finds his bag."),
        point(1150, 1030, "Agave du parvis", "Plaza agave"),
        point(1300, 380, "Colonne est", "East pillar"),
        point(1480, 550, "Escalier de réception", "Lobby stairs")),
      route("fountain", t("Comparer les reflets", "Compare reflections"),
        t("Itinéraire retenu. Rejoins « Colonne ouest », puis « Péristyle bancaire » et termine au repère « Fontaine de bronze ».", "Route chosen. Go to West pillar, then Bank colonnade and finish at Bronze fountain."),
        t("Le porteur revient.", "The carrier returns."),
        point(490, 550, "Colonne ouest", "West pillar"),
        point(820, 550, "Péristyle bancaire", "Bank colonnade"),
        point(1420, 790, "Fontaine de bronze", "Bronze fountain"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Sacs de dépôt » doit rester sûr.", "The route past Deposit bags must stay safe.")]
  });
}
