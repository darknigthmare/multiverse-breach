export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-shaka-ponk", universe: "Shaka Ponk", lead: "commission", recall: [3, 1],
    heroId: "shaka_ponk_avatar", name: "Shaka Ponk Unit",
    itemId: "shaka_ponk_sigil", item: { name: t("Figurine de Goz", "Goz Figure") },
    source: "DLC/ShakaPonk/data/expandedUniverses.js#shaka_ponk_avatar",
    sourceRefs: ["DLC/ShakaPonk/data/expandedUniverses.js#shaka_ponk_avatar", "DLC/ShakaPonk/data/loreItemOverrides.js#Figurine de Goz", "src/game/mosaicPlaceProfiles.js#Shaka Ponk"],
    contentFile: "DLC/ShakaPonk/data/mosaicCharacterMissions.js",
    title: t("Singe numérique", "Digital ape"),
    premise: t("Goz quitte l’écran.", "Goz leaves the screen."),
    request: t("On hésite entre « Moniteur de scène » et « Parabole de réception ». Retrouve la bonne piste.", "We have two leads, Stage monitor and Receiver dish. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Console à leviers ».", "Use the exhibit to pick a lead first. Then head for Lever console."),
    clue: t("La figurine sourit.", "The figure smiles."),
    site: field("recover", point(1300, 380, "Molette folle", "Spinning dial"),
      t("Récupérer « Molette folle » au repère « Console à leviers ».", "Collect the spinning dial at Lever console."),
      t("« Molette folle » · Objet en main. Transporte-le jusqu’au dernier repère.", "Spinning dial · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Singe numérique » ?", "Which lead should you follow for “Digital ape”?"),
    paths: [
      route("screen", t("Rappeler au plateau", "Call Goz back onstage"),
        t("Itinéraire retenu. Rejoins « Canopée des écrans », puis « Pile d’enceintes » et termine au repère « Moniteur de scène ».", "Route chosen. Go to Screen canopy, then Speaker stack and finish at Stage monitor."),
        t("Goz salue.", "Goz waves."),
        point(820, 550, "Canopée des écrans", "Screen canopy"),
        point(470, 1020, "Pile d’enceintes", "Speaker stack"),
        point(1480, 790, "Moniteur de scène", "Stage monitor")),
      route("dish", t("Capter la fuite", "Trace the escape"),
        t("Itinéraire retenu. Rejoins « Conduites coudées », puis « Micro sur pied » et termine au repère « Parabole de réception ».", "Route chosen. Go to Elbow pipes, then Stage microphone and finish at Receiver dish."),
        t("Il grimpe aux ondes.", "He rides the waves."),
        point(1510, 305, "Conduites coudées", "Elbow pipes"),
        point(410, 545, "Micro sur pied", "Stage microphone"),
        point(1280, 780, "Parabole de réception", "Receiver dish"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Molette folle » doit arriver à destination.", "The spinning dial must reach its destination.")]
  });
}
