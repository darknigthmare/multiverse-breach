export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "awning-seat", universe: "Noelle Perna", lead: "commission", recall: [3, 1],
    heroId: "mado_perna", name: "Mado la Nicoise",
    itemId: "perna_scarf", item: { name: t("Foulard de Mado", "Mado’s scarf") },
    source: "DLC/NoellePerna/data/expandedUniverses.js#mado_perna",
    sourceRefs: ["DLC/NoellePerna/data/expandedUniverses.js#mado_perna", "DLC/NoellePerna/data/expandedUniverses.js#perna_scarf", "src/game/mosaicPlaceProfiles.js#Noelle Perna"],
    contentFile: "DLC/NoellePerna/data/mosaicCharacterMissions.js",
    title: t("Deux cafés à l’ombre", "Two coffees in the shade"),
    premise: t("Le vent de mer emporte les réservations du soir.", "The sea breeze is stealing this evening’s reservations."),
    request: t("Cale le guéridon et choisis où on installe les habitués.", "Steady the little table and find seats for our regulars."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Guéridon sous les volets ».", "Use the exhibit to pick a lead first. Then head for Cafe table beneath the shutters."),
    clue: t("Sous le nœud du foulard, un ticket pour deux cafés.", "A ticket for two coffees is tucked in the knot."),
    site: field("secure", point(1450, 790, "Guéridon sous les volets", "Table under the shutters"),
      t("Sécuriser « Guéridon sous les volets » au repère « Guéridon sous les volets ».", "Secure the table under the shutters at Cafe table beneath the shutters."),
      t("Le pied tenait sur une carte du bar.", "A menu had been propping up the table leg.")),
    question: t("Quelle piste suivre pour « Deux cafés à l’ombre » ?", "Which lead should you follow for “Two coffees in the shade”?"),
    paths: [
      route("cafe", t("Ouvrir la terrasse du bar", "Open the café terrace"),
        t("Itinéraire retenu. Rejoins « Parasol de la place », puis « Table de terrasse » et termine au repère « Bar des Oiseaux ».", "Route chosen. Go to Parasol in the square, then Terrace table and finish at Bar des Oiseaux."),
        t("Ils gardent leur fenêtre sur la rue.", "They get to keep their view of the street."),
        point(1150, 1030, "Parasol de la place", "Parasol in the square"),
        point(550, 1000, "Table de terrasse", "Terrace table"),
        point(765, 325, "Bar des Oiseaux", "Bar des Oiseaux")),
      route("mic", t("Placer deux sièges près de l’estrade", "Pull up two seats by the stage"),
        t("Itinéraire retenu. Rejoins « Arbre de la terrasse », puis « Amplificateur de scène » et termine au repère « Estrade de Mado ».", "Route chosen. Go to Terrace tree, then Stage amplifier and finish at Mado’s stage."),
        t("Pour une fois, les premiers rires viendront de devant.", "For once the first laughs will come from the front."),
        point(1480, 550, "Arbre de la terrasse", "Terrace tree"),
        point(410, 545, "Amplificateur de scène", "Stage amplifier"),
        point(1100, 550, "Estrade de Mado", "Mado’s stage"))
    ],
    refused: [t("Plier tous les parasols", "Fold every parasol"),
      t("Les clients ont réservé deux places à l’ombre.", "The customers reserved two seats in the shade.")]
  });
}
