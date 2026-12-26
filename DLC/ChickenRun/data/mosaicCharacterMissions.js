export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-chicken-run", universe: "Chicken Run", lead: "exhibit", recall: [1, 2],
    heroId: "ginger_chickenrun", name: "Ginger",
    itemId: "chicken_run_sigil", item: { name: t("Cuillère de tunnel", "Tunnel spoon") },
    source: "DLC/ChickenRun/data/expandedUniverses.js#ginger_chickenrun",
    sourceRefs: ["DLC/ChickenRun/data/expandedUniverses.js#ginger_chickenrun", "DLC/ChickenRun/data/loreItemOverrides.js#Cuillere de tunnel", "src/game/mosaicPlaceProfiles.js#Chicken Run"],
    contentFile: "DLC/ChickenRun/data/mosaicCharacterMissions.js",
    title: t("Vol de farine", "Flight of flour"),
    premise: t("Le tunnel blanchit.", "The tunnel turns white."),
    request: t("Sauve notre sortie.", "Save our exit."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Silo de la ferme au toit rouille sur une cuve de métal gris munie d’une bride pâle ».", "The display case holds a clue. Look for Farm silo as well."),
    clue: t("Farine sur le manche.", "Flour on the handle."),
    site: field("recover", point(1510, 305, "Traverse creuse", "Hollow beam"),
      t("Récupérer « Traverse creuse » au repère « Silo de la ferme au toit rouille sur une cuve de métal gris munie d’une bride pâle ».", "Collect the hollow beam at Farm silo."),
      t("Le silo fuit.", "The silo leaks."), "brace"),
    question: t("Quelle piste suivre pour « Vol de farine » ?", "Which lead should you follow for “Flight of flour”?"),
    paths: [
      route("cart", t("Charger les sacs", "Load the sacks"),
        t("Itinéraire retenu. Rejoins « Poulailler numéro quatre au sud », puis « Presse à tourtes en tôle rivetée » et termine au repère « Chariot de livraison en bois ».", "Route chosen. Go to Henhouse four, then Riveted steel pie press and finish at Wooden delivery cart."),
        t("Le chariot couvre la sortie.", "The cart shields the exit."),
        point(1340, 770, "Poulailler numéro quatre au sud", "Henhouse four"),
        point(765, 325, "Presse à tourtes en tôle rivetée", "Riveted steel pie press"),
        point(1480, 790, "Chariot de livraison en bois", "Wooden delivery cart")),
      route("shed", t("Étayer le tunnel", "Shore up the tunnel"),
        t("Itinéraire retenu. Rejoins « Poulailler numéro deux », puis « Trois cagettes d’œufs pâles disposées en pyramide » et termine au repère « Hangar de livraison large sans numéro ».", "Route chosen. Go to Henhouse two, then Three egg crates and finish at Delivery shed."),
        t("On passe sous le hangar.", "We slip beneath the shed."),
        point(505, 285, "Poulailler numéro deux", "Henhouse two"),
        point(470, 1020, "Trois cagettes d’œufs pâles disposées en pyramide", "Three egg crates"),
        point(700, 790, "Hangar de livraison large sans numéro", "Delivery shed"))
    ],
    refused: [t("Creuser droit", "Dig straight"),
      t("Sous la presse !", "Right under the press!")]
  });
}
