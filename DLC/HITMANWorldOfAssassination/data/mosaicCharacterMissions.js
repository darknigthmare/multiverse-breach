export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-hitmanworld-of-assassination", universe: "HITMAN — World of Assassination", lead: "exhibit", recall: [1, 2],
    heroId: "hitman_woa_agent_47", name: "Agent 47",
    itemId: "hitman_woa_ica19_silverballer", item: { name: t("ICA19 Silverballer", "ICA19 Silverballer") },
    source: "DLC/HITMANWorldOfAssassination/data/wardrobeOfficialR7.js#hitman_woa_agent_47",
    sourceRefs: ["DLC/HITMANWorldOfAssassination/data/wardrobeOfficialR7.js#hitman_woa_agent_47", "DLC/HITMANWorldOfAssassination/data/canonRosterWavePartI.js#ICA19 Silverballer", "src/game/mosaicPlaceProfiles.js#HITMAN — World of Assassination"],
    contentFile: "DLC/HITMANWorldOfAssassination/data/mosaicCharacterMissions.js",
    title: t("Défilé privé", "Private runway"),
    premise: t("Un invité manque.", "One guest is missing."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Éclairage du défilé ».", "Help me understand what is happening near Runway lights."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Éclairage du défilé ».", "The display case holds a clue. Look for Runway lights as well."),
    clue: t("Le métal reflète un numéro.", "Metal reflects a number."),
    site: field("scan", point(1150, 1030, "Badge de loge", "Backstage badge"),
      t("Examiner « Badge de loge » au repère « Éclairage du défilé ».", "Inspect the backstage badge at Runway lights."),
      t("« Badge de loge » · Le relevé confirme les deux pistes.", "Backstage badge · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Défilé privé » ?", "Which lead should you follow for “Private runway”?"),
    paths: [
      route("garden", t("Lire le placement", "Read the seating plan"),
        t("Itinéraire retenu. Rejoins « Pavillon est », puis « Fontaine du jardin » et termine au repère « Parterre des invités ».", "Route chosen. Go to East pavilion, then Garden fountain and finish at Guest garden."),
        t("Le siège est libre.", "The seat is free."),
        point(1100, 550, "Pavillon est", "East pavilion"),
        point(1510, 305, "Fontaine du jardin", "Garden fountain"),
        point(1460, 550, "Parterre des invités", "Guest garden")),
      route("screen", t("Vérifier la scène", "Check the stage"),
        t("Itinéraire retenu. Rejoins « Corps de logis », puis « Pavillon ouest » et termine au repère « Fond de scène ».", "Route chosen. Go to Main palace wing, then West pavilion and finish at Stage backdrop."),
        t("Un mannequin le remplace.", "A model replaces him."),
        point(820, 550, "Corps de logis", "Main palace wing"),
        point(510, 550, "Pavillon ouest", "West pavilion"),
        point(550, 1000, "Fond de scène", "Stage backdrop"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Badge de loge ».", "Go back and check “Backstage badge”.")]
  });
}
