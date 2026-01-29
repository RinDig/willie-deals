import { useState, useEffect } from 'react';
import StatusBadge from './StatusBadge';
import { formatCurrency, formatDate } from '../lib/utils';
import { getSpread, getDaysActive, STATUS_ORDER, STATUSES } from '../data/mockDeals';

export default function DealDetail({ deal, onClose, onUpdateNotes }) {
  const [notes, setNotes] = useState(deal?.notes || '');
  const [showSaved, setShowSaved] = useState(false);

  useEffect(() => {
    if (deal) {
      setNotes(deal.notes || '');
    }
  }, [deal]);

  if (!deal) return null;

  const spread = getSpread(deal);
  const daysActive = getDaysActive(deal);
  const currentStatusIndex = STATUS_ORDER.indexOf(deal.status);

  const handleNotesChange = (e) => {
    setNotes(e.target.value);
  };

  const handleSaveNotes = () => {
    onUpdateNotes(deal.id, notes);
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 2000);
  };

  const timeline = [
    { label: 'Submitted', date: deal.submittedDate, status: 'submitted' },
    { label: 'Comp Completed', date: deal.compCompletedDate, status: 'comp_review' },
    { label: 'Listed', date: deal.listedDate, status: 'listed' },
    { label: 'Under Contract', date: deal.underContractDate, status: 'under_contract' },
    { label: 'Closing', date: deal.closingDate, status: 'closed' },
  ];

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-fade-in"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed top-0 right-0 h-full w-full max-w-lg bg-[var(--color-bg-card)] border-l border-[var(--color-border)] z-50 overflow-y-auto animate-slide-in-right shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-[var(--color-bg-card)] border-b border-[var(--color-border)] px-6 py-4 flex items-center justify-between z-10">
          <div>
            <h2 className="text-lg font-bold text-[var(--color-text-primary)]">{deal.address}</h2>
            <p className="text-sm text-[var(--color-text-muted)]">{deal.city}, FL</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[var(--color-bg-hover)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Status & Quick Stats */}
          <div className="flex items-center justify-between">
            <StatusBadge status={deal.status} />
            <span className="text-sm text-[var(--color-text-muted)]">{daysActive} days active</span>
          </div>

          {/* Price Cards */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)]">
              <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)] mb-1">Contract</p>
              <p className="font-mono text-lg font-semibold text-[var(--color-text-primary)]">
                {formatCurrency(deal.contractPrice)}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)]">
              <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)] mb-1">List Price</p>
              <p className="font-mono text-lg font-semibold text-[var(--color-text-primary)]">
                {formatCurrency(deal.listPrice)}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
              <p className="text-xs uppercase tracking-wider text-emerald-400 mb-1">Spread</p>
              <p className="font-mono text-lg font-bold text-emerald-400">
                {spread ? `+${formatCurrency(spread)}` : '—'}
              </p>
            </div>
          </div>

          {/* Property Details */}
          <div className="p-4 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)]">
            <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-3">Property Details</h3>
            <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
              <div>
                <span className="text-[var(--color-text-muted)]">Type</span>
                <p className="text-[var(--color-text-primary)]">{deal.propertyType}</p>
              </div>
              {deal.beds && (
                <div>
                  <span className="text-[var(--color-text-muted)]">Beds / Baths</span>
                  <p className="text-[var(--color-text-primary)]">{deal.beds} / {deal.baths}</p>
                </div>
              )}
              {deal.sqft && (
                <div>
                  <span className="text-[var(--color-text-muted)]">Sq. Ft.</span>
                  <p className="font-mono text-[var(--color-text-primary)]">{deal.sqft.toLocaleString()}</p>
                </div>
              )}
            </div>
          </div>

          {/* Parties */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Parties</h3>

            {/* Wholesaler */}
            <div className="p-4 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-violet-500/20 flex items-center justify-center">
                  <span className="text-violet-400 font-semibold text-sm">
                    {deal.wholesaler.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">{deal.wholesaler.name}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">Wholesaler</p>
                </div>
                <a
                  href={`tel:${deal.wholesaler.phone}`}
                  className="p-2 rounded-lg hover:bg-[var(--color-bg-hover)] text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Seller */}
            <div className="p-4 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                  <span className="text-blue-400 font-semibold text-sm">
                    {deal.seller.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">{deal.seller.name}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">Seller</p>
                </div>
                <a
                  href={`tel:${deal.seller.phone}`}
                  className="p-2 rounded-lg hover:bg-[var(--color-bg-hover)] text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Buyer (if exists) */}
            {deal.buyer && (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <span className="text-emerald-400 font-semibold text-sm">
                      {deal.buyer.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[var(--color-text-primary)]">{deal.buyer.name}</p>
                    <p className="text-xs text-emerald-400">Buyer{deal.buyer.agent && ` • Agent: ${deal.buyer.agent}`}</p>
                  </div>
                  <a
                    href={`tel:${deal.buyer.phone}`}
                    className="p-2 rounded-lg hover:bg-emerald-500/20 text-emerald-400 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Timeline */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-3">Timeline</h3>
            <div className="space-y-0">
              {timeline.map((item, index) => {
                const isCompleted = item.date !== null;
                const isCurrent = deal.status === item.status;

                return (
                  <div key={item.label} className="flex items-start gap-3">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-3 h-3 rounded-full border-2 ${
                          isCompleted
                            ? 'bg-emerald-400 border-emerald-400'
                            : isCurrent
                            ? 'bg-[var(--color-accent)] border-[var(--color-accent)] animate-pulse'
                            : 'bg-transparent border-[var(--color-border)]'
                        }`}
                      />
                      {index < timeline.length - 1 && (
                        <div
                          className={`w-0.5 h-8 ${
                            isCompleted ? 'bg-emerald-400/50' : 'bg-[var(--color-border)]'
                          }`}
                        />
                      )}
                    </div>
                    <div className="flex-1 pb-4">
                      <p
                        className={`text-sm ${
                          isCompleted || isCurrent
                            ? 'text-[var(--color-text-primary)]'
                            : 'text-[var(--color-text-muted)]'
                        }`}
                      >
                        {item.label}
                      </p>
                      <p className="text-xs text-[var(--color-text-muted)]">
                        {item.date ? formatDate(item.date) : '—'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Notes */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Notes</h3>
              {showSaved && (
                <span className="text-xs text-emerald-400 animate-fade-in">Saved!</span>
              )}
            </div>
            <textarea
              value={notes}
              onChange={handleNotesChange}
              onBlur={handleSaveNotes}
              placeholder="Add notes about this deal..."
              rows={4}
              className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-all duration-200 resize-none"
            />
          </div>
        </div>
      </div>
    </>
  );
}
