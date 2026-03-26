'use client';

import { userProfile, transactions, formatCurrency } from '@/lib/mockData';

export default function BurnRateGauge() {
  const totalSpent = transactions
    .filter((t) => t.amount < 0 && !t.is_transfer)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const budget = userProfile.monthly_budget;
  const percentage = Math.min((totalSpent / budget) * 100, 100);
  const remaining = budget - totalSpent;

  // Gauge angle: 0% = -90deg (left), 100% = 90deg (right)
  const gaugeAngle = -90 + (percentage / 100) * 180;

  const getStatusColor = () => {
    if (percentage < 50) return '#00D68F';
    if (percentage < 75) return '#FBBF24';
    return '#FF5C5C';
  };

  const getStatusLabel = () => {
    if (percentage < 50) return 'On Track';
    if (percentage < 75) return 'Watch Out';
    return 'Over Budget';
  };

  const color = getStatusColor();

  return (
    <div className="glass-card p-6 flex flex-col items-center">
      <h3 className="text-sm font-medium text-muted tracking-wide uppercase mb-4 self-start">
        Monthly Burn Rate
      </h3>

      {/* Gauge SVG */}
      <div className="relative w-44 h-24 mb-3">
        <svg viewBox="0 0 200 110" className="w-full h-full">
          {/* Background arc */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="14"
            strokeLinecap="round"
          />
          {/* Colored arc */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke={color}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={`${(percentage / 100) * 251.2} 251.2`}
            style={{
              filter: `drop-shadow(0 0 8px ${color}50)`,
              transition: 'stroke-dasharray 1s ease-out',
            }}
          />
          {/* Needle */}
          <g
            transform={`rotate(${gaugeAngle}, 100, 100)`}
            style={{ transition: 'transform 1s ease-out' }}
          >
            <line
              x1="100"
              y1="100"
              x2="100"
              y2="35"
              stroke={color}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="100" cy="100" r="5" fill={color} />
            <circle cx="100" cy="100" r="3" fill="#0B0F1A" />
          </g>
        </svg>

        {/* Center text */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
          <div className="text-xl font-bold tabular-nums" style={{ color }}>
            {percentage.toFixed(0)}%
          </div>
        </div>
      </div>

      {/* Status */}
      <div
        className="text-xs font-semibold px-3 py-1 rounded-full mb-3"
        style={{
          background: `${color}18`,
          color,
        }}
      >
        {getStatusLabel()}
      </div>

      {/* Info */}
      <div className="w-full space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted">Spent</span>
          <span className="font-medium">{formatCurrency(totalSpent)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Budget</span>
          <span className="font-medium">{formatCurrency(budget)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Remaining</span>
          <span
            className="font-semibold"
            style={{ color: remaining >= 0 ? '#00D68F' : '#FF5C5C' }}
          >
            {formatCurrency(remaining)}
          </span>
        </div>
      </div>
    </div>
  );
}
