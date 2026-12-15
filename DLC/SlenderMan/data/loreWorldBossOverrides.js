// Slender Man — definitions consumed by src/game/loreWorldBossOverrides.js.
// Constructors receive shared builders explicitly, avoiding imports back into the aggregate catalog.

// Low clues are collected on foot. The higher ones fit a single neutral jump.
// No mandatory clue order, and the exit itself is a separate interaction.
const forestTrial = Object.freeze({
  type: 'escape-evidence',
  forbidAttacks: true,
  objects: Object.freeze([
    ...Array.from({ length: 8 }, (_, index) => Object.freeze({
      id: 'evidence-' + (index + 1), kind: 'evidence',
      label: Object.freeze({ fr: 'Indice ' + (index + 1), en: 'Clue ' + (index + 1) }),
      position: Object.freeze({ x: .12 + index * .095, y: index % 2 ? .70 : .83 })
    })),
    Object.freeze({
      id: 'extraction-9', kind: 'extraction', gatedBy: 'all-evidence',
      label: Object.freeze({ fr: 'Sortie', en: 'Exit' }),
      position: Object.freeze({ x: .92, y: .83 })
    })
  ])
});

export function createPolicySpecs({ finalPolicy }) {
  return (finalPolicy(
    "Slender Man",
    "slender-man-slender-woods-nexus-core",
    "nonCombatFinal",
    "Slender Man - eight-page forest pursuit",
    "Recuperer les huit indices puis atteindre l'extraction en gerant les apparitions, la statique et la perte d'orientation.",
    "Collect all eight clues, then reach extraction while managing appearances, static and loss of orientation.",
    "Slender Man est une menace de poursuite; un Nexus Core physique ou une victoire par DPS n'existe pas dans cette continuite.",
    "Slender Man is a pursuit threat; a physical Nexus Core or DPS victory does not exist in this continuity.",
    ["https://en.wikipedia.org/wiki/Slender_Man"],
    "Layered night forest, fog, eight collection points, static masks and a faceless very tall suited silhouette at several distances.",
    { nonCombatTrial: forestTrial },
  ));
}
