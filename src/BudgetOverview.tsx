import type { TripData } from './model';
import { budgetProjection } from './domain';
const money=(n:number)=>new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN'}).format(n);
export function BudgetOverview({trip}:{trip:TripData}) {
  const b=budgetProjection(trip);
  return <section className="budget-overview" aria-label="Totales actuales del viaje"><div className="stats budget"><article><span>Plan principal · sin tour del domingo</span><strong>{money(b.base)}</strong><p>Reservas + gastos presupuestados</p></article><article><span>Con tour opcional del domingo</span><strong>{money(b.withOptional)}</strong><p>Incluye {money(b.optional)} para ambos · por decidir</p></article><article><span>Pagado en reservas vigentes</span><strong>{money(b.paid)}</strong><p>Saldo real por pagar: {money(b.confirmedBalance)}</p></article></div><p className="muted">Proyecciones parciales, no saldos por pagar. Aún faltan gastos sin importe: Zopilote, otras comidas, imprevistos y posible pernocta al regresar a BJX.</p></section>;
}
