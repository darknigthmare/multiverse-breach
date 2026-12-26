export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-rick-morty", universe: "Rick & Morty", lead: "exhibit", recall: [1, 2],
    heroId: "rick", name: "Rick Sanchez",
    itemId: "portal_gun_item", item: { name: t("Pistolet à Portails de Rick", "Rick's Portal Gun") },
    source: "DLC/RickMorty/data/renderer.js#rick",
    sourceRefs: ["DLC/RickMorty/data/renderer.js#rick", "DLC/RickMorty/data/heroes.js#portal_gun_item", "src/game/mosaicPlaceProfiles.js#Rick & Morty"],
    contentFile: "DLC/RickMorty/data/mosaicCharacterMissions.js",
    title: t("Garage bis", "Second garage"),
    premise: t("Deux garages se chevauchent.", "Two garages overlap."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Faille expérimentale en spirale vert acide ».", "Help me understand what is happening near Experimental spiral rift."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Faille expérimentale en spirale vert acide ».", "The display case holds a clue. Look for Experimental spiral rift as well."),
    clue: t("Le portail goutte.", "The portal drips."),
    site: field("secure", point(765, 325, "Faille verte", "Green rift"),
      t("Sécuriser « Faille verte » au repère « Faille expérimentale en spirale vert acide ».", "Secure the green rift at Experimental spiral rift."),
      t("« Faille verte » · La voie est sûre. Les deux itinéraires sont praticables.", "Green rift · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Garage bis » ?", "Which lead should you follow for “Second garage”?"),
    paths: [
      route("tank", t("Fermer le réservoir", "Close the tank"),
        t("Itinéraire retenu. Rejoins « Flaque gélatineuse sur le côté de la bobine nord », puis « Fût orange de produit instable, couvercle vert et bande crème » et termine au repère « Réservoir de fluide extraterrestre à col vert ouvert ».", "Route chosen. Go to North coil puddle, then Orange unstable drum and finish at Alien fluid tank."),
        t("Un garage subsiste.", "One garage remains."),
        point(1300, 380, "Flaque gélatineuse sur le côté de la bobine nord", "North coil puddle"),
        point(410, 545, "Fût orange de produit instable, couvercle vert et bande crème", "Orange unstable drum"),
        point(505, 285, "Réservoir de fluide extraterrestre à col vert ouvert", "Alien fluid tank")),
      route("scanner", t("Comparer les relevés", "Compare scans"),
        t("Itinéraire retenu. Rejoins « Capsule de stockage aux reflets bleus, joint supérieur au néon vert et pictogramme ovale », puis « Armoire de test du garage aux quatre modules amovibles, claviers en biais » et termine au repère « Lecteur de diagnostic près de la rampe, carter ardoise et témoins en façade ».", "Route chosen. Go to Storage pod, then Garage test cabinet and finish at Ramp scanner."),
        t("Rick reconnaît sa dimension.", "Rick finds his dimension."),
        point(1480, 550, "Capsule de stockage aux reflets bleus, joint supérieur au néon vert et pictogramme ovale", "Storage pod"),
        point(1510, 305, "Armoire de test du garage aux quatre modules amovibles, claviers en biais", "Garage test cabinet"),
        point(1110, 790, "Lecteur de diagnostic près de la rampe, carter ardoise et témoins en façade", "Ramp scanner"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Faille expérimentale en spirale vert acide » doit rester sûr.", "The route past Experimental spiral rift must stay safe.")]
  });
}
