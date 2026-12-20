// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "camelot-vote", universe: "Kaamelott", lead: "commission", recall: [1, 2],
    heroId: "arthur_kaamelott", name: "Arthur Pendragon",
    itemId: "kaamelott_table_ronde", item: { name: t("Dossier de Table Ronde", "Round Table Dossier") },
    source: "DLC/Kaamelott/data/expandedUniverses.js#arthur_kaamelott",
    sourceRefs: ["DLC/Kaamelott/data/expandedUniverses.js#arthur_kaamelott", "DLC/Kaamelott/data/expandedUniverses.js#kaamelott_table_ronde",
      "src/game/mosaicPlaceProfiles.js#Kaamelott"],
    contentFile: "DLC/Kaamelott/data/mosaicCharacterMissions.js",
    title: t("La séance des absents", "The meeting of the absent"),
    premise: t("À Kaamelott, deux chevaliers ont signé le compte rendu d’une séance annulée.", "Two knights signed the minutes of a canceled meeting at Camelot."),
    request: t("Éclaircissez ça avant que je convoque les absents pour leur demander où ils étaient.", "Sort this out before I summon the absentees to ask them where they were."),
    dialogue: t("J’ai vu passer deux parchemins. Les deux portent le même pli de travers.", "Two scrolls came across my desk. Both have the same crooked fold."),
    clue: t("Une seconde date se devine sous la cire du dossier.", "A second date peeks through the wax on the file."),
    site: field("recover", point(820, 550, "Lampe du conseil", "Council lamp"),
      t("Emprunter la lampe du conseil.", "Borrow the council lamp."),
      t("La lumière rasante fait ressortir les anciennes empreintes.", "Raking light brings out the older impressions."), "lamp"),
    question: t("Où vérifier la date de la réunion ?", "Where should we check the meeting date?"),
    paths: [
      route("archive", t("Comparer le registre des archives.", "Compare the archive register."),
        t("La convocation initiale a servi de feuille de présence.", "The original summons doubled as the attendance sheet."),
        t("Je vais faire relier les deux pages ensemble. Ça limitera les innovations.", "I’ll have those pages bound together. That should curb innovation."),
        point(1100, 550, "Taverne", "Tavern"),
        point(1240, 825, "Ormes", "Elms"),
        point(1080, 1040, "Archives", "Archives")),
      route("stable", t("Lire les bons de fourrage aux écuries.", "Read the stable fodder slips."),
        t("Les deux chevaux étaient déjà repartis la veille.", "Both horses had left the previous day."),
        t("Très bien. La prochaine fois, on demandera aux chevaux de signer.", "Fine. Next time we’ll get the horses to sign."),
        point(700, 790, "Foin", "Hay"),
        point(510, 760, "Forge", "Forge"),
        point(410, 545, "Écuries", "Stables"))
    ],
    refused: [t("Ajouter les absents au vote.", "Count the absentees’ votes."),
      t("On a déjà du mal à compter les présents.", "We can barely count the people who are here.")]
  });
}
