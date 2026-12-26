export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-duke-nukem", universe: "Duke Nukem", lead: "exhibit", recall: [1, 2],
    heroId: "duke_nukem", name: "Duke Nukem",
    itemId: "duke_nukem_devastator", item: { name: t("Devastator", "Devastator") },
    source: "DLC/DukeNukem/data/canonRosterWavePartF.js#duke_nukem",
    sourceRefs: ["DLC/DukeNukem/data/canonRosterWavePartF.js#duke_nukem", "DLC/DukeNukem/data/canonRosterWavePartF.js#Devastator", "src/game/mosaicPlaceProfiles.js#Duke Nukem"],
    contentFile: "DLC/DukeNukem/data/mosaicCharacterMissions.js",
    title: t("Séance expirée", "Expired screening"),
    premise: t("Le parking facture le générique.", "Parking charges for credits."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Parcmètre ».", "Help me understand what is happening near Parking meter."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Parcmètre ».", "The display case holds a clue. Look for Parking meter as well."),
    clue: t("Une amende fumante.", "A smoking ticket."),
    site: field("secure", point(1380, 660, "Ticket froissé", "Crumpled ticket"),
      t("Sécuriser « Ticket froissé » au repère « Parcmètre ».", "Secure the crumpled ticket at Parking meter."),
      t("« Ticket froissé » · La voie est sûre. Les deux itinéraires sont praticables.", "Crumpled ticket · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Séance expirée » ?", "Which lead should you follow for “Expired screening”?"),
    paths: [
      route("film", t("Contester au cinéma", "Appeal at the cinema"),
        t("Itinéraire retenu. Rejoins « Palmier du parking », puis « Borne de trottoir » et termine au repère « Cinéma du boulevard ».", "Route chosen. Go to Parking lot palm, then Kerbside post and finish at Boulevard cinema."),
        t("Duke entre gratis.", "Duke gets in free."),
        point(1080, 1040, "Palmier du parking", "Parking lot palm"),
        point(550, 1000, "Borne de trottoir", "Kerbside post"),
        point(820, 550, "Cinéma du boulevard", "Boulevard cinema")),
      route("tape", t("Louer la cassette", "Rent the tape"),
        t("Itinéraire retenu. Rejoins « Benne de ruelle », puis « Palmier du cinéma » et termine au repère « Vidéo-club ».", "Route chosen. Go to Alley dumpster, then Cinema palm and finish at Video store."),
        t("Soirée canapé.", "Couch night."),
        point(1480, 550, "Benne de ruelle", "Alley dumpster"),
        point(520, 570, "Palmier du cinéma", "Cinema palm"),
        point(765, 325, "Vidéo-club", "Video store"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Parcmètre » doit rester sûr.", "The route past Parking meter must stay safe.")]
  });
}
