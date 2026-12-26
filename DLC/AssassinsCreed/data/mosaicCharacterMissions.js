export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-assassins-creed", universe: "Assassin's Creed", lead: "commission", recall: [3, 1],
    heroId: "ezio_auditore_ac", name: "Ezio Auditore",
    itemId: "assassins_creed_hidden_blade", item: { name: t("Lame secrète", "Hidden blade") },
    source: "DLC/AssassinsCreed/data/expandedUniverses.js#ezio_auditore_ac",
    sourceRefs: ["DLC/AssassinsCreed/data/expandedUniverses.js#ezio_auditore_ac", "DLC/AssassinsCreed/data/expandedUniverses.js#Lame secrete", "src/game/mosaicPlaceProfiles.js#Assassin's Creed"],
    contentFile: "DLC/AssassinsCreed/data/mosaicCharacterMissions.js",
    title: t("Un fil sur les toits", "A thread across the roofs"),
    premise: t("Un drapier livre ses dettes par les toits.", "A draper sends his debts over the rooftops."),
    request: t("Retrouve son créancier.", "Find his creditor."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Maison des drapiers ».", "Use the exhibit to pick a lead first. Then head for Drapers’ house."),
    clue: t("Un fil rouge colle au ressort.", "Red thread clings to the spring."),
    site: field("scan", point(1300, 380, "Ourlet de velours", "Velvet hem"),
      t("Examiner « Ourlet de velours » au repère « Maison des drapiers ».", "Inspect the velvet hem at Drapers’ house."),
      t("Les coutures dessinent des fleurs.", "The seams form flowers.")),
    question: t("Quelle piste suivre pour « Un fil sur les toits » ?", "Which lead should you follow for “A thread across the roofs”?"),
    paths: [
      route("loggia", t("Guetter le balcon", "Watch the balcony"),
        t("Itinéraire retenu. Rejoins « Borne de la grille », puis « Maison du portier » et termine au repère « Loggia fleurie ».", "Route chosen. Go to Gate post, then Porter’s house and finish at Flower loggia."),
        t("Une main tire le fil à l’aube.", "A hand pulls the thread at dawn."),
        point(760, 780, "Borne de la grille", "Gate post"),
        point(550, 1000, "Maison du portier", "Porter’s house"),
        point(510, 550, "Loggia fleurie", "Flower loggia")),
      route("garden", t("Suivre les pétales", "Follow the petals"),
        t("Itinéraire retenu. Rejoins « Coupole octogonale », puis « Campanile » et termine au repère « Jardin du levant ».", "Route chosen. Go to Octagonal dome, then Bell tower and finish at Eastern garden."),
        t("La dette est enterrée sous un rosier.", "The debt lies buried under a rosebush."),
        point(820, 550, "Coupole octogonale", "Octagonal dome"),
        point(990, 335, "Campanile", "Bell tower"),
        point(1480, 790, "Jardin du levant", "Eastern garden"))
    ],
    refused: [t("Sonner l’alarme", "Raise the alarm"),
      t("Le messager filerait.", "The courier would vanish.")]
  });
}
