import type { TripData } from './model';
import { budgetProjection } from './domain';
const money=(n:number)=>new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN'}).format(n);
export function BudgetOverview({trip,onNavigate}:{trip:TripData;onNavigate?:()=>void}) {
  const b=budgetProjection(trip);
  const Card=onNavigate?'button':'article';
  return <section className="budget-overview" aria-label="Totales actuales del viaje"><div className="stats budget"><Card className={onNavigate?"stat-link":undefined} onClick={onNavigate}><span>Plan principal · sin tour del domingo</span><strong>{money(b.base)}</strong><p>Reservas + gastos presupuestados</p></Card><Card className={onNavigate?"stat-link":undefined} onClick={onNavigate}><span>Con tour opcional del domingo</span><strong>{money(b.withOptional)}</strong><p>Incluye {money(b.optional)} para ambos · por decidir</p></Card><Card className={onNavigate?"stat-link":undefined} onClick={onNavigate}><span>Pagado en reservas vigentes</span><strong>{money(b.paid)}</strong><p>Reservas por pagar: {money(b.confirmedBalance)}</p></Card></div><p className="muted">Proyecciones parciales, no saldos por pagar. Aún faltan gastos sin importe: tarde/cena del 18 (Wine Cellar, playa o Zopilote), otras comidas, imprevistos y posible noche en Hampton (sin precio) al regresar a BJX.</p>{onNavigate&&<button className="gallery-copy" onClick={onNavigate}>Ver desglose en Presupuesto</button>}</section>;
}
