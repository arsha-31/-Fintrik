'use client';

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { X, Target } from 'lucide-react';

const GOAL_COLORS = ['#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#EC4899'];
const GOAL_ICONS = ['🎯', '💻', '🏠', '✈️', '🚗', '📚', '💍', '🛡️', '🎓', '🏋️'];

export default function AddGoalModal() {
  const { isAddGoalModalOpen, closeAddGoalModal, addGoal } = useStore();

  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [current, setCurrent] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('🎯');
  const [selectedColor, setSelectedColor] = useState('#8B5CF6');

  if (!isAddGoalModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !target) return;

    addGoal({
      goal_name: name.trim(),
      target_amount: Number(target),
      current_amount: Number(current) || 0,
      icon: selectedIcon,
      color: selectedColor,
    });

    // Reset form
    setName('');
    setTarget('');
    setCurrent('');
    setSelectedIcon('🎯');
    setSelectedColor('#8B5CF6');
    closeAddGoalModal();
  };

  return (
    <div className="modal-backdrop" onClick={closeAddGoalModal}>
      <div
        className="glass-card p-6 w-full max-w-md mx-4 animate-slide-up"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'linear-gradient(135deg, rgba(20,25,40,0.98), rgba(15,18,30,0.98))',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Target size={18} className="text-accent" />
            <h3 className="text-lg font-semibold">New Savings Goal</h3>
          </div>
          <button
            onClick={closeAddGoalModal}
            className="text-muted hover:text-foreground transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Goal Name */}
          <div>
            <label className="text-xs text-muted font-medium block mb-1.5">
              Goal Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., New MacBook Pro"
              className="w-full px-3 py-2.5 rounded-xl bg-surface border border-border text-sm placeholder:text-muted/50 focus:outline-none focus:border-accent transition-colors"
              required
            />
          </div>

          {/* Target Amount */}
          <div>
            <label className="text-xs text-muted font-medium block mb-1.5">
              Target Amount (₹)
            </label>
            <input
              type="number"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              placeholder="200000"
              className="w-full px-3 py-2.5 rounded-xl bg-surface border border-border text-sm placeholder:text-muted/50 focus:outline-none focus:border-accent transition-colors tabular-nums"
              required
              min={1}
            />
          </div>

          {/* Current Saved */}
          <div>
            <label className="text-xs text-muted font-medium block mb-1.5">
              Already Saved (₹)
            </label>
            <input
              type="number"
              value={current}
              onChange={(e) => setCurrent(e.target.value)}
              placeholder="0"
              className="w-full px-3 py-2.5 rounded-xl bg-surface border border-border text-sm placeholder:text-muted/50 focus:outline-none focus:border-accent transition-colors tabular-nums"
              min={0}
            />
          </div>

          {/* Icon Picker */}
          <div>
            <label className="text-xs text-muted font-medium block mb-1.5">
              Icon
            </label>
            <div className="flex gap-2 flex-wrap">
              {GOAL_ICONS.map((icon) => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => setSelectedIcon(icon)}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center text-base transition-all cursor-pointer ${
                    selectedIcon === icon
                      ? 'bg-accent/20 ring-2 ring-accent'
                      : 'bg-surface hover:bg-surface-hover'
                  }`}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Color Picker */}
          <div>
            <label className="text-xs text-muted font-medium block mb-1.5">
              Color
            </label>
            <div className="flex gap-2">
              {GOAL_COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={`w-8 h-8 rounded-full transition-all cursor-pointer ${
                    selectedColor === color ? 'ring-2 ring-white ring-offset-2 ring-offset-[#0B0F1A] scale-110' : ''
                  }`}
                  style={{ background: color }}
                />
              ))}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="glow-btn w-full py-3 mt-2 text-sm"
          >
            Create Goal
          </button>
        </form>
      </div>
    </div>
  );
}
