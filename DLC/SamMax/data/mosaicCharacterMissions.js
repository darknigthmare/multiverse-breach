// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "desoto-call", universe: "Sam & Max", lead: "exhibit", recall: [1, 3],
    heroId: "sam_and_max_sam_deduction", name: "Sam",
    itemId: "sam_and_max_desoto_adventurer", item: { name: t("DeSoto Adventurer", "DeSoto Adventurer") },
    source: "DLC/SamMax/data/canonRosterWavePartJ.js#sam_and_max_sam_deduction",
    sourceRefs: ["DLC/SamMax/data/canonRosterWavePartJ.js#sam_and_max_sam_deduction", "DLC/SamMax/data/canonRosterWavePartJ.js#sam_and_max_desoto_adventurer",
      "src/game/mosaicPlaceProfiles.js#Sam & Max"],
    contentFile: "DLC/SamMax/data/mosaicCharacterMissions.js",
    title: t("Un appel sur quatre roues", "A call on four wheels"),
    premise: t("La sirène couvre la sonnerie du bureau de la police freelance.", "The siren drowns out the Freelance Police office phone."),
    request: t("Retrouve qui a commandé une voiture de patrouille pour notre bureau.", "Find out who ordered a patrol car for our office."),
    dialogue: t("Le client raccroche exactement quand je décroche. Un véritable professionnel.", "The caller hangs up the instant I pick up. A true professional."),
    clue: t("Dans la DeSoto, le câble du micro rejoint celui de la sirène.", "In the DeSoto the microphone lead joins the siren cable."),
    site: field("repair", point(620, 570, "Standard du bureau", "Office switchboard"),
      t("Rebrancher le standard téléphonique.", "Reconnect the switchboard."),
      t("Une ligne interne diffuse la sonnerie dans le micro.", "An internal line feeds the ring into the microphone.")),
    question: t("Comment identifier cette ligne ?", "How will you identify the line?"),
    paths: [
      route("files", t("Suivre les factures jusqu’au classeur.", "Follow the bills to the file cabinet."),
        t("Un abonnement au nom du bureau aboutit à la voiture.", "An office subscription rings through to the car."),
        t("On enquête donc sur nos frais de déplacement. Garde les reçus.", "So we’re investigating our travel expenses. Keep the receipts."),
        point(505, 285, "Journal", "Newspaper"),
        point(765, 325, "Plaques", "Plates"),
        point(1100, 550, "Classeur", "File cabinet")),
      route("desk", t("Faire imprimer le relevé des appels.", "Print the call log."),
        t("Le dernier appel vient de la touche de rappel automatique.", "The last call came from the redial button."),
        t("Excellent alibi. Notre suspect a passé la nuit au bureau.", "Excellent alibi. Our suspect spent the night at the office."),
        point(720, 750, "Canapé", "Couch"),
        point(550, 1000, "Machine à écrire", "Typewriter"),
        point(1080, 1040, "Feuillets", "Pages"))
    ],
    refused: [t("Envoyer la facture au client.", "Bill the caller."),
      t("Nous paierions la course dans les deux sens.", "We’d pay the fare both ways.")]
  });
}
