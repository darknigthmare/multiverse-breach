export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-overgrowth", universe: "Overgrowth", lead: "commission", recall: [3, 1],
    heroId: "overgrowth_turner_lapin_brun", name: "Turner",
    itemId: "overgrowth_quarterstaff", item: { name: t("Bâton long", "Quarterstaff") },
    source: "DLC/Overgrowth/data/canonRosterWavePartJ.js#Turner - lapin brun",
    sourceRefs: ["DLC/Overgrowth/data/canonRosterWavePartJ.js#Turner - lapin brun", "DLC/Overgrowth/data/canonRosterWavePartJ.js#Quarterstaff", "src/game/mosaicPlaceProfiles.js#Overgrowth"],
    contentFile: "DLC/Overgrowth/data/mosaicCharacterMissions.js",
    title: t("Bond de paix", "Peace leap"),
    premise: t("Le vent déchire la trêve.", "Wind tears the truce."),
    request: t("On hésite entre « Maison des Drapeaux blancs » et « Moulin de la corniche ». Retrouve la bonne piste.", "We have two leads, White flag house and Cliffside windmill. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Cairn au drapeau ».", "Use the exhibit to pick a lead first. Then head for Flagged cairn."),
    clue: t("Le bâton porte un ruban.", "A ribbon marks the staff."),
    site: field("recover", point(1120, 790, "Mât blanc", "White pole"),
      t("Récupérer « Mât blanc » au repère « Cairn au drapeau ».", "Collect the white pole at Flagged cairn."),
      t("« Mât blanc » · Objet en main. Transporte-le jusqu’au dernier repère.", "White pole · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Bond de paix » ?", "Which lead should you follow for “Peace leap”?"),
    paths: [
      route("house", t("Restituer le drapeau", "Return the flag"),
        t("Itinéraire retenu. Rejoins « Beffroi des îlots », puis « Bloc de terrasse » et termine au repère « Maison des Drapeaux blancs ».", "Route chosen. Go to Island belfry, then Terrace boulder and finish at White flag house."),
        t("Turner est accueilli.", "Turner is welcomed."),
        point(1120, 550, "Beffroi des îlots", "Island belfry"),
        point(1480, 550, "Bloc de terrasse", "Terrace boulder"),
        point(765, 325, "Maison des Drapeaux blancs", "White flag house")),
      route("mill", t("Orienter le moulin", "Turn the mill"),
        t("Itinéraire retenu. Rejoins « Récupérateurs de pluie », puis « Charrette des îlots » et termine au repère « Moulin de la corniche ».", "Route chosen. Go to Rain barrels, then Island cart and finish at Cliffside windmill."),
        t("Le tissu tient.", "Fabric holds."),
        point(1450, 790, "Récupérateurs de pluie", "Rain barrels"),
        point(700, 790, "Charrette des îlots", "Island cart"),
        point(490, 550, "Moulin de la corniche", "Cliffside windmill"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Mât blanc » doit arriver à destination.", "The white pole must reach its destination.")]
  });
}
