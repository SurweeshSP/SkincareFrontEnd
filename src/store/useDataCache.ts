import create from 'zustand';

type CacheState = {
  nodes: any[];
  insights: any[];
  setNodes: (n: any[]) => void;
  setInsights: (i: any[]) => void;
};

export const useDataCache = create<CacheState>((set) => ({
  nodes: [],
  insights: [],
  setNodes: (nodes) => set({ nodes }),
  setInsights: (insights) => set({ insights }),
}));