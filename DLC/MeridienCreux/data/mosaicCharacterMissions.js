import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "market-toll", universe: "Méridien Creux", lead: "field", recall: [1, 3],
    heroId: "kael_venn", name: "Kael Venn", place: createUniverseHubPlaces(),
    itemId: "meridien_minute_contrebande", item: { name: t("Minute de contrebande", "Smuggled Minute") },
    source: "DLC/MeridienCreux/data/ocDlcPacks.js#kael_venn",
    sourceRefs: ["DLC/MeridienCreux/data/ocDlcPacks.js#kael_venn", "DLC/MeridienCreux/data/ocDlcPacks.js#meridien_minute_contrebande",
      "DLC/MeridienCreux/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/MeridienCreux/data/mosaicCharacterMissions.js",
    title: t("La minute du passage", "The crossing minute"),
    premise: t("La Chronobanque saisit une minute à chaque traversée du marché.", "The time bank seizes one minute on every trip across the market."),
    request: t("Ma minute de contrebande vient de payer deux fois le péage.", "My smuggled minute just paid the toll twice."),
    dialogue: t("La cloche sonne avant le passage.", "The bell rings before the crossing."),
    clue: t("Le sceau porte deux dates séparées d’une seconde.", "The seal carries two dates a second apart."),
    site: field("scan", point(1300, 380, "Tourniquet", "Turnstile"),
      t("Lire l’heure d’entrée.", "Read the entry time."),
      t("Le Grand Cadran et le marché changent de jour en décalé.", "Market and Great Dial reach midnight out of sync.")),
    question: t("Où réclamer la minute ?", "Where should we claim the minute?"),
    paths: [
      route("bank", t("Présenter les deux dates au guichet.", "Take both dates to the teller."),
        t("La banque crédite la traversée.", "The bank credits the crossing."),
        t("Soixante secondes de liberté.", "Sixty seconds of freedom."),
        point(990, 335, "Pendule", "Clock"),
        point(410, 545, "Caisse", "Till"),
        point(505, 285, "Guichet", "Counter")),
      route("bell", t("Recaler la cloche du marché.", "Reset the market bell."),
        t("Le prochain passant paie une seule fois.", "The next traveller pays once."),
        t("Je lègue ma minute aux suivants.", "I leave my minute to those who follow."),
        point(1380, 570, "Balancier", "Pendulum"),
        point(700, 790, "Rouage", "Cog"),
        point(1080, 1040, "Beffroi", "Belfry"))
    ],
    refused: [t("Avancer tous les jours.", "Advance every date."),
      t("Le décalage resterait.", "The gap would remain.")]
  });
}
