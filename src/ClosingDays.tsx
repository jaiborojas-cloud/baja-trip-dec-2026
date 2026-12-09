import { PlaceLink } from './PlaceLink';
import { ReturnStay } from './ReturnStay';
import { SharedChoicePicker } from './SharedChoicePicker';
import type { TripData } from './model';
import { BudgetOverview } from './BudgetOverview';

export function ClosingDays({ trip, selected }: { trip: TripData; selected: string }) {
  const plan = trip.closingDays.find(p => p.date === selected)!;
  return (
    <>
      <p>Hora local de Baja California Sur, salvo la llegada a BJX. Los horarios propuestos pueden cambiar por tráfico y descansos.</p>
      <h3>{plan.title}</h3>
      {selected === '2026-12-20' && (
        <section className="tour-details">
          <h3>Elegir una alternativa para la mañana</h3>
          <BudgetOverview trip={trip} />
          {trip.sundayOptions.map(o => (
            <article className="decision" key={o.title}>
              <h3>{o.title}</h3>
              <p>{o.detail}</p>
              {o.url && <a href={o.url} target="_blank" rel="noreferrer">Ver Todos Santos en Google Maps</a>}
            </article>
          ))}
          <SharedChoicePicker
            storageKey="baja-sunday20-choice-v1"
            title="¿Qué plan prefieres para la mañana del domingo 20?"
            sharePrefix="Mi preferencia para la mañana del domingo 20"
            options={trip.sundayOptions.map((o, idx) => ({
              id: `sunday-${idx}`,
              label: o.title,
              summary: o.detail
            }))}
          />
          <details>
            <summary>Qué visitar en Todos Santos · tres ideas</summary>
            {trip.todosSantosActivities.map(a => (
              <article className="decision" key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.detail}</p>
                <a href={a.url} target="_blank" rel="noreferrer">Consultar información</a> ·{' '}
                <a href={a.mapsUrl} target="_blank" rel="noreferrer">Google Maps</a>
              </article>
            ))}
          </details>
          <p>La línea de tiempo de abajo es el plan base desde Palmita. Ajustarla solo al elegir una alternativa compatible.</p>
        </section>
      )}
      {plan.steps.map(step => (
        <article className="record" key={step.title}>
          <div className="record-body">
            <small>{step.time}</small>
            <h3>{step.title}</h3>
            <p>{step.detail}</p>
            {step.title.startsWith('Proyecto Palmita') && <PlaceLink url={trip.records.find(r => r.id === 'palmitas')!.googleMapsUrl!} />}
            {step.title.startsWith('El Mirador ·') && <PlaceLink url={trip.records.find(r => r.id === 'mirador')!.googleMapsUrl!} />}
            {step.title.startsWith('El Mirador ·') && <a href="https://www.guaycura.com/restaurantes/el-mirador-restaurante" target="_blank" rel="noreferrer">Consultar restaurante y carta</a>}
          </div>
        </article>
      ))}
      {selected === '2026-12-20' && <ReturnStay trip={trip} />}
      {selected === '2026-12-19' && (
        <details className="tour-details">
          <summary>Balandra opcional y alternativas</summary>
          <p>Los dos brazaletes siguen pagados. Balandra queda fuera del plan principal para priorizar Todos Santos y el atardecer.</p>
          {trip.localPlans.find(p => p.date === selected)?.options.map(o => (
            <p key={o.title}><strong>{o.title}</strong><br />{o.detail}</p>
          ))}
        </details>
      )}
      <details className="tour-details">
        <summary>Consultar distancias y rutas</summary>
        {trip.transfers.filter(t => t.date === selected && t.active !== false).map(t => (
          <p key={t.id}>
            <strong>{t.origin} → {t.destination}</strong><br />
            {(t.distanceMeters / 1000).toFixed(1)} km · prever {t.planningMinutesMin}–{t.planningMinutesMax} min.{' '}
            <a href={t.sourceUrl} target="_blank" rel="noreferrer">Ver cálculo de ruta</a><br />
            {t.note}
          </p>
        ))}
        <p>Son tiempos estimados, sin tráfico en vivo. Revisar la ruta y el acceso exacto antes de salir.</p>
      </details>
    </>
  );
}

