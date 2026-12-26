export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-tokyo-ghoul", universe: "Tokyo Ghoul", lead: "exhibit", recall: [1, 2],
    heroId: "ken_kaneki", name: "Ken Kaneki",
    itemId: "tokyo_ghoul_sigil", item: { name: t("Mallette quinque", "Quinque Case") },
    source: "DLC/TokyoGhoul/data/requestedUniverseWave.js#ken_kaneki",
    sourceRefs: ["DLC/TokyoGhoul/data/requestedUniverseWave.js#ken_kaneki", "DLC/TokyoGhoul/data/loreItemOverrides.js#Mallette quinque", "src/game/mosaicPlaceProfiles.js#Tokyo Ghoul"],
    contentFile: "DLC/TokyoGhoul/data/mosaicCharacterMissions.js",
    title: t("Lecture nocturne", "Night reading"),
    premise: t("Un lecteur oublie son livre.", "A reader forgets a book."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Librairie du passage ».", "Help me understand what is happening near Passage bookshop."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Librairie du passage ».", "The display case holds a clue. Look for Passage bookshop as well."),
    clue: t("La mallette sent le café.", "The case smells of coffee."),
    site: field("secure", point(510, 550, "Livre scellé", "Sealed book"),
      t("Sécuriser « Livre scellé » au repère « Librairie du passage ».", "Secure the sealed book at Passage bookshop."),
      t("« Livre scellé » · La voie est sûre. Les deux itinéraires sont praticables.", "Sealed book · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Lecture nocturne » ?", "Which lead should you follow for “Night reading”?"),
    paths: [
      route("cafe", t("Retourner au café", "Return to the café"),
        t("Itinéraire retenu. Rejoins « Bassin des carpes », puis « Échoppe de la cour » et termine au repère « Refuge du café ».", "Route chosen. Go to Carp pond, then Courtyard stall and finish at Café hideout."),
        t("Kaneki retrouve le lecteur.", "Kaneki finds the reader."),
        point(550, 1000, "Bassin des carpes", "Carp pond"),
        point(1300, 380, "Échoppe de la cour", "Courtyard stall"),
        point(820, 550, "Refuge du café", "Café hideout")),
      route("wing", t("Classer le volume", "File the volume"),
        t("Itinéraire retenu. Rejoins « Verrière du vingtième », puis « Abri de verre » et termine au repère « Aile des archives ».", "Route chosen. Go to Ward 20 skylight, then Glass shelter and finish at Archive wing."),
        t("Une lettre tombe.", "A letter falls."),
        point(1120, 550, "Verrière du vingtième", "Ward 20 skylight"),
        point(1150, 1030, "Abri de verre", "Glass shelter"),
        point(1510, 305, "Aile des archives", "Archive wing"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Librairie du passage » doit rester sûr.", "The route past Passage bookshop must stay safe.")]
  });
}
