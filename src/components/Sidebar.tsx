'use client';

import {
  LayoutDashboard,
  CreditCard,
  Target,
  TrendingUp,
  MessageSquare,
  Settings,
  Shield,
  LogOut,
} from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: CreditCard, label: 'Accounts', active: false },
  { icon: TrendingUp, label: 'Analytics', active: false },
  { icon: Target, label: 'Goals', active: false },
  { icon: MessageSquare, label: 'AI Coach', active: false },
  { icon: Settings, label: 'Settings', active: false },
];

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen flex flex-col border-r border-border bg-[rgba(255,255,255,0.01)] px-3 py-6 shrink-0 sticky top-0">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-3 mb-8">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#6C5CE7] to-[#A29BFE] flex items-center justify-center">
          <Shield size={18} className="text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight gradient-text">Fintrik</h1>
          <p className="text-[10px] text-muted -mt-0.5 tracking-widest uppercase">
            Wealth Assistant
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                item.active
                  ? 'bg-accent/10 text-accent'
                  : 'text-muted hover:text-foreground hover:bg-surface-hover'
              }`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
              {item.active && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-accent" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Profile */}
      <div className="mt-auto px-3 pt-4 border-t border-border">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6C5CE7] to-[#A29BFE] flex items-center justify-center text-xs font-bold text-white">
            AK
          </div>
          <div>
            <p className="text-sm font-medium">Athar Khan</p>
            <p className="text-[10px] text-muted">Free Plan</p>
          </div>
        </div>
        <button className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs text-muted hover:text-danger transition-colors cursor-pointer">
          <LogOut size={14} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
