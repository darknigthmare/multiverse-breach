export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-earthworm-jim", universe: "Earthworm Jim", lead: "commission", recall: [3, 1],
    heroId: "earthworm_jim", name: "Earthworm Jim",
    itemId: "earthworm_jim_sigil", item: { name: t("Blaster plasma", "Plasma Blaster") },
    source: "DLC/EarthwormJim/data/stageLoreProfiles.js#earthworm_jim",
    sourceRefs: ["DLC/EarthwormJim/data/stageLoreProfiles.js#earthworm_jim", "DLC/EarthwormJim/data/loreItemOverrides.js#Blaster plasma", "src/game/mosaicPlaceProfiles.js#Earthworm Jim"],
    contentFile: "DLC/EarthwormJim/data/mosaicCharacterMissions.js",
    title: t("Ferraille vivante", "Living scrap"),
    premise: t("La décharge bondit.", "The dump jumps."),
    request: t("On hésite entre « Tas de pneus » et « Épave rouge ». Retrouve la bonne piste.", "We have two leads, Tyre pile and Red wreck. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Pince de tri ».", "Use the exhibit to pick a lead first. Then head for Sorting claw."),
    clue: t("Du caoutchouc fondu.", "Melted rubber."),
    site: field("recover", point(1300, 380, "Galet sauteur", "Bouncy roller"),
      t("Récupérer « Galet sauteur » au repère « Pince de tri ».", "Collect the bouncy roller at Sorting claw."),
      t("« Galet sauteur » · Objet en main. Transporte-le jusqu’au dernier repère.", "Bouncy roller · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Ferraille vivante » ?", "Which lead should you follow for “Living scrap”?"),
    paths: [
      route("tyres", t("Empiler les pneus", "Stack the tyres"),
        t("Itinéraire retenu. Rejoins « Balles de tôle », puis « Convoyeur de New Junk City » et termine au repère « Tas de pneus ».", "Route chosen. Go to Scrap bales, then New Junk City conveyor and finish at Tyre pile."),
        t("Jim rebondit.", "Jim bounces."),
        point(1150, 1030, "Balles de tôle", "Scrap bales"),
        point(820, 550, "Convoyeur de New Junk City", "New Junk City conveyor"),
        point(505, 285, "Tas de pneus", "Tyre pile")),
      route("car", t("Remonter l’épave", "Rebuild the wreck"),
        t("Itinéraire retenu. Rejoins « Disque de la décharge », puis « Poste de la presse » et termine au repère « Épave rouge ».", "Route chosen. Go to Junkyard disc, then Compactor control booth and finish at Red wreck."),
        t("La voiture éternue.", "The car sneezes."),
        point(1510, 305, "Disque de la décharge", "Junkyard disc"),
        point(1450, 790, "Poste de la presse", "Compactor control booth"),
        point(550, 1000, "Épave rouge", "Red wreck"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Galet sauteur » doit arriver à destination.", "The bouncy roller must reach its destination.")]
  });
}
