import { kartTopography } from '../game/kart/kartTopography.js';
import { sceneEffects } from '../game/sceneOptics.js';
import { DISPLAY_PREFERENCES_EVENT } from '../game/displayPreferences.js';
import { laneHint, glassAward } from '../game/glassChallenges.js';
import GlassBrief from './GlassBrief.jsx';
import { finishGlass,glassRace } from '../game/stainedGlass.js';
import KartInspector from './KartInspector.jsx';
import { KartSchoolDoor } from './KartSchool.jsx';
import BalconyTicket from './BalconyTicket.jsx';
import KartPilotStudio from './KartPilotStudio.jsx';
import { applyDriverPalettes,gridUniform,readGridUniform,saveGridUniform } from '../game/kart/kartDriverPalette.js';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { EngineRace, KART_GARAGE_UPGRADES, RACE_ASSETS, RACE_TRACKS } from '../game/engineRace';
import { cardStyle } from '../game/kart/kartItemAtlas.js';
import { fitRaceHud } from '../game/kart/kartViewport.js';
import { COMBAT_STEP_MS, createFixedStepClock } from '../game/fixedStepClock';
import { createRaceKeyboardState, createRaceRunGuard, createRaceTouchState } from '../game/raceSessionControls.js';
import { readBrowserGamepads } from '../game/browserGamepads.js';
import { applyRaceResult, normalizeKartCareer } from '../game/kartCareer';
import sound from '../game/soundEngine';
import { getUnlockableById } from '../game/universeUnlockables';
import { resolveActiveHudTheme } from '../game/cosmeticVisualAssets';
import GameHudThemeLayer from './GameHudThemeLayer';
import ImmersiveDrawer from './ImmersiveDrawer.jsx';
import { getKartRoster,getKartHero } from '../game/kart/kartRoster.js';
import { applyKartLivery } from '../game/kart/kartLivery.js';
import { RALLY_TERRAIN, rallyBriefing, rallyDirections, rallyJumpSide } from '../game/kart/kartRally.js';
import { scoutKartRoute } from '../game/kart/kartRecon.js';
import { retroCoach } from '../game/kart/kartCoachArt.js';
import { buildCoachMesh } from '../game/kart/kartCoachwork.js';
import { equipCircuit } from '../game/kart/kartQuarter.js';
import { KartRenderer3D } from '../game/kart/kartRenderer3D.js';
import { progressLabel, progressRatio } from '../game/progressRatio.js';
import { TRACK_SERIES, raceTrackSeries, visibleRaceTracks, raceObjectiveProgress, raceTrackPage } from '../game/kart/visibleRaceTracks.js';
import KartSpritePreview from './KartSpritePreview.jsx';
import { KartTrialRecords, TrialSaveStatus } from './KartTrialRecords.jsx';
import { useKartTrialRecord } from './useKartTrialRecord.js';
import './HubImmersion.css';
import './RaceKart3D.css';

function KartScout({ id, upgrades, plan, onPlan, lang }) {
  const request = useRef(null);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const fr = lang === 'fr';
  useEffect(() => () => request.current?.abort(), []);

  const toggle = async () => {
    if (pending) {
      request.current.abort();
      setPending(false);
      return;
    }
    if (plan) return onPlan(null);
    const controller = new AbortController();
    request.current = controller;
    setPending(true);
    setFailed(false);
    try {
      const result = await scoutKartRoute(id, upgrades, { signal: controller.signal });
      if (controller.signal.aborted) return;
      if (result) onPlan({ id, upgrades, result });
      else setFailed(true);
    } catch {
      if (!controller.signal.aborted) setFailed(true);
    } finally {
      if (!controller.signal.aborted) setPending(false);
    }
  };

  return <section className="kart-scout" data-ready={Boolean(plan)}>
    <button type="button" className="btn-retro" onClick={toggle}>
      {pending ? (fr ? 'Annuler' : 'Cancel') : plan ? (fr ? 'Masquer la ligne' : 'Hide line')
        : (fr ? 'Reconnaître le circuit' : 'Scout track')}
    </button>
    <div role="status">
      {pending ? (fr ? 'Simulation en cours…' : 'Simulating…')
        : failed ? (fr ? 'Aucune ligne trouvée pour ce réglage.' : 'No line found for this setup.')
          : plan ? <>
            <strong>{fr ? 'Simulation avec les deux aides' : 'Simulation with both assists'} · P{plan.rank} · {formatRaceTime(plan.time)}</strong>
            <span>{fr ? 'Appuie au signal ACC ! Suis les chevrons mauves et utilise chaque objet dès sa collecte.'
              : 'Press at the ACC ! cue. Follow purple arrows and use items as soon as you collect them.'}</span>
          </> : (fr ? 'Teste une trajectoire pour ton objectif, sans récompense. Tu gardes le volant.'
            : 'Test a line for your objective without rewards. You stay in control.')}
    </div>
  </section>;
}

function RallyBranches({ track, seen = [], active, lang }) {
  return <div className="kart-rally-branches">
    {[0, 1].map(index => <div key={index} data-active={active === index}>
      F{index + 1}
      {[0, 1].map(i => {
        const done = seen[index * 2 + i];
        const title = i === 0 ? (lang === 'fr' ? 'Gauche' : 'Left') : (lang === 'fr' ? 'Droite' : 'Right');
        const jump = rallyJumpSide(track, index) === (i ? 1 : -1);
        const effect = jump ? (lang === 'fr' ? 'Saut' : 'Jump') : (lang === 'fr' ? 'Appui' : 'Grip');
        return <b key={i} data-rally={jump ? 'jump' : 'grip'}
          aria-label={title + ' · ' + effect + (done ? ' ✓' : ' —')}>{i === 0 ? '←' : '→'}{done ? '✓' : '·'}</b>;
      })}
    </div>)}
  </div>;
}

function TrackObjective({ objective, complete, lang }) {
  if (!objective) return null;
  const fr = lang === 'fr';
  const { type, targetRank, required, seconds, rivalName, rivalId } = objective;
  const targets = {
    podium: `Top ${targetRank || 3}`,
    beatRival: `${fr ? 'Devancer' : 'Beat'} ${rivalName || rivalId}`,
    timeLimit: fr ? `Finir en ${seconds} s maximum` : `Finish within ${seconds} s`,
    collectFragments: fr ? `Réunir ${required} fragments` : `Collect ${required} fragments`,
    closePortals: fr ? `Fermer ${required} portails` : `Close ${required} portals`
  };
  return <small className="kart-track-goal" data-goal={complete ? 'done' : 'pending'}>
    <b>{complete ? (fr ? '✓ Réussi' : '✓ Complete') : (fr ? 'À réussir' : 'To complete')}</b>
    {' · '}{targets[type] || (fr ? 'Objectif de course' : 'Race objective')}
  </small>;
}

function RouteBrief({ lang }) {
  const fr = lang === 'fr';
  return <div className="kart-link-brief">
    <p>{fr
      ? 'Passe sur la même couleur deux fois dans le tour. Change de voie à la seconde paire et suis les + au sol.'
      : 'Hit the same colour twice in one lap. Switch lanes at the second pair and follow the + signs on the road.'}</p>
    <span data-link="boost"><b>← →</b> Turbo +{fr ? '0,6' : '0.6'} s</span>
    <span data-link="shield"><b>→ ←</b> {fr ? 'Bouclier et adhérence' : 'Shield and grip'} · 4 s</span>
  </div>;
}

function RaceGoal({ objective, snapshot, lang }) {
  if (!objective) return null;
  const fr = lang === 'fr';
  const count = `${snapshot.collected || 0}/${objective.required}`;
  const labels = {
    podium: `Top ${objective.targetRank || 3}`,
    beatRival: `${fr ? 'Devancer' : 'Beat'} ${objective.rivalName || objective.rivalId}`,
    collectFragments: `Fragments ${count}`,
    closePortals: `${fr ? 'Portails' : 'Portals'} ${count}`,
    timeLimit: snapshot.goalFailed ? (fr ? 'Temps écoulé' : 'Time up')
      : `${fr ? 'Limite' : 'Limit'} ${Math.max(0, Math.ceil(objective.seconds - snapshot.time))} s`
  };
  return <span className="kart-live-goal" data-goal={objective.type} data-failed={snapshot.goalFailed}>
    {snapshot.goalComplete ? '✓ ' : ''}{labels[objective.type]}
  </span>;
}

const CONTROL_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'w',
  'z',
  'q',
  'a',
  's',
  'd',
  'W',
  'Z',
  'Q',
  'A',
  'S',
  'D',
  ' ',
  'e',
  'E',
  'r',
  'R'
]);

const normalizeKey = (key) => {
  if (key === 'ArrowUp') return 'up';
  if (key === 'ArrowDown') return 'down';
  if (key === 'ArrowLeft') return 'left';
  if (key === 'ArrowRight') return 'right';
  if (key === ' ') return 'space';
  if (key.toLowerCase() === 'z') return 'up';
  if (key.toLowerCase() === 'q') return 'left';
  return key.toLowerCase();
};

const formatRaceTime = seconds => {
  const ticks = Math.round(Math.max(0, Number(seconds) || 0) * 100);
  const secondsPart = Math.floor(ticks / 100) % 60;
  return `${Math.floor(ticks / 6000)}:${String(secondsPart).padStart(2, '0')}.${String(ticks % 100).padStart(2, '0')}`;
};

function splitString(delta) {
  if (delta == null) return '—';
  if (Math.abs(delta) < 0.005) return '±0.00';
  return (delta > 0 ? '+' : '−') + Math.abs(delta).toFixed(2);
}

function TrialResult({ summary, lang, storageStatus }) {
  const { trial } = summary;
  const fr = lang === 'fr';
  const idealTime = trial.fastest.reduce((sum, sector) => sum + sector, 0);
  return <>
    <strong>{trial.improved
      ? (fr ? 'NOUVEAU RECORD' : 'NEW RECORD')
      : (fr ? 'CONTRE-LA-MONTRE' : 'TIME TRIAL')}</strong>
    <div className="kart-trial-record">
      <small>{fr ? 'Fantôme à battre' : 'Ghost to beat'}</small>
      <b>{formatRaceTime(trial.best)}</b>
      <TrialSaveStatus lang={lang} status={storageStatus} />
      {trial.previousBest != null && <small>{fr ? 'Ancien record' : 'Previous best'} · {formatRaceTime(trial.previousBest)}</small>}
    </div>
    <table className="kart-trial-times">
      <thead><tr>
        <th>{fr ? 'Tour' : 'Lap'}</th><th>{fr ? 'Temps' : 'Time'}</th>
        <th>{fr ? 'Écart au fantôme' : 'Gap to ghost'}</th>
      </tr></thead>
      <tbody>{trial.laps.map((lap, index) => (
        <tr key={index} data-best={Math.abs(lap.time - trial.best) < 0.00001}>
          <th scope="row">{index + 1}</th>
          <td>{formatRaceTime(lap.time)}</td>
          <td>{splitString(lap.delta)}</td>
        </tr>
      ))}</tbody>
    </table>
    {trial.laps.length > 0 && <details className="kart-sector-table">
      <summary>{fr ? 'Comparer les secteurs' : 'Compare sectors'}</summary>
      <table className="kart-trial-times">
        <thead><tr>
          <th>{fr ? 'Secteur' : 'Sector'}</th><th>{fr ? 'Record' : 'Best'}</th>
          {trial.laps.map(lap => <th key={lap.lap}>{fr ? 'Tour' : 'Lap'} {lap.lap}</th>)}
        </tr></thead>
        <tbody>{trial.fastest.map((best, i) => <tr key={i}>
          <th scope="row">S{i + 1}</th><td className="kart-sector-best">{best.toFixed(2)}</td>
          {trial.laps.map(lap => <td key={lap.lap} data-fastest={Math.abs(lap.sectors[i] - best) < 0.00001}>
            {lap.sectors[i].toFixed(2)}
          </td>)}
        </tr>)}</tbody>
      </table>
      <p>{fr ? 'Somme des meilleurs secteurs' : 'Sum of best sectors'} · {formatRaceTime(idealTime)}</p>
    </details>}
    <span>Total {formatRaceTime(summary.time)} · {fr ? 'Relance pour battre ce fantôme.' : 'Restart to challenge this ghost.'}</span>
  </>;
}

const seriesTitles = {
  nexus: ['Nexus', 'Nexus'], original: ['Mondes originaux', 'Original worlds'],
  city: ['Circuits de la Cité', 'City circuits'],
  adaptation: ['Adaptations', 'Adaptations'], prototype: ['Pistes d’essai', 'Test tracks']
};

// The preview is the exact ordered polyline used by both cameras and the
// lap counter. The chevron follows the first segment from the grid.
function KartCourseMap({ track, rally, passages }) {
  const { waypoints, environment } = track;
  const [start, next] = waypoints;
  const angle = Math.atan2(next.y - start.y, next.x - start.x);
  const path = waypoints.map(p => p.x + ',' + p.y).join(' ');
  return <svg className="kart-course-map" viewBox="0 0 960 540" aria-hidden="true">
    <polygon points={path} fill={environment?.ground ?? '#143134'} stroke={environment?.accent ?? '#7cdcca'}
      strokeWidth="74" strokeLinejoin="round" />
    <polygon points={path} fill="none" stroke="#173040" strokeWidth="43" strokeLinejoin="round" />
    <polygon points={path} fill="none" stroke="#eaf7f7" strokeWidth="8" strokeDasharray="28 22" />
    {passages && [passages.bridge, passages.tunnel].map(site =>
      <path key={site.index} transform={`translate(${site.x} ${site.z})`}
        d="M-9 -24 L-31 0 L-9 24 M9 -24 L31 0 L9 24" fill="none" stroke="#fff59e" strokeWidth="14" />)}
    {rally && track.rallyProfile?.map(({ segment }, i) => {
      const a = waypoints[segment], b = waypoints[(segment + 1) % waypoints.length];
      return <circle key={i} cx={(a.x + b.x) / 2} cy={(a.y + b.y) / 2} r="37"
        stroke="#0f2430" strokeWidth="14" fill={i ? '#ffd574' : '#81f8ff'} />;
    })}
    <path d="M66 0 L-45 54 L-22 0 L-45 -54 Z" fill="#ffffec" stroke="#0c1a24" strokeWidth="12"
      transform={`translate(${start.x} ${start.y}) rotate(${angle * 180 / Math.PI})`} />
  </svg>;
}

export default function RaceMode({
  glassBook,
  lang = 'fr',
  initialObjectiveId,
  playerProfile,
  portalCollection = {},
  setPortalCollection,
  hiddenUniverses = [],
  unlockedHeroes = null,
  heroes,
  onSessionStart,
  onSessionEnd,
  onPauseRequest,
  sessionPaused = false,
  sessionExitRequest = 0,
  dedicatedSession = false
}) {
  const canvasRef = useRef(null);
  const worldCanvasRef = useRef(null);
  const worldHudRef = useRef(null);
  const touchControlsRef = useRef(null);
  const engineRef = useRef(null);
  const rendererRef = useRef(null);
  const keysRef = useRef({});
  const keyboardStateRef = useRef(null);
  if (!keyboardStateRef.current) keyboardStateRef.current = createRaceKeyboardState();
  const keyPulseRef = useRef({});
  const touchStateRef = useRef(null);
  if (!touchStateRef.current) touchStateRef.current = createRaceTouchState();
  const runGuardRef = useRef(null);
  const autoAccelerateRef = useRef(true);
  const laneAssistRef = useRef(true);
  const raceMusicStateRef = useRef('grid');
  const onSessionEndRef = useRef(onSessionEnd);
  const sessionPausedRef = useRef(sessionPaused);
  const simulationClockRef = useRef(null);
  const sessionExitRequestRef = useRef(sessionExitRequest);
  const [raceMenuOpen, setRaceMenuOpen] = useState(false);
  const closeRaceMenu = useCallback(() => setRaceMenuOpen(false), []);
  const [pilotId, setPilotId] = useState(null);
  const [uniform,setUniform]=useState(()=>readGridUniform());
  const [keptUniform,setKeptUniform]=useState(true);
  function chooseUniform(value){
    setUniform(value);setKeptUniform(saveGridUniform(value));
  }
  const [renderMode, setRenderMode] = useState('3d');
  const [eventType, setEventType] = useState('race');
  const timeTrial = eventType === 'trial';
  const rally = eventType === 'rally';
  const [cameraMode, setCameraMode] = useState('chase');
  const [quality, setQuality] = useState(() => {
    try { return localStorage.getItem('mb.kart.quality') === 'cinematic' ? 'cinematic' : 'standard'; }
    catch { return 'standard'; }
  });
  const [advanced,setAdvanced]=useState(()=>Boolean(sceneEffects()));
  useEffect(()=>{
    const sync=()=>setAdvanced(Boolean(sceneEffects()));
    window.addEventListener(DISPLAY_PREFERENCES_EVENT,sync);
    window.addEventListener('storage',sync);
    return ()=>{
      window.removeEventListener(DISPLAY_PREFERENCES_EVENT,sync);
      window.removeEventListener('storage',sync);
    };
  },[]);
  const [qualityFallback, setQualityFallback] = useState(false);
  const [pilotQuery, setPilotQuery] = useState('');
  const [pilotUniverse, setPilotUniverse] = useState('');
  const [pilotPage, setPilotPage] = useState(0);
  const [trackQuery, setTrackQuery] = useState('');
  const [series, setSeries] = useState('');
  const [trackUniverse, setTrackUniverse] = useState('');
  const [raceStarted, setRaceStarted] = useState(false);
  const [raceNonce, setRaceNonce] = useState(0);
  const [runtimeError, setRuntimeError] = useState(false);
  const [summary, setSummary] = useState(null);
  const [autoAccelerate, setAutoAccelerate] = useState(true);
  const [laneAssist, setLaneAssist] = useState(true);
  const [snapshot, setSnapshot] = useState({
    rank: 1,
    lap: 1,
    speed: 0,
    item: null,
    time: 0,
    grade: null,
    objective: '',
    raceState: 'idle',
    trackFactor: 1
  });

  const career = useMemo(
    () => normalizeKartCareer(portalCollection.raceCareer),
    [portalCollection.raceCareer]
  );
  const garageUpgrades = useMemo(() => ({
    engine: career.upgrades.engine,
    grip: career.upgrades.grip,
    capacitor: career.upgrades.capacitor,
    stabilizer: career.upgrades.stabilizer
  }), [
    career.upgrades.engine,
    career.upgrades.grip,
    career.upgrades.capacitor,
    career.upgrades.stabilizer
  ]);
  const garageUpgradesRef = useRef(garageUpgrades);
  garageUpgradesRef.current = garageUpgrades;
  const updateCareer = useCallback(updater => {
    setPortalCollection?.(previous => {
      const currentCareer = normalizeKartCareer(previous?.raceCareer);
      const nextCareer = typeof updater === 'function' ? updater(currentCareer) : updater;
      return {
        ...previous,
        raceCareer: normalizeKartCareer(nextCareer)
      };
    });
  }, [setPortalCollection]);

  const activeHudTheme = resolveActiveHudTheme(portalCollection, hiddenUniverses);
  const hiddenUniverseSet = useMemo(() => new Set(hiddenUniverses), [hiddenUniverses]);
  const roster = useMemo(() => applyDriverPalettes(
    getKartRoster({ hiddenUniverses, playerProfile }), heroes
  ), [hiddenUniverses, playerProfile, heroes]);
  const rosterUniverses = useMemo(() => [...new Set(roster.map(pilot => pilot.universe))].sort((a, b) => a.localeCompare(b)), [roster]);
  const ownedPilotIds = useMemo(() => new Set(unlockedHeroes == null
    ? roster.map(pilot => pilot.heroId)
    : ['arca_mirelle', 'player_anchor', ...unlockedHeroes]), [roster, unlockedHeroes]);
  const pilotSpec = useMemo(() => {
    const current=roster.find(pilot=>pilot.heroId===pilotId);
    if(!current)return null;
    const hero=heroes?.find(h=>h.id===pilotId)||getKartHero(pilotId);
    return gridUniform(current,uniform,hero);
  },[roster,pilotId,heroes,uniform]);
  const filteredPilots = useMemo(() => roster.filter(pilot => (!pilotUniverse || pilot.universe === pilotUniverse)
    && (!pilotQuery || `${pilot.name} ${pilot.universe} ${pilot.kartName.fr} ${pilot.kartName.en}`
      .normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().includes(pilotQuery.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase())))
    .sort((a, b) => Number(ownedPilotIds.has(b.heroId)) - Number(ownedPilotIds.has(a.heroId))
      || Number(b.heroId === 'arca_mirelle') - Number(a.heroId === 'arca_mirelle')
      || a.name.localeCompare(b.name)), [roster, pilotUniverse, pilotQuery, ownedPilotIds]);
  const pilotPages = Math.max(1, Math.ceil(filteredPilots.length / 12));
  const visiblePilots = filteredPilots.slice(Math.min(pilotPage, pilotPages - 1) * 12, (Math.min(pilotPage, pilotPages - 1) + 1) * 12);
  const trackList = useMemo(() => visibleRaceTracks(RACE_TRACKS, hiddenUniverseSet), [hiddenUniverseSet]);
  const trackUniverses = useMemo(() => [...new Set(trackList.map(option => option.universe || 'Nexus de Convergence'))].sort((a, b) => a.localeCompare(b)), [trackList]);
  const goals = useMemo(() => raceObjectiveProgress(trackList, career), [trackList, career]);
  const [trackId, setTrackId] = useState(() => goals.remaining.has(initialObjectiveId) ? initialObjectiveId : null);
  const [pendingOnly, setPendingOnly] = useState(Boolean(trackId));
  const [trackPage, setTrackPage] = useState(() => trackId ? Math.floor([...goals.remaining].indexOf(trackId) / 12) : 0);
  const seriesGoals = useMemo(() => TRACK_SERIES.map(id => {
    const rows = trackList.filter(track => raceTrackSeries(track) === id);
    return { id, ...raceObjectiveProgress(rows, career) };
  }).filter(item => item.total > 0), [trackList, career]);
  const activeSeries = seriesGoals.find(row => row.id === series)?.id || '';
  const { current: currentPage, pages: trackPages, matches: filteredTracks, visible: visibleTracks } = useMemo(
    () => raceTrackPage(trackList, { series: activeSeries, query: trackQuery, universe: trackUniverse, page: trackPage,
      remaining: pendingOnly ? goals.remaining : null }),
    [trackList, trackQuery, trackUniverse, trackPage, pendingOnly, goals, activeSeries]
  );
  const ownedKarts = useMemo(() => (
    (portalCollection.karts || [])
      .map(id => getUnlockableById('kart', id))
      .filter(kart => kart && !hiddenUniverseSet.has(kart.universe))
  ), [hiddenUniverseSet, portalCollection.karts]);
  const selectedKart = ownedKarts.find(kart => kart.id === portalCollection.activeKart) || null;
  const displayedKartSpec = useMemo(() => applyKartLivery(pilotSpec, selectedKart), [pilotSpec, selectedKart]);
  const selectedKartName = pilotSpec?.kartName?.[lang] || pilotSpec?.kartName?.fr
    || (lang === 'fr' ? 'Kart personnel' : 'Personal kart');
  // Keep a finished race mounted even if its success removes the last match.
  const track = trackId && (raceStarted || filteredTracks.some(option => option.id === trackId)) ? RACE_TRACKS[trackId] : null;
  const [scout, setScout] = useState(null);
  const linePlan = !timeTrial && !rally && scout?.id === track?.id && scout?.upgrades === garageUpgrades ? scout.result : null;
  const trialRecord = useKartTrialRecord(timeTrial ? track : null, roster);
  const referenceLap = trialRecord.record;
  const canLaunch = Boolean(pilotSpec && ownedPilotIds.has(pilotSpec.heroId)
    && !['loading', 'clearing'].includes(trialRecord.status) && track);
  const raceMusicStage = useMemo(() => {
    if (!track) {
      return {
        id: 'race-grid-nexus',
        name: 'A.R.C.A. Kart Starting Grid',
        universe: 'Nexus de Convergence',
        mode: 'Race',
        tags: ['grid', 'loreArena']
      };
    }
    const bossArena = track.tags?.includes('bossArena');
    return {
      id: `race-${track.id}`,
      name: track.name?.fr || track.id,
      universe: track.universe || 'Nexus de Convergence',
      sourceUniverses: track.sourceUniverses,
      mode: 'Race',
      family: track.family,
      tags: [...(track.tags || []), 'loreArena'],
      isBoss: bossArena,
      bossName: bossArena ? 'A.R.C.A. Overload Core' : ''
    };
  }, [track]);
  // Parent callbacks and collection objects may change without starting a race.
  // A setup is captured at launch/restart; garage upgrades intentionally stay live.
  const raceSetupRef = useRef(null);
  const glass=glassRace(glassBook?.get(track?.universe),track,timeTrial,rally);
  const passages = track && !timeTrial && !rally && !glass ? kartTopography(track) : null;
  raceSetupRef.current = { glass, raceMusicStage, selectedKart, pilotSpec, renderMode, cameraMode, quality, lang, timeTrial, rally, linePlan, referenceLap, saveTrial: trialRecord.save };
  useEffect(() => { if (engineRef.current) engineRef.current.lang = lang; }, [lang]);
  useEffect(() => {
    rendererRef.current?.setQuality(quality);
    try { localStorage.setItem('mb.kart.quality', quality); } catch { /* Session only */ }
  }, [quality]);
  useEffect(() => { rendererRef.current?.setCameraMode(cameraMode); }, [cameraMode]);
  const updateCareerRef = useRef(updateCareer);
  updateCareerRef.current = updateCareer;

  const pilotName = playerProfile?.name?.trim() || (lang === 'fr' ? 'Ancre' : 'Anchor');
  const controlRows = useMemo(() => [
    { label: 'Accel.', value: lang === 'fr' ? 'Z/W ou flèche haut' : 'W/Z or Up arrow' },
    { label: lang === 'fr' ? 'Frein' : 'Brake', value: lang === 'fr' ? 'S ou flèche bas' : 'S or Down arrow' },
    { label: lang === 'fr' ? 'Virage' : 'Steer', value: lang === 'fr' ? 'Q/D ou flèches' : 'A/D or arrow keys' },
    { label: 'Drift', value: lang === 'fr' ? 'Espace' : 'Space' },
    { label: lang === 'fr' ? 'Objet' : 'Item', value: 'E' },
    { label: lang === 'fr' ? 'Reancrer' : 'Recover', value: 'R' }
  ], [lang]);

  useEffect(() => {
    autoAccelerateRef.current = autoAccelerate;
    laneAssistRef.current = laneAssist;
  }, [autoAccelerate, laneAssist]);

  useEffect(() => {
    onSessionEndRef.current = onSessionEnd;
  }, [onSessionEnd]);

  // La pause du shell dedie gele la course et vide les commandes maintenues.
  useEffect(() => {
    sessionPausedRef.current = sessionPaused || raceMenuOpen;
    simulationClockRef.current?.reset();
    engineRef.current?.renderer3D?.budget.interrupt();
    engineRef.current?.pauseRearFrame?.();
    if (sessionPaused || raceMenuOpen) {
      engineRef.current?.setInput({}, { cancel: true });
      keyboardStateRef.current.clear();
      keysRef.current = {};
      keyPulseRef.current = {};
      touchStateRef.current.clear();
    }
  }, [sessionPaused, raceMenuOpen]);

  // Le retour au hub n'est applique qu'apres confirmation dans le menu pause.
  useEffect(() => {
    if (sessionExitRequestRef.current === sessionExitRequest) return;
    sessionExitRequestRef.current = sessionExitRequest;
    runGuardRef.current?.dispose();
    touchStateRef.current.clear();
    setRaceMenuOpen(false);
    keyboardStateRef.current.clear();
    keysRef.current = {};
    keyPulseRef.current = {};
    setRaceStarted(false);
    setSummary(null);
    onSessionEndRef.current?.({ reason: 'abandoned' });
  }, [sessionExitRequest]);

  useEffect(() => {
    if (raceStarted) return undefined;
    raceMusicStateRef.current = 'grid';
    sound.playStageBgm(raceMusicStage, 'grid');
    return () => sound.stopBgm();
  }, [raceMusicStage, raceStarted]);

  useEffect(() => {
    if (!raceStarted || !RACE_TRACKS[trackId]) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const { glass, raceMusicStage, selectedKart, pilotSpec, renderMode, cameraMode, timeTrial, rally, linePlan, referenceLap, saveTrial } = raceSetupRef.current;
    const runGuard = createRaceRunGuard();
    runGuardRef.current = runGuard;
    setRuntimeError(false);
    const engine = new EngineRace(960, 540, raceSummary => {
      if (!runGuard.claim()) return;
      if (!timeTrial && !rally) updateCareerRef.current(prev => applyRaceResult(prev, raceSummary));
      const glassReceipt=finishGlass(glass,'completed',raceSummary);
      if(glassReceipt)raceSummary={...raceSummary,glassReceipt};
      setSummary(raceSummary);
      setSnapshot(prev => ({ ...prev, grade: raceSummary.grade, rank: raceSummary.rank, time: raceSummary.time }));
      raceMusicStateRef.current = 'result';
      sound.setStageMusicState('result', {
        ...raceMusicStage,
        raceState: 'finished',
        rank: raceSummary.rank,
        result: raceSummary.rank === 1 ? 'victory' : 'complete'
      });
      onSessionEndRef.current?.({ reason: 'completed', report: raceSummary });
    }, trackId, garageUpgradesRef.current, selectedKart, pilotSpec, {
      glass, glassSupport:glass?.support, timeTrial, rally, linePlan, referenceLap,
      onTrialRecord: record => { if (runGuard.isActive()) saveTrial(record); }
    });
    engine.lang = raceSetupRef.current.lang;
    if(document.documentElement.dataset.gameQuarters!=='0')equipCircuit(engine);
    const coach = document.documentElement.dataset.gameCoachwork !== '0' ? buildCoachMesh : null;
    if (coach && renderMode !== '3d') engine.coachView = retroCoach(engine);
    engineRef.current = engine;
    const rendererFailure = error => {
      if (!runGuard.isActive()) return;
      console.error('Kart 3D renderer unavailable', error);
      runGuard.dispose();
      keyboardStateRef.current.clear();
      keysRef.current = {};
      keyPulseRef.current = {};
      touchStateRef.current.clear();
      engine.setInput({});
      sound.stopBgm();
      setRaceMenuOpen(false);
      setRuntimeError(true);
    };
    if (renderMode === '3d') {
      try {
        setQualityFallback(false);
        const renderer = new KartRenderer3D(worldCanvasRef.current, {
          coach, cameraMode, quality: raceSetupRef.current.quality, onError: rendererFailure,
          onQualityFallback: () => setQualityFallback(true)
        });
        engine.renderer3D = renderer;
        rendererRef.current = renderer;
      } catch (error) { rendererFailure(error); }
    }
    raceMusicStateRef.current = 'grid';
    if (runGuard.isActive()) sound.playStageBgm(raceMusicStage, 'grid');
    let animationId = 0;
    const simulationClock = createFixedStepClock({ tolerateStalls: true });
    simulationClockRef.current = simulationClock;
    let snapshotTimer = 0;

    const loop = (now) => {
      if (!runGuard.isActive()) return;
      try {
        const steps = simulationClock.advance(now, { paused: sessionPausedRef.current || document.hidden });
        const dt = steps * COMBAT_STEP_MS / 1000;
        if (sessionPausedRef.current || document.hidden) {
          animationId = requestAnimationFrame(loop);
          return;
        }
        const pulseKeys = Object.fromEntries(
          Object.entries(keyPulseRef.current).filter(([, expiresAt]) => expiresAt > now).map(([key]) => [key, true])
        );
        const mergedInputs = { ...keysRef.current, ...touchStateRef.current.snapshot(), ...pulseKeys };
        engine.setInput({
          ...mergedInputs,
          autoAccel: autoAccelerateRef.current,
          laneAssist: laneAssistRef.current,
          manualAccel: Boolean(mergedInputs.up || mergedInputs.w)
        }, { gamepads: readBrowserGamepads() });
        for (let step = 0; step < steps; step += 1) engine.update(COMBAT_STEP_MS / 1000);
        const ctx = canvas.getContext('2d');
        if (snapshotTimer === 0) {
          const viewport = canvas.getBoundingClientRect();
          fitRaceHud(canvas,ctx,engine,viewport,window.devicePixelRatio);
          const hud = worldHudRef.current?.getBoundingClientRect();
          const controls = touchControlsRef.current?.getBoundingClientRect();
          const item = touchControlsRef.current?.previousElementSibling?.getBoundingClientRect();
          engine.overlayViewport = {
            item: item && { x: item.left - viewport.left, y: item.top - viewport.top, width: item.width, height: item.height },
            width: viewport.width,
            height: viewport.height,
            top: Math.max(12, (hud?.bottom || viewport.top) - viewport.top + 12),
            bottom: Math.max(12, viewport.bottom - (controls?.top || viewport.bottom) + 12)
          };
        }
        engine.draw(ctx, dt);
        snapshotTimer += dt;
        if (snapshotTimer > 0.12) {
          snapshotTimer = 0;
          const telemetry = engine.getTelemetry();
          const signal = engine.getRouteGuidance();
          const displayedLap = Math.min(engine.player.lap + 1, engine.track.laps);
          const nextMusicState = telemetry.raceState === 'finished'
            ? 'result'
            : telemetry.raceState === 'running' && displayedLap >= engine.track.laps
              ? 'lastLap'
              : telemetry.raceState === 'running'
                ? 'race'
                : 'grid';
          if (raceMusicStateRef.current !== nextMusicState) {
            raceMusicStateRef.current = nextMusicState;
            sound.setStageMusicState(nextMusicState, {
              ...raceMusicStage,
              raceState: telemetry.raceState,
              lap: displayedLap,
              bossActive: nextMusicState === 'lastLap' && raceMusicStage.isBoss
            });
          }
          setSnapshot({
            passage: telemetry.passage,
            glassHint: laneHint(engine,engine.lang),
            rank: engine.player.rank,
            lap: displayedLap,
            speed: Math.round(Math.abs(engine.player.speed)),
            item: engine.player.item,
            itemName: engine.player.item && engine.getItemName(engine.player.item),
            routeLeft: signal?.type === 'choice' ? signal.left : null,
            routeLink: telemetry.routeLink,
            scoutDirection: engine.getScoutTarget()?.side || 0,
            time: engine.player.finishTime || engine.time,
            trial: engine.trial?.getHud(),
            rally: engine.rally && {
              seen: [...engine.rally.seen], count: engine.rally.count,
              fork: signal?.fork?.index, surface: signal?.fork?.surface
            },
            progress: engine.player.finished ? 100 : Math.floor(telemetry.routeProgress * 100),
            rival: telemetry.rival,
            grade: engine.player.finished ? engine.getRaceSummary().grade : null,
            objective: engine.getObjectiveStatus(),
            collected: engine.objective?.collected,
            goalComplete: engine.objective?.complete,
            goalFailed: engine.objective?.failed,
            raceState: telemetry.raceState,
            driftTier: telemetry.driftTier,
            launchCue: telemetry.launchCue,
            objectiveFocus: telemetry.objectiveFocus,
            draftReady: telemetry.draftReady,
            trackFactor: telemetry.trackFactor,
            missingDrivers: engine.renderer3D?.getTelemetry().drivers.filter(driver => driver.status === 'missing').length || 0
          });
        }
        animationId = requestAnimationFrame(loop);
      } catch (error) {
        console.error('Race render loop failed', error);
        runGuard.dispose();
        keyboardStateRef.current.clear();
        keysRef.current = {};
        keyPulseRef.current = {};
        touchStateRef.current.clear();
        engine.setInput({});
        sound.stopBgm();
        setRaceMenuOpen(false);
        setRuntimeError(true);
      }
    };
    animationId = requestAnimationFrame(loop);

    const onKeyDown = (event) => {
      if (event.repeat || event.defaultPrevented || ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target?.tagName) || event.target?.isContentEditable || event.target?.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      if ([' ', 'Enter'].includes(event.key) && event.target?.closest?.('button, [role="button"]')) return;
      if (event.key === 'Enter' && event.target?.closest?.('a[href]')) return;
      if (!runGuard.isActive() || sessionPausedRef.current || document.hidden || engine.finished) return;
      if (!CONTROL_KEYS.has(event.key)) return;
      event.preventDefault();
      const key = normalizeKey(event.key);
      if (key === 'e') {
        engine.useItem();
        return;
      }
      if (key === 'r') {
        engine.recoverPlayer();
        return;
      }
      keyboardStateRef.current.hold(event, key);
      if (key === 'up' || key === 'w') engine.requestDraftTap?.();
      keysRef.current = keyboardStateRef.current.snapshot();
    };
    const onKeyUp = (event) => {
      // A key can be released over a field or with a different character.
      // Its physical owner still has to be removed before filtering UI input.
      keyboardStateRef.current.release(event);
      keysRef.current = keyboardStateRef.current.snapshot();
      if (!CONTROL_KEYS.has(event.key)) return;
      if (sessionPausedRef.current || engine.finished || ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target?.tagName) || event.target?.isContentEditable || event.target?.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      if ([' ', 'Enter'].includes(event.key) && event.target?.closest?.('button, [role="button"]')) return;
      if (event.key === 'Enter' && event.target?.closest?.('a[href]')) return;
      event.preventDefault();
    };
    const clearInputs = () => {
      engine.setInput({}, { cancel: true });
      keyboardStateRef.current.clear();
      keysRef.current = {};
      keyPulseRef.current = {};
      touchStateRef.current.clear();
    };
    const onVisibilityChange = () => {
      simulationClockRef.current?.reset();
      engineRef.current?.renderer3D?.budget.interrupt();
      engineRef.current?.pauseRearFrame?.();
      if (document.hidden) clearInputs();
    };
    window.addEventListener('keydown', onKeyDown, { passive: false });
    window.addEventListener('keyup', onKeyUp, { passive: false });
    window.addEventListener('blur', clearInputs);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      runGuard.dispose();
      engine.setInput({});
      keyboardStateRef.current.clear();
      keysRef.current = {};
      keyPulseRef.current = {};
      touchStateRef.current.clear();
      if (runGuardRef.current === runGuard) runGuardRef.current = null;
      cancelAnimationFrame(animationId);
      if (simulationClockRef.current === simulationClock) simulationClockRef.current = null;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearInputs);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      sound.stopBgm();
      engine.dispose?.();
      rendererRef.current = null;
      engineRef.current = null;
    };
  }, [raceStarted, trackId, raceNonce]);

  useEffect(() => { engineRef.current?.updateGarage(garageUpgrades); }, [garageUpgrades]);

  const resetRace = () => {
    if (sessionPaused || (sessionPausedRef.current && !raceMenuOpen)) return;
    if (raceMenuOpen) {
      if ((!timeTrial && !rally) || summary || runtimeError) return;
      // Retain completed laps only. A retry abandons the partial lap without
      // reporting a race completion or ending the dedicated session.
      closeRaceMenu();
    }
    keyboardStateRef.current.clear();
    keysRef.current = {};
    keyPulseRef.current = {};
    if (summary) onSessionStart?.();
    setSummary(null);
    runGuardRef.current?.dispose();
    touchStateRef.current.clear();
    setRuntimeError(false);
    setSnapshot({ rank: 1, lap: 1, speed: 0, item: null, time: 0, grade: null, objective: '', raceState: 'countdown', trackFactor: 1 });
    setRaceNonce(value => value + 1);
    raceMusicStateRef.current = 'grid';
    sound.playStageBgm(raceMusicStage, 'grid');
  };

  const selectTrack = (nextTrackId) => {
    if (sessionPausedRef.current) return;
    keyboardStateRef.current.clear();
    keysRef.current = {};
    setSummary(null);
    setTrackId(nextTrackId);
  };

  const selectKart = (kartId) => {
    if (sessionPausedRef.current) return;
    setPortalCollection?.(previous => ({
      ...previous,
      activeKart: kartId
    }));
    sound.playSfx('click');
  };

  const startRace = () => {
    if (sessionPausedRef.current || !pilotId || !trackId || !canLaunch) return;
    onSessionStart?.();
    keyboardStateRef.current.clear();
    keysRef.current = {};
    keyPulseRef.current = {};
    setSummary(null);
    setSnapshot({ rank: 1, lap: 1, speed: 0, item: null, time: 0, grade: null, objective: '', raceState: 'countdown', trackFactor: 1 });
    setRaceStarted(true);
  };

  const returnToGrid = () => {
    if (sessionPausedRef.current) return;
    runGuardRef.current?.dispose();
    touchStateRef.current.clear();
    setRuntimeError(false);
    onSessionEndRef.current?.({ reason: 'acknowledged' });
    keyboardStateRef.current.clear();
    keysRef.current = {};
    keyPulseRef.current = {};
    setRaceStarted(false);
    setSummary(null);
  };

  const cancelTouch = event => {
    const touch = touchStateRef.current;
    const wasDrifting = touch.snapshot().space;
    touch.release(event.pointerId);
    // Lost capture also follows a normal pointer-up. Only an interrupted last
    // owner should void a charged drift; a regular release earns its turbo.
    if (wasDrifting && !touch.snapshot().space && !keysRef.current.space
      && !(keyPulseRef.current.space > performance.now()) && engineRef.current && !engineRef.current.gamepad.drifting) {
      engineRef.current.cancelDrift(engineRef.current.player);
    }
  };

  const touchControlProps = key => ({
    onPointerDown: event => {
      if (event.button !== 0 || sessionPausedRef.current || engineRef.current?.finished || !runGuardRef.current?.isActive()) return;
      if (touchStateRef.current.hold(event.pointerId, key)) {
        event.currentTarget.setPointerCapture?.(event.pointerId);
      }
    },
    onPointerUp: event => {
      touchStateRef.current.release(event.pointerId);
      if (event.currentTarget.hasPointerCapture?.(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    },
    onPointerCancel: cancelTouch,
    onLostPointerCapture: cancelTouch
  });

  const pulseVirtualKey = (key) => {
    if (sessionPausedRef.current || engineRef.current?.finished || !runGuardRef.current?.isActive()) return;
    keyPulseRef.current[key] = performance.now() + 680;
  };

  const tapAccelerator = event => {
    if (sessionPausedRef.current || !runGuardRef.current?.isActive()) return;
    if (event.detail === 0) pulseVirtualKey('up');
    else engineRef.current?.requestDraftTap();
  };

  const triggerItem = () => {
    if (sessionPausedRef.current) return;
    engineRef.current?.useItem();
  };

  const recoverPlayer = () => {
    if (sessionPausedRef.current) return;
    engineRef.current?.recoverPlayer();
  };

  const buyUpgrade = (upgradeId) => {
    if (sessionPaused) return;
    const config = KART_GARAGE_UPGRADES[upgradeId];
    if (!config) return;
    updateCareer(prev => {
      const currentLevel = prev.upgrades[upgradeId] || 0;
      if (currentLevel >= config.maxLevel) return prev;
      const cost = config.cost(currentLevel);
      if (prev.garageParts < cost) return prev;
      const nextCareer = {
        ...prev,
        garageParts: prev.garageParts - cost,
        upgrades: {
          ...prev.upgrades,
          [upgradeId]: currentLevel + 1
        }
      };
      return nextCareer;
    });
  };

  const selectedBestTime = career.bestTimes?.[track?.id];
  const lapBest = snapshot.trial?.best ?? referenceLap?.time;
  const split = snapshot.trial?.split;
  const liveDelta = snapshot.trial?.liveDelta;
  const splitLabel = split && (split.delta != null || split.gate === snapshot.trial.gateCount
    ? (lang === 'fr' ? 'Tour' : 'Lap') : `S${split.gate}`);
  const trialName = lang === 'fr' ? 'Contre-la-montre' : 'Time trial';
  const rallyName = lang === 'fr' ? 'Rallye des failles' : 'Rift rally';
  const rallyHelp = lang === 'fr'
    ? 'Deux fourches par tour. Maintiens ← ou → jusqu’à la ligne blanche et change de côté au tour suivant pour valider les quatre voies. Le centre te freine. En solo, sans objets, améliorations, records ni gains de carrière.'
    : 'Two forks per lap. Hold ← or → to the white line, then switch sides next lap to clear all four branches. The centre slows you down. Solo, without items, upgrades, records or career rewards.';
  const rallyFork = snapshot.rally?.fork;
  const rallyTerrain = RALLY_TERRAIN[snapshot.rally?.surface]?.[lang];
  const jumpSide = rallyFork == null ? null : rallyJumpSide(track, rallyFork);
  const localRule = rallyBriefing(track, lang);
  const rallyBrief = <div className="kart-rally-brief">
    <strong>{lang === 'fr' ? '4 voies à franchir' : 'Clear all 4 branches'}</strong>
    <span>{lang === 'fr' ? '↑ Saut · survole la zone avec un turbo' : '↑ Jump · boost over the hazard'}</span>
    <span>{lang === 'fr' ? '≡ Appui · garde ton adhérence pendant 1,65 s' : '≡ Grip · hold the road for 1.65 s'}</span>
    {track?.rallyProfile?.map(({ surface }, index) => <div key={index}>
      <strong>F{index + 1} · {RALLY_TERRAIN[surface][lang]}</strong> · {rallyDirections(track, index, lang)}
    </div>)}
    {localRule && <strong>{localRule}</strong>}
  </div>;
  const trialHelp = lang === 'fr'
    ? 'Le fantôme de ton meilleur tour reste sur cet appareil. Compare ton avance aux bornes bleues. Roule en solo, sans objets, améliorations ni récompenses de carrière.'
    : 'Your fastest lap stays on this device as a ghost. Compare your pace at blue checkpoints. Drive solo without items, upgrades or career rewards.';
  const routeRight = snapshot.routeLeft && (snapshot.routeLeft === 'boost' ? 'shield' : 'boost');
  const scoutLabel = snapshot.scoutDirection < 0 ? (lang === 'fr' ? '← Gauche' : '← Left')
    : snapshot.scoutDirection > 0 ? (lang === 'fr' ? 'Droite →' : 'Right →') : (lang === 'fr' ? 'Centre' : 'Center');
  const targetLabel = snapshot.routeLink === 'boost'
    ? 'Turbo + →' : lang === 'fr' ? '← Bouclier +' : '← Shield +';
  const routeLabel = snapshot.routeLeft === 'boost'
    ? (lang === 'fr' ? 'Turbo à gauche, bouclier à droite.' : 'Turbo left, shield right.')
    : (lang === 'fr' ? 'Bouclier à gauche, turbo à droite.' : 'Shield left, turbo right.');
  const lighting = renderMode === '3d' && <div className="kart-lighting">
    <label>{lang === 'fr' ? 'Éclairage' : 'Lighting'}
      <select value={advanced?'enhanced':quality} disabled={advanced} data-kart-quality onChange={event => setQuality(event.target.value)}>
        <option value="standard">Standard</option>
        {advanced&&<option value="enhanced">{lang==='fr'?'Avancé · Options':'Advanced · Settings'}</option>}
        <option value="cinematic">{lang === 'fr' ? 'Cinéma' : 'Cinematic'}</option>
      </select>
    </label>
    {(advanced||quality === 'cinematic') && <small role="status">{qualityFallback && raceStarted
      ? (lang === 'fr' ? 'Éclairage standard actif sur cet appareil.' : 'Standard lighting active on this device.')
      : (lang === 'fr' ? 'Ombres, rayons et projections · plus exigeant pour le GPU.' : 'Shadows, light shafts and spray · higher GPU usage.')}</small>}
  </div>;
  const steeringToggle = <label className="race-assist-toggle">
    <input type="checkbox" checked={laneAssist} onChange={event => setLaneAssist(event.target.checked)} />
    {lang === 'fr' ? 'Trajectoire assistée' : 'Lane assist'}
  </label>;

  const raceSystemPanel = <ImmersiveDrawer open={raceMenuOpen} onClose={closeRaceMenu} lang={lang} title={lang === 'fr' ? 'Garage & carnet de course' : 'Garage & race log'}>
    {timeTrial && <p>{trialHelp}</p>}
    {rally && <p>{rallyHelp}</p>}
    {timeTrial && track && <KartTrialRecords key={track.id} trial={trialRecord} track={track} formatTime={formatRaceTime} lang={lang} editable={!raceStarted} />}
    {(timeTrial || rally) && raceStarted && <button className="btn-retro" type="button" onClick={resetRace}>
      {lang === 'fr' ? 'REPARTIR DU DÉPART' : rally ? 'RESTART RALLY' : 'RESTART TRIAL'}
    </button>}
    <p>{lang === 'fr'
      ? 'Au signal ACC, accélère et maintiens jusqu’au départ. En virage, maintiens DRIFT dès que tu dépasses 80. Relâche après un, deux ou trois paliers pour déclencher le turbo. Freiner annule la charge.'
      : 'Press and hold the accelerator at the ACC cue until launch. Above 80, hold DRIFT through turns. Release after one, two or three bars to boost. Braking cancels the charge.'}</p>
    {!timeTrial && !rally && <p>{lang === 'fr'
      ? 'Le cercle sur la carte suit ton objectif. Pour le podium, repère le dernier pilote à dépasser ou le premier poursuivant hors du top 3. En course chronométrée, le cercle avance à l’allure moyenne requise.'
      : 'The map ring tracks your goal. For a podium, watch the last driver to pass or the first challenger outside the top three. In a timed race, the ring moves at the required average pace.'}</p>}
    {!timeTrial && !rally && <p>{lang === 'fr'
      ? 'Reste 0,4 s dans le sillage d’un kart à plus de 120. Quand ACC s’allume, appuie de nouveau sur l’accélérateur dans les 1,25 s pour une relance. Quitte le sillage pour recharger. Freiner annule la relance.'
      : 'Draft behind a kart for 0.4 s above 120. When ACC lights up, tap the accelerator again within 1.25 s for a burst. Leave the slipstream to recharge. Braking cancels the burst.'}</p>}
    {steeringToggle}
    <p>{lang === 'fr'
      ? 'Avec l’assistance, maintiens gauche ou droite pour choisir ta voie. Relâche pour revenir au centre. Coupe l’assistance pour diriger le kart librement.'
      : 'With lane assist, hold left or right to pick your line. Release to centre the kart. Turn it off for free steering.'}</p>
    {!rally && <p>{lang === 'fr'
      ? 'Franchis une borne par paire et par tour. Les chevrons cyan donnent un turbo. Le bouclier ambre absorbe un choc et améliore l’adhérence pendant 2,5 s.'
      : 'Cross one pad per pair each lap. Cyan arrows grant a turbo. The amber shield absorbs one hit and improves grip for 2.5 s.'}</p>}
    {rally ? rallyBrief : <RouteBrief lang={lang} />}
    <p>{lang === 'fr'
      ? 'Manette standard · stick gauche pour tourner, RT ou A pour accélérer, LT ou B pour freiner, RB pour déraper, X pour l’objet, Y pour se réancrer.'
      : 'Standard gamepad · steer with the left stick, RT or A to accelerate, LT or B to brake, RB to drift, X for item, Y to recover.'}</p>
    {renderMode === '3d' && <label className="kart-camera-setting">{lang === 'fr' ? 'Caméra' : 'Camera'}
      <select value={cameraMode} onChange={event => setCameraMode(event.target.value)}>
        <option value="chase">{lang === 'fr' ? 'Poursuite 3D' : '3D chase'}</option>
        <option value="overview">{lang === 'fr' ? 'Vue aérienne 3D' : '3D overview'}</option>
      </select>
    </label>}
    {lighting}
    {raceStarted && <p role="status">{timeTrial || rally
      ? (lang === 'fr' ? 'Chrono en pause.' : 'Timer paused.')
      : (lang === 'fr' ? 'Course en pause. Les améliorations conservent la course en cours.' : 'Race paused. Upgrades preserve the current race.')}</p>}
          {!timeTrial && !rally && <div className="race-career-card">
            <span>{lang === 'fr' ? 'Carriere kart' : 'Kart career'}</span>
            <div className="race-career-grid">
              <strong>{career.garageParts}</strong><small>parts</small>
              <strong>{career.fragments}</strong><small>fragments</small>
              <strong>{career.xp}</strong><small>XP</small>
              <strong>{selectedBestTime ? formatRaceTime(selectedBestTime) : '--'}</strong><small>{lang === 'fr' ? 'record' : 'best'}</small>
            </div>
          </div>}
          <div className="race-garage-card">
            <span>{lang === 'fr' ? 'Garage Nexus' : 'Nexus garage'}</span>
            {displayedKartSpec && <KartSpritePreview spec={displayedKartSpec} kind="kart" className="kart-garage-preview" />}
            <strong>{selectedKartName}</strong>
            {!timeTrial && !rally && <div className="race-upgrade-list">
              {Object.entries(KART_GARAGE_UPGRADES).map(([upgradeId, upgrade]) => {
                const level = career.upgrades[upgradeId] || 0;
                const cost = upgrade.cost(level);
                const capped = level >= upgrade.maxLevel;
                return (
                  <button
                    key={upgradeId}
                    type="button"
                    className="race-upgrade-row"
                    disabled={capped || career.garageParts < cost}
                    onClick={() => buyUpgrade(upgradeId)}
                  >
                    <span>{upgrade.label[lang] || upgrade.label.fr}</span>
                    <strong>{level}/{upgrade.maxLevel}</strong>
                    <small>{capped ? 'MAX' : `${cost} parts`}</small>
                  </button>
                );
              })}
            </div>}
          </div>
          <div className="race-track-selector">
            <span>{lang === 'fr' ? 'Grille engagee' : 'Grid engaged'}</span>
            <strong>{track ? (track.name[lang] || track.name.fr) : (lang === 'fr' ? 'Choisir un circuit' : 'Choose a track')}</strong>
            <small>{track?.tags.join(' / ')} / D{track?.difficulty || '--'} / {track?.laps || '--'} {lang === 'fr' ? 'tours' : 'laps'}</small>
            {raceStarted && !dedicatedSession && (
              <button type="button" className="btn-retro" onClick={() => { closeRaceMenu(); onSessionEndRef.current?.({ reason: 'acknowledged' }); setRaceStarted(false); setSummary(null); }}>{lang === 'fr' ? 'CHANGER LA GRILLE' : 'CHANGE GRID'}</button>
            )}
          </div>
          <div className="race-control-list">
            {controlRows.map(row => (
              <div key={row.label}>
                <span>{row.label}</span>
                <strong>{row.value}</strong>
              </div>
            ))}
          </div>
    <label className="race-assist-toggle"><input type="checkbox" checked={autoAccelerate} onChange={event => setAutoAccelerate(event.target.checked)} />{lang === 'fr' ? 'Accélération assistée' : 'Assisted acceleration'}</label>
  </ImmersiveDrawer>;

  if (!raceStarted) {
    return (
      <div className={`race-mode-shell race-preflight-shell ${activeHudTheme ? 'game-hud-themed-interface' : ''}`}>
        {raceSystemPanel}
        <div className="race-preflight-utilities"><button type="button" className="btn-retro" onClick={() => setRaceMenuOpen(true)} aria-haspopup="dialog">{lang === 'fr' ? 'GARAGE · CARRIÈRE · COMMANDES' : 'GARAGE · CAREER · CONTROLS'}</button></div>
        <GameHudThemeLayer theme={activeHudTheme} mode="kart" />
        <div className="race-mode-header">
          <div>
            <div className="portal-focus-kicker">{lang === 'fr' ? 'GRILLE DE DEPART / PREPARATION' : 'STARTING GRID / PREPARATION'}</div>
            <h3>{lang === 'fr' ? 'Kart · Grand Prix des univers' : 'Kart · Universe Grand Prix'}</h3>
            <p>
              {lang === 'fr'
                ? 'Ton personnage au volant, son kart et les routes de son univers. Choisis ta grille de départ.'
                : 'Your character at the wheel, their kart and the roads of their universe. Choose your starting grid.'}
            </p>
          </div>
          <div className="race-mode-pilot">
            {pilotSpec && <KartSpritePreview spec={pilotSpec} />}
            <div>
              <strong>{pilotSpec?.name || (lang === 'fr' ? 'Pilote requis' : 'Pilot required')}</strong>
              <span>{selectedKartName}</span>
            </div>
          </div>
        </div>

        <fieldset className="kart-presentation-choice kart-event-choice">
          <legend>{lang === 'fr' ? 'Épreuve' : 'Event'}</legend>
          <label><input type="radio" name="kart-event" value="race" checked={eventType === 'race'} onChange={() => setEventType('race')} />
            {lang === 'fr' ? 'Course à quatre' : 'Four-kart race'}</label>
          <label><input type="radio" name="kart-event" value="trial" checked={timeTrial} onChange={() => setEventType('trial')} />
            {trialName}</label>
          <label><input type="radio" name="kart-event" value="rally" checked={rally} onChange={() => setEventType('rally')} />
            {rallyName}</label>
          {timeTrial && <p>{trialHelp}</p>}
          {rally && <p>{rallyHelp}</p>}
        </fieldset>
        {rally ? rallyBrief : <RouteBrief lang={lang} />}
        {track?.rallyProfile && !track.cityCircuit && <p className="race-preflight-description">
          <strong>{track.name[lang]}</strong> · {track.description[lang]}
        </p>}
        <div className="race-preflight-grid">
          <section className="race-preflight-section">
            <span className="race-preflight-label">{lang === 'fr' ? '1. PILOTE' : '1. PILOT'}</span>
            <div className="kart-catalog-filters">
              <input type="search" value={pilotQuery} onChange={event => { setPilotQuery(event.target.value); setPilotPage(0); }} placeholder={lang === 'fr' ? 'Pilote, univers ou kart…' : 'Driver, world or kart…'} aria-label={lang === 'fr' ? 'Rechercher un pilote' : 'Search drivers'} />
              <select value={pilotUniverse} onChange={event => { setPilotUniverse(event.target.value); setPilotPage(0); }} aria-label={lang === 'fr' ? 'Univers des pilotes' : 'Driver universe'}>
                <option value="">{lang === 'fr' ? 'Tous les univers' : 'All universes'}</option>
                {rosterUniverses.map(universe => <option key={universe}>{universe}</option>)}
              </select>
            </div>
            <div className="kart-driver-grid">
              {visiblePilots.map(pilot => <button key={pilot.id} type="button" data-pilot-id={pilot.heroId}
                className={`race-pilot-option ${pilot.heroId === pilotId ? 'active' : ''}`}
                aria-pressed={pilot.heroId === pilotId} disabled={!ownedPilotIds.has(pilot.heroId)}
                onClick={() => setPilotId(pilot.heroId)}>
                <KartSpritePreview spec={pilot} />
                <span><strong>{pilot.name}</strong><small>{pilot.universe}</small>
                  {!ownedPilotIds.has(pilot.heroId) && <small>{lang === 'fr' ? 'À débloquer dans la collection' : 'Unlock in your collection'}</small>}
                </span>
              </button>)}
            </div>
            {!visiblePilots.length && <p role="status">{lang === 'fr' ? 'Aucun pilote trouvé.' : 'No drivers found.'}</p>}
            <div className="kart-catalog-pagination" aria-label={lang === 'fr' ? 'Pages des pilotes' : 'Driver pages'}>
              <button type="button" disabled={pilotPage <= 0} onClick={() => setPilotPage(page => Math.max(0, page - 1))}>{lang === 'fr' ? 'Précédents' : 'Previous'}</button>
              <span>{Math.min(pilotPage + 1, pilotPages)} / {pilotPages} · {filteredPilots.length}</span>
              <button type="button" disabled={pilotPage >= pilotPages - 1} onClick={() => setPilotPage(page => Math.min(pilotPages - 1, page + 1))}>{lang === 'fr' ? 'Suivants' : 'Next'}</button>
            </div>
          </section>

          <section className="race-preflight-section">
            <span className="race-preflight-label">{lang === 'fr' ? '2. CHÂSSIS ET LIVRÉE' : '2. CHASSIS AND LIVERY'}</span>
            <p className="race-preflight-description">{lang === 'fr' ? 'Le châssis appartient au pilote. Les karts de collection apportent leur peinture. Le garage règle les performances.' : 'The pilot keeps their personal chassis. Collection karts provide their paint. Garage upgrades determine performance.'}</p>
            {displayedKartSpec && ownedPilotIds.has(pilotSpec.heroId) && <KartPilotStudio spec={displayedKartSpec} lang={lang}
              choice={uniform} onChange={chooseUniform} stored={keptUniform}/>}
            {displayedKartSpec && <KartInspector key={displayedKartSpec.id+'-'+selectedKart?.id} spec={displayedKartSpec} lang={lang}/>}
            {pilotSpec?.vehicleIdentity && (!pilotSpec.vehicleIdentity.fit || pilotSpec.vehicleIdentity.fit.edition) && <div className="kart-identity-brief" data-vehicle-model={pilotSpec.vehicleIdentity.model}>
              <strong>{pilotSpec.vehicleIdentity.referenceVehicle
                ? (lang === 'fr' ? `Référence : ${pilotSpec.vehicleIdentity.referenceVehicle}` : `Inspired by ${pilotSpec.vehicleIdentity.referenceVehicle}`)
                : (lang === 'fr' ? `Création pour ${pilotSpec.universe}` : `Created for ${pilotSpec.universe}`)}</strong>
              {lang === 'fr' && <span>{pilotSpec.vehicleIdentity.recognition.join(' · ')}</span>}
            </div>}
            <div className="race-preflight-karts" role="group" aria-label={lang === 'fr' ? 'Livrée active' : 'Active livery'}>
              <button
                type="button"
                className={`race-kart-option ${!selectedKart ? 'active' : ''}`}
                onClick={() => selectKart(null)}
                aria-pressed={!selectedKart}
              >
                {pilotSpec && <KartSpritePreview spec={pilotSpec} kind="kart" />}
                <strong>{pilotSpec?.kartName?.[lang] || pilotSpec?.kartName?.fr || (lang === 'fr' ? 'Kart du personnage' : 'Character kart')}</strong>
                <small>{lang === 'fr' ? 'Châssis et couleurs du personnage' : 'Character chassis and colors'}</small>
              </button>
              {ownedKarts.map(kart => (
                <button
                  key={kart.id}
                  type="button"
                  className={`race-kart-option ${selectedKart?.id === kart.id ? 'active' : ''}`}
                  onClick={() => selectKart(kart.id)}
                  aria-pressed={selectedKart?.id === kart.id}
                >
                  {pilotSpec && <KartSpritePreview spec={applyKartLivery(pilotSpec, kart)} kind="kart" />}
                  <strong>{kart.name[lang] || kart.name.fr}</strong>
                  <small>{lang === 'fr' ? `Livrée ${kart.universe} · châssis personnel` : `${kart.universe} livery · personal chassis`}</small>
                </button>
              ))}
            </div>
            <fieldset className="kart-presentation-choice">
              <legend>{lang === 'fr' ? 'Vue de course' : 'Race presentation'}</legend>
              <label><input type="radio" name="kart-render-mode" value="3d" checked={renderMode === '3d'} onChange={() => setRenderMode('3d')} /> 3D</label>
              <label><input type="radio" name="kart-render-mode" value="2d" checked={renderMode === '2d'} onChange={() => setRenderMode('2d')} /> {lang === 'fr' ? '2D · sprites' : '2D · sprites'}</label>
              {lighting}
            </fieldset>
          </section>

          <section className="race-preflight-section">
            <span className="race-preflight-label">{lang === 'fr' ? '3. CIRCUIT' : '3. TRACK'}</span>
            <div className="kart-objective-progress">
              <div className="kart-objective-count" role="status">
                <strong>{lang === 'fr' ? 'Objectifs de course' : 'Race objectives'} · {goals.completed.size} / {goals.total} · {progressLabel(progressRatio(goals.completed.size, goals.total), lang)}</strong>
                <span>{lang === 'fr' ? `Reste à réussir · ${goals.remaining.size}` : `${goals.remaining.size} remaining`}</span>
              </div>
              <button type="button" className="kart-pending-filter" aria-pressed={pendingOnly}
                onClick={() => { setPendingOnly(active => !active); setTrackPage(0); }}>
                {lang === 'fr' ? 'Objectifs à réussir' : 'Unfinished objectives'}
              </button>
              <div className="kart-series" role="group" aria-label={lang === 'fr' ? 'Familles de circuits' : 'Track series'}>
                {seriesGoals.map(({ id, completed, total }) => <button type="button" key={id} data-series={id}
                  aria-pressed={id === activeSeries} onClick={() => {
                    setSeries(activeSeries === id ? '' : id);
                    setTrackPage(0);
                  }}>
                  <strong>{seriesTitles[id][lang === 'fr' ? 0 : 1]}</strong>
                  <span>{completed.size} / {total} · {progressLabel(progressRatio(completed.size, total), lang)}</span>
                  <progress value={completed.size} max={total} aria-label={seriesTitles[id][lang === 'fr' ? 0 : 1]} />
                </button>)}
              </div>
              {(timeTrial || rally) && goals.remaining.size > 0 && <div className="kart-goal-race">
                <span>{lang === 'fr' ? 'Seule la course à quatre valide ces objectifs.' : 'Only four-kart races count towards these objectives.'}</span>
                <button type="button" onClick={() => setEventType('race')}>{lang === 'fr' ? 'Passer en course' : 'Switch to race'}</button>
              </div>}
            </div>
            <div className="kart-catalog-filters">
              <input type="search" value={trackQuery} onChange={event => { setTrackQuery(event.target.value); setTrackPage(0); }} placeholder={lang === 'fr' ? 'Circuit, quartier ou relais…' : 'Track, district or relay…'} aria-label={lang === 'fr' ? 'Rechercher un circuit' : 'Search tracks'} />
              <select value={trackUniverse} onChange={event => { setTrackUniverse(event.target.value); setTrackPage(0); }} aria-label={lang === 'fr' ? 'Univers des circuits' : 'Track universe'}>
                <option value="">{lang === 'fr' ? 'Tous les univers' : 'All universes'}</option>
                {trackUniverses.map(universe => <option key={universe}>{universe}</option>)}
              </select>
              {pilotSpec && <button type="button" onClick={() => { setSeries(''); setTrackUniverse(pilotSpec.universe); setTrackQuery(''); setTrackPage(0); }}>{lang === 'fr' ? 'Univers du pilote' : 'Driver’s universe'}</button>}
            </div>
            <div className="race-preflight-tracks">
              {visibleTracks.map(trackOption => (
                <button key={trackOption.id} type="button" data-track-id={trackOption.id} className={`race-track-option ${trackOption.id === trackId ? 'active' : ''}`} aria-pressed={trackOption.id === trackId} onClick={() => selectTrack(trackOption.id)} title={trackOption.description?.[lang] || trackOption.description?.fr}>
                  <KartCourseMap track={trackOption} rally={rally} passages={trackOption.id === track?.id && passages} />
                  <strong>{trackOption.name[lang] || trackOption.name.fr}</strong>
                  <span>{trackOption.universe || 'Nexus de Convergence'}</span>
                  {trackOption.cityCircuit && <span>{trackOption.cityCircuit.district[lang]}</span>}
                  <small>{lang === 'fr' ? 'Difficulté' : 'Difficulty'} {trackOption.difficulty} · {trackOption.laps} {lang === 'fr' ? 'tours' : 'laps'}</small>
                  {rally ? <small>{lang === 'fr' ? '2 fourches · 4 voies' : '2 forks · 4 branches'}</small>
                    : <TrackObjective objective={trackOption.objective} complete={goals.completed.has(trackOption.id)} lang={lang} />}
                  {trackOption.fidelityStatus && <small className="kart-track-status">{trackOption.fidelityStatus === 'prototype-unverified'
                    ? (lang === 'fr' ? 'Prototype · décors à détailler' : 'Prototype · scenery in progress')
                    : trackOption.fidelityStatus === 'original-unverified'
                      ? (lang === 'fr' ? 'Monde original · fidélité à valider' : 'Original world · fidelity under review')
                      : (lang === 'fr' ? 'Adaptation · fidélité à valider' : 'Adaptation · fidelity under review')}</small>}
                </button>
              ))}
            </div>
            {!visibleTracks.length ? <div className="kart-track-empty">
              <p role="status">{!trackList.length
                ? (lang === 'fr' ? 'Aucun circuit disponible. Vérifie les univers en réserve.' : 'No tracks available. Check reserved universes.')
                : pendingOnly && goals.total > 0 && !goals.remaining.size
                  ? (lang === 'fr' ? 'Tous les objectifs de course sont réussis !' : 'All race objectives completed!')
                  : (lang === 'fr' ? 'Aucun circuit ne correspond aux filtres.' : 'No tracks match these filters.')}</p>
              {trackList.length > 0 && <button type="button" onClick={() => {
                setSeries(''); setTrackUniverse(''); setTrackQuery(''); setPendingOnly(false); setTrackPage(0);
              }}>{lang === 'fr' ? 'Voir tous les circuits' : 'Show all tracks'}</button>}
            </div> : <div className="kart-catalog-pagination" aria-label={lang === 'fr' ? 'Pages des circuits' : 'Track pages'}>
              <button type="button" disabled={currentPage === 0} onClick={() => setTrackPage(currentPage - 1)}>{lang === 'fr' ? 'Précédents' : 'Previous'}</button>
              <span>{currentPage + 1} / {trackPages} · {filteredTracks.length}</span>
              <button type="button" disabled={currentPage >= trackPages - 1} onClick={() => setTrackPage(currentPage + 1)}>{lang === 'fr' ? 'Suivants' : 'Next'}</button>
            </div>}
          </section>
        </div>

        <GlassBrief run={glass} lang={lang}/>
        {passages && <div className="kart-identity-brief kart-precision" data-kart-precision>
          <strong>{lang === 'fr' ? 'Brevet de précision' : 'Precision badge'} · {career.precision[track.id] ?? '—'}/100</strong>
          <span>{lang === 'fr' ? 'Vise le centre des deux marques jaunes dans le même tour.' : 'Hit both yellow marks dead centre in the same lap.'}</span>
          <span>{[passages.bridge, passages.tunnel].sort((a,b) => a.index - b.index).map(site =>
            site.name[lang === 'fr' ? 0 : 1]).join(' → ')}</span>
          {canLaunch&&<KartSchoolDoor key={track.id} track={track} spec={displayedKartSpec} lang={lang}
            suspended={sessionPaused||raceMenuOpen} camera={renderMode==='2d'?'2d':cameraMode} quality={quality}/>}
          {canLaunch&&track.universe&&<BalconyTicket key={'balcons-'+track.id} world={track.universe} track={track}
            spec={displayedKartSpec} lang={lang} paused={sessionPaused||raceMenuOpen} onCue={key=>sound.playSfx(key)}
            camera={renderMode==='2d'?'2d':cameraMode} quality={quality}/>}
        </div>}
        {track?.cityCircuit && <div className="kart-identity-brief kart-district-brief" role="status">
          <strong>{track.description[lang]}</strong>
          <span>{track.environment.landmarks.filter(p => !p.decorative)
            .map(p => lang === 'fr' ? p.label : p.labelEn).join(' · ')}</span>
          {rally && <span>{localRule}</span>}
        </div>}
        {timeTrial && track && <KartTrialRecords key={track.id} trial={trialRecord} track={track} formatTime={formatRaceTime} lang={lang} editable />}
        {!timeTrial && !rally && track && <KartScout key={track.id + JSON.stringify(garageUpgrades)} id={track.id}
          upgrades={garageUpgrades} plan={linePlan} onPlan={setScout} lang={lang} />}
        <div className="race-preflight-launch">
          <div>
            <span>{lang === 'fr' ? 'Pilote' : 'Pilot'}: <strong>{pilotSpec?.name || '--'}</strong></span>
            <span>{lang === 'fr' ? 'Kart' : 'Kart'}: <strong>{selectedKartName}</strong></span>
            <span>{lang === 'fr' ? 'Circuit' : 'Track'}: <strong>{track ? (track.name[lang] || track.name.fr) : '--'}</strong></span>
          </div>
          {steeringToggle}
          <label className="race-assist-toggle" title={lang === 'fr' ? 'Maintient l’accélération jusqu’au freinage.' : 'Keeps accelerating until you brake.'}>
            <input type="checkbox" checked={autoAccelerate} onChange={event => setAutoAccelerate(event.target.checked)} />
            <span>{lang === 'fr' ? 'ACCELERATION ASSISTEE' : 'ASSISTED ACCELERATION'}</span>
          </label>
          <button type="button" className="btn-retro" disabled={!canLaunch} onClick={startRace} title={lang === 'fr' ? 'Demarre apres avoir choisi pilote et circuit.' : 'Start after choosing a pilot and track.'}>
            {lang === 'fr' ? 'VALIDER LA GRILLE' : 'CONFIRM GRID'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`race-mode-shell race-world-view ${renderMode === '3d' ? 'race-world-3d' : 'race-world-2d'} ${activeHudTheme ? 'game-hud-themed-interface' : ''}`}>
      <GameHudThemeLayer theme={activeHudTheme} mode="kart" />
      {raceSystemPanel}
      <div ref={worldHudRef} className="race-world-hud" inert={Boolean(summary || runtimeError)}>
        <div><strong data-passage={Boolean(snapshot.passage)}>{snapshot.passage || track.name[lang] || track.name.fr}</strong>{snapshot.glassHint?<b className="gl-hint" data-glass-lanes>{snapshot.glassHint}</b>:<small>{pilotSpec?.name} · {selectedKartName} · {pilotName}</small>}</div>
        <button type="button" className="btn-retro" onClick={() => setRaceMenuOpen(true)} aria-haspopup="dialog">{lang === 'fr' ? 'GARAGE / COMMANDES' : 'GARAGE / CONTROLS'}</button>
        {!dedicatedSession && onPauseRequest && <button type="button" className="btn-retro" onClick={onPauseRequest}>PAUSE</button>}
        <div className="race-telemetry" role="region" aria-label={lang === 'fr' ? 'Telemetrie de course' : 'Race telemetry'}>
          <div className="race-stat-grid">
            {rally ? <div><span>{lang === 'fr' ? 'Voies' : 'Branches'}</span><strong>{snapshot.rally?.count || 0}/4</strong></div>
              : timeTrial ? <div className="kart-trial-gap">
              <span>{lang === 'fr' ? 'Écart' : 'Gap'} · s</span>
              <strong data-behind={liveDelta > 0.005}>{splitString(liveDelta)}</strong>
            </div> : <div><span>Position</span><strong>{snapshot.rank}/4</strong></div>}
            <div><span>{lang === 'fr' ? 'Tour' : 'Lap'}</span><strong>{snapshot.lap}/{track.laps}</strong></div>
            <div><span>{lang === 'fr' ? 'Vitesse' : 'Speed'}</span><strong>{snapshot.speed}</strong></div>
            <div><span>{lang === 'fr' ? 'Temps' : 'Time'}</span><strong>{formatRaceTime(timeTrial ? snapshot.trial?.time : snapshot.time)}</strong></div>
          </div>
          <div className="kart-lap-bar">
            {!timeTrial && !rally && <RaceGoal objective={track.objective} snapshot={snapshot} lang={lang} />}
            {rally && <span>{rallyFork == null ? rallyName : 'F' + (rallyFork + 1) + ' · ' + rallyTerrain}</span>}
            <div className="kart-lap-track" aria-hidden="true"><i style={{ width: `${snapshot.progress || 0}%` }} /></div>
            <b>{snapshot.progress || 0}%</b>
            {linePlan && <span className="kart-scout-direction">{scoutLabel}</span>}
            {!linePlan && snapshot.routeLink && <span className="kart-link-target" data-link={snapshot.routeLink}>{targetLabel}</span>}
            {!snapshot.routeLink && timeTrial && <span>{liveDelta == null || Math.abs(liveDelta) < 0.005
              ? (lang === 'fr' ? 'Fantôme' : 'Ghost')
              : liveDelta < 0 ? (lang === 'fr' ? 'En avance' : 'Ahead') : (lang === 'fr' ? 'En retard' : 'Behind')}</span>}
            {!snapshot.routeLink && !timeTrial && !linePlan && snapshot.rival && <span title={snapshot.rival.name}>
              P{snapshot.rival.rank} · {snapshot.rival.metres} m {snapshot.rank === 1
                ? (lang === 'fr' ? 'derrière' : 'behind') : (lang === 'fr' ? 'devant' : 'ahead')}
            </span>}
          </div>
          <div className="race-objective-card">
            <span>{lang === 'fr' ? 'Objectif A.R.C.A.' : 'A.R.C.A. objective'}</span>
            <strong>{snapshot.objective || (track.objective?.type || 'podium')}</strong>
            <small className={snapshot.trackFactor > 0.34 ? 'race-anchor-ok' : 'race-anchor-alert'}>
              {lang === 'fr' ? 'Ancrage piste' : 'Track lock'}: {Math.round(snapshot.trackFactor * 100)}%
            </small>
          </div>
        </div>
      </div>

      <div className="race-mode-grid">
        <div className="race-canvas-panel">
          {renderMode === '3d' && <canvas key={raceNonce} ref={worldCanvasRef} width="960" height="540" className="race-webgl-canvas" aria-hidden="true" />}
          <canvas
            ref={canvasRef}
            width="960"
            height="540"
            className="race-mode-canvas"
            tabIndex={summary || runtimeError ? -1 : 0}
            aria-label={lang === 'fr' ? 'Circuit kart jouable A.R.C.A.' : 'Playable A.R.C.A. kart circuit'}
            data-race-state={snapshot.raceState}
            data-speed={snapshot.speed}
            data-lap={snapshot.lap}
            data-track-factor={snapshot.trackFactor.toFixed(2)}
            data-render-mode={renderMode}
            data-event={eventType}
            data-pilot-id={pilotSpec?.heroId}
          />
          <p className="gameplay-live-status" role="status" aria-live="polite">
            {rally ? `${rallyName}. ${snapshot.objective || ''}. ${rallyFork != null ? rallyTerrain + '. ' + rallyDirections(track, rallyFork, lang) : ''}` : timeTrial
              ? `${trialName}. ${lang === 'fr' ? 'Tour' : 'Lap'} ${snapshot.lap}/${track.laps}. ${splitString(split?.delta)}`
              : lang === 'fr'
              ? `Course ${snapshot.raceState}. Position ${snapshot.rank} sur 4. Tour ${snapshot.lap} sur ${track.laps}.`
              : `Race ${snapshot.raceState}. Position ${snapshot.rank} of 4. Lap ${snapshot.lap} of ${track.laps}.`}
            {snapshot.routeLeft && ' ' + routeLabel}
            {linePlan && ' ' + scoutLabel}
            {snapshot.routeLink && ' ' + targetLabel}
            {snapshot.objectiveFocus && ' · ' + snapshot.objectiveFocus}
            {snapshot.draftReady && (lang === 'fr' ? ' · Relance avec ACC' : ' · Tap ACC for a burst')}
          </p>
          {snapshot.missingDrivers > 0 && <p className="kart-visual-status" role="status">{lang === 'fr' ? 'Une image de pilote n’a pas pu être chargée.' : 'A driver image could not be loaded.'}</p>}
          {runtimeError && !summary && <div className="race-result-banner" role="alert" data-race-runtime-error>
            <strong>{lang === 'fr' ? 'COURSE INTERROMPUE' : 'RACE INTERRUPTED'}</strong>
            <span>{lang === 'fr' ? 'Le rendu s’est arrêté. Recommence ou choisis la vue 2D depuis la grille. Aucun nouveau résultat n’a été attribué.' : 'Rendering stopped. Restart or choose the 2D view on the grid. No new result has been awarded.'}</span>
            <button type="button" autoFocus className="btn-retro" onClick={resetRace}>{lang === 'fr' ? 'RECOMMENCER LA COURSE' : 'RESTART RACE'}</button>
            <button type="button" className="btn-retro" onClick={returnToGrid}>{lang === 'fr' ? 'RETOUR À LA GRILLE' : 'BACK TO GRID'}</button>
          </div>}
          {summary && (
            <div className="race-result-banner" role="region" aria-label={lang === 'fr' ? 'Bilan de course' : 'Race results'}>
              {summary.glassReceipt && <span>◆ Kart · {glassAward(summary.glassReceipt,lang)}</span>}
              {summary.rally ? <>
                <strong>{summary.rally.count === 4
                  ? (lang === 'fr' ? 'FAILLE STABILISÉE' : 'RIFT STABILISED')
                  : (lang === 'fr' ? 'FAILLE INCOMPLÈTE' : 'RIFT INCOMPLETE')} · {summary.rally.count}/4</strong>
                <span>{formatRaceTime(summary.time)} · {lang === 'fr' ? 'Passages manqués' : 'Missed gates'} · {summary.rally.missed}</span>
                <RallyBranches track={track} seen={summary.rally.seen} lang={lang} />
              </> : summary.trial ? <TrialResult summary={summary} lang={lang} storageStatus={trialRecord.status} /> : <>
              <strong>{lang === 'fr' ? 'COURSE STABILISEE' : 'RACE STABILIZED'} // {summary.grade}</strong>
              <span>
                {lang === 'fr'
                  ? `Position ${summary.rank}/4 - Temps ${formatRaceTime(summary.time)} - Objectif ${summary.objectiveComplete ? 'OK' : 'rate'}`
                  : `Position ${summary.rank}/4 - Time ${formatRaceTime(summary.time)} - Objective ${summary.objectiveComplete ? 'OK' : 'failed'}`}
              </span>
              <span>
                +{summary.rewards?.garageParts || 0} parts / +{summary.rewards?.fragments || 0} fragments / +{summary.rewards?.xp || 0} XP
              </span>
              {summary.lapTimes?.length > 0 && <span>
                {lang === 'fr' ? 'Meilleur tour' : 'Best lap'} {formatRaceTime(Math.min(...summary.lapTimes))}
                {' · '}Turbo ×{summary.routeTotals.boost}
                {' · '}{lang === 'fr' ? 'Bouclier' : 'Shield'} ×{summary.routeTotals.shield}
              </span>}
              {summary.precision != null && <span className="kart-precision-result">
                {lang === 'fr' ? 'Brevet de précision' : 'Precision badge'} · {summary.precision}/100
                {summary.precision > 0 && ' · ' + (lang === 'fr' ? 'Tour ' : 'Lap ') + summary.precisionLap}
              </span>}
              {summary.draftBursts > 0 && <span>{lang === 'fr' ? 'Relances par aspiration' : 'Slipstream bursts'} ×{summary.draftBursts}</span>}
              </>}
              {summary.routeLinks && <div className="kart-link-result">
                <strong>{lang === 'fr' ? 'Enchaînements' : 'Linked pairs'} · {summary.routeLinks.boost + summary.routeLinks.shield}/{summary.laps}</strong>
                <span data-link="boost">Turbo + ×{summary.routeLinks.boost}</span>
                <span data-link="shield">{lang === 'fr' ? 'Bouclier' : 'Shield'} + ×{summary.routeLinks.shield}</span>
              </div>}
              <button type="button" autoFocus className="btn-retro" onClick={resetRace}>
                {lang === 'fr' ? 'RELANCER' : 'RESTART'}
              </button>
              <button type="button" className="btn-retro" onClick={returnToGrid}>
                {lang === 'fr' ? 'CHANGER DE CIRCUIT' : 'CHANGE TRACK'}
              </button>
            </div>
          )}
        </div>

        <aside className="race-side-panel" inert={Boolean(summary || runtimeError)}>
          <div className="race-hud-dock">
            {rally ? <div className="race-cache-card kart-rally-card">
              <span>{lang === 'fr' ? 'Voies' : 'Branches'} · {snapshot.rally?.count || 0}/4</span>
              <RallyBranches track={track} seen={snapshot.rally?.seen} active={rallyFork} lang={lang} />
            </div> : timeTrial ? <div className="race-cache-card kart-trial-clock">
              <span>{lang === 'fr' ? 'Fantôme' : 'Ghost'}</span>
              <strong>{lapBest == null ? (lang === 'fr' ? '1er tour' : 'First lap') : formatRaceTime(lapBest)}</strong>
              <div aria-hidden="true">{Array.from({ length: track.checkpoints.length }, (_, i) => (
                <i key={i} data-passed={i < (snapshot.trial?.gatesPassed || 0)} />
              ))}</div>
              <small>{split
                ? `${splitLabel} ${split.delta == null ? formatRaceTime(split.time) : splitString(split.delta) + ' s'}`
                : (lang === 'fr' ? 'Repère 1' : 'Checkpoint 1')}</small>
              {split?.sectorDelta != null && <small data-behind={split.sectorDelta > 0.005}>
                S{split.gate} {splitString(split.sectorDelta)} s
              </small>}
            </div> : <div className="race-cache-card kart-pocket" data-ready={Boolean(snapshot.item)}>
              <button
                type="button"
                className="btn-retro"
                onClick={triggerItem}
                aria-label={snapshot.item ? `${lang === 'fr' ? 'Utiliser' : 'Use'} ${snapshot.itemName}` : lang === 'fr' ? 'Cache vide' : 'Empty cache'}
                disabled={!snapshot.item || snapshot.raceState !== 'running'}
              >
                {snapshot.item && <i aria-hidden="true" style={cardStyle(RACE_ASSETS.kartItems,snapshot.item)} />}
                {snapshot.item && <b>{snapshot.itemName}</b>}
                {snapshot.item ? (lang === 'fr' ? 'UTILISER' : 'USE') : (lang === 'fr' ? 'CACHE VIDE' : 'EMPTY CACHE')}
              </button>
            </div>}
            <div ref={touchControlsRef} className="race-touch-controls">
              <button type="button" className="btn-retro" data-burst={snapshot.draftReady || undefined} onClick={tapAccelerator} {...touchControlProps('up')}>ACC{snapshot.draftReady ? ' +' : snapshot.launchCue === 'press' ? ' !' : snapshot.launchCue === 'held' ? ' ✓' : snapshot.launchCue === 'release'?' ↑':''}</button>
              <button type="button" className="btn-retro" data-scout={linePlan && snapshot.scoutDirection < 0 || undefined} data-rally={rallyFork == null ? undefined : jumpSide === -1 ? 'jump' : 'grip'} data-route-choice={snapshot.routeLeft} data-link={snapshot.routeLeft && snapshot.routeLink === snapshot.routeLeft ? snapshot.routeLink : undefined} onClick={event => { if (event.detail === 0) pulseVirtualKey('left'); }} {...touchControlProps('left')}>{lang === 'fr' ? 'GAUCHE' : 'LEFT'}</button>
              <button type="button" className="btn-retro" data-scout={linePlan && snapshot.scoutDirection > 0 || undefined} data-rally={rallyFork == null ? undefined : jumpSide === 1 ? 'jump' : 'grip'} data-route-choice={routeRight} data-link={routeRight && snapshot.routeLink === routeRight ? snapshot.routeLink : undefined} onClick={event => { if (event.detail === 0) pulseVirtualKey('right'); }} {...touchControlProps('right')}>{lang === 'fr' ? 'DROITE' : 'RIGHT'}</button>
              <button type="button" className="btn-retro" onClick={event => { if (event.detail === 0) pulseVirtualKey('space'); }} {...touchControlProps('space')}>DRIFT{snapshot.driftTier > 0 && <small> {snapshot.driftTier}/3</small>}</button>
              <button type="button" className="btn-retro" onClick={event => { if (event.detail === 0) pulseVirtualKey('down'); }} {...touchControlProps('down')}>{lang === 'fr' ? 'FREIN' : 'BRAKE'}</button>
              <button type="button" className="btn-retro" onClick={recoverPlayer}>{lang === 'fr' ? 'REANCRER' : 'RECOVER'}</button>
              {summary && <button type="button" className="btn-retro" onClick={resetRace}>{lang === 'fr' ? 'RELANCER' : 'RESTART'}</button>}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

