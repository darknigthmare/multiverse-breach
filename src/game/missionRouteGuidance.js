// Empty routes can mean a media filter, an unmet story/roster condition, or
// missing active Threads. A directory search cannot resolve any of those.
export function getRouteGuidance({ lang, route, filtered, requirement, onReset, onRoster, onRegulation }) {
  const fr = lang === 'fr';
  if (filtered)
    return {
      detail: fr
        ? 'Aucune mission dans cette sélection. Retire les filtres de mode et de média.'
        : 'No missions in this selection. Clear the mode and media filters.',
      action: fr ? 'Retirer les filtres' : 'Clear filters',
      onClick: onReset,
    };
  if (requirement)
    return {
      detail: requirement,
      action: fr ? 'Voir ma cellule' : 'Review squad',
      onClick: onRoster,
    };
  const dormant = {
    personalArcs: fr
      ? 'Ouvre la Trame d’un héros et recrute-le pour découvrir son histoire.'
      : 'Open a hero’s Thread and recruit them to discover their story.',
    trioArcs: fr
      ? 'Ouvre les Trames de trois alliés liés par une histoire commune.'
      : 'Open the Threads of three allies who share a story.',
    universeArcs: fr
      ? 'Ouvre une Trame et stabilise ses brèches pour accéder à ses chapitres.'
      : 'Open a Thread and stabilize its breaches to unlock its chapters.',
    fusionMissions: fr
      ? 'Ouvre les Trames sources de la fusion et stabilise leurs brèches.'
      : 'Open the source Threads of a fusion and stabilize their breaches.',
    trials: fr
      ? 'Vérifie les Trames qui proposent des épreuves sans combat.'
      : 'Check which Threads offer non-combat trials.',
  };
  return {
    detail:
      dormant[route] ||
      (fr
        ? 'Aucune mission active sur cette route. Vérifie les Trames installées et choisis lesquelles ouvrir.'
        : 'No active missions on this route. Check installed Threads and choose which ones to open.'),
    action: fr ? 'Régulation A.R.C.A.' : 'A.R.C.A. Regulation',
    onClick: onRegulation,
  };
}
