export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-unreal", universe: "Unreal", lead: "exhibit", recall: [1, 2],
    heroId: "unreal_1998_gina", name: "Gina",
    itemId: "shield_belt", item: { name: t("Ceinture à Bouclier UT", "High Volt Shield Belt") },
    source: "DLC/Unreal/data/canonRosterWavePartC.js#Gina",
    sourceRefs: ["DLC/Unreal/data/canonRosterWavePartC.js#Gina", "DLC/Unreal/data/heroes.js#shield_belt", "src/game/mosaicPlaceProfiles.js#Unreal"],
    contentFile: "DLC/Unreal/data/mosaicCharacterMissions.js",
    title: t("Boucle de bouclier", "Shield loop"),
    premise: t("Le bouclier fuit.", "The shield leaks."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Vanne du coude ».", "Help me understand what is happening near Bend valve."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Vanne du coude ».", "The display case holds a clue. Look for Bend valve as well."),
    clue: t("La ceinture chauffe.", "The belt heats up."),
    site: field("repair", point(1150, 1030, "Vanne de retour", "Return valve"),
      t("Réparer « Vanne de retour » au repère « Vanne du coude ».", "Repair the return valve at Bend valve."),
      t("« Vanne de retour » · Le mécanisme repart.", "Return valve · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Boucle de bouclier » ?", "Which lead should you follow for “Shield loop”?"),
    paths: [
      route("pipe", t("Dévier le flux", "Divert the flow"),
        t("Itinéraire retenu. Rejoins « Retour des fluides », puis « Catalyseur » et termine au repère « Boucle de dérivation ».", "Route chosen. Go to Fluid return, then Catalyst and finish at Bypass loop."),
        t("Gina reste protégée.", "Gina stays protected."),
        point(470, 1020, "Retour des fluides", "Fluid return"),
        point(505, 285, "Catalyseur", "Catalyst"),
        point(765, 325, "Boucle de dérivation", "Bypass loop")),
      route("purge", t("Purger le circuit", "Flush the loop"),
        t("Itinéraire retenu. Rejoins « Vidange des bassins », puis « Cuve de réaction » et termine au repère « Purge de sécurité ».", "Route chosen. Go to Pool drain, then Reaction tank and finish at Safety vent."),
        t("La charge remonte.", "Charge rises."),
        point(1300, 380, "Vidange des bassins", "Pool drain"),
        point(820, 550, "Cuve de réaction", "Reaction tank"),
        point(1480, 790, "Purge de sécurité", "Safety vent"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Vanne du coude » reste fragile.", "The mechanism at Bend valve is still fragile.")]
  });
}
