export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-mr-bean", universe: "Mr. Bean", lead: "field", recall: [2, 3],
    heroId: "mr_bean_bean", name: "Mr. Bean",
    itemId: "mr_bean_mini_keys", item: { name: t("Clés de la Mini", "Mini keys") },
    source: "DLC/MrBean/data/expandedUniverses.js#Mr. Bean",
    sourceRefs: ["DLC/MrBean/data/expandedUniverses.js#Mr. Bean", "DLC/MrBean/data/canonRosterWavePartB.js#Clés de la Mini", "src/game/mosaicPlaceProfiles.js#Mr. Bean"],
    contentFile: "DLC/MrBean/data/mosaicCharacterMissions.js",
    title: t("La bonne copie", "The right paper"),
    premise: t("J’ai révisé la mauvaise couleur.", "I studied the wrong colour."),
    request: t("Trouve le sujet vert.", "Find the green paper."),
    dialogue: t("Commence par le repère « Enveloppes de secours ». Il faudra comparer ton constat avec la vitrine.", "Start at Spare envelopes. Check your findings against the exhibit."),
    clue: t("Une étiquette bleue.", "A blue tag."),
    site: field("recover", point(720, 750, "Enveloppe verte", "Green envelope"),
      t("Récupérer « Enveloppe verte » au repère « Enveloppes de secours ».", "Collect the green envelope at Spare envelopes."),
      t("Le vert est au verso.", "Green is on the reverse."), "probe"),
    question: t("Quelle piste suivre pour « La bonne copie » ?", "Which lead should you follow for “The right paper”?"),
    paths: [
      route("papers", t("Retourner le sujet", "Flip the paper"),
        t("Itinéraire retenu. Rejoins « Tableau de l’épreuve », puis « Place du fond » et termine au repère « Table des sujets ».", "Route chosen. Go to Exam blackboard, then Back seat and finish at Exam papers."),
        t("Les bonnes questions, enfin !", "The right questions at last!"),
        point(765, 325, "Tableau de l’épreuve", "Exam blackboard"),
        point(1150, 1030, "Place du fond", "Back seat"),
        point(550, 1000, "Table des sujets", "Exam papers")),
      route("desk", t("Colorier la copie", "Colour the paper"),
        t("Itinéraire retenu. Rejoins « Pot de crayons », puis « Pupitre de l’encrier » et termine au repère « Pupitre aux crayons ».", "Route chosen. Go to Pencil cup, then Ink desk and finish at Pencil desk."),
        t("Au moins la couleur est juste.", "At least the colour is right."),
        point(1450, 790, "Pot de crayons", "Pencil cup"),
        point(1120, 550, "Pupitre de l’encrier", "Ink desk"),
        point(505, 285, "Pupitre aux crayons", "Pencil desk"))
    ],
    refused: [t("Copier le voisin", "Copy next door"),
      t("Il dessine un ours.", "He’s drawing a bear.")]
  });
}
