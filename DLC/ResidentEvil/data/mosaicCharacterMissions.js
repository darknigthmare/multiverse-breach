import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "raccoon-missing-cart", universe: "Resident Evil", lead: "field",
    heroId: "claire_redfield", name: "Claire Redfield", place: createUniverseHubPlaces(),
    itemId: "green_herb", item: { name: t("Mélange de premiers soins à l’herbe verte", "Green Herb First-Aid Mix") },
    source: "DLC/ResidentEvil/data/heroes.js#claire_redfield",
    sourceRefs: ["DLC/ResidentEvil/data/heroes.js#claire_redfield", "DLC/ResidentEvil/data/heroes.js#green_herb",
      "DLC/ResidentEvil/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/ResidentEvil/data/mosaicCharacterMissions.js",
    title: t("Les roues dans la pluie", "Wheels in the rain"),
    premise: t("La pharmacie a livré deux fois la même caisse de soins. Les rayons sont vides.", "The pharmacy delivered the same medical crate twice. The shelves are bare."),
    request: t("J’ai promis une caisse au refuge. Retrouve les traces du chariot avant la prochaine averse.", "I promised the shelter a crate. Find the trolley tracks before the next shower."),
    dialogue: t("Une roue était voilée. Cherche deux lignes qui se rejoignent.", "One wheel was bent. Look for two lines that meet."),
    clue: t("Le numéro du mélange aux herbes figure sur deux bons, un départ et un retour.", "The herb mix number appears on two slips, one outgoing and one return."),
    site: field("scan", point(1380, 570, "Bordure du refuge", "Shelter kerb"),
      t("Suivre la roue voilée jusqu’au trottoir.", "Trace the bent wheel to the kerb."),
      t("Le chariot a rebroussé chemin devant une rue inondée.", "The trolley turned back at a flooded street.")),
    question: t("Par où reprendre la livraison interrompue ?", "How can the stalled delivery resume?"),
    paths: [
      route("stairs", t("Passer par les marches du refuge.", "Take the shelter steps."),
        t("La caisse passe de main en main au sec.", "The crate passes from hand to hand in the dry."),
        t("Ils ont même rendu le chariot.", "They even brought the trolley back."),
        point(1240, 825, "Perron", "Steps"),
        point(1080, 1040, "Vestiaire", "Cloakroom"),
        point(550, 1000, "Refuge", "Shelter")),
      route("porch", t("Faire le tour sous les auvents.", "Go around under the awnings."),
        t("Un chemin couvert relie les deux bâtiments.", "A covered path connects the two buildings."),
        t("Je vois encore les magasins par leurs anciennes vitrines.", "I can still picture the shops from the old windows."),
        point(410, 545, "Pharmacie", "Pharmacy"),
        point(515, 775, "Auvents", "Awnings"),
        point(505, 285, "Porche", "Porch"))
    ],
    refused: [t("Déclarer deux caisses perdues.", "Report two crates missing."),
      t("Relis les numéros. Une seule caisse a fait demi-tour.", "Check the numbers. One crate turned back.")]
  });
}
