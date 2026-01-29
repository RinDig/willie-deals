import { STATUSES } from '../data/mockDeals';

const colorMap = {
  'status-submitted': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  'status-review': 'bg-violet-500/20 text-violet-400 border-violet-500/30',
  'status-approved': 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  'status-listed': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  'status-contract': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  'status-title': 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  'status-closed': 'bg-gray-500/20 text-gray-400 border-gray-500/30',
};

export default function StatusBadge({ status }) {
  const statusInfo = STATUSES[status];
  if (!statusInfo) return null;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${colorMap[statusInfo.color]}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-80" />
      {statusInfo.label}
    </span>
  );
}
