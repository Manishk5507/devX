import { create } from 'zustand';

type Quality = 'low' | 'high';

interface UIState {
  enable3D: boolean;
  quality: Quality;
  effects: boolean;
  toggle3D: () => void;
  setQuality: (q: Quality) => void;
  toggleEffects: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  enable3D: true,
  quality: 'high',
  effects: true,
  toggle3D: () => set((s) => ({ enable3D: !s.enable3D })),
  setQuality: (q) => set({ quality: q }),
  toggleEffects: () => set((s) => ({ effects: !s.effects })),
}));

export default useUIStore;
