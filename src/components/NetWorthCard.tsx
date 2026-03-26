'use client';

import { TrendingUp, TrendingDown } from 'lucide-react';
import { accounts, formatCurrency, netWorthTrend } from '@/lib/mockData';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';

export default function NetWorthCard() {
  const assets = accounts
    .filter((a) => a.current_balance > 0)
    .reduce((sum, a) => sum + a.current_balance, 0);

  const liabilities = accounts
    .filter((a) => a.current_balance < 0)
    .reduce((sum, a) => sum + Math.abs(a.current_balance), 0);

  const netWorth = assets - liabilities;
  const prevNet = netWorthTrend[netWorthTrend.length - 2]?.net ?? netWorth;
  const change = netWorth - prevNet;
  const changePercent = ((change / prevNet) * 100).toFixed(1);
  const isPositive = change >= 0;

  return (
    <div className="glass-card p-6 relative overflow-hidden">
      {/* Background gradient orb */}
      <div
        className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #6C5CE7, transparent)' }}
      />

      <div className="flex items-center justify-between mb-1">
        <span className="text-sm text-muted font-medium tracking-wide uppercase">
          Net Worth
        </span>
        <div
          className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
            isPositive
              ? 'bg-[rgba(0,214,143,0.12)] text-success'
              : 'bg-[rgba(255,92,92,0.12)] text-danger'
          }`}
        >
          {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {isPositive ? '+' : ''}
          {changePercent}%
        </div>
      </div>

      <h2 className="text-3xl font-bold tracking-tight mb-1">
        <span className="gradient-text">{formatCurrency(netWorth)}</span>
      </h2>

      <div className="flex gap-4 text-xs text-muted mb-4">
        <span>
          Assets:{' '}
          <span className="text-success font-medium">{formatCurrency(assets)}</span>
        </span>
        <span>
          Liabilities:{' '}
          <span className="text-danger font-medium">{formatCurrency(liabilities)}</span>
        </span>
      </div>

      {/* Sparkline */}
      <div className="h-16 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={netWorthTrend}>
            <defs>
              <linearGradient id="netGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6C5CE7" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#6C5CE7" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Tooltip
              contentStyle={{
                background: '#1A1F2E',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                fontSize: '12px',
                color: '#E8ECF4',
              }}
              formatter={(value: number) => [formatCurrency(value), 'Net Worth']}
            />
            <Area
              type="monotone"
              dataKey="net"
              stroke="#6C5CE7"
              strokeWidth={2}
              fill="url(#netGradient)"
              dot={false}
              activeDot={{ r: 4, fill: '#6C5CE7', stroke: '#fff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
