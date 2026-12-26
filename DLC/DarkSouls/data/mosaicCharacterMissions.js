export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-dark-souls", universe: "Dark Souls", lead: "exhibit", recall: [1, 2],
    heroId: "dark_souls_chosen_undead", name: "Chosen Undead",
    itemId: "dark_souls_estus_flask", item: { name: t("Fiole d’Estus", "Estus Flask") },
    source: "DLC/DarkSouls/data/canonRosterWavePartH.js#Chosen Undead",
    sourceRefs: ["DLC/DarkSouls/data/canonRosterWavePartH.js#Chosen Undead", "DLC/DarkSouls/data/canonRosterWavePartH.js#Estus Flask", "src/game/mosaicPlaceProfiles.js#Dark Souls"],
    contentFile: "DLC/DarkSouls/data/mosaicCharacterMissions.js",
    title: t("Cendre tiède", "Warm ash"),
    premise: t("Un feu s’éteint.", "A fire dies."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Barbacane aux torches ».", "Help me understand what is happening near Torchlit barbican."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Barbacane aux torches ».", "The display case holds a clue. Look for Torchlit barbican as well."),
    clue: t("La fiole reste chaude.", "The flask stays warm."),
    site: field("beacon", point(820, 550, "Braise d’Estus", "Estus ember"),
      t("Poser « Braise d’Estus » au repère « Barbacane aux torches ».", "Place the estus ember at Torchlit barbican."),
      t("« Braise d’Estus » · Le signal est visible depuis les deux chemins.", "Estus ember · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Cendre tiède » ?", "Which lead should you follow for “Warm ash”?"),
    paths: [
      route("abbey", t("Réchauffer l’hospice", "Warm the hospice"),
        t("Itinéraire retenu. Rejoins « Puits des caves », puis « Logis accolés » et termine au repère « Hospice de la montée ».", "Route chosen. Go to Cellar well, then Joined houses and finish at Hillside hospice."),
        t("Les exilés reviennent.", "Exiles return."),
        point(1480, 790, "Puits des caves", "Cellar well"),
        point(1150, 1030, "Logis accolés", "Joined houses"),
        point(510, 550, "Hospice de la montée", "Hillside hospice")),
      route("chimney", t("Rallumer le four", "Relight the oven"),
        t("Itinéraire retenu. Rejoins « Guet du péage », puis « Chambre éventrée » et termine au repère « Cheminée du fournil ».", "Route chosen. Go to Toll lookout, then Gutted room and finish at Bakery chimney."),
        t("Une fumée guide les perdus.", "Smoke guides strays."),
        point(1510, 305, "Guet du péage", "Toll lookout"),
        point(1120, 550, "Chambre éventrée", "Gutted room"),
        point(505, 285, "Cheminée du fournil", "Bakery chimney"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Barbacane aux torches ».", "Witnesses need to see the signal from Torchlit barbican.")]
  });
}
