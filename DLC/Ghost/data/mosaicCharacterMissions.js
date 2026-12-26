export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-ghost", universe: "Ghost", lead: "commission", recall: [3, 1],
    heroId: "papa_emeritus", name: "Papa Emeritus",
    itemId: "ghost_band_sigil", item: { name: t("Mitre de Papa", "Papa Mitre") },
    source: "DLC/Ghost/data/expandedUniverses.js#papa_emeritus",
    sourceRefs: ["DLC/Ghost/data/expandedUniverses.js#papa_emeritus", "DLC/Ghost/data/loreItemOverrides.js#Mitre de Papa", "src/game/mosaicPlaceProfiles.js#Ghost"],
    contentFile: "DLC/Ghost/data/mosaicCharacterMissions.js",
    title: t("Mitre obscure", "Dark mitre"),
    premise: t("La nef perd ses couleurs.", "The nave fades."),
    request: t("On hésite entre « Orgue de la nef » et « Lutrin de chant ». Retrouve la bonne piste.", "We have two leads, Nave organ and Choir lectern. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Luminaire des processions ».", "Use the exhibit to pick a lead first. Then head for Processional candelabrum."),
    clue: t("Un fil doré luit.", "Gold thread gleams."),
    site: field("recover", point(550, 1000, "Vitrail mobile", "Mobile pane"),
      t("Récupérer « Vitrail mobile » au repère « Luminaire des processions ».", "Collect the mobile pane at Processional candelabrum."),
      t("« Vitrail mobile » · Objet en main. Transporte-le jusqu’au dernier repère.", "Mobile pane · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Mitre obscure » ?", "Which lead should you follow for “Dark mitre”?"),
    paths: [
      route("organ", t("Éclairer les tuyaux", "Light the pipes"),
        t("Itinéraire retenu. Rejoins « Banc de la nef », puis « Pinacle de la galerie » et termine au repère « Orgue de la nef ».", "Route chosen. Go to Nave pew, then Gallery pinnacle and finish at Nave organ."),
        t("L’orgue rayonne.", "The organ glows."),
        point(1120, 790, "Banc de la nef", "Nave pew"),
        point(505, 285, "Pinacle de la galerie", "Gallery pinnacle"),
        point(620, 570, "Orgue de la nef", "Nave organ")),
      route("desk", t("Lire les ombres", "Read the shadows"),
        t("Itinéraire retenu. Rejoins « Clôture du chœur », puis « Chapelle orientale » et termine au repère « Lutrin de chant ».", "Route chosen. Go to Choir screen, then East chapel and finish at Choir lectern."),
        t("Le lutrin projette une croix.", "A cross appears."),
        point(1420, 790, "Clôture du chœur", "Choir screen"),
        point(1300, 380, "Chapelle orientale", "East chapel"),
        point(1480, 550, "Lutrin de chant", "Choir lectern"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Vitrail mobile » doit arriver à destination.", "The mobile pane must reach its destination.")]
  });
}
