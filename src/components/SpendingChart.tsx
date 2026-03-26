'use client';

import { monthlySpending, formatCurrency } from '@/lib/mockData';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export default function SpendingChart() {
  const total = monthlySpending.reduce((sum, c) => sum + c.amount, 0);

  return (
    <div className="glass-card p-6">
      <h3 className="text-sm font-medium text-muted tracking-wide uppercase mb-4">
        Spending by Category
      </h3>

      <div className="flex gap-4 items-center">
        {/* Donut chart */}
        <div className="w-36 h-36 shrink-0 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={monthlySpending}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={60}
                paddingAngle={3}
                dataKey="amount"
                stroke="none"
              >
                {monthlySpending.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: '#1A1F2E',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: '#E8ECF4',
                }}
                formatter={(value: number) => [formatCurrency(value)]}
              />
            </PieChart>
          </ResponsiveContainer>
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-xs text-muted">Total</span>
            <span className="text-sm font-bold">{formatCurrency(total)}</span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 space-y-2">
          {monthlySpending.map((cat) => (
            <div key={cat.category} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ background: cat.fill }}
                />
                <span className="text-muted">{cat.category}</span>
              </div>
              <span className="font-medium tabular-nums">
                {formatCurrency(cat.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
