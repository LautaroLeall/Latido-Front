import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { SectionLabel } from '../components/PanelBits';
import { formatRelative } from '../../../lib/utils';

/**
 * Comparativa por sucursal: cuántas opiniones, promedio y alertas de cada una.
 * Tocar una fila filtra todo el panel por esa sucursal.
 */
export default function BranchBreakdown({ items, loading, days, selectedId, onSelect }) {
  if (loading && !items.length) {
    return <div className="h-28 bg-paper-dim border border-line-gray animate-pulse" />;
  }
  if (items.length < 2) return null;

  const maxTotal = Math.max(1, ...items.map(b => Number(b.total || 0)));

  return (
    <div className="bg-paper border border-line-gray p-4 min-w-0">
      <SectionLabel right={<span className="font-mono text-[11px] text-muted">Últimos {days} días</span>}>
        Opiniones por sucursal
      </SectionLabel>
      <ul className="divide-y divide-dashed divide-line-gray">
        {items.map(b => {
          const total = Number(b.total || 0);
          const low = Number(b.low || 0);
          const avg = b.avg !== null && b.avg !== undefined ? Number(b.avg) : null;
          const selected = selectedId === b.branch_id;
          const avgTone = avg === null ? 'text-muted' : avg >= 4 ? 'text-teal' : avg >= 3 ? 'text-amber-ink' : 'text-alert-red';
          return (
            <li key={b.branch_id}>
              <button
                type="button"
                onClick={() => onSelect(selected ? null : b.branch_id)}
                aria-pressed={selected}
                title={selected ? 'Ver todas las sucursales' : `Ver solo ${b.name}`}
                className={`w-full text-left py-2.5 px-2 -mx-2 grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 cursor-pointer transition-colors ${selected ? 'bg-paper-dim' : 'hover:bg-paper-dim/60'}`}
              >
                <span className="min-w-0">
                  <span className={`block text-sm truncate ${selected ? 'font-bold' : 'font-semibold'}`}>{b.name}</span>
                  <span className="block font-mono text-[11px] text-muted truncate">
                    {Number(b.active_supports || 0) === 0
                      ? 'Sin soporte activo'
                      : `${b.active_supports} soporte${Number(b.active_supports) > 1 ? 's' : ''}`}
                    {b.last_at ? ` · última ${formatRelative(b.last_at)}` : ' · sin opiniones aún'}
                  </span>
                </span>
                <span className="hidden sm:block h-2.5 bg-paper-dim border border-line-gray" aria-hidden="true">
                  <span className="block h-full bg-ink/70" style={{ width: `${Math.round((total / maxTotal) * 100)}%` }} />
                </span>
                <span className="font-mono text-xs text-right tabular-nums whitespace-nowrap">
                  <strong className="text-sm">{total}</strong>
                  <span className="text-muted"> op.</span>
                  <span className={`ml-2 font-bold ${avgTone}`}>{avg !== null ? `${avg.toFixed(1)}★` : '—'}</span>
                  {low > 0 && (
                    <span className="ml-2 inline-flex items-center gap-0.5 text-alert-red align-middle" title={`${low} calificaciones bajas`}>
                      <span>{low}</span>
                      <AlertTriangle size={11} className="shrink-0" aria-hidden="true" />
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
