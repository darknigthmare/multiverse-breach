export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-malcolm-in-the-middle", universe: "Malcolm in the Middle", lead: "exhibit", recall: [1, 2],
    heroId: "malcolm_wilkerson", name: "Malcolm",
    itemId: "malcolm_sigil", item: { name: t("Manuel des Krelboynes", "Krelboyne Textbook") },
    source: "DLC/MalcolmInTheMiddle/data/expandedUniverses.js#malcolm_wilkerson",
    sourceRefs: ["DLC/MalcolmInTheMiddle/data/expandedUniverses.js#malcolm_wilkerson", "DLC/MalcolmInTheMiddle/data/loreItemOverrides.js#Manuel des Krelboynes", "src/game/mosaicPlaceProfiles.js#Malcolm in the Middle"],
    contentFile: "DLC/MalcolmInTheMiddle/data/mosaicCharacterMissions.js",
    title: t("Physique familiale", "Family physics"),
    premise: t("Un vélo survole la clôture.", "A bike clears the fence."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Palissade abîmée ».", "Help me understand what is happening near Broken picket fence."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Palissade abîmée ».", "The display case holds a clue. Look for Broken picket fence as well."),
    clue: t("Malcolm calcule la chute.", "Malcolm calculates impact."),
    site: field("secure", point(1510, 305, "Planche fendue", "Split plank"),
      t("Sécuriser « Planche fendue » au repère « Palissade abîmée ».", "Secure the split plank at Broken picket fence."),
      t("« Planche fendue » · La voie est sûre. Les deux itinéraires sont praticables.", "Split plank · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Physique familiale » ?", "Which lead should you follow for “Family physics”?"),
    paths: [
      route("bike", t("Freiner le vélo", "Brake the bike"),
        t("Itinéraire retenu. Rejoins « Glacière », puis « Vieux pneus » et termine au repère « Vélo oublié ».", "Route chosen. Go to Cooler, then Old tyres and finish at Forgotten bike."),
        t("La maison tient.", "The house stands."),
        point(1150, 1030, "Glacière", "Cooler"),
        point(510, 760, "Vieux pneus", "Old tyres"),
        point(550, 1000, "Vélo oublié", "Forgotten bike")),
      route("ash", t("Tendre le linge", "Hang laundry"),
        t("Itinéraire retenu. Rejoins « Linge de la famille », puis « Maison du jardin » et termine au repère « Arbre de la cour ».", "Route chosen. Go to Family laundry, then House by the garden and finish at Yard tree."),
        t("Atterrissage en douceur.", "Soft landing."),
        point(510, 550, "Linge de la famille", "Family laundry"),
        point(820, 550, "Maison du jardin", "House by the garden"),
        point(1300, 380, "Arbre de la cour", "Yard tree"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Palissade abîmée » doit rester sûr.", "The route past Broken picket fence must stay safe.")]
  });
}
