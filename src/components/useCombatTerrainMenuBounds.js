import { useEffect } from 'react';

// Recompute on layout changes, not in the battle renderer. The live header and
// action dock determine how much room a scrollable terrain menu may occupy.
export default function useCombatTerrainMenuBounds(canvasRef, active, bossVisible) {
  useEffect(() => {
    const root = canvasRef.current?.closest('.combat-immersive-surface');
    const header = root?.querySelector('.combat-hud-header');
    const dock = root?.querySelector('.combat-hud-dock');
    if (!active || !root || !header || !dock) return undefined;
    const boss = bossVisible && root.querySelector('.combat-boss-hud');
    const measure = () => {
      const portrait = window.matchMedia?.('(max-width: 760px) and (orientation: portrait)').matches;
      const ceiling = Math.max(header.getBoundingClientRect().bottom,
        portrait && boss ? boss.getBoundingClientRect().bottom : 0);
      const available = dock.getBoundingClientRect().top - ceiling - 20;
      if (Number.isFinite(available)) root.style.setProperty('--combat-terrain-max-height', `${Math.max(70, Math.floor(available))}px`);
    };
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    for (const element of [root, header, dock]) observer?.observe(element);
    if (boss) observer?.observe(boss);
    window.addEventListener('resize', measure);
    window.visualViewport?.addEventListener('resize', measure);
    measure();
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
      window.visualViewport?.removeEventListener('resize', measure);
      root.style.removeProperty('--combat-terrain-max-height');
    };
  }, [canvasRef, active, bossVisible]);
}
