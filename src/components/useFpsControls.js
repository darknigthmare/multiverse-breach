import { useSyncExternalStore } from 'react';
import { activeDisplayPreferences,DISPLAY_PREFERENCES_EVENT } from '../game/displayPreferences.js';

const current=()=>activeDisplayPreferences().fpsControls;
const server=()=>'buttons';
function subscribe(callback){
  window.addEventListener(DISPLAY_PREFERENCES_EVENT,callback);
  window.addEventListener('storage',callback);
  return ()=>{
    window.removeEventListener(DISPLAY_PREFERENCES_EVENT,callback);
    window.removeEventListener('storage',callback);
  };
}

export function useFpsControls(){
  return useSyncExternalStore(subscribe,current,server);
}
