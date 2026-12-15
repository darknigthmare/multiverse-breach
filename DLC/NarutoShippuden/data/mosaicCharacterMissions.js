import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "rain-script", universe: "Naruto Shippuden", lead: "field", recall: [1, 2],
    heroId: "kakashi_war", name: "Kakashi Hatake", place: createUniverseHubPlaces(),
    itemId: "kakashi_flak_vest", item: { name: t("Gilet tactique de Kakashi", "Kakashi’s vest") },
    source: "DLC/NarutoShippuden/data/requestedUniverseWave.js#kakashi_war",
    sourceRefs: ["DLC/NarutoShippuden/data/requestedUniverseWave.js#kakashi_war", "DLC/NarutoShippuden/data/requestedUniverseWave.js#kakashi_flak_vest",
      "DLC/NarutoShippuden/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/NarutoShippuden/data/mosaicCharacterMissions.js",
    title: t("L’encre de la pluie", "Rain ink"),
    premise: t("Une dépêche devient illisible sur les passerelles d’Amegakure.", "A dispatch fades on the walkways of Amegakure."),
    request: t("On ne voit qu’un mot par averse.", "Only one word shows per shower."),
    dialogue: t("Les caractères apparaissent au contact de l’eau.", "The characters appear when wet."),
    clue: t("La poche du gilet garde une feuille sèche.", "The vest pocket keeps a sheet dry."),
    site: field("secure", point(505, 285, "Auvent percé", "Leaking awning"),
      t("Mettre la feuille à l’abri.", "Shelter the sheet."),
      t("Les gouttes tracent un nom de rue.", "Droplets spell a street name.")),
    question: t("Comment lire la suite ?", "How can we read the rest?"),
    paths: [
      route("pipe", t("Recueillir le filet d’eau.", "Catch the trickle."),
        t("Un numéro apparaît sous le nom.", "A number appears beneath the name."),
        t("Le messager nous attend à cette porte.", "Our courier awaits us at this door."),
        point(990, 335, "Gouttière", "Gutter"),
        point(1300, 380, "Bassin", "Basin"),
        point(1240, 825, "Porte", "Door")),
      route("bridge", t("Aligner les traces sur les dalles.", "Align the marks on the slabs."),
        t("La rue se poursuit sous la passerelle.", "The street continues below the walkway."),
        t("Le messager a pensé aux crues.", "The courier allowed for flooding."),
        point(410, 545, "Pilier", "Pillar"),
        point(980, 790, "Arche", "Arch"),
        point(1380, 570, "Rue", "Street"))
    ],
    refused: [t("Sécher toute la page.", "Dry the whole page."),
      t("Les mots s’effaceraient.", "The words would fade.")]
  });
}
