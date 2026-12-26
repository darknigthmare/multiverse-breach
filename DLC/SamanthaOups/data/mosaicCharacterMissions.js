export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "misdialled-tea", universe: "Samantha Oups!", lead: "exhibit", recall: [1, 2],
    heroId: "samantha_oups", name: "Samantha",
    itemId: "oups_phone", item: { name: t("Téléphone mal compris", "Misunderstood telephone") },
    source: "DLC/SamanthaOups/data/expandedUniverses.js#samantha_oups",
    sourceRefs: ["DLC/SamanthaOups/data/expandedUniverses.js#samantha_oups", "DLC/SamanthaOups/data/expandedUniverses.js#oups_phone", "src/game/mosaicPlaceProfiles.js#Samantha Oups!"],
    contentFile: "DLC/SamanthaOups/data/mosaicCharacterMissions.js",
    title: t("Thé ou télé", "Tea or TV"),
    premise: t("Deux invités attendent la même émission dans des pièces différentes.", "Two guests are waiting for the same show in different rooms."),
    request: t("Relis mon carnet. J’ai promis du thé ou la télé ?", "Check my diary. Did I promise tea or TV?"),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Carnet ouvert ».", "The display case holds a clue. Look for Open notebook as well."),
    clue: t("Un sachet de thé pend au cordon du combiné.", "A tea bag hangs from the handset cord."),
    site: field("scan", point(1480, 790, "Carnet des rendez-vous", "Appointment book"),
      t("Examiner « Carnet des rendez-vous » au repère « Carnet ouvert ».", "Inspect the appointment book at Open notebook."),
      t("Le dernier mot a disparu sous une auréole de tasse.", "A cup ring has erased the last word.")),
    question: t("Quelle piste suivre pour « Thé ou télé » ?", "Which lead should you follow for “Tea or TV”?"),
    paths: [
      route("tea", t("Mettre les tasses sur la table", "Set out the cups"),
        t("Itinéraire retenu. Rejoins « Fauteuil à oreilles », puis « Téléphone à cadran » et termine au repère « Service à thé ».", "Route chosen. Go to Wing chair, then Rotary telephone and finish at Tea service."),
        t("Les deux invités voulaient du thé devant la télé.", "Both guests wanted tea in front of the TV."),
        point(765, 325, "Fauteuil à oreilles", "Wing chair"),
        point(1120, 550, "Téléphone à cadran", "Rotary telephone"),
        point(490, 550, "Service à thé", "Tea service")),
      route("mirror", t("Lire la page dans la glace", "Read the page in the mirror"),
        t("Itinéraire retenu. Rejoins « Lit de bois », puis « Jardinière fleurie » et termine au repère « Glace de loge ».", "Route chosen. Go to Wooden bed, then Flower box and finish at Dressing mirror."),
        t("C’était « théâtre ». J’espère qu’ils aiment improviser.", "It said “theatre”. I hope they like to improvise."),
        point(1510, 305, "Lit de bois", "Wooden bed"),
        point(1150, 1030, "Jardinière fleurie", "Flower box"),
        point(470, 1020, "Glace de loge", "Dressing mirror"))
    ],
    refused: [t("Rayer les deux rendez-vous", "Cross out both appointments"),
      t("Les invités sont déjà là. Il faut les recevoir.", "The guests are already here. We have to welcome them.")]
  });
}
