import create from 'zustand';

type UiState = {
  fabMode: 'idle' | 'active' | 'thinking';
  composerOpen: boolean;
  tooltipVisible: boolean;
  setFabMode: (m: UiState['fabMode']) => void;
  setComposerOpen: (v: boolean) => void;
  setTooltipVisible: (v: boolean) => void;
};

export const useUiStore = create<UiState>((set) => ({
  fabMode: 'idle',
  composerOpen: false,
  tooltipVisible: false,
  setFabMode: (fabMode) => set({ fabMode }),
  setComposerOpen: (composerOpen) => set({ composerOpen }),
  setTooltipVisible: (tooltipVisible) => set({ tooltipVisible }),
}));