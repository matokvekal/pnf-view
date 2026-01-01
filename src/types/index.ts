export interface Stock {
    symbol: string;
    source: string;
}

export type FilterStatus = 'all' | 'checked' | 'unchecked';
export type ViewMode = 'source' | 'group';

export interface StockStoreState {
    stocks: Stock[];
    checkedSymbols: Set<string>;
    activeSources: Set<string>;
    filterStatus: FilterStatus;
    searchQuery: string;
    columns: number;
    sidebarOpen: boolean;
    isLoading: boolean;
    // New features
    invertCharts: boolean;
    stockComments: Record<string, string>; // symbol -> comment
    // Groups Feature
    groups: Record<string, string[]>; // groupName -> array of symbols
    activeGroup: string | null;
    viewMode: ViewMode;
}

export interface StockStoreActions {
    setStocks: (stocks: Stock[]) => void;
    toggleSymbol: (symbol: string) => void;
    toggleSource: (source: string) => void;
    setFilterStatus: (status: FilterStatus) => void;
    setSearchQuery: (query: string) => void;
    setColumns: (cols: number) => void;
    toggleSidebar: () => void;
    selectAllSources: () => void;
    clearAllSources: () => void;
    setLoading: (loading: boolean) => void;
    // New actions
    toggleInvert: () => void;
    setStockComment: (symbol: string, comment: string) => void;
    // Group Actions
    createGroup: (name: string) => void;
    deleteGroup: (name: string) => void;
    addToGroup: (groupName: string, symbol: string) => void;
    removeFromGroup: (groupName: string, symbol: string) => void;
    selectGroup: (name: string | null) => void;
}

export type StockStore = StockStoreState & StockStoreActions;
