'use client';

import { accounts, formatCurrency } from '@/lib/mockData';
import { CreditCard, Landmark, TrendingUp } from 'lucide-react';

const typeIcons = {
  savings: Landmark,
  credit_card: CreditCard,
  investment: TrendingUp,
};

const typeLabels = {
  savings: 'Savings Account',
  credit_card: 'Credit Card',
  investment: 'Investment',
};

export default function AccountCards() {
  return (
    <div className="glass-card p-6">
      <h3 className="text-sm font-medium text-muted tracking-wide uppercase mb-4">
        Linked Accounts
      </h3>

      <div className="space-y-3">
        {accounts.map((acc) => {
          const Icon = typeIcons[acc.type];
          const isNegative = acc.current_balance < 0;

          return (
            <div
              key={acc.id}
              className="flex items-center gap-3 p-3 rounded-xl bg-surface hover:bg-surface-hover transition-all cursor-pointer group"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: `${acc.color}18` }}
              >
                <Icon size={18} style={{ color: acc.color }} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium">{acc.account_name}</div>
                <div className="text-xs text-muted">
                  {typeLabels[acc.type]} · ****{acc.last_4}
                </div>
              </div>

              <div className="text-right">
                <div
                  className="text-sm font-semibold tabular-nums"
                  style={{ color: isNegative ? '#FF5C5C' : '#E8ECF4' }}
                >
                  {formatCurrency(acc.current_balance)}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
