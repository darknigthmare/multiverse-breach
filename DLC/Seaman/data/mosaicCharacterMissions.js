export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "bubble-voice", universe: "Seaman", lead: "field", recall: [2, 3],
    heroId: "seaman_oracle", name: "Seaman",
    itemId: "seaman_sigil", item: { name: t("Microphone Dreamcast", "Dreamcast microphone") },
    source: "DLC/Seaman/data/expandedUniverses.js#seaman_oracle",
    sourceRefs: ["DLC/Seaman/data/expandedUniverses.js#seaman_oracle", "src/game/heroes.js#seaman_sigil", "src/game/mosaicPlaceProfiles.js#Seaman"],
    contentFile: "DLC/Seaman/data/mosaicCharacterMissions.js",
    title: t("Les mots dans les bulles", "Words in bubbles"),
    premise: t("L’aquarium répète la fin de chaque phrase.", "The aquarium repeats the end of each sentence."),
    request: t("Resserre le filtre. Il me coupe toujours la parole.", "Tighten the filter. It keeps interrupting me."),
    dialogue: t("Commence par le repère « Meuble de filtration ». Il faudra comparer ton constat avec la vitrine.", "Start at Filter cabinet. Check your findings against the exhibit."),
    clue: t("La grille du micro porte une empreinte de bulle.", "A bubble has left a ring on the microphone grille."),
    site: field("repair", point(1510, 305, "Grille du filtre", "Filter grille"),
      t("Réparer « Grille du filtre » au repère « Meuble de filtration ».", "Repair the filter grille at Filter cabinet."),
      t("Le filtre se tait, mais un mot persiste.", "The filter falls silent but one word remains.")),
    question: t("Quelle piste suivre pour « Les mots dans les bulles » ?", "Which lead should you follow for “Words in bubbles”?"),
    paths: [
      route("glass", t("Écouter contre la vitre", "Listen at the glass"),
        t("Itinéraire retenu. Rejoins « Aération du filtre », puis « Fougère d’intérieur » et termine au repère « Vitre du salon ».", "Route chosen. Go to Filter vent, then Indoor fern and finish at Living room aquarium window."),
        t("Mon écho sait enfin attendre son tour.", "My echo has finally learnt to wait its turn."),
        point(1480, 790, "Aération du filtre", "Filter vent"),
        point(1480, 550, "Fougère d’intérieur", "Indoor fern"),
        point(820, 550, "Vitre du salon", "Living room aquarium window")),
      route("radio", t("Éteindre le retour de la radio", "Mute the radio feed"),
        t("Itinéraire retenu. Rejoins « Lampadaire du salon », puis « Table basse » et termine au repère « Radio de chevet ».", "Route chosen. Go to Living room floor lamp, then Coffee table and finish at Bedside radio."),
        t("On captait la conversation du salon voisin.", "We were picking up the next room’s conversation."),
        point(1300, 380, "Lampadaire du salon", "Living room floor lamp"),
        point(410, 545, "Table basse", "Coffee table"),
        point(1150, 1030, "Radio de chevet", "Bedside radio"))
    ],
    refused: [t("Couvrir tout l’aquarium", "Cover the whole tank"),
      t("Je veux identifier la voix. Laisse la vitre libre.", "I want to identify the voice. Leave the glass clear.")]
  });
}
