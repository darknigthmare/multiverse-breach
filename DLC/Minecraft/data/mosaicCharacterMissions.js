import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "quarry-carts", universe: "Minecraft", lead: "field", recall: [2, 2],
    heroId: "alex_minecraft", name: "Alex", place: createUniverseHubPlaces(),
    itemId: "minecraft_diamond_pickaxe", item: { name: t("Pioche en diamant", "Diamond Pickaxe") },
    source: "DLC/Minecraft/data/expandedUniverses.js#alex_minecraft",
    sourceRefs: ["DLC/Minecraft/data/expandedUniverses.js#alex_minecraft", "DLC/Minecraft/data/expandedUniverses.js#minecraft_diamond_pickaxe",
      "DLC/Minecraft/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/Minecraft/data/mosaicCharacterMissions.js",
    title: t("Retour à vide", "Empty return"),
    premise: t("Des wagonnets pleins quittent la carrière mais arrivent vides au village.", "Full minecarts leave the quarry and reach the village empty."),
    request: t("On entend un déclic sous les rails.", "There’s a click under the rails."),
    dialogue: t("J’ai posé une trémie pour le tri hier.", "I placed a sorting hopper yesterday."),
    clue: t("Le manche de la pioche indique le sens de la pente.", "The pickaxe handle shows which way the slope runs."),
    site: field("repair", point(410, 545, "Rail de détection", "Detector rail"),
      t("Rétablir le circuit.", "Restore the circuit."),
      t("La trémie alimente un coffre oublié.", "The hopper feeds a forgotten chest.")),
    question: t("Où rediriger le chargement ?", "Where should the load go?"),
    paths: [
      route("store", t("Relier le grenier.", "Connect the loft."),
        t("Le coffre livre le village.", "The chest supplies the village."),
        t("J’ai gardé une place pour les graines.", "I saved room for seeds."),
        point(505, 285, "Puits", "Shaft"),
        point(1300, 380, "Aiguillage", "Switch"),
        point(1380, 570, "Grenier", "Loft")),
      route("mine", t("Renvoyer le minerai à la forge.", "Return the ore to the forge."),
        t("Le four reçoit enfin du minerai.", "Ore finally reaches the furnace."),
        t("On finit la voie demain.", "We finish the line tomorrow."),
        point(515, 775, "Grotte", "Cave"),
        point(550, 1000, "Four", "Furnace"),
        point(980, 790, "Forge", "Forge"))
    ],
    refused: [t("Creuser sous les maisons.", "Dig beneath the houses."),
      t("Le coffre est en surface.", "The chest is above ground.")]
  });
}
