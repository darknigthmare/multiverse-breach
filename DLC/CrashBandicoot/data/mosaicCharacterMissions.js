import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "wumpa-tally", universe: "Crash Bandicoot", lead: "archive", recall: [1, 3],
    heroId: "coco_bandicoot", name: "Coco Bandicoot", place: createUniverseHubPlaces(),
    itemId: "aku_aku_mask_charm", item: { name: t("Charme du masque Aku Aku", "Aku Aku Mask Charm") },
    source: "DLC/CrashBandicoot/data/expandedUniverses.js#coco_bandicoot",
    sourceRefs: ["DLC/CrashBandicoot/data/expandedUniverses.js#coco_bandicoot", "DLC/CrashBandicoot/data/expandedUniverses.js#aku_aku_mask_charm",
      "DLC/CrashBandicoot/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/CrashBandicoot/data/mosaicCharacterMissions.js",
    title: t("La caisse en trop", "One crate too many"),
    premise: t("Le compteur de N. Sanity affiche un fruit de trop.", "The N. Sanity counter shows one extra fruit."),
    request: t("Mon programme compte un Wumpa à chaque rebond.", "My program counts a Wumpa on every bounce."),
    dialogue: t("Le charme et le fruit ont la même couleur.", "The charm matches the fruit colour."),
    clue: t("Le masque projette une ombre carrée.", "The mask casts a square shadow."),
    site: field("repair", point(515, 775, "Compteur", "Counter"),
      t("Régler le capteur.", "Tune the sensor."),
      t("Un symbole carré clignote encore.", "A square icon keeps blinking.")),
    question: t("Que trier en premier ?", "What should we sort first?"),
    paths: [
      route("fruit", t("Faire rouler les fruits.", "Roll the fruit."),
        t("Seuls les Wumpas franchissent la pente.", "Only Wumpas roll down the slope."),
        t("Crash a mangé le dernier !", "Crash ate the last one!"),
        point(980, 790, "Filet", "Net"),
        point(1080, 1040, "Toboggan", "Slide"),
        point(1240, 825, "Bac", "Bin")),
      route("charms", t("Suspendre les charmes.", "Hang up the charms."),
        t("Le masque quitte le compteur.", "The mask leaves the count."),
        t("Aku Aku peut regarder tranquille.", "Aku Aku can watch in peace."),
        point(410, 545, "Liane", "Vine"),
        point(505, 285, "Arche", "Arch"),
        point(1510, 305, "Totem", "Idol"))
    ],
    refused: [t("Ajouter une caisse.", "Add a crate."),
      t("Le stock est juste.", "The stock is right.")]
  });
}
