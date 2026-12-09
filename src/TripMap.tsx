import { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import trip from './data/trip.json';
import routes from './data/map-routes.json';
import type { Place } from './model';

const colors: Record<string,string> = {Hotel:'#236d8e',Naturaleza:'#26785e',Actividad:'#26785e',Comida:'#aa5622',Opcional:'#986c18',Destino:'#626d79'};
function Focus({points}:{points:Place[]}) {
  const map=useMap();
  useEffect(()=>{if(points.length) map.fitBounds(points.map(p=>[p.lat,p.lng]),{padding:[25,25],maxZoom:12});},[map,points]);
  return null;
}
export default function TripMap({compact=false}:{compact?:boolean}) {
  const [category,setCategory]=useState('Todos');
  const [showRoutes,setShowRoutes]=useState(!compact);
  const [optional,setOptional]=useState(true);
  const points=useMemo(()=>trip.places.filter(p=>(category==='Todos'||p.category===category)&&(optional||p.category!=='Opcional')),[category,optional]);
  return <><div className="map-controls"><label>Mostrar <select value={category} onChange={e=>setCategory(e.target.value)}>{['Todos','Hotel','Naturaleza','Actividad','Comida','Destino','Opcional'].map(value=><option key={value}>{value}</option>)}</select></label><label><input type="checkbox" checked={showRoutes} onChange={e=>setShowRoutes(e.target.checked)}/> Rutas de carretera</label><label><input type="checkbox" checked={optional} onChange={e=>setOptional(e.target.checked)}/> Opcionales</label></div>
  <div className="map"><MapContainer center={[25,-110.8]} zoom={6} scrollWheelZoom={false}><TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/><Focus points={points}/>{showRoutes&&routes.filter(route=>optional||!route.optional).map(route=><Polyline key={route.id} positions={route.positions as [number,number][]} pathOptions={{color:route.optional?'#986c18':'#367ca2',dashArray:route.optional?'6 7':undefined,weight:3,opacity:.7}}><Popup><strong>{route.name}</strong><p>{route.date.slice(8)} dic · {route.optional?'Alternativa opcional':'Trayecto planeado'}</p><p>No incluye tráfico en vivo. Consultado {route.checkedOn}.</p><a href={route.sourceUrl} target="_blank" rel="noreferrer">Consultar cálculo de la ruta</a></Popup></Polyline>)}{points.map(p=><CircleMarker key={p.id} center={[p.lat,p.lng]} radius={p.category==='Hotel'?9:7} pathOptions={{color:colors[p.category??'Destino'],fillColor:colors[p.category??'Destino'],fillOpacity:.85,weight:2,dashArray:p.category==='Opcional'?'3 3':undefined}}><Popup><strong>{p.name}</strong><p>{p.statusLabel}</p><p>{p.description}</p><a href={`https://www.openstreetmap.org/?mlat=${p.lat}&mlon=${p.lng}#map=15/${p.lat}/${p.lng}`} target="_blank" rel="noreferrer">Ver ubicación aproximada</a></Popup></CircleMarker>)}</MapContainer></div>
  <p className="caption">Azul: hoteles y carreteras del plan · verde: naturaleza/actividades · naranja: comida · ocre: Balandra opcional. Puntos aproximados; confirmar entradas y estacionamiento. Las líneas siguen rutas calculadas de carretera, no navegación en vivo; no representan trayectos en lancha. El mapa base requiere internet.</p>
  {!compact&&<div className="place-grid">{points.map(p=><article key={p.id}><h3>{p.name}</h3><strong>{p.statusLabel}</strong><p>{p.description}</p><a href={`https://www.openstreetmap.org/?mlat=${p.lat}&mlon=${p.lng}#map=15/${p.lat}/${p.lng}`} target="_blank" rel="noreferrer">Ver ubicación</a></article>)}</div>}</>;
}
