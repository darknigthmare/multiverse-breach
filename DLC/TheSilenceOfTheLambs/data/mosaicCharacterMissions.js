export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "baltimore-copy", universe: "The Silence of the Lambs", lead: "exhibit", recall: [1, 2],
    heroId: "clarice_starling", name: "Clarice Starling",
    itemId: "silence_of_the_lambs_case_file", item: { name: t("Dossier Buffalo Bill", "Buffalo Bill file") },
    source: "DLC/TheSilenceOfTheLambs/data/expandedUniverses.js#clarice_starling",
    sourceRefs: ["DLC/TheSilenceOfTheLambs/data/expandedUniverses.js#clarice_starling", "src/game/heroes.js#silence_of_the_lambs_case_file", "src/game/mosaicPlaceProfiles.js#The Silence of the Lambs"],
    contentFile: "DLC/TheSilenceOfTheLambs/data/mosaicCharacterMissions.js",
    title: t("Une visite sans date", "An undated visit"),
    premise: t("Le registre du parloir contient une signature sans date.", "The visitors’ log holds an undated signature."),
    request: t("Compare les marges du registre avant que je demande un autre entretien.", "Check the margins before I request another interview."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Chariot des dossiers ».", "The display case holds a clue. Look for File trolley as well."),
    clue: t("Le papier du dossier a deux trous de classeur décalés.", "The file paper has two offset binder holes."),
    site: field("scan", point(470, 1020, "Copie du registre", "Copy of the log"),
      t("Examiner « Copie du registre » au repère « Chariot des dossiers ».", "Inspect the copy of the log at File trolley."),
      t("Les trous correspondent à une page montée à l’envers.", "The holes match a page filed upside down.")),
    question: t("Quelle piste suivre pour « Une visite sans date » ?", "Which lead should you follow for “An undated visit”?"),
    paths: [
      route("chest", t("Classer la page aux archives", "File the page in the archives"),
        t("Itinéraire retenu. Rejoins « Grille intérieure », puis « Escalier de l’aile » et termine au repère « Coffre des registres ».", "Route chosen. Go to Inner grille, then Wing stairs and finish at Records chest."),
        t("Le registre complet confirme un rendez-vous du matin.", "The complete log confirms a morning visit."),
        point(1480, 550, "Grille intérieure", "Inner grille"),
        point(1510, 305, "Escalier de l’aile", "Wing stairs"),
        point(1120, 790, "Coffre des registres", "Records chest")),
      route("glass", t("Confirmer la visite au parloir", "Confirm the visit at the glass booth"),
        t("Itinéraire retenu. Rejoins « Écran du couloir », puis « Interphone du sas » et termine au repère « Parloir de verre ».", "Route chosen. Go to Corridor screen, then Lobby intercom and finish at Glass visiting room."),
        t("Le témoin reconnaît l’écriture de l’accueil.", "The witness recognises the receptionist’s handwriting."),
        point(1120, 550, "Écran du couloir", "Corridor screen"),
        point(700, 790, "Interphone du sas", "Lobby intercom"),
        point(820, 550, "Parloir de verre", "Glass visiting room"))
    ],
    refused: [t("Inscrire la date du jour", "Write in today’s date"),
      t("On cherche le jour de la visite, pas celui du relevé.", "We need the day of the visit, not today’s date.")]
  });
}
