import { create } from 'zustand';
import type { Source, Channel, Filters, Node } from '@/types';
import { SortType } from '@/types';
import { invoke } from '@tauri-apps/api/core';

interface MemoryState {
  // State
  sources: Source[];
  channels: Channel[];
  loading: boolean;
  filters?: Filters;
  customSourceIds: Set<number>;
  xtreamSourceIds: Set<number>;
  watchedEpgs: Set<string>;
  trayEnabled: boolean;
  alwaysAskSave: boolean;
  appVersion?: string;
  isContainer: boolean;
  sortState: [number, boolean];
  nodeStack: Node[];
  reachedMax: boolean;
  channelsVisible: boolean;

  // Actions
  setSources: (sources: Source[]) => void;
  setChannels: (channels: Channel[]) => void;
  setLoading: (loading: boolean) => void;
  setFilters: (filters: Filters) => void;
  updateFilters: (updates: Partial<Filters>) => void;
  addCustomSourceId: (id: number) => void;
  addXtreamSourceId: (id: number) => void;
  setAppVersion: (version: string) => void;
  setSortState: (state: [number, boolean]) => void;
  pushNode: (node: Node) => void;
  popNode: () => Node | undefined;
  clearNodes: () => void;
  hasNodes: () => boolean;
  setReachedMax: (reached: boolean) => void;
  setChannelsVisible: (visible: boolean) => void;
  getEpgIds: () => Promise<void>;
  updateVersion: () => void;
  tryIPC: <T>(successMessage: string, errorMessage: string, action: () => Promise<T>) => Promise<boolean>;
}

export const useMemoryStore = create<MemoryState>((set, get) => ({
  // Initial state
  sources: [],
  channels: [],
  loading: false,
  customSourceIds: new Set(),
  xtreamSourceIds: new Set(),
  watchedEpgs: new Set(),
  trayEnabled: true,
  alwaysAskSave: false,
  isContainer: false,
  sortState: [SortType.provider, false],
  nodeStack: [],
  reachedMax: false,
  channelsVisible: true,

  // Actions
  setSources: (sources) => set({ sources }),

  setChannels: (channels) => set({ channels }),

  setLoading: (loading) => set({ loading }),

  setFilters: (filters) => set({ filters }),

  updateFilters: (updates) => set((state) => ({
    filters: state.filters ? { ...state.filters, ...updates } : undefined
  })),

  addCustomSourceId: (id) => set((state) => {
    const newSet = new Set(state.customSourceIds);
    newSet.add(id);
    return { customSourceIds: newSet };
  }),

  addXtreamSourceId: (id) => set((state) => {
    const newSet = new Set(state.xtreamSourceIds);
    newSet.add(id);
    return { xtreamSourceIds: newSet };
  }),

  setAppVersion: (appVersion) => set({ appVersion }),

  setSortState: (sortState) => set({ sortState }),

  pushNode: (node) => set((state) => ({
    nodeStack: [...state.nodeStack, node]
  })),

  popNode: () => {
    const state = get();
    if (state.nodeStack.length === 0) return undefined;

    const node = state.nodeStack[state.nodeStack.length - 1];
    set({ nodeStack: state.nodeStack.slice(0, -1) });
    return node;
  },

  clearNodes: () => set({ nodeStack: [] }),

  hasNodes: () => get().nodeStack.length > 0,

  setReachedMax: (reachedMax) => set({ reachedMax }),

  setChannelsVisible: (channelsVisible) => set({ channelsVisible }),

  getEpgIds: async () => {
    const data = await invoke<string[]>("get_epg_ids");
    set({ watchedEpgs: new Set(data) });
  },

  updateVersion: () => {
    const { appVersion } = get();
    if (appVersion) {
      localStorage.setItem("lastSeenVersion", appVersion);
    }
  },

  tryIPC: async (successMessage, errorMessage, action) => {
    set({ loading: true });
    let error = false;

    try {
      await action();
      // Show success message (you can integrate with a toast library here)
      console.log(successMessage);
    } catch (e) {
      // Show error message (you can integrate with a toast library here)
      console.error(errorMessage, e);
      error = true;
    }

    set({ loading: false });
    return error;
  },
}));

// Initialize container status
invoke<boolean>("is_container").then((isContainer) => {
  useMemoryStore.setState({ isContainer });
});
