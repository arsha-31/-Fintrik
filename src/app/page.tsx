'use client';

import Sidebar from '@/components/Sidebar';
import NetWorthCard from '@/components/NetWorthCard';
import TransactionList from '@/components/TransactionList';
import BurnRateGauge from '@/components/BurnRateGauge';
import AccountCards from '@/components/AccountCards';
import GoalCards from '@/components/GoalCards';
import SpendingChart from '@/components/SpendingChart';
import AnalyzeButton from '@/components/AnalyzeButton';
import SyncButton from '@/components/SyncButton';
import AddGoalModal from '@/components/AddGoalModal';
import { Bell, Search } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        {/* Top Bar */}
        <header className="sticky top-0 z-10 backdrop-blur-xl bg-[rgba(11,15,26,0.8)] border-b border-border px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">
              Good Afternoon, <span className="gradient-text">Athar</span> 👋
            </h2>
            <p className="text-xs text-muted mt-0.5">
              Here&apos;s your financial snapshot for March 2026
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative hidden lg:block">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                placeholder="Search transactions..."
                className="pl-9 pr-4 py-2 text-sm rounded-xl bg-surface border border-border focus:outline-none focus:border-accent transition-colors w-56"
              />
            </div>

            {/* Notification */}
            <button className="relative w-9 h-9 rounded-xl bg-surface border border-border flex items-center justify-center hover:bg-surface-hover transition-colors cursor-pointer">
              <Bell size={16} className="text-muted" />
              <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-accent rounded-full flex items-center justify-center">
                <span className="text-[8px] font-bold text-white">2</span>
              </div>
            </button>
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="p-6 space-y-6">
          {/* Row 1: Net Worth + Burn Rate + Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <NetWorthCard />
            </div>
            <BurnRateGauge />
          </div>

          {/* Row 2: Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AnalyzeButton />
            <SyncButton />
          </div>

          {/* Row 3: Accounts + Goals */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AccountCards />
            <GoalCards />
          </div>

          {/* Row 4: Spending Chart + Transactions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <SpendingChart />
            <div className="lg:col-span-2">
              <TransactionList />
            </div>
          </div>
        </div>
      </main>

      {/* Add Goal Modal */}
      <AddGoalModal />
    </div>
  );
}
