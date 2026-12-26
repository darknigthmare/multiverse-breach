export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-killer-instinct", universe: "Killer Instinct", lead: "commission", recall: [3, 1],
    heroId: "killer_instinct_jago_epee", name: "Jago",
    itemId: "killer_instinct_jago_sword", item: { name: t("Épée de Jago", "Jago Sword") },
    source: "DLC/KillerInstinct/data/canonRosterWavePartJ.js#Jago - epee",
    sourceRefs: ["DLC/KillerInstinct/data/canonRosterWavePartJ.js#Jago - epee", "DLC/KillerInstinct/data/canonRosterWavePartJ.js#Jago Sword", "src/game/mosaicPlaceProfiles.js#Killer Instinct"],
    contentFile: "DLC/KillerInstinct/data/mosaicCharacterMissions.js",
    title: t("Tigre muet", "Silent tiger"),
    premise: t("Le tigre ne rugit plus.", "The tiger fell silent."),
    request: t("On hésite entre « Sanctuaire de Jago » et « Portique du sud ». Retrouve la bonne piste.", "We have two leads, Jago’s shrine and South gate. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Gong du Tigre ».", "Use the exhibit to pick a lead first. Then head for Tiger gong."),
    clue: t("La lame fredonne.", "The blade hums."),
    site: field("repair", point(1120, 550, "Maillet du gong", "Gong mallet"),
      t("Réparer « Maillet du gong » au repère « Gong du Tigre ».", "Repair the gong mallet at Tiger gong."),
      t("« Maillet du gong » · Le mécanisme repart.", "Gong mallet · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Tigre muet » ?", "Which lead should you follow for “Silent tiger”?"),
    paths: [
      route("temple", t("Saluer le sanctuaire", "Bow at the shrine"),
        t("Itinéraire retenu. Rejoins « Roc oriental », puis « Roche du levant » et termine au repère « Sanctuaire de Jago ».", "Route chosen. Go to Eastern rock, then Sunrise rock and finish at Jago’s shrine."),
        t("Le tigre répond.", "The tiger answers."),
        point(1300, 380, "Roc oriental", "Eastern rock"),
        point(1480, 790, "Roche du levant", "Sunrise rock"),
        point(820, 550, "Sanctuaire de Jago", "Jago’s shrine")),
      route("chime", t("Frapper au seuil", "Strike the gate"),
        t("Itinéraire retenu. Rejoins « Grand encensoir », puis « Vasque du sud » et termine au repère « Portique du sud ».", "Route chosen. Go to Great censer, then South basin and finish at South gate."),
        t("La vallée gronde.", "The valley growls."),
        point(510, 550, "Grand encensoir", "Great censer"),
        point(550, 1000, "Vasque du sud", "South basin"),
        point(1150, 1030, "Portique du sud", "South gate"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Gong du Tigre » reste fragile.", "The mechanism at Tiger gong is still fragile.")]
  });
}
