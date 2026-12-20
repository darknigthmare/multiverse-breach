// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "dog-race-rations", universe: "Deadman Wonderland", lead: "exhibit", recall: [2, 1],
    heroId: "ganta_igarashi", name: "Ganta Igarashi",
    itemId: "deadman_collar_candy", item: { name: t("Bonbon de collier Deadman", "Deadman Collar Candy") },
    source: "DLC/DeadmanWonderland/data/requestedUniverseWave.js#ganta_igarashi",
    sourceRefs: ["DLC/DeadmanWonderland/data/requestedUniverseWave.js#ganta_igarashi", "DLC/DeadmanWonderland/data/requestedUniverseWave.js#deadman_collar_candy",
      "src/game/mosaicPlaceProfiles.js#Deadman Wonderland"],
    contentFile: "DLC/DeadmanWonderland/data/mosaicCharacterMissions.js",
    title: t("Le tour de trop", "One lap too many"),
    premise: t("La cloche a lancé une nouvelle course avant la distribution des bonbons.", "The bell started another race before the candy handout."),
    request: t("Vérifie si les derniers ont eu leur part.", "Check whether the last runners got their share."),
    dialogue: t("Sur mon collier, le compte à rebours continue même pendant les rappels du public.", "My collar keeps counting down even while the crowd calls for an encore."),
    clue: t("Le cachet de la ration indique une heure, pas un nombre de tours.", "The ration seal gives a time, never a lap count."),
    site: field("recover", point(820, 550, "Lanterne de fin de course", "Finish lamp"),
      t("Décrocher la lanterne des gradins.", "Unhook the lamp from the stands."),
      t("Son volet rouge est coincé sous un billet.", "A ticket jams the red shutter."), "lamp"),
    question: t("Où signaler la fin de l’épreuve ?", "Where will you signal the finish?"),
    paths: [
      route("queue", t("Guider les retardataires au guichet.", "Lead the stragglers to the booth."),
        t("La file passe avant la reprise de la vente.", "The queue gets served before ticket sales resume."),
        t("J’ai vu la dernière boîte s’ouvrir à temps.", "I saw the last box open in time."),
        point(1100, 550, "Loges", "Boxes"),
        point(1380, 570, "Tambour", "Drum"),
        point(1480, 790, "Billetterie", "Ticket booth")),
      route("stewards", t("Prévenir les gardiens au départ.", "Warn the guards at the start."),
        t("Le prochain départ attend la fin de la distribution.", "The next race waits until the handout ends."),
        t("Ça nous laisse le temps de recompter les rations.", "That gives us time to count the rations again."),
        point(620, 570, "Chapiteau", "Big top"),
        point(410, 545, "Couloirs", "Lanes"),
        point(510, 760, "Ligne de départ", "Starting line"))
    ],
    refused: [t("Faire courir un tour de plus.", "Send them around again."),
      t("Le collier ne leur accordera aucune seconde en plus.", "The collar won’t give them a single extra second.")]
  });
}
