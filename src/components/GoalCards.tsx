'use client';

import { useStore } from '@/store/useStore';
import { formatCurrency } from '@/lib/mockData';
import { Plus, Target } from 'lucide-react';

export default function GoalCards() {
  const { goals, openAddGoalModal } = useStore();

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-muted tracking-wide uppercase">
          Savings Goals
        </h3>
        <button
          onClick={openAddGoalModal}
          className="flex items-center gap-1 text-xs font-medium text-accent hover:text-foreground transition-colors cursor-pointer"
        >
          <Plus size={14} />
          Add Goal
        </button>
      </div>

      <div className="space-y-4">
        {goals.map((goal) => {
          const progress = Math.min(
            (goal.current_amount / goal.target_amount) * 100,
            100
          );

          return (
            <div key={goal.id} className="group">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-lg">{goal.icon}</span>
                <div className="flex-1">
                  <div className="flex justify-between items-baseline">
                    <span className="text-sm font-medium">{goal.goal_name}</span>
                    <span className="text-xs text-muted tabular-nums">
                      {progress.toFixed(0)}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="progress-bar-track">
                <div
                  className="progress-bar-fill"
                  style={{
                    width: `${progress}%`,
                    background: `linear-gradient(90deg, ${goal.color}, ${goal.color}CC)`,
                    boxShadow: `0 0 12px ${goal.color}40`,
                  }}
                />
              </div>

              <div className="flex justify-between text-xs text-muted mt-1.5">
                <span>{formatCurrency(goal.current_amount)}</span>
                <span>{formatCurrency(goal.target_amount)}</span>
              </div>
            </div>
          );
        })}

        {goals.length === 0 && (
          <div className="text-center py-8 text-muted">
            <Target size={32} className="mx-auto mb-2 opacity-40" />
            <p className="text-sm">No goals yet. Add one to start tracking!</p>
          </div>
        )}
      </div>
    </div>
  );
}
