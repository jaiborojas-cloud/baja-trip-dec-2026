import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUp,
  BedDouble,
  BookOpen,
  CalendarDays,
  Car,
  Check,
  CheckSquare,
  Compass,
  Download,
  LayoutDashboard,
  Map,
  Menu,
  Plane,
  TriangleAlert,
  Utensils,
  Wallet,
  Waves,
  WifiOff,
  X
} from 'lucide-react';
import { registerSW } from 'virtual:pwa-register';
import tripJson from './data/trip.json';
import { OfflineStatus } from './OfflineStatus';
import { DailyPayments } from './DailyPayments';
import { NoticesProvider, MyNotices, NoticesFeedback } from './MyNotices';
import { CompactItinerary } from './CompactItinerary';
import { ManualAlerts } from './ManualAlerts';
import { TodayView, NextJourney } from './TodayView';
import { DestinationGallery } from './DestinationGallery';
import { PendingRail } from './PendingRail';
import { Day18 } from './Day18';
import { ClosingDays } from './ClosingDays';
import { BjxDeparture } from './BjxDeparture';
import { PackingList } from './PackingList';
import { PlaceLink } from './PlaceLink';
import { ReturnStay } from './ReturnStay';
import { BudgetOverview } from './BudgetOverview';
import { BudgetEstimates } from './BudgetEstimates';
import { SharedChoicePicker } from './SharedChoicePicker';
import { bcsDate, tripDay } from './journey';
import { buildHash, parseHash, type TabName } from './routing';
import type { TripData, RecordItem } from './model';
import { totals, onDay, flightMinutes, realReservations, itineraryRecords } from './domain';
import './style.css';
import './baja-theme.css';

const TripMap = lazy(() => import('./TripMap'));

const trip: TripData = tripJson as TripData;
const heroPhoto = trip.gallery.find(g => g.id === 'requeson')!.photo!;
const money = (n: number) => new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(n);
const date = (s: string) => new Date(s + 'T12:00:00').toLocaleDateString('es-MX', { day: 'numeric', month: 'short' });
const icons = { vuelo: Plane, auto: Car, hotel: BedDouble, tour: Waves, acceso: Waves, comida: Utensils, estacionamiento: Car };

const navGroups: { label: string; items: readonly (readonly [TabName, typeof Compass])[] }[] = [
  {
    label: 'Durante el viaje',
    items: [
      ['Hoy', Compass],
      ['Resumen', LayoutDashboard],
      ['Itinerario', CalendarDays],
      ['Mapa', Map],
      ['Mis avisos', CheckSquare]
    ]
  },
  {
    label: 'Reservas y gastos',
    items: [
      ['Reservaciones', BookOpen],
      ['Presupuesto', Wallet]
    ]
  },
  {
    label: 'Preparar y elegir',
    items: [
      ['Galería', Waves],
      ['Qué llevar', CheckSquare],
      ['Preparativos', CheckSquare],
      ['Decisiones', Compass]
    ]
  }
];

function RecordCard({ r }: { r: RecordItem }) {
  const Icon = icons[r.kind];
  return (
    <article className="record">
      <div className="record-icon"><Icon size={21} /></div>
      <div className="record-body">
        <div className="row">
          <h3>{r.title}</h3>
          <span className={'badge ' + r.status}>
            {r.confirmationPending ? 'reservado · confirmación pendiente' : r.status}
            {r.itineraryRole === 'opcional' ? ' · visita opcional' : ''}
          </span>
        </div>
        <p>
          {r.start ? date(r.start) + (r.end ? ' – ' + date(r.end) : '') : 'Fecha por incorporar'} ·{' '}
          {r.rentalDetails ? 'Recogida y devolución en hora local' : r.time ?? (r.flightLegs ? 'Horarios por trayecto' : 'Horario pendiente')}
        </p>
        {r.place && <p>{r.place}</p>}
        {r.hotelDetails && (
          <div className="tour-details">
            <p><strong>Entrada desde {r.hotelDetails.checkInTime} · salida hasta {r.hotelDetails.checkOutTime}</strong> · hora local BCS (UTC−7)</p>
            <p>{r.hotelDetails.roomType}</p>
            <ul>{r.hotelDetails.amenities.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        )}
        {r.flightLegs && (
          <ul className="flight-legs">
            {r.flightLegs.map(leg => (
              <li key={leg.date}>
                <strong>{date(leg.date)} · {leg.origin} – {leg.destination}</strong>
                <p>
                  Salida {leg.departureTime} · {leg.origin} (UTC{leg.departureOffset})<br />
                  Llegada {leg.arrivalTime} · {leg.destination} (UTC{leg.arrivalOffset})
                </p>
                <p>Duración calculada con husos: {Math.floor(flightMinutes(leg) / 60)} h {flightMinutes(leg) % 60} min</p>
              </li>
            ))}
          </ul>
        )}
        {r.meetingTime && <p><strong>Cita: {r.meetingTime} · {r.meetingPoint}</strong></p>}
        {r.returnTime && <p>Regreso habitual: {r.returnTime} · sujeto a condiciones</p>}
        {r.breakfastDetails?.included && (
          <p><strong>Desayuno incluido · {date(r.breakfastDetails.date)}</strong> · {r.breakfastDetails.time ?? 'horario por confirmar'}</p>
        )}
        <p>{r.note}</p>
        {r.googleMapsUrl && <PlaceLink url={r.googleMapsUrl} />}
        {r.rentalDetails && (
          <>
            <div className="notice warning">
              <TriangleAlert size={20} />
              <div>
                <strong>Márgenes con los vuelos</strong>
                {r.rentalDetails.alerts.map(alert => <p key={alert}>{alert}</p>)}
              </div>
            </div>
            <details className="tour-details">
              <summary>Vehículo, sucursal, cobertura y desglose</summary>
              <p><strong>{r.rentalDetails.vehicle}</strong> · {r.rentalDetails.category}</p>
              <p>{r.rentalDetails.branch}</p>
              <p>
                Recogida: {date(r.start!)} · {new Date(r.rentalDetails.pickupAt).toLocaleTimeString('es-MX', { timeZone: 'America/Mazatlan', hour: '2-digit', minute: '2-digit', hour12: false })} UTC−7<br />
                Devolución: {date(r.end!)} · {new Date(r.rentalDetails.dropoffAt).toLocaleTimeString('es-MX', { timeZone: 'America/Mazatlan', hour: '2-digit', minute: '2-digit', hour12: false })} UTC−7
              </p>
              {([
                ['Características', r.rentalDetails.features],
                ['Cobertura según correo', r.rentalDetails.coverage],
                ['Exclusiones según correo', r.rentalDetails.exclusions],
                ['Preparativos y condiciones por confirmar', r.rentalDetails.requirements]
              ] as [string, string[]][]).map(([title, items]) => (
                <section key={title}>
                  <h4>{title}</h4>
                  <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
                </section>
              ))}
              <section>
                <h4>Desglose del pago confirmado</h4>
                <ul>
                  {r.rentalDetails.paymentItems.map(item => (
                    <li key={item.label}>{item.label}: <strong>{money(item.amount)}</strong></li>
                  ))}
                </ul>
                <p>Total: {money(r.amount!)}</p>
              </section>
            </details>
          </>
        )}
        <div className="record-foot">
          <strong>{r.amount === null ? 'Importe por recuperar' : money(r.amount)}</strong>
          <span>
            {r.payment === 'pagado'
              ? '✓ Pagado' + (r.paidOn ? ' el ' + date(r.paidOn) : '')
              : r.payment === 'parcial'
                ? `Anticipo pagado: ${money(r.amountPaid ?? 0)}${r.paidOn ? ' el ' + date(r.paidOn) : ''}`
                : r.payment === 'pendiente'
                  ? 'Pago pendiente'
                  : 'Pago sin verificar'}
          </span>
        </div>
        {r.balanceDue != null && <p><strong>Saldo pendiente documentado: {money(r.balanceDue)}</strong></p>}
        {r.tourDetails && (
          <details className="tour-details">
            <summary>Recorrido, inclusiones y preparativos</summary>
            <p>{r.tourDetails.participants} personas · {money(r.tourDetails.unitPrice)} por persona</p>
            {([
              ['Incluye', r.tourDetails.includes],
              ['Recorrido previsto', r.tourDetails.route],
              ['Qué llevar', r.tourDetails.recommendations],
              ['Condiciones e incertidumbres', r.tourDetails.conditions]
            ] as [string, string[]][]).map(([title, items]) => (
              <section key={title}>
                <h4>{title}</h4>
                <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
              </section>
            ))}
          </details>
        )}
        {r.publicOffer && (
          <details className="tour-details">
            <summary>Oferta pública del operador · no es reserva</summary>
            <p>{r.publicOffer.operator} · salida orientativa {r.publicOffer.referenceDepartureTime}, regreso {r.publicOffer.referenceReturnWindow}</p>
            <p>Referencia publicada: {money(r.publicOffer.referencePricePerPerson)} por persona, no cotización final.</p>
            <p>{r.publicOffer.note}</p>
            <a href={r.publicOffer.sourceUrl} target="_blank" rel="noreferrer">Consultar operador</a>
          </details>
        )}
        <small>{r.source}</small>
      </div>
    </article>
  );
}

function defaultRoute() {
  const now = new Date();
  const d = bcsDate(now);
  const defaultTab: TabName = d >= trip.start && d <= trip.end ? 'Hoy' : 'Resumen';
  const defaultDay = Number(tripDay(trip, now).slice(8));
  return parseHash(window.location.hash, defaultTab, defaultDay);
}

function App() {
  const initial = defaultRoute();
  const [tab, setTab] = useState<TabName>(initial.tab);
  const [day, setDay] = useState<number>(initial.day);
  const [filter, setFilter] = useState('todos');
  const [menu, setMenu] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [online, setOnline] = useState(navigator.onLine);
  const [swReady, setSwReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const updateSW = useRef<ReturnType<typeof registerSW> | null>(null);
  const [checked, setChecked] = useState<string[]>(() => {
    try {
      const value = JSON.parse(localStorage.getItem('baja-checklist-v1') ?? '[]');
      return Array.isArray(value) ? value.filter((x: unknown) => typeof x === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const yes = () => setOnline(true);
    const no = () => setOnline(false);
    const onScroll = () => setShowTop(window.scrollY > 320);
    const onHash = () => {
      const next = defaultRoute();
      setTab(next.tab);
      setDay(next.day);
    };
    window.addEventListener('online', yes);
    window.addEventListener('offline', no);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('hashchange', onHash);
    onScroll();
    updateSW.current = registerSW({
      onOfflineReady() { setSwReady(true); },
      onNeedRefresh() { setUpdateAvailable(true); }
    });
    return () => {
      window.removeEventListener('online', yes);
      window.removeEventListener('offline', no);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', onHash);
    };
  }, []);

  useEffect(() => {
    if (!menu) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenu(false); };
    document.addEventListener('keydown', closeOnEscape);
    const previous = document.body.style.overflow;
    if (window.matchMedia('(max-width:720px)').matches) document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [menu]);

  const activeChecklist = trip.checklist.filter(item => item.active !== false);
  const checkedActive = checked.filter(id => activeChecklist.some(item => item.id === id));
  const actual = realReservations(trip.records);
  const t = totals(actual);
  const historical = trip.records.filter(r => !actual.some(a => a.id === r.id));
  const selected = `2026-12-${day}`;

  const go = (name: TabName, targetDay?: number) => {
    const nextDay = targetDay ?? (name === 'Hoy' ? Number(tripDay(trip, new Date()).slice(8)) : day);
    setDay(nextDay);
    setTab(name);
    setMenu(false);
    const nextHash = buildHash(name, nextDay);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    document.getElementById('page-top')?.scrollIntoView({ block: 'start', behavior: 'instant' });
  };

  const selectDay = (nextDay: number) => {
    setDay(nextDay);
    if (tab === 'Itinerario') {
      const nextHash = buildHash('Itinerario', nextDay);
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash);
      }
    }
  };

  function toggle(id: string) {
    const next = checked.includes(id) ? checked.filter(x => x !== id) : [...checked, id];
    setChecked(next);
    try {
      localStorage.setItem('baja-checklist-v1', JSON.stringify(next));
    } catch {
      setStorageError(true);
    }
  }

  function exportData() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(trip, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'baja-viaje-publico.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  const activeDinner16 = trip.dinnerOptions
    .filter(option => option.date === '2026-12-16' && option.active !== false)
    .sort((a, b) => (a.priority ?? 99) - (b.priority ?? 99));

  return (
    <div className="app">
      <aside id="trip-menu" className={menu ? 'sidebar open' : 'sidebar'}>
        <a className="brand" href="#resumen" onClick={e => { e.preventDefault(); go('Resumen'); }}>
          <span className="brand-icon"><Waves /></span>
          <span>BAJA<span className="brand-small">DICIEMBRE 2026</span></span>
        </a>
        <button className="close icon-button" aria-label="Cerrar menú" onClick={() => setMenu(false)}><X /></button>
        <nav aria-label="Secciones del viaje">
          {navGroups.map(group => (
            <div className="nav-group" key={group.label}>
              <div className="sidebar-label">{group.label}</div>
              {group.items.map(([name, Icon]) => (
                <button
                  key={name}
                  onClick={() => go(name)}
                  className={tab === name ? 'nav-item active' : 'nav-item'}
                  aria-current={tab === name ? 'page' : undefined}
                >
                  <Icon size={19} />
                  {name}
                  {name === 'Preparativos' && (
                    <span className="nav-count">{activeChecklist.length - checkedActive.length}</span>
                  )}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="mini-art"><span>Entre el desierto<br />y el mar.</span><Waves size={54} /></div>
          <p><span className="status-dot" />{online ? 'Con conexión' : 'Sin conexión'}</p>
          <small>{swReady ? 'Paquete instalado; revisa el estado offline' : 'Revisa el estado offline de esta versión'}</small>
        </div>
      </aside>
      {menu && <button className="scrim" aria-label="Cerrar menú" onClick={() => setMenu(false)} />}

      <main id="page-top">
        <header className="topbar">
          <div className="row">
            <button
              className="mobile-menu icon-button"
              onClick={() => setMenu(true)}
              aria-label="Abrir menú"
              aria-expanded={menu}
              aria-controls="trip-menu"
            >
              <Menu />
            </button>
            <span>Baja California Sur <span className="muted">/ {tab}</span></span>
          </div>
          <span className="top-date">15 — 20 DIC 2026</span>
        </header>

        <div className="workspace-layout">
          <div className="content">
            <div className="page-heading">
              <div>
                <div className="eyebrow">EL VIAJE EMPIEZA AQUÍ</div>
                <h1>{tab === 'Resumen' ? 'Unos días, muy nuestros.' : tab}</h1>
                {tab === 'Resumen' && <p className="muted">Mar, desierto y un viaje para celebrar juntos.</p>}
              </div>
              <span className="outline-badge"><CalendarDays size={16} />15 al 20 de diciembre</span>
            </div>

            <div className="global-status-row">
              <details className="notice time-note">
                <summary><CalendarDays size={18} /><span>BCS tiene una hora menos · ver horarios</span></summary>
                <p>{trip.timeNotice.text}</p>
                <a href={trip.timeNotice.sourceUrl} target="_blank" rel="noreferrer">Fuente: CENAM</a>
              </details>
              <OfflineStatus updated={trip.updated} online={online} installed={swReady} />
            </div>

            {updateAvailable && (
              <section className="notice update-notice">
                <div>
                  <strong>Hay una versión nueva del viaje</strong>
                  <p>Actualiza para consultar los últimos cambios.</p>
                </div>
                <button className="gallery-copy" onClick={() => updateSW.current?.(true)}>Actualizar información</button>
              </section>
            )}

            {!online && (
              <div className="notice">
                <WifiOff size={20} />Sin conexión. Puedes consultar los datos cargados; el mapa necesita internet.
              </div>
            )}

            <NoticesFeedback hidden={tab === 'Mis avisos'} onOpen={() => go('Mis avisos')} />

            {tab === 'Mis avisos' && <MyNotices onItinerary={d => go('Itinerario', d)} />}

            {tab === 'Hoy' && (
              <TodayView
                trip={trip}
                day={day}
                onDayChange={selectDay}
                onItinerary={() => go('Itinerario', day)}
              />
            )}

            {tab === 'Resumen' && (
              <>
                <section className="hero">
                  <img className="hero-photo" src={heroPhoto.src} alt={heroPhoto.alt} fetchPriority="high" />
                  <div className="hero-landscape" aria-hidden="true">
                    <div className="sun" />
                    <div className="mountain far" />
                    <div className="mountain near" />
                    <div className="water" />
                  </div>
                  <div className="hero-stamp" aria-hidden="true"><strong>6</strong><span>días en Baja</span></div>
                  <div className="hero-content">
                    <span className="hero-tag">BAJA CALIFORNIA SUR</span>
                    <h2>Mar turquesa.<br /><em>Tiempo juntos.</em></h2>
                    <div className="hero-stops">
                      <span>Los Cabos</span><span>La Paz</span><span>Loreto</span><span>Todos Santos</span>
                    </div>
                    <div className="hero-actions">
                      <button className="light-button" onClick={() => go('Itinerario')}><CalendarDays size={17} />Abrir nuestro itinerario</button>
                      <button className="hero-secondary" onClick={() => go('Hoy')}>Hoy y Calendario</button>
                    </div>
                  </div>
                  <div className="hero-caption">
                    <a href={heroPhoto.sourceUrl} target="_blank" rel="noreferrer">
                      El Requesón · {heroPhoto.author} · {heroPhoto.license}
                    </a>
                  </div>
                </section>

                <NextJourney trip={trip} onOpen={d => go('Itinerario', d)} />
                <DailyPayments trip={trip} day={tripDay(trip, new Date())} onBudget={() => go('Presupuesto')} />

                <section className="notice shared-choice">
                  <Waves size={23} />
                  <div>
                    <strong>Lo bonito es elegir juntos</strong>
                    <p>Elige tus playas favoritas. El día del cumpleaños lo armamos entre los dos.</p>
                    <button className="gallery-copy" onClick={() => go('Galería')}>Ver fotos y elegir</button>
                  </div>
                </section>

                <div className="stats summary-stats">
                  <button className="stat-link" onClick={() => go('Itinerario')} aria-label="La escapada: abrir Itinerario">
                    <span><CalendarDays size={18} />La escapada</span>
                    <strong>6 <small>días</small></strong>
                    <p>15 – 20 diciembre 2026</p>
                    <span className="card-action">Ver itinerario</span>
                  </button>
                  <button className="stat-link" onClick={() => go('Presupuesto')} aria-label="Saldos por pagar: abrir Presupuesto">
                    <span><Wallet size={18} />Reservas por pagar</span>
                    <strong>{money(t.pending)}</strong>
                    <p>Coronados, Baja Vice y Plaza Doradas</p>
                    <span className="card-action">Ver presupuesto</span>
                  </button>
                  <button className="stat-link" onClick={() => go('Reservaciones')} aria-label="Plan de hospedaje: abrir Reservaciones">
                    <span><BedDouble size={18} />Plan de hospedaje</span>
                    <strong>5 <small>noches</small></strong>
                    <p>Oasis 17–19 confirmado y pagado</p>
                    <span className="card-action">Ver reservaciones</span>
                  </button>
                  <button className="stat-link" onClick={() => go('Preparativos')} aria-label="Preparativos: abrir Preparativos">
                    <span><CheckSquare size={18} />Preparativos</span>
                    <strong>{activeChecklist.length - checkedActive.length} <small>por revisar</small></strong>
                    <p>{checkedActive.length} completados en este dispositivo</p>
                    <span className="card-action">Ver preparativos</span>
                  </button>
                </div>

                <BudgetOverview trip={trip} onNavigate={() => go('Presupuesto')} />
                <ReturnStay trip={trip} compact />

                <section className="panel mobile-only-pending">
                  <h2>Pendientes del viaje</h2>
                  <ul>
                    {trip.pendingTasks.filter(task => task.status === 'pendiente').map(task => (
                      <li key={task.id}>
                        <button
                          className="pending-shortcut"
                          onClick={() => {
                            if (task.id === 'sunday-choice') go('Itinerario', 20);
                            else go(task.id === 'payments-open' ? 'Presupuesto' : 'Preparativos');
                          }}
                        >
                          {task.title}
                        </button>
                      </li>
                    ))}
                  </ul>
                  <button className="gallery-copy" onClick={() => go('Preparativos')}>Revisar preparativos</button>
                </section>

                <div className="two-columns">
                  <section className="panel">
                    <div className="section-title">
                      <h2>El viaje, día a día</h2>
                      <button onClick={() => go('Itinerario')}>Ver itinerario</button>
                    </div>
                    {trip.summaryDays.map(item => (
                      <button
                        className="day-overview"
                        key={item.date}
                        onClick={() => go('Itinerario', Number(item.date.slice(8)))}
                      >
                        <span className="date-square"><small>DIC</small>{item.date.slice(8)}</span>
                        <span><strong>{item.title}</strong><small>{item.detail}</small></span>
                        <span className="tiny-label">{item.badge}</span>
                      </button>
                    ))}
                  </section>
                  <section className="panel">
                    <div className="section-title">
                      <h2>Un vistazo al destino</h2>
                      <button onClick={() => go('Mapa')}>Abrir mapa</button>
                    </div>
                    <Suspense fallback={<div className="map map-loading">Cargando mapa…</div>}>
                      <TripMap compact />
                    </Suspense>
                    <div className="map-note">
                      <Compass size={20} />
                      <div>
                        <strong>La ruta del viaje</strong>
                        <p>San José → La Paz → Loreto → Todos Santos → El Pescadero. Balandra queda opcional.</p>
                      </div>
                    </div>
                  </section>
                </div>
              </>
            )}

            {tab === 'Galería' && <DestinationGallery destinations={trip.gallery.filter(g => g.active !== false)} />}

            {tab === 'Itinerario' && (
              <>
                <div className="day-tabs" role="group" aria-label="Seleccionar día">
                  {[15, 16, 17, 18, 19, 20].map(d => (
                    <button key={d} className={day === d ? 'selected' : ''} onClick={() => selectDay(d)}>
                      <small>DIC</small>{d}
                    </button>
                  ))}
                </div>
                <section className="panel">
                  <h2>{date(selected)} · El plan del día</h2>
                  <DailyPayments trip={trip} day={selected} onBudget={() => go('Presupuesto')} />
                  <CompactItinerary trip={trip} selected={selected} />
                  <details className="full-day-details" key={selected}>
                    <summary>Detalles completos del día · opciones, rutas y fuentes</summary>
                    {day === 15 && <BjxDeparture plan={trip.bjxDeparture} />}
                    {day >= 19 ? (
                      <ClosingDays trip={trip} selected={selected} />
                    ) : day === 18 ? (
                      <Day18 trip={trip} />
                    ) : day === 17 ? (
                      <>
                        <div className="notice">
                          <CalendarDays size={22} />
                          <div>
                            <strong>Cumpleaños · playas y descanso</strong>
                            <p>Horas locales BCS (UTC−7). Las horas de carretera y playas son propuestas; máximo 07:15 de salida y regreso de día.</p>
                          </div>
                        </div>
                        {trip.day17Timeline.map(step => (
                          <article className="record" key={step.title}>
                            <div className="record-body">
                              <small>{step.time}</small>
                              <h3>{step.title}</h3>
                              {step.title.startsWith('Hotel Oasis') && (
                                <>
                                  <span className="badge confirmado">confirmado · pagado</span>
                                  <PlaceLink url={trip.records.find(r => r.id === 'oasis')!.googleMapsUrl!} />
                                </>
                              )}
                              <p>{step.detail}</p>
                              {step.title === 'Cumpleaños, cena y descanso' && (
                                <PlaceLink url={trip.records.find(r => r.id === 'oasis-dinner17')!.googleMapsUrl!} />
                              )}
                            </div>
                          </article>
                        ))}
                        <button className="gallery-copy" onClick={() => go('Galería')}>Ver fotos y elegir playas</button>
                        <details className="tour-details">
                          <summary>Consultar alternativas, combustible y rutas</summary>
                          {trip.roadPlans.filter(p => p.date === selected).map(p => (
                            <div key={p.date}>
                              <h3>Tres alternativas de playas</h3>
                              {p.alternatives.filter(a => a.active !== false).map(o => (
                                <p key={o.title}><strong>{o.title}</strong><br />{o.detail}</p>
                              ))}
                              <h3>Gasolineras de referencia</h3>
                              {p.fuelStops.map(stop => (
                                <p key={stop.name}>
                                  <strong>{stop.name}</strong> · {stop.place}<br />{stop.when}<br />
                                  <a href={stop.sourceUrl} target="_blank" rel="noreferrer">Consultar fuente</a>
                                </p>
                              ))}
                              <a href={p.sunsetSourceUrl} target="_blank" rel="noreferrer">Puesta del sol: {p.sunsetTime}</a>
                            </div>
                          ))}
                          {trip.transfers.filter(tr => tr.date === selected && tr.active !== false).map(tr => (
                            <details key={tr.id}>
                              <summary>{tr.origin} → {tr.destination}</summary>
                              <p>{(tr.distanceMeters / 1000).toFixed(2)} km · planear {tr.planningMinutesMin}–{tr.planningMinutesMax} min. {tr.note}</p>
                              <a href={tr.sourceUrl} target="_blank" rel="noreferrer">Ruta de referencia OSM</a>
                            </details>
                          ))}
                        </details>
                      </>
                    ) : (
                      <>
                        {trip.localPlans.filter(plan => plan.date === selected).map(plan => (
                          <section className="tour-details" key={plan.date}>
                            <h3>{plan.title}</h3>
                            <p>{plan.note}</p>
                            <ol>{plan.steps.map(step => <li key={step.time}><strong>{step.time}</strong> · {step.description}</li>)}</ol>
                            <h3>Tres alternativas</h3>
                            {plan.options.filter(option => day !== 16 || !option.title.includes('MANGLE')).map(option => (
                              <details key={option.title}><summary>{option.title}</summary><p>{option.detail}</p></details>
                            ))}
                            <a href={plan.sourceUrl} target="_blank" rel="noreferrer">El Mirador: horario y reservas oficiales</a>
                          </section>
                        ))}
                        {trip.roadPlans.filter(plan => plan.date === selected).map(plan => (
                          <section className="tour-details" key={plan.date}>
                            <h3>{plan.title}</h3>
                            <p>{plan.note}</p>
                            <ol>{plan.steps.map(step => <li key={step.time}><strong>{step.time}</strong> · {step.description}</li>)}</ol>
                            <p>
                              <a href={plan.breakfastSourceUrl} target="_blank" rel="noreferrer">Desayuno: fuente oficial One</a> ·{' '}
                              <a href={plan.sunsetSourceUrl} target="_blank" rel="noreferrer">Puesta del sol: {plan.sunsetTime} · Loreto</a>
                            </p>
                            <h3>Tres alternativas</h3>
                            {plan.alternatives.filter(a => a.active !== false).map(option => (
                              <details key={option.title}><summary>{option.title}</summary><p>{option.detail}</p></details>
                            ))}
                            {plan.beachOptions && (
                              <>
                                <button className="gallery-copy" onClick={() => go('Galería')}>Ver fotos y elegir playas</button>
                                <h3>Playas por prioridad</h3>
                                {plan.beachOptions.filter(b => b.active !== false).map(beach => (
                                  <details key={beach.name}>
                                    <summary>{beach.name} · {beach.visitMinutes} min de visita</summary>
                                    <p>{beach.priority}</p>
                                    <p>{beach.note}</p>
                                  </details>
                                ))}
                              </>
                            )}
                            <h3>Combustible · paradas candidatas</h3>
                            <p>No hay gasto confirmado ni consumo conocido del vehículo real. Comprobar tipo de combustible, autonomía y nivel; planificar completar en poblaciones y no bajar de medio tanque en tramos remotos como criterio prudente de este plan. Horarios, precio y suministro por confirmar; no se garantiza que una estación esté abierta.</p>
                            {plan.fuelStops.map(stop => (
                              <details key={stop.name}>
                                <summary>{stop.name}</summary>
                                <p>{stop.place}</p>
                                <p>{stop.when}</p>
                                <p>{stop.note}</p>
                                <a href={stop.sourceUrl} target="_blank" rel="noreferrer">Fuente de referencia · {date(stop.checkedOn)}</a>
                              </details>
                            ))}
                            <p>{plan.parkingNote}</p>
                          </section>
                        ))}
                        {trip.departurePlans.filter(plan => plan.date === selected).map(plan => (
                          <section className="tour-details" key={plan.date}>
                            <h3>Salida propuesta: {plan.departureTime} · {plan.origin}</h3>
                            <p>{plan.note}</p>
                            {plan.options.filter(option => day !== 16 || !option.title.includes('MANGLE')).map(option => (
                              <details key={option.title}>
                                <summary>{option.title}</summary>
                                <ul>{option.steps.map((step, i) => <li key={i}><strong>{step.time}</strong> · {step.description}</li>)}</ul>
                                <p>{option.conditions}</p>
                              </details>
                            ))}
                            {day === 16 && (
                              <p className="muted">
                                Respaldo solo si One no está disponible: MANGLE, Héroes de Independencia, Zona Central. Confirmar horario, cupo, tarifa, custodia y equipaje antes de usarlo.{' '}
                                <a href="https://www.google.com/maps/search/?api=1&query=Estacionamiento+MANGLE+Heroes+de+Independencia+La+Paz" target="_blank" rel="noreferrer">Ver referencia en Google Maps</a>
                              </p>
                            )}
                            <p>Regla: máximo {trip.drivingRules.maxNightMinutes} min nocturnos; preferir menos de {trip.drivingRules.preferredNightMinutesUnder}.</p>
                          </section>
                        ))}
                        {trip.transfers
                          .filter(item => item.date === selected && item.active !== false && (day !== 16 || !item.id.includes('mangle')))
                          .map(item => (
                            <details className="tour-details" key={item.id}>
                              <summary>{item.origin} → {item.destination} · {item.mode}</summary>
                              <p>
                                {(item.distanceMeters / 1000).toFixed(2)} km · planear {item.planningMinutesMin}–{item.planningMinutesMax} min
                                {item.waitingMinutesMax > 0 ? ` + ${item.waitingMinutesMin}–${item.waitingMinutesMax} min de espera` : ''}
                              </p>
                              <p>{item.note}</p>
                              <a href={item.sourceUrl} target="_blank" rel="noreferrer">Tiempo estimado, sin tráfico en vivo · {date(item.checkedOn)}</a>
                              {item.providerSourceUrl && (
                                <p><a href={item.providerSourceUrl} target="_blank" rel="noreferrer">Disponibilidad general: fuente oficial de Uber</a></p>
                              )}
                            </details>
                          ))}
                        {trip.importantDates.filter(item => item.date === selected).map(item => (
                          <div className="notice" key={item.date}>
                            <CalendarDays size={22} />
                            <div><strong>{item.title}</strong><p>{item.note}</p></div>
                          </div>
                        ))}
                        <p className="muted">Las propuestas están identificadas. Las noches se asignan por entrada, sin incluir la fecha de salida.</p>
                        {itineraryRecords(trip.records, selected)
                          .sort((a, b) => day === 16 ? (['one-lapaz', 'espiritu'].indexOf(a.id) - ['one-lapaz', 'espiritu'].indexOf(b.id)) : 0)
                          .map(r => <RecordCard key={r.id} r={r} />)}
                        {day === 16 && (
                          <article className="record">
                            <div className="record-body">
                              <h3>17:30 · Regreso habitual del tour</h3>
                              <p>Hora local BCS (UTC−7). Sujeto a condiciones del mar y operación; no es una hora garantizada.</p>
                              <p>Volver a One para check-in, recuperar equipaje y descansar antes de cenar. Referencia muelle → One: 1.04 km; reservar 20 minutos a pie. Si hace falta, consultar taxi/Uber y su espera.</p>
                            </div>
                          </article>
                        )}
                        {trip.dinnerOptions.some(option => option.date === selected && option.active !== false) && (
                          <section className="tour-details">
                            <h3>Cena y paseo · tres opciones propuestas</h3>
                            {day === 16 ? (
                              <p>Tras el regreso habitual de las 17:30, dejar equipaje y descansar. One reservado y auto autorizado; hora temprana, tarifa, vigilancia y equipaje por verificar.</p>
                            ) : (
                              <p>Coronados confirmado: cita 09:00 y regreso aproximado 14:00; inclusiones por confirmar. Tras volver, descansar y elegir cena; dejar auto y equipaje en Oasis solo bajo condiciones acordadas con el hotel. Horas locales BCS UTC−7.</p>
                            )}
                            {trip.dinnerOptions
                              .filter(option => option.date === selected && option.active !== false)
                              .sort((a, b) => (a.priority ?? 99) - (b.priority ?? 99))
                              .map(option => (
                                <article className="record" key={option.id}>
                                  <div className="record-body">
                                    <h3>{option.priority ? `${option.priority}. ` : ''}{option.name}</h3>
                                    <strong>{option.reason}</strong>
                                    {option.googleMapsUrl && (
                                      <p><a href={option.googleMapsUrl} target="_blank" rel="noreferrer">Google Maps · ubicación, fotos y menús disponibles</a></p>
                                    )}
                                    <p>{option.address} · llegada propuesta {option.suggestedTime}</p>
                                    <p>{option.hours}</p>
                                    <p>{option.priceNote}</p>
                                    {option.routes.map(route => (
                                      <p key={route.destination}>
                                        {route.origin} → {route.destination}: {(route.distanceMeters / 1000).toFixed(2)} km · planear {route.planningMinutesMin}–{route.planningMinutesMax} min a pie.{' '}
                                        <a href={route.sourceUrl} target="_blank" rel="noreferrer">Ver ruta</a>
                                      </p>
                                    ))}
                                    <a href={option.sourceUrl} target="_blank" rel="noreferrer">Fuente de horario y ubicación · {date(option.checkedOn)}</a>
                                    {option.menuUrl && (
                                      <p><a href={option.menuUrl} target="_blank" rel="noreferrer">Menú oficial de referencia</a></p>
                                    )}
                                  </div>
                                </article>
                              ))}
                            {day === 16 && activeDinner16.length > 0 && (
                              <SharedChoicePicker
                                storageKey="baja-dinner16-choice-v1"
                                title="¿Dónde prefieres cenar el miércoles 16 en La Paz?"
                                sharePrefix="Mi preferencia para la cena del 16 en La Paz"
                                options={activeDinner16.map(o => ({
                                  id: o.id,
                                  label: o.name,
                                  summary: `${o.suggestedTime} · ${o.priceNote}`
                                }))}
                              />
                            )}
                            {day === 16 ? (
                              <p>Regreso Muelle Fiscal → One: 1.04 km, reservar 20 min a pie (ruta publicada arriba). Paseo opcional de 15–30 min: sumar ese tiempo a las caminatas. Rutas sin evaluación de iluminación o seguridad; si hay cansancio o calles poco transitadas, usar taxi/Uber desde un punto permitido, consultando tarifa y espera.</p>
                            ) : (
                              <p>Paseo propuesto por misión, plaza y malecón, con descansos; confirmar acceso a la iglesia. Museo de las Misiones: INAH publica cierre 15:00, por lo que no se garantiza visita tras el tour. La ruta a pie puede alargar el acceso desde el hotel: confirmar salida peatonal con recepción. Si están cansados o el regreso a pie no conviene, usar taxi con tarifa/espera por consultar. No añadir San Javier ni otros traslados largos ese día.</p>
                            )}
                          </section>
                        )}
                        {!trip.records.some(r => onDay(r, selected)) && <p>No hay actividades fechadas para este día.</p>}
                      </>
                    )}
                  </details>
                </section>
              </>
            )}

            {tab === 'Mapa' && (
              <section className="panel full-map">
                <h2>Hoteles, actividades y ruta del viaje</h2>
                <Suspense fallback={<div className="map map-loading">Cargando mapa…</div>}>
                  <TripMap />
                </Suspense>
              </section>
            )}

            {tab === 'Reservaciones' && (
              <section className="panel">
                <div className="section-title">
                  <h2>Reservaciones vigentes</h2>
                  <label className="filter">
                    Estado
                    <select value={filter} onChange={e => setFilter(e.target.value)}>
                      {['todos', 'confirmado', 'reservado'].map(state => <option key={state}>{state}</option>)}
                    </select>
                  </label>
                </div>
                <p className="muted">Ordenadas por fecha de inicio. Se muestran reservas confirmadas o recibidas; cada una conserva su estado de confirmación y pago. Propuestas y cancelaciones permanecen en Decisiones.</p>
                {actual.filter(r => filter === 'todos' || r.status === filter).map(r => <RecordCard key={r.id} r={r} />)}
                {!actual.some(r => filter === 'todos' || r.status === filter) && <p>No hay reservaciones con este estado.</p>}
              </section>
            )}

            {tab === 'Presupuesto' && (
              <>
                <BudgetEstimates trip={trip} reservedTotal={t.known} />
                <div className="stats budget">
                  <article><span>Total de reservas vigentes</span><strong>{money(t.known)}</strong><p>Excluye propuestas y cancelaciones</p></article>
                  <article><span>Pagado en reservas vigentes</span><strong>{money(t.paid)}</strong><p>Pagos documentados de estas reservas</p></article>
                  <article><span>Reservas por pagar</span><strong>{money(t.pending)}</strong><p>Coronados, Baja Vice y Plaza Doradas</p></article>
                </div>
                <section className="panel">
                  <h2>Presupuesto de lo reservado</h2>
                  <p className="muted">Ordenado por fecha. Los reembolsos en seguimiento están en Pendientes; las propuestas y referencias no se suman. Los gastos estimados se muestran por separado arriba; algunas comidas y otros consumos siguen sin importe asignado.</p>
                  <div className="expense-list">
                    {actual.map(r => (
                      <article className="expense-row" key={r.id}>
                        <div>
                          <h3>{r.title}</h3>
                          <p>{r.start ? date(r.start) : 'Fecha pendiente'}{r.end ? ' – ' + date(r.end) : ''} · {r.confirmationPending ? 'Confirmación final pendiente' : r.status}</p>
                        </div>
                        <div>
                          <strong>{r.amount === null ? 'Por verificar' : money(r.amount)}</strong>
                          <p>
                            {r.payment === 'pagado'
                              ? 'Pagado'
                              : r.payment === 'parcial'
                                ? `Pagado ${money(r.amountPaid ?? 0)} · saldo ${money(r.balanceDue ?? 0)}`
                                : r.payment === 'pendiente'
                                  ? `Por pagar ${money(r.balanceDue ?? r.amount ?? 0)}`
                                  : 'Pago sin verificar'}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              </>
            )}

            {tab === 'Qué llevar' && <PackingList trip={trip} />}

            {tab === 'Preparativos' && (
              <>
                <ManualAlerts trip={trip} />
                <section className="panel">
                  <h2>Preparar el viaje</h2>
                  <p className="muted">Solo acciones vigentes. Las marcas se guardan en este navegador; no confirman reservas ni cambian el estado oficial.</p>
                  <progress aria-label="Preparativos completados" max={activeChecklist.length} value={checkedActive.length} />
                  <p>{checkedActive.length} de {activeChecklist.length} completados en este dispositivo</p>
                  {['Reservas y pagos', 'Traslados y hoteles', 'Documentos y equipaje', 'Elegir juntos'].map(category => (
                    <section className="prep-group" key={category}>
                      <h3>{category}</h3>
                      {activeChecklist.filter(item => item.category === category).map(item => (
                        <label className={'check-item ' + (checked.includes(item.id) ? 'done' : '')} key={item.id}>
                          <input type="checkbox" checked={checked.includes(item.id)} onChange={() => toggle(item.id)} />
                          <span>{item.title}</span>
                          {checked.includes(item.id) && <Check size={18} />}
                        </label>
                      ))}
                    </section>
                  ))}
                  {storageError && <p role="alert">No se pudo guardar el avance; se conserva durante esta sesión.</p>}
                  <div className="notice">
                    <Plane size={22} />
                    <div>
                      <strong>Vuelos resueltos</strong>
                      <p>Ambas personas viajan juntas, con fechas y horarios iguales y vuelos pagados. Solo falta preparar check-in y recuperar números de vuelo.</p>
                    </div>
                  </div>
                </section>
              </>
            )}

            {tab === 'Decisiones' && (
              <section className="panel">
                <h2>Lo que hemos acordado</h2>
                <BudgetOverview trip={trip} />
                <p className="muted">Estado actual y decisiones que todavía podemos elegir juntos.</p>
                {trip.currentDecisions.map(item => (
                  <article className="decision" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </article>
                ))}
                <details className="tour-details">
                  <summary>Consultar historial y antecedentes</summary>
                  <p>Las decisiones anteriores se conservan para continuidad. Algunos importes o propuestas históricos ya fueron actualizados; el estado actual es el de arriba.</p>
                  <details>
                    <summary>Propuestas y registros anteriores ({historical.length})</summary>
                    {historical.map(r => <RecordCard key={r.id} r={r} />)}
                  </details>
                  <details>
                    <summary>Preparativos anteriores o de respaldo</summary>
                    <ul>{trip.checklist.filter(item => item.active === false).map(item => <li key={item.id}>{item.title}</li>)}</ul>
                  </details>
                  {trip.decisions.map((item, i) => (
                    <article className="decision" key={i}>
                      <span>{date(item.date)} 2026</span>
                      <h3>{item.title}</h3>
                      <p>{item.detail}</p>
                    </article>
                  ))}
                </details>
                <button className="primary-button" onClick={exportData}><Download size={18} />Descargar datos públicos</button>
              </section>
            )}

            <footer>
              <span>BAJA 2026 · Un plan compartido</span>
              <span>Actualizado al {date(trip.updated)} · Sin datos privados</span>
            </footer>
          </div>

          <PendingRail tasks={trip.pendingTasks} />
        </div>
      </main>

      {showTop && (
        <a
          className="back-to-top"
          href="#page-top"
          aria-label="Volver arriba"
          onClick={e => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <ArrowUp size={20} />
          <span>Arriba</span>
        </a>
      )}

      <nav className="mobile-bottom-nav" aria-label="Navegación rápida">
        {([
          ['Hoy', Compass],
          ['Itinerario', CalendarDays],
          ['Presupuesto', Wallet],
          ['Reservaciones', BookOpen]
        ] as const).map(([name, NavIcon]) => (
          <button
            key={name}
            onClick={() => go(name)}
            aria-current={tab === name ? 'page' : undefined}
          >
            <NavIcon size={21} />
            <span>{name === 'Reservaciones' ? 'Reservas' : name}</span>
          </button>
        ))}
        <button onClick={() => setMenu(true)} aria-label="Abrir todas las secciones" aria-expanded={menu}>
          <Menu size={21} />
          <span>Menú</span>
        </button>
      </nav>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <NoticesProvider trip={trip}>
      <App />
    </NoticesProvider>
  </React.StrictMode>
);
