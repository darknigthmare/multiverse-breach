export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-hello-neighbor", universe: "Hello Neighbor", lead: "commission", recall: [3, 1],
    heroId: "hello_neighbor_nicky_roth", name: "Nicky Roth",
    itemId: "hello_neighbor_basement_key", item: { name: t("Clé de la cave", "Basement Key") },
    source: "DLC/HelloNeighbor/data/canonRosterWavePartI.js#Nicky Roth",
    sourceRefs: ["DLC/HelloNeighbor/data/canonRosterWavePartI.js#Nicky Roth", "DLC/HelloNeighbor/data/canonRosterWavePartI.js#Basement Key", "src/game/mosaicPlaceProfiles.js#Hello Neighbor"],
    contentFile: "DLC/HelloNeighbor/data/mosaicCharacterMissions.js",
    title: t("Garage bavard", "Noisy garage"),
    premise: t("Le voisin entend tout.", "The neighbour hears everything."),
    request: t("On hésite entre « Boîte aux lettres » et « Tondeuse ». Retrouve la bonne piste.", "We have two leads, Mailbox and Lawn mower. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Garage ».", "Use the exhibit to pick a lead first. Then head for Garage."),
    clue: t("La clé grince.", "The key squeaks."),
    site: field("secure", point(1300, 380, "Charnière rouillée", "Rusty hinge"),
      t("Sécuriser « Charnière rouillée » au repère « Garage ».", "Secure the rusty hinge at Garage."),
      t("« Charnière rouillée » · La voie est sûre. Les deux itinéraires sont praticables.", "Rusty hinge · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Garage bavard » ?", "Which lead should you follow for “Noisy garage”?"),
    paths: [
      route("mail", t("Glisser un mot", "Leave a note"),
        t("Itinéraire retenu. Rejoins « Grenier », puis « Maison des Peterson » et termine au repère « Boîte aux lettres ».", "Route chosen. Go to Attic, then Peterson house and finish at Mailbox."),
        t("Il sort prendre le courrier.", "He checks mail."),
        point(505, 285, "Grenier", "Attic"),
        point(820, 550, "Maison des Peterson", "Peterson house"),
        point(490, 580, "Boîte aux lettres", "Mailbox")),
      route("lawn", t("Couvrir le bruit", "Mask the noise"),
        t("Itinéraire retenu. Rejoins « Serre », puis « Poubelles » et termine au repère « Tondeuse ».", "Route chosen. Go to Greenhouse, then Bins and finish at Lawn mower."),
        t("La tondeuse couvre tout.", "The mower drowns out the creaking."),
        point(1510, 305, "Serre", "Greenhouse"),
        point(1150, 1030, "Poubelles", "Bins"),
        point(550, 1000, "Tondeuse", "Lawn mower"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Garage » doit rester sûr.", "The route past Garage must stay safe.")]
  });
}
