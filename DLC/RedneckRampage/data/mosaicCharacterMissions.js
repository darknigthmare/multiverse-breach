export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-redneck-rampage", universe: "Redneck Rampage", lead: "exhibit", recall: [1, 2],
    heroId: "redneck_rampage_leonard", name: "Leonard",
    itemId: "redneck_rampage_crowbar", item: { name: t("Pied-de-biche", "Crowbar") },
    source: "DLC/RedneckRampage/data/canonRosterWavePartF.js#Leonard",
    sourceRefs: ["DLC/RedneckRampage/data/canonRosterWavePartF.js#Leonard", "DLC/RedneckRampage/data/canonRosterWavePartF.js#Pied-de-biche", "src/game/mosaicPlaceProfiles.js#Redneck Rampage"],
    contentFile: "DLC/RedneckRampage/data/mosaicCharacterMissions.js",
    title: t("Foin volant", "Flying hay"),
    premise: t("Les bottes décollent.", "Hay bales fly."),
    request: t("Rattrape le foin avant que toute la récolte ne s’envole.", "Catch the hay before the whole harvest blows away."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Éolienne agricole ».", "The display case holds a clue. Look for Farm windmill as well."),
    clue: t("Une paille tordue.", "One bent straw."),
    site: field("recover", point(490, 550, "Pale de ferme", "Farm blade"),
      t("Récupérer « Pale de ferme » au repère « Éolienne agricole ».", "Collect the farm blade at Farm windmill."),
      t("« Pale de ferme » · Objet en main. Transporte-le jusqu’au dernier repère.", "Farm blade · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Foin volant » ?", "Which lead should you follow for “Flying hay”?"),
    paths: [
      route("tractor", t("Lester le tracteur", "Weigh down the tractor"),
        t("Itinéraire retenu. Rejoins « Bottes de foin », puis « Rouleaux de paille » et termine au repère « Tracteur rouge ».", "Route chosen. Go to Hay bales, then Rolled hay and finish at Red tractor."),
        t("Leonard reste au sol.", "Leonard stays grounded."),
        point(550, 1000, "Bottes de foin", "Hay bales"),
        point(1450, 790, "Rouleaux de paille", "Rolled hay"),
        point(1150, 1030, "Tracteur rouge", "Red tractor")),
      route("barn", t("Fermer la grange", "Shut the barn"),
        t("Itinéraire retenu. Rejoins « Remise agricole », puis « Silo à grain » et termine au repère « Grange rouge ».", "Route chosen. Go to Machine shed, then Grain silo and finish at Red barn."),
        t("La récolte reste.", "Harvest saved."),
        point(1450, 550, "Remise agricole", "Machine shed"),
        point(1300, 380, "Silo à grain", "Grain silo"),
        point(820, 550, "Grange rouge", "Red barn"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Pale de ferme » doit arriver à destination.", "The farm blade must reach its destination.")]
  });
}
