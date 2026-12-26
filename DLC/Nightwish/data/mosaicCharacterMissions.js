export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-nightwish", universe: "Nightwish", lead: "exhibit", recall: [1, 2],
    heroId: "nightwish_avatar", name: "Imaginaerum Bard",
    itemId: "nightwish_sigil", item: { name: t("Boule à neige Imaginaerum", "Imaginaerum Snow Globe") },
    source: "DLC/Nightwish/data/expandedUniverses.js#nightwish_avatar",
    sourceRefs: ["DLC/Nightwish/data/expandedUniverses.js#nightwish_avatar", "DLC/Nightwish/data/loreItemOverrides.js#Boule a neige Imaginaerum", "src/game/mosaicPlaceProfiles.js#Nightwish"],
    contentFile: "DLC/Nightwish/data/mosaicCharacterMissions.js",
    title: t("Neige de foire", "Fairground snow"),
    premise: t("La neige remonte.", "Snow rises."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Boîte à musique ».", "Help me understand what is happening near Music box."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Boîte à musique ».", "The display case holds a clue. Look for Music box as well."),
    clue: t("Un souvenir tourne.", "A memory spins."),
    site: field("recover", point(1300, 380, "Barillet musical", "Music cylinder"),
      t("Récupérer « Barillet musical » au repère « Boîte à musique ».", "Collect the music cylinder at Music box."),
      t("« Barillet musical » · Objet en main. Transporte-le jusqu’au dernier repère.", "Music cylinder · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Neige de foire » ?", "Which lead should you follow for “Fairground snow”?"),
    paths: [
      route("ride", t("Relancer le manège", "Restart the ride"),
        t("Itinéraire retenu. Rejoins « Miroir des loges », puis « Chapiteau des neiges » et termine au repère « Manège des souvenirs ».", "Route chosen. Go to Dressing room mirror, then Snow tent and finish at Carousel of memories."),
        t("L’enfance revient.", "Childhood returns."),
        point(765, 325, "Miroir des loges", "Dressing room mirror"),
        point(505, 285, "Chapiteau des neiges", "Snow tent"),
        point(990, 335, "Manège des souvenirs", "Carousel of memories")),
      route("organ", t("Réveiller l’orgue", "Wake the organ"),
        t("Itinéraire retenu. Rejoins « Jeu de grelots », puis « Traîneau de tournée » et termine au repère « Orgue de foire ».", "Route chosen. Go to Sleigh bells, then Tour sleigh and finish at Fairground organ."),
        t("Les flocons dansent.", "Flakes dance."),
        point(1480, 550, "Jeu de grelots", "Sleigh bells"),
        point(550, 1000, "Traîneau de tournée", "Tour sleigh"),
        point(1150, 1030, "Orgue de foire", "Fairground organ"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Barillet musical » doit arriver à destination.", "The music cylinder must reach its destination.")]
  });
}
