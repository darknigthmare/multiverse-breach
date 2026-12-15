// District authors choose the evidence, its order and two different journeys.
// The live character-mission engine owns interaction, movement and delivery receipts.
export function createMosaicInquiryTools({ text: t, person, exhibit, marker, decision, choice, report }) {
  const point = (x, y, fr, en) => ({ x, y, label: t(fr, en) });
  const route = (id, task, outcome, reply, ...points) => ({ id, task, outcome, reply, points });
  const field = (kind, post, task, finding, appearance) => ({ kind, post, task, finding, appearance });
  const work = (step, kind, propName, finding) => ({ ...step, finding, actionLabel: step.text,
    operation: { kind, propName, label: step.text, completedText: finding } });
  const contract = ({ key, heroId, itemId, title, premise, request, dialogue, clue, site, question, paths, refused,
    universe, name, place, item, source, sourceRefs, contentFile, lead }) => {
    const cargo = action => site.appearance
      ? { cargo: { action, id: key, label: site.post.label, appearance: site.appearance } } : {};
    const branch = build => {
      const byChoice = Object.fromEntries(paths.map(path => [path.id, build(path)]));
      return { ...byChoice[paths[0].id], byChoice };
    };
    const options = paths.map(({ id, task, outcome }) => choice(id, task.fr, task.en, outcome.fr, outcome.en));
    const [mistake, warning] = refused;
    options.push(choice('refuse', mistake.fr, mistake.en, warning.fr, warning.en, false));
    const localMarker = (id, at, task) => marker(id, at.x, at.y, task.fr, task.en);
    const inspection = item.inspection || t('Examiner la vitrine « ' + item.name.fr + ' ».', 'Inspect the ' + item.name.en + ' exhibit.');
    const inspect = work(exhibit(itemId, inspection.fr, inspection.en), 'scan', item.name, clue);
    const visit = { ...work(localMarker('field', site.post, site.task), site.kind, site.post.label, site.finding), ...cargo('take') };
    const choose = decision(question.fr, question.en, options);
    // The lead determines when the player can decide and when a physical
    // collection is possible. Never reorder an existing contract on reload.
    const evidence = lead === 'field' ? [visit, inspect, choose]
      : lead === 'commission' ? [inspect, choose, visit] : [inspect, visit, choose];
    return {
      id: 'city-' + key + '-v1', heroId, universe, title, premise, request, chapter: 1, storyRevision: 2,
      location: t(place.fr, place.en), continuity: t(place.mood, place.englishMood), source, sourceRefs, contentFile,
      steps: [
        { ...person(heroId, 'Écouter ' + name + '.', 'Hear ' + name + ' out.'), dialogue },
        ...evidence,
        branch(({ task, outcome, points }) => {
          const last = points.at(-1);
          return { ...work(localMarker('crossing', last, task), 'route', last.label, outcome), ...cargo('deliver'),
            walk: { points: points.map((p, i) => ({ ...p, id: 'post-' + (i + 1) })) } };
        }),
        branch(({ reply }) => ({ ...person(heroId, 'Revenir voir ' + name + '.', 'Return to ' + name + '.'),
          id: 'witness', dialogue: reply })),
        work({ ...report, text: t('Consigner « ' + title.fr + ' » à l’ancre.', 'File “' + title.en + '” at the anchor.') },
          'beacon', title, t('Le quartier conserve ton rapport « ' + title.fr + ' ».', 'The district keeps your report “' + title.en + '”.'))
      ]
    };
  };
  return { t, point, field, route, contract };
}
