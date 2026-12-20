// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "central-inlay", universe: "Fullmetal Alchemist", lead: "commission", recall: [1, 3],
    heroId: "alphonse_elric", name: "Alphonse Elric",
    itemId: "fullmetal_alchemist_sigil",
    item: { name: t("Craie de transmutation", "Transmutation Chalk"),
      inspection: t("Vérifier la couleur de la craie de transmutation sous le verre.", "Check the color of the transmutation chalk under glass.") },
    source: "DLC/FullmetalAlchemist/data/requestedUniverseWave.js#alphonse_elric",
    sourceRefs: ["DLC/FullmetalAlchemist/data/requestedUniverseWave.js#alphonse_elric",
      "DLC/FullmetalAlchemist/data/loreItemOverrides.js#fullmetal_alchemist_sigil",
      "src/game/mosaicPlaceProfiles.js#Fullmetal Alchemist"],
    contentFile: "DLC/FullmetalAlchemist/data/mosaicCharacterMissions.js",
    title: t("Ce qui manque au cercle", "The missing piece of the circle"),
    premise: t("À Central, une dalle s’est affaissée au milieu d’un cercle de transmutation. La pierre manquante pèse exactement le poids d’un pavé.", "A slab sank in the middle of a transmutation circle at Central. The missing stone weighs exactly as much as one paving block."),
    request: t("Trouve d’où venait ce pavé. Les maçons ont laissé deux reçus pour une seule livraison.", "Find where that block came from. The masons left two receipts for one delivery."),
    dialogue: t("Il y a encore de la craie sous les roues de la charrette. On a dû emporter la dalle avant la fin du tracé.", "There’s still chalk under the cart wheels. Someone took the slab before the drawing was finished."),
    clue: t("La poussière gris bleu de la craie marque les deux reçus. L’un concerne le socle, l’autre la bordure.", "Blue-gray chalk dust marks both receipts. One is for the base, the other for the rim."),
    site: field("recover", point(820, 550, "Équerre du maçon", "Mason’s square"),
      t("Décrocher l’équerre près du cercle.", "Take the square from beside the circle."),
      t("Un côté mesure la largeur du pavé, l’autre la profondeur du trou.", "One arm matches the width of the block, the other the depth of the gap."), "brace"),
    question: t("Où vérifier la quantité de pierre disponible ?", "Where will you check how much stone is available?"),
    paths: [
      route("cart", t("Mesurer la chute sur la charrette.", "Measure the offcut on the cart."),
        t("La pierre de taille permet de combler le socle. La bordure garde la marque de la réparation.", "The cut stone fills the base. The rim still shows where it was mended."),
        t("On peut lire la date dans la jointure. La prochaine équipe saura où regarder.", "You can read the date in the joint. The next crew will know where to look."),
        point(620, 570, "Corps de garde", "Guardhouse"),
        point(700, 790, "Chemin sud", "South road"),
        point(470, 1020, "Charrette", "Cart")),
      route("trench", t("Vérifier les déblais de la tranchée.", "Check the rubble from the trench."),
        t("Les éclats réunis rendent au pavé sa masse initiale et le cercle retrouve sa bordure.", "Together the fragments restore the block’s original mass and complete the rim of the circle."),
        t("J’ai gardé les deux reçus. La prochaine fois qu’on me promet de faire surgir de la pierre, je les ressors.", "I kept both receipts. Next time someone promises me stone out of thin air I’ll show them these."),
        point(1180, 580, "Transmissions", "Signal mast"),
        point(1380, 660, "Poste de surveillance", "Watch post"),
        point(1150, 1030, "Tranchée", "Trench"))
    ],
    refused: [t("Achever le cercle en laissant le socle vide.", "Finish the circle with the base empty."),
      t("La craie dessine la pierre, elle n’en fournit pas la masse.", "Chalk can outline a stone. It can’t supply its mass.")]
  });
}
