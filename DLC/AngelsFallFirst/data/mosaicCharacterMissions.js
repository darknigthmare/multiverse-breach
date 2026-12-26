export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-angels-fall-first", universe: "Angels Fall First", lead: "exhibit", recall: [1, 2],
    heroId: "angels_fall_first_ula_rifleman", name: "ULA Rifleman",
    itemId: "angels_fall_first_ula_rifle", item: { name: t("Fusil modulaire ULA", "ULA Modular Rifle") },
    source: "DLC/AngelsFallFirst/data/canonRosterWavePartG.js#ULA Rifleman",
    sourceRefs: ["DLC/AngelsFallFirst/data/canonRosterWavePartG.js#ULA Rifleman", "DLC/AngelsFallFirst/data/canonRosterWavePartG.js#ULA Modular Rifle", "src/game/mosaicPlaceProfiles.js#Angels Fall First"],
    contentFile: "DLC/AngelsFallFirst/data/mosaicCharacterMissions.js",
    title: t("Poussée latérale", "Side thrust"),
    premise: t("Le transport dérive.", "The transport drifts."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Turbine de bâbord ».", "Help me understand what is happening near Port turbine."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Turbine de bâbord ».", "The display case holds a clue. Look for Port turbine as well."),
    clue: t("Les axes divergent.", "The axes diverge."),
    site: field("recover", point(505, 285, "Rotor bâbord", "Port rotor"),
      t("Récupérer « Rotor bâbord » au repère « Turbine de bâbord ».", "Collect the port rotor at Port turbine."),
      t("« Rotor bâbord » · Objet en main. Transporte-le jusqu’au dernier repère.", "Port rotor · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Poussée latérale » ?", "Which lead should you follow for “Side thrust”?"),
    paths: [
      route("shuttle", t("Lester la rampe", "Load the ramp"),
        t("Itinéraire retenu. Rejoins « Grue des soutes », puis « Turbine de tribord » et termine au repère « Rampe du transport ».", "Route chosen. Go to Cargo crane, then Starboard turbine and finish at Transport ramp."),
        t("La coque se redresse.", "The hull levels."),
        point(1510, 305, "Grue des soutes", "Cargo crane"),
        point(1300, 380, "Turbine de tribord", "Starboard turbine"),
        point(820, 550, "Rampe du transport", "Transport ramp")),
      route("visor", t("Régler l’arrimage", "Adjust docking"),
        t("Itinéraire retenu. Rejoins « Accumulateurs », puis « Tracteur de quai » et termine au repère « Écran d’arrimage ».", "Route chosen. Go to Power cells, then Dock tug and finish at Docking display."),
        t("Les pinces se ferment.", "Clamps close."),
        point(410, 545, "Accumulateurs", "Power cells"),
        point(1150, 1030, "Tracteur de quai", "Dock tug"),
        point(1480, 790, "Écran d’arrimage", "Docking display"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Rotor bâbord » doit arriver à destination.", "The port rotor must reach its destination.")]
  });
}
