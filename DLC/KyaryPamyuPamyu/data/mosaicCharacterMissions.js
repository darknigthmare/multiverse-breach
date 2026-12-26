export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-kyary-pamyu-pamyu", universe: "Kyary Pamyu Pamyu", lead: "commission", recall: [3, 1],
    heroId: "kyary_avatar", name: "Kyary Avatar",
    itemId: "kyary_sigil", item: { name: t("Nœud avec œil", "Eye Bow") },
    source: "DLC/KyaryPamyuPamyu/data/expandedUniverses.js#kyary_avatar",
    sourceRefs: ["DLC/KyaryPamyuPamyu/data/expandedUniverses.js#kyary_avatar", "DLC/KyaryPamyuPamyu/data/loreItemOverrides.js#Noeud avec oeil", "src/game/mosaicPlaceProfiles.js#Kyary Pamyu Pamyu"],
    contentFile: "DLC/KyaryPamyuPamyu/data/mosaicCharacterMissions.js",
    title: t("Clin d’œil pastel", "Pastel wink"),
    premise: t("Le miroir cligne.", "The mirror blinks."),
    request: t("On hésite entre « Sucettes spiralées » et « Armoire pastel ». Retrouve la bonne piste.", "We have two leads, Spiral lollipops and Pastel wardrobe. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Miroir à ampoules ».", "Use the exhibit to pick a lead first. Then head for Bulb mirror."),
    clue: t("Le nœud regarde ailleurs.", "The bow looks away."),
    site: field("recover", point(1480, 550, "Paupière à paillettes", "Glitter eyelid"),
      t("Récupérer « Paupière à paillettes » au repère « Miroir à ampoules ».", "Collect the glitter eyelid at Bulb mirror."),
      t("« Paupière à paillettes » · Objet en main. Transporte-le jusqu’au dernier repère.", "Glitter eyelid · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Clin d’œil pastel » ?", "Which lead should you follow for “Pastel wink”?"),
    paths: [
      route("candy", t("Tourner les sucettes", "Spin the sweets"),
        t("Itinéraire retenu. Rejoins « Rampe de trois spots », puis « Banc à dossier » et termine au repère « Sucettes spiralées ».", "Route chosen. Go to Triple spotlight, then Slatted bench and finish at Spiral lollipops."),
        t("Les yeux suivent.", "Eyes follow."),
        point(700, 790, "Rampe de trois spots", "Triple spotlight"),
        point(470, 1020, "Banc à dossier", "Slatted bench"),
        point(505, 285, "Sucettes spiralées", "Spiral lollipops")),
      route("closet", t("Habiller le reflet", "Dress the reflection"),
        t("Itinéraire retenu. Rejoins « Escalier à sept marches », puis « Chaise en lévitation » et termine au repère « Armoire pastel ».", "Route chosen. Go to Seven steps, then Floating chair and finish at Pastel wardrobe."),
        t("Le miroir sourit.", "The mirror smiles."),
        point(1150, 1030, "Escalier à sept marches", "Seven steps"),
        point(765, 325, "Chaise en lévitation", "Floating chair"),
        point(1300, 380, "Armoire pastel", "Pastel wardrobe"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Paupière à paillettes » doit arriver à destination.", "The glitter eyelid must reach its destination.")]
  });
}
