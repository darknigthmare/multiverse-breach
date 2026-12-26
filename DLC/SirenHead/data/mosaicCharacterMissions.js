export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "forest-numbers", universe: "Siren Head", lead: "exhibit", recall: [1, 2],
    heroId: "siren_head", name: "Siren Head",
    itemId: "siren_number_recorder", item: { name: t("Enregistreur de station de nombres", "Numbers station recorder") },
    source: "DLC/SirenHead/data/expandedUniverses.js#Siren Head",
    sourceRefs: ["DLC/SirenHead/data/expandedUniverses.js#Siren Head", "DLC/SirenHead/data/solarOppositesSirenStarWarsPack.js#siren_number_recorder", "src/game/mosaicPlaceProfiles.js#Siren Head"],
    contentFile: "DLC/SirenHead/data/mosaicCharacterMissions.js",
    title: t("La voix du nord", "The northern voice"),
    premise: t("Trois nombres descendent du haut des pins.", "Three numbers drift down from the pines."),
    request: t("Relève les silences entre les appels avant de changer de poste.", "Measure the gaps between calls before changing stations."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Haut-parleur de piste ».", "The display case holds a clue. Look for Trail loudspeaker as well."),
    clue: t("L’enregistrement comporte un souffle entre deux nombres identiques.", "A breath separates two identical numbers on the recording."),
    site: field("scan", point(410, 545, "Pavillon du sentier", "Trail horn"),
      t("Examiner « Pavillon du sentier » au repère « Haut-parleur de piste ».", "Inspect the trail horn at Trail loudspeaker."),
      t("La pause s’allonge vers le nord.", "The pause grows longer to the north.")),
    question: t("Quelle piste suivre pour « La voix du nord » ?", "Which lead should you follow for “The northern voice”?"),
    paths: [
      route("tower", t("Comparer l’écho depuis la vigie", "Compare the echo from the lookout"),
        t("Itinéraire retenu. Rejoins « Roc moussu », puis « Grands sapins » et termine au repère « Tour de guet ».", "Route chosen. Go to Mossy outcrop, then Tall firs and finish at Forest lookout."),
        t("La tour reçoit le signal sans retard.", "The tower receives the signal without delay."),
        point(1450, 790, "Roc moussu", "Mossy outcrop"),
        point(1120, 550, "Grands sapins", "Tall firs"),
        point(1450, 550, "Tour de guet", "Forest lookout")),
      route("hut", t("Écouter la cabane radio", "Listen from the radio hut"),
        t("Itinéraire retenu. Rejoins « Pile de grumes », puis « Pylône solitaire » et termine au repère « Cabane radio ».", "Route chosen. Go to Log pile, then Lone signal tower and finish at Radio cabin."),
        t("Un autre appel sort du récepteur éteint.", "Another call comes from the silent receiver."),
        point(1080, 1040, "Pile de grumes", "Log pile"),
        point(820, 550, "Pylône solitaire", "Lone signal tower"),
        point(505, 285, "Cabane radio", "Radio cabin"))
    ],
    refused: [t("Brouiller tous les appels", "Jam every call"),
      t("Il faut conserver les silences pour mesurer la distance.", "We need those pauses to measure the distance.")]
  });
}
