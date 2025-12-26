import create from 'zustand';

type Node = {
  id: string;
  title: string;
  score?: number;
  timeLabel?: string;
};

type TimelineState = {
  nodes: Node[];
  focusedId?: string;
  setNodes: (n: Node[]) => void;
  focusNode: (id?: string) => void;
};

export const useTimelineStore = create<TimelineState>((set) => ({
  nodes: [],
  focusedId: undefined,
  setNodes: (nodes) => set({ nodes }),
  focusNode: (id) => set({ focusedId: id })
}));