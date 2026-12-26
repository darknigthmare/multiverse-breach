export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-rosario-vampire", universe: "Rosario + Vampire", lead: "exhibit", recall: [1, 2],
    heroId: "tsukune", name: "Moka Akashiya",
    itemId: "rosario_cross", item: { name: t("Croix de Moka", "Moka Rosary Cross") },
    source: "DLC/RosarioVampire/data/heroes.js#tsukune",
    sourceRefs: ["DLC/RosarioVampire/data/heroes.js#tsukune", "DLC/RosarioVampire/data/heroes.js#rosario_cross", "src/game/mosaicPlaceProfiles.js#Rosario + Vampire"],
    contentFile: "DLC/RosarioVampire/data/mosaicCharacterMissions.js",
    title: t("Cartable lunaire", "Moon bag"),
    premise: t("Un cartable appelle Moka.", "A bag calls Moka."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Cartable oublié ».", "Help me understand what is happening near Forgotten satchel."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Cartable oublié ».", "The display case holds a clue. Look for Forgotten satchel as well."),
    clue: t("La croix reflète la lune.", "The cross mirrors moonlight."),
    site: field("recover", point(1150, 1030, "Breloque rouge", "Red charm"),
      t("Récupérer « Breloque rouge » au repère « Cartable oublié ».", "Collect the red charm at Forgotten satchel."),
      t("« Breloque rouge » · Objet en main. Transporte-le jusqu’au dernier repère.", "Red charm · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Cartable lunaire » ?", "Which lead should you follow for “Moon bag”?"),
    paths: [
      route("pond", t("Suivre le reflet", "Trace the reflection"),
        t("Itinéraire retenu. Rejoins « Car de l’académie », puis « Arrêt du bus scolaire » et termine au repère « Bassin de lune ».", "Route chosen. Go to School bus, then School bus stop and finish at Moon pond."),
        t("Le propriétaire apparaît.", "The owner appears."),
        point(510, 550, "Car de l’académie", "School bus"),
        point(820, 550, "Arrêt du bus scolaire", "School bus stop"),
        point(550, 1000, "Bassin de lune", "Moon pond")),
      route("rose", t("Éclairer les roses", "Light the roses"),
        t("Itinéraire retenu. Rejoins « Tour de l’académie », puis « Porche de l’académie » et termine au repère « Rosier écarlate ».", "Route chosen. Go to Academy spire, then Academy gatehouse and finish at Scarlet rose."),
        t("Une carte tombe.", "A card falls."),
        point(1120, 550, "Tour de l’académie", "Academy spire"),
        point(1510, 305, "Porche de l’académie", "Academy gatehouse"),
        point(1480, 790, "Rosier écarlate", "Scarlet rose"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Breloque rouge » doit arriver à destination.", "The red charm must reach its destination.")]
  });
}
