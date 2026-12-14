import { useCallback, useEffect, useRef, useState } from 'react';
import { accessTrialRecord } from '../game/kart/kartTrialStorage.js';

// Retain the in-memory lap immediately, including while the browser writes
// the replacement. A late read/write cannot put back a just-cleared record.
export function useKartTrialRecord(track, roster) {
  const [entries, setEntries] = useState(() => new Map());
  const requests = useRef(new Map());
  const entry = entries.get(track?.id);
  const perform = useCallback((action, candidate) => {
    if (!track) return;
    const { id } = track;
    const lookup = heroId => roster.find(pilot => pilot.heroId === heroId);
    const request = accessTrialRecord(track, action, candidate, lookup);
    requests.current.set(id, request);
    const set = change => setEntries(previous => new Map(previous).set(id, { ...previous.get(id), ...change }));
    if (action === 'save') set({ record: candidate, status: 'saving' });
    if (action === 'clear') set({ status: 'clearing' });
    request.then(result => {
      if (requests.current.get(id) !== request) return;
      requests.current.delete(id);
      if (action === 'clear' && result.status !== 'empty') set({ status: 'clearError' });
      else set(result);
    });
  }, [track, roster]);

  useEffect(() => {
    if (track && !entry && !requests.current.has(track.id)) perform('read');
  }, [track, entry, perform]);

  return {
    status: entry?.status || (track ? 'loading' : 'empty'),
    record: entry?.record,
    save: record => perform('save', record),
    clear: () => perform('clear'),
    retry: () => perform(entry?.record ? 'save' : 'read', entry?.record)
  };
}
