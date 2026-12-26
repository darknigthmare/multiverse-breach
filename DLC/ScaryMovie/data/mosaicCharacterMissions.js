export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-scary-movie", universe: "Scary Movie", lead: "commission", recall: [3, 1],
    heroId: "cindy", name: "Cindy Campbell",
    itemId: "cindy_diary", item: { name: t("Journal de Cindy", "Cindy's Highschool Diary") },
    source: "DLC/ScaryMovie/data/heroes.js#cindy",
    sourceRefs: ["DLC/ScaryMovie/data/heroes.js#cindy", "DLC/ScaryMovie/data/heroes.js#cindy_diary", "src/game/mosaicPlaceProfiles.js#Scary Movie"],
    contentFile: "DLC/ScaryMovie/data/mosaicCharacterMissions.js",
    title: t("Appel masqué", "Masked call"),
    premise: t("Le téléphone raconte la fin.", "The phone spoils everything."),
    request: t("On hésite entre « Boîte aux lettres » et « Citrouilles du perron ». Retrouve la bonne piste.", "We have two leads, Letter box and Porch pumpkins. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Téléphone à cadran ».", "Use the exhibit to pick a lead first. Then head for Rotary telephone."),
    clue: t("Une page manque.", "One page missing."),
    site: field("repair", point(510, 550, "Cadran cassé", "Broken dial"),
      t("Réparer « Cadran cassé » au repère « Téléphone à cadran ».", "Repair the broken dial at Rotary telephone."),
      t("« Cadran cassé » · Le mécanisme repart.", "Broken dial · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Appel masqué » ?", "Which lead should you follow for “Masked call”?"),
    paths: [
      route("mail", t("Intercepter le courrier", "Intercept the mail"),
        t("Itinéraire retenu. Rejoins « Banc à lattes », puis « Pile d’enceintes » et termine au repère « Boîte aux lettres ».", "Route chosen. Go to Slatted bench, then Speaker stack and finish at Letter box."),
        t("Le scénario revient.", "The script returns."),
        point(1280, 780, "Banc à lattes", "Slatted bench"),
        point(1510, 305, "Pile d’enceintes", "Speaker stack"),
        point(1300, 380, "Boîte aux lettres", "Letter box")),
      route("pumpkin", t("Interroger les citrouilles", "Question the pumpkins"),
        t("Itinéraire retenu. Rejoins « Perron de Cindy », puis « Poubelles de rue » et termine au repère « Citrouilles du perron ».", "Route chosen. Go to Cindy’s porch, then Street bins and finish at Porch pumpkins."),
        t("Cindy raccroche.", "Cindy hangs up."),
        point(765, 325, "Perron de Cindy", "Cindy’s porch"),
        point(470, 1020, "Poubelles de rue", "Street bins"),
        point(700, 790, "Citrouilles du perron", "Porch pumpkins"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Téléphone à cadran » reste fragile.", "The mechanism at Rotary telephone is still fragile.")]
  });
}
