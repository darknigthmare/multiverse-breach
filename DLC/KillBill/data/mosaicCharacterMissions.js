export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-kill-bill", universe: "Kill Bill", lead: "field", recall: [2, 3],
    heroId: "beatrix_kiddo_kb", name: "Beatrix Kiddo",
    itemId: "kill_bill_hanzo_katana", item: { name: t("Katana de Hattori Hanzo", "Hattori Hanzo katana") },
    source: "DLC/KillBill/data/expandedUniverses.js#beatrix_kiddo_kb",
    sourceRefs: ["DLC/KillBill/data/expandedUniverses.js#beatrix_kiddo_kb", "DLC/KillBill/data/canonRosterWavePartB.js#Katana de Hattori Hanzo", "src/game/mosaicPlaceProfiles.js#Kill Bill"],
    contentFile: "DLC/KillBill/data/mosaicCharacterMissions.js",
    title: t("Le coup manquant", "The missing beat"),
    premise: t("La fontaine saute un temps.", "The fountain skips a beat."),
    request: t("Écoute entre les coups.", "Listen between strikes."),
    dialogue: t("Commence par le repère « Fontaine basculante ». Il faudra comparer ton constat avec la vitrine.", "Start at Tipping fountain. Check your findings against the exhibit."),
    clue: t("Le fil porte une entaille.", "The edge has a nick."),
    site: field("scan", point(1300, 380, "Canne fendue", "Split cane"),
      t("Examiner « Canne fendue » au repère « Fontaine basculante ».", "Inspect the split cane at Tipping fountain."),
      t("Une lame a dévié le bambou.", "A blade turned the bamboo.")),
    question: t("Quelle piste suivre pour « Le coup manquant » ?", "Which lead should you follow for “The missing beat”?"),
    paths: [
      route("grove", t("Suivre la coupe", "Follow the cut"),
        t("Itinéraire retenu. Rejoins « Lanterne du bassin », puis « Potager de pierres » et termine au repère « Bambouseraie ».", "Route chosen. Go to Pond lantern, then Stone garden and finish at Bamboo grove."),
        t("La trace mène au bosquet.", "The scar leads to the grove."),
        point(820, 550, "Lanterne du bassin", "Pond lantern"),
        point(700, 790, "Potager de pierres", "Stone garden"),
        point(510, 550, "Bambouseraie", "Bamboo grove")),
      route("pond", t("Lire les rides", "Read the ripples"),
        t("Itinéraire retenu. Rejoins « Clôture tressée », puis « Tabouret de jardin » et termine au repère « Bassin des Feuilles bleues ».", "Route chosen. Go to Woven fence, then Garden stool and finish at Blue Leaves pool."),
        t("Une seconde lame repose au fond.", "A second blade lies below."),
        point(1480, 550, "Clôture tressée", "Woven fence"),
        point(1120, 790, "Tabouret de jardin", "Garden stool"),
        point(990, 335, "Bassin des Feuilles bleues", "Blue Leaves pool"))
    ],
    refused: [t("Frapper la canne", "Strike the cane"),
      t("Le rythme serait perdu.", "The rhythm would be lost.")]
  });
}
