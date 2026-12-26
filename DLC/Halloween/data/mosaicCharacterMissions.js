export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-halloween", universe: "Halloween", lead: "commission", recall: [3, 1],
    heroId: "halloween_2018_laurie_strode_survivante", name: "Laurie Strode",
    itemId: "halloween_2018_laurie_rifle", item: { name: t("Fusil de Laurie", "Laurie Rifle") },
    source: "DLC/Halloween/data/canonRosterWavePartK.js#Laurie Strode - survivante",
    sourceRefs: ["DLC/Halloween/data/canonRosterWavePartK.js#Laurie Strode - survivante", "DLC/Halloween/data/canonRosterWavePartK.js#Laurie Rifle", "src/game/mosaicPlaceProfiles.js#Halloween"],
    contentFile: "DLC/Halloween/data/mosaicCharacterMissions.js",
    title: t("Courrier nocturne", "Night mail"),
    premise: t("Un courrier arrive à minuit.", "Mail arrives at midnight."),
    request: t("On hésite entre « Boîte aux lettres » et « Porche des citrouilles ». Retrouve la bonne piste.", "We have two leads, Mailbox and Pumpkin porch. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Lanterne du perron ».", "Use the exhibit to pick a lead first. Then head for Porch lantern."),
    clue: t("Le métal est froid.", "Metal feels cold."),
    site: field("beacon", point(1100, 550, "Citrouille lumineuse", "Glowing pumpkin"),
      t("Poser « Citrouille lumineuse » au repère « Lanterne du perron ».", "Place the glowing pumpkin at Porch lantern."),
      t("« Citrouille lumineuse » · Le signal est visible depuis les deux chemins.", "Glowing pumpkin · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Courrier nocturne » ?", "Which lead should you follow for “Night mail”?"),
    paths: [
      route("boxes", t("Vérifier la boîte", "Check the mailbox"),
        t("Itinéraire retenu. Rejoins « Citrouilles du portillon », puis « Érable du trottoir » et termine au repère « Boîte aux lettres ».", "Route chosen. Go to Gate pumpkins, then Street maple and finish at Mailbox."),
        t("Une enveloppe vide.", "An empty envelope."),
        point(1150, 1030, "Citrouilles du portillon", "Gate pumpkins"),
        point(610, 570, "Érable du trottoir", "Street maple"),
        point(1300, 380, "Boîte aux lettres", "Mailbox")),
      route("gables", t("Surveiller le porche", "Watch the porch"),
        t("Itinéraire retenu. Rejoins « Vélo du trottoir », puis « Maison à lucarne » et termine au repère « Porche des citrouilles ».", "Route chosen. Go to Street bike, then Dormer house and finish at Pumpkin porch."),
        t("Une silhouette recule.", "A figure retreats."),
        point(550, 1000, "Vélo du trottoir", "Street bike"),
        point(505, 285, "Maison à lucarne", "Dormer house"),
        point(990, 335, "Porche des citrouilles", "Pumpkin porch"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Lanterne du perron ».", "Witnesses need to see the signal from Porch lantern.")]
  });
}
