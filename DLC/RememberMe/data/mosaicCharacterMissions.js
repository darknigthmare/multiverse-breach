export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-remember-me", universe: "Remember Me", lead: "commission", recall: [3, 1],
    heroId: "remember_me_nilin_chasseuse_de_memoires", name: "Nilin",
    itemId: "remember_me_sensen_glove", item: { name: t("Gant Sensen", "Sensen Glove") },
    source: "DLC/RememberMe/data/canonRosterWavePartK.js#Nilin - chasseuse de memoires",
    sourceRefs: ["DLC/RememberMe/data/canonRosterWavePartK.js#Nilin - chasseuse de memoires", "DLC/RememberMe/data/canonRosterWavePartK.js#Sensen Glove", "src/game/mosaicPlaceProfiles.js#Remember Me"],
    contentFile: "DLC/RememberMe/data/mosaicCharacterMissions.js",
    title: t("Souvenir à vendre", "Memory for sale"),
    premise: t("Nilin reconnaît une publicité.", "Nilin recognises an advert."),
    request: t("On hésite entre « Café des toits » et « Enseigne de souvenirs ». Retrouve la bonne piste.", "We have two leads, Roof café and Souvenir sign. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Tour de mémoire ».", "Use the exhibit to pick a lead first. Then head for Memory tower."),
    clue: t("Le gant traduit un prénom.", "The glove reads a name."),
    site: field("recover", point(1100, 550, "Écran mémoriel", "Memory pane"),
      t("Récupérer « Écran mémoriel » au repère « Tour de mémoire ».", "Collect the memory pane at Memory tower."),
      t("« Écran mémoriel » · Objet en main. Transporte-le jusqu’au dernier repère.", "Memory pane · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Souvenir à vendre » ?", "Which lead should you follow for “Memory for sale”?"),
    paths: [
      route("cafe", t("Questionner le café", "Ask at the café"),
        t("Itinéraire retenu. Rejoins « Ascenseur des terrasses », puis « Descente du marché » et termine au repère « Café des toits ».", "Route chosen. Go to Terrace lift, then Market slope and finish at Roof café."),
        t("Le serveur se souvient.", "The waiter remembers."),
        point(1300, 380, "Ascenseur des terrasses", "Terrace lift"),
        point(1110, 790, "Descente du marché", "Market slope"),
        point(410, 545, "Café des toits", "Roof café")),
      route("screen", t("Retirer l’annonce", "Remove the advert"),
        t("Itinéraire retenu. Rejoins « Marché suspendu », puis « Immeuble des terrasses » et termine au repère « Enseigne de souvenirs ».", "Route chosen. Go to Hanging market, then Terrace apartments and finish at Souvenir sign."),
        t("Le souvenir redevient privé.", "Memory turns private."),
        point(1480, 550, "Marché suspendu", "Hanging market"),
        point(765, 325, "Immeuble des terrasses", "Terrace apartments"),
        point(505, 285, "Enseigne de souvenirs", "Souvenir sign"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Écran mémoriel » doit arriver à destination.", "The memory pane must reach its destination.")]
  });
}
