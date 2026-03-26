import { create } from 'zustand';
import { Goal, goals as initialGoals, mockInsights } from '@/lib/mockData';

interface FintrikStore {
  // Goals
  goals: Goal[];
  addGoal: (goal: Omit<Goal, 'id' | 'status'>) => void;

  // Modal state
  isAddGoalModalOpen: boolean;
  openAddGoalModal: () => void;
  closeAddGoalModal: () => void;

  // Analyze button state
  isAnalyzing: boolean;
  analysisResult: string | null;
  startAnalysis: () => void;
  clearAnalysis: () => void;

  // Sync button state
  isSyncing: boolean;
  syncProgress: number;
  syncResult: string | null;
  startSync: () => void;
  clearSync: () => void;
}

export const useStore = create<FintrikStore>((set, get) => ({
  // Goals
  goals: initialGoals,
  addGoal: (goalData) => {
    const newGoal: Goal = {
      ...goalData,
      id: `goal-${Date.now()}`,
      status: 'active',
    };
    set((state) => ({ goals: [...state.goals, newGoal] }));
  },

  // Modal state
  isAddGoalModalOpen: false,
  openAddGoalModal: () => set({ isAddGoalModalOpen: true }),
  closeAddGoalModal: () => set({ isAddGoalModalOpen: false }),

  // Analyze
  isAnalyzing: false,
  analysisResult: null,
  startAnalysis: () => {
    set({ isAnalyzing: true, analysisResult: null });
    setTimeout(() => {
      const insight = mockInsights[Math.floor(Math.random() * mockInsights.length)];
      set({ isAnalyzing: false, analysisResult: insight });
    }, 2000);
  },
  clearAnalysis: () => set({ analysisResult: null }),

  // Sync
  isSyncing: false,
  syncProgress: 0,
  syncResult: null,
  startSync: () => {
    set({ isSyncing: true, syncProgress: 0, syncResult: null });
    const interval = setInterval(() => {
      const currentProgress = get().syncProgress;
      if (currentProgress >= 100) {
        clearInterval(interval);
        set({
          isSyncing: false,
          syncProgress: 100,
          syncResult: '✅ Scan complete! 3 new transactions found.',
        });
      } else {
        set({ syncProgress: Math.min(currentProgress + Math.random() * 15 + 5, 100) });
      }
    }, 200);
  },
  clearSync: () => set({ syncResult: null, syncProgress: 0 }),
}));
