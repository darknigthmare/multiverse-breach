import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "vault-smile", universe: "Fallout", lead: "commission", recall: [1, 2],
    heroId: "nick_v", name: "Nick Valentine", place: createUniverseHubPlaces(),
    itemId: "bobblehead", item: { name: t("Figurine Vault Boy", "Vault Boy Bobblehead") },
    source: "DLC/Fallout/data/heroes.js#nick_v",
    sourceRefs: ["DLC/Fallout/data/heroes.js#nick_v", "DLC/Fallout/data/heroes.js#bobblehead",
      "DLC/Fallout/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/Fallout/data/mosaicCharacterMissions.js",
    title: t("Deux sourires", "Two grins"),
    premise: t("Un seul résident touche deux rations à l’Abri.", "One resident gets two Vault rations."),
    request: t("J’ai deux signatures identiques. Même tache de café.", "Two identical signatures. Same coffee stain."),
    dialogue: t("Le tampon porte un sourire ébréché.", "The stamp has a chipped grin."),
    clue: t("La figurine intacte sert de modèle.", "The intact doll is the template."),
    site: field("recover", point(990, 335, "Lecteur de bons", "Voucher reader"),
      t("Emporter le lecteur.", "Take the reader."),
      t("Les deux bons portent le même numéro.", "Both vouchers share a number."), "probe"),
    question: t("Où vérifier le doublon ?", "Where should we check the duplicate?"),
    paths: [
      route("paper", t("Reprendre les registres.", "Retrace the ledgers."),
        t("Le carbone a marqué deux pages.", "Carbon marked two pages."),
        t("L’affaire du fantôme en papier est close.", "Case of the paper ghost closed."),
        point(505, 285, "Bureau", "Office"),
        point(410, 545, "Copieur", "Copier"),
        point(515, 775, "Registre", "Ledger")),
      route("stock", t("Refaire l’inventaire.", "Repeat the stocktake."),
        t("Une seule boîte a quitté le dépôt.", "Only one box left storage."),
        t("On garde le couvert du voisin.", "Keep the neighbour’s place set."),
        point(1510, 305, "Guichet", "Counter"),
        point(1380, 570, "Étagère", "Shelf"),
        point(980, 790, "Réserve", "Store"))
    ],
    refused: [t("Rayer le nom.", "Strike the name."),
      t("La personne existe.", "The person exists.")]
  });
}
