export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-asterix-obelix", universe: "Asterix & Obelix", lead: "exhibit", recall: [1, 2],
    heroId: "asterix_gaul", name: "Asterix",
    itemId: "asterix_obelix_magic_potion", item: { name: t("Gourde de potion magique", "Magic potion flask") },
    source: "DLC/AsterixObelix/data/expandedUniverses.js#asterix_gaul",
    sourceRefs: ["DLC/AsterixObelix/data/expandedUniverses.js#asterix_gaul", "DLC/AsterixObelix/data/expandedUniverses.js#Gourde de potion magique", "src/game/mosaicPlaceProfiles.js#Asterix & Obelix"],
    contentFile: "DLC/AsterixObelix/data/mosaicCharacterMissions.js",
    title: t("Le sanglier volant", "The flying boar"),
    premise: t("Le rôti a survolé trois huttes.", "The roast flew over three huts."),
    request: t("Trouve une parade avant le banquet.", "Find a fix before the feast."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Broche des festivités ».", "The display case holds a clue. Look for Roasting spit as well."),
    clue: t("Une goutte perle au goulot.", "A drop beads at the rim."),
    site: field("recover", point(1120, 550, "Support de broche", "Spit support"),
      t("Récupérer « Support de broche » au repère « Broche des festivités ».", "Collect the spit support at Roasting spit."),
      t("Le bois imbibé plie comme un arc.", "The soaked wood bends like a bow."), "brace"),
    question: t("Quelle piste suivre pour « Le sanglier volant » ?", "Which lead should you follow for “The flying boar”?"),
    paths: [
      route("smith", t("Forger un arceau", "Forge a hoop"),
        t("Itinéraire retenu. Rejoins « Camp du chaudron », puis « Réserve de bois » et termine au repère « Forge du village ».", "Route chosen. Go to Cauldron camp, then Woodpile and finish at Village forge."),
        t("Le fer résiste à la potion.", "Iron holds against the potion."),
        point(1150, 1030, "Camp du chaudron", "Cauldron camp"),
        point(1480, 790, "Réserve de bois", "Woodpile"),
        point(1300, 380, "Forge du village", "Village forge")),
      route("bench", t("Servir à la découpe", "Carve at the table"),
        t("Itinéraire retenu. Rejoins « Grande maison du banquet », puis « Réserve des menhirs » et termine au repère « Table du banquet ».", "Route chosen. Go to Great banquet hall, then Menhir yard and finish at Banquet table."),
        t("Le rôti voyage enfin par tranches.", "The roast finally travels in slices."),
        point(820, 550, "Grande maison du banquet", "Great banquet hall"),
        point(505, 285, "Réserve des menhirs", "Menhir yard"),
        point(550, 1000, "Table du banquet", "Banquet table"))
    ],
    refused: [t("Huiler à la potion", "Grease with potion"),
      t("On perdrait aussi la broche.", "We’d lose the spit too.")]
  });
}
