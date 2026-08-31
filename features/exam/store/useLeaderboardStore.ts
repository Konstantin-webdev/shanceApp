// features/exam/store/useLeaderboardStore.ts

import { create } from "zustand";
import { LeaderboardEntry } from "../types/leaderboard";

interface LeaderboardState {
  entries: LeaderboardEntry[];
  loading: boolean;
  error: string | null;
  setEntries: (entries: LeaderboardEntry[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  updateEntryAfterMyResult: (myEntry: LeaderboardEntry) => void;
  clear: () => void;
}

export const useLeaderboardStore = create<LeaderboardState>((set, get) => ({
  entries: [],
  loading: false,
  error: null,

  setEntries: (entries) => {
    const sorted = [...entries].sort((a, b) => b.rating - a.rating);
    set({ entries: sorted, loading: false, error: null });
  },

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error, loading: false }),

  updateEntryAfterMyResult: (myEntry) => {
    const { entries } = get();
    const filtered = entries.filter((e) => e.userId !== myEntry.userId);
    const updated = [...filtered, myEntry];
    updated.sort((a, b) => b.rating - a.rating);
    set({ entries: updated, loading: false, error: null });
  },

  clear: () => set({ entries: [], loading: false, error: null }),
}));
