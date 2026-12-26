export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-rec", universe: "REC", lead: "commission", recall: [3, 1],
    heroId: "angela_vidal", name: "Angela Vidal",
    itemId: "rec_sigil", item: { name: t("Caméra de Pablo", "Pablo’s camera") },
    source: "DLC/REC/data/expandedUniverses.js#angela_vidal",
    sourceRefs: ["DLC/REC/data/expandedUniverses.js#angela_vidal", "DLC/REC/data/loreItemOverrides.js#Camera de Pablo", "src/game/mosaicPlaceProfiles.js#REC"],
    contentFile: "DLC/REC/data/mosaicCharacterMissions.js",
    title: t("Dernière prise", "Last take"),
    premise: t("Des appels montent du patio.", "Calls rise from the patio."),
    request: t("Cherche une réponse.", "Look for a reply."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Escalier des combles ».", "Use the exhibit to pick a lead first. Then head for Attic stairs."),
    clue: t("Le son précède l’image.", "Sound precedes the picture."),
    site: field("recover", point(820, 550, "Torche vidéo", "Video light"),
      t("Récupérer « Torche vidéo » au repère « Escalier des combles ».", "Collect the video light at Attic stairs."),
      t("Un reflet traverse les marches.", "A reflection crosses the steps."), "lamp"),
    question: t("Quelle piste suivre pour « Dernière prise » ?", "Which lead should you follow for “Last take”?"),
    paths: [
      route("cart", t("Éclairer les secours", "Light the rescue team"),
        t("Itinéraire retenu. Rejoins « Fauteuil du palier », puis « Volets du hall » et termine au repère « Chariot de secours ».", "Route chosen. Go to Landing chair, then Lobby shutters and finish at Rescue trolley."),
        t("Une main agrippe le chariot.", "A hand grips the trolley."),
        point(1420, 550, "Fauteuil du palier", "Landing chair"),
        point(1150, 1030, "Volets du hall", "Lobby shutters"),
        point(980, 790, "Chariot de secours", "Rescue trolley")),
      route("door-south", t("Frapper au seuil", "Knock on the threshold"),
        t("Itinéraire retenu. Rejoins « Ascenseur du patio », puis « Rambarde du patio » et termine au repère « Porte de service ».", "Route chosen. Go to Patio lift, then Patio railing and finish at Service door."),
        t("Deux coups répondent derrière la porte.", "Two knocks answer behind the door."),
        point(1100, 550, "Ascenseur du patio", "Patio lift"),
        point(490, 580, "Rambarde du patio", "Patio railing"),
        point(550, 1000, "Porte de service", "Service door"))
    ],
    refused: [t("Éteindre la caméra", "Turn off the camera"),
      t("On perdrait la preuve.", "We’d lose the evidence.")]
  });
}
