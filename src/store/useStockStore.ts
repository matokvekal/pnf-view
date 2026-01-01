import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { StockStore } from '../types';

const STORAGE_KEY = 'pnf-checked-symbols';

export const useStockStore = create<StockStore>()(
    persist(
        (set) => ({
            stocks: [],
            checkedSymbols: new Set(),
            activeSources: new Set(['SNP500', 'DOW', 'NASDAQ100', 'RUSSELL2000', 'OTHER']),
            filterStatus: 'all',
            searchQuery: '',
            columns: 1,
            sidebarOpen: false,
            isLoading: true,

            setStocks: (stocks) => set({ stocks, isLoading: false }),

            toggleSymbol: (symbol) =>
                set((state) => {
                    const newChecked = new Set(state.checkedSymbols);
                    if (newChecked.has(symbol)) {
                        newChecked.delete(symbol);
                    } else {
                        newChecked.add(symbol);
                    }
                    return { checkedSymbols: newChecked };
                }),

            toggleSource: (source) =>
                set((state) => {
                    const newSources = new Set(state.activeSources);
                    if (newSources.has(source)) {
                        newSources.delete(source);
                    } else {
                        newSources.add(source);
                    }
                    // Switch to source view when toggling sources
                    return { activeSources: newSources, viewMode: 'source' };
                }),

            selectAllSources: () => set({ activeSources: new Set(['SNP500', 'DOW', 'NASDAQ100', 'RUSSELL2000', 'OTHER']) }),

            clearAllSources: () => set({ activeSources: new Set() }),

            setFilterStatus: (status) => set({ filterStatus: status }),

            setSearchQuery: (query) => set({ searchQuery: query }),

            setColumns: (cols) => set({ columns: cols }),

            toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

            setLoading: (loading) => set({ isLoading: loading }),

            // New Features
            invertCharts: false,
            stockComments: {},

            // Groups
            groups: {},
            activeGroup: null,
            viewMode: 'source',

            toggleInvert: () => set((state) => ({ invertCharts: !state.invertCharts })),

            setStockComment: (symbol, comment) =>
                set((state) => ({
                    stockComments: {
                        ...state.stockComments,
                        [symbol]: comment,
                    },
                })),

            // Group Implementation
            createGroup: (name) =>
                set((state) => {
                    if (state.groups[name]) return {}; // Already exists
                    return {
                        groups: { ...state.groups, [name]: [] },
                        activeGroup: name,
                        viewMode: 'group'
                    };
                }),

            deleteGroup: (name) =>
                set((state) => {
                    const { [name]: deleted, ...rest } = state.groups;
                    return {
                        groups: rest,
                        activeGroup: state.activeGroup === name ? null : state.activeGroup,
                        viewMode: state.activeGroup === name ? 'source' : state.viewMode
                    };
                }),

            addToGroup: (groupName, symbol) =>
                set((state) => {
                    const group = state.groups[groupName];
                    if (!group || group.includes(symbol)) return {};
                    return {
                        groups: {
                            ...state.groups,
                            [groupName]: [...group, symbol]
                        }
                    };
                }),

            removeFromGroup: (groupName, symbol) =>
                set((state) => {
                    const group = state.groups[groupName];
                    if (!group) return {};
                    return {
                        groups: {
                            ...state.groups,
                            [groupName]: group.filter(s => s !== symbol)
                        }
                    };
                }),

            selectGroup: (name) =>
                set(() => ({
                    activeGroup: name,
                    viewMode: name ? 'group' : 'source'
                })),

        }),
        {
            name: STORAGE_KEY,
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                checkedSymbols: Array.from(state.checkedSymbols),
                stockComments: state.stockComments,
                invertCharts: state.invertCharts,
                groups: state.groups,
                activeGroup: state.activeGroup,
                viewMode: state.viewMode
            }),
            merge: (persistedState: any, currentState) => ({
                ...currentState,
                ...persistedState,
                // Ensure Set is restored
                checkedSymbols: new Set(persistedState?.checkedSymbols || []),
            }),
        }
    )
);
