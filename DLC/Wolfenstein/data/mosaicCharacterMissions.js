export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-wolfenstein", universe: "Wolfenstein", lead: "exhibit", recall: [1, 2],
    heroId: "wolfenstein_machinegames_b_j_blazkowicz", name: "B.J. Blazkowicz",
    itemId: "wolfenstein_machinegames_laserkraftwerk", item: { name: t("Laserkraftwerk", "Laserkraftwerk") },
    source: "DLC/Wolfenstein/data/canonRosterWavePartK.js#B.J. Blazkowicz",
    sourceRefs: ["DLC/Wolfenstein/data/canonRosterWavePartK.js#B.J. Blazkowicz", "DLC/Wolfenstein/data/canonRosterWavePartK.js#Laserkraftwerk", "src/game/mosaicPlaceProfiles.js#Wolfenstein"],
    contentFile: "DLC/Wolfenstein/data/mosaicCharacterMissions.js",
    title: t("Château noir", "Black castle"),
    premise: t("La cour plonge dans le noir.", "The yard goes dark."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Convertisseur ».", "Help me understand what is happening near Converter."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Convertisseur ».", "The display case holds a clue. Look for Converter as well."),
    clue: t("Le laser faiblit.", "The laser dims."),
    site: field("repair", point(1480, 790, "Relais grillé", "Burnt relay"),
      t("Réparer « Relais grillé » au repère « Convertisseur ».", "Repair the burnt relay at Converter."),
      t("« Relais grillé » · Le mécanisme repart.", "Burnt relay · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Château noir » ?", "Which lead should you follow for “Black castle”?"),
    paths: [
      route("tower", t("Rallumer la tour", "Relight the tower"),
        t("Itinéraire retenu. Rejoins « Cheminée technique », puis « Châtelet » et termine au repère « Tour de guet ».", "Route chosen. Go to Exhaust stack, then Gatehouse and finish at Watchtower."),
        t("Un signal répond.", "A signal answers."),
        point(1510, 305, "Cheminée technique", "Exhaust stack"),
        point(820, 550, "Châtelet", "Gatehouse"),
        point(1120, 550, "Tour de guet", "Watchtower")),
      route("cart", t("Guider la charrette", "Guide the cart"),
        t("Itinéraire retenu. Rejoins « Paillasse », puis « Écuries » et termine au repère « Charrette de la cour ».", "Route chosen. Go to Straw bed, then Stables and finish at Yard cart."),
        t("Les captifs sortent.", "Captives escape."),
        point(1150, 1030, "Paillasse", "Straw bed"),
        point(490, 550, "Écuries", "Stables"),
        point(550, 1000, "Charrette de la cour", "Yard cart"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Convertisseur » reste fragile.", "The mechanism at Converter is still fragile.")]
  });
}
