export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-overlord-anime", universe: "Overlord Anime", lead: "exhibit", recall: [1, 2],
    heroId: "ainz_overlord", name: "Ainz Ooal Gown",
    itemId: "overlord_anime_sigil", item: { name: t("Sceptre d’Ainz Ooal Gown", "Staff of Ainz Ooal Gown") },
    source: "DLC/OverlordAnime/data/expandedUniverses.js#ainz_overlord",
    sourceRefs: ["DLC/OverlordAnime/data/expandedUniverses.js#ainz_overlord", "DLC/OverlordAnime/data/loreItemOverrides.js#Sceptre d Ainz Ooal Gown", "src/game/mosaicPlaceProfiles.js#Overlord Anime"],
    contentFile: "DLC/OverlordAnime/data/mosaicCharacterMissions.js",
    title: t("Audience violette", "Violet audience"),
    premise: t("Nazarick réclame audience.", "Nazarick seeks audience."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Colonne d’améthyste ».", "Help me understand what is happening near Amethyst column."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Colonne d’améthyste ».", "The display case holds a clue. Look for Amethyst column as well."),
    clue: t("Le sceptre absorbe la lumière.", "The staff absorbs light."),
    site: field("recover", point(1150, 1030, "Éclat royal", "Royal shard"),
      t("Récupérer « Éclat royal » au repère « Colonne d’améthyste ».", "Collect the royal shard at Amethyst column."),
      t("« Éclat royal » · Objet en main. Transporte-le jusqu’au dernier repère.", "Royal shard · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Audience violette » ?", "Which lead should you follow for “Violet audience”?"),
    paths: [
      route("throne", t("Illuminer le trône", "Light the throne"),
        t("Itinéraire retenu. Rejoins « Trésor de l’antichambre », puis « Portique des serments » et termine au repère « Trône des audiences ».", "Route chosen. Go to Antechamber treasure, then Oath portal and finish at Audience chamber throne."),
        t("Ainz apparaît.", "Ainz appears."),
        point(1480, 790, "Trésor de l’antichambre", "Antechamber treasure"),
        point(510, 550, "Portique des serments", "Oath portal"),
        point(820, 550, "Trône des audiences", "Audience chamber throne")),
      route("crown", t("Couronner l’offrande", "Crown the offering"),
        t("Itinéraire retenu. Rejoins « Salle des coffres », puis « Portique de la crypte » et termine au repère « Couronne votive ».", "Route chosen. Go to Vault, then Crypt gateway and finish at Votive crown."),
        t("La salle s’incline.", "The hall bows."),
        point(1480, 550, "Salle des coffres", "Vault"),
        point(1300, 380, "Portique de la crypte", "Crypt gateway"),
        point(505, 285, "Couronne votive", "Votive crown"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Éclat royal » doit arriver à destination.", "The royal shard must reach its destination.")]
  });
}
