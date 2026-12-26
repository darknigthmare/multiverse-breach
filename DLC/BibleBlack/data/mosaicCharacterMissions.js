export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-bible-black", universe: "Bible Black", lead: "field", recall: [2, 3],
    heroId: "bible_black_taki_minase", name: "Taki Minase",
    itemId: "bible_black_sealed_grimoire", item: { name: t("Grimoire noir scellé", "Sealed Black Grimoire") },
    source: "DLC/BibleBlack/data/canonRosterWavePartE.js#Taki Minase",
    sourceRefs: ["DLC/BibleBlack/data/canonRosterWavePartE.js#Taki Minase", "DLC/BibleBlack/data/canonRosterWavePartE.js#Grimoire noir scellé", "src/game/mosaicPlaceProfiles.js#Bible Black"],
    contentFile: "DLC/BibleBlack/data/mosaicCharacterMissions.js",
    title: t("Sceau en négatif", "Negative seal"),
    premise: t("Un sceau efface les noms.", "A seal erases names."),
    request: t("Vérifie la piste « Miroir noir » et reviens me raconter ce que tu as vu.", "Check the “Black mirror” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Vitrine des sceaux ». Il faudra comparer ton constat avec la vitrine.", "Start at Seal display. Check your findings against the exhibit."),
    clue: t("Le reflet conserve les lettres.", "Reflections preserve letters."),
    site: field("recover", point(765, 325, "Miroir noir", "Black mirror"),
      t("Récupérer « Miroir noir » au repère « Vitrine des sceaux ».", "Collect the black mirror at Seal display."),
      t("« Miroir noir » · Objet en main. Transporte-le jusqu’au dernier repère.", "Black mirror · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Sceau en négatif » ?", "Which lead should you follow for “Negative seal”?"),
    paths: [
      route("royal", t("Recopier les entrées", "Copy the entries"),
        t("Itinéraire retenu. Rejoins « Dévidoir des inventaires », puis « Escalier scellé du sous-sol » et termine au repère « Rayonnage des registres ».", "Route chosen. Go to Inventory scroll, then Sealed basement stairs and finish at Ledger shelves."),
        t("Les noms reviennent.", "Names return."),
        point(1300, 380, "Dévidoir des inventaires", "Inventory scroll"),
        point(990, 335, "Escalier scellé du sous-sol", "Sealed basement stairs"),
        point(1510, 305, "Rayonnage des registres", "Ledger shelves")),
      route("press", t("Imprimer le reflet", "Print the reflection"),
        t("Itinéraire retenu. Rejoins « Rayonnage extérieur », puis « Roue de lecture » et termine au repère « Presse du relieur ».", "Route chosen. Go to Outer bookshelf, then Book wheel and finish at Bookbinder’s press."),
        t("Le sceau reste fermé.", "The seal stays shut."),
        point(610, 570, "Rayonnage extérieur", "Outer bookshelf"),
        point(550, 1000, "Roue de lecture", "Book wheel"),
        point(1150, 1030, "Presse du relieur", "Bookbinder’s press"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Miroir noir » doit arriver à destination.", "The black mirror must reach its destination.")]
  });
}
