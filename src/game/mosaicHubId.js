export const getUniverseHubId = universe => `universe-${String(universe || 'nexus').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'nexus'}`;
