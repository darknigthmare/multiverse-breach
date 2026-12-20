// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "plateau-flowering", universe: "Frieren: Beyond Journeys End", lead: "exhibit", recall: [3, 2],
    heroId: "frieren_elf", name: "Frieren",
    itemId: "frieren_grimoire",
    item: { name: t("Grimoire de la collection de Frieren", "Frieren’s collected grimoire"),
      inspection: t("Observer les pétales séchés dans la reliure du grimoire de Frieren.", "Look at the dried petals in the binding of Frieren’s grimoire.") },
    source: "DLC/FrierenBeyondJourneysEnd/data/requestedUniverseWave.js#frieren_elf",
    sourceRefs: ["DLC/FrierenBeyondJourneysEnd/data/requestedUniverseWave.js#frieren_elf",
      "DLC/FrierenBeyondJourneysEnd/data/requestedUniverseWave.js#frieren_grimoire",
      "src/game/mosaicPlaceProfiles.js#Frieren: Beyond Journeys End"],
    contentFile: "DLC/FrierenBeyondJourneysEnd/data/mosaicCharacterMissions.js",
    title: t("La saison d’une visite", "A season for visiting"),
    premise: t("Au col du Nord, un bouquet de violettes fleurit chaque hiver devant une stèle sans nom. Cette année, la première neige a couvert le sentier.", "At the northern pass a patch of violets blooms each winter beside an unmarked stone. This year the first snow covered the path."),
    request: t("Je connais ce détour. Il y avait une petite maison ici, il y a quatre-vingts ans.", "I know this turn. There was a little house here eighty years ago."),
    dialogue: t("Quelqu’un laissait toujours une lanterne allumée jusqu’à mon départ. Je n’ai jamais pensé à lui demander pourquoi.", "Someone always kept a lantern burning until I left. I never thought to ask why."),
    clue: t("Sur la marge, une main a dessiné deux chemins autour du même bouquet.", "Someone drew two paths around the same patch of flowers in the margin."),
    site: field("recover", point(820, 550, "Lanterne du mémorial", "Memorial lantern"),
      t("Décrocher la lanterne du mémorial des voyageurs.", "Take the lantern down from the travelers’ memorial."),
      t("La suie a noirci une face du verre. Il faut choisir de quel côté laisser passer la lumière.", "Soot has blackened one side of the glass. Only one path can catch the light."), "lamp"),
    question: t("Qui verra la lanterne cet hiver ?", "Who will see the lantern this winter?"),
    paths: [
      route("mill", t("Éclairer le retour du moulin.", "Light the way back from the mill."),
        t("La lumière dessine un sentier de fleurs jusqu’au seuil du moulin.", "The light reveals a path of flowers all the way to the mill door."),
        t("Le meunier m’a demandé si je reviendrais demain. Cette fois, j’ai dit oui.", "The miller asked if I’d come back tomorrow. This time I said yes."),
        point(1170, 580, "Ogive des prés", "Meadow arch"),
        point(1420, 790, "Pierres fleuries", "Flowering stones"),
        point(1150, 1030, "Moulin", "Mill")),
      route("bell", t("Guider les voyageurs vers la cloche.", "Guide travelers to the bell."),
        t("Une inscription apparaît sur le bronze. Elle indique l’heure à laquelle on ouvre le refuge.", "An inscription appears on the bronze. It gives the hour when the shelter opens."),
        t("La lumière était pour les retardataires. Je crois que j’étais souvent la dernière.", "The light was for late arrivals. I think I was often the last one."),
        point(550, 1000, "Violettes", "Violets"),
        point(510, 760, "Stèle ouest", "West stone"),
        point(620, 570, "Cloche", "Bell"))
    ],
    refused: [t("Emporter le bouquet pour en faire un marque-page.", "Take the flowers home as a bookmark."),
      t("Le prochain voyageur ne saurait plus où tourner.", "The next traveler wouldn’t know where to turn.")]
  });
}
