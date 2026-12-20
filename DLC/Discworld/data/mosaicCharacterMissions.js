// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "ankh-toll", universe: "Discworld", lead: "field", recall: [3, 1],
    heroId: "vimes_dw", name: "Sam Vimes",
    itemId: "disc_luggage",
    item: { name: t("Bagage en poirier savant", "Sapient Pearwood Luggage"),
      inspection: t("Vérifier sous le Bagage les rangées de petits pieds en poirier.", "Check the rows of tiny pearwood feet under the Luggage.") },
    source: "DLC/Discworld/data/expandedUniverses.js#vimes_dw",
    sourceRefs: ["DLC/Discworld/data/expandedUniverses.js#vimes_dw",
      "DLC/Discworld/data/expandedUniverses.js#disc_luggage",
      "src/game/mosaicPlaceProfiles.js#Discworld"],
    contentFile: "DLC/Discworld/data/mosaicCharacterMissions.js",
    title: t("Le péage à la patte", "A toll by the foot"),
    premise: t("Un voyageur et sa malle doivent payer le péage de l’Ankh au tarif d’une compagnie entière.", "The Ankh toll keeper has charged one traveler with a single trunk enough for a whole company."),
    request: t("Retrouvez-moi les autres passagers avant que le péager ne leur fasse payer le retour.", "Find the other passengers before the toll keeper charges them for the return trip."),
    dialogue: t("J’ai compté cent empreintes, deux semelles et une plainte déposée en bonne et due forme.", "I counted a hundred footprints, two boot prints and one properly filed complaint."),
    clue: t("Les rangées correspondent aux marques du pont, jusqu’au petit talon ébréché.", "The rows match the prints on the bridge, right down to a chipped heel."),
    site: field("scan", point(1380, 570, "Registre du pont", "Bridge ledger"),
      t("Relever les marques de pas sous le registre du péage.", "Trace the footprints under the toll ledger."),
      t("Les empreintes avancent toutes à la même cadence et s’arrêtent net devant une vitrine.", "All the prints keep the same pace and stop dead outside a display case.")),
    question: t("Quel argument présenter au péager ?", "What case should we put to the toll keeper?"),
    paths: [
      route("market", t("Faire attester l’achat d’un seul billet.", "Find proof of a single ticket purchase."),
        t("Le libraire reconnaît le billet coincé entre deux pages du registre.", "The bookseller recognizes the ticket caught between the pages of the ledger."),
        t("Remboursement accepté. Il faudra aller chercher la monnaie dans la malle vous-même.", "Refund approved. You’ll have to get the change out of the trunk yourself."),
        point(560, 580, "Maisons penchées", "Leaning houses"),
        point(410, 545, "Marché", "Market"),
        point(765, 325, "Librairie", "Bookshop")),
      route("river", t("Compter les bagages à l’embarcadère.", "Count the luggage at the landing."),
        t("La barque s’enfonce sous le poids d’une seule malle et de tout son contenu.", "The boat sinks low under the weight of a single trunk and its contents."),
        t("Le batelier confirme. Le péager vient d’inventer une taxe sur le poids des souvenirs.", "The boatman agrees. The toll keeper has just invented a tax on the weight of souvenirs."),
        point(820, 790, "Berge ouest", "West bank"),
        point(1080, 1040, "Hippopotame est", "East hippo"),
        point(1240, 825, "Barque", "Boat"))
    ],
    refused: [t("Faire payer le propriétaire pour chaque pied.", "Charge the owner for every foot."),
      t("Le Guet aurait alors une centaine de témoins à interroger.", "Then the Watch would have a hundred witnesses to question.")]
  });
}
