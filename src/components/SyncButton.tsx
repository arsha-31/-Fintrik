'use client';

import { useStore } from '@/store/useStore';
import { Wifi, X } from 'lucide-react';

export default function SyncButton() {
  const { isSyncing, syncProgress, syncResult, startSync, clearSync } = useStore();

  return (
    <div>
      <button
        onClick={startSync}
        disabled={isSyncing}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-xl border border-border bg-surface hover:bg-surface-hover transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <Wifi size={16} className={isSyncing ? 'pulse-glow text-accent' : ''} />
        <span>{isSyncing ? 'Scanning SMS...' : 'Sync Accounts'}</span>
      </button>

      {isSyncing && (
        <div className="mt-3 animate-fade-in">
          <div className="flex justify-between text-xs text-muted mb-1.5">
            <span>Scanning messages...</span>
            <span className="tabular-nums">{Math.round(syncProgress)}%</span>
          </div>
          <div className="progress-bar-track">
            <div
              className="progress-bar-fill"
              style={{
                width: `${syncProgress}%`,
                background: 'linear-gradient(90deg, #6C5CE7, #A29BFE)',
                boxShadow: '0 0 12px rgba(108, 92, 231, 0.4)',
              }}
            />
          </div>
        </div>
      )}

      {syncResult && (
        <div className="mt-3 p-3 rounded-xl bg-[rgba(0,214,143,0.08)] border border-[rgba(0,214,143,0.2)] animate-slide-up flex items-center justify-between">
          <p className="text-sm text-success">{syncResult}</p>
          <button
            onClick={clearSync}
            className="text-muted hover:text-foreground transition-colors cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
