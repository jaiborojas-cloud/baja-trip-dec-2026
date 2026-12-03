import { MapPin } from 'lucide-react';
export function PlaceLink({url}:{url:string}) {
  return <a className="place-link" href={url} target="_blank" rel="noreferrer"><MapPin size={18}/><span>Google Maps · ubicación y reseñas</span></a>;
}
