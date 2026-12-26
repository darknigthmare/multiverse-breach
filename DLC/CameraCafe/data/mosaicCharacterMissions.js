export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-camera-cafe", universe: "Camera Cafe", lead: "field", recall: [2, 3],
    heroId: "jean_claude_camera", name: "Jean-Claude Convenant",
    itemId: "cc_mug", item: { name: t("Mug de bureau", "Office mug") },
    source: "DLC/CameraCafe/data/expandedUniverses.js#jean_claude_camera",
    sourceRefs: ["DLC/CameraCafe/data/expandedUniverses.js#jean_claude_camera", "DLC/CameraCafe/data/expandedUniverses.js#cc_mug", "src/game/mosaicPlaceProfiles.js#Camera Cafe"],
    contentFile: "DLC/CameraCafe/data/mosaicCharacterMissions.js",
    title: t("Pause décomptée", "Billed break"),
    premise: t("Chaque café coûte une heure.", "Coffee costs an hour."),
    request: t("Rends-moi ma pause.", "Get my break back."),
    dialogue: t("Commence par le repère « Distributeur à gobelets ». Il faudra comparer ton constat avec la vitrine.", "Start at Coffee vending machine. Check your findings against the exhibit."),
    clue: t("Le fond affiche midi.", "Noon shows on the base."),
    site: field("repair", point(820, 550, "Monnayeur", "Coin slot"),
      t("Réparer « Monnayeur » au repère « Distributeur à gobelets ».", "Repair the coin slot at Coffee vending machine."),
      t("Le compteur tourne encore.", "The meter keeps ticking.")),
    question: t("Quelle piste suivre pour « Pause décomptée » ?", "Which lead should you follow for “Billed break”?"),
    paths: [
      route("clock", t("Remonter la pendule", "Rewind the clock"),
        t("Itinéraire retenu. Rejoins « Bibliothèque de service », puis « Réserve du distributeur » et termine au repère « Pendule du courrier ».", "Route chosen. Go to Staff bookshelf, then Vending supplies and finish at Mailroom clock."),
        t("Il est midi deux.", "It’s two past noon."),
        point(490, 550, "Bibliothèque de service", "Staff bookshelf"),
        point(700, 790, "Réserve du distributeur", "Vending supplies"),
        point(505, 285, "Pendule du courrier", "Mailroom clock")),
      route("phone", t("Réclamer les heures", "Claim overtime"),
        t("Itinéraire retenu. Rejoins « Fontaine de bureau », puis « Cloison vitrée » et termine au repère « Poste du standard ».", "Route chosen. Go to Water cooler, then Glass partition and finish at Switchboard."),
        t("La direction offre le café.", "Management buys coffee."),
        point(1120, 550, "Fontaine de bureau", "Water cooler"),
        point(1510, 305, "Cloison vitrée", "Glass partition"),
        point(1150, 1030, "Poste du standard", "Switchboard"))
    ],
    refused: [t("Commander un double", "Order a double"),
      t("Deux heures perdues.", "Two hours lost.")]
  });
}
