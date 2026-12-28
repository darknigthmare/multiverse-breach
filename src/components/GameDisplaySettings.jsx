import React, { useEffect, useState } from 'react';
import {
  DEFAULT_DISPLAY_PREFERENCES, DISPLAY_PREFERENCES_KEY, DISPLAY_PREFERENCES_EVENT,
  applyDisplayPreferences, normalizeDisplayPreferences, readDisplayPreferences, saveDisplayPreferences
} from '../game/displayPreferences.js';
import { RELIEF, REFLECTION, AIR, BLOOM } from '../game/sceneOptics.js';
import { ExtinctionControlPicker } from './ExtinctionControls.jsx';
import './game-system.css';

export function GameDisplayPreferencesSync() {
  useEffect(() => {
    const sync = event => {
      if (event?.type === 'storage' && event.key !== DISPLAY_PREFERENCES_KEY && event.key !== null) return;
      applyDisplayPreferences(event?.detail || readDisplayPreferences());
    };
    sync();
    window.addEventListener('storage', sync);
    window.addEventListener(DISPLAY_PREFERENCES_EVENT, sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener(DISPLAY_PREFERENCES_EVENT, sync);
    };
  }, []);
  return null;
}

export default function GameDisplaySettings({ lang = 'fr' }) {
  const fr = lang === 'fr';
  const [preferences, setPreferences] = useState(readDisplayPreferences);
  const [fullscreen, setFullscreen] = useState(() => typeof document !== 'undefined' && Boolean(document.fullscreenElement));
  const [notice, setNotice] = useState('');
  const supportsFullscreen = typeof document !== 'undefined' && typeof document.documentElement.requestFullscreen === 'function' && document.fullscreenEnabled !== false;

  useEffect(() => {
    const syncFullscreen = () => setFullscreen(Boolean(document.fullscreenElement));
    const syncPreferences = event => {
      if (event.type === 'storage' && event.key !== DISPLAY_PREFERENCES_KEY && event.key !== null) return;
      setPreferences(normalizeDisplayPreferences(event.detail || readDisplayPreferences()));
    };
    document.addEventListener('fullscreenchange', syncFullscreen);
    window.addEventListener(DISPLAY_PREFERENCES_EVENT, syncPreferences);
    window.addEventListener('storage', syncPreferences);
    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreen);
      window.removeEventListener(DISPLAY_PREFERENCES_EVENT, syncPreferences);
      window.removeEventListener('storage', syncPreferences);
    };
  }, []);

  const change = patch => {
    const next = applyDisplayPreferences({ ...preferences, ...patch });
    setPreferences(next);
    const saved = saveDisplayPreferences(next);
    setNotice(saved.ok ? '' : (fr ? 'Réglages appliqués pour cette session. Leur enregistrement est indisponible.' : 'Settings applied for this session. They could not be saved.'));
    window.dispatchEvent(new CustomEvent(DISPLAY_PREFERENCES_EVENT, { detail: next }));
  };
  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
      setNotice('');
    } catch {
      setNotice(fr ? 'Le navigateur ne permet pas le plein écran ici. Le jeu utilise toujours toute la surface disponible.' : 'Fullscreen is unavailable here. The game still fills the available viewport.');
    }
  };

  return <section className="game-display-settings" aria-label={fr ? 'Affichage et accessibilité' : 'Display and accessibility'}>
    <div className="game-setting-heading"><h3>{fr ? 'Affichage et interface' : 'Display and interface'}</h3>
      <button type="button" className="btn-retro" disabled={!supportsFullscreen && !fullscreen} onClick={toggleFullscreen}>
        {fullscreen ? (fr ? 'Quitter le plein écran' : 'Exit fullscreen') : (fr ? 'Plein écran' : 'Fullscreen')}
      </button>
    </div>
    {!supportsFullscreen && <p className="game-setting-note">{fr ? 'Le plein écran système est indisponible dans ce navigateur.' : 'System fullscreen is unavailable in this browser.'}</p>}
    <fieldset className="game-lighting">
      <legend>{fr ? 'Qualité graphique' : 'Graphics quality'}</legend>
      <label className="game-toggle-setting">
        <input type="checkbox" data-enhanced checked={preferences.enhanced} onChange={event=>change({enhanced:event.target.checked})}/>
        <span>{fr ? 'Éclairage avancé' : 'Advanced lighting'}</span>
      </label>
      <label className="game-toggle-setting">
        <input type="checkbox" data-graphics-weather checked={preferences.weather}
          onChange={event=>change({weather:event.target.checked})}/>
        <span>{fr?'Météo':'Weather'}</span>
      </label>
      <label className="game-toggle-setting">
        <input type="checkbox" data-graphics-quarters checked={preferences.circuitQuarters}
          onChange={event=>change({circuitQuarters:event.target.checked})}/>
        <span>{fr?'Quartiers en bord de piste · prochaine course':'Trackside districts · next race'}</span>
      </label>
      <label className="game-toggle-setting">
        <input type="checkbox" data-graphics-fps-quarters checked={preferences.fpsQuarters}
          onChange={event=>change({fpsQuarters:event.target.checked})}/>
        <span>{fr?'Quartiers autour des arènes FPS':'Districts around FPS arenas'}</span>
      </label>
      <label className="game-toggle-setting">
        <input type="checkbox" data-graphics-coachwork checked={preferences.kartCoachwork}
          onChange={event=>change({kartCoachwork:event.target.checked})}/>
        <span>{fr?'Carrosseries et feux des 81 pilotes originaux · prochaine course':'Bodywork and lights for 81 original racers · next race'}</span>
      </label>
      <label className="game-toggle-setting">
        <input type="checkbox" data-graphics-rivals checked={preferences.kartRivals}
          onChange={event=>change({kartRivals:event.target.checked})}/>
        <span>{fr?'Combinaisons de course des rivaux · en mode Vestiaire actuel':'Racing suits for rivals · in Current wardrobe mode'}</span>
      </label>
      <label className="game-toggle-setting">
        <input type="checkbox" data-graphics-gauntlets checked={preferences.gauntletVolume}
          onChange={event=>change({gauntletVolume:event.target.checked})}/>
        <span>{fr?'Gantelets en volume · 81 Passeurs en FPS':'3D gauntlets · 81 first-person Ferrymen'}</span>
      </label>
      <p className="game-setting-note">{fr
        ? 'Le profil auto ajuste la résolution 3D selon la fluidité. Les commandes et le HUD gardent leur taille.'
        : 'Auto adjusts 3D resolution to the frame rate. Controls and HUD keep their size.'}</p>
      {preferences.enhanced && <>
      <div className="game-graphics-profiles">
        <label>{fr?'Profil 3D':'3D profile'}
          <select data-graphics-profile value={preferences.quality} onChange={event=>change({quality:event.target.value})}>
            <option value="auto">{fr?'Automatique':'Auto'}</option>
            <option value="quality">{fr?'Qualité':'Quality'}</option>
            <option value="balanced">{fr?'Équilibré':'Balanced'}</option>
            <option value="performance">Performance</option>
          </select>
        </label>
        <label>{fr?'Heure du ciel':'Time of day'}
          <select data-graphics-sky value={preferences.sky} onChange={event=>change({sky:event.target.value})}>
            <option value="cycle">{fr?'Cycle jour et nuit':'Day and night'}</option>
            <option value="dawn">{fr?'Aube':'Dawn'}</option>
            <option value="day">{fr?'Jour':'Day'}</option>
            <option value="dusk">{fr?'Crépuscule':'Dusk'}</option>
            <option value="night">{fr?'Nuit':'Night'}</option>
          </select>
        </label>
      </div>
      <div>
        {[[RELIEF,'Relief et ombres douces','Relief and soft shadows'],
          [REFLECTION,'Reflets et eau','Reflections and water'],
          [AIR,'Brume et rayons','Fog and light shafts'],
          [BLOOM,'Halos lumineux','Bloom']].map(([bit,label,en])=>
          <label className="game-toggle-setting" key={bit}>
            <input type="checkbox" data-effect={bit} checked={Boolean(preferences.effects & bit)}
              onChange={()=>{
                const next=preferences.effects ^ bit;
                change(next ? {effects:next} : {enhanced:false});
              }}/>
            <span>{fr ? label : en}</span>
          </label>)}
        <label className="game-toggle-setting">
          <input type="checkbox" data-graphics-suits checked={preferences.suitMaterials} disabled={!(preferences.effects & RELIEF)}
            onChange={event=>change({suitMaterials:event.target.checked})}/>
          <span>{fr?'Matières des Passeurs':'Ferryman materials'}</span>
        </label>
        <label className="game-toggle-setting">
          <input type="checkbox" data-graphics-edges checked={preferences.edgeSmoothing}
            onChange={event=>change({edgeSmoothing:event.target.checked})}/>
          <span>{fr?'Anticrénelage 3D':'3D edge smoothing'}</span>
        </label>
      </div>
      <p className="game-setting-note">{fr?'Avec « Relief et ombres douces », les 81 Passeurs originaux reçoivent la lumière du ciel choisi. Le cycle conserve une lumière de jour sur les tenues.':'With Relief and soft shadows, the 81 original Ferrymen use the selected sky light. Outfits use daylight during the cycle.'}</p>
      <p className="game-setting-note">{fr?'Le ciel concerne le kart et les deux rendus FPS. En kart 2D, active « Brume et rayons ». La météo visuelle s’applique aussi à la Cité, qui garde son horloge.':'Sky settings apply to kart races and both FPS renderers. For 2D races, enable Fog and light shafts. Weather effects also apply to the City, which keeps its own clock.'}</p>
      </>}
    </fieldset>
    <label className="game-range-setting"><span>{fr ? 'Taille du texte' : 'Text size'}</span>
      <input type="range" min="1" max="1.5" step="0.05" value={preferences.textScale} onChange={event => change({ textScale: event.target.value })} />
      <output>{Math.round(preferences.textScale * 100)} %</output>
    </label>
    <ExtinctionControlPicker lang={lang} mode={preferences.fpsControls} onChange={fpsControls => change({ fpsControls })} />
    <label className="game-range-setting"><span>{fr ? 'Taille du HUD' : 'HUD size'}</span>
      <input type="range" min="0.9" max="1.4" step="0.05" value={preferences.hudScale} onChange={event => change({ hudScale: event.target.value })} />
      <output>{Math.round(preferences.hudScale * 100)} %</output>
    </label>
    <label className="game-range-setting"><span>{fr ? 'Marge du HUD' : 'HUD margin'}</span>
      <input type="range" min="0" max="32" step="2" value={preferences.safeArea} onChange={event => change({ safeArea: event.target.value })} />
      <output>{preferences.safeArea} px</output>
    </label>
    <label className="game-toggle-setting"><input type="checkbox" checked={preferences.contrast === 'high'} onChange={event => change({ contrast: event.target.checked ? 'high' : 'standard' })} />
      <span>{fr ? 'Contraste renforcé des interfaces' : 'High contrast interface'}</span>
    </label>
    <label className="game-toggle-setting"><input type="checkbox" checked={preferences.motion === 'reduced'} onChange={event => change({ motion: event.target.checked ? 'reduced' : 'system' })} />
      <span>{fr ? 'Réduire les animations d’interface' : 'Reduce interface motion'}</span>
    </label>
    <p className="game-setting-note">{fr ? 'Les préférences du système pour les animations réduites restent respectées. Ces réglages ne modifient pas la progression.' : 'System reduced-motion preferences remain respected. These settings do not change progression.'}</p>
    <button type="button" className="btn-retro" onClick={() => change(DEFAULT_DISPLAY_PREFERENCES)}>{fr ? 'Réglages d’affichage par défaut' : 'Default display settings'}</button>
    <p className="game-setting-notice" role="status">{notice}</p>
  </section>;
}
