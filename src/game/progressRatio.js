export function progressRatio(done, total) {
  // Reserve 100% for an actual completion, even for very large catalogs.
  const percent = !total ? null : done === total ? 100 : Math.min(99.9, Math.round(done * 1000 / total) / 10);
  return { done, total, percent };
}

export function progressLabel(ratio, lang) {
  if (ratio.percent === null) return '—';
  if (!ratio.percent && ratio.done) return lang === 'fr' ? '< 0,1 %' : '< 0.1%';
  return lang === 'fr' ? String(ratio.percent).replace('.', ',') + ' %' : ratio.percent + '%';
}
