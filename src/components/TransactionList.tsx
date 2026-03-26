'use client';

import { transactions, formatCurrencyFull } from '@/lib/mockData';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';

export default function TransactionList() {
  const sortedTxns = [...transactions].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    const now = new Date();
    const diff = now.getTime() - d.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold">Recent Transactions</h3>
        <button className="text-xs text-muted hover:text-foreground transition-colors cursor-pointer">
          View All →
        </button>
      </div>

      <div className="space-y-1">
        {sortedTxns.map((txn, i) => (
          <div
            key={txn.id}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-surface-hover transition-all cursor-pointer group"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            {/* Icon */}
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg bg-surface shrink-0">
              {txn.icon}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium truncate">{txn.merchant}</span>
                {txn.is_transfer && <span className="transfer-badge">Transfer</span>}
              </div>
              <div className="flex items-center gap-2 text-xs text-muted">
                <span>{txn.category}</span>
                <span>·</span>
                <span>{formatDate(txn.created_at)}</span>
              </div>
            </div>

            {/* Amount */}
            <div className="text-right shrink-0 flex items-center gap-1">
              {txn.type === 'credit' ? (
                <ArrowDownLeft size={14} className="text-success" />
              ) : (
                <ArrowUpRight size={14} className="text-danger" />
              )}
              <span
                className={`text-sm font-semibold tabular-nums ${
                  txn.type === 'credit' ? 'text-success' : 'text-foreground'
                }`}
              >
                {txn.type === 'credit' ? '+' : ''}
                {formatCurrencyFull(txn.amount)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
