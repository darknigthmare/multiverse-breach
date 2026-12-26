export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-crypt-of-the-necro-dancer", universe: "Crypt of the NecroDancer", lead: "commission", recall: [3, 1],
    heroId: "crypt_necrodancer_cadence", name: "Cadence",
    itemId: "crypt_necrodancer_golden_lute_fragment", item: { name: t("Fragment du luth d’or", "Golden Lute Fragment") },
    source: "DLC/CryptOfTheNecroDancer/data/canonRosterWavePartG.js#Cadence",
    sourceRefs: ["DLC/CryptOfTheNecroDancer/data/canonRosterWavePartG.js#Cadence", "DLC/CryptOfTheNecroDancer/data/canonRosterWavePartG.js#Golden Lute Fragment", "src/game/mosaicPlaceProfiles.js#Crypt of the NecroDancer"],
    contentFile: "DLC/CryptOfTheNecroDancer/data/mosaicCharacterMissions.js",
    title: t("Crypte en sourdine", "Muted crypt"),
    premise: t("La crypte perd un battement.", "The crypt skips a beat."),
    request: t("On hésite entre « Chambre du trésor » et « Petit orgue ». Retrouve la bonne piste.", "We have two leads, Treasure room and Small organ. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Orgue souterrain ».", "Use the exhibit to pick a lead first. Then head for Underground pipe organ."),
    clue: t("Le fragment brille en rythme.", "The fragment flashes in time."),
    site: field("recover", point(820, 550, "Lame dorée", "Golden reed"),
      t("Récupérer « Lame dorée » au repère « Orgue souterrain ».", "Collect the golden reed at Underground pipe organ."),
      t("« Lame dorée » · Objet en main. Transporte-le jusqu’au dernier repère.", "Golden reed · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Crypte en sourdine » ?", "Which lead should you follow for “Muted crypt”?"),
    paths: [
      route("coin", t("Réveiller le coffre", "Wake the chest"),
        t("Itinéraire retenu. Rejoins « Contrefort de la herse », puis « Mur de la crypte » et termine au repère « Chambre du trésor ».", "Route chosen. Go to Gate brace, then Crypt wall and finish at Treasure room."),
        t("Les pièces marquent la cadence.", "Coins keep time."),
        point(1300, 380, "Contrefort de la herse", "Gate brace"),
        point(610, 570, "Mur de la crypte", "Crypt wall"),
        point(410, 545, "Chambre du trésor", "Treasure room")),
      route("organSmall", t("Doubler l’orgue", "Double the organ"),
        t("Itinéraire retenu. Rejoins « Torche du couloir », puis « Niche du retour » et termine au repère « Petit orgue ».", "Route chosen. Go to Corridor torch, then Return alcove and finish at Small organ."),
        t("Le pas redevient sûr.", "Footing steadies."),
        point(1480, 550, "Torche du couloir", "Corridor torch"),
        point(1420, 790, "Niche du retour", "Return alcove"),
        point(1150, 1030, "Petit orgue", "Small organ"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Lame dorée » doit arriver à destination.", "The golden reed must reach its destination.")]
  });
}
