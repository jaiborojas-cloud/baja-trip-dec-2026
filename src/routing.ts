export type TabName =
  | 'Hoy'
  | 'Resumen'
  | 'Itinerario'
  | 'Mis avisos'
  | 'Mapa'
  | 'Galería'
  | 'Reservaciones'
  | 'Presupuesto'
  | 'Qué llevar'
  | 'Preparativos'
  | 'Decisiones';

const slugToTab: Record<string, TabName> = {
  hoy: 'Hoy',
  resumen: 'Resumen',
  itinerario: 'Itinerario',
  avisos: 'Mis avisos',
  mapa: 'Mapa',
  galeria: 'Galería',
  reservaciones: 'Reservaciones',
  presupuesto: 'Presupuesto',
  equipaje: 'Qué llevar',
  preparativos: 'Preparativos',
  decisiones: 'Decisiones'
};

const tabToSlug: Record<TabName, string> = {
  Hoy: 'hoy',
  Resumen: 'resumen',
  Itinerario: 'itinerario',
  'Mis avisos': 'avisos',
  Mapa: 'mapa',
  Galería: 'galeria',
  Reservaciones: 'reservaciones',
  Presupuesto: 'presupuesto',
  'Qué llevar': 'equipaje',
  Preparativos: 'preparativos',
  Decisiones: 'decisiones'
};

export interface RouteState {
  tab: TabName;
  day: number;
}

export function validDay(day: number, fallback: number): number {
  return Number.isInteger(day) && day >= 15 && day <= 20 ? day : fallback;
}

export function parseHash(hash: string, defaultTab: TabName, defaultDay: number): RouteState {
  const clean = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (!clean) return { tab: defaultTab, day: defaultDay };
  const [slug, rawDay] = clean.split('/');
  const tab = slugToTab[slug];
  if (!tab) return { tab: defaultTab, day: defaultDay };
  const parsedDay = rawDay ? Number(rawDay) : NaN;
  return { tab, day: validDay(parsedDay, defaultDay) };
}

export function buildHash(tab: TabName, day: number): string {
  const slug = tabToSlug[tab];
  return tab === 'Itinerario' ? `#${slug}/${validDay(day, 15)}` : `#${slug}`;
}
