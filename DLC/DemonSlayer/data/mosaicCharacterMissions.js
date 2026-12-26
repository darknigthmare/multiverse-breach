export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-demon-slayer", universe: "Demon Slayer", lead: "exhibit", recall: [1, 2],
    heroId: "tanjiro_kamado", name: "Tanjiro Kamado",
    itemId: "tanjiro_nichirin", item: { name: t("Lame Nichirin noire", "Black Nichirin Blade") },
    source: "DLC/DemonSlayer/data/requestedUniverseWave.js#tanjiro_kamado",
    sourceRefs: ["DLC/DemonSlayer/data/requestedUniverseWave.js#tanjiro_kamado", "DLC/DemonSlayer/data/requestedUniverseWave.js#tanjiro_nichirin", "src/game/mosaicPlaceProfiles.js#Demon Slayer"],
    contentFile: "DLC/DemonSlayer/data/mosaicCharacterMissions.js",
    title: t("Marche inversée", "Inverted step"),
    premise: t("Les escaliers permutent.", "Stairs switch places."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Tambour de la galerie ».", "Help me understand what is happening near Gallery drum."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Tambour de la galerie ».", "The display case holds a clue. Look for Gallery drum as well."),
    clue: t("La lame sent l’encens.", "The blade smells of incense."),
    site: field("beacon", point(1300, 380, "Ruban parfumé", "Scent ribbon"),
      t("Poser « Ruban parfumé » au repère « Tambour de la galerie ».", "Place the scent ribbon at Gallery drum."),
      t("« Ruban parfumé » · Le signal est visible depuis les deux chemins.", "Scent ribbon · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Marche inversée » ?", "Which lead should you follow for “Inverted step”?"),
    paths: [
      route("up", t("Suivre la fumée", "Follow the smoke"),
        t("Itinéraire retenu. Rejoins « Gong de la galerie », puis « Scène des accords » et termine au repère « Escalier suspendu ».", "Route chosen. Go to Gallery gong, then Stage of chords and finish at Hanging stairs."),
        t("Tanjiro retrouve la montée.", "Tanjiro finds the ascent."),
        point(1480, 550, "Gong de la galerie", "Gallery gong"),
        point(820, 550, "Scène des accords", "Stage of chords"),
        point(410, 545, "Escalier suspendu", "Hanging stairs")),
      route("down", t("Descendre à rebours", "Descend backwards"),
        t("Itinéraire retenu. Rejoins « Grande lanterne », puis « Loge des hauteurs » et termine au repère « Escalier renversé ».", "Route chosen. Go to Great lantern, then Upper box and finish at Inverted stairs."),
        t("Le palier se retourne.", "The landing flips."),
        point(1380, 660, "Grande lanterne", "Great lantern"),
        point(1510, 305, "Loge des hauteurs", "Upper box"),
        point(1120, 550, "Escalier renversé", "Inverted stairs"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Tambour de la galerie ».", "Witnesses need to see the signal from Gallery drum.")]
  });
}
