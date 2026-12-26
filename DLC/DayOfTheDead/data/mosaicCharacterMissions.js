export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-day-of-the-dead", universe: "Day of the Dead", lead: "field", recall: [2, 3],
    heroId: "sarah_bowman_dotd", name: "Sarah Bowman",
    itemId: "day_of_the_dead_bub_headphones", item: { name: t("Casque de Bub", "Bub s Headphones") },
    source: "DLC/DayOfTheDead/data/expandedUniverses.js#sarah_bowman_dotd",
    sourceRefs: ["DLC/DayOfTheDead/data/expandedUniverses.js#sarah_bowman_dotd", "DLC/DayOfTheDead/data/expandedUniverses.js#Casque de Bub", "src/game/mosaicPlaceProfiles.js#Day of the Dead"],
    contentFile: "DLC/DayOfTheDead/data/mosaicCharacterMissions.js",
    title: t("Mémoire de Bub", "Bub’s memory"),
    premise: t("Bub réclame son casque.", "Bub wants headphones."),
    request: t("Vérifie la piste « Prise audio » et reviens me raconter ce que tu as vu.", "Check the “Audio jack” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Console d’isolement ». Il faudra comparer ton constat avec la vitrine.", "Start at Isolation console. Check your findings against the exhibit."),
    clue: t("Un nom gravé.", "A name engraved."),
    site: field("repair", point(490, 550, "Prise audio", "Audio jack"),
      t("Réparer « Prise audio » au repère « Console d’isolement ».", "Repair the audio jack at Isolation console."),
      t("« Prise audio » · Le mécanisme repart.", "Audio jack · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Mémoire de Bub » ?", "Which lead should you follow for “Bub’s memory”?"),
    paths: [
      route("cot", t("Passer une berceuse", "Play a lullaby"),
        t("Itinéraire retenu. Rejoins « Fûts de la réserve », puis « Ventilateur du quai » et termine au repère « Lit de fortune ».", "Route chosen. Go to Storage drums, then Loading dock fan and finish at Makeshift bed."),
        t("Bub s’assied.", "Bub sits."),
        point(590, 690, "Fûts de la réserve", "Storage drums"),
        point(1480, 790, "Ventilateur du quai", "Loading dock fan"),
        point(980, 790, "Lit de fortune", "Makeshift bed")),
      route("locker-south", t("Rendre les affaires", "Return the belongings"),
        t("Itinéraire retenu. Rejoins « Couloir de recherche », puis « Extracteur de la mine » et termine au repère « Vestiaires ».", "Route chosen. Go to Research corridor, then Mine fan and finish at Changing rooms."),
        t("Bub reconnaît son casier.", "Bub knows his locker."),
        point(820, 550, "Couloir de recherche", "Research corridor"),
        point(1300, 380, "Extracteur de la mine", "Mine fan"),
        point(470, 1020, "Vestiaires", "Changing rooms"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Console d’isolement » reste fragile.", "The mechanism at Isolation console is still fragile.")]
  });
}
