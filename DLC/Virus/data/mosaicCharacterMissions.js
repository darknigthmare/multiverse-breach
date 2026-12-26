export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "volkov-light", universe: "Virus", lead: "exhibit", recall: [1, 2],
    heroId: "kit_foster_virus", name: "Kit Foster",
    itemId: "virus_1999_sigil", item: { name: t("Carte d’accès du navire", "Ship access card") },
    source: "DLC/Virus/data/expandedUniverses.js#kit_foster_virus",
    sourceRefs: ["DLC/Virus/data/expandedUniverses.js#kit_foster_virus", "src/game/heroes.js#virus_1999_sigil", "src/game/mosaicPlaceProfiles.js#Virus"],
    contentFile: "DLC/Virus/data/mosaicCharacterMissions.js",
    title: t("Feu de quart", "Watch light"),
    premise: t("Le pont du Volkov s’éteint par sections.", "The Volkov’s deck goes dark section by section."),
    request: t("Apporte cette lampe là où elle guidera le mieux l’équipage.", "Take this lantern where it will help the crew most."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Feu de quart ».", "The display case holds a clue. Look for Watch light as well."),
    clue: t("Le dos de la carte porte deux traits phosphorescents.", "Two luminous stripes mark the back of the card."),
    site: field("recover", point(1480, 790, "Feu de secours", "Emergency lantern"),
      t("Récupérer « Feu de secours » au repère « Feu de quart ».", "Collect the emergency lantern at Watch light."),
      t("La lampe répond encore à l’interrupteur manuel.", "The lamp still responds to its manual switch."), "lamp"),
    question: t("Quelle piste suivre pour « Feu de quart » ?", "Which lead should you follow for “Watch light”?"),
    paths: [
      route("boat", t("Éclairer le canot de sauvetage", "Light the lifeboat"),
        t("Itinéraire retenu. Rejoins « Treuil de pont », puis « Davier de poupe » et termine au repère « Canot de sauvetage ».", "Route chosen. Go to Deck winch, then Stern davit and finish at Lifeboat."),
        t("On peut compter les gilets depuis la poupe.", "We can count the life jackets from the stern."),
        point(1110, 790, "Treuil de pont", "Deck winch"),
        point(1480, 550, "Davier de poupe", "Stern davit"),
        point(470, 1020, "Canot de sauvetage", "Lifeboat")),
      route("bridge", t("Éclairer la passerelle vitrée", "Light the glazed bridge"),
        t("Itinéraire retenu. Rejoins « Atelier du navire », puis « Parabole du Volkov » et termine au repère « Passerelle vitrée ».", "Route chosen. Go to Ship’s workshop, then Volkov radar dish and finish at Glass-fronted bridge."),
        t("Le timonier voit de nouveau les instruments.", "The helmsman can read the instruments again."),
        point(765, 325, "Atelier du navire", "Ship’s workshop"),
        point(505, 285, "Parabole du Volkov", "Volkov radar dish"),
        point(1300, 380, "Passerelle vitrée", "Glass-fronted bridge"))
    ],
    refused: [t("Ranger la lampe dans la cale", "Stow the lantern below deck"),
      t("La lampe doit être visible depuis le pont.", "The lantern must be visible from the deck.")]
  });
}
