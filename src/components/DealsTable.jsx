import StatusBadge from './StatusBadge';
import { formatCurrency, formatShortDate } from '../lib/utils';
import { getSpread, getDaysActive } from '../data/mockDeals';

export default function DealsTable({ deals, onSelectDeal }) {
  if (deals.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-[var(--color-bg-card)] flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-[var(--color-text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
        </div>
        <p className="text-[var(--color-text-secondary)] font-medium">No deals found</p>
        <p className="text-[var(--color-text-muted)] text-sm mt-1">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-[var(--color-border)]">
            <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              Property
            </th>
            <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              Status
            </th>
            <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              Wholesaler
            </th>
            <th className="text-right py-3 px-4 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              Contract
            </th>
            <th className="text-right py-3 px-4 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              List Price
            </th>
            <th className="text-right py-3 px-4 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              Spread
            </th>
            <th className="text-center py-3 px-4 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              Days
            </th>
          </tr>
        </thead>
        <tbody>
          {deals.map((deal, index) => {
            const spread = getSpread(deal);
            const daysActive = getDaysActive(deal);

            return (
              <tr
                key={deal.id}
                onClick={() => onSelectDeal(deal)}
                className="border-b border-[var(--color-border-subtle)] hover:bg-[var(--color-bg-hover)] cursor-pointer transition-colors duration-150 animate-fade-in opacity-0"
                style={{ animationDelay: `${index * 0.03}s`, animationFillMode: 'forwards' }}
              >
                <td className="py-4 px-4">
                  <div>
                    <p className="font-medium text-[var(--color-text-primary)]">{deal.address}</p>
                    <p className="text-sm text-[var(--color-text-muted)]">
                      {deal.city} • {deal.propertyType}
                      {deal.beds && ` • ${deal.beds}bd/${deal.baths}ba`}
                    </p>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <StatusBadge status={deal.status} />
                </td>
                <td className="py-4 px-4">
                  <p className="text-[var(--color-text-secondary)]">{deal.wholesaler.name}</p>
                </td>
                <td className="py-4 px-4 text-right">
                  <span className="font-mono text-[var(--color-text-primary)]">
                    {formatCurrency(deal.contractPrice)}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <span className="font-mono text-[var(--color-text-secondary)]">
                    {formatCurrency(deal.listPrice)}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  {spread !== null ? (
                    <span className="font-mono font-semibold text-emerald-400">
                      +{formatCurrency(spread)}
                    </span>
                  ) : (
                    <span className="text-[var(--color-text-muted)]">—</span>
                  )}
                </td>
                <td className="py-4 px-4 text-center">
                  <span className="font-mono text-sm text-[var(--color-text-muted)]">
                    {daysActive}d
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
