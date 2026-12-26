export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-counter-strike", universe: "Counter-Strike", lead: "exhibit", recall: [1, 2],
    heroId: "counter_strike_sas", name: "SAS Operator",
    itemId: "counter_strike_defuse_kit", item: { name: t("Kit de désamorçage", "Defuse Kit") },
    source: "DLC/CounterStrike/data/canonRosterWavePartG.js#SAS Operator",
    sourceRefs: ["DLC/CounterStrike/data/canonRosterWavePartG.js#SAS Operator", "DLC/CounterStrike/data/expandedUniverses.js#Defuse Kit", "src/game/mosaicPlaceProfiles.js#Counter-Strike"],
    contentFile: "DLC/CounterStrike/data/mosaicCharacterMissions.js",
    title: t("Souk fermé", "Closed souk"),
    premise: t("Les étals bloquent les civils.", "Stalls block civilians."),
    request: t("Ouvre un passage pour les familles coincées dans le souk.", "Clear a path for the families trapped in the market."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Porte du souk ».", "The display case holds a clue. Look for Souk gate as well."),
    clue: t("Le sac porte un plan.", "The bag holds a map."),
    site: field("secure", point(820, 550, "Barrière mobile", "Portable barrier"),
      t("Sécuriser « Barrière mobile » au repère « Porte du souk ».", "Secure the portable barrier at Souk gate."),
      t("« Barrière mobile » · La voie est sûre. Les deux itinéraires sont praticables.", "Portable barrier · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Souk fermé » ?", "Which lead should you follow for “Closed souk”?"),
    paths: [
      route("vault", t("Ouvrir le marché", "Open the market"),
        t("Itinéraire retenu. Rejoins « Pavillon aux trois baies », puis « Marchand de tapis » et termine au repère « Portique du marché ».", "Route chosen. Go to Three-bay pavilion, then Carpet seller and finish at Market archway."),
        t("Les familles traversent.", "Families cross."),
        point(505, 285, "Pavillon aux trois baies", "Three-bay pavilion"),
        point(1150, 1030, "Marchand de tapis", "Carpet seller"),
        point(1480, 790, "Portique du marché", "Market archway")),
      route("terrace", t("Gagner la terrasse", "Reach the terrace"),
        t("Itinéraire retenu. Rejoins « Comptoir aux rayures vertes », puis « Moulin de la casbah » et termine au repère « Terrasse du potier ».", "Route chosen. Go to Green striped counter, then Kasbah mill and finish at Potter’s terrace."),
        t("Le potier montre une sortie.", "The potter shows an exit."),
        point(550, 1000, "Comptoir aux rayures vertes", "Green striped counter"),
        point(1510, 305, "Moulin de la casbah", "Kasbah mill"),
        point(1300, 380, "Terrasse du potier", "Potter’s terrace"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Porte du souk » doit rester sûr.", "The route past Souk gate must stay safe.")]
  });
}
