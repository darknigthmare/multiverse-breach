export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-torbahead", universe: "Torbahead", lead: "exhibit", recall: [1, 2],
    heroId: "torbahead_torbahead_reel_persona", name: "Torbahead Reel Persona",
    itemId: "torbahead_greeting_card", item: { name: t("Carte de vœux", "Greeting Card") },
    source: "DLC/Torbahead/data/canonRosterWavePartM.js#Torbahead Reel Persona",
    sourceRefs: ["DLC/Torbahead/data/canonRosterWavePartM.js#Torbahead Reel Persona", "DLC/Torbahead/data/canonRosterWavePartM.js#Greeting Card", "src/game/mosaicPlaceProfiles.js#Torbahead"],
    contentFile: "DLC/Torbahead/data/mosaicCharacterMissions.js",
    title: t("Bonjour tardif", "Late greeting"),
    premise: t("La salutation arrive le soir.", "Greetings arrive at night."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Horloge de la salutation ».", "Help me understand what is happening near Greeting clock."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Horloge de la salutation ».", "The display case holds a clue. Look for Greeting clock as well."),
    clue: t("La carte date d’hier.", "Yesterday’s card."),
    site: field("repair", point(820, 550, "Aiguille du matin", "Morning hand"),
      t("Réparer « Aiguille du matin » au repère « Horloge de la salutation ».", "Repair the morning hand at Greeting clock."),
      t("« Aiguille du matin » · Le mécanisme repart.", "Morning hand · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Bonjour tardif » ?", "Which lead should you follow for “Late greeting”?"),
    paths: [
      route("camera", t("Rejouer le matin", "Replay the morning"),
        t("Itinéraire retenu. Rejoins « Clé du mécanisme », puis « Écran de reprise » et termine au repère « Caméra du matin ».", "Route chosen. Go to Clockwork key, then Replay screen and finish at Morning camera."),
        t("Le soleil revient.", "Sun returns."),
        point(700, 790, "Clé du mécanisme", "Clockwork key"),
        point(1120, 550, "Écran de reprise", "Replay screen"),
        point(490, 550, "Caméra du matin", "Morning camera")),
      route("deck", t("Recaler la reprise", "Sync the replay"),
        t("Itinéraire retenu. Rejoins « Loge du plateau », puis « Plante de plateau » et termine au repère « Platine de reprise ».", "Route chosen. Go to Set booth, then Set plant and finish at Playback deck."),
        t("Bonjour à temps.", "Greeting on time."),
        point(1480, 550, "Loge du plateau", "Set booth"),
        point(1420, 790, "Plante de plateau", "Set plant"),
        point(1080, 1040, "Platine de reprise", "Playback deck"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Horloge de la salutation » reste fragile.", "The mechanism at Greeting clock is still fragile.")]
  });
}
