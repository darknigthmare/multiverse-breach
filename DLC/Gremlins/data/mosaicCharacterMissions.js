export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-gremlins", universe: "Gremlins", lead: "exhibit", recall: [1, 2],
    heroId: "gizmo_gremlins", name: "Gizmo",
    itemId: "gremlins_sigil", item: { name: t("Boîte cadeau de Gizmo", "Gizmo’s gift box") },
    source: "DLC/Gremlins/data/expandedUniverses.js#gizmo_gremlins",
    sourceRefs: ["DLC/Gremlins/data/expandedUniverses.js#gizmo_gremlins", "DLC/Gremlins/data/loreItemOverrides.js#Boite cadeau de Gizmo", "src/game/mosaicPlaceProfiles.js#Gremlins"],
    contentFile: "DLC/Gremlins/data/mosaicCharacterMissions.js",
    title: t("Après la séance", "After the show"),
    premise: t("Des rires sortent du sapin.", "Laughter comes from the tree."),
    request: t("Rassemble les petits.", "Gather the little ones."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Lampadaire de fête ».", "The display case holds a clue. Look for Festive streetlight as well."),
    clue: t("Du pop-corn dans la boîte.", "Popcorn in the box."),
    site: field("recover", point(1480, 550, "Veilleuse couverte", "Shaded nightlight"),
      t("Récupérer « Veilleuse couverte » au repère « Lampadaire de fête ».", "Collect the shaded nightlight at Festive streetlight."),
      t("Les miettes brillent.", "Crumbs glitter."), "lamp"),
    question: t("Quelle piste suivre pour « Après la séance » ?", "Which lead should you follow for “After the show”?"),
    paths: [
      route("cinema", t("Fermer le cinéma", "Close the cinema"),
        t("Itinéraire retenu. Rejoins « Guichet », puis « Boutique du centre » et termine au repère « Cinéma de quartier ».", "Route chosen. Go to Box office, then Town shop and finish at Neighborhood cinema."),
        t("Les fugueurs sortent du noir.", "The runaways leave the dark."),
        point(1120, 550, "Guichet", "Box office"),
        point(410, 545, "Boutique du centre", "Town shop"),
        point(820, 550, "Cinéma de quartier", "Neighborhood cinema")),
      route("fir", t("Soulever les branches", "Lift the branches"),
        t("Itinéraire retenu. Rejoins « Voiture de riverain », puis « Luge de Noël » et termine au repère « Sapin du square ».", "Route chosen. Go to Local car, then Christmas sled and finish at Town tree."),
        t("Gizmo retrouve sa cachette.", "Gizmo finds his hideout."),
        point(1450, 790, "Voiture de riverain", "Local car"),
        point(1150, 1030, "Luge de Noël", "Christmas sled"),
        point(550, 1000, "Sapin du square", "Town tree"))
    ],
    refused: [t("Offrir à boire", "Offer a drink"),
      t("Même une goutte les multiplie.", "One drop multiplies them.")]
  });
}
