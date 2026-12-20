// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "centralis-double", universe: "Noob", lead: "field", recall: [3, 2],
    heroId: "sparadrap_noob", name: "Sparadrap",
    itemId: "noob_bug_report", item: { name: t("Parchemin rapport de bug", "Bug Report Scroll") },
    source: "DLC/Noob/data/expandedUniverses.js#sparadrap_noob",
    sourceRefs: ["DLC/Noob/data/expandedUniverses.js#sparadrap_noob", "DLC/Noob/data/expandedUniverses.js#noob_bug_report",
      "src/game/mosaicPlaceProfiles.js#Noob"],
    contentFile: "DLC/Noob/data/mosaicCharacterMissions.js",
    title: t("Une guilde pour le prix de deux", "Two guilds for the price of one"),
    premise: t("Le panneau de Centralis réclame deux soigneurs pour une seule place de raid.", "The Centralis board wants two healers for a single raid slot."),
    request: t("J’ai accepté les deux invitations. Comment je fais maintenant ?", "I accepted both invites. What do I do now?"),
    dialogue: t("Je viens de recevoir un message de moi-même qui me demande où je suis.", "I just got a message from myself asking where I am."),
    clue: t("Le formulaire exige de reproduire le bug avec un seul personnage.", "The form asks you to reproduce the bug with one character."),
    site: field("scan", point(820, 550, "Tableau de guilde", "Guild board"),
      t("Comparer les numéros des annonces.", "Compare the posting numbers."),
      t("La seconde invitation reproduit le numéro de la première.", "The second invite copies the first invite’s number.")),
    question: t("Où reproduire le doublon ?", "Where will you reproduce the duplicate?"),
    paths: [
      route("inn", t("Refaire l’inscription depuis l’auberge.", "Sign up again from the inn."),
        t("La guilde reçoit deux demandes pour une seule chambre.", "The guild gets two requests for one room."),
        t("Je retire la seconde. Au moins on économise une nuit.", "I’ll cancel the second one. At least we save a night’s rent."),
        point(490, 580, "Palais", "Palace"),
        point(510, 760, "Échoppes", "Shops"),
        point(470, 1020, "Auberge", "Inn")),
      route("book", t("Comparer les journaux de la bibliothèque.", "Compare the library logs."),
        t("Chaque invitation possède deux entrées à la même seconde.", "Every invite has two entries in the same second."),
        t("J’ai envoyé le rapport une fois. J’espère.", "I sent the report once. I hope."),
        point(990, 335, "Écu", "Shield"),
        point(1300, 380, "Tour de guet", "Watchtower"),
        point(1170, 580, "Bibliothèque", "Library"))
    ],
    refused: [t("Faire payer deux fois les soins.", "Charge twice for healing."),
      t("Je n’ai toujours qu’une barre de mana.", "I still only have one mana bar.")]
  });
}
