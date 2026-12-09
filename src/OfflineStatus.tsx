import {useEffect,useState} from 'react';
import {inspectOfflineAssets} from './offline';
export function OfflineStatus({updated,online,installed}:{updated:string;online:boolean;installed:boolean}){
  const entry=document.querySelector<HTMLScriptElement>('script[type="module"][src]')?.src??'';
  const [state,setState]=useState<'checking'|'ready'|'missing'|'unavailable'>('checking');
  const [controlled,setControlled]=useState(false);const [checked,setChecked]=useState('');const [message,setMessage]=useState('');
  const [tested,setTested]=useState(()=>{try{return localStorage.getItem('baja-offline-tested')===entry&&!!entry;}catch{return false;}});
  async function check(){
    setState('checking');
    try{
      if(!('caches' in window)||!('serviceWorker' in navigator)){setState('unavailable');return;}
      const styles=Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"][href]')).map(l=>l.href).filter(url=>new URL(url).origin===location.origin);
      const ready=await inspectOfflineAssets(url=>caches.match(url,{ignoreSearch:true}),new URL('index.html',new URL(import.meta.env.BASE_URL,location.origin)).href,entry,styles);
      setControlled(!!navigator.serviceWorker.controller);setState(ready?'ready':'missing');setChecked(new Date().toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'}));
    }catch{setState('unavailable');}
  }
  useEffect(()=>{void check();const refresh=()=>{void check();};navigator.serviceWorker?.addEventListener('controllerchange',refresh);return()=>navigator.serviceWorker?.removeEventListener('controllerchange',refresh);},[installed,online]);
  const label = state === 'checking'
    ? 'Comprobando copia offline…'
    : state === 'ready'
      ? (controlled ? 'Offline listo' : 'Archivos guardados · recarga para activar offline')
      : state === 'missing'
        ? 'Offline pendiente para esta versión'
        : 'Sin comprobación offline';
  const [open, setOpen] = useState(!online);
  useEffect(() => { if (!online) setOpen(true); }, [online]);
  const dotClass = !online ? 'offline-dot warn' : state === 'ready' && controlled ? 'offline-dot ok' : 'offline-dot';
  return (
    <details
      className="offline-status"
      open={open}
      onToggle={e => setOpen(e.currentTarget.open)}
      aria-label="Estado offline"
    >
      <summary>
        <span className={dotClass} aria-hidden="true" />
        <span className="offline-summary-text">
          <strong>{online ? 'Con conexión' : 'Sin conexión'} · {label}</strong>
          <small>Datos {updated}{checked ? ` · comprobado ${checked}` : ''}</small>
        </span>
      </summary>
      <div className="offline-body">
        <p>Con el paquete guardado funcionan: itinerario, reservas, presupuesto, checklist, Mis avisos y generación de calendario. Fotos locales incluidas en el paquete; no se verifica aquí cada fotografía. Los datos del viaje van dentro de la versión guardada.</p>
        <p><strong>Necesitan internet:</strong> mapa base, Google Maps, reseñas, menús externos y enlaces de operadores. La caché puede borrarse por Safari o por limpiar almacenamiento; guardar no garantiza disponibilidad permanente.</p>
        <ol>
          <li>Con conexión, pulsa “Actualizar información” si aparece. Luego comprueba los archivos y recarga una vez si todavía no hay control offline.</li>
          <li>Activa modo avión y apaga Wi‑Fi. Recarga el sitio y abre Itinerario, Reservas y Presupuesto.</li>
          <li>Si funcionan, vuelve aquí y marca tu prueba. Después recupera la conexión. Si falla, no dependas de esta copia y guarda la información esencial por otro medio.</li>
        </ol>
        <div className="quick-actions">
          <button type="button" className="place-link" disabled={state === 'checking'} onClick={() => void check()}>Comprobar archivos</button>
          <label className="calendar-option">
            <input
              type="checkbox"
              checked={tested}
              disabled={state !== 'ready'}
              onChange={e => {
                setTested(e.target.checked);
                try {
                  if (e.target.checked) localStorage.setItem('baja-offline-tested', entry);
                  else localStorage.removeItem('baja-offline-tested');
                  setMessage('Prueba marcada por ti; el sitio no puede comprobar el modo avión.');
                } catch {
                  setMessage('No se pudo guardar esta marca en el navegador.');
                }
              }}
            />
            Ya probé esta versión en modo avión
          </label>
        </div>
        <p>{tested ? 'Prueba marcada por ti para esta versión.' : 'Prueba en modo avión aún sin marcar para esta versión.'}</p>
        {message && <p role="status">{message}</p>}
      </div>
    </details>
  );
}

