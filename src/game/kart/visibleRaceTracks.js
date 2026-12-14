import { isUniverseInstalled } from '../dlcInstallation.js';

export const TRACK_SERIES = ['nexus', 'original', 'adaptation', 'prototype'];
export function raceTrackSeries(track) {
  switch (track.fidelityStatus) {
    case 'original-unverified': return 'original';
    case 'adaptation-unverified': return 'adaptation';
    case 'prototype-unverified': return 'prototype';
    default: return 'nexus';
  }
}

// Both the journal and the garage use the same installation and reserve rules.
export function visibleRaceTracks(tracks, hidden, installed = isUniverseInstalled) {
  return Object.values(tracks).filter(track => {
    const universe = track.universe || 'Nexus de Convergence';
    return !hidden.has(universe) && installed(universe);
  }).sort((a, b) => TRACK_SERIES.indexOf(raceTrackSeries(a)) - TRACK_SERIES.indexOf(raceTrackSeries(b))
    || a.difficulty - b.difficulty || a.id.localeCompare(b.id));
}

// A lap record or a finish alone never earns a career objective.
export function raceObjectiveProgress(tracks, career) {
  const completed = new Set(), remaining = new Set();
  for (const track of tracks) {
    if (!track.id || !track.objective) continue;
    const group = career?.completedObjectives?.[track.id] === true ? completed : remaining;
    group.add(track.id);
  }
  return { completed, remaining, total: completed.size + remaining.size };
}

export function raceTrackPage(tracks, { query = '', universe = '', series = '', remaining = null, page = 0 } = {}) {
  const needle = query.trim().toLocaleLowerCase();
  const matches = tracks.filter(track => {
    const world = track.universe || 'Nexus de Convergence';
    return (!series || series === raceTrackSeries(track)) && (!remaining || remaining.has(track.id)) && (!universe || world === universe)
      && `${track.name?.fr} ${track.name?.en} ${world}`.toLocaleLowerCase().includes(needle);
  });
  const pages = Math.max(1, Math.ceil(matches.length / 12));
  const current = Math.max(0, Math.min(page, pages - 1));
  return { current, pages, matches, visible: matches.slice(current * 12, (current + 1) * 12) };
}
